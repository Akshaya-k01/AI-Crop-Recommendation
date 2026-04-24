// routes/crops.js
const express = require('express');
const router  = express.Router();
const { CROPS, BASE_YIELD, OPTIMAL, PROFIT_TIPS, ROTATION_DB } = require('../data/crops');

// ── Helper: score a crop against farm conditions ──
function cropScore(c, ph, temp, rain, hum, soil, season) {
  let s = 0, max = 0;
  const inRange = (v, lo, hi) => v >= lo && v <= hi;

  // pH match (30 pts)
  max += 30; if (inRange(ph, c.phMin, c.phMax)) s += 30;
  else { const d = Math.min(Math.abs(ph-c.phMin), Math.abs(ph-c.phMax)); s += Math.max(0, 30-d*15); }

  // Temperature (25 pts)
  max += 25; if (inRange(temp, c.tempMin, c.tempMax)) s += 25;
  else { const d = Math.min(Math.abs(temp-c.tempMin), Math.abs(temp-c.tempMax)); s += Math.max(0, 25-d*2); }

  // Rainfall (20 pts)
  max += 20; if (inRange(rain, c.rainMin, c.rainMax)) s += 20;
  else { const d = Math.min(Math.abs(rain-c.rainMin), Math.abs(rain-c.rainMax)); s += Math.max(0, 20-d*0.02); }

  // Humidity (10 pts)
  max += 10; if (inRange(hum, c.humMin, c.humMax)) s += 10;
  else s += Math.max(0, 10 - Math.min(Math.abs(hum-c.humMin), Math.abs(hum-c.humMax)) * 0.3);

  // Soil match (10 pts)
  max += 10; if (c.soils.includes(soil)) s += 10;

  // Season match (5 pts)
  max += 5; if (!season || c.seasons.includes(season)) s += 5;

  return Math.round((s / max) * 100);
}

// POST /api/crops/recommend
router.post('/recommend', (req, res) => {
  const { ph, temperature, rainfall, humidity, soilType, season } = req.body;
  if (ph === undefined || temperature === undefined || rainfall === undefined) {
    return res.status(400).json({ error: 'ph, temperature and rainfall are required' });
  }
  const scored = CROPS.map(c => ({
    name: c.name, emoji: c.emoji, desc: c.desc,
    seasons: c.seasons, soils: c.soils,
    yieldRange: c.yieldRange,
    score: cropScore(c, +ph, +temperature, +rainfall, +(humidity||60), soilType||'Alluvial', season||null),
  })).sort((a,b) => b.score - a.score);

  res.json({ recommendations: scored.slice(0,5) });
});

// POST /api/crops/yield
router.post('/yield', (req, res) => {
  const { crop, temperature, rainfall, nitrogen, phosphorus, potassium } = req.body;
  if (!crop) return res.status(400).json({ error: 'crop is required' });

  const base = BASE_YIELD[crop] || 15;
  const opt  = OPTIMAL[crop];
  let factor = 1.0;

  if (opt) {
    const nFac  = nitrogen   ? Math.min(1 + (nitrogen   - opt.N) / (opt.N * 3), 1.25)   : 1;
    const pFac  = phosphorus ? Math.min(1 + (phosphorus - opt.P) / (opt.P * 4), 1.10)   : 1;
    const kFac  = potassium  ? Math.min(1 + (potassium  - opt.K) / (opt.K * 4), 1.10)   : 1;
    const tFac  = temperature ? (Math.abs(+temperature - opt.temp) < 5 ? 1.1 : Math.abs(+temperature - opt.temp) < 10 ? 0.95 : 0.8) : 1;
    const rFac  = rainfall    ? (+rainfall >= opt.rain * 0.7 && +rainfall <= opt.rain * 1.5 ? 1.1 : 0.85) : 1;
    factor = Math.max(0.4, Math.min(1.4, (nFac + pFac + kFac) / 3 * tFac * rFac));
  }

  const estimatedYield = +(base * factor).toFixed(1);
  res.json({ crop, estimatedYield, unit: 'quintals/acre', factor: +factor.toFixed(2) });
});

// POST /api/crops/profit
router.post('/profit', (req, res) => {
  const { crop, acres, yieldQtl, sellingPrice } = req.body;
  if (!crop || !acres) return res.status(400).json({ error: 'crop and acres are required' });

  const tip   = PROFIT_TIPS[crop] || { cost: 35000, msp: 2000, sale: 2200, unit: 'quintal' };
  const base  = BASE_YIELD[crop] || 15;
  const qty   = +(yieldQtl || base) * +acres;
  const price = +(sellingPrice || tip.sale);
  const cost  = tip.cost * +acres;
  const gross = qty * price;
  const net   = gross - cost;
  const roi   = +((net / cost) * 100).toFixed(1);

  res.json({ crop, acres: +acres, quantityQtl: +qty.toFixed(1), sellingPricePerQtl: price, grossRevenue: +gross.toFixed(0), totalCost: cost, netProfit: +net.toFixed(0), roi, msp: tip.msp });
});

// GET /api/crops/rotation/:crop
router.get('/rotation/:crop', (req, res) => {
  const { crop } = req.params;
  const next = ROTATION_DB[crop] || ROTATION_DB.default;
  res.json({ currentCrop: crop, suggestedNext: next, reason: 'Crop rotation prevents soil depletion, breaks pest cycles, and improves yield.' });
});

// GET /api/crops/list
router.get('/list', (req, res) => {
  res.json({ crops: CROPS.map(c => ({ name: c.name, emoji: c.emoji, seasons: c.seasons })) });
});

module.exports = router;

// routes/market.js
const express = require('express');
const router  = express.Router();
const { MKT_DATA, PRICE_TRENDS, SEASONALITY } = require('../data/market');

// GET /api/market/prices
router.get('/prices', (req, res) => {
  res.json({ updatedAt: new Date().toISOString(), prices: MKT_DATA });
});

// GET /api/market/predict/:crop?months=6
router.get('/predict/:crop', (req, res) => {
  const { crop } = req.params;
  const months   = Math.min(Math.max(+(req.query.months || 6), 1), 24);

  const base = MKT_DATA.find(m => m.crop === crop);
  if (!base) return res.status(404).json({ error: `No market data for: ${crop}` });

  const trend  = PRICE_TRENDS[crop] || 0.01;
  const season = SEASONALITY[crop]  || Array(12).fill(1.0);
  const now    = new Date();

  const predictions = Array.from({ length: months }, (_, i) => {
    const month = (now.getMonth() + i) % 12;
    const price = +(base.price * (1 + trend) ** (i + 1) * season[month]).toFixed(0);
    const label = new Date(now.getFullYear(), now.getMonth() + i + 1).toLocaleString('en-IN', { month: 'short', year: '2-digit' });
    return { month: label, price };
  });

  res.json({ crop, currentPrice: base.price, predictions, trend: trend > 0 ? 'rising' : 'falling' });
});

module.exports = router;

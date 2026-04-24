// routes/soil.js
const express = require('express');
const router  = express.Router();
const { FERT_DB, SOIL_PARAMS, COND_EXTRA } = require('../data/soil');

// POST /api/soil/health
router.post('/health', (req, res) => {
  const { soilType, ph, nitrogen, phosphorus, potassium, organic } = req.body;
  if (!soilType) return res.status(400).json({ error: 'soilType is required' });

  const params = SOIL_PARAMS[soilType] || SOIL_PARAMS['Alluvial'];
  const extra  = COND_EXTRA[soilType]  || { tips: [], ph_adj: 'None' };

  // Score each parameter out of 25
  const score = (() => {
    let s = 0;
    const p = +ph || 6.5;
    if (p >= 6.0 && p <= 7.5)      s += 25; else if (p >= 5.5 && p <= 8.0) s += 15; else s += 5;
    const n = +nitrogen || 0;
    if (n >= 280)       s += 25; else if (n >= 140) s += 15; else s += 5;
    const po = +phosphorus || 0;
    if (po >= 25)       s += 25; else if (po >= 15)  s += 15; else s += 5;
    const k = +potassium || 0;
    if (k >= 300)       s += 25; else if (k >= 150)  s += 15; else s += 5;
    return s;
  })();

  const label = score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : score >= 40 ? 'Moderate' : 'Poor';

  res.json({
    soilType, score, label,
    params, tips: extra.tips, phAdjustment: extra.ph_adj,
    nutrients: {
      nitrogen:   { value: +nitrogen || 0,   status: (+nitrogen||0) >= 280 ? 'Sufficient' : 'Deficient' },
      phosphorus: { value: +phosphorus || 0, status: (+phosphorus||0) >= 25 ? 'Sufficient' : 'Deficient' },
      potassium:  { value: +potassium || 0,  status: (+potassium||0) >= 300 ? 'Sufficient' : 'Deficient' },
    }
  });
});

// POST /api/soil/fertilizer
router.post('/fertilizer', (req, res) => {
  const { crop, acres, soilN, soilP, soilK } = req.body;
  if (!crop || !acres) return res.status(400).json({ error: 'crop and acres are required' });

  const sched = FERT_DB[crop];
  if (!sched) return res.status(404).json({ error: `No fertilizer data for ${crop}` });

  // Scale doses by acres
  const scale = +acres;
  const scaled = {};
  Object.entries(sched).forEach(([stage, d]) => {
    scaled[stage] = {
      urea:  +(d.urea  * scale).toFixed(1),
      dap:   +(d.dap   * scale).toFixed(1),
      mop:   +(d.mop   * scale).toFixed(1),
      notes: d.notes,
    };
  });

  res.json({ crop, acres: scale, schedule: scaled, unit: 'kg' });
});

// GET /api/soil/types
router.get('/types', (req, res) => {
  res.json({ soilTypes: Object.keys(SOIL_PARAMS) });
});

module.exports = router;

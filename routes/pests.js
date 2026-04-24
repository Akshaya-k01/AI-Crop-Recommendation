// routes/pests.js  (mounted at /api/pests)
const express = require('express');
const router  = express.Router();
const { PEST_DB, PESTICIDE_DB } = require('../data/pests');

// GET /api/pests/detect?crop=Rice&symptom=yellow
router.get('/detect', (req, res) => {
  const { crop, symptom } = req.query;
  if (!crop) return res.status(400).json({ error: 'crop query param is required' });

  const pests = PEST_DB[crop];
  if (!pests) return res.status(404).json({ error: `No pest data for crop: ${crop}` });

  if (!symptom) return res.json({ crop, pests });

  // Filter by symptom keyword
  const kw = symptom.toLowerCase();
  const matched = pests.filter(p =>
    p.symptoms.some(s => s.toLowerCase().includes(kw)) ||
    p.name.toLowerCase().includes(kw) ||
    p.cause.toLowerCase().includes(kw)
  );

  res.json({ crop, symptom, matched: matched.length ? matched : pests });
});

// GET /api/pests/pesticide/:disease
router.get('/pesticide/:disease', (req, res) => {
  const { disease } = req.params;
  const rec = PESTICIDE_DB[disease];
  if (!rec) return res.status(404).json({ error: `No pesticide recommendation for: ${disease}` });
  res.json({ disease, recommendation: rec });
});

// GET /api/pests/crops — list supported crops
router.get('/crops', (req, res) => {
  res.json({ crops: Object.keys(PEST_DB) });
});

module.exports = router;

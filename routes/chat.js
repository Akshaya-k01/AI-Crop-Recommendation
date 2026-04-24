// routes/chat.js
const express = require('express');
const router  = express.Router();
const { chatAnswer } = require('../data/kb');

// POST /api/chat/message
router.post('/message', (req, res) => {
  const { question, language } = req.body;
  if (!question || !question.trim()) {
    return res.status(400).json({ error: 'question is required' });
  }
  const answer = chatAnswer(question.trim());
  res.json({ question, answer, language: language || 'English' });
});

module.exports = router;

const express = require('express');
const router = express.Router();
const insightService = require('../services/insight.service');

// GET /api/insights
router.get('/', (req, res) => {
  try {
    const insights = insightService.generateTaskInsights();
    res.status(200).json(insights);
  } catch (err) {
    res.status(500).json({ error: 'Unable to generate insights' });
  }
});

module.exports = router;
const express = require('express');
const router = express.Router();
const tasksRouter = require('./tasks.router');
const insightsRouter = require('./insights.router');

router.use('/tasks', tasksRouter);
router.use('/insights', insightsRouter);

module.exports = router;
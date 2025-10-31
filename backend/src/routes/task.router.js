const express = require('express');
const router = express.Router();
const taskService = require('../services/task.service');

// POST /api/tasks
router.post('/', (req, res) => {
  const { title, priority, due_date } = req.body;
  
  if (!title || !priority || !due_date) {
    return res.status(400).json({ 
      error: 'Title, priority, and due_date are required fields' 
    });
  }
  
  try {
    const newTask = taskService.createNewTask(req.body);
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ error: 'Unable to create task' });
  }
});

// GET /api/tasks
router.get('/', (req, res) => {
  try {
    const tasks = taskService.fetchAllTasks(req.query);
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Unable to fetch tasks' });
  }
});

// PATCH /api/tasks/:id
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const { status, priority } = req.body;
  
  if (!status && !priority) {
    return res.status(400).json({ 
      error: 'Either status or priority must be provided' 
    });
  }
  
  try {
    const updatedTask = taskService.updateTaskById(id, req.body);
    res.status(200).json(updatedTask);
  } catch (err) {
    if (err.message === 'Task not found') {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(500).json({ error: 'Unable to update task' });
  }
});

module.exports = router;
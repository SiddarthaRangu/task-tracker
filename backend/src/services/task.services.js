const db = require('../db/database');

exports.createNewTask = (taskData) => {
  const { title, description, priority, due_date } = taskData;
  
  const insertQuery = db.prepare(
    'INSERT INTO tasks (title, description, priority, due_date) VALUES (?, ?, ?, ?)'
  );
  
  const result = insertQuery.run(title, description || null, priority, due_date);
  
  const getTask = db.prepare('SELECT * FROM tasks WHERE id = ?');
  return getTask.get(result.lastInsertRowid);
};

exports.fetchAllTasks = (filters) => {
  const { status, priority, sortBy } = filters;
  
  let query = 'SELECT * FROM tasks';
  const whereClauses = [];
  const values = [];
  
  if (status) {
    whereClauses.push('status = ?');
    values.push(status);
  }
  
  if (priority) {
    whereClauses.push('priority = ?');
    values.push(priority);
  }
  
  if (whereClauses.length > 0) {
    query += ' WHERE ' + whereClauses.join(' AND ');
  }
  
  if (sortBy === 'due_date') {
    query += ' ORDER BY due_date ASC';
  } else {
    query += ' ORDER BY created_at DESC';
  }
  
  const statement = db.prepare(query);
  return statement.all(...values);
};

exports.updateTaskById = (taskId, updates) => {
  const { status, priority } = updates;
  
  const setFields = [];
  const values = [];
  
  if (status) {
    setFields.push('status = ?');
    values.push(status);
  }
  
  if (priority) {
    setFields.push('priority = ?');
    values.push(priority);
  }
  
  if (setFields.length === 0) {
    throw new Error('No valid fields to update');
  }
  
  values.push(taskId);
  
  const updateQuery = `UPDATE tasks SET ${setFields.join(', ')} WHERE id = ?`;
  const statement = db.prepare(updateQuery);
  const result = statement.run(...values);
  
  if (result.changes === 0) {
    throw new Error('Task not found');
  }
  
  const getTask = db.prepare('SELECT * FROM tasks WHERE id = ?');
  return getTask.get(taskId);
};
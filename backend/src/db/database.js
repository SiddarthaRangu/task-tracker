const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '../../tasks.db');
const db = new Database(dbPath);

function setupDatabase() {
  const createTable = `
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      priority TEXT NOT NULL CHECK(priority IN ('Low', 'Medium', 'High')),
      due_date TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Open' CHECK(status IN ('Open', 'In Progress', 'Done')),
      created_at TEXT DEFAULT (datetime('now', 'localtime'))
    )
  `;
  
  db.exec(createTable);
  console.log('Database table created successfully');
}

setupDatabase();

module.exports = db;
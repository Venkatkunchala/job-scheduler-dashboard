const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "jobs.db");

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Failed to connect DB", err);
  } else {
    console.log("SQLite DB connected");
  }
});

// Create jobs table
db.run(`
  CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    taskName TEXT,
    payload TEXT,
    priority TEXT,
    status TEXT,
    createdAt TEXT,
    updatedAt TEXT
  )
`);

module.exports = db;
import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "ascend.db");
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Applied',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS profile (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    name TEXT NOT NULL DEFAULT 'Nishika Roy',
    tagline TEXT NOT NULL DEFAULT 'Placement Prep in Progress',
    skills TEXT NOT NULL DEFAULT 'Product Thinking, React, UI/UX, SQL, Communication',
    goals TEXT NOT NULL DEFAULT 'Crack a strong internship, Improve DSA consistency, Build strong resume projects'
  )
`);

db.exec(`INSERT OR IGNORE INTO profile (id) VALUES (1)`);

export default db;
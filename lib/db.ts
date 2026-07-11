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

export default db;
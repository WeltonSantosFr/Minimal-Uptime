import Database from "@tauri-apps/plugin-sql";

async function initDB() {
  
  const db = await Database.load("sqlite:monitors.db");
  
  await db.execute(`
    CREATE TABLE IF NOT EXISTS monitors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      url TEXT,
      interval INTEGER
    )
  `);
  
  return db;
}

export default initDB;
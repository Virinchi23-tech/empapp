import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config();

export const db = createClient({
  url: process.env.DATABASE_URL,
  authToken: process.env.DATABASE_AUTH_TOKEN,
});

export async function initializeDB() {
  try {
    // Simple connection test
    await db.execute("SELECT 1");
    
    // Ensure core tables exist
    await db.execute(`CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'employee',
      employeeId TEXT UNIQUE,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );`);

    console.log("✅ Turso Connected Successfully");
  } catch (err) {
    console.error("❌ DB ERROR:", err.message);
  }
}

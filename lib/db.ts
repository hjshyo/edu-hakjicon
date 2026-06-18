import Database from "better-sqlite3";
import path from "node:path";

// SQLite 파일 경로 (프로젝트 루트의 db/hakjicon.db)
const DB_PATH = path.join(process.cwd(), "db", "hakjicon.db");

// Next.js dev 모드의 HMR로 인한 중복 연결을 globalThis 캐싱으로 방지한다.
const globalForDb = globalThis as unknown as {
  __hakjiconDb?: Database.Database;
};

function createConnection(): Database.Database {
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  return db;
}

export const db: Database.Database =
  globalForDb.__hakjiconDb ?? createConnection();

if (process.env.NODE_ENV !== "production") {
  globalForDb.__hakjiconDb = db;
}

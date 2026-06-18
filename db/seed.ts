// SQLite DB 초기화 + 36건 샘플 데이터 삽입.
// 실행: npm run seed  (재실행 안전 — 기존 데이터를 비우고 다시 채운다)

import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { SEED_BOOKS } from "./books";

const DB_PATH = path.join(process.cwd(), "db", "hakjicon.db");
const SCHEMA_PATH = path.join(process.cwd(), "db", "schema.sql");

function main() {
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");

  // 스키마 적용
  const schema = fs.readFileSync(SCHEMA_PATH, "utf8");
  db.exec(schema);

  // 재실행 안전: 비우고 다시 채운다
  db.exec("DELETE FROM books;");
  db.exec("DELETE FROM sqlite_sequence WHERE name = 'books';");

  const insert = db.prepare(
    `INSERT INTO books (title, author, publisher, category, tags, description, isbn)
     VALUES (@title, @author, @publisher, @category, @tags, @description, @isbn)`
  );

  const insertAll = db.transaction((books: typeof SEED_BOOKS) => {
    for (const b of books) {
      insert.run({
        title: b.title,
        author: b.author,
        publisher: b.publisher,
        category: b.category,
        tags: JSON.stringify(b.tags), // 배열 → JSON 문자열
        description: b.description,
        isbn: b.isbn,
      });
    }
  });

  insertAll(SEED_BOOKS);

  const count = db.prepare("SELECT COUNT(*) AS n FROM books").get() as {
    n: number;
  };
  console.log(`✓ seeded ${count.n} books → ${DB_PATH}`);
  db.close();
}

main();

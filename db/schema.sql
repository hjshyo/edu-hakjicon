-- hakjicon books 스키마 (SQLite)
-- tags 는 JSON 배열 문자열로 저장한다: '["CBT","불안"]'
-- json_each(tags) 로 태그 검색이 가능하다.

CREATE TABLE IF NOT EXISTS books (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  title       TEXT NOT NULL,
  author      TEXT NOT NULL,
  publisher   TEXT NOT NULL DEFAULT '학지사',
  category    TEXT NOT NULL,
  tags        TEXT NOT NULL DEFAULT '[]',  -- JSON array string
  description TEXT NOT NULL DEFAULT '',
  isbn        TEXT
);

CREATE INDEX IF NOT EXISTS idx_books_category ON books(category);

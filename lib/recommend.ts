import { db } from "./db";
import { type Book, type BookRow, rowToBook } from "./types";

export function getBook(id: number): Book | null {
  const row = db
    .prepare("SELECT * FROM books WHERE id = ?")
    .get(id) as BookRow | undefined;
  return row ? rowToBook(row) : null;
}

export function getRecommendations(book: Book, limit = 4): Book[] {
  const rows = db
    .prepare("SELECT * FROM books WHERE category = ? AND id != ? ORDER BY title")
    .all(book.category, book.id) as BookRow[];

  const tagSet = new Set(book.tags);

  return rows
    .map((row) => ({ book: rowToBook(row), overlap: 0 }))
    .map(({ book: b }) => ({
      book: b,
      overlap: b.tags.filter((t) => tagSet.has(t)).length,
    }))
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, limit)
    .map(({ book: b }) => b);
}

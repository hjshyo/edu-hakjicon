import { db } from "./db";
import { type Book, type BookRow, rowToBook } from "./types";

export async function getBook(id: number): Promise<Book | null> {
  const result = await db.execute({
    sql: "SELECT * FROM books WHERE id = ?",
    args: [id],
  });
  const row = result.rows[0] as unknown as BookRow | undefined;
  return row ? rowToBook(row) : null;
}

export async function getRecommendations(book: Book, limit = 4): Promise<Book[]> {
  const result = await db.execute({
    sql: "SELECT * FROM books WHERE category = ? AND id != ? ORDER BY title",
    args: [book.category, book.id],
  });
  const rows = result.rows as unknown as BookRow[];
  const tagSet = new Set(book.tags);

  return rows
    .map((row) => rowToBook(row))
    .map((b) => ({ book: b, overlap: b.tags.filter((t) => tagSet.has(t)).length }))
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, limit)
    .map(({ book: b }) => b);
}

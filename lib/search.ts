import { db } from "./db";
import { type Book, type BookRow, rowToBook } from "./types";

export async function searchBooks(q: string, category: string): Promise<Book[]> {
  const hasQ = q.trim().length > 0;
  const hasCat = category.trim().length > 0;

  let sql: string;
  const args: Record<string, string> = {};

  if (hasQ && hasCat) {
    sql = `
      SELECT * FROM books
      WHERE category = :category
        AND (
          title       LIKE :q OR
          author      LIKE :q OR
          description LIKE :q OR
          EXISTS (SELECT 1 FROM json_each(tags) WHERE json_each.value LIKE :q)
        )
      ORDER BY title
    `;
    args.q = `%${q.trim()}%`;
    args.category = category.trim();
  } else if (hasQ) {
    sql = `
      SELECT * FROM books
      WHERE title       LIKE :q OR
            author      LIKE :q OR
            description LIKE :q OR
            EXISTS (SELECT 1 FROM json_each(tags) WHERE json_each.value LIKE :q)
      ORDER BY title
    `;
    args.q = `%${q.trim()}%`;
  } else if (hasCat) {
    sql = `SELECT * FROM books WHERE category = :category ORDER BY title`;
    args.category = category.trim();
  } else {
    sql = `SELECT * FROM books ORDER BY title`;
  }

  const result = await db.execute({ sql, args });
  return (result.rows as unknown as BookRow[]).map(rowToBook);
}

export interface Book {
  id: number;
  title: string;
  author: string;
  publisher: string;
  category: string;
  tags: string[];   // DB에서 읽은 후 JSON.parse 된 배열
  description: string;
  isbn: string | null;
}

// DB raw row (tags가 JSON 문자열인 상태)
export interface BookRow {
  id: number;
  title: string;
  author: string;
  publisher: string;
  category: string;
  tags: string;     // JSON 문자열
  description: string;
  isbn: string | null;
}

export function rowToBook(row: BookRow): Book {
  return { ...row, tags: JSON.parse(row.tags) as string[] };
}

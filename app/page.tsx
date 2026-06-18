"use client";

import { useEffect, useState } from "react";
import type { Book } from "@/lib/types";
import BookCard from "./components/BookCard";
import CategoryTabs from "./components/CategoryTabs";
import Header from "./components/Header";
import SearchInput from "./components/SearchInput";

export default function HomePage() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (category) params.set("category", category);

    fetch(`/api/search?${params}`)
      .then((r) => r.json())
      .then((data: Book[]) => setBooks(data))
      .finally(() => setLoading(false));
  }, [q, category]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      {/* 검색바 */}
      <div className="bg-[#F4D045] px-6 pb-4">
        <div className="max-w-5xl mx-auto">
          <SearchInput value={q} onChange={setQ} />
        </div>
      </div>

      {/* 컨텐츠 */}
      <main className="max-w-5xl mx-auto w-full px-6 py-6 flex flex-col gap-5 flex-1">
        <CategoryTabs active={category} onChange={setCategory} />

        {loading ? (
          <div className="flex justify-center py-20 text-gray-400">불러오는 중...</div>
        ) : books.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 gap-2">
            <span className="text-4xl">📚</span>
            <p>검색 결과가 없습니다</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-500">{books.length}건</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {books.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

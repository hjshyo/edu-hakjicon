import { notFound } from "next/navigation";
import { getBook, getRecommendations } from "@/lib/recommend";
import BookCard from "@/app/components/BookCard";
import BookCover from "@/app/components/BookCover";
import Header from "@/app/components/Header";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function BookDetailPage({ params }: Props) {
  const { id } = await params;
  const numId = parseInt(id, 10);
  if (isNaN(numId)) notFound();

  const book = await getBook(numId);
  if (!book) notFound();

  const recommendations = await getRecommendations(book);

  return (
    <div className="min-h-screen flex flex-col">
      <Header backLink />

      <main className="max-w-5xl mx-auto w-full px-6 py-8 flex flex-col gap-10">
        {/* 도서 상세 */}
        <div className="flex gap-8 items-start">
          <BookCover
            category={book.category}
            title={book.title}
            className="w-36 h-48 flex-shrink-0"
          />
          <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-bold text-[#333] leading-tight">
              {book.title}
            </h1>
            <p className="text-sm text-gray-500">
              {book.author} · <span className="text-[#3A82E5]">{book.category}</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {book.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 bg-[#F4D045]/30 text-[#333] rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-sm text-[#555] leading-relaxed mt-1">
              {book.description}
            </p>
            {book.isbn && (
              <p className="text-xs text-gray-400">ISBN {book.isbn}</p>
            )}
          </div>
        </div>

        {/* 추천 */}
        {recommendations.length > 0 && (
          <section>
            <h2 className="text-base font-semibold text-[#333] mb-4 pb-2 border-b border-[#DDDDDD]">
              비슷한 책
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {recommendations.map((rec) => (
                <BookCard key={rec.id} book={rec} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

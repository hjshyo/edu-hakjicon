import Link from "next/link";
import type { Book } from "@/lib/types";
import BookCover from "./BookCover";

export default function BookCard({ book }: { book: Book }) {
  return (
    <Link
      href={`/book/${book.id}`}
      className="group flex flex-col bg-white border border-[#DDDDDD] rounded-lg overflow-hidden hover:shadow-md hover:border-[#3A82E5] transition-all"
    >
      <div className="flex justify-center items-center p-4 bg-gray-50">
        <BookCover
          category={book.category}
          title={book.title}
          className="w-24 h-32"
        />
      </div>
      <div className="p-3 flex flex-col gap-1">
        <p className="text-sm font-semibold text-[#333] leading-snug line-clamp-2 group-hover:text-[#3A82E5]">
          {book.title}
        </p>
        <p className="text-xs text-gray-500">{book.author}</p>
        <div className="flex flex-wrap gap-1 mt-1">
          {book.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-1.5 py-0.5 bg-[#F4D045]/20 text-[#333] rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "학지사 도서 검색",
  description: "학지사 단행본 검색·추천 미니서비스",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="bg-gray-50 text-[#333] min-h-screen">
        {children}
      </body>
    </html>
  );
}

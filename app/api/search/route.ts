import { NextRequest, NextResponse } from "next/server";
import { searchBooks } from "@/lib/search";

export function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") ?? "";
  const category = req.nextUrl.searchParams.get("category") ?? "";
  const books = searchBooks(q, category);
  return NextResponse.json(books);
}

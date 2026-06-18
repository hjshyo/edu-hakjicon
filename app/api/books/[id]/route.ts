import { NextRequest, NextResponse } from "next/server";
import { getBook, getRecommendations } from "@/lib/recommend";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const numId = parseInt(id, 10);
  if (isNaN(numId)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  const book = await getBook(numId);
  if (!book) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const recommendations = await getRecommendations(book);
  return NextResponse.json({ book, recommendations });
}

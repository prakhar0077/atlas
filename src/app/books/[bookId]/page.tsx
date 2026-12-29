import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllBooks, getBookById } from "@/lib/books";
import { BookPathwayClient } from "@/components/books/BookPathwayClient";

export function generateStaticParams() {
  return getAllBooks().map((book) => ({ bookId: book.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ bookId: string }>;
}): Promise<Metadata> {
  const { bookId } = await params;
  const book = getBookById(bookId);
  if (!book) return { title: "Book Not Found" };
  return {
    title: `${book.title} — Book Pathway`,
    description: book.tagline,
  };
}

export default async function BookPathwayPage({
  params,
}: {
  params: Promise<{ bookId: string }>;
}) {
  const { bookId } = await params;
  const book = getBookById(bookId);
  if (!book) notFound();
  return <BookPathwayClient book={book} />;
}

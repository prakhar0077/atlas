import { Metadata } from "next";
import { getBooksByCategory } from "@/lib/books";
import { BookshelfClient } from "@/components/books/BookshelfClient";

export const metadata: Metadata = {
  title: "Books Library",
  description:
    "Imprint-inspired visual book summaries with deep commentary and animated diagrams.",
};

export default function BooksPage() {
  const groups = getBooksByCategory();
  return <BookshelfClient groups={groups} />;
}

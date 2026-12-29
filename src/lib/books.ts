import { BOOKS, BOOK_CATEGORY_ORDER } from "@/data/books";
import { Book, BookCategory, BookModule } from "@/types/books";

export function getAllBooks(): Book[] {
  return BOOKS;
}

export function getBookById(bookId: string): Book | undefined {
  return BOOKS.find((b) => b.id === bookId);
}

export function getBookModule(
  bookId: string,
  moduleId: string
): { book: Book; mod: BookModule; nextModule?: BookModule } | undefined {
  const book = getBookById(bookId);
  if (!book) return undefined;
  const idx = book.modules.findIndex((m) => m.id === moduleId);
  if (idx === -1) return undefined;
  return {
    book,
    mod: book.modules[idx],
    nextModule: book.modules[idx + 1],
  };
}

export function getBooksByCategory(): Array<{
  category: BookCategory;
  books: Book[];
}> {
  return BOOK_CATEGORY_ORDER.map((category) => ({
    category,
    books: BOOKS.filter((b) => b.category === category),
  })).filter((group) => group.books.length > 0);
}

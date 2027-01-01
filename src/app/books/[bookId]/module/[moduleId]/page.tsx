import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getAllBooks, getBookModule } from "@/lib/books";
import { ImprintDeckClient } from "@/components/books/ImprintDeckClient";

export function generateStaticParams() {
  const params: Array<{ bookId: string; moduleId: string }> = [];
  for (const book of getAllBooks()) {
    for (const mod of book.modules) {
      params.push({ bookId: book.id, moduleId: mod.id });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ bookId: string; moduleId: string }>;
}): Promise<Metadata> {
  const { bookId, moduleId } = await params;
  const resolved = getBookModule(bookId, moduleId);
  if (!resolved) return { title: "Module Not Found" };
  return {
    title: `${resolved.mod.title} — ${resolved.book.title}`,
    description: resolved.mod.subtitle,
  };
}

export default async function BookModulePage({
  params,
}: {
  params: Promise<{ bookId: string; moduleId: string }>;
}) {
  const { bookId, moduleId } = await params;
  const resolved = getBookModule(bookId, moduleId);
  if (!resolved) notFound();
  if (resolved.mod.lessonId) {
    redirect(`/course/${bookId}/lesson/${resolved.mod.lessonId}`);
  }
  return (
    <ImprintDeckClient
      book={resolved.book}
      mod={resolved.mod}
      nextModule={resolved.nextModule}
    />
  );
}

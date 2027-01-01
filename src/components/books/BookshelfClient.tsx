"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Moon, Sun, CheckCircle2 } from "lucide-react";
import { Book, BookCategory } from "@/types/books";
import { CATEGORY_SHELF_STYLES } from "@/data/books";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { resolveContinueTarget } from "@/lib/curriculum";
import { BottomDock } from "@/components/universe/BottomDock";

interface ShelfGroup {
  category: BookCategory;
  books: Book[];
}

function ShelfRow({
  group,
  darkMode,
  completedModuleIds,
}: {
  group: ShelfGroup;
  darkMode: boolean;
  completedModuleIds: Set<string>;
}) {
  const single = group.books.length === 1;
  const scrollRef = useRef<HTMLDivElement>(null);
  const style = CATEGORY_SHELF_STYLES[group.category];

  const scrollByAmount = (delta: number) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section className={single ? "min-w-0 text-center" : "col-span-full min-w-0"}>
      <div className={single ? "mb-3" : "mb-3 flex items-center justify-between gap-3"}>
        <div>
          <h2 className="text-balance text-lg font-bold tracking-tight lg:text-xl">
            {group.category}
          </h2>
          <p className="chrome-secondary mx-auto mt-1.5 max-w-[310px] text-pretty text-sm leading-5">
            {style.description}
          </p>
        </div>
        {!single && (
          <div className="hidden sm:flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollByAmount(-260)}
              aria-label={`Scroll ${group.category} left`}
              className="chrome-button"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(260)}
              aria-label={`Scroll ${group.category} right`}
              className="chrome-button"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Books + Signature Floating Acrylic Shelf Rail */}
      <div className="shelf-stage relative mx-auto">
        {/* Scrollable book covers */}
        <div
          ref={scrollRef}
          className={`relative z-10 flex gap-7 px-4 pt-4 pb-2 ${single ? "justify-center" : "overflow-x-auto snap-x snap-mandatory [scrollbar-width:none]"}`}
        >
          {group.books.map((book, idx) => {
            const doneCount = book.modules.filter((m) =>
              completedModuleIds.has(m.id)
            ).length;
            const hasInteractive = book.modules.some((m) => m.slides.length > 0);

            return (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={single ? "w-full max-w-[300px]" : "snap-start shrink-0 w-[var(--cover-width)]"}
              >
                <Link
                  href={`/books/${book.id}`}
                  className="group block rounded-md focus-visible:outline-offset-4"
                >
                  {/* Realistic Book Cover Card */}
                  <div
                    className="shelf-cover relative mx-auto aspect-[2/3] w-[var(--cover-width)] overflow-hidden rounded-md transition-transform duration-300 group-hover:-translate-y-1.5"
                  >
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Subtle spine lighting */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-white/10 to-transparent" />
                    {/* Readability gradient overlay for sharp CSS typography */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/75" />

                    {/* Top badge */}
                    <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-1">
                      <span className="rounded-full bg-black/70 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-white/95 backdrop-blur-sm">
                        {book.modules.length} units
                      </span>
                      {doneCount > 0 ? (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-800 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                          <CheckCircle2 className="h-2.5 w-2.5" />
                          {doneCount}/{book.modules.length}
                        </span>
                      ) : hasInteractive ? (
                        <span className="rounded-full bg-amber-400/95 px-2 py-0.5 font-mono text-[9px] font-bold text-stone-950">
                          LIVE
                        </span>
                      ) : null}
                    </div>

                    {/* Crisp CSS Title & Author on cover */}
                    <div className="absolute inset-x-3.5 bottom-5 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
                      <h3 className="font-broadsheet text-[17px] sm:text-[19px] font-bold leading-[1.12] tracking-tight">
                        {book.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-white/95">
                        {book.author}
                      </p>
                    </div>
                  </div>

                  <div className="mt-9 text-center">
                    <p className="text-balance text-base font-semibold leading-tight">{book.title}</p>
                    <p className="chrome-secondary mt-1.5 text-balance text-sm leading-5">
                      {book.editionOrTranslator ?? book.author} · {book.estimatedMinutes}m
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Translucent Colored Frosted-Glass Acrylic Shelf Rail */}
        <div
          aria-hidden="true"
          className="shelf-rail pointer-events-none absolute inset-x-0 z-20 mx-auto h-4 rounded border"
          style={{
            backgroundColor: darkMode ? style.darkGlassBg : style.glassBg,
            borderColor: style.glassBorder,
          }}
        />
      </div>
    </section>
  );
}

export function BookshelfClient({ groups }: { groups: ShelfGroup[] }) {
  const { progress } = useLearningProgress();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("atlas-books-dark");
      if (saved === "1") setDarkMode(true);
    } catch {
      // ignore
    }
  }, []);

  const toggleTheme = () => {
    setDarkMode((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem("atlas-books-dark", next ? "1" : "0");
      } catch {
        // ignore
      }
      return next;
    });
  };

  const completedModuleIds = useMemo(() => {
    const set = new Set<string>();
    const modules = progress.bookProgress?.modules ?? {};
    for (const { books } of groups) {
      for (const book of books) {
        for (const unit of book.modules) {
          const record = unit.lessonId ? progress.lessons[unit.lessonId] : modules[unit.id];
          if (record?.completed) set.add(unit.id);
        }
      }
    }
    return set;
  }, [groups, progress.bookProgress, progress.lessons]);

  const continueTarget = useMemo(
    () => resolveContinueTarget(progress),
    [progress]
  );

  const active = progress.activeLesson;
  const activeArticle = active && groups.some(({ books }) => books.some((book) =>
    book.id === active.courseId && book.modules.some((unit) => unit.lessonId === active.lessonId)
  )) && active.updatedAt >= (progress.bookProgress?.activeBook?.updatedAt ?? "");
  const continueHref = activeArticle
    ? `/course/${active.courseId}/lesson/${active.lessonId}`
    : progress.bookProgress?.activeBook
    ? `/books/${progress.bookProgress.activeBook.bookId}/module/${progress.bookProgress.activeBook.moduleId}`
    : continueTarget
      ? `/course/${continueTarget.courseId}/lesson/${continueTarget.lessonId}`
      : "/books/ashtavakra-gita/module/ag-unit-1";

  return (
    <main
      data-chrome={darkMode ? "dark" : "light"}
      className={`flex h-dvh flex-col sm:block sm:h-auto sm:min-h-dvh sm:pb-32 transition-colors duration-300 ${
        darkMode
          ? "bg-[#121417] text-zinc-100"
          : "bg-[#F3F2F0] text-stone-900"
      }`}
    >
      {/* Top Right Theme Toggle */}
      <div className="fixed right-4 top-4 z-30">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle light or dark gallery theme"
          className="chrome-button"
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto pb-4 sm:overflow-visible">
        <header className="px-5 pt-9 pb-8 text-center sm:pt-12 sm:pb-10">
          <p
            className="chrome-secondary text-xs sm:text-sm font-medium tracking-[0.14em] uppercase mb-1.5"
          >
            My Library
          </p>
          <h1 className="font-broadsheet text-5xl sm:text-7xl font-bold tracking-[0.06em] uppercase leading-none">
            BOOKS
          </h1>
          <p
            className="chrome-secondary mx-auto mt-3 max-w-md text-xs sm:text-sm"
          >
            Visual, chapter-by-chapter book journeys designed for depth without fluff.
          </p>
        </header>

        {/* Acrylic Shelf Rows */}
        <div className="mx-auto grid max-w-[1180px] gap-x-8 gap-y-12 px-5 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {groups.map((group) => (
            <ShelfRow
              key={group.category}
              group={group}
              darkMode={darkMode}
              completedModuleIds={completedModuleIds}
            />
          ))}
        </div>
      </div>

      {/* Shared Floating Bottom Dock */}
      <BottomDock
        activeTab="books"
        continueHref={continueHref}
        lightSurface={!darkMode}
      />
    </main>
  );
}

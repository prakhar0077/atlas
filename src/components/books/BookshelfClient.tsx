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
  const scrollRef = useRef<HTMLDivElement>(null);
  const style = CATEGORY_SHELF_STYLES[group.category];

  const scrollByAmount = (delta: number) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section className="relative mx-auto w-full max-w-5xl px-4 sm:px-6">
      {/* Row Header */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h2
            className={`font-sans text-lg sm:text-xl font-bold tracking-tight truncate ${
              darkMode ? "text-zinc-100" : "text-stone-900"
            }`}
          >
            {group.category}
          </h2>
          <p
            className={`hidden sm:block text-xs mt-0.5 ${
              darkMode ? "text-zinc-400" : "text-stone-500"
            }`}
          >
            {style.description}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`text-xs font-medium tabular-nums ${
              darkMode ? "text-zinc-400" : "text-stone-500"
            }`}
          >
            {group.books.length} {group.books.length === 1 ? "book" : "books"}
          </span>
          <div className="hidden sm:flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollByAmount(-260)}
              aria-label={`Scroll ${group.category} left`}
              className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                darkMode
                  ? "border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white"
                  : "border-stone-300 text-stone-500 hover:bg-stone-200 hover:text-stone-900"
              }`}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(260)}
              aria-label={`Scroll ${group.category} right`}
              className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                darkMode
                  ? "border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white"
                  : "border-stone-300 text-stone-500 hover:bg-stone-200 hover:text-stone-900"
              }`}
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Books + Signature Floating Acrylic Shelf Rail */}
      <div className="relative pt-2 pb-7">
        {/* Scrollable book covers */}
        <div
          ref={scrollRef}
          className="relative z-10 flex gap-5 sm:gap-7 overflow-x-auto px-4 sm:px-8 pb-3 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                className="snap-start shrink-0"
              >
                <Link
                  href={`/books/${book.id}`}
                  className="group block w-[178px] sm:w-[205px] focus:outline-none"
                >
                  {/* Realistic Book Cover Card */}
                  <div
                    className={`relative aspect-[2/3] w-full overflow-hidden rounded-lg shadow-[0_14px_30px_-8px_rgba(15,23,42,0.38)] ring-1 ring-black/15 transition-transform duration-300 group-hover:-translate-y-2.5 group-hover:shadow-[0_22px_38px_-10px_rgba(15,23,42,0.48)]`}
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
                      <span className="rounded-full bg-black/45 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-white/95 backdrop-blur-sm">
                        {book.modules.length} units
                      </span>
                      {doneCount > 0 ? (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/90 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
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
                    <div className="absolute inset-x-3.5 bottom-9 sm:bottom-11 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
                      <h3 className="font-broadsheet text-[17px] sm:text-[19px] font-bold leading-[1.12] tracking-tight">
                        {book.title}
                      </h3>
                      <p className="mt-1 text-[11px] font-medium text-white/85 truncate">
                        {book.author}
                      </p>
                    </div>
                  </div>

                  {/* Subtle caption below shelf rail */}
                  <div className="mt-5 px-0.5">
                    <p
                      className={`text-xs font-semibold truncate ${
                        darkMode ? "text-zinc-200" : "text-stone-800"
                      }`}
                    >
                      {book.title}
                    </p>
                    <p
                      className={`text-[11px] truncate ${
                        darkMode ? "text-zinc-400" : "text-stone-500"
                      }`}
                    >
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
          className="pointer-events-none absolute inset-x-0 bottom-[70px] z-20 mx-auto h-12 sm:h-14 rounded-lg border shadow-[0_10px_24px_-6px_rgba(15,23,42,0.28),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-md"
          style={{
            backgroundColor: darkMode ? style.darkGlassBg : style.glassBg,
            borderColor: style.glassBorder,
          }}
        >
          {/* Left metallic pin screw */}
          <span className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-zinc-100 via-zinc-300 to-zinc-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_1px_3px_rgba(0,0,0,0.4)] ring-1 ring-black/20" />
          {/* Right metallic pin screw */}
          <span className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-zinc-100 via-zinc-300 to-zinc-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_1px_3px_rgba(0,0,0,0.4)] ring-1 ring-black/20" />
          {/* Glossy top sheen line */}
          <div className="absolute inset-x-2 top-0.5 h-px bg-white/55" />
        </div>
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
    Object.entries(modules).forEach(([id, rec]) => {
      if (rec.completed) set.add(id);
    });
    return set;
  }, [progress.bookProgress]);

  const continueTarget = useMemo(
    () => resolveContinueTarget(progress),
    [progress]
  );

  const continueHref = progress.bookProgress?.activeBook
    ? `/books/${progress.bookProgress.activeBook.bookId}/module/${progress.bookProgress.activeBook.moduleId}`
    : continueTarget
      ? `/course/${continueTarget.courseId}/lesson/${continueTarget.lessonId}`
      : "/books/ashtavakra-gita/module/ag-unit-1";

  return (
    <main
      className={`min-h-dvh pb-32 transition-colors duration-300 ${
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
          className={`flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition active:scale-95 ${
            darkMode
              ? "border-white/15 bg-white/10 text-amber-300 hover:bg-white/20"
              : "border-stone-300/80 bg-white/80 text-stone-700 hover:bg-white"
          }`}
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>

      {/* Centered Editorial Gallery Header */}
      <header className="px-4 pt-12 pb-10 text-center sm:pt-14 sm:pb-12">
        <p
          className={`text-xs sm:text-sm font-medium tracking-[0.14em] uppercase mb-1.5 ${
            darkMode ? "text-zinc-400" : "text-stone-500"
          }`}
        >
          My Library
        </p>
        <h1 className="font-broadsheet text-5xl sm:text-7xl font-bold tracking-[0.06em] uppercase leading-none">
          BOOKS
        </h1>
        <p
          className={`mx-auto mt-3 max-w-md text-xs sm:text-sm ${
            darkMode ? "text-zinc-400" : "text-stone-500"
          }`}
        >
          Visual, chapter-by-chapter book journeys designed for depth without fluff.
        </p>
      </header>

      {/* Acrylic Shelf Rows */}
      <div className="space-y-6 sm:space-y-8">
        {groups.map((group) => (
          <ShelfRow
            key={group.category}
            group={group}
            darkMode={darkMode}
            completedModuleIds={completedModuleIds}
          />
        ))}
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

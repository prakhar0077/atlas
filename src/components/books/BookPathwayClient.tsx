"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, Check, ChevronLeft, Moon, Sun } from "lucide-react";
import { Book } from "@/types/books";
import { useLearningProgress } from "@/hooks/useLearningProgress";

export function BookPathwayClient({ book }: { book: Book }) {
  const { progress, hydrated, completeBookModule } = useLearningProgress();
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

  // A completed legacy deck doesn't mean the replacement article was read.
  const records = book.modules.map((mod) => !hydrated ? undefined : mod.lessonId
    ? progress.lessons[mod.lessonId]
    : progress.bookProgress?.modules[mod.id]);
  const activeIndex = records.findIndex((record) => !record?.completed);

  return (
    <main
      className={`min-h-dvh pb-20 transition-colors duration-300 ${
        darkMode
          ? "bg-[#111317] text-zinc-100"
          : "bg-[#F8FAFC] text-slate-900"
      }`}
    >
      {/* Top Floating Bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between px-4 py-4 sm:px-6 backdrop-blur-md">
        <Link
          href="/books"
          aria-label="Back to Books Library"
          className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition active:scale-95 ${
            darkMode
              ? "border-white/15 bg-[#1B1E24]/90 text-zinc-100 hover:bg-[#242832]"
              : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
          }`}
        >
          <ChevronLeft className="h-5 w-5" />
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle light or dark theme"
          className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition active:scale-95 ${
            darkMode
              ? "border-white/15 bg-[#1B1E24]/90 text-amber-300"
              : "border-slate-200 bg-white text-slate-700"
          }`}
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>

      {/* Header */}
      <div className="mx-auto max-w-lg px-5 pt-2 pb-6 text-center">
        <p
          className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] mb-2"
          style={{ color: book.accentColor }}
        >
          BOOK PATHWAY
        </p>
        <h1 className="font-broadsheet text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
          {book.title}
        </h1>
        <p
          className={`mt-1.5 text-sm font-medium ${
            darkMode ? "text-zinc-300" : "text-slate-600"
          }`}
        >
          {book.author}
          {book.editionOrTranslator ? ` · ${book.editionOrTranslator}` : ""}
        </p>
        <p
          className={`mx-auto mt-3 max-w-md text-xs sm:text-sm leading-relaxed ${
            darkMode ? "text-zinc-400" : "text-slate-500"
          }`}
        >
          {book.tagline}
        </p>
      </div>

      {/* Vertical Unit Flow */}
      <div id="lessons" className="mx-auto max-w-lg scroll-mt-20 px-4 sm:px-5">
        {book.modules.some((mod) => mod.lessonId) && (
          <h2 className="mb-3 text-lg font-bold">Visual summaries</h2>
        )}
        {book.modules.map((mod, idx) => {
          const rec = records[idx];
          const href = mod.lessonId
            ? `/course/${book.id}/lesson/${mod.lessonId}`
            : `/books/${book.id}/module/${mod.id}`;
          const isCompleted = Boolean(rec?.completed);
          const isActive = idx === activeIndex && !isCompleted;
          const totalDots = Math.max(mod.slides.length, 4);
          const visitedCount = isCompleted
            ? totalDots
            : rec && "scrollPercent" in rec
              ? Math.floor(rec.scrollPercent * totalDots / 100)
              : rec?.visitedSlideIndices?.length ?? 0;

          return (
            <div key={mod.id} className="flex flex-col items-center">
              {/* Unit Divider Label on Active Card or First */}
              {(idx === 0 || isActive) && (
                <div className="flex w-full items-center gap-3 mb-4 mt-1">
                  <div
                    className={`h-px flex-1 ${
                      darkMode ? "bg-white/10" : "bg-slate-200"
                    }`}
                  />
                  <span
                    className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]"
                    style={{ color: book.accentColor }}
                  >
                    {mod.unitLabel}
                  </span>
                  <div
                    className={`h-px flex-1 ${
                      darkMode ? "bg-white/10" : "bg-slate-200"
                    }`}
                  />
                </div>
              )}

              {/* Active Highlighted Card (Matches Reference) */}
              {isActive ? (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className={`w-full rounded-3xl border-2 p-4 sm:p-5 shadow-lg ${
                    darkMode ? "bg-[#181B22]" : "bg-white"
                  }`}
                  style={{ borderColor: book.accentColor }}
                >
                  <div className="flex items-start gap-4">
                    <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-2xl shadow-md ring-1 ring-black/10">
                      <img
                        src={mod.thumbnailImage ?? book.coverImage}
                        alt={mod.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span
                          className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                            darkMode ? "text-zinc-400" : "text-slate-500"
                          }`}
                        >
                          {mod.unitLabel} · {mod.estimatedMinutes} min
                        </span>
                        {(mod.lessonId || mod.slides.length > 0) && (
                          <span
                            className="rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-white"
                            style={{ backgroundColor: book.accentColor }}
                          >
                            {mod.lessonId ? "Article · Scroll" : `${mod.slides.length} Visual Slides`}
                          </span>
                        )}
                      </div>
                      <h2 className="text-base sm:text-lg font-bold leading-snug">
                        {mod.title}
                      </h2>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          darkMode ? "text-zinc-400" : "text-slate-500"
                        }`}
                      >
                        {mod.subtitle}
                      </p>

                      {/* Progress Dots */}
                      <div className="mt-3 flex items-center gap-1.5">
                        {Array.from({ length: totalDots }).map((_, dotIdx) => (
                          <span
                            key={dotIdx}
                            className="h-2 w-2 rounded-full transition-colors"
                            style={{
                              backgroundColor:
                                dotIdx < visitedCount
                                  ? book.accentColor
                                  : darkMode
                                    ? "rgba(255,255,255,0.16)"
                                    : "#CBD5E1",
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Full-width Vibrant Pill Start/Continue CTA */}
                  <Link
                    href={href}
                    className="mt-5 flex w-full min-h-[46px] items-center justify-center rounded-full text-sm font-bold text-white shadow-md transition hover:brightness-110 active:scale-[0.98]"
                    style={{
                      background: `linear-gradient(135deg, ${book.accentColor}, ${book.accentColor}dd)`,
                    }}
                  >
                    {visitedCount > 0 || (mod.lessonId && rec) ? "Continue" : "Start"}
                  </Link>
                </motion.div>
              ) : (
                /* Compact Upcoming / Completed Card */
                <Link
                  href={href}
                  className={`group flex w-full items-center gap-3.5 rounded-2xl border p-3.5 shadow-sm transition hover:shadow-md ${
                    darkMode
                      ? "border-white/10 bg-[#171A20] hover:border-white/25"
                      : "border-slate-200/90 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl ring-1 ring-black/10">
                    <img
                      src={mod.thumbnailImage ?? book.coverImage}
                      alt={mod.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {isCompleted && (
                      <div className="absolute inset-0 flex items-center justify-center bg-emerald-600/80 text-white">
                        <Check className="h-5 w-5 stroke-[3]" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                          isCompleted
                            ? "text-emerald-500"
                            : darkMode
                              ? "text-zinc-500"
                              : "text-slate-400"
                        }`}
                      >
                        {mod.unitLabel}
                        {isCompleted ? " · Completed" : ""}
                      </span>
                      <span
                        className={`font-mono text-[10px] ${
                          darkMode ? "text-zinc-500" : "text-slate-400"
                        }`}
                      >
                        {mod.lessonId ? `${mod.estimatedMinutes} min · Article / Scroll` :
                          mod.slides.length > 0 ? `${mod.slides.length} slides` : "Preview"}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold leading-snug truncate">
                      {mod.title}
                    </h3>
                    <div className="mt-1.5 flex items-center gap-1.5">
                      {Array.from({ length: totalDots }).map((_, dotIdx) => (
                        <span
                          key={dotIdx}
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor: isCompleted
                              ? "#10B981"
                              : dotIdx < visitedCount
                                ? book.accentColor
                                : darkMode
                                  ? "rgba(255,255,255,0.16)"
                                  : "#CBD5E1",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </Link>
              )}

              {/* Skip Link Under Active Card */}
              {isActive && !mod.lessonId && idx < book.modules.length - 1 && (
                <button
                  type="button"
                  onClick={() => completeBookModule(book.id, mod.id, true)}
                  className="mt-3 text-xs font-semibold transition hover:underline min-h-[32px] px-3"
                  style={{ color: book.accentColor }}
                >
                  Skip
                </button>
              )}

              {/* Dotted Downward Connecting Arrow */}
              {idx < book.modules.length - 1 && (
                <div className="my-2 flex flex-col items-center">
                  <div
                    className={`h-6 w-px border-l-2 border-dotted ${
                      darkMode ? "border-zinc-700" : "border-slate-300"
                    }`}
                  />
                  <ArrowDown
                    className={`-mt-1 h-4 w-4 ${
                      darkMode ? "text-zinc-600" : "text-slate-400"
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}

"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  Check,
  CheckCircle2,
  ChevronLeft,
  Heart,
  MessageSquare,
  Moon,
  Share2,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { Book, BookModule, ImprintSlide } from "@/types/books";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { ImprintVisualStage } from "@/components/books/ImprintDiagrams";

interface ImprintDeckClientProps {
  book: Book;
  mod: BookModule;
  nextModule?: BookModule;
}

export function ImprintDeckClient({
  book,
  mod,
  nextModule,
}: ImprintDeckClientProps) {
  const {
    progress,
    setBookActiveSlide,
    completeBookModule,
    toggleBookSlideBookmark,
    saveBookSlideNote,
  } = useLearningProgress();

  const scrollerRef = useRef<HTMLDivElement>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [deepDiveSlide, setDeepDiveSlide] = useState<ImprintSlide | null>(null);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState("");
  const [copiedToast, setCopiedToast] = useState(false);

  const hasSlides = mod.slides.length > 0;
  const totalDeckCards = hasSlides ? mod.slides.length + 1 : 1; // +1 outro card
  const currentSlide: ImprintSlide | undefined = mod.slides[activeIndex];
  const currentSlideKey = currentSlide ? `${mod.id}:${currentSlide.id}` : "";
  const isBookmarked = Boolean(
    currentSlideKey &&
      progress.bookProgress?.bookmarkedSlides?.includes(currentSlideKey)
  );
  const isCompleted = Boolean(progress.bookProgress?.modules?.[mod.id]?.completed);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("atlas-books-dark");
      if (saved === "1") setDarkMode(true);
    } catch {
      // ignore
    }
  }, []);

  // Track active slide progress in localStorage
  useEffect(() => {
    if (hasSlides && activeIndex < mod.slides.length) {
      setBookActiveSlide(book.id, mod.id, activeIndex);
    }
  }, [activeIndex, book.id, mod.id, mod.slides.length, hasSlides, setBookActiveSlide]);

  // Sync draft when opening notes drawer
  useEffect(() => {
    if (notesOpen && currentSlideKey) {
      setNoteDraft(progress.bookProgress?.notes?.[currentSlideKey] ?? "");
    }
  }, [notesOpen, currentSlideKey, progress.bookProgress?.notes]);

  // Track scroll snap position
  const handleScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollTop / Math.max(1, el.clientHeight));
    if (idx !== activeIndex && idx >= 0 && idx < totalDeckCards) {
      setActiveIndex(idx);
    }
  }, [activeIndex, totalDeckCards]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (deepDiveSlide || notesOpen) {
        if (e.key === "Escape") {
          setDeepDiveSlide(null);
          setNotesOpen(false);
        }
        return;
      }
      const el = scrollerRef.current;
      if (!el) return;
      if (e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        const next = Math.min(totalDeckCards - 1, activeIndex + 1);
        el.scrollTo({ top: next * el.clientHeight, behavior: "smooth" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev = Math.max(0, activeIndex - 1);
        el.scrollTo({ top: prev * el.clientHeight, behavior: "smooth" });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, totalDeckCards, deepDiveSlide, notesOpen]);

  const handleShare = async () => {
    const quoteText = currentSlide
      ? `"${currentSlide.headline}" — ${currentSlide.body}\n\n(${currentSlide.sourceFooter})`
      : `${mod.title} — ${book.title}`;
    try {
      await navigator.clipboard.writeText(quoteText);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = quoteText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 1800);
  };

  const progressPercent = useMemo(() => {
    if (!hasSlides) return 100;
    return Math.round(((activeIndex + 1) / totalDeckCards) * 100);
  }, [activeIndex, totalDeckCards, hasSlides]);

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

  return (
    <div
      className={`relative h-[100dvh] w-full overflow-hidden transition-colors duration-300 ${
        darkMode ? "bg-[#0F1216] text-zinc-100" : "bg-[#EFF1F5] text-slate-900"
      }`}
    >
      {/* Floating Top Chrome */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 pt-3.5 sm:px-6">
        <Link
          href={`/books/${book.id}`}
          aria-label="Back to Book Pathway"
          className={`pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition active:scale-95 ${
            darkMode
              ? "border-white/15 bg-[#1B1F26]/90 text-white hover:bg-[#252B35]"
              : "border-slate-200 bg-white/95 text-slate-800 hover:bg-white"
          }`}
        >
          <ChevronLeft className="h-5 w-5" />
        </Link>

        <div
          className={`pointer-events-auto flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-mono font-semibold backdrop-blur-md ${
            darkMode
              ? "border-white/15 bg-[#1B1F26]/85 text-zinc-300"
              : "border-slate-200 bg-white/90 text-slate-600"
          }`}
        >
          <span>{mod.unitLabel}</span>
          {hasSlides && (
            <>
              <span className="opacity-40">·</span>
              <span className="tabular-nums">
                {Math.min(activeIndex + 1, totalDeckCards)} / {totalDeckCards}
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle light or dark mode"
          className={`pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition active:scale-95 ${
            darkMode
              ? "border-white/15 bg-[#1B1F26]/90 text-amber-300"
              : "border-slate-200 bg-white/95 text-slate-700"
          }`}
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </header>

      {/* Main Vertical Snap-Scroll Deck */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="h-[100dvh] w-full overflow-y-auto snap-y snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {hasSlides ? (
          <>
            {mod.slides.map((slide, idx) => (
              <section
                key={slide.id}
                className="flex h-[100dvh] w-full snap-start snap-always items-center justify-center px-3.5 pt-16 pb-[74px] sm:px-6"
              >
                <motion.article
                  initial={{ opacity: 0.92, scale: 0.985 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.35 }}
                  className={`flex h-full w-full max-w-[480px] md:max-w-[540px] flex-col overflow-hidden rounded-3xl shadow-[0_18px_45px_-14px_rgba(15,23,42,0.18)] ring-1 ${
                    darkMode
                      ? "bg-[#171A1F] ring-white/10"
                      : "bg-white ring-slate-200/80"
                  }`}
                >
                  {/* Upper 50% Animated Visual Stage */}
                  <div
                    className={`relative h-[48%] sm:h-[51%] w-full shrink-0 overflow-hidden ${
                      darkMode ? "bg-[#111419]" : "bg-[#FAFBFD]"
                    }`}
                  >
                    <ImprintVisualStage
                      visual={slide.visual}
                      accentColor={book.accentColor}
                      darkMode={darkMode}
                    />
                  </div>

                  {/* Lower 50% Deep Non-Diluted Content */}
                  <div className="flex flex-1 flex-col justify-between px-5 pt-4 pb-4 sm:px-7 sm:pt-5 sm:pb-5 overflow-y-auto">
                    <div>
                      {slide.eyebrow && (
                        <p
                          className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
                          style={{ color: book.accentColor }}
                        >
                          {slide.eyebrow}
                        </p>
                      )}

                      <h2 className="font-serif text-[21px] sm:text-[24px] font-semibold leading-[1.22] tracking-tight text-center">
                        {slide.headline}
                      </h2>

                      <p
                        className={`mt-2.5 text-[13.5px] sm:text-[14.5px] leading-[1.6] text-center ${
                          darkMode ? "text-zinc-300" : "text-slate-600"
                        }`}
                      >
                        {slide.body}
                      </p>

                      {/* Expandable Deep Commentary / Original Example Trigger */}
                      {slide.deepDiveExample && (
                        <div className="mt-3.5 flex justify-center">
                          <button
                            type="button"
                            onClick={() => setDeepDiveSlide(slide)}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold shadow-sm transition active:scale-95"
                            style={{
                              borderColor: `${book.accentColor}55`,
                              backgroundColor: `${book.accentColor}14`,
                              color: darkMode ? "#E2E8F0" : book.accentColor,
                            }}
                          >
                            <span>Read {slide.deepDiveExample.label}</span>
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Source Footer */}
                    <div className="mt-3 pt-2.5 border-t border-current/10 text-center">
                      <p
                        className={`font-serif italic text-[11px] leading-snug ${
                          darkMode ? "text-zinc-400" : "text-slate-500"
                        }`}
                      >
                        {slide.sourceFooter}
                      </p>
                      {idx === 0 && (
                        <p
                          className={`mt-1 font-mono text-[10px] uppercase tracking-widest opacity-55`}
                        >
                          Swipe up for next insight ↑
                        </p>
                      )}
                    </div>
                  </div>
                </motion.article>
              </section>
            ))}

            {/* Final Completion Card */}
            <section className="flex h-[100dvh] w-full snap-start snap-always items-center justify-center px-3.5 pt-16 pb-[74px] sm:px-6">
              <div
                className={`flex h-full w-full max-w-[480px] md:max-w-[540px] flex-col items-center justify-center rounded-3xl p-7 text-center shadow-[0_18px_45px_-14px_rgba(15,23,42,0.18)] ring-1 ${
                  darkMode
                    ? "bg-[#171A1F] ring-white/10"
                    : "bg-white ring-slate-200/80"
                }`}
              >
                <div
                  className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg"
                  style={{ backgroundColor: book.accentColor }}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-8 w-8" />
                  ) : (
                    <Sparkles className="h-8 w-8" />
                  )}
                </div>
                <p
                  className="font-mono text-[11px] font-bold uppercase tracking-[0.18em]"
                  style={{ color: book.accentColor }}
                >
                  {mod.unitLabel} Complete
                </p>
                <h2 className="mt-2 font-broadsheet text-2xl sm:text-3xl font-bold leading-tight">
                  {mod.title}
                </h2>
                <p
                  className={`mt-3 max-w-sm text-sm leading-relaxed ${
                    darkMode ? "text-zinc-400" : "text-slate-500"
                  }`}
                >
                  Mark this unit complete to save your progress and unlock the next step in{" "}
                  <span className="font-semibold">{book.title}</span>.
                </p>

                <button
                  type="button"
                  onClick={() => completeBookModule(book.id, mod.id, true)}
                  className="mt-6 flex min-h-[48px] w-full max-w-xs items-center justify-center gap-2 rounded-full px-6 text-sm font-bold text-white shadow-md transition active:scale-95"
                  style={{
                    backgroundColor: isCompleted ? "#10B981" : book.accentColor,
                  }}
                >
                  <Check className="h-4 w-4 stroke-[3]" />
                  {isCompleted ? "Completed!" : "Mark Unit Complete"}
                </button>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                  {nextModule && (
                    <Link
                      href={`/books/${book.id}/module/${nextModule.id}`}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition ${
                        darkMode
                          ? "border-white/15 bg-white/5 hover:bg-white/10"
                          : "border-slate-300 bg-slate-50 hover:bg-slate-100"
                      }`}
                    >
                      <span>Next: {nextModule.unitLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  <Link
                    href={`/books/${book.id}`}
                    className={`inline-flex min-h-[40px] items-center px-3 text-xs font-semibold hover:underline ${
                      darkMode ? "text-zinc-400" : "text-slate-500"
                    }`}
                  >
                    Back to Pathway
                  </Link>
                </div>
              </div>
            </section>
          </>
        ) : (
          /* Clean Module Preview State (for Units 2+ awaiting full slide content) */
          <section className="flex h-[100dvh] w-full snap-start items-center justify-center px-4 pt-16 pb-20">
            <div
              className={`w-full max-w-[480px] overflow-hidden rounded-3xl shadow-[0_18px_45px_-14px_rgba(15,23,42,0.18)] ring-1 ${
                darkMode
                  ? "bg-[#171A1F] ring-white/10"
                  : "bg-white ring-slate-200/80"
              }`}
            >
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={mod.thumbnailImage ?? book.coverImage}
                  alt={mod.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <div className="absolute inset-x-5 bottom-4 text-white">
                  <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                    {mod.unitLabel} · Module Preview
                  </span>
                  <h2 className="mt-1.5 font-broadsheet text-2xl font-bold leading-tight">
                    {mod.title}
                  </h2>
                </div>
              </div>
              <div className="p-6 text-center">
                <p
                  className={`text-sm leading-relaxed ${
                    darkMode ? "text-zinc-300" : "text-slate-600"
                  }`}
                >
                  {mod.subtitle}
                </p>
                <p
                  className={`mt-3 text-xs leading-relaxed ${
                    darkMode ? "text-zinc-400" : "text-slate-500"
                  }`}
                >
                  The full animated Imprint slide deck and deep commentary for this unit are ready to be authored next.
                </p>
                <div className="mt-6 flex flex-col gap-2.5">
                  <Link
                    href={`/books/${book.id}`}
                    className="flex min-h-[46px] w-full items-center justify-center rounded-full text-sm font-bold text-white transition active:scale-95"
                    style={{ backgroundColor: book.accentColor }}
                  >
                    Return to Book Pathway
                  </Link>
                  {book.id === "ashtavakra-gita" && (
                    <Link
                      href="/books/ashtavakra-gita/module/ag-unit-1"
                      className="text-xs font-semibold hover:underline"
                      style={{ color: book.accentColor }}
                    >
                      Open Unit 1 Interactive Deck →
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Bottom Bar (Matches Reference: Progress bar left + 3 icons right) */}
      <footer
        className={`fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 px-5 pb-5 pt-3 backdrop-blur-md ${
          darkMode ? "bg-[#0F1216]/85" : "bg-[#EFF1F5]/85"
        }`}
      >
        <div
          className={`h-2 flex-1 overflow-hidden rounded-full ${
            darkMode ? "bg-white/12" : "bg-slate-300/80"
          }`}
        >
          <motion.div
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{ backgroundColor: book.accentColor }}
          />
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            disabled={!currentSlide}
            onClick={() => setNotesOpen(true)}
            aria-label="Open reflection notes"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition active:scale-90 disabled:opacity-40 ${
              darkMode
                ? "border-white/15 bg-white/5 text-zinc-200 hover:bg-white/15"
                : "border-slate-200 bg-white text-slate-600 shadow-sm hover:bg-slate-50"
            }`}
          >
            <MessageSquare className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Copy insight quote"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition active:scale-90 ${
              darkMode
                ? "border-white/15 bg-white/5 text-zinc-200 hover:bg-white/15"
                : "border-slate-200 bg-white text-slate-600 shadow-sm hover:bg-slate-50"
            }`}
          >
            {copiedToast ? (
              <Check className="h-4 w-4 text-emerald-500" />
            ) : (
              <Share2 className="h-4 w-4" />
            )}
          </button>

          <motion.button
            type="button"
            disabled={!currentSlide}
            whileTap={{ scale: 0.8 }}
            onClick={() => {
              if (currentSlideKey) toggleBookSlideBookmark(currentSlideKey);
            }}
            aria-label="Bookmark insight"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition disabled:opacity-40 ${
              isBookmarked
                ? "border-rose-500/40 bg-rose-500/15 text-rose-500"
                : darkMode
                  ? "border-white/15 bg-white/5 text-zinc-200 hover:bg-white/15"
                  : "border-slate-200 bg-white text-slate-600 shadow-sm hover:bg-slate-50"
            }`}
          >
            <Heart
              className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`}
            />
          </motion.button>
        </div>
      </footer>

      {/* Copy Toast */}
      <AnimatePresence>
        {copiedToast && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white shadow-lg"
          >
            Insight copied to clipboard
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Up Deep Dive / Original Example Sheet */}
      <AnimatePresence>
        {deepDiveSlide?.deepDiveExample && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeepDiveSlide(null)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className={`fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[80dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl p-6 pb-8 shadow-2xl ${
                darkMode
                  ? "bg-[#1B1F27] text-zinc-100"
                  : "bg-white text-slate-900"
              }`}
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <p
                    className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
                    style={{ color: book.accentColor }}
                  >
                    Deep Dive Commentary
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold leading-snug">
                    {deepDiveSlide.deepDiveExample.label}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDeepDiveSlide(null)}
                  aria-label="Close commentary"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    darkMode
                      ? "bg-white/10 text-zinc-200 hover:bg-white/20"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p
                className={`font-serif text-[16.5px] leading-[1.75] ${
                  darkMode ? "text-zinc-200" : "text-slate-700"
                }`}
              >
                {deepDiveSlide.deepDiveExample.content}
              </p>

              <p
                className={`mt-5 pt-4 border-t border-current/10 font-serif italic text-xs ${
                  darkMode ? "text-zinc-400" : "text-slate-500"
                }`}
              >
                {deepDiveSlide.sourceFooter}
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Slide-Up Reflection Notes Drawer */}
      <AnimatePresence>
        {notesOpen && currentSlide && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNotesOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className={`fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-xl rounded-t-3xl p-6 pb-8 shadow-2xl ${
                darkMode
                  ? "bg-[#1B1F27] text-zinc-100"
                  : "bg-white text-slate-900"
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p
                    className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
                    style={{ color: book.accentColor }}
                  >
                    Private Reflection Note
                  </p>
                  <h3 className="text-base font-bold leading-snug">
                    {currentSlide.headline}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setNotesOpen(false)}
                  aria-label="Close notes"
                  className={`flex h-9 w-9 items-center justify-center rounded-full ${
                    darkMode ? "bg-white/10" : "bg-slate-100"
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <textarea
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                rows={4}
                placeholder="Write a personal takeaway or real-life example (saved locally)..."
                className={`w-full rounded-2xl border p-3.5 text-sm leading-relaxed focus:outline-none focus:ring-2 ${
                  darkMode
                    ? "border-white/15 bg-black/30 text-white focus:ring-teal-500/50"
                    : "border-slate-300 bg-slate-50 text-slate-900 focus:ring-teal-600/40"
                }`}
              />
              <button
                type="button"
                onClick={() => {
                  saveBookSlideNote(currentSlideKey, noteDraft);
                  setNotesOpen(false);
                }}
                className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-full text-sm font-bold text-white transition active:scale-95"
                style={{ backgroundColor: book.accentColor }}
              >
                Save Note Locally
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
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
import { EASE_OUT, SPRING_SNAPPY, SPRING_SOFT } from "@/lib/motion";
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
    hydrated,
    setBookActiveSlide,
    completeBookModule,
    toggleBookSlideBookmark,
    saveBookSlideNote,
  } = useLearningProgress();

  const scrollerRef = useRef<HTMLDivElement>(null);
  const hasRestoredRef = useRef(false);
  const [darkMode, setDarkMode] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showResumedPill, setShowResumedPill] = useState(false);
  const [deepDiveSlide, setDeepDiveSlide] = useState<ImprintSlide | null>(null);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState("");
  const [copiedToast, setCopiedToast] = useState(false);

  const hasSlides = mod.slides.length > 0;
  const totalDeckCards = hasSlides ? mod.slides.length + 1 : 1;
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
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Reset restore guard when changing modules
  useEffect(() => {
    hasRestoredRef.current = false;
    setShowResumedPill(false);
  }, [mod.id]);

  // Restore saved active slide index on mount after hydration for incomplete modules
  useEffect(() => {
    if (!hydrated || hasRestoredRef.current) return;
    hasRestoredRef.current = true;

    if (!hasSlides) return;
    const savedMod = progress.bookProgress?.modules?.[mod.id];
    if (!savedMod || savedMod.completed || savedMod.activeSlideIndex <= 0) {
      return;
    }

    const targetIdx = Math.min(savedMod.activeSlideIndex, mod.slides.length - 1);
    if (targetIdx <= 0) return;

    setActiveIndex(targetIdx);
    setShowResumedPill(true);

    const rafId = requestAnimationFrame(() => {
      const el = scrollerRef.current;
      if (el) {
        el.scrollTo({
          top: targetIdx * el.clientHeight,
          behavior: "instant" as ScrollBehavior,
        });
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [hydrated, hasSlides, mod.id, mod.slides.length, progress.bookProgress?.modules]);

  useEffect(() => {
    if (!hydrated || !hasRestoredRef.current) return;
    if (hasSlides && activeIndex < mod.slides.length) {
      setBookActiveSlide(book.id, mod.id, activeIndex);
    }
  }, [
    hydrated,
    activeIndex,
    book.id,
    mod.id,
    mod.slides.length,
    hasSlides,
    setBookActiveSlide,
  ]);

  useEffect(() => {
    if (notesOpen && currentSlideKey) {
      setNoteDraft(progress.bookProgress?.notes?.[currentSlideKey] ?? "");
    }
  }, [notesOpen, currentSlideKey, progress.bookProgress?.notes]);

  const handleScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollTop / Math.max(1, el.clientHeight));
    if (idx !== activeIndex && idx >= 0 && idx < totalDeckCards) {
      setActiveIndex(idx);
    }
  }, [activeIndex, totalDeckCards]);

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

  const handleJumpToStart = () => {
    setShowResumedPill(false);
    setActiveIndex(0);
    scrollerRef.current?.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <MotionConfig reducedMotion="user">
    <div
      className={`relative h-[100dvh] w-full overflow-hidden transition-colors duration-300 ${
        darkMode ? "bg-[#0D1015] text-zinc-100" : "bg-[#F4F5F7] text-[#17191C]"
      }`}
    >
      {/* Minimal Imprint Top Bar: Back Button + Sleek Centered Progress Track + Theme Toggle */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center gap-3 px-4 pt-4 sm:px-6">
        <Link
          href={`/books/${book.id}`}
          aria-label="Back to Book Pathway"
          className={`pointer-events-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition active:scale-95 ${
            darkMode
              ? "bg-white/10 text-white hover:bg-white/15"
              : "bg-white/90 text-slate-800 shadow-sm hover:bg-white"
          }`}
        >
          <ChevronLeft className="h-5 w-5" />
        </Link>

        {/* Sleek Horizontal Progress Bar (Matches Imprint Screenshot) */}
        <div className="mx-auto flex-1 max-w-sm">
          <div
            className={`h-1.5 w-full overflow-hidden rounded-full ${
              darkMode ? "bg-white/15" : "bg-black/10"
            }`}
          >
            <motion.div
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: reduceMotion ? 0.01 : 0.35, ease: EASE_OUT }}
              className="h-full rounded-full"
              style={{ backgroundColor: book.accentColor }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle light or dark mode"
          className={`pointer-events-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition active:scale-95 ${
            darkMode
              ? "bg-white/10 text-amber-300 hover:bg-white/15"
              : "bg-white/90 text-slate-700 shadow-sm hover:bg-white"
          }`}
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </header>

      {/* One-time dismissible Resume Pill */}
      <AnimatePresence>
        {showResumedPill && (
          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={SPRING_SNAPPY}
            className="fixed left-1/2 top-16 z-30 -translate-x-1/2"
          >
            <div
              className={`inline-flex items-center gap-1 rounded-full border pl-3 pr-1.5 py-1 text-[11px] font-semibold shadow-md backdrop-blur-md whitespace-nowrap ${
                darkMode
                  ? "border-white/15 bg-[#1B1F27]/95 text-zinc-100"
                  : "border-slate-200 bg-white/95 text-slate-800"
              }`}
            >
              <button
                type="button"
                onClick={handleJumpToStart}
                className="inline-flex items-center gap-1.5 min-h-[28px] hover:underline"
              >
                <span>Resumed where you left off</span>
                <span style={{ color: book.accentColor }}>· Top</span>
              </button>
              <button
                type="button"
                onClick={() => setShowResumedPill(false)}
                aria-label="Dismiss resumed notice"
                className="flex h-6 w-6 items-center justify-center rounded-full opacity-60 hover:opacity-100 transition"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Immersive Box-Free Vertical Snap-Scroll Canvas */}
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
                className="flex h-[100dvh] w-full snap-start snap-always flex-col justify-between px-5 pt-20 pb-24 sm:px-10 md:px-12"
              >
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0.9, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={reduceMotion ? { duration: 0.01 } : SPRING_SOFT}
                  className="mx-auto flex h-full w-full max-w-[560px] flex-col justify-between"
                >
                  {/* Top Open Editorial Copy (Zero Box!) */}
                  <div className="pt-1 sm:pt-3">
                    {slide.eyebrow && (
                      <p
                        className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] opacity-80"
                        style={{ color: book.accentColor }}
                      >
                        {slide.eyebrow}
                      </p>
                    )}

                    <h2 className="font-sans text-[23px] sm:text-[28px] font-semibold leading-[1.2] tracking-tight">
                      {slide.headline}
                    </h2>

                    <p
                      className={`mt-3 text-[15px] sm:text-[16.5px] leading-[1.6] ${
                        darkMode ? "text-zinc-300" : "text-slate-600"
                      }`}
                    >
                      {slide.body}
                    </p>
                  </div>

                  {/* Center Open Floating Visual Stage (Zero Rectangular Card Box!) */}
                  <div className="my-4 flex min-h-[210px] max-h-[38dvh] flex-1 w-full items-center justify-center">
                    <ImprintVisualStage
                      visual={slide.visual}
                      accentColor={book.accentColor}
                      darkMode={darkMode}
                      reduceMotion={reduceMotion}
                      isActive={Math.abs(idx - activeIndex) <= 1}
                    />
                  </div>

                  {/* Quiet Footer Row: Deep Commentary Trigger + Attribution */}
                  <div className="flex flex-col items-center gap-2.5 text-center pb-1">
                    {slide.deepDiveExample && (
                      <button
                        type="button"
                        onClick={() => setDeepDiveSlide(slide)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition active:scale-95"
                        style={{
                          backgroundColor: darkMode
                            ? `${book.accentColor}2A`
                            : `${book.accentColor}16`,
                          color: darkMode ? "#E2E8F0" : book.accentColor,
                        }}
                      >
                        <span>{slide.deepDiveExample.label}</span>
                        <ArrowUp className="h-3.5 w-3.5 shrink-0" />
                      </button>
                    )}

                    <p
                      className={`font-serif italic text-[11px] leading-snug ${
                        darkMode ? "text-zinc-500" : "text-slate-400"
                      }`}
                    >
                      {slide.sourceFooter}
                      {idx === 0 && (
                        <span className="ml-2 font-mono not-italic text-[9.5px] uppercase tracking-widest opacity-80">
                          · Swipe up
                        </span>
                      )}
                    </p>
                  </div>
                </motion.div>
              </section>
            ))}

            {/* Final Completion Screen — Clean Open Canvas */}
            <section className="flex h-[100dvh] w-full snap-start snap-always flex-col items-center justify-center px-6 pt-20 pb-24 text-center">
              <div className="mx-auto flex w-full max-w-[460px] flex-col items-center">
                <div
                  className="mb-5 flex h-16 w-16 items-center justify-center rounded-full text-white shadow-lg"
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
                <h2 className="mt-2 font-broadsheet text-3xl sm:text-4xl font-bold leading-tight">
                  {mod.title}
                </h2>
                <p
                  className={`mt-3 text-sm sm:text-base leading-relaxed ${
                    darkMode ? "text-zinc-400" : "text-slate-500"
                  }`}
                >
                  Mark this unit complete to save your progress in{" "}
                  <span className="font-semibold">{book.title}</span>.
                </p>

                <button
                  type="button"
                  onClick={() => completeBookModule(book.id, mod.id, true)}
                  className="mt-7 flex min-h-[48px] w-full max-w-xs items-center justify-center gap-2 rounded-full px-6 text-sm font-bold text-white shadow-md transition active:scale-95"
                  style={{
                    backgroundColor: isCompleted ? "#10B981" : book.accentColor,
                  }}
                >
                  <Check className="h-4 w-4 stroke-[3]" />
                  {isCompleted ? "Completed!" : "Mark Unit Complete"}
                </button>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  {nextModule && (
                    <Link
                      href={`/books/${book.id}/module/${nextModule.id}`}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition ${
                        darkMode
                          ? "bg-white/10 hover:bg-white/15"
                          : "bg-black/5 hover:bg-black/10"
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
          /* Clean Open Module Preview (for Units 2+ awaiting slide content) */
          <section className="flex h-[100dvh] w-full snap-start flex-col items-center justify-center px-6 pt-20 pb-24 text-center">
            <div className="mx-auto w-full max-w-[440px]">
              <img
                src={mod.thumbnailImage ?? book.coverImage}
                alt={mod.title}
                className="mx-auto mb-6 h-52 w-full max-w-[320px] rounded-2xl object-cover shadow-md"
              />
              <p
                className="font-mono text-[11px] font-bold uppercase tracking-[0.18em]"
                style={{ color: book.accentColor }}
              >
                {mod.unitLabel} · Module Preview
              </p>
              <h2 className="mt-2 font-broadsheet text-2xl sm:text-3xl font-bold leading-tight">
                {mod.title}
              </h2>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  darkMode ? "text-zinc-300" : "text-slate-600"
                }`}
              >
                {mod.subtitle}
              </p>
              <div className="mt-7 flex flex-col gap-2.5">
                <Link
                  href={`/books/${book.id}`}
                  className="mx-auto flex min-h-[46px] w-full max-w-xs items-center justify-center rounded-full text-sm font-bold text-white transition active:scale-95"
                  style={{ backgroundColor: book.accentColor }}
                >
                  Return to Book Pathway
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Imprint-Style Centered Floating Frosted Bottom Action Pill */}
      <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex items-center justify-center gap-3 px-4 pb-6 pt-2">
        <div
          className={`pointer-events-auto flex items-center gap-2 rounded-full px-2.5 py-2 backdrop-blur-xl shadow-lg ${
            darkMode
              ? "bg-white/10 border border-white/10"
              : "bg-black/[0.06] border border-black/[0.05]"
          }`}
        >
          <button
            type="button"
            disabled={!currentSlide}
            onClick={() => setNotesOpen(true)}
            aria-label="Open reflection notes"
            className={`flex h-10 w-10 items-center justify-center rounded-full transition active:scale-90 disabled:opacity-35 ${
              darkMode
                ? "bg-white/12 text-zinc-100 hover:bg-white/20"
                : "bg-[#6E737B] text-white hover:bg-[#575C63]"
            }`}
          >
            <MessageSquare className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Copy insight quote"
            className={`flex h-10 w-10 items-center justify-center rounded-full transition active:scale-90 ${
              darkMode
                ? "bg-white/12 text-zinc-100 hover:bg-white/20"
                : "bg-[#6E737B] text-white hover:bg-[#575C63]"
            }`}
          >
            {copiedToast ? (
              <Check className="h-4 w-4 text-emerald-300" />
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
            className={`flex h-10 w-10 items-center justify-center rounded-full transition disabled:opacity-35 ${
              isBookmarked
                ? "bg-rose-500 text-white"
                : darkMode
                  ? "bg-white/12 text-zinc-100 hover:bg-white/20"
                  : "bg-[#6E737B] text-white hover:bg-[#575C63]"
            }`}
          >
            <Heart className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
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
            className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white shadow-lg"
          >
            Insight copied to clipboard
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Up Deep Dive Commentary Sheet */}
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
              initial={reduceMotion ? { opacity: 1 } : { y: "100%" }}
              animate={{ y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { y: "100%" }}
              transition={reduceMotion ? { duration: 0.1 } : SPRING_SNAPPY}
              className={`fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[80dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl p-6 pb-9 shadow-2xl ${
                darkMode
                  ? "bg-[#1A1E26] text-zinc-100"
                  : "bg-white text-slate-900"
              }`}
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-current opacity-20" />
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
                className={`whitespace-pre-line font-serif text-[16.5px] leading-[1.78] ${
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
              initial={reduceMotion ? { opacity: 1 } : { y: "100%" }}
              animate={{ y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { y: "100%" }}
              transition={reduceMotion ? { duration: 0.1 } : SPRING_SNAPPY}
              className={`fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-xl rounded-t-3xl p-6 pb-9 shadow-2xl ${
                darkMode
                  ? "bg-[#1A1E26] text-zinc-100"
                  : "bg-white text-slate-900"
              }`}
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-current opacity-20" />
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
    </MotionConfig>
  );
}

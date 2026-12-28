"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  List,
  Moon,
  PauseCircle,
  Sparkles,
  Sun,
} from "lucide-react";
import { Course, Lesson, Module } from "@/types/curriculum";
import { buildScrollSlides, ScrollSlide } from "@/utils/scrollChunker";
import { useReader } from "@/components/reader/ReaderContext";
import { SingleStoryBlock } from "@/components/reader/StoryBlockRenderer";
import { FormatPill } from "@/components/ui/FormatPill";
import { LessonBlueprintView } from "@/components/reader/LessonBlueprintView";

interface ScrollDeckViewProps {
  course: Course;
  module: Module;
  lesson: Lesson;
  nextLesson: Lesson | null;
  initialBlockId: string | null;
  jumpToBlockId: string | null;
  onJumpConsumed: () => void;
  hasAnchors: boolean;
  isCompleted: boolean;
  isBookmarked: boolean;
  celebrating: boolean;
  onToggleDarkInk: () => void;
  onToggleReduceMotion: () => void;
  onToggleBookmark: () => void;
  onOpenContents: () => void;
  onSwitchToArticle: () => void;
  onActiveSlideChange: (sourceBlockId: string, scrollPct: number) => void;
  onCompleteAndContinue: () => void;
}

export function ScrollDeckView({
  course,
  module,
  lesson,
  nextLesson,
  initialBlockId,
  jumpToBlockId,
  onJumpConsumed,
  hasAnchors,
  isCompleted,
  isBookmarked,
  celebrating,
  onToggleDarkInk,
  onToggleReduceMotion,
  onToggleBookmark,
  onOpenContents,
  onSwitchToArticle,
  onActiveSlideChange,
  onCompleteAndContinue,
}: ScrollDeckViewProps) {
  const {
    darkInk,
    reduceMotion,
    artTheme,
    artDirection,
    accentPrimary,
    accentSecondary,
    textOnAccent,
  } = useReader();

  const slides = useMemo<ScrollSlide[]>(
    () => buildScrollSlides({ course, module, lesson }),
    [course, module, lesson]
  );

  const deckRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [bookmarkPop, setBookmarkPop] = useState(false);

  const scrollToSlideIndex = useCallback(
    (idx: number, instant = false) => {
      const container = deckRef.current;
      if (!container) return;
      const clamped = Math.max(0, Math.min(slides.length - 1, idx));
      const el = container.querySelector<HTMLElement>(
        `[data-slide-idx="${clamped}"]`
      );
      if (el) {
        el.scrollIntoView({
          behavior: instant || reduceMotion ? "auto" : "smooth",
          block: "start",
        });
        setActiveIdx(clamped);
      }
    },
    [slides.length, reduceMotion]
  );

  // Restore position from initialBlockId when entering Scroll mode
  useEffect(() => {
    if (!initialBlockId) return;
    const matchIdx = slides.findIndex(
      (s) => s.sourceBlockId === initialBlockId
    );
    if (matchIdx > 0) {
      requestAnimationFrame(() => scrollToSlideIndex(matchIdx, true));
    }
    // Only run on mount of ScrollDeckView
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle ContentsDrawer jumps while already in Scroll mode
  useEffect(() => {
    if (!jumpToBlockId) return;
    const matchIdx = slides.findIndex(
      (s) => s.sourceBlockId === jumpToBlockId
    );
    if (matchIdx >= 0) {
      scrollToSlideIndex(matchIdx);
    }
    onJumpConsumed();
  }, [jumpToBlockId, slides, scrollToSlideIndex, onJumpConsumed]);

  // Track currently visible slide via IntersectionObserver
  useEffect(() => {
    const container = deckRef.current;
    if (!container) return;

    const slideEls = Array.from(
      container.querySelectorAll<HTMLElement>("[data-slide-idx]")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            const idx = Number(
              (entry.target as HTMLElement).dataset.slideIdx ?? 0
            );
            setActiveIdx(idx);
            const slide = slides[idx];
            if (slide) {
              const pct =
                slides.length > 1
                  ? Math.round((idx / (slides.length - 1)) * 100)
                  : 100;
              onActiveSlideChange(slide.sourceBlockId, pct);
            }
          }
        }
      },
      { root: container, threshold: [0.55] }
    );

    slideEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [slides, onActiveSlideChange]);

  // Keyboard navigation (ArrowDown / ArrowUp / Space)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        scrollToSlideIndex(activeIdx + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        scrollToSlideIndex(activeIdx - 1);
      } else if (e.key === " ") {
        if (tag === "BUTTON" || tag === "A") return;
        e.preventDefault();
        scrollToSlideIndex(e.shiftKey ? activeIdx - 1 : activeIdx + 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx, scrollToSlideIndex]);

  const handleBookmarkClick = () => {
    onToggleBookmark();
    setBookmarkPop(true);
    setTimeout(() => setBookmarkPop(false), 320);
  };

  return (
    <div
      style={darkInk ? artTheme.patternDarkStyle : artTheme.patternLightStyle}
      className={`relative h-[100dvh] w-full overflow-hidden transition-colors duration-300 ${
        darkInk ? artTheme.canvasDarkClass : artTheme.canvasLightClass
      }`}
    >
      {/* Subtle Ambient Background Accent Glow */}
      {!reduceMotion && (
        <motion.div
          animate={{
            opacity: [0.16, 0.28, 0.16],
            scale: [0.95, 1.05, 0.95],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full blur-3xl"
          style={{ backgroundColor: accentPrimary }}
        />
      )}

      {/* Top Instagram-Stories Segmented Progress Bar + Chrome */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 px-3 pt-2.5 sm:px-6">
        {/* Segmented Progress Track */}
        <div className="mx-auto max-w-4xl flex items-center gap-1 mb-2.5">
          {slides.map((s, idx) => {
            const passed = idx <= activeIdx;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`Jump to slide ${idx + 1}`}
                onClick={() => scrollToSlideIndex(idx)}
                className="pointer-events-auto h-1.5 flex-1 rounded-full overflow-hidden bg-current/15 transition-all"
              >
                <div
                  className="h-full w-full rounded-full transition-opacity duration-200"
                  style={{
                    backgroundColor: accentPrimary,
                    opacity: passed ? 1 : 0,
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Top Control Row */}
        <div className="mx-auto max-w-4xl flex items-center justify-between gap-2">
          <div className="pointer-events-auto flex items-center gap-1.5">
            <Link
              href={`/course/${course.id}?module=${module.id}`}
              className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-full px-3 text-xs font-semibold backdrop-blur-md transition ${
                darkInk
                  ? "bg-black/45 text-zinc-100 border border-white/15 hover:bg-black/65"
                  : "bg-white/80 text-stone-900 border border-black/15 hover:bg-white"
              }`}
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Course</span>
            </Link>

            {/* Segmented Mode Toggle: Article | Scroll */}
            <div
              role="group"
              aria-label="Reading mode"
              className={`inline-flex items-center rounded-full border p-0.5 backdrop-blur-md ${
                darkInk
                  ? "border-white/15 bg-black/50"
                  : "border-black/15 bg-white/85"
              }`}
            >
              <button
                type="button"
                onClick={onSwitchToArticle}
                className="min-h-[36px] rounded-full px-3 text-xs font-semibold opacity-70 hover:opacity-100 transition"
              >
                Article
              </button>
              <button
                type="button"
                aria-pressed="true"
                className="min-h-[36px] rounded-full px-3 text-xs font-bold shadow-sm transition"
                style={{
                  backgroundColor: accentPrimary,
                  color: textOnAccent,
                }}
              >
                Scroll
              </button>
            </div>
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5">
            {/* Counter Pill */}
            <span
              className={`rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold backdrop-blur-md ${
                darkInk
                  ? "border-white/15 bg-black/45 text-zinc-200"
                  : "border-black/15 bg-white/85 text-stone-800"
              }`}
            >
              {activeIdx + 1} / {slides.length}
            </span>

            <button
              type="button"
              onClick={onToggleReduceMotion}
              aria-pressed={reduceMotion}
              aria-label="Toggle reduce motion"
              className={`flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition ${
                reduceMotion
                  ? "border-amber-500 bg-amber-500/20 text-amber-500"
                  : darkInk
                  ? "border-white/15 bg-black/45 text-zinc-200"
                  : "border-black/15 bg-white/85 text-stone-800"
              }`}
            >
              <PauseCircle className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onToggleDarkInk}
              aria-label="Toggle dark ink"
              className={`flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition ${
                darkInk
                  ? "border-white/15 bg-black/45 text-amber-300"
                  : "border-black/15 bg-white/85 text-stone-800"
              }`}
            >
              {darkInk ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Floating Right-Side Micro-Actions */}
      <aside className="pointer-events-none fixed right-3 sm:right-5 bottom-6 sm:top-1/2 sm:-translate-y-1/2 sm:bottom-auto z-30 flex flex-col items-center gap-2">
        <motion.button
          type="button"
          onClick={handleBookmarkClick}
          animate={
            bookmarkPop && !reduceMotion ? { scale: [1, 1.25, 1] } : { scale: 1 }
          }
          transition={{ duration: 0.28 }}
          aria-label={isBookmarked ? "Remove bookmark" : "Save lesson"}
          title="Save / Bookmark"
          className={`pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md shadow-lg transition ${
            isBookmarked
              ? "shadow-lg"
              : darkInk
              ? "border-white/15 bg-black/55 text-zinc-100 hover:bg-black/75"
              : "border-black/15 bg-white/90 text-stone-800 hover:bg-white"
          }`}
          style={
            isBookmarked
              ? {
                  backgroundColor: accentPrimary,
                  borderColor: accentPrimary,
                  color: textOnAccent,
                }
              : undefined
          }
        >
          <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
        </motion.button>

        {hasAnchors && (
          <button
            type="button"
            onClick={onOpenContents}
            aria-label="Open quick contents"
            title="Quick Contents"
            className={`pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md shadow-lg transition ${
              darkInk
                ? "border-white/15 bg-black/55 text-zinc-100 hover:bg-black/75"
                : "border-black/15 bg-white/90 text-stone-800 hover:bg-white"
            }`}
          >
            <List className="h-4 w-4" />
          </button>
        )}

        <button
          type="button"
          onClick={onSwitchToArticle}
          aria-label="Switch to Article mode"
          title="Switch to Article"
          className={`pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md shadow-lg transition ${
            darkInk
              ? "border-white/15 bg-black/55 text-zinc-100 hover:bg-black/75"
              : "border-black/15 bg-white/90 text-stone-800 hover:bg-white"
          }`}
        >
          <FileText className="h-4 w-4" />
        </button>

        <div className="hidden sm:flex flex-col gap-1.5 pt-2">
          <button
            type="button"
            disabled={activeIdx === 0}
            onClick={() => scrollToSlideIndex(activeIdx - 1)}
            aria-label="Previous slide"
            className={`pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition disabled:opacity-30 ${
              darkInk
                ? "border-white/15 bg-black/55 text-zinc-200"
                : "border-black/15 bg-white/90 text-stone-800"
            }`}
          >
            <ChevronUp className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={activeIdx >= slides.length - 1}
            onClick={() => scrollToSlideIndex(activeIdx + 1)}
            aria-label="Next slide"
            className={`pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition disabled:opacity-30 ${
              darkInk
                ? "border-white/15 bg-black/55 text-zinc-200"
                : "border-black/15 bg-white/90 text-stone-800"
            }`}
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </aside>

      {/* Full-Screen Vertical Snap-Scroll Container */}
      <div
        ref={deckRef}
        className="h-[100dvh] w-full overflow-y-auto snap-y snap-mandatory overscroll-y-contain no-scrollbar"
      >
        {slides.map((slide, idx) => {
          /* Slide 1: Cover Card (Art-Direction Full-Bleed Color Worlds) */
          if (slide.kind === "cover") {
            const coverShellClass =
              artDirection === "datalab"
                ? "rounded-2xl bg-[#09090B] text-[#FAFAFA] border-2 border-[#E11D48] shadow-2xl"
                : artDirection === "zine"
                ? "rounded-2xl bg-[#14532D] text-[#FFFBEB] border-b-8 border-[#EA580C] shadow-2xl"
                : darkInk
                ? artTheme.cardDarkClass
                : artTheme.cardLightClass;

            return (
              <section
                key={slide.id}
                data-slide-idx={idx}
                className="relative h-[100dvh] w-full snap-start snap-always flex flex-col items-center justify-center px-5 sm:px-10 py-20"
              >
                <div
                  className={`relative w-full max-w-[720px] p-6 sm:p-10 ${coverShellClass}`}
                >
                  {artDirection === "dossier" && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute -top-1 -left-1 h-4 w-4 border-t-4 border-l-4"
                        style={{ borderColor: accentPrimary }}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 -right-1 h-4 w-4 border-b-4 border-r-4"
                        style={{ borderColor: accentPrimary }}
                      />
                    </>
                  )}

                  {artDirection === "broadsheet" && (
                    <div className="border-t-4 border-b border-current py-2 mb-5 grid grid-cols-3 items-center font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest">
                      <span className="text-left">ATLAS CHRONICLE</span>
                      <span className="text-center">{slide.era}</span>
                      <span className="text-right">
                        {slide.estimatedMinutes}M • {slides.length} CARDS
                      </span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    {artDirection === "sketchbook" ? (
                      <span className="inline-flex items-center gap-2 border-2 border-slate-900 bg-[#FEF08A] text-[#0F172A] px-3 py-1 font-mono text-xs font-bold -rotate-1 shadow-[2px_2px_0px_#0F172A]">
                        ✎ {slide.courseTitle} • {slide.era}
                      </span>
                    ) : artDirection === "dossier" ? (
                      <span
                        className="border-2 px-3 py-0.5 font-mono text-xs font-bold uppercase tracking-widest"
                        style={{
                          borderColor: accentPrimary,
                          color: accentPrimary,
                        }}
                      >
                        DECLASSIFIED // {slide.era}
                      </span>
                    ) : artDirection === "broadsheet" ? null : (
                      <span
                        className="rounded-full px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider"
                        style={{
                          backgroundColor: accentPrimary,
                          color: textOnAccent,
                        }}
                      >
                        {slide.courseTitle} • {slide.era}
                      </span>
                    )}

                    {artDirection !== "broadsheet" && (
                      <span
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold"
                        style={
                          artDirection === "dossier" ||
                          artDirection === "datalab"
                            ? { color: accentSecondary }
                            : { opacity: 0.7 }
                        }
                      >
                        <Clock className="h-3.5 w-3.5" />
                        {slide.estimatedMinutes}m • {slides.length} cards
                      </span>
                    )}
                  </div>

                  <h1
                    className={`text-3xl sm:text-5xl leading-[1.08] ${artTheme.headlineClass}`}
                  >
                    {slide.title}
                  </h1>

                  <p
                    className={`mt-4 ${artTheme.bodyProseClass} text-lg sm:text-xl leading-relaxed opacity-85`}
                  >
                    {slide.subtitle}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {slide.formats.map((fmt) => (
                      <FormatPill key={fmt} format={fmt} />
                    ))}
                  </div>

                  <div className="mt-8 pt-4 border-t border-current/20 flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-widest opacity-65">
                      {artTheme.badgeText}
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToSlideIndex(1)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition active:scale-95"
                      style={{
                        backgroundColor: accentPrimary,
                        color: textOnAccent,
                      }}
                    >
                      <span>Swipe up to begin</span>
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </section>
            );
          }

          /* Final Slide: Lesson Complete + Further Reading */
          if (slide.kind === "outro") {
            return (
              <section
                key={slide.id}
                data-slide-idx={idx}
                className="relative h-[100dvh] w-full snap-start snap-always flex flex-col items-center justify-center px-4 sm:px-10 py-20"
              >
                <div className="w-full max-w-[740px] max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain pr-1 space-y-5">
                  <div
                    className={`p-6 sm:p-8 text-center ${
                      darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
                    }`}
                  >
                    <div
                      className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: accentPrimary,
                        color: textOnAccent,
                      }}
                    >
                      <Award className="h-6 w-6" />
                    </div>
                    <div className="font-mono text-xs font-bold uppercase tracking-widest opacity-65">
                      Story Deck Complete
                    </div>
                    <h2
                      className={`mt-1 text-2xl sm:text-3xl ${artTheme.headlineClass}`}
                    >
                      {lesson.title}
                    </h2>
                    <p className="mt-2 font-serif text-base opacity-75">
                      Save your completion to the Atlas Knowledge Bank and jump
                      straight into the next step.
                    </p>

                    <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={onSwitchToArticle}
                        className={`min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl border px-5 py-3 text-xs font-semibold transition ${
                          darkInk
                            ? "border-white/15 bg-white/5 hover:bg-white/10"
                            : "border-black/15 bg-white/80 hover:bg-white"
                        }`}
                      >
                        <FileText className="h-4 w-4" />
                        Read Full Article
                      </button>

                      <button
                        type="button"
                        onClick={onCompleteAndContinue}
                        style={{
                          backgroundColor: "#F05A37",
                          color: "#FFFFFF",
                        }}
                        className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold shadow-xl shadow-orange-600/25 hover:brightness-105 transition active:scale-[0.98]"
                      >
                        {celebrating ? (
                          <>
                            <Sparkles className="h-4 w-4" />
                            <span>Saved! Opening Next...</span>
                          </>
                        ) : (
                          <>
                            {isCompleted && <Check className="h-4 w-4" />}
                            <span>
                              {nextLesson
                                ? "Mark Complete & Next Lesson"
                                : "Complete & Finish Pathway"}
                            </span>
                            <ArrowRight className="h-4 w-4 shrink-0" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {slide.furtherReading && (
                    <div
                      className={`p-5 sm:p-6 ${
                        darkInk
                          ? artTheme.cardDarkClass
                          : artTheme.cardLightClass
                      }`}
                    >
                      <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider mb-3">
                        <BookOpen
                          className="h-4 w-4"
                          style={{ color: accentPrimary }}
                        />
                        <span>
                          {slide.furtherReading.title ?? "Further Reading"}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {slide.furtherReading.items.map((item, rIdx) => (
                          <div
                            key={rIdx}
                            className={`p-3.5 ${
                              darkInk
                                ? artTheme.innerStageDarkClass
                                : artTheme.innerStageLightClass
                            }`}
                          >
                            <div className="text-xs font-bold leading-snug">
                              {item.title}
                            </div>
                            <div className="font-mono text-[10px] opacity-65 mt-0.5">
                              {item.authorOrOutlet}
                            </div>
                            <p className="mt-1.5 text-xs opacity-80 line-clamp-3">
                              {item.note}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            );
          }

          /* Blueprint fallback inside Scroll Mode */
          if (slide.sourceBlockId === "bp-topics" && lesson.blueprint) {
            return (
              <section
                key={slide.id}
                data-slide-idx={idx}
                className="relative h-[100dvh] w-full snap-start snap-always flex flex-col items-center justify-center px-4 sm:px-10 py-20"
              >
                <div className="w-full max-w-[740px] max-h-[calc(100dvh-10rem)] overflow-y-auto overscroll-contain">
                  <LessonBlueprintView blueprint={lesson.blueprint} />
                </div>
              </section>
            );
          }

          /* Dramatic Full-Bleed Visual Poster Slide for editorialArt */
          if (slide.block.type === "editorialArt") {
            const art = slide.block;
            const fadeBase = darkInk ? "#111413" : "#0B0D11";
            return (
              <section
                key={slide.id}
                data-slide-idx={idx}
                className="relative h-[100dvh] w-full snap-start snap-always flex flex-col justify-between bg-[#0B0D11] text-white overflow-hidden"
              >
                <div className="relative h-[68dvh] w-full shrink-0 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.imageUrl}
                    alt={art.caption}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
                    style={{
                      background: `linear-gradient(to top, ${fadeBase} 0%, transparent 100%)`,
                    }}
                  />
                </div>

                <div
                  className="relative z-10 flex-1 px-6 sm:px-12 pb-10 pt-2 flex flex-col justify-center max-w-3xl mx-auto w-full"
                  style={{ backgroundColor: fadeBase }}
                >
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span
                      className="rounded px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest"
                      style={{
                        backgroundColor: accentPrimary,
                        color: textOnAccent,
                      }}
                    >
                      {art.artStyle}
                    </span>
                    {art.creditOrTag && (
                      <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                        {art.creditOrTag}
                      </span>
                    )}
                  </div>
                  <p className="font-serif text-lg sm:text-2xl leading-snug text-zinc-100">
                    {art.caption}
                  </p>
                </div>
              </section>
            );
          }

          /* StoryBlock Slide */
          const isNarrative = slide.block.type === "narrativeText";

          return (
            <section
              key={slide.id}
              data-slide-idx={idx}
              className="relative h-[100dvh] w-full snap-start snap-always flex flex-col items-center justify-center px-4 sm:px-10 py-20"
            >
              <div className="w-full max-w-[900px] max-h-[calc(100dvh-9.5rem)] overflow-y-auto overscroll-contain pr-1 sm:pr-12">
                {isNarrative ? (
                  <div
                    className={`mx-auto max-w-[680px] p-6 sm:p-8 ${
                      darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
                    }`}
                  >
                    {slide.totalChunks && (
                      <div className="mb-3 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-widest opacity-55">
                        <span>Story Beat</span>
                        <span>
                          Part {(slide.chunkIndex ?? 0) + 1} /{" "}
                          {slide.totalChunks}
                        </span>
                      </div>
                    )}
                    <SingleStoryBlock block={slide.block} />
                  </div>
                ) : (
                  <SingleStoryBlock block={slide.block} />
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  FileText,
  List,
  Moon,
  MoreHorizontal,
  PauseCircle,
  Sparkles,
  Sun,
} from "lucide-react";
import { Course, Lesson, Module } from "@/types/curriculum";
import { getAccessibleButtonColors } from "@/config/artDirections";
import { buildScrollSlides, ScrollSlide } from "@/utils/scrollChunker";
import { useReader } from "@/components/reader/ReaderContext";
import { SingleStoryBlock } from "@/components/reader/StoryBlockRenderer";
import { LessonCover } from "@/components/reader/LessonCover";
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
    textOnAccent,
  } = useReader();

  const slides = useMemo<ScrollSlide[]>(
    () => buildScrollSlides({ course, module, lesson }),
    [course, module, lesson]
  );

  const coverArt = lesson.blocks.find((block) => block.type === "editorialArt");
  const deckRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const visibleHeightsRef = useRef<Map<number, number>>(new Map());
  const [activeIdx, setActiveIdx] = useState(0);
  const [bookmarkPop, setBookmarkPop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const ctaColors = useMemo(
    () => getAccessibleButtonColors(accentPrimary, textOnAccent),
    [accentPrimary, textOnAccent]
  );

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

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

  // Track currently visible slide via IntersectionObserver (handles tall slides > 100dvh reliably)
  useEffect(() => {
    const container = deckRef.current;
    if (!container) return;
    const heightsMap = visibleHeightsRef.current;
    heightsMap.clear();

    const slideEls = Array.from(
      container.querySelectorAll<HTMLElement>("[data-slide-idx]")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idx = Number(
            (entry.target as HTMLElement).dataset.slideIdx ?? 0
          );
          if (entry.isIntersecting) {
            heightsMap.set(idx, entry.intersectionRect.height);
          } else {
            heightsMap.delete(idx);
          }
        }

        let bestIdx: number | null = null;
        let bestHeight = 0;
        heightsMap.forEach((h, idx) => {
          if (h > bestHeight) {
            bestHeight = h;
            bestIdx = idx;
          }
        });

        if (bestIdx !== null) {
          setActiveIdx((prev) => (prev === bestIdx ? prev : bestIdx!));
          const slide = slides[bestIdx];
          if (slide) {
            const pct =
              slides.length > 1
                ? Math.round((bestIdx / (slides.length - 1)) * 100)
                : 100;
            onActiveSlideChange(slide.sourceBlockId, pct);
          }
        }
      },
      { root: container, threshold: [0, 0.15, 0.35, 0.55, 0.75] }
    );

    slideEls.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      heightsMap.clear();
    };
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
        <div className="mx-auto max-w-4xl flex items-center justify-between gap-2 min-w-0">
          <div className="pointer-events-auto flex items-center gap-1.5 min-w-0">
            <Link
              href={`/course/${course.id}?module=${module.id}`}
              aria-label="Back to Course"
              className={`min-h-[44px] min-w-0 inline-flex items-center gap-1.5 rounded-full px-3 text-xs font-semibold backdrop-blur-md transition ${
                darkInk
                  ? "bg-black/45 text-zinc-100 border border-white/15 hover:bg-black/65"
                  : "bg-white/80 text-stone-900 border border-black/15 hover:bg-white"
              }`}
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline truncate">Course</span>
            </Link>

            {/* Segmented Mode Toggle: Article | Scroll */}
            <div
              role="group"
              aria-label="Reading mode"
              className={`inline-flex shrink-0 items-center rounded-full border p-0.5 backdrop-blur-md ${
                darkInk
                  ? "border-white/15 bg-black/50"
                  : "border-black/15 bg-white/85"
              }`}
            >
              <button
                type="button"
                onClick={onSwitchToArticle}
                className="min-h-[36px] rounded-full px-2.5 sm:px-3 text-xs font-semibold opacity-75 hover:opacity-100 transition whitespace-nowrap"
              >
                Article
              </button>
              <button
                type="button"
                aria-pressed="true"
                className="min-h-[36px] rounded-full px-2.5 sm:px-3 text-xs font-bold shadow-sm transition whitespace-nowrap"
                style={ctaColors}
              >
                Scroll
              </button>
            </div>
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5 shrink-0">
            {/* Counter Pill */}
            <span
              className={`rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold backdrop-blur-md whitespace-nowrap ${
                darkInk
                  ? "border-white/15 bg-black/45 text-zinc-200"
                  : "border-black/15 bg-white/85 text-stone-800"
              }`}
            >
              {activeIdx + 1} / {slides.length}
            </span>

            {/* Desktop/iPad Direct Controls */}
            <button
              type="button"
              onClick={onToggleReduceMotion}
              aria-pressed={reduceMotion}
              aria-label="Toggle reduce motion"
              className={`hidden sm:flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition ${
                reduceMotion
                  ? darkInk
                    ? "border-amber-400 bg-amber-500/20 text-amber-300"
                    : "border-amber-700 bg-amber-500/15 text-amber-800"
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
              className={`hidden sm:flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition ${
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

            {/* Mobile Compact Actions Menu (no overlapping side rail on 360px) */}
            <div ref={mobileMenuRef} className="relative sm:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={mobileMenuOpen}
                aria-label="Reader options"
                className={`flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition ${
                  darkInk
                    ? "border-white/15 bg-black/45 text-zinc-200"
                    : "border-black/15 bg-white/85 text-stone-800"
                }`}
              >
                <MoreHorizontal className="h-4 w-4" />
              </button>

              {mobileMenuOpen && (
                <div
                  role="menu"
                  className={`absolute right-0 mt-2 w-52 rounded-2xl border p-1.5 shadow-xl backdrop-blur-xl z-40 ${
                    darkInk
                      ? "border-white/15 bg-[#16191F]/95 text-zinc-100"
                      : "border-black/15 bg-white/95 text-stone-900"
                  }`}
                >
                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={isBookmarked}
                    onClick={() => {
                      handleBookmarkClick();
                      setMobileMenuOpen(false);
                    }}
                    className={`flex w-full min-h-[42px] items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                      darkInk ? "hover:bg-white/10" : "hover:bg-black/5"
                    }`}
                  >
                    <Bookmark
                      className={`h-4 w-4 shrink-0 ${
                        isBookmarked ? "fill-current text-amber-500" : ""
                      }`}
                    />
                    {isBookmarked ? "Remove Bookmark" : "Bookmark Lesson"}
                  </button>

                  {hasAnchors && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenContents();
                      }}
                      className={`flex w-full min-h-[42px] items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                        darkInk ? "hover:bg-white/10" : "hover:bg-black/5"
                      }`}
                    >
                      <List className="h-4 w-4 shrink-0" />
                      Contents
                    </button>
                  )}

                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={darkInk}
                    onClick={onToggleDarkInk}
                    className={`flex w-full min-h-[42px] items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                      darkInk ? "hover:bg-white/10" : "hover:bg-black/5"
                    }`}
                  >
                    {darkInk ? (
                      <Sun className="h-4 w-4 shrink-0 text-amber-300" />
                    ) : (
                      <Moon className="h-4 w-4 shrink-0" />
                    )}
                    {darkInk ? "Switch to Paper" : "Switch to Dark Ink"}
                  </button>

                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={reduceMotion}
                    onClick={onToggleReduceMotion}
                    className={`flex w-full min-h-[42px] items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                      darkInk ? "hover:bg-white/10" : "hover:bg-black/5"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <PauseCircle
                        className={`h-4 w-4 shrink-0 ${
                          reduceMotion ? "text-amber-500" : ""
                        }`}
                      />
                      Reduce Motion
                    </span>
                    <span className="micro-label opacity-65">
                      {reduceMotion ? "On" : "Off"}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Floating Right-Side Micro-Actions (tablet/desktop only — consolidated into header menu on mobile) */}
      <aside className="pointer-events-none hidden sm:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2">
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
                  backgroundColor: ctaColors.backgroundColor,
                  borderColor: ctaColors.backgroundColor,
                  color: ctaColors.color,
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

        <div className="flex flex-col gap-1.5 pt-2">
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

      {/* Single Scroll Authority Vertical Snap Container (proximity lets tall slides scroll naturally without trapping) */}
      <div
        ref={deckRef}
        className="h-[100dvh] w-full overflow-y-auto snap-y snap-proximity overscroll-y-contain no-scrollbar"
      >
        {slides.map((slide, idx) => {
          const isActiveSlide = activeIdx === idx;
          const slideMotionProps = reduceMotion
            ? { initial: false as const, animate: { opacity: 1, y: 0 } }
            : {
                initial: { opacity: 0, y: 12 },
                animate: isActiveSlide
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0.3, y: 12 },
                transition: { type: "spring" as const, stiffness: 260, damping: 30 },
              };

          /* Slide 1: Cover — Shared Art-Direction LessonCover */
          if (slide.kind === "cover") {
            const coverBgClass =
              artDirection === "datalab"
                ? "bg-[#09090B] text-[#FAFAFA]"
                : artDirection === "zine"
                ? "bg-[#14532D] text-[#FFFBEB]"
                : "";

            return (
              <section
                key={slide.id}
                data-slide-idx={idx}
                className={`relative min-h-[100dvh] w-full snap-start flex flex-col items-center justify-center px-5 sm:px-20 pt-24 pb-12 ${coverBgClass}`}
              >
                <motion.div
                  {...slideMotionProps}
                  className={coverArt
                    ? "relative grid w-full max-w-[1160px] items-center gap-6 lg:grid-cols-2 lg:gap-14"
                    : "relative w-full max-w-[680px]"}
                >
                  {coverArt && (
                    <div className={`mx-auto w-full max-w-[580px] overflow-hidden lg:order-last ${
                      artDirection === "sketchbook"
                        ? "rotate-1 rounded-sm border-2 border-current shadow-[5px_5px_0_currentColor]"
                        : "border-y border-current/30"
                    }`}>
                      {/* The full plate and its caption remain in the story. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={coverArt.imageUrl}
                        alt=""
                        className="h-[clamp(130px,23dvh,250px)] w-full object-cover lg:h-[min(58dvh,540px)]"
                      />
                    </div>
                  )}
                  <LessonCover
                    variant="scroll"
                    course={course}
                    module={module}
                    lesson={lesson}
                    slideCount={slides.length}
                    onBeginScroll={() => scrollToSlideIndex(1)}
                  />
                </motion.div>
              </section>
            );
          }

          /* Final Slide: Lesson Complete + Further Reading */
          if (slide.kind === "outro") {
            return (
              <section
                key={slide.id}
                data-slide-idx={idx}
                className="relative min-h-[100dvh] w-full snap-start flex flex-col items-center justify-center px-4 sm:px-12 py-24"
              >
                <motion.div
                  {...slideMotionProps}
                  className="w-full max-w-[740px] space-y-6"
                >
                  <div className="text-center">
                    <div
                      className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full"
                      style={ctaColors}
                    >
                      <Award className="h-7 w-7" />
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
                        style={ctaColors}
                        className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold shadow-lg hover:brightness-105 transition active:scale-[0.98]"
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
                    <div className="pt-6 border-t border-current/15">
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
                            <div className="micro-label opacity-65 mt-0.5">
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
                </motion.div>
              </section>
            );
          }

          /* Blueprint fallback inside Scroll Mode */
          if (slide.sourceBlockId === "bp-topics" && lesson.blueprint) {
            return (
              <section
                key={slide.id}
                data-slide-idx={idx}
                className="relative min-h-[100dvh] w-full snap-start flex flex-col items-center justify-center px-4 sm:px-12 py-24"
              >
                <motion.div
                  {...slideMotionProps}
                  className="w-full max-w-[740px]"
                >
                  <LessonBlueprintView blueprint={lesson.blueprint} />
                </motion.div>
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
                className="relative h-[100dvh] w-full snap-start flex flex-col justify-between bg-[#0B0D11] text-white overflow-hidden"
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
                      className="micro-label rounded px-2.5 py-0.5 font-bold"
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
              className="relative min-h-[100dvh] w-full snap-start flex flex-col items-center justify-center px-4 sm:px-12 py-24"
            >
              <motion.div
                {...slideMotionProps}
                className="w-full max-w-[900px]"
                data-chapter-slide={slide.block.type === "chapterAnchor" || undefined}
              >
                {isNarrative ? (
                  <div className="mx-auto max-w-[600px] px-2 sm:px-4">
                    {slide.totalChunks && (
                      <div className="micro-label mb-4 font-bold opacity-50">
                        {(slide.chunkIndex ?? 0) + 1} / {slide.totalChunks}
                      </div>
                    )}
                    <SingleStoryBlock block={slide.block} />
                  </div>
                ) : (
                  <SingleStoryBlock block={slide.block} />
                )}
              </motion.div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

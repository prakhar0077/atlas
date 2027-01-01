"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  List,
  Moon,
  MoreHorizontal,
  PauseCircle,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { Course, Lesson, Module } from "@/types/curriculum";
import {
  getAccessibleButtonColors,
  getArtDirectionTheme,
} from "@/config/artDirections";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { EASE_OUT, SPRING_SNAPPY, SPRING_SOFT } from "@/lib/motion";
import { ReaderProvider } from "@/components/reader/ReaderContext";
import {
  ChapterAnchorItem,
  ContentsDrawer,
} from "@/components/reader/ContentsDrawer";
import { LessonCover } from "@/components/reader/LessonCover";
import { StoryBlockRenderer } from "@/components/reader/StoryBlockRenderer";
import { LessonBlueprintView } from "@/components/reader/LessonBlueprintView";
import { ScrollDeckView } from "@/components/reader/ScrollDeckView";

const READER_MODE_STORAGE_KEY = "atlas_reader_mode_v1";
type ReaderMode = "article" | "scroll";

interface LessonReaderClientProps {
  course: Course;
  module: Module;
  lesson: Lesson;
  prevLesson: Lesson | null;
  nextLesson: Lesson | null;
}

export function LessonReaderClient({
  course,
  module,
  lesson,
  prevLesson,
  nextLesson,
}: LessonReaderClientProps) {
  const router = useRouter();
  const {
    progress,
    hydrated,
    setActiveReadingPosition,
    addTimeLearned,
    toggleLessonComplete,
    toggleBookmark,
  } = useLearningProgress();

  const artDirection = lesson.artDirection ?? "datalab";
  const artTheme = useMemo(
    () => getArtDirectionTheme(artDirection),
    [artDirection]
  );

  const [darkInk, setDarkInk] = useState<boolean>(artTheme.defaultDark);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [readerMode, setReaderMode] = useState<ReaderMode>("article");
  const [modeHydrated, setModeHydrated] = useState(false);
  const [contentsOpen, setContentsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showResumedPill, setShowResumedPill] = useState(false);
  const [activeAnchorId, setActiveAnchorId] = useState<string | null>(null);
  const [celebrating, setCelebrating] = useState(false);
  const [scrollJumpBlockId, setScrollJumpBlockId] = useState<string | null>(
    null
  );

  const activeBlockIdRef = useRef<string | null>(null);
  const activeAnchorIdRef = useRef<string | null>(null);
  const lastSavedScrollPctRef = useRef<number | null>(null);
  const hasRestoredArticleRef = useRef(false);
  const pendingArticleScrollIdRef = useRef<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Sync default light/dark orientation and reset cached scroll tracking when switching lessons
  useEffect(() => {
    setDarkInk(artTheme.defaultDark);
    setActiveAnchorId(null);
    activeAnchorIdRef.current = null;
    lastSavedScrollPctRef.current = null;
    hasRestoredArticleRef.current = false;
    setShowResumedPill(false);
    setMenuOpen(false);
  }, [lesson.id, artTheme.defaultDark]);

  // Close overflow popover on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  // Hydrate saved reader mode & OS prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const savedMode = window.localStorage.getItem(READER_MODE_STORAGE_KEY);
      if (savedMode === "scroll" || savedMode === "article") {
        setReaderMode(savedMode);
      }
    } catch {
      // Ignore storage read errors
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduceMotion(true);
    }
    setModeHydrated(true);
  }, []);

  const switchMode = useCallback((nextMode: ReaderMode) => {
    setReaderMode(nextMode);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(READER_MODE_STORAGE_KEY, nextMode);
      } catch {
        // Ignore storage write errors
      }
    }
    if (nextMode === "article") {
      pendingArticleScrollIdRef.current = activeBlockIdRef.current;
    }
  }, []);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: SPRING_SOFT.stiffness,
    damping: SPRING_SOFT.damping,
  });

  const anchors = useMemo<ChapterAnchorItem[]>(() => {
    return lesson.blocks
      .filter((b) => b.type === "chapterAnchor")
      .map((b) => ({
        id: b.id,
        anchorLabel: b.anchorLabel,
        title: b.title,
      }));
  }, [lesson.blocks]);

  const isCompleted = Boolean(progress.lessons[lesson.id]?.completed);
  const isBookmarked = progress.bookmarks.includes(lesson.id);

  // Restore saved Article scroll position once on mount after hydration (incomplete lessons > 5%)
  useEffect(() => {
    if (!hydrated || !modeHydrated || hasRestoredArticleRef.current) return;
    if (readerMode !== "article") {
      hasRestoredArticleRef.current = true;
      return;
    }
    hasRestoredArticleRef.current = true;

    const saved = progress.lessons[lesson.id];
    if (!saved || saved.completed || saved.scrollPercent <= 5) return;

    const rafId = requestAnimationFrame(() => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const top = (saved.scrollPercent / 100) * docHeight;
      lastSavedScrollPctRef.current = Math.round(saved.scrollPercent);
      window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
      setShowResumedPill(true);
    });
    return () => cancelAnimationFrame(rafId);
  }, [hydrated, modeHydrated, readerMode, lesson.id, progress.lessons]);

  // Track active reading position + visible block + chapter anchor in Article mode
  useEffect(() => {
    if (!hydrated || !modeHydrated) return;
    setActiveReadingPosition(course.id, module.id, lesson.id);
    if (readerMode !== "article") return;

    let cachedBlockEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-block-id]")
    );
    let cachedAnchorEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-anchor-id]")
    );
    let rafId: number | null = null;
    let persistTimer: ReturnType<typeof setTimeout> | null = null;

    const measure = () => {
      rafId = null;

      // Lazy fallback in case blocks mounted after the initial effect pass
      if (cachedBlockEls.length === 0) {
        cachedBlockEls = Array.from(
          document.querySelectorAll<HTMLElement>("[data-block-id]")
        );
      }
      if (cachedAnchorEls.length === 0) {
        cachedAnchorEls = Array.from(
          document.querySelectorAll<HTMLElement>("[data-anchor-id]")
        );
      }

      let activeBlk: string | null = null;
      for (const el of cachedBlockEls) {
        if (el.getBoundingClientRect().top <= 220) {
          activeBlk = el.dataset.blockId ?? null;
        }
      }
      activeBlockIdRef.current = activeBlk;

      let currentAnchor: string | null = null;
      for (const el of cachedAnchorEls) {
        if (el.getBoundingClientRect().top <= 160) {
          currentAnchor = el.dataset.anchorId ?? null;
        }
      }
      if (currentAnchor !== activeAnchorIdRef.current) {
        activeAnchorIdRef.current = currentAnchor;
        setActiveAnchorId(currentAnchor);
      }

      if (persistTimer) clearTimeout(persistTimer);
      persistTimer = setTimeout(() => {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight <= 0) return;
        const roundedPct = Math.max(
          0,
          Math.min(100, Math.round((window.scrollY / docHeight) * 100))
        );
        if (roundedPct === lastSavedScrollPctRef.current) return;
        lastSavedScrollPctRef.current = roundedPct;
        setActiveReadingPosition(course.id, module.id, lesson.id, roundedPct);
      }, 250);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(measure);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (persistTimer) clearTimeout(persistTimer);
    };
  }, [hydrated, modeHydrated, course.id, module.id, lesson.id, readerMode, setActiveReadingPosition]);

  // Restore scroll position when returning from Scroll -> Article mode
  useEffect(() => {
    if (readerMode !== "article") return;
    const pendingId = pendingArticleScrollIdRef.current;
    if (!pendingId) return;
    pendingArticleScrollIdRef.current = null;

    if (pendingId === "cover") {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const rafId = requestAnimationFrame(() => {
      const target =
        document.querySelector<HTMLElement>(`[data-block-id="${pendingId}"]`) ??
        document.getElementById(`anchor-${pendingId}`);
      if (target) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [readerMode]);

  // Increment active learning time every 10s while visible
  useEffect(() => {
    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        addTimeLearned(lesson.id, 10);
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [lesson.id, addTimeLearned]);

  const scrollToAnchor = (anchorId: string) => {
    activeAnchorIdRef.current = anchorId;
    setActiveAnchorId(anchorId);
    if (readerMode === "scroll") {
      setScrollJumpBlockId(anchorId);
      return;
    }
    const target = document.getElementById(`anchor-${anchorId}`);
    if (target) {
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const handleScrollSlideChange = useCallback(
    (sourceBlockId: string, scrollPct: number) => {
      activeBlockIdRef.current = sourceBlockId;
      const roundedPct = Math.max(0, Math.min(100, Math.round(scrollPct)));
      if (roundedPct !== lastSavedScrollPctRef.current) {
        lastSavedScrollPctRef.current = roundedPct;
        setActiveReadingPosition(course.id, module.id, lesson.id, roundedPct);
      }
      if (anchors.some((a) => a.id === sourceBlockId)) {
        activeAnchorIdRef.current = sourceBlockId;
        setActiveAnchorId(sourceBlockId);
      } else if (sourceBlockId === "cover" && activeAnchorIdRef.current !== null) {
        activeAnchorIdRef.current = null;
        setActiveAnchorId(null);
      }
    },
    [anchors, course.id, module.id, lesson.id, setActiveReadingPosition]
  );

  const handleCompleteAndContinue = () => {
    if (!isCompleted) {
      toggleLessonComplete(lesson.id, true);
    }
    setCelebrating(true);
    setTimeout(
      () => {
        if (nextLesson) {
          router.push(`/course/${course.id}/lesson/${nextLesson.id}`);
        } else {
          router.push(`/course/${course.id}`);
        }
      },
      reduceMotion ? 150 : 620
    );
  };

  const effectiveAccent = darkInk
    ? artTheme.primaryAccentDark
    : artTheme.primaryAccentLight;
  const effectiveSecondary = darkInk
    ? artTheme.secondaryAccentDark
    : artTheme.secondaryAccentLight;
  const textOnAccent = darkInk
    ? artTheme.textOnAccentDark
    : artTheme.textOnAccentLight;
  const ctaColors = useMemo(
    () => getAccessibleButtonColors(effectiveAccent, textOnAccent),
    [effectiveAccent, textOnAccent]
  );

  return (
    <MotionConfig reducedMotion="user">
    <ReaderProvider
      value={{
        darkInk,
        reduceMotion,
        artDirection,
        artTheme,
        accentPrimary: effectiveAccent,
        accentSecondary: effectiveSecondary,
        textOnAccent,
        isScrollMode: readerMode === "scroll",
        entities: lesson.entities ?? {},
      }}
    >
      {readerMode === "scroll" ? (
        <ScrollDeckView
          course={course}
          module={module}
          lesson={lesson}
          nextLesson={nextLesson}
          initialBlockId={activeBlockIdRef.current}
          jumpToBlockId={scrollJumpBlockId}
          onJumpConsumed={() => setScrollJumpBlockId(null)}
          hasAnchors={anchors.length > 0}
          isCompleted={isCompleted}
          isBookmarked={isBookmarked}
          celebrating={celebrating}
          onToggleDarkInk={() => setDarkInk((v) => !v)}
          onToggleReduceMotion={() => setReduceMotion((v) => !v)}
          onToggleBookmark={() => toggleBookmark(lesson.id)}
          onOpenContents={() => setContentsOpen(true)}
          onSwitchToArticle={() => switchMode("article")}
          onActiveSlideChange={handleScrollSlideChange}
          onCompleteAndContinue={handleCompleteAndContinue}
        />
      ) : (
        <div
          style={darkInk ? artTheme.patternDarkStyle : artTheme.patternLightStyle}
          className={`min-h-dvh transition-colors duration-300 ${
            darkInk ? artTheme.canvasDarkClass : artTheme.canvasLightClass
          }`}
        >
          {/* Top Sticky Reader Bar */}
          <header
            className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${
              darkInk ? artTheme.headerDarkClass : artTheme.headerLightClass
            }`}
          >
            <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 min-w-0">
              <Link
                href={`/course/${course.id}?module=${module.id}`}
                aria-label="Back to Course"
                className={`min-h-[44px] min-w-0 shrink inline-flex items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition ${
                  darkInk
                    ? "bg-white/10 text-zinc-100 hover:bg-white/15"
                    : "bg-black/[0.07] text-stone-900 hover:bg-black/[0.12]"
                }`}
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline truncate">Back to Course</span>
                <span className="sm:hidden truncate">Course</span>
              </Link>

              {/* Segmented Mode Toggle: Article | Scroll */}
              <div
                role="group"
                aria-label="Reading mode"
                className={`inline-flex shrink-0 items-center rounded-full border p-0.5 ${
                  darkInk
                    ? "border-white/15 bg-black/40"
                    : "border-black/15 bg-white/80"
                }`}
              >
                <button
                  type="button"
                  aria-pressed="true"
                  className="min-h-[36px] rounded-full px-2.5 sm:px-3 text-xs font-bold shadow-sm transition whitespace-nowrap"
                  style={ctaColors}
                >
                  Article
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("scroll")}
                  className="min-h-[36px] rounded-full px-2.5 sm:px-3 text-xs font-semibold opacity-75 hover:opacity-100 transition whitespace-nowrap"
                >
                  Scroll
                </button>
              </div>

              {/* Bookmark + Compact Overflow Menu (Reduce Motion, Paper/Ink, Contents) */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleBookmark(lesson.id)}
                  aria-label={isBookmarked ? "Remove bookmark" : "Bookmark lesson"}
                  className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border transition ${
                    isBookmarked
                      ? darkInk
                        ? "border-amber-400 bg-amber-500/20 text-amber-300"
                        : "border-amber-700 bg-amber-500/15 text-amber-800"
                      : darkInk
                      ? "border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10"
                      : "border-black/15 bg-white/80 text-stone-800 hover:bg-white"
                  }`}
                >
                  <Bookmark
                    className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`}
                  />
                </button>

                <div ref={menuRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                    aria-label="Reader menu"
                    className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border transition ${
                      darkInk
                        ? "border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10"
                        : "border-black/15 bg-white/80 text-stone-800 hover:bg-white"
                    }`}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>

                  <AnimatePresence>
                    {menuOpen && (
                      <motion.div
                        role="menu"
                        initial={reduceMotion ? false : { opacity: 0, y: -6, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.97 }}
                        transition={{ duration: 0.16, ease: EASE_OUT }}
                        className={`absolute right-0 mt-2 w-56 rounded-2xl border p-1.5 shadow-xl backdrop-blur-xl z-40 ${
                          darkInk
                            ? "border-white/15 bg-[#16191F]/95 text-zinc-100"
                            : "border-black/15 bg-white/95 text-stone-900"
                        }`}
                      >
                        {anchors.length > 0 && (
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setMenuOpen(false);
                              setContentsOpen(true);
                            }}
                            className={`flex w-full min-h-[42px] items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                              darkInk ? "hover:bg-white/10" : "hover:bg-black/5"
                            }`}
                          >
                            <span className="inline-flex items-center gap-2">
                              <List className="h-4 w-4 shrink-0" />
                              Contents
                            </span>
                            <span className="micro-label opacity-60">
                              {anchors.length}
                            </span>
                          </button>
                        )}

                        <button
                          type="button"
                          role="menuitemcheckbox"
                          aria-checked={darkInk}
                          onClick={() => setDarkInk((v) => !v)}
                          className={`flex w-full min-h-[42px] items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                            darkInk ? "hover:bg-white/10" : "hover:bg-black/5"
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            {darkInk ? (
                              <Sun className="h-4 w-4 shrink-0 text-amber-300" />
                            ) : (
                              <Moon className="h-4 w-4 shrink-0" />
                            )}
                            {darkInk ? "Switch to Paper" : "Switch to Dark Ink"}
                          </span>
                        </button>

                        <button
                          type="button"
                          role="menuitemcheckbox"
                          aria-checked={reduceMotion}
                          onClick={() => setReduceMotion((v) => !v)}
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
                          <span
                            className={`micro-label rounded-full px-1.5 py-0.5 font-bold ${
                              reduceMotion
                                ? darkInk
                                  ? "bg-amber-500/20 text-amber-300"
                                  : "bg-amber-500/20 text-amber-800"
                                : "bg-current/10 opacity-60"
                            }`}
                          >
                            {reduceMotion ? "On" : "Off"}
                          </span>
                        </button>

                        <div className="micro-label mt-1 border-t border-current/10 px-3 py-1.5 font-bold opacity-50 truncate">
                          {artTheme.badgeText}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

          {/* Sleek Reading-Progress Bar Along Edge */}
          <div className="h-[3px] w-full bg-current/10 overflow-hidden">
            <motion.div
              style={{
                scaleX: reduceMotion ? scrollYProgress : smoothProgress,
                backgroundColor: effectiveAccent,
              }}
              className="h-full origin-left"
            />
          </div>
        </header>

        {/* One-time dismissible Resume Pill */}
        <AnimatePresence>
          {showResumedPill && (
            <motion.div
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={SPRING_SNAPPY}
              className="fixed left-1/2 top-20 z-30 -translate-x-1/2"
            >
              <div
                className={`inline-flex items-center gap-1 rounded-full border pl-3 pr-1.5 py-1 text-[11px] font-semibold shadow-md backdrop-blur-md whitespace-nowrap ${
                  darkInk
                    ? "border-white/15 bg-[#16191F]/95 text-zinc-100"
                    : "border-black/15 bg-white/95 text-stone-900"
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setShowResumedPill(false);
                    window.scrollTo({
                      top: 0,
                      behavior: reduceMotion ? "auto" : "smooth",
                    });
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[28px] hover:underline"
                >
                  <span>Resumed where you left off</span>
                  <span style={{ color: effectiveAccent }}>· Top</span>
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

        {/* Story Canvas */}
        <article className="pb-24">
          {/* Shared Art-Direction Cover */}
          <LessonCover
            variant="article"
            course={course}
            module={module}
            lesson={lesson}
          />

          {/* Main Content Lane */}
          <div className="px-4 sm:px-8">
            {/* Modular Story Block Renderer or Lesson Blueprint */}
            {lesson.blocks.length > 0 ? (
              <StoryBlockRenderer blocks={lesson.blocks} />
            ) : lesson.blueprint ? (
              <LessonBlueprintView blueprint={lesson.blueprint} />
            ) : null}

            {/* Bottom Completion & Next Lesson Footer */}
            <footer className="mx-auto max-w-[680px] mt-14 pt-8 border-t border-current/15">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {prevLesson ? (
                <Link
                  href={`/course/${course.id}/lesson/${prevLesson.id}`}
                  className={`min-h-[48px] inline-flex items-center justify-center sm:justify-start gap-2 rounded-2xl border px-4 py-3 text-xs font-semibold transition ${
                    darkInk
                      ? "border-white/15 bg-white/5 hover:bg-white/10"
                      : "border-black/15 bg-white/85 hover:bg-white"
                  }`}
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  <span className="truncate">Prev: {prevLesson.title}</span>
                </Link>
              ) : (
                <Link
                  href={`/course/${course.id}`}
                  className={`min-h-[48px] inline-flex items-center justify-center sm:justify-start gap-2 rounded-2xl border px-4 py-3 text-xs font-semibold transition ${
                    darkInk
                      ? "border-white/15 bg-white/5 hover:bg-white/10"
                      : "border-black/15 bg-white/85 hover:bg-white"
                  }`}
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  Back to Pathway
                </Link>
              )}

              <motion.button
                type="button"
                onClick={handleCompleteAndContinue}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                style={ctaColors}
                className="relative min-h-[52px] inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold shadow-lg hover:brightness-105 transition overflow-hidden"
              >
                <AnimatePresence>
                  {celebrating && !reduceMotion && (
                    <motion.span
                      initial={{ scale: 0.4, opacity: 0.9 }}
                      animate={{ scale: 2.6, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55 }}
                      className="pointer-events-none absolute inset-0 rounded-full bg-white/35"
                    />
                  )}
                </AnimatePresence>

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
              </motion.button>
            </div>
          </footer>
          </div>
        </article>
        </div>
      )}

      {/* Slide-Over Contents Drawer (shared across Article & Scroll modes) */}
      <ContentsDrawer
        open={contentsOpen}
        onClose={() => setContentsOpen(false)}
        lessonTitle={lesson.title}
        anchors={anchors}
        activeAnchorId={activeAnchorId}
        onSelectAnchor={scrollToAnchor}
      />
    </ReaderProvider>
    </MotionConfig>
  );
}

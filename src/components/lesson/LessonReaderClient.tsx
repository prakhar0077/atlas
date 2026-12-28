"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Clock,
  List,
  Moon,
  PauseCircle,
  Sparkles,
  Sun,
} from "lucide-react";
import { Course, Lesson, Module } from "@/types/curriculum";
import { getArtDirectionTheme } from "@/config/artDirections";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { FormatPill } from "@/components/ui/FormatPill";
import { ReaderProvider } from "@/components/reader/ReaderContext";
import {
  ChapterAnchorItem,
  ContentsDrawer,
} from "@/components/reader/ContentsDrawer";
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
  const [contentsOpen, setContentsOpen] = useState(false);
  const [activeAnchorId, setActiveAnchorId] = useState<string | null>(null);
  const [celebrating, setCelebrating] = useState(false);
  const [scrollJumpBlockId, setScrollJumpBlockId] = useState<string | null>(
    null
  );

  const activeBlockIdRef = useRef<string | null>(null);
  const pendingArticleScrollIdRef = useRef<string | null>(null);

  // Sync default light/dark orientation when switching between lessons (e.g. dossier defaults dark)
  useEffect(() => {
    setDarkInk(artTheme.defaultDark);
  }, [lesson.id, artTheme.defaultDark]);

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
    stiffness: 260,
    damping: 32,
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

  // Track active reading position + visible block + chapter anchor in Article mode
  useEffect(() => {
    setActiveReadingPosition(course.id, module.id, lesson.id);
    if (readerMode !== "article") return;

    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const pct = (window.scrollY / docHeight) * 100;
        setActiveReadingPosition(course.id, module.id, lesson.id, pct);
      }

      const blockEls =
        document.querySelectorAll<HTMLElement>("[data-block-id]");
      let activeBlk: string | null = null;
      blockEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 220) {
          activeBlk = el.dataset.blockId ?? null;
        }
      });
      if (activeBlk) {
        activeBlockIdRef.current = activeBlk;
      }

      const anchorEls = document.querySelectorAll<HTMLElement>(
        "[data-anchor-id]"
      );
      let current: string | null = null;
      anchorEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160) {
          current = el.dataset.anchorId ?? null;
        }
      });
      if (current) setActiveAnchorId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [course.id, module.id, lesson.id, readerMode, setActiveReadingPosition]);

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
      setActiveReadingPosition(course.id, module.id, lesson.id, scrollPct);
      if (anchors.some((a) => a.id === sourceBlockId)) {
        setActiveAnchorId(sourceBlockId);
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

  return (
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
            <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                <Link
                  href={`/course/${course.id}?module=${module.id}`}
                  className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition ${
                    darkInk
                      ? "bg-white/10 text-zinc-100 hover:bg-white/15"
                      : "bg-black/[0.07] text-stone-900 hover:bg-black/[0.12]"
                  }`}
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  <span className="hidden sm:inline">Back to Course</span>
                  <span className="sm:hidden">Course</span>
                </Link>

                {/* Segmented Mode Toggle: Article | Scroll */}
                <div
                  role="group"
                  aria-label="Reading mode"
                  className={`inline-flex items-center rounded-full border p-0.5 ${
                    darkInk
                      ? "border-white/15 bg-black/40"
                      : "border-black/15 bg-white/80"
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed="true"
                    className="min-h-[36px] rounded-full px-3 text-xs font-bold shadow-sm transition"
                    style={{
                      backgroundColor: effectiveAccent,
                      color: textOnAccent,
                    }}
                  >
                    Article
                  </button>
                  <button
                    type="button"
                    onClick={() => switchMode("scroll")}
                    className="min-h-[36px] rounded-full px-3 text-xs font-semibold opacity-70 hover:opacity-100 transition"
                  >
                    Scroll
                  </button>
                </div>

                {anchors.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setContentsOpen(true)}
                    className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-full border px-3 text-xs font-mono font-bold uppercase tracking-wider transition ${
                      darkInk
                        ? "border-white/15 hover:bg-white/5"
                        : "border-black/15 bg-white/75 hover:bg-white"
                    }`}
                  >
                    <List className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Contents</span>
                  </button>
                )}

                <span className="hidden lg:inline-flex font-mono text-[10px] font-bold uppercase tracking-widest opacity-55 ml-1">
                  {artTheme.badgeText}
                </span>
              </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {/* Reduce Motion / Pause Animations Toggle */}
              <button
                type="button"
                onClick={() => setReduceMotion((v) => !v)}
                aria-pressed={reduceMotion}
                title={
                  reduceMotion
                    ? "Animations paused (Reduce Motion on)"
                    : "Pause animations (Reduce Motion)"
                }
                className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition ${
                  reduceMotion
                    ? "border-amber-500 bg-amber-500/15 text-amber-500"
                    : darkInk
                    ? "border-white/15 text-zinc-300 hover:bg-white/5"
                    : "border-black/15 bg-white/75 text-stone-800 hover:bg-white"
                }`}
              >
                <PauseCircle className="h-4 w-4 shrink-0" />
                <span className="hidden md:inline">
                  {reduceMotion ? "Motion Off" : "Reduce Motion"}
                </span>
              </button>

              {/* Paper / Dark Ink Toggle */}
              <button
                type="button"
                onClick={() => setDarkInk((v) => !v)}
                aria-label="Toggle dark ink mode"
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                  darkInk
                    ? "border-white/15 bg-white/5 text-amber-300"
                    : "border-black/15 bg-white/75 text-stone-800"
                }`}
              >
                {darkInk ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>

              {/* Bookmark Toggle */}
              <button
                type="button"
                onClick={() => toggleBookmark(lesson.id)}
                aria-label={isBookmarked ? "Remove bookmark" : "Bookmark lesson"}
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                  isBookmarked
                    ? "border-amber-500 bg-amber-500/15 text-amber-500"
                    : darkInk
                    ? "border-white/15 bg-white/5 text-zinc-300"
                    : "border-black/15 bg-white/75 text-stone-800"
                }`}
              >
                <Bookmark
                  className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`}
                />
              </button>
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

        {/* Story Canvas */}
        <article className="pb-24">
          {/* Art-Direction-Aware Hero Header */}
          {artDirection === "datalab" ? (
            /* Full-Bleed Jet-Black Swiss Data Banner */
            <header
              className="w-full bg-[#09090B] text-[#FAFAFA] px-4 sm:px-8 pt-12 pb-14 sm:pt-16 sm:pb-20 mb-12 border-b-4"
              style={{ borderBottomColor: effectiveAccent }}
            >
              <div className="mx-auto max-w-[820px]">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span
                    className="px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-widest"
                    style={{
                      backgroundColor: effectiveAccent,
                      color: textOnAccent,
                    }}
                  >
                    {course.shortTitle} • {module.era}
                  </span>
                  <span
                    className="px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-widest border"
                    style={{
                      borderColor: effectiveSecondary,
                      color: effectiveSecondary,
                    }}
                  >
                    DATA ESSAY • {lesson.estimatedMinutes} MIN
                  </span>
                </div>

                <h1 className="font-grotesk text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04]">
                  {lesson.title}
                </h1>

                <p className="mt-5 font-serif text-lg sm:text-2xl text-zinc-300 leading-relaxed max-w-[660px]">
                  {lesson.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {lesson.formats.map((fmt) => (
                    <FormatPill key={fmt} format={fmt} />
                  ))}
                </div>
              </div>
            </header>
          ) : artDirection === "zine" ? (
            /* Full-Bleed Deep Forest Green Pop-Magazine Cover */
            <header className="w-full min-h-[46vh] bg-[#14532D] text-[#FFFBEB] px-4 sm:px-8 pt-12 pb-14 sm:pt-16 sm:pb-20 mb-12 flex items-end border-b-8 border-[#EA580C]">
              <div className="mx-auto w-full max-w-[820px]">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="rounded-full bg-[#EA580C] text-white px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest">
                    ISSUE // {lesson.era ?? module.era}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#BBF7D0]">
                    {course.shortTitle} • {lesson.estimatedMinutes} MIN READ
                  </span>
                </div>
                <h1 className="font-broadsheet text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
                  {lesson.title}
                </h1>
                <p className="mt-4 font-serif italic text-lg sm:text-2xl text-[#FEF3C7] leading-relaxed max-w-[660px]">
                  {lesson.subtitle}
                </p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {lesson.formats.map((fmt) => (
                    <FormatPill key={fmt} format={fmt} />
                  ))}
                </div>
              </div>
            </header>
          ) : (
            <div className="px-4 sm:px-8 pt-8 sm:pt-12">
              {artDirection === "broadsheet" ? (
                <header className="mx-auto max-w-[760px] mb-12 text-center">
                  <div className="border-t-4 border-b border-current py-2.5 mb-6 grid grid-cols-1 sm:grid-cols-3 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em]">
                    <span className="sm:text-left">THE ATLAS CHRONICLE</span>
                    <span>
                      {course.shortTitle} • {lesson.era ?? module.era}
                    </span>
                    <span className="sm:text-right">
                      {lesson.estimatedMinutes} MIN EDITION
                    </span>
                  </div>
                  <h1 className="font-broadsheet text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
                    {lesson.title}
                  </h1>
                  <p className="mt-4 font-serif italic text-lg sm:text-xl leading-relaxed opacity-85 max-w-[640px] mx-auto">
                    {lesson.subtitle}
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2 border-y border-current/35 py-3">
                    {lesson.formats.map((fmt) => (
                      <FormatPill key={fmt} format={fmt} />
                    ))}
                  </div>
                </header>
              ) : artDirection === "dossier" ? (
                <header
                  className={`relative mx-auto max-w-[740px] mb-12 border-2 p-6 sm:p-8 ${
                    darkInk
                      ? "border-stone-600 bg-[#1A1F1D]"
                      : "border-zinc-900 bg-[#F4EFE2]"
                  }`}
                >
                  {/* Corner Brackets */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -left-1 h-4 w-4 border-t-4 border-l-4"
                    style={{ borderColor: effectiveAccent }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 -right-1 h-4 w-4 border-b-4 border-r-4"
                    style={{ borderColor: effectiveAccent }}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-3 border-b border-current/20">
                    <span
                      className="inline-flex items-center gap-1.5 border-2 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em]"
                      style={{
                        borderColor: effectiveAccent,
                        color: effectiveAccent,
                      }}
                    >
                      DECLASSIFIED // ARCHIVE {lesson.era ?? module.era}
                    </span>
                    <span
                      className="font-mono text-xs font-bold"
                      style={{ color: effectiveSecondary }}
                    >
                      DURATION: {lesson.estimatedMinutes}M
                    </span>
                  </div>
                  <h1 className="font-mono text-2xl sm:text-4xl font-bold tracking-tight leading-[1.12] uppercase">
                    {lesson.title}
                  </h1>
                  <p className="mt-3 font-serif text-base sm:text-lg leading-relaxed opacity-85">
                    {lesson.subtitle}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {lesson.formats.map((fmt) => (
                      <FormatPill key={fmt} format={fmt} />
                    ))}
                  </div>
                </header>
              ) : artDirection === "sketchbook" ? (
                <header className="mx-auto max-w-[680px] mb-12 text-left">
                  <div
                    className="inline-flex items-center gap-2 border-2 border-slate-900 bg-[#FEF08A] text-[#0F172A] px-3.5 py-1 font-mono text-xs font-bold mb-5 -rotate-1 shadow-[2px_2px_0px_#0F172A]"
                  >
                    <span>✎ {course.shortTitle}</span>
                    <span>•</span>
                    <span>{lesson.era ?? module.era}</span>
                  </div>
                  <h1 className="font-grotesk text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
                    {lesson.title}
                  </h1>
                  <p className="mt-4 font-sans text-lg sm:text-xl leading-relaxed opacity-80">
                    {lesson.subtitle}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span
                      className="inline-flex items-center gap-1 font-mono text-xs font-bold px-2 py-0.5 rounded border border-current/20"
                      style={{ color: effectiveAccent }}
                    >
                      <Clock className="h-3.5 w-3.5" />
                      {lesson.estimatedMinutes}m read
                    </span>
                    {lesson.formats.map((fmt) => (
                      <FormatPill key={fmt} format={fmt} />
                    ))}
                  </div>
                </header>
              ) : (
                /* Blueprint Architectural Studio Header */
                <header
                  className={`mx-auto max-w-[740px] mb-12 border p-6 sm:p-8 rounded-lg ${
                    darkInk
                      ? "border-sky-400/40 bg-[#0B1D36]"
                      : "border-blue-700/40 bg-white/90"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase tracking-widest mb-3">
                    <span
                      className="px-2 py-0.5 border"
                      style={{
                        borderColor: effectiveAccent,
                        color: effectiveAccent,
                      }}
                    >
                      SPEC // {lesson.id.toUpperCase()}
                    </span>
                    <span
                      className="font-mono"
                      style={{ color: effectiveSecondary }}
                    >
                      {course.shortTitle} • {lesson.era ?? module.era}
                    </span>
                  </div>
                  <h1 className="font-grotesk text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
                    {lesson.title}
                  </h1>
                  <p className="mt-3 font-sans text-lg leading-relaxed opacity-80">
                    {lesson.subtitle}
                  </p>
                  <div className="mt-5 pt-3 border-t border-current/15 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {lesson.formats.map((fmt) => (
                        <FormatPill key={fmt} format={fmt} />
                      ))}
                    </div>
                    <span className="font-mono text-xs opacity-70">
                      EST: {lesson.estimatedMinutes} MIN
                    </span>
                  </div>
                </header>
              )}
            </div>
          )}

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
                style={{ backgroundColor: "#F05A37", color: "#FFFFFF" }}
                className="relative min-h-[52px] inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold shadow-xl shadow-orange-600/25 hover:brightness-105 transition overflow-hidden"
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
  );
}

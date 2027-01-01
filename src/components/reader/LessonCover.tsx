"use client";

import { useMemo } from "react";
import { ArrowUp, Clock } from "lucide-react";
import { Course, Lesson, Module } from "@/types/curriculum";
import { getAccessibleButtonColors } from "@/config/artDirections";
import { useReader } from "@/components/reader/ReaderContext";
import { FormatPill } from "@/components/ui/FormatPill";

interface LessonCoverProps {
  variant: "article" | "scroll";
  course: Course;
  module: Module;
  lesson: Lesson;
  slideCount?: number;
  onBeginScroll?: () => void;
}

export function LessonCover({
  variant,
  course,
  module: mod,
  lesson,
  slideCount,
  onBeginScroll,
}: LessonCoverProps) {
  const {
    darkInk,
    artDirection,
    accentPrimary,
    accentSecondary,
    textOnAccent,
  } = useReader();

  const isScroll = variant === "scroll";
  const formats = lesson.formats.filter(
    (format) => format !== "Wait But Why" && format !== "The Pudding"
  );
  const eraLabel = lesson.era ?? mod.era;
  const durationMeta =
    isScroll && slideCount
      ? `${lesson.estimatedMinutes}m • ${slideCount} cards`
      : `${lesson.estimatedMinutes} min`;

  const ctaColors = useMemo(
    () => getAccessibleButtonColors(accentPrimary, textOnAccent),
    [accentPrimary, textOnAccent]
  );

  const scrollFooter = isScroll ? (
    <div className="mt-6 pt-4 border-t border-current/20 flex items-center justify-end sm:justify-between gap-2">
      <span className="hidden sm:inline text-sm font-medium">Scroll or press ↓</span>
      {onBeginScroll && (
        <button
          type="button"
          onClick={onBeginScroll}
          className="min-h-[44px] shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition active:scale-95"
          style={ctaColors}
        >
          <span className="sm:hidden">Swipe up to begin</span>
          <span className="hidden sm:inline">Begin lesson</span>
          <ArrowUp className="h-3.5 w-3.5 sm:rotate-180" />
        </button>
      )}
    </div>
  ) : null;

  /* 1. Data Lab — Full-Bleed Jet-Black Swiss Data Banner */
  if (artDirection === "datalab") {
    const inner = (
      <div className={isScroll ? "w-full max-w-[680px]" : "mx-auto max-w-[820px]"}>
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span
            className="micro-label px-2.5 py-1 font-bold"
            style={{ backgroundColor: accentPrimary, color: textOnAccent }}
          >
            {course.shortTitle} • {eraLabel}
          </span>
          <span
            className="micro-label px-2.5 py-1 font-bold border"
            style={{ borderColor: accentSecondary, color: accentSecondary }}
          >
            DATA ESSAY • {durationMeta}
          </span>
        </div>

        <h1
          className={`font-grotesk font-bold tracking-tight leading-[1.04] ${
            isScroll ? "text-3xl sm:text-5xl" : "text-4xl sm:text-6xl"
          }`}
        >
          <span className="text-balance block">{lesson.title}</span>
        </h1>

        <p
          className={`mt-5 font-serif text-zinc-300 leading-relaxed max-w-[660px] ${
            isScroll ? "text-lg sm:text-xl" : "text-lg sm:text-2xl"
          }`}
        >
          {lesson.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {formats.map((fmt) => (
            <FormatPill key={fmt} format={fmt} tone="dark" />
          ))}
        </div>

        {scrollFooter}
      </div>
    );

    if (isScroll) {
      return inner;
    }

    return (
      <header
        className="w-full bg-[#09090B] text-[#FAFAFA] px-4 sm:px-8 pt-12 pb-14 sm:pt-16 sm:pb-20 mb-12 border-b-4"
        style={{ borderBottomColor: accentPrimary }}
      >
        {inner}
      </header>
    );
  }

  /* 2. Zine — Full-Bleed Deep Forest Green Pop-Magazine Cover */
  if (artDirection === "zine") {
    const inner = (
      <div className={isScroll ? "w-full max-w-[680px]" : "mx-auto w-full max-w-[820px]"}>
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span className="micro-label rounded-full bg-[#EA580C] text-white px-3.5 py-1 font-bold">
            ISSUE // {eraLabel}
          </span>
          <span className="micro-label text-[#BBF7D0]">
            {course.shortTitle} • {durationMeta}
          </span>
        </div>

        <h1
          className={`font-broadsheet font-bold tracking-tight leading-[1.05] ${
            isScroll ? "text-3xl sm:text-5xl" : "text-4xl sm:text-6xl"
          }`}
        >
          <span className="text-balance block">{lesson.title}</span>
        </h1>

        <p
          className={`mt-4 font-serif italic text-[#FEF3C7] leading-relaxed max-w-[660px] ${
            isScroll ? "text-lg sm:text-xl" : "text-lg sm:text-2xl"
          }`}
        >
          {lesson.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {formats.map((fmt) => (
            <FormatPill key={fmt} format={fmt} tone="dark" />
          ))}
        </div>

        {scrollFooter}
      </div>
    );

    if (isScroll) {
      return inner;
    }

    return (
      <header className="w-full min-h-[46vh] bg-[#14532D] text-[#FFFBEB] px-4 sm:px-8 pt-12 pb-14 sm:pt-16 sm:pb-20 mb-12 flex items-end border-b-8 border-[#EA580C]">
        {inner}
      </header>
    );
  }

  /* 3. Broadsheet — Vintage Archival Newspaper Masthead */
  if (artDirection === "broadsheet") {
    const inner = (
      <div
        className={
          isScroll ? "w-full max-w-[680px] text-center" : "mx-auto max-w-[760px] mb-12 text-center"
        }
      >
        <div className="micro-label border-t-4 border-b border-current py-2.5 mb-6 grid grid-cols-1 sm:grid-cols-3 items-center gap-2 font-bold">
          <span className="sm:text-left">THE ATLAS CHRONICLE</span>
          <span>
            {course.shortTitle} • {eraLabel}
          </span>
          <span className="sm:text-right">{durationMeta.toUpperCase()}</span>
        </div>

        <h1
          className={`font-broadsheet font-bold tracking-tight leading-[1.05] ${
            isScroll ? "text-3xl sm:text-5xl" : "text-4xl sm:text-6xl"
          }`}
        >
          <span className="text-balance block">{lesson.title}</span>
        </h1>

        <p
          className={`mt-4 font-serif italic leading-relaxed opacity-85 max-w-[640px] mx-auto ${
            isScroll ? "text-lg sm:text-xl" : "text-lg sm:text-xl"
          }`}
        >
          {lesson.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2 border-y border-current/35 py-3">
          {formats.map((fmt) => (
            <FormatPill key={fmt} format={fmt} />
          ))}
        </div>

        {scrollFooter}
      </div>
    );

    return isScroll ? (
      inner
    ) : (
      <div className="px-4 sm:px-8 pt-8 sm:pt-12">
        <header>{inner}</header>
      </div>
    );
  }

  /* 4. Dossier — Declassified Intelligence File */
  if (artDirection === "dossier") {
    const inner = (
      <>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-3 border-b border-current/20">
          <span
            className="micro-label inline-flex items-center gap-1.5 border-2 px-3 py-0.5 font-bold"
            style={{ borderColor: accentPrimary, color: accentPrimary }}
          >
            DECLASSIFIED // {eraLabel}
          </span>
          <span
            className="micro-label font-bold"
            style={{ color: accentSecondary }}
          >
            {durationMeta}
          </span>
        </div>

        <h1
          className={`font-mono font-bold tracking-tight leading-[1.12] uppercase ${
            isScroll ? "text-2xl sm:text-4xl" : "text-2xl sm:text-4xl"
          }`}
        >
          <span className="text-balance block">{lesson.title}</span>
        </h1>

        <p className="mt-3 font-serif text-base sm:text-lg leading-relaxed opacity-85">
          {lesson.subtitle}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {formats.map((fmt) => (
            <FormatPill key={fmt} format={fmt} />
          ))}
        </div>

        {scrollFooter}
      </>
    );

    if (isScroll) {
      return <div className="relative w-full max-w-[680px]">{inner}</div>;
    }

    return (
      <div className="px-4 sm:px-8 pt-8 sm:pt-12">
        <header
          className={`relative mx-auto max-w-[740px] mb-12 border-2 p-6 sm:p-8 ${
            darkInk
              ? "border-stone-600 bg-[#1A1F1D]"
              : "border-zinc-900 bg-[#F4EFE2]"
          }`}
        >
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
          {inner}
        </header>
      </div>
    );
  }

  /* 5. Sketchbook — Playful Wait But Why Notebook */
  if (artDirection === "sketchbook") {
    const inner = (
      <div
        className={
          isScroll ? "w-full max-w-[680px] text-left" : "mx-auto max-w-[680px] mb-1 sm:mb-4 text-left"
        }
      >
        <div className="inline-flex items-center gap-2 border-2 border-slate-900 bg-[#FEF08A] text-[#0F172A] px-3.5 py-1 font-mono text-xs font-bold mb-5 -rotate-1 shadow-[2px_2px_0px_#0F172A]">
          <span>✎ {course.shortTitle}</span>
          <span>•</span>
          <span>{eraLabel}</span>
        </div>

        <h1
          className={`font-grotesk font-bold tracking-tight leading-[1.08] ${
            isScroll ? "text-[2.4rem] sm:text-6xl lg:text-[clamp(3rem,4.6vw,4.75rem)]" : "text-4xl sm:text-5xl"
          }`}
        >
          <span className="text-balance block">{lesson.title}</span>
        </h1>

        <p className="mt-4 font-sans text-lg sm:text-xl leading-relaxed opacity-90 text-pretty">
          {lesson.subtitle}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1 font-mono text-xs font-bold py-0.5 mr-2"
            style={{ color: accentPrimary }}
          >
            <Clock className="h-3.5 w-3.5" />
            {durationMeta}
          </span>
          {formats.map((fmt) => (
            <FormatPill key={fmt} format={fmt} />
          ))}
        </div>

        {scrollFooter}
      </div>
    );

    return isScroll ? (
      inner
    ) : (
      <div className="px-4 sm:px-8 pt-8 sm:pt-12">
        <header>{inner}</header>
      </div>
    );
  }

  /* 6. Blueprint — Architectural Studio Spec Header */
  const blueprintInner = (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 micro-label font-bold mb-3">
        <span
          className="px-2 py-0.5 border"
          style={{ borderColor: accentPrimary, color: accentPrimary }}
        >
          SPEC // {lesson.id.toUpperCase()}
        </span>
        <span style={{ color: accentSecondary }}>
          {course.shortTitle} • {eraLabel}
        </span>
      </div>

      <h1
        className={`font-grotesk font-bold tracking-tight leading-[1.08] ${
          isScroll ? "text-3xl sm:text-5xl" : "text-3xl sm:text-5xl"
        }`}
      >
        <span className="text-balance block">{lesson.title}</span>
      </h1>

      <p className="mt-3 font-sans text-lg leading-relaxed opacity-90 text-pretty">
        {lesson.subtitle}
      </p>

      <div className="mt-5 pt-3 border-t border-current/15 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {formats.map((fmt) => (
            <FormatPill key={fmt} format={fmt} />
          ))}
        </div>
        <span className="micro-label opacity-70">EST: {durationMeta}</span>
      </div>

      {scrollFooter}
    </>
  );

  if (isScroll) {
    return <div className="w-full max-w-[680px]">{blueprintInner}</div>;
  }

  return (
    <div className="px-4 sm:px-8 pt-8 sm:pt-12">
      <header
        className={`mx-auto max-w-[740px] mb-12 border p-6 sm:p-8 rounded-lg ${
          darkInk
            ? "border-sky-400/40 bg-[#0B1D36]"
            : "border-blue-700/40 bg-white/90"
        }`}
      >
        {blueprintInner}
      </header>
    </div>
  );
}

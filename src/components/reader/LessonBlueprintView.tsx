"use client";

import { BookOpen, Compass, HelpCircle, PlayCircle, Sparkles } from "lucide-react";
import { LessonBlueprint } from "@/types/curriculum";
import { useReader } from "@/components/reader/ReaderContext";

export function LessonBlueprintView({
  blueprint,
}: {
  blueprint: LessonBlueprint;
}) {
  const { darkInk, accentPrimary, textOnAccent, artTheme } = useReader();

  return (
    <div className="mx-auto max-w-[680px] space-y-6">
      <div
        className={`p-5 sm:p-6 ${
          darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
        }`}
      >
        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider">
          <Compass className="h-4 w-4" style={{ color: accentPrimary }} />
          <span style={{ color: accentPrimary }}>Lesson Blueprint</span>
        </div>
        <p className="mt-2 font-serif text-base sm:text-lg leading-relaxed opacity-85">
          This interactive chapter is mapped in your Atlas curriculum and ready
          for full story generation. Here is the exact syllabus blueprint and
          curated sources to explore meanwhile:
        </p>
      </div>

      {/* Planned Topics */}
      <section
        className={`rounded-3xl border p-5 sm:p-6 ${
          darkInk
            ? "border-obsidian-border bg-white/[0.025]"
            : "border-[#DFD8C8] bg-white/80"
        }`}
      >
        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider mb-3.5">
          <Sparkles className="h-4 w-4" style={{ color: accentPrimary }} />
          <span>Key Topics &amp; Visual Beats</span>
        </div>
        <ul className="space-y-2.5">
          {blueprint.plannedTopics.map((topic, i) => (
            <li key={i} className="flex items-start gap-3 text-sm sm:text-base">
              <span
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold"
                style={{ backgroundColor: accentPrimary, color: textOnAccent }}
              >
                {i + 1}
              </span>
              <span className="font-serif leading-relaxed">{topic}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Guiding Questions */}
      <section
        className={`rounded-3xl border p-5 sm:p-6 ${
          darkInk
            ? "border-obsidian-border bg-white/[0.025]"
            : "border-[#DFD8C8] bg-white/80"
        }`}
      >
        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider mb-3">
          <HelpCircle className="h-4 w-4" style={{ color: accentPrimary }} />
          <span>Core Questions</span>
        </div>
        <ul className="space-y-2">
          {blueprint.keyQuestions.map((q, i) => (
            <li
              key={i}
              className="font-serif text-base italic leading-relaxed opacity-85"
            >
              &ldquo;{q}&rdquo;
            </li>
          ))}
        </ul>
      </section>

      {/* Video Recommendation */}
      {blueprint.videoRecommendation && (
        <section
          className={`rounded-3xl border p-5 ${
            darkInk
              ? "border-obsidian-border bg-[#191B22]"
              : "border-[#DFD8C8] bg-[#F3EFE6]"
          }`}
        >
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-rose-500 mb-2">
            <PlayCircle className="h-4 w-4" />
            <span>Recommended Watch • {blueprint.videoRecommendation.channel}</span>
          </div>
          <h3 className="font-serif text-lg font-semibold">
            {blueprint.videoRecommendation.title}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm opacity-80 leading-relaxed">
            {blueprint.videoRecommendation.note}
          </p>
        </section>
      )}

      {/* Curated Readings */}
      <section
        className={`rounded-3xl border p-5 sm:p-6 ${
          darkInk
            ? "border-obsidian-border bg-white/[0.025]"
            : "border-[#DFD8C8] bg-white/80"
        }`}
      >
        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider mb-3.5">
          <BookOpen className="h-4 w-4" style={{ color: accentPrimary }} />
          <span>Curated Reading</span>
        </div>
        <div className="space-y-3">
          {blueprint.readingRecommendations.map((rec, idx) => (
            <div
              key={idx}
              className={`rounded-2xl border p-4 ${
                darkInk
                  ? "border-white/10 bg-[#15171D]"
                  : "border-[#E3DDD0] bg-[#FAF8F4]"
              }`}
            >
              <div className="text-sm font-bold">{rec.title}</div>
              <div className="font-mono text-[11px] opacity-65 mt-0.5">
                {rec.source}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed opacity-80">
                {rec.note}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

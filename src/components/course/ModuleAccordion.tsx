"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Clock, ArrowRight } from "lucide-react";
import {
  AccentTheme,
  LearningProgressState,
  Module,
} from "@/types/curriculum";
import { getModuleStats } from "@/lib/curriculum";
import { FormatPill } from "@/components/ui/FormatPill";

interface HexStatusIconProps {
  isComplete: boolean;
  hasProgress: boolean;
  accent: AccentTheme;
}

function HexStatusIcon({
  isComplete,
  hasProgress,
  accent,
}: HexStatusIconProps) {
  return (
    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
      <svg width="40" height="40" viewBox="-20 -20 40 40">
        <polygon
          points="0,-17 14.7,-8.5 14.7,8.5 0,17 -14.7,8.5 -14.7,-8.5"
          fill={isComplete ? accent.surfaceTint : "#14161A"}
          stroke={
            isComplete || hasProgress ? accent.primary : "rgba(255,255,255,0.18)"
          }
          strokeWidth={isComplete ? 2 : 1.5}
          style={
            isComplete
              ? { filter: `drop-shadow(0 0 6px ${accent.primary})` }
              : undefined
          }
        />
      </svg>
      {isComplete ? (
        <Check
          className="absolute h-4 w-4 stroke-[2.5]"
          style={{ color: accent.secondary }}
        />
      ) : hasProgress ? (
        <span
          className="absolute h-2 w-2 rounded-full"
          style={{ backgroundColor: accent.primary }}
        />
      ) : null}
    </div>
  );
}

interface ModuleAccordionProps {
  module: Module;
  accent: AccentTheme;
  progress: LearningProgressState;
  expanded: boolean;
  onToggleExpand: () => void;
  onToggleLessonComplete: (lessonId: string) => void;
  highlighted?: boolean;
}

export function ModuleAccordion({
  module,
  accent,
  progress,
  expanded,
  onToggleExpand,
  onToggleLessonComplete,
  highlighted = false,
}: ModuleAccordionProps) {
  const stats = getModuleStats(module, progress);
  const hasProgress = stats.completedLessons > 0;

  return (
    <div
      id={`module-${module.id}`}
      className={`rounded-3xl border transition-colors ${
        highlighted
          ? "border-amber-400/60 bg-obsidian-surface"
          : "border-obsidian-border bg-obsidian-surface"
      }`}
    >
      {/* Header Trigger */}
      <button
        type="button"
        onClick={onToggleExpand}
        className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-left"
      >
        <div className="flex items-start gap-3.5 min-w-0 flex-1">
          <HexStatusIcon
            isComplete={stats.isComplete}
            hasProgress={hasProgress}
            accent={accent}
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="font-mono text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md"
                style={{
                  backgroundColor: accent.surfaceTint,
                  color: accent.secondary,
                }}
              >
                {module.era}
              </span>
              <span className="font-mono text-[11px] text-zinc-400">
                {stats.completedLessons}/{stats.totalLessons} Lessons
              </span>
            </div>

            <h3 className="mt-1.5 text-base font-semibold text-zinc-100 leading-snug">
              {module.title}
            </h3>
            <p className="mt-1 text-xs text-zinc-400 line-clamp-2">
              {module.description}
            </p>

            {/* Mini Progress Bar */}
            <div className="mt-3 flex items-center gap-3">
              <div className="h-1.5 flex-1 rounded-full bg-obsidian-bg overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${stats.percentComplete}%`,
                    backgroundColor: accent.primary,
                  }}
                />
              </div>
              <span className="font-mono text-[11px] text-zinc-400 shrink-0">
                {stats.percentComplete}%
              </span>
            </div>
          </div>
        </div>

        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.22 }}
          className="mt-1 shrink-0 rounded-full p-1.5 text-zinc-400 hover:bg-white/5"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </button>

      {/* Expandable Lesson Rows */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-obsidian-border px-3 pb-3 pt-2 sm:px-4 sm:pb-4 space-y-2">
              {module.lessons.map((lesson, idx) => {
                const record = progress.lessons[lesson.id];
                const isDone = Boolean(record?.completed);
                const isActive = progress.activeLesson?.lessonId === lesson.id;

                return (
                  <div
                    key={lesson.id}
                    className={`group flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition ${
                      isActive
                        ? "border-white/20 bg-obsidian-elevated"
                        : "border-white/[0.06] bg-obsidian-bg/60 hover:border-white/15 hover:bg-obsidian-elevated/70"
                    }`}
                  >
                    {/* Completion Checkbox */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLessonComplete(lesson.id);
                      }}
                      aria-label={
                        isDone
                          ? `Mark ${lesson.title} incomplete`
                          : `Mark ${lesson.title} complete`
                      }
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition active:scale-90"
                      style={{
                        borderColor: isDone
                          ? accent.primary
                          : "rgba(255,255,255,0.2)",
                        backgroundColor: isDone
                          ? accent.primary
                          : "transparent",
                        color: isDone ? accent.textOnPrimary : "transparent",
                      }}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                    </button>

                    {/* Lesson Content Link */}
                    <Link
                      href={`/course/${module.courseId}/lesson/${lesson.id}`}
                      className="flex-1 min-w-0"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-zinc-500">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h4
                          className={`text-sm font-semibold truncate ${
                            isDone ? "text-zinc-300" : "text-zinc-100"
                          }`}
                        >
                          {lesson.title}
                        </h4>
                        {lesson.blocks.length > 0 ? (
                          <span
                            className="shrink-0 rounded px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider"
                            style={{
                              backgroundColor: accent.surfaceTint,
                              color: accent.secondary,
                            }}
                          >
                            Interactive
                          </span>
                        ) : (
                          <span className="shrink-0 rounded px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider bg-white/5 text-zinc-400">
                            Blueprint
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-400 line-clamp-1">
                        {lesson.subtitle}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 mr-1">
                          <Clock className="h-3 w-3" />
                          {lesson.estimatedMinutes} min
                        </span>
                        {lesson.formats.map((fmt) => (
                          <FormatPill key={fmt} format={fmt} tone="dark" />
                        ))}
                      </div>
                    </Link>

                    <Link
                      href={`/course/${module.courseId}/lesson/${lesson.id}`}
                      aria-label={`Open ${lesson.title}`}
                      className="rounded-xl p-2 text-zinc-500 group-hover:text-zinc-200 transition shrink-0"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Award,
  ChevronLeft,
  Compass,
  Lock,
  Search,
  Settings,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { Course } from "@/types/curriculum";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import {
  formatDurationCompact,
  getCourseStats,
  resolveContinueTarget,
} from "@/lib/curriculum";
import { ProgressRings } from "@/components/course/ProgressRings";
import { ModuleAccordion } from "@/components/course/ModuleAccordion";
import { SearchModal } from "@/components/modals/SearchModal";
import { SettingsModal } from "@/components/modals/SettingsModal";

interface CoursePathwayClientProps {
  course: Course;
}

export function CoursePathwayClient({ course }: CoursePathwayClientProps) {
  const searchParams = useSearchParams();
  const requestedModuleId = searchParams.get("module");

  const {
    progress,
    hydrated,
    completedCount,
    toggleLessonComplete,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  } = useLearningProgress();

  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    if (requestedModuleId) {
      initial.add(requestedModuleId);
    } else if (course.modules[0]) {
      initial.add(course.modules[0].id);
    }
    return initial;
  });

  const [showAllGoals, setShowAllGoals] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Global Cmd+K / Ctrl+K shortcut to open or toggle SearchModal on Course Pathway
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // If navigated directly to ?module=<id>, expand and scroll smoothly to that module
  useEffect(() => {
    if (!requestedModuleId) return;
    setExpandedIds((prev) => new Set(prev).add(requestedModuleId));
    const timer = setTimeout(() => {
      const el = document.getElementById(`module-${requestedModuleId}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 140);
    return () => clearTimeout(timer);
  }, [requestedModuleId]);

  const stats = useMemo(
    () => getCourseStats(course, progress),
    [course, progress]
  );

  const continueTarget = useMemo(
    () => resolveContinueTarget(progress, course.id),
    [progress, course.id]
  );

  const toggleModule = (moduleId: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(moduleId)) {
        next.delete(moduleId);
      } else {
        next.add(moduleId);
      }
      return next;
    });
  };

  if (course.status === "coming_soon") {
    return (
      <div className="min-h-dvh bg-obsidian-bg text-zinc-100 flex flex-col">
        <header className="sticky top-0 z-20 border-b border-obsidian-border bg-obsidian-bg/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white transition"
            >
              <ChevronLeft className="h-4 w-4" />
              Universe
            </Link>
          </div>
        </header>
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="max-w-md w-full rounded-3xl border border-obsidian-border bg-obsidian-surface p-8 text-center">
            <div
              className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border"
              style={{
                backgroundColor: course.accent.surfaceTint,
                borderColor: course.accent.borderTint,
              }}
            >
              <Lock className="h-6 w-6" style={{ color: course.accent.primary }} />
            </div>
            <h1 className="text-2xl font-bold text-white">{course.title}</h1>
            <p className="mt-2 text-sm text-zinc-400">{course.description}</p>
            <div className="mt-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-2xl bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-900 hover:bg-white transition"
              >
                <Compass className="h-4 w-4" />
                Return to Knowledge Map
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-obsidian-bg text-zinc-100 pb-28">
      {/* Top Dark Header */}
      <header className="sticky top-0 z-30 border-b border-obsidian-border bg-obsidian-bg/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/"
              aria-label="Back to Knowledge Universe"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-obsidian-border bg-obsidian-surface text-zinc-200 hover:bg-obsidian-elevated transition active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </Link>
            <div className="min-w-0">
              <h1 className="truncate text-base sm:text-lg font-bold tracking-tight text-white">
                {course.title}
              </h1>
              <p className="truncate text-xs text-zinc-400">{course.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search course (Command K)"
              className="flex h-9 w-9 sm:w-auto sm:px-3 items-center justify-center sm:gap-1.5 rounded-full border border-obsidian-border bg-obsidian-surface text-zinc-300 hover:bg-obsidian-elevated transition"
            >
              <Search className="h-4 w-4 shrink-0" />
              <kbd className="hidden sm:inline-flex items-center rounded border border-white/15 bg-white/5 px-1 py-0.5 font-mono text-[11px] leading-none text-zinc-400">
                ⌘K
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="Settings and JSON export"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-obsidian-border bg-obsidian-surface text-zinc-300 hover:bg-obsidian-elevated transition"
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pt-5 sm:px-6 space-y-5">
        {/* 3 Animated Circular Progress Rings */}
        <ProgressRings
          percentComplete={hydrated ? stats.percentComplete : 0}
          completedLessons={hydrated ? stats.completedLessons : 0}
          totalLessons={stats.totalLessons}
          timeLearnedLabel={
            hydrated ? formatDurationCompact(stats.secondsLearned) : "0m"
          }
          secondsLearned={hydrated ? stats.secondsLearned : 0}
          estimatedTotalSeconds={course.estimatedHours * 3600}
          accentPrimary={course.accent.primary}
        />

        {/* Bold Accent-Colored Hero Overview Card */}
        <section
          className="rounded-3xl p-5 sm:p-6 shadow-xl"
          style={{
            background: `linear-gradient(135deg, ${course.accent.secondary} 0%, ${course.accent.primary} 100%)`,
            color: course.accent.textOnPrimary,
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-black/15">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider opacity-80">
                  Course Arc • {course.modules.length} Modules • ~
                  {course.estimatedHours}h
                </span>
                <h2 className="mt-0.5 text-lg sm:text-xl font-bold tracking-tight leading-snug">
                  {course.certificateTitle ?? course.title}
                </h2>
              </div>
            </div>
          </div>

          <p className="mt-3 text-sm font-medium leading-relaxed opacity-90">
            {course.description}
          </p>

          {showAllGoals && (
            <div className="mt-4 rounded-2xl bg-black/10 p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                <Target className="h-3.5 w-3.5" />
                Learning Goals
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm font-medium">
                {course.learningGoals.map((goal, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Sparkles className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowAllGoals((v) => !v)}
            className="mt-4 w-full rounded-2xl bg-[#14161A] px-4 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-black transition active:scale-[0.99]"
          >
            {showAllGoals
              ? "Hide Learning Goals"
              : "View Learning Goals & Course Arc"}
          </button>
        </section>

        {/* Expandable Module Accordion Cards */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Curriculum Pathway
            </h2>
            <span className="font-mono text-xs text-zinc-500">
              {course.modules.length} Modules
            </span>
          </div>

          {course.modules.map((mod) => (
            <ModuleAccordion
              key={mod.id}
              module={mod}
              accent={course.accent}
              progress={progress}
              expanded={expandedIds.has(mod.id)}
              onToggleExpand={() => toggleModule(mod.id)}
              onToggleLessonComplete={(lessonId) =>
                toggleLessonComplete(lessonId)
              }
              highlighted={requestedModuleId === mod.id}
            />
          ))}
        </section>
      </main>

      {/* Sticky Bottom Coral Pill CTA */}
      {continueTarget && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-5 pt-4 bg-gradient-to-t from-obsidian-bg via-obsidian-bg/85 to-transparent">
          <Link
            href={`/course/${course.id}/lesson/${continueTarget.lessonId}`}
            className="pointer-events-auto flex w-full max-w-md items-center justify-center gap-2 rounded-full bg-coral px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-coral/30 hover:bg-coral-hover transition active:scale-[0.98]"
          >
            <Zap className="h-4 w-4 fill-current shrink-0" />
            <span className="truncate">
              Continue Learning • {continueTarget.label}
            </span>
          </Link>
        </div>
      )}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        completedCount={completedCount}
        bookmarkCount={progress.bookmarks.length}
        totalSecondsLearned={progress.totalSecondsLearned}
        exportProgressJson={exportProgressJson}
        importProgressJson={importProgressJson}
        resetProgress={resetProgress}
      />
    </div>
  );
}

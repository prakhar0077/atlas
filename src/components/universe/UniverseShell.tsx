"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Library, Search, User, Zap } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import {
  formatDurationCompact,
  getActiveCourses,
  getAllCourses,
  getCourseLessons,
  resolveContinueTarget,
} from "@/lib/curriculum";
import { Course, Module } from "@/types/curriculum";
import { HexUniverseCanvas } from "@/components/universe/HexUniverseCanvas";
import { ModulePreviewDrawer } from "@/components/universe/ModulePreviewDrawer";
import { SearchModal } from "@/components/modals/SearchModal";
import { SettingsModal } from "@/components/modals/SettingsModal";
import { KnowledgeBankModal } from "@/components/modals/KnowledgeBankModal";

export function UniverseShell() {
  const courses = useMemo(() => getAllCourses(), []);
  const activeCourses = useMemo(() => getActiveCourses(), []);
  const {
    progress,
    hydrated,
    completedCount,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  } = useLearningProgress();

  const [searchOpen, setSearchOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [bankOpen, setBankOpen] = useState(false);
  const [previewTarget, setPreviewTarget] = useState<{
    course: Course;
    mod: Module;
  } | null>(null);

  const totalActiveLessons = useMemo(
    () =>
      activeCourses.reduce(
        (acc, course) => acc + getCourseLessons(course).length,
        0
      ),
    [activeCourses]
  );

  const continueTarget = useMemo(
    () => resolveContinueTarget(progress),
    [progress]
  );

  const continueHref = continueTarget
    ? `/course/${continueTarget.courseId}/lesson/${continueTarget.lessonId}`
    : "/course/indian-politics";

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-obsidian-bg">
      {/* Top Floating Bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 pt-4 sm:px-6">
        <div className="pointer-events-auto flex flex-col">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {BRAND_CONFIG.displayName}
            </h1>
          </div>
          <span className="text-xs font-medium text-zinc-400">
            {BRAND_CONFIG.subtitle}
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          {/* Progress Stats Pill */}
          <button
            type="button"
            onClick={() => setBankOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-obsidian-border bg-obsidian-surface/90 px-3.5 py-2 text-xs font-medium text-zinc-200 backdrop-blur-md hover:border-white/20 transition"
          >
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="font-mono">
              {hydrated ? completedCount : 0}/{totalActiveLessons}
            </span>
            <span className="text-zinc-500">•</span>
            <span className="font-mono text-zinc-300">
              {hydrated
                ? formatDurationCompact(progress.totalSecondsLearned)
                : "0m"}
            </span>
          </button>

          {/* Search Button */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search curriculum"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-obsidian-border bg-obsidian-surface/90 text-zinc-200 backdrop-blur-md hover:border-white/20 hover:bg-obsidian-elevated transition active:scale-95"
          >
            <Search className="h-4 w-4" />
          </button>

          {/* Settings / Profile Pill */}
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label="Open settings and progress backup"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-400/40 bg-gradient-to-br from-amber-500/25 to-emerald-500/20 text-zinc-100 backdrop-blur-md hover:border-amber-300 transition active:scale-95"
          >
            <User className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Zoomable Hex Map Canvas */}
      <HexUniverseCanvas
        courses={courses}
        progress={progress}
        onSelectModule={(course, mod) => setPreviewTarget({ course, mod })}
      />

      {/* Bottom Floating Action Bar */}
      <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-5 pt-2">
        <div className="pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-3xl border border-obsidian-border bg-obsidian-surface/95 p-2 backdrop-blur-xl shadow-2xl">
          <button
            type="button"
            onClick={() => setBankOpen(true)}
            className="flex flex-col items-center justify-center gap-0.5 rounded-2xl px-3.5 py-2 text-zinc-300 hover:bg-white/5 hover:text-white transition active:scale-95 shrink-0"
          >
            <Library className="h-4 w-4" />
            <span className="text-[10px] font-medium whitespace-nowrap">
              Knowledge Bank
            </span>
          </button>

          <Link
            href={continueHref}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-coral px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-coral/25 hover:bg-coral-hover transition active:scale-[0.98]"
          >
            <Zap className="h-4 w-4 fill-current shrink-0" />
            <span className="truncate">Continue Learning</span>
          </Link>
        </div>
      </footer>

      {/* Modals */}
      <ModulePreviewDrawer
        course={previewTarget?.course ?? null}
        module={previewTarget?.mod ?? null}
        progress={progress}
        onClose={() => setPreviewTarget(null)}
      />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <KnowledgeBankModal
        open={bankOpen}
        onClose={() => setBankOpen(false)}
        progress={progress}
        onOpenSettings={() => setSettingsOpen(true)}
      />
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
    </main>
  );
}

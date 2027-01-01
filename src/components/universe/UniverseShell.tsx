"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, User } from "lucide-react";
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
import { ConstellationCanvas } from "@/components/universe/ConstellationCanvas";
import { ModulePreviewDrawer } from "@/components/universe/ModulePreviewDrawer";
import { BottomDock } from "@/components/universe/BottomDock";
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

  // Global Cmd+K / Ctrl+K shortcut to open or toggle SearchModal anywhere on Home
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
    <main className="relative h-dvh w-full overflow-hidden bg-[#03050B]">
      {/* Top Floating Bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 pt-4 sm:px-6">
        <div className="pointer-events-auto flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/atlas-logo.png"
            alt="Atlas logo"
            className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl object-cover ring-1 ring-white/15 shadow-md"
          />
          <div className="flex flex-col">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-tight">
              {BRAND_CONFIG.displayName}
            </h1>
            <span className="text-[11px] font-medium text-zinc-400 leading-tight">
              {BRAND_CONFIG.subtitle}
            </span>
          </div>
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

          {/* Search Button with desktop Cmd+K hint chip */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search curriculum (Command K)"
            className="flex h-10 w-10 sm:w-auto sm:px-3.5 items-center justify-center sm:gap-2 rounded-full border border-obsidian-border bg-obsidian-surface/90 text-zinc-200 backdrop-blur-md hover:border-white/20 hover:bg-obsidian-elevated transition active:scale-95"
          >
            <Search className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline text-xs font-medium text-zinc-300">
              Search
            </span>
            <kbd className="hidden sm:inline-flex items-center rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[11px] font-medium leading-none text-zinc-400">
              ⌘K
            </kbd>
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

      {/* Deep Space 60fps Constellation Canvas */}
      <ConstellationCanvas
        courses={courses}
        progress={progress}
        onSelectModule={(course, mod) => setPreviewTarget({ course, mod })}
      />

      {/* Bottom Floating Action Bar */}
      <BottomDock
        activeTab="universe"
        continueHref={continueHref}
        onOpenBank={() => setBankOpen(true)}
      />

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

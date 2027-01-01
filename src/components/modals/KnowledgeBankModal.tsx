"use client";

import { useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Library,
  Settings,
  X,
} from "lucide-react";
import { LearningProgressState } from "@/types/curriculum";
import {
  formatDurationCompact,
  getActiveCourses,
  getCourseStats,
  getLessonById,
} from "@/lib/curriculum";
import { useOverlayDismiss } from "@/hooks/useOverlayDismiss";

interface KnowledgeBankModalProps {
  open: boolean;
  onClose: () => void;
  progress: LearningProgressState;
  onOpenSettings: () => void;
}

export function KnowledgeBankModal({
  open,
  onClose,
  progress,
  onOpenSettings,
}: KnowledgeBankModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const activeCourses = getActiveCourses();

  useOverlayDismiss(open, onClose, { containerRef: dialogRef });

  const bookmarkedLessons = progress.bookmarks
    .map((lessonId) => {
      for (const c of activeCourses) {
        const hit = getLessonById(c.id, lessonId);
        if (hit) return hit;
      }
      return null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-md p-0 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Knowledge Bank"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[85dvh] flex flex-col rounded-t-3xl sm:rounded-3xl border border-obsidian-border bg-obsidian-surface shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-obsidian-border px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-zinc-100">
                  <Library className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-zinc-100">
                    Knowledge Bank
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Bookmarks, mastery overview &amp; reading history
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    onClose();
                    onOpenSettings();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-obsidian-border bg-obsidian-elevated px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/10 transition"
                >
                  <Settings className="h-3.5 w-3.5" />
                  Export / Import
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close Knowledge Bank"
                  className="rounded-xl p-2 text-zinc-400 hover:bg-white/5 hover:text-zinc-200 transition"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-5 space-y-6">
              {/* Active Islands Overview */}
              <section>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                  Active Islands
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeCourses.map((course) => {
                    const stats = getCourseStats(course, progress);
                    return (
                      <Link
                        key={course.id}
                        href={`/course/${course.id}`}
                        onClick={onClose}
                        className="group rounded-2xl border border-obsidian-border bg-obsidian-bg/70 p-4 hover:border-white/20 transition"
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: course.accent.primary }}
                          />
                          <span className="font-mono text-xs text-zinc-400">
                            {stats.percentComplete}%
                          </span>
                        </div>
                        <div className="text-sm font-semibold text-zinc-100 group-hover:text-white line-clamp-1">
                          {course.shortTitle}
                        </div>
                        <div className="mt-2 h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${stats.percentComplete}%`,
                              backgroundColor: course.accent.primary,
                            }}
                          />
                        </div>
                        <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                          <span>
                            {stats.completedLessons}/{stats.totalLessons} lessons
                          </span>
                          <span>{formatDurationCompact(stats.secondsLearned)}</span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>

              {/* Bookmarked Lessons */}
              <section>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                    <Bookmark className="h-3.5 w-3.5 text-amber-400" />
                    Saved Bookmarks ({bookmarkedLessons.length})
                  </h3>
                </div>
                {bookmarkedLessons.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-obsidian-border p-5 text-center text-xs text-zinc-500">
                    Bookmark lessons while reading to pin them here for quick review.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {bookmarkedLessons.map(({ course, module, lesson }) => {
                      const isDone = Boolean(progress.lessons[lesson.id]?.completed);
                      return (
                        <Link
                          key={lesson.id}
                          href={`/course/${course.id}/lesson/${lesson.id}`}
                          onClick={onClose}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-obsidian-border bg-obsidian-bg/60 px-4 py-3 hover:border-white/20 transition"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              {isDone && (
                                <CheckCircle2
                                  className="h-3.5 w-3.5 shrink-0"
                                  style={{ color: course.accent.primary }}
                                />
                              )}
                              <span className="truncate text-sm font-medium text-zinc-100">
                                {lesson.title}
                              </span>
                            </div>
                            <p className="truncate text-xs text-zinc-400 mt-0.5">
                              {course.shortTitle} • {module.era}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-zinc-500 shrink-0" />
                        </Link>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Total Time Learned */}
              <section className="rounded-2xl border border-obsidian-border bg-obsidian-elevated/40 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-amber-400" />
                  <div>
                    <div className="text-xs font-medium text-zinc-200">
                      Cumulative Learning Time
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      Tracked across all islands on this device
                    </div>
                  </div>
                </div>
                <div className="font-mono text-base font-semibold text-zinc-100">
                  {formatDurationCompact(progress.totalSecondsLearned)}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

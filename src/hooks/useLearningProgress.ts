"use client";

import { useCallback, useEffect, useState } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { LearningProgressState } from "@/types/curriculum";

const INITIAL_PROGRESS: LearningProgressState = {
  version: 1,
  activeLesson: null,
  lessons: {},
  bookmarks: [],
  totalSecondsLearned: 0,
};

const PROGRESS_EVENT_NAME = "atlas-progress-updated";

function sanitizeProgress(raw: unknown): LearningProgressState | null {
  if (!raw || typeof raw !== "object") return null;
  const candidate = raw as Partial<LearningProgressState>;
  if (typeof candidate.lessons !== "object" || candidate.lessons === null) {
    return null;
  }

  return {
    version: typeof candidate.version === "number" ? candidate.version : 1,
    activeLesson:
      candidate.activeLesson &&
      typeof candidate.activeLesson.courseId === "string" &&
      typeof candidate.activeLesson.lessonId === "string"
        ? candidate.activeLesson
        : null,
    lessons: candidate.lessons,
    bookmarks: Array.isArray(candidate.bookmarks)
      ? candidate.bookmarks.filter((b): b is string => typeof b === "string")
      : [],
    totalSecondsLearned:
      typeof candidate.totalSecondsLearned === "number" &&
      Number.isFinite(candidate.totalSecondsLearned)
        ? candidate.totalSecondsLearned
        : 0,
  };
}

function readFromStorage(): LearningProgressState {
  if (typeof window === "undefined") return INITIAL_PROGRESS;
  try {
    const raw = window.localStorage.getItem(BRAND_CONFIG.storageKey);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = sanitizeProgress(JSON.parse(raw));
    return parsed ?? INITIAL_PROGRESS;
  } catch {
    return INITIAL_PROGRESS;
  }
}

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgressState>(INITIAL_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProgress(readFromStorage());
    setHydrated(true);

    const handleSync = () => {
      setProgress(readFromStorage());
    };
    window.addEventListener("storage", handleSync);
    window.addEventListener(PROGRESS_EVENT_NAME, handleSync);
    return () => {
      window.removeEventListener("storage", handleSync);
      window.removeEventListener(PROGRESS_EVENT_NAME, handleSync);
    };
  }, []);

  const persist = useCallback(
    (updater: (prev: LearningProgressState) => LearningProgressState) => {
      setProgress((prev) => {
        const next = updater(prev);
        if (typeof window !== "undefined") {
          try {
            window.localStorage.setItem(
              BRAND_CONFIG.storageKey,
              JSON.stringify(next)
            );
            window.dispatchEvent(new Event(PROGRESS_EVENT_NAME));
          } catch {
            // Ignore quota errors cleanly
          }
        }
        return next;
      });
    },
    []
  );

  const setActiveReadingPosition = useCallback(
    (courseId: string, moduleId: string, lessonId: string, scrollPercent?: number) => {
      const now = new Date().toISOString();
      persist((prev) => {
        const existing = prev.lessons[lessonId];
        return {
          ...prev,
          activeLesson: {
            courseId,
            moduleId,
            lessonId,
            updatedAt: now,
          },
          lessons: {
            ...prev.lessons,
            [lessonId]: {
              completed: existing?.completed ?? false,
              completedAt: existing?.completedAt,
              scrollPercent:
                typeof scrollPercent === "number"
                  ? Math.max(0, Math.min(100, Math.round(scrollPercent)))
                  : existing?.scrollPercent ?? 0,
              timeSpentSeconds: existing?.timeSpentSeconds ?? 0,
              lastVisitedAt: now,
            },
          },
        };
      });
    },
    [persist]
  );

  const addTimeLearned = useCallback(
    (lessonId: string, deltaSeconds: number) => {
      if (deltaSeconds <= 0) return;
      const now = new Date().toISOString();
      persist((prev) => {
        const existing = prev.lessons[lessonId];
        return {
          ...prev,
          totalSecondsLearned: prev.totalSecondsLearned + deltaSeconds,
          lessons: {
            ...prev.lessons,
            [lessonId]: {
              completed: existing?.completed ?? false,
              completedAt: existing?.completedAt,
              scrollPercent: existing?.scrollPercent ?? 0,
              timeSpentSeconds: (existing?.timeSpentSeconds ?? 0) + deltaSeconds,
              lastVisitedAt: now,
            },
          },
        };
      });
    },
    [persist]
  );

  const toggleLessonComplete = useCallback(
    (lessonId: string, forceValue?: boolean) => {
      const now = new Date().toISOString();
      persist((prev) => {
        const existing = prev.lessons[lessonId];
        const nextCompleted =
          typeof forceValue === "boolean"
            ? forceValue
            : !(existing?.completed ?? false);
        return {
          ...prev,
          lessons: {
            ...prev.lessons,
            [lessonId]: {
              completed: nextCompleted,
              completedAt: nextCompleted ? now : undefined,
              scrollPercent: nextCompleted ? 100 : existing?.scrollPercent ?? 0,
              timeSpentSeconds: existing?.timeSpentSeconds ?? 0,
              lastVisitedAt: now,
            },
          },
        };
      });
    },
    [persist]
  );

  const toggleBookmark = useCallback(
    (lessonId: string) => {
      persist((prev) => {
        const exists = prev.bookmarks.includes(lessonId);
        return {
          ...prev,
          bookmarks: exists
            ? prev.bookmarks.filter((id) => id !== lessonId)
            : [...prev.bookmarks, lessonId],
        };
      });
    },
    [persist]
  );

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(progress, null, 2);
  }, [progress]);

  const importProgressJson = useCallback(
    (rawJson: string): { ok: boolean; error?: string } => {
      try {
        const parsed = sanitizeProgress(JSON.parse(rawJson));
        if (!parsed) {
          return {
            ok: false,
            error: "Invalid Atlas progress file format.",
          };
        }
        persist(() => parsed);
        return { ok: true };
      } catch {
        return { ok: false, error: "Could not parse JSON file." };
      }
    },
    [persist]
  );

  const resetProgress = useCallback(() => {
    persist(() => INITIAL_PROGRESS);
  }, [persist]);

  const completedCount = Object.values(progress.lessons).filter(
    (l) => l.completed
  ).length;

  return {
    progress,
    hydrated,
    completedCount,
    setActiveReadingPosition,
    addTimeLearned,
    toggleLessonComplete,
    toggleBookmark,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  };
}

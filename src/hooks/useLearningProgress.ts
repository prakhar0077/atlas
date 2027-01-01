"use client";

import { useCallback, useEffect, useState } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { LearningProgressState } from "@/types/curriculum";
import { BookProgressState } from "@/types/books";

const INITIAL_BOOK_PROGRESS: BookProgressState = {
  modules: {},
  bookmarkedSlides: [],
  notes: {},
  activeBook: null,
};

const INITIAL_PROGRESS: LearningProgressState = {
  version: 1,
  activeLesson: null,
  lessons: {},
  bookmarks: [],
  totalSecondsLearned: 0,
  bookProgress: INITIAL_BOOK_PROGRESS,
};

const PROGRESS_EVENT_NAME = "atlas-progress-updated";

function sanitizeProgress(raw: unknown): LearningProgressState | null {
  if (!raw || typeof raw !== "object") return null;
  const candidate = raw as Partial<LearningProgressState>;
  if (typeof candidate.lessons !== "object" || candidate.lessons === null) {
    return null;
  }

  const rawBook = candidate.bookProgress as Partial<BookProgressState> | undefined;
  const bookProgress: BookProgressState = {
    modules:
      rawBook?.modules && typeof rawBook.modules === "object"
        ? rawBook.modules
        : {},
    bookmarkedSlides: Array.isArray(rawBook?.bookmarkedSlides)
      ? rawBook.bookmarkedSlides.filter((b): b is string => typeof b === "string")
      : [],
    notes:
      rawBook?.notes && typeof rawBook.notes === "object"
        ? rawBook.notes
        : {},
    activeBook:
      rawBook?.activeBook &&
      typeof rawBook.activeBook.bookId === "string" &&
      typeof rawBook.activeBook.moduleId === "string"
        ? rawBook.activeBook
        : null,
  };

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
    bookProgress,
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
        if (next === prev) {
          return prev;
        }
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
      persist((prev) => {
        const existing = prev.lessons[lessonId];
        const nextScrollPercent =
          typeof scrollPercent === "number"
            ? Math.max(0, Math.min(100, Math.round(scrollPercent)))
            : existing?.scrollPercent ?? 0;

        const sameActive =
          prev.activeLesson?.courseId === courseId &&
          prev.activeLesson?.moduleId === moduleId &&
          prev.activeLesson?.lessonId === lessonId;

        if (sameActive && existing && existing.scrollPercent === nextScrollPercent) {
          return prev;
        }

        const now = new Date().toISOString();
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
              scrollPercent: nextScrollPercent,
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

  const setBookActiveSlide = useCallback(
    (bookId: string, moduleId: string, slideIndex: number) => {
      const now = new Date().toISOString();
      persist((prev) => {
        const bp = prev.bookProgress ?? INITIAL_BOOK_PROGRESS;
        const existing = bp.modules[moduleId];
        const visitedSet = new Set(existing?.visitedSlideIndices ?? []);
        visitedSet.add(slideIndex);
        return {
          ...prev,
          bookProgress: {
            ...bp,
            activeBook: { bookId, moduleId, updatedAt: now },
            modules: {
              ...bp.modules,
              [moduleId]: {
                completed: existing?.completed ?? false,
                completedAt: existing?.completedAt,
                activeSlideIndex: slideIndex,
                visitedSlideIndices: Array.from(visitedSet).sort((a, b) => a - b),
                lastVisitedAt: now,
              },
            },
          },
        };
      });
    },
    [persist]
  );

  const completeBookModule = useCallback(
    (bookId: string, moduleId: string, forceValue?: boolean) => {
      const now = new Date().toISOString();
      persist((prev) => {
        const bp = prev.bookProgress ?? INITIAL_BOOK_PROGRESS;
        const existing = bp.modules[moduleId];
        const nextCompleted =
          typeof forceValue === "boolean"
            ? forceValue
            : !(existing?.completed ?? false);
        return {
          ...prev,
          bookProgress: {
            ...bp,
            activeBook: { bookId, moduleId, updatedAt: now },
            modules: {
              ...bp.modules,
              [moduleId]: {
                completed: nextCompleted,
                completedAt: nextCompleted ? now : undefined,
                activeSlideIndex: existing?.activeSlideIndex ?? 0,
                visitedSlideIndices: existing?.visitedSlideIndices ?? [],
                lastVisitedAt: now,
              },
            },
          },
        };
      });
    },
    [persist]
  );

  const toggleBookSlideBookmark = useCallback(
    (slideKey: string) => {
      persist((prev) => {
        const bp = prev.bookProgress ?? INITIAL_BOOK_PROGRESS;
        const exists = bp.bookmarkedSlides.includes(slideKey);
        return {
          ...prev,
          bookProgress: {
            ...bp,
            bookmarkedSlides: exists
              ? bp.bookmarkedSlides.filter((id) => id !== slideKey)
              : [...bp.bookmarkedSlides, slideKey],
          },
        };
      });
    },
    [persist]
  );

  const saveBookSlideNote = useCallback(
    (slideKey: string, note: string) => {
      persist((prev) => {
        const bp = prev.bookProgress ?? INITIAL_BOOK_PROGRESS;
        const nextNotes = { ...bp.notes };
        if (note.trim().length === 0) {
          delete nextNotes[slideKey];
        } else {
          nextNotes[slideKey] = note;
        }
        return {
          ...prev,
          bookProgress: {
            ...bp,
            notes: nextNotes,
          },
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
    setBookActiveSlide,
    completeBookModule,
    toggleBookSlideBookmark,
    saveBookSlideNote,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  };
}

import { COURSES } from "@/data/courses";
import { Course, LearningProgressState, Lesson, Module } from "@/types/curriculum";

export function getAllCourses(): Course[] {
  return COURSES;
}

export function getActiveCourses(): Course[] {
  return COURSES.filter((c) => c.status === "active");
}

export function getCourseById(courseId: string): Course | undefined {
  return COURSES.find((c) => c.id === courseId);
}

export function getModuleById(
  courseId: string,
  moduleId: string
): Module | undefined {
  const course = getCourseById(courseId);
  return course?.modules.find((m) => m.id === moduleId);
}

export function getLessonById(
  courseId: string,
  lessonId: string
): { course: Course; module: Module; lesson: Lesson } | undefined {
  const course = getCourseById(courseId);
  if (!course) return undefined;
  for (const mod of course.modules) {
    const lesson = mod.lessons.find((l) => l.id === lessonId);
    if (lesson) {
      return { course, module: mod, lesson };
    }
  }
  return undefined;
}

export function getCourseLessons(course: Course): Lesson[] {
  return course.modules.flatMap((m) => m.lessons);
}

export function getCourseStats(
  course: Course,
  progress: LearningProgressState
): {
  totalLessons: number;
  completedLessons: number;
  percentComplete: number;
  secondsLearned: number;
} {
  const allLessons = getCourseLessons(course);
  const totalLessons = allLessons.length;
  let completedLessons = 0;
  let secondsLearned = 0;

  for (const lesson of allLessons) {
    const rec = progress.lessons[lesson.id];
    if (rec?.completed) {
      completedLessons += 1;
    }
    if (rec?.timeSpentSeconds) {
      secondsLearned += rec.timeSpentSeconds;
    }
  }

  const percentComplete =
    totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return {
    totalLessons,
    completedLessons,
    percentComplete,
    secondsLearned,
  };
}

export function getModuleStats(
  mod: Module,
  progress: LearningProgressState
): {
  totalLessons: number;
  completedLessons: number;
  percentComplete: number;
  isComplete: boolean;
} {
  const totalLessons = mod.lessons.length;
  const completedLessons = mod.lessons.filter(
    (l) => progress.lessons[l.id]?.completed
  ).length;
  const percentComplete =
    totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return {
    totalLessons,
    completedLessons,
    percentComplete,
    isComplete: totalLessons > 0 && completedLessons === totalLessons,
  };
}

/**
 * Resolves the smart "Continue Learning" target:
 * - If courseId is passed, finds the active lesson in that course (if unfinished) or first unfinished lesson in that course, else first lesson.
 * - Otherwise, checks global activeLesson if unfinished, else first unfinished lesson across active courses.
 */
export function resolveContinueTarget(
  progress: LearningProgressState,
  courseId?: string
): { courseId: string; moduleId: string; lessonId: string; label: string } | null {
  const activeCourses = courseId
    ? COURSES.filter((c) => c.id === courseId && c.status === "active")
    : getActiveCourses();

  if (activeCourses.length === 0) return null;

  if (progress.activeLesson) {
    const activeMatch = getLessonById(
      progress.activeLesson.courseId,
      progress.activeLesson.lessonId
    );
    const matchesScope = !courseId || progress.activeLesson.courseId === courseId;
    if (
      activeMatch &&
      matchesScope &&
      !progress.lessons[activeMatch.lesson.id]?.completed
    ) {
      return {
        courseId: activeMatch.course.id,
        moduleId: activeMatch.module.id,
        lessonId: activeMatch.lesson.id,
        label: activeMatch.lesson.title,
      };
    }
  }

  for (const course of activeCourses) {
    for (const mod of course.modules) {
      for (const lesson of mod.lessons) {
        if (!progress.lessons[lesson.id]?.completed) {
          return {
            courseId: course.id,
            moduleId: mod.id,
            lessonId: lesson.id,
            label: lesson.title,
          };
        }
      }
    }
  }

  // All complete — return the very first lesson so the user can revisit
  const firstCourse = activeCourses[0];
  const firstMod = firstCourse.modules[0];
  const firstLesson = firstMod?.lessons[0];
  if (!firstMod || !firstLesson) return null;
  return {
    courseId: firstCourse.id,
    moduleId: firstMod.id,
    lessonId: firstLesson.id,
    label: firstLesson.title,
  };
}

export function getAdjacentLessons(
  courseId: string,
  lessonId: string
): { prev: Lesson | null; next: Lesson | null } {
  const course = getCourseById(courseId);
  if (!course) return { prev: null, next: null };
  const flat = getCourseLessons(course);
  const idx = flat.findIndex((l) => l.id === lessonId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? flat[idx - 1] : null,
    next: idx < flat.length - 1 ? flat[idx + 1] : null,
  };
}

export function formatDurationCompact(totalSeconds: number): string {
  if (totalSeconds < 60) {
    return `${Math.max(0, Math.round(totalSeconds))}s`;
  }
  const totalMinutes = Math.floor(totalSeconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) {
    return `${minutes}m`;
  }
  if (minutes === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${minutes}m`;
}

export interface SearchHit {
  type: "course" | "module" | "lesson";
  courseId: string;
  courseTitle: string;
  accentColor: string;
  moduleId?: string;
  lessonId?: string;
  title: string;
  subtitle: string;
  status: "active" | "coming_soon";
  href: string;
}

export function searchCurriculum(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  const hits: SearchHit[] = [];

  for (const course of COURSES) {
    const courseMatch =
      !q ||
      course.title.toLowerCase().includes(q) ||
      course.shortTitle.toLowerCase().includes(q) ||
      course.tagline.toLowerCase().includes(q);

    if (courseMatch) {
      hits.push({
        type: "course",
        courseId: course.id,
        courseTitle: course.shortTitle,
        accentColor: course.accent.primary,
        title: course.title,
        subtitle:
          course.status === "coming_soon" ? "Coming Soon" : course.tagline,
        status: course.status,
        href: `/course/${course.id}`,
      });
    }

    for (const mod of course.modules) {
      const modMatch =
        !q ||
        mod.title.toLowerCase().includes(q) ||
        mod.era.toLowerCase().includes(q) ||
        mod.description.toLowerCase().includes(q);

      if (modMatch && q) {
        hits.push({
          type: "module",
          courseId: course.id,
          courseTitle: course.shortTitle,
          accentColor: course.accent.primary,
          moduleId: mod.id,
          title: mod.title,
          subtitle: `${mod.era} • ${mod.lessons.length} lessons`,
          status: course.status,
          href: `/course/${course.id}?module=${mod.id}`,
        });
      }

      for (const lesson of mod.lessons) {
        const lessonMatch =
          !q ||
          lesson.title.toLowerCase().includes(q) ||
          lesson.subtitle.toLowerCase().includes(q) ||
          lesson.formats.some((f) => f.toLowerCase().includes(q));

        if (lessonMatch && q) {
          hits.push({
            type: "lesson",
            courseId: course.id,
            courseTitle: course.shortTitle,
            accentColor: course.accent.primary,
            moduleId: mod.id,
            lessonId: lesson.id,
            title: lesson.title,
            subtitle: `${mod.era} • ${lesson.estimatedMinutes} min`,
            status: course.status,
            href: `/course/${course.id}/lesson/${lesson.id}`,
          });
        }
      }
    }
  }

  return hits.slice(0, 24);
}

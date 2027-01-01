import { notFound } from "next/navigation";
import { dialogue } from "@/data/lessons/ashtavakra-gita";
import {
  getAdjacentLessons,
  getAllCourses,
  getCourseLessons,
  getLessonById,
} from "@/lib/curriculum";
import { LessonReaderClient } from "@/components/lesson/LessonReaderClient";

export function generateStaticParams() {
  const params: Array<{ courseId: string; lessonId: string }> = [];
  for (const course of [...getAllCourses(), dialogue]) {
    for (const lesson of getCourseLessons(course)) {
      params.push({ courseId: course.id, lessonId: lesson.id });
    }
  }
  return params;
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ courseId: string; lessonId: string }>;
}) {
  const { courseId, lessonId } = await params;
  if (courseId === dialogue.id) {
    const allLessons = getCourseLessons(dialogue);
    const index = allLessons.findIndex((lesson) => lesson.id === lessonId);
    if (index < 0) notFound();
    const activeLesson = allLessons[index];
    const ownerModule =
      dialogue.modules.find((m) => m.id === activeLesson.moduleId) ??
      dialogue.modules[0];
    return (
      <LessonReaderClient
        course={dialogue}
        module={ownerModule}
        lesson={activeLesson}
        prevLesson={allLessons[index - 1] ?? null}
        nextLesson={allLessons[index + 1] ?? null}
      />
    );
  }
  const match = getLessonById(courseId, lessonId);

  if (!match) {
    notFound();
  }

  const { prev, next } = getAdjacentLessons(courseId, lessonId);

  return (
    <LessonReaderClient
      course={match.course}
      module={match.module}
      lesson={match.lesson}
      prevLesson={prev}
      nextLesson={next}
    />
  );
}

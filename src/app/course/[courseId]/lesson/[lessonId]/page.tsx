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
    const unit = dialogue.modules[0];
    const index = unit.lessons.findIndex((lesson) => lesson.id === lessonId);
    if (index < 0) notFound();
    return (
      <LessonReaderClient
        course={dialogue}
        module={unit}
        lesson={unit.lessons[index]}
        prevLesson={unit.lessons[index - 1] ?? null}
        nextLesson={unit.lessons[index + 1] ?? null}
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

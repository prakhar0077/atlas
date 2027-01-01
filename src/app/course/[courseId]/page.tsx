import { Suspense } from "react";
import { dialogue } from "@/data/lessons/ashtavakra-gita";
import { notFound } from "next/navigation";
import { getAllCourses, getCourseById } from "@/lib/curriculum";
import { CoursePathwayClient } from "@/components/course/CoursePathwayClient";

export function generateStaticParams() {
  return [...getAllCourses(), dialogue].map((c) => ({ courseId: c.id }));
}

export default async function CoursePathwayPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = courseId === dialogue.id ? dialogue : getCourseById(courseId);

  if (!course) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-dvh bg-obsidian-bg flex items-center justify-center text-sm text-zinc-400">
          Loading course pathway...
        </div>
      }
    >
      <CoursePathwayClient course={course} />
    </Suspense>
  );
}

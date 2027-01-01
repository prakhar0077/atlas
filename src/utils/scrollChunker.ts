import {
  ArticleArtDirection,
  Course,
  Lesson,
  LessonFormat,
  Module,
  NarrativeSegment,
  StoryBlock,
} from "@/types/curriculum";

export type ScrollSlide =
  | {
      id: string;
      sourceBlockId: "cover";
      kind: "cover";
      title: string;
      subtitle: string;
      era: string;
      courseTitle: string;
      estimatedMinutes: number;
      formats: LessonFormat[];
      artDirection: ArticleArtDirection;
    }
  | {
      id: string;
      sourceBlockId: string;
      kind: "block";
      block: StoryBlock;
      chunkIndex?: number;
      totalChunks?: number;
    }
  | {
      id: string;
      sourceBlockId: "outro";
      kind: "outro";
      furtherReading?: Extract<StoryBlock, { type: "furtherReading" }>;
    };

const MAX_WORDS_PER_SLIDE = 52;

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

/**
 * Splits a narrativeText block into sentence-aware chunks (~45-60 words max)
 * while keeping EntityChip and emphasized segments intact.
 */
function chunkNarrativeBlock(
  block: Extract<StoryBlock, { type: "narrativeText" }>
): Array<Extract<StoryBlock, { type: "narrativeText" }>> {
  const totalWords = block.segments.reduce(
    (sum, s) => sum + countWords(s.text),
    0
  );
  if (totalWords <= MAX_WORDS_PER_SLIDE) {
    return [block];
  }

  // Expand plain text segments into sentence-sized pieces with trailing space preserved
  const atomicTokens: NarrativeSegment[] = [];
  for (const seg of block.segments) {
    if (seg.entityId || seg.emphasis) {
      atomicTokens.push(seg);
      continue;
    }
    const parts = seg.text.split(/(?<=[.!?])\s+/);
    parts.forEach((part, idx) => {
      if (!part) return;
      const suffix = idx < parts.length - 1 ? " " : "";
      atomicTokens.push({ text: part + suffix });
    });
  }

  const chunks: NarrativeSegment[][] = [];
  let current: NarrativeSegment[] = [];
  let currentWords = 0;

  for (const token of atomicTokens) {
    const tokenWords = countWords(token.text);
    const endsSentence = /[.!?]["']?\s*$/.test(token.text);

    current.push(token);
    currentWords += tokenWords;

    if (
      currentWords >= 42 &&
      (endsSentence || currentWords >= MAX_WORDS_PER_SLIDE)
    ) {
      chunks.push(current);
      current = [];
      currentWords = 0;
    }
  }

  if (current.length > 0) {
    // Avoid tiny trailing orphan chunk (< 10 words) if we can merge safely
    if (currentWords < 10 && chunks.length > 0) {
      chunks[chunks.length - 1].push(...current);
    } else {
      chunks.push(current);
    }
  }

  return chunks.map((segments, idx) => ({
    id: idx === 0 ? block.id : `${block.id}-chunk-${idx}`,
    type: "narrativeText",
    dropCap: idx === 0 ? block.dropCap : false,
    marginEntityId: idx === 0 ? block.marginEntityId : undefined,
    segments,
  }));
}

export function buildScrollSlides({
  course,
  module: mod,
  lesson,
}: {
  course: Course;
  module: Module;
  lesson: Lesson;
}): ScrollSlide[] {
  const slides: ScrollSlide[] = [
    {
      id: "slide-cover",
      sourceBlockId: "cover",
      kind: "cover",
      title: lesson.title,
      subtitle: lesson.subtitle,
      era: lesson.era ?? mod.era,
      courseTitle: course.shortTitle,
      estimatedMinutes: lesson.estimatedMinutes,
      formats: lesson.formats,
      artDirection: lesson.artDirection ?? "datalab",
    },
  ];

  let furtherReadingBlock:
    | Extract<StoryBlock, { type: "furtherReading" }>
    | undefined;

  if (lesson.blocks.length > 0) {
    for (const block of lesson.blocks) {
      if (block.type === "furtherReading") {
        furtherReadingBlock = block;
        continue;
      }

      if (block.type === "narrativeText") {
        const chunks = chunkNarrativeBlock(block);
        chunks.forEach((chunk, idx) => {
          slides.push({
            id: `slide-${chunk.id}`,
            sourceBlockId: block.id,
            kind: "block",
            block: chunk,
            chunkIndex: chunks.length > 1 ? idx : undefined,
            totalChunks: chunks.length > 1 ? chunks.length : undefined,
          });
        });
        continue;
      }

      slides.push({
        id: `slide-${block.id}`,
        sourceBlockId: block.id,
        kind: "block",
        block: block.type === "chapterAnchor" && block.scrollTitle
          ? { ...block, title: block.scrollTitle }
          : block,
      });
    }
  } else if (lesson.blueprint) {
    // Support Blueprint lessons seamlessly in Scroll Mode too
    slides.push({
      id: "slide-bp-topics",
      sourceBlockId: "bp-topics",
      kind: "block",
      block: {
        id: "bp-topics",
        type: "checkpointQuiz",
        title: "Planned Story Topics",
        questions: [],
      },
    });
    if (lesson.blueprint.readingRecommendations.length > 0) {
      furtherReadingBlock = {
        id: "bp-reading",
        type: "furtherReading",
        title: "Curated Reading Blueprint",
        items: lesson.blueprint.readingRecommendations.map((r) => ({
          title: r.title,
          authorOrOutlet: r.source,
          kind: "Book",
          note: r.note,
        })),
      };
    }
  }

  slides.push({
    id: "slide-outro",
    sourceBlockId: "outro",
    kind: "outro",
    furtherReading: furtherReadingBlock,
  });

  return slides;
}

export type BookCategory =
  | "Philosophy & Literature"
  | "Psychology & Self-Work"
  | "Eastern Wisdom & Vedanta"
  | "Design & Thinking";

export interface ImprintSlide {
  id: string;
  slideType:
    | "visual-concept"
    | "animated-diagram"
    | "original-example"
    | "quote-commentary"
    | "reflection-check";
  eyebrow?: string;
  headline: string;
  body: string;
  deepDiveExample?: {
    label: string;
    content: string;
  };
  visual?: {
    kind:
      | "generated-art"
      | "animated-svg-diagram"
      | "split-metaphor"
      | "sanskrit-verse";
    imageUrl?: string;
    diagramVariant?:
      | "witness-vs-mind"
      | "anxiety-loop"
      | "persona-masks"
      | "rope-and-snake"
      | "temple-space";
    labels?: Array<{ text: string; side: "left" | "right"; color?: string }>;
    sanskritText?: string;
    transliteration?: string;
  };
  sourceFooter: string;
}

export interface BookModule {
  id: string;
  bookId: string;
  order: number;
  unitLabel: string;
  title: string;
  subtitle: string;
  thumbnailImage?: string;
  estimatedMinutes: number;
  /** Full reader lesson in the course with the same ID as this book. */
  lessonId?: string;
  slides: ImprintSlide[];
}

export interface Book {
  id: string;
  title: string;
  author: string;
  editionOrTranslator?: string;
  category: BookCategory;
  tagline: string;
  coverImage: string;
  shelfTintColor: string;
  accentColor: string;
  estimatedMinutes: number;
  modules: BookModule[];
}

export interface BookModuleProgress {
  completed: boolean;
  completedAt?: string;
  activeSlideIndex: number;
  visitedSlideIndices: number[];
  lastVisitedAt: string;
}

export interface BookProgressState {
  modules: Record<string, BookModuleProgress>;
  bookmarkedSlides: string[];
  notes: Record<string, string>;
  activeBook?: {
    bookId: string;
    moduleId: string;
    updatedAt: string;
  } | null;
}

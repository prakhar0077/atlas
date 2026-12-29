import { Book, BookCategory } from "@/types/books";
import { ASHTAVAKRA_GITA_BOOK } from "@/data/books/ashtavakra-gita";

export const BOOK_CATEGORY_ORDER: BookCategory[] = [
  "Philosophy & Literature",
  "Psychology & Self-Work",
  "Eastern Wisdom & Vedanta",
  "Design & Thinking",
];

export const CATEGORY_SHELF_STYLES: Record<
  BookCategory,
  {
    glassBg: string;
    glassBorder: string;
    accentHex: string;
    darkGlassBg: string;
    description: string;
  }
> = {
  "Philosophy & Literature": {
    glassBg: "rgba(234, 150, 54, 0.44)",
    glassBorder: "rgba(255, 224, 178, 0.65)",
    accentHex: "#D97706",
    darkGlassBg: "rgba(217, 119, 6, 0.32)",
    description: "Fragmentary essays, existential fiction, and quiet introspection.",
  },
  "Psychology & Self-Work": {
    glassBg: "rgba(56, 152, 236, 0.44)",
    glassBorder: "rgba(186, 230, 253, 0.65)",
    accentHex: "#2563EB",
    darkGlassBg: "rgba(37, 99, 235, 0.34)",
    description: "Practical therapy tools for steadying an anxious modern mind.",
  },
  "Eastern Wisdom & Vedanta": {
    glassBg: "rgba(24, 128, 118, 0.46)",
    glassBorder: "rgba(153, 246, 228, 0.58)",
    accentHex: "#0F766E",
    darkGlassBg: "rgba(15, 118, 110, 0.36)",
    description: "Direct Advaita inquiry into awareness, freedom, and stillness.",
  },
  "Design & Thinking": {
    glassBg: "rgba(124, 58, 237, 0.38)",
    glassBorder: "rgba(221, 214, 254, 0.58)",
    accentHex: "#7C3AED",
    darkGlassBg: "rgba(124, 58, 237, 0.32)",
    description: "Mental models for building clearer tools and sharper reasoning.",
  },
};

export const BOOKS: Book[] = [
  // =========================================================================
  // 1. The Book of Disquiet — Fernando Pessoa
  // =========================================================================
  {
    id: "book-of-disquiet",
    title: "The Book of Disquiet",
    author: "Fernando Pessoa",
    editionOrTranslator: "Written as Bernardo Soares",
    category: "Philosophy & Literature",
    tagline:
      "Lyrical notebook fragments on dreaming, tedium, rain-soaked Lisbon, and the quiet theater of being alive.",
    coverImage: "/images/books/book-of-disquiet.png",
    shelfTintColor: "rgba(234, 150, 54, 0.44)",
    accentColor: "#B45309",
    estimatedMinutes: 34,
    modules: [
      {
        id: "bod-unit-1",
        bookId: "book-of-disquiet",
        order: 1,
        unitLabel: "UNIT 1",
        title: "The Art of Dreaming vs. Living",
        subtitle: "Why Bernardo Soares retreats into imagination over ambition.",
        thumbnailImage: "/images/books/book-of-disquiet.png",
        estimatedMinutes: 7,
        slides: [],
      },
      {
        id: "bod-unit-2",
        bookId: "book-of-disquiet",
        order: 2,
        unitLabel: "UNIT 2",
        title: "Tédio: The Anatomy of Modern Tedium",
        subtitle: "Dissecting alienation, routine office hours, and quiet restlessness.",
        thumbnailImage: "/images/books/book-of-disquiet.png",
        estimatedMinutes: 7,
        slides: [],
      },
      {
        id: "bod-unit-3",
        bookId: "book-of-disquiet",
        order: 3,
        unitLabel: "UNIT 3",
        title: "The Heteronym Self",
        subtitle: "Why you are not one fixed person—but a cast of competing voices.",
        thumbnailImage: "/images/books/book-of-disquiet.png",
        estimatedMinutes: 7,
        slides: [],
      },
      {
        id: "bod-unit-4",
        bookId: "book-of-disquiet",
        order: 4,
        unitLabel: "UNIT 4",
        title: "Finding Beauty in the Mundane",
        subtitle: "Rain on glass, Lisbon streets, and accounting ledgers as poetry.",
        thumbnailImage: "/images/books/book-of-disquiet.png",
        estimatedMinutes: 6,
        slides: [],
      },
      {
        id: "bod-unit-5",
        bookId: "book-of-disquiet",
        order: 5,
        unitLabel: "UNIT 5",
        title: "Consciousness as Theater",
        subtitle: "Watching your own thoughts perform from a quiet balcony seat.",
        thumbnailImage: "/images/books/book-of-disquiet.png",
        estimatedMinutes: 7,
        slides: [],
      },
    ],
  },

  // =========================================================================
  // 2. How to Be Your Own Therapist — Owen O'Kane
  // =========================================================================
  {
    id: "how-to-be-your-own-therapist",
    title: "How to Be Your Own Therapist",
    author: "Owen O'Kane",
    editionOrTranslator: "10-Minute Daily Reset Method",
    category: "Psychology & Self-Work",
    tagline:
      "Fast, grounded psychotherapeutic resets to break anxious loops, catch the inner critic, and stay steady.",
    coverImage: "/images/books/own-therapist.png",
    shelfTintColor: "rgba(56, 152, 236, 0.44)",
    accentColor: "#2563EB",
    estimatedMinutes: 36,
    modules: [
      {
        id: "ot-unit-1",
        bookId: "how-to-be-your-own-therapist",
        order: 1,
        unitLabel: "UNIT 1",
        title: "Foundation Work",
        subtitle: "What's your story and which hidden patterns run your autopilot?",
        thumbnailImage: "/images/books/own-therapist.png",
        estimatedMinutes: 6,
        slides: [],
      },
      {
        id: "ot-unit-2",
        bookId: "how-to-be-your-own-therapist",
        order: 2,
        unitLabel: "UNIT 2",
        title: "Putting the Pieces Together",
        subtitle: "Tracing emotional triggers and spotting the inner critic early.",
        thumbnailImage: "/images/books/own-therapist.png",
        estimatedMinutes: 6,
        slides: [],
      },
      {
        id: "ot-unit-3",
        bookId: "how-to-be-your-own-therapist",
        order: 3,
        unitLabel: "UNIT 3",
        title: "The Morning Reset (3 Minutes)",
        subtitle: "Grounding your nervous system before the noise starts.",
        thumbnailImage: "/images/books/own-therapist.png",
        estimatedMinutes: 6,
        slides: [],
      },
      {
        id: "ot-unit-4",
        bookId: "how-to-be-your-own-therapist",
        order: 4,
        unitLabel: "UNIT 4",
        title: "Staying Steady Midday",
        subtitle: "Catching catastrophic thought loops in real time.",
        thumbnailImage: "/images/books/own-therapist.png",
        estimatedMinutes: 6,
        slides: [],
      },
      {
        id: "ot-unit-5",
        bookId: "how-to-be-your-own-therapist",
        order: 5,
        unitLabel: "UNIT 5",
        title: "Evening Reflect & Reset",
        subtitle: "Offloading the day's mental residue before sleep.",
        thumbnailImage: "/images/books/own-therapist.png",
        estimatedMinutes: 6,
        slides: [],
      },
      {
        id: "ot-unit-6",
        bookId: "how-to-be-your-own-therapist",
        order: 6,
        unitLabel: "UNIT 6",
        title: "When Life Throws a Curveball",
        subtitle: "Resilience protocols for grief, setbacks, and sudden crises.",
        thumbnailImage: "/images/books/own-therapist.png",
        estimatedMinutes: 6,
        slides: [],
      },
    ],
  },

  // =========================================================================
  // 3. Ashtavakra Gita — Swami Chinmayananda's Commentary (Full 6 Units / 24 Slides)
  // =========================================================================
  ASHTAVAKRA_GITA_BOOK,
];

export type CourseStatus = "active" | "coming_soon";

export type LessonFormat =
  | "Wait But Why"
  | "The Pudding"
  | "Interactive Lab"
  | "YouTube"
  | "Reading";

export type ArticleArtDirection =
  | "broadsheet" // Vintage 1930s archival newspaper
  | "dossier" // Declassified war-room / intelligence file
  | "sketchbook" // Wait But Why dot-grid notebook with marker highlights
  | "datalab" // The Pudding stark high-contrast Swiss data essay
  | "blueprint" // Architectural technical studio grid
  | "zine"; // Bold editorial pop-magazine cover & color blocks

export interface HexCoord {
  q: number;
  r: number;
}

export interface AccentTheme {
  id: string;
  primary: string;
  secondary: string;
  glow: string;
  surfaceTint: string;
  borderTint: string;
  textOnPrimary: string;
}

export interface EntityReference {
  id: string;
  name: string;
  dates: string;
  role: string;
  bio: string;
  initials: string;
  accentColor: string;
}

export interface NarrativeSegment {
  text: string;
  entityId?: string;
  emphasis?: "bold" | "italic" | "mono";
}

export type StoryBlock =
  | {
      id: string;
      type: "ashtavakraVerse";
      ref: string;
      speaker: string;
      line1: string;
      line2: string;
      iast: string;
      translation: string;
      note: string;
    }
  | { id: string; type: "ashtavakraDiagram"; variant: "witness" | "ocean" }
  | { id: string; type: "pullQuote"; text: string; attribution?: string }
  | {
      id: string;
      type: "interpretiveDebate";
      title?: string;
      leftLabel: string;
      leftBody: string;
      leftCost: string;
      rightLabel: string;
      rightBody: string;
      rightCost: string;
    }
  | { id: string; type: "unansweredThreadLedger" }
  | { id: string; type: "practiceVsIdentityAuditor" }
  | { id: string; type: "civicRemediationLedger" }
  | {
      id: string;
      type: "chapterAnchor";
      scrollTitle?: string;
      anchorLabel: string;
      title: string;
      subtitle?: string;
    }
  | {
      id: string;
      type: "narrativeText";
      dropCap?: boolean;
      marginEntityId?: string;
      segments: NarrativeSegment[];
    }
  | {
      id: string;
      type: "avatarQuote";
      quote: string;
      speaker: string;
      role?: string;
      year?: string;
      initials: string;
      accentColor?: string;
    }
  | {
      id: string;
      type: "playableSimulation";
      title: string;
      subtitle?: string;
      variant:
        | "election-wiring"
        | "satyagraha-network"
        | "assumption-shredder"
        | "spring-physics";
      totalSteps: number;
      metricLabel: string;
      unit?: string;
      description: string;
      shredderLayers?: Array<{
        layer: string;
        legacyAssumption: string;
        firstPrinciplesTruth: string;
      }>;
    }
  | {
      id: string;
      type: "scrollyVisual";
      title: string;
      subtitle?: string;
      variant:
        | "bar-baseline"
        | "seat-distribution"
        | "venn-intersection"
        | "timeline-curve";
      sliderLabel: string;
      steps: Array<{
        label: string;
        caption: string;
        metrics: Array<{
          label: string;
          value: number;
          max: number;
          baseline?: number;
          unit?: string;
        }>;
        seatBreakdown?: Array<{
          party: string;
          seats: number;
          color: string;
        }>;
        vennOverlap?: number;
        vennLeftLabel?: string;
        vennRightLabel?: string;
      }>;
    }
  | {
      id: string;
      type: "forensicDiff";
      title: string;
      subtitle?: string;
      leftLabel: string;
      rightLabel: string;
      rows: Array<{
        key: string;
        leftValue: string;
        rightValue: string;
        diverges?: boolean;
        note?: string;
      }>;
    }
  | {
      id: string;
      type: "historicalChat";
      title: string;
      context?: string;
      messages: Array<{
        id: string;
        sender: string;
        handle: string;
        initials: string;
        timestamp: string;
        text: string;
        accentColor?: string;
        align?: "left" | "right";
      }>;
    }
  | {
      id: string;
      type: "archivalCard";
      badge: string;
      title: string;
      sourceCaption: string;
      illustration:
        | "cook-vs-chef"
        | "ballot-box-1952"
        | "salt-march-diagram"
        | "first-principles-tree"
        | "constitution-seal";
      moreDetails: string;
    }
  | {
      id: string;
      type: "collapsibleTangent";
      pillLabel: string;
      title: string;
      summary?: string;
      paragraphs: string[];
    }
  | {
      id: string;
      type: "youtubeEmbed";
      videoId?: string;
      playlistId?: string;
      externalUrl?: string;
      title: string;
      channel: string;
      duration: string;
      curatorNote: string;
      startSeconds?: number;
      endSeconds?: number;
    }
  | {
      id: string;
      type: "checkpointQuiz";
      title?: string;
      questions: Array<{
        question: string;
        options: string[];
        correctIndex: number;
        explanation: string;
      }>;
    }
  | {
      id: string;
      type: "furtherReading";
      title?: string;
      items: Array<{
        title: string;
        authorOrOutlet: string;
        kind: "Book" | "Essay" | "Archive" | "Paper";
        note: string;
        url?: string;
      }>;
    }
  | {
      id: string;
      type: "bookQuoteCard";
      quote: string;
      author: string;
      bookTitle: string;
      year?: string;
      accentNote?: string;
    }
  | {
      id: string;
      type: "statFlash";
      figure: string;
      label: string;
      context: string;
    }
  | {
      id: string;
      type: "editorialArt";
      imageUrl: string;
      artStyle:
        | "risograph"
        | "woodcut"
        | "cinematic"
        | "papercraft"
        | "ink-sketch";
      caption: string;
      creditOrTag?: string;
      bleed?: boolean;
    }
  | {
      id: string;
      type: "archetypeTradeoffExplorer";
    }
  | {
      id: string;
      type: "combatFrameScrubber";
    }
  | {
      id: string;
      type: "warriorKitMatrix";
    }
  | {
      id: string;
      type: "unityMovieSetMap";
    }
  | {
      id: string;
      type: "verticalSlicePicker";
    };

export interface LessonBlueprint {
  plannedTopics: string[];
  keyQuestions: string[];
  readingRecommendations: Array<{
    title: string;
    source: string;
    note: string;
  }>;
  videoRecommendation?: {
    title: string;
    channel: string;
    note: string;
  };
}

export interface Lesson {
  id: string;
  courseId: string;
  moduleId: string;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  formats: LessonFormat[];
  era?: string;
  artDirection?: ArticleArtDirection;
  entities?: Record<string, EntityReference>;
  blueprint?: LessonBlueprint;
  blocks: StoryBlock[];
}

export interface Module {
  id: string;
  courseId: string;
  order: number;
  title: string;
  shortLabel: string;
  era: string;
  description: string;
  emblemImage?: string;
  hookLine?: string;
  hexCoord: HexCoord;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  learningGoals: string[];
  status: CourseStatus;
  accent: AccentTheme;
  /** World coordinates (center of the island in px on the virtual universe canvas) */
  islandPosition: { x: number; y: number };
  /** Axial hex tiles forming the organic island cluster */
  islandTiles: HexCoord[];
  estimatedHours: number;
  certificateTitle?: string;
  modules: Module[];
}

export interface LessonProgressRecord {
  completed: boolean;
  completedAt?: string;
  /** Scroll percentage 0-100 */
  scrollPercent: number;
  /** Seconds spent in this lesson */
  timeSpentSeconds: number;
  lastVisitedAt: string;
}

import type { BookProgressState } from "@/types/books";

export interface LearningProgressState {
  version: number;
  activeLesson: {
    courseId: string;
    moduleId: string;
    lessonId: string;
    updatedAt: string;
  } | null;
  lessons: Record<string, LessonProgressRecord>;
  bookmarks: string[];
  totalSecondsLearned: number;
  bookProgress?: BookProgressState;
}

import { Course, HexCoord } from "@/types/curriculum";
import { INDIAN_POLITICS_MODULES } from "@/data/lessons/indian-politics";
import { INDIAN_POLITICS_MODULE_1_LESSONS } from "@/data/lessons/module1-indian-politics";
import { DESIGN_THINKING_MODULES } from "@/data/lessons/design-thinking";
import { FORGING_KURUKSHETRA_MODULES } from "@/data/lessons/forging-kurukshetra";

function buildOrganicCluster(variant: "alpha" | "beta" | "compact"): HexCoord[] {
  const ring2: HexCoord[] = [];
  for (let q = -2; q <= 2; q++) {
    for (let r = -2; r <= 2; r++) {
      if (Math.abs(q + r) <= 2) {
        ring2.push({ q, r });
      }
    }
  }

  if (variant === "alpha") {
    const filtered = ring2.filter(
      (h) => !(h.q === 2 && h.r === -2) && !(h.q === -2 && h.r === 2)
    );
    return [...filtered, { q: 2, r: -1 }, { q: -1, r: 2 }, { q: 0, r: -3 }];
  }

  if (variant === "beta") {
    const filtered = ring2.filter(
      (h) => !(h.q === -2 && h.r === 0) && !(h.q === 2 && h.r === 0)
    );
    return [...filtered, { q: -2, r: 3 }, { q: 1, r: -3 }, { q: 3, r: -2 }];
  }

  return ring2.filter(
    (h) =>
      !(h.q === 2 && h.r === -2) &&
      !(h.q === -2 && h.r === 2) &&
      !(h.q === 2 && h.r === 0) &&
      !(h.q === -2 && h.r === 0) &&
      !(h.q === 0 && h.r === 2)
  );
}

export const COURSES: Course[] = [
  {
    id: "indian-politics",
    title: "Modern Indian Politics & Political History",
    shortTitle: "Indian Politics",
    tagline:
      "From colonial extraction to the world's largest living constitutional democracy.",
    description:
      "Trace the ideas, mass movements, constitutional battles, coalition realignments, and economic resets that forged modern India—from 1885 to today.",
    learningGoals: [
      "Understand how India's freedom movement evolved from elite petitions to mass satyagraha.",
      "Analyze the logistical miracle of the 1950 Constitution and the 1951–52 general election.",
      "Decode the Emergency, the 1980s fractures, 1991 reforms, and Mandal-Mandir realignments.",
      "Connect coalition mastery, India Stack DPI, and the 2024 federal landscape.",
    ],
    status: "active",
    accent: {
      id: "saffron",
      primary: "#F59E0B",
      secondary: "#FBBF24",
      glow: "rgba(245, 158, 11, 0.42)",
      surfaceTint: "rgba(245, 158, 11, 0.12)",
      borderTint: "rgba(251, 191, 36, 0.45)",
      textOnPrimary: "#111215",
    },
    islandPosition: { x: -175, y: -165 },
    islandTiles: buildOrganicCluster("alpha"),
    estimatedHours: 6.5,
    certificateTitle: "Modern Indian Polity & Constitutional History",
    modules: INDIAN_POLITICS_MODULES.map((mod) =>
      mod.id === "ip-mod-1-crucible"
        ? {
            ...mod,
            emblemImage: "/images/art/mod1-emblem.png",
            hookLine:
              "Four rival blueprints, three legendary clashes, and 73 days that redrew a continent.",
            lessons: INDIAN_POLITICS_MODULE_1_LESSONS,
          }
        : mod
    ),
  },
  {
    id: "design-thinking",
    title: "Design Thinking & First Principles Thinking",
    shortTitle: "Design & First Principles",
    tagline:
      "Strip away convention, empathize deeply, and build systems from fundamental truths.",
    description:
      "Combine human-centered Design Thinking with physics-level First Principles reasoning—and apply the hybrid playbook across aerospace, healthcare, UPI, and AI.",
    learningGoals: [
      "Spot analogy traps and functional fixedness before committing to solutions.",
      "Run the 5-stage Design Thinking engine as a rapid, non-linear feedback loop.",
      "Deconstruct costs and constraints down to bedrock physical and economic floors.",
      "Ship a personal capstone solving a real problem using the Hybrid Playbook.",
    ],
    status: "active",
    accent: {
      id: "mint",
      primary: "#34D399",
      secondary: "#10B981",
      glow: "rgba(52, 211, 153, 0.38)",
      surfaceTint: "rgba(16, 185, 129, 0.12)",
      borderTint: "rgba(52, 211, 153, 0.45)",
      textOnPrimary: "#0A1410",
    },
    islandPosition: { x: 185, y: -60 },
    islandTiles: buildOrganicCluster("beta"),
    estimatedHours: 5,
    certificateTitle: "First-Principles Product & Systems Design",
    modules: DESIGN_THINKING_MODULES,
  },
  {
    id: "forging-kurukshetra",
    title: "Forging Kurukshetra: Game Dev 101",
    shortTitle: "Forging Kurukshetra",
    tagline:
      "How to design, scope, and build a level-based Mahabharata action game from scratch using Unity 6 and AI coding agents.",
    description:
      "Slay the Scope Monster, master crunchy combat timing and hitstop, design asymmetric warriors like Arjuna and Bhishma, and ship a playable Level 1 Kurukshetra vertical slice with Unity 6 URP and AI agents.",
    learningGoals: [
      "Turn an overwhelming epic into a tight, modular 18-day level-based structure.",
      "Engineer crunchy combat feel using wind-ups, active frames, hitstop, and recovery.",
      "Design asymmetric warrior kits and multi-phase boss fights rooted in lore.",
      "Direct AI coding agents effectively inside Unity 6 URP with Git discipline.",
    ],
    status: "active",
    accent: {
      id: "kurukshetra-amber",
      primary: "#D97706",
      secondary: "#F59E0B",
      glow: "rgba(217, 119, 6, 0.42)",
      surfaceTint: "rgba(217, 119, 6, 0.12)",
      borderTint: "rgba(245, 158, 11, 0.45)",
      textOnPrimary: "#111215",
    },
    islandPosition: { x: -55, y: 165 },
    islandTiles: buildOrganicCluster("compact"),
    estimatedHours: 2.5,
    certificateTitle: "Level-Based Action Game Design & Unity 6 AI Workflow",
    modules: FORGING_KURUKSHETRA_MODULES,
  },
  {
    id: "psychology",
    title: "Cognitive Psychology & Behavioral Science",
    shortTitle: "Psychology",
    tagline:
      "Heuristics, memory encoding, emotion, and decision-making under uncertainty.",
    description:
      "Explore how perception, cognitive biases, habit loops, and evolutionary psychology shape everyday choices.",
    learningGoals: [
      "Coming Soon: Dual-process theory, memory architecture, and behavioral nudges.",
    ],
    status: "coming_soon",
    accent: {
      id: "rose",
      primary: "#FB7185",
      secondary: "#F43F5E",
      glow: "rgba(251, 113, 133, 0.25)",
      surfaceTint: "rgba(244, 63, 94, 0.08)",
      borderTint: "rgba(251, 113, 133, 0.25)",
      textOnPrimary: "#111215",
    },
    islandPosition: { x: 210, y: -265 },
    islandTiles: buildOrganicCluster("compact"),
    estimatedHours: 4,
    modules: [],
  },
  {
    id: "philosophy",
    title: "Philosophy & Moral Reasoning",
    shortTitle: "Philosophy",
    tagline:
      "Epistemology, Stoicism, Indian Darshanas, and ethics for modern dilemmas.",
    description:
      "Journey from Upanishadic inquiry and Aristotelian virtue to modern AI ethics and philosophy of mind.",
    learningGoals: [
      "Coming Soon: Logic, ethics, consciousness, and classical traditions.",
    ],
    status: "coming_soon",
    accent: {
      id: "violet",
      primary: "#A78BFA",
      secondary: "#8B5CF6",
      glow: "rgba(167, 139, 250, 0.25)",
      surfaceTint: "rgba(139, 92, 246, 0.08)",
      borderTint: "rgba(167, 139, 250, 0.25)",
      textOnPrimary: "#111215",
    },
    islandPosition: { x: -280, y: 95 },
    islandTiles: buildOrganicCluster("compact"),
    estimatedHours: 4,
    modules: [],
  },
  {
    id: "economics",
    title: "Macroeconomics & Market History",
    shortTitle: "Economics",
    tagline:
      "Monetary policy, trade networks, bubbles, and development economics.",
    description:
      "Decode central banking, inflation dynamics, game-theoretic markets, and why nations prosper.",
    learningGoals: [
      "Coming Soon: Supply-demand equilibria, monetary regimes, and global trade.",
    ],
    status: "coming_soon",
    accent: {
      id: "olive",
      primary: "#A3B83B",
      secondary: "#84CC16",
      glow: "rgba(163, 184, 59, 0.25)",
      surfaceTint: "rgba(132, 204, 22, 0.08)",
      borderTint: "rgba(163, 184, 59, 0.25)",
      textOnPrimary: "#111215",
    },
    islandPosition: { x: -210, y: 355 },
    islandTiles: buildOrganicCluster("compact"),
    estimatedHours: 3.5,
    modules: [],
  },
  {
    id: "strategy",
    title: "Grand Strategy & Game Theory",
    shortTitle: "Strategy",
    tagline:
      "Asymmetric leverage, competitive moats, Nash equilibria, and geopolitical arcs.",
    description:
      "Learn how states, founders, and institutions navigate multi-player games under incomplete information.",
    learningGoals: [
      "Coming Soon: Game theory, competitive positioning, and OODA loops.",
    ],
    status: "coming_soon",
    accent: {
      id: "steel",
      primary: "#60A5FA",
      secondary: "#38BDF8",
      glow: "rgba(96, 165, 250, 0.25)",
      surfaceTint: "rgba(56, 189, 248, 0.08)",
      borderTint: "rgba(96, 165, 250, 0.25)",
      textOnPrimary: "#111215",
    },
    islandPosition: { x: 215, y: 210 },
    islandTiles: buildOrganicCluster("compact"),
    estimatedHours: 4,
    modules: [],
  },
];

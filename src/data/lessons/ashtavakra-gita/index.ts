import type { Course } from "@/types/curriculum";
import { ag01 } from "./01";
import { ag02 } from "./02";

// Direct reader access only. Do not publish this draft to the Universe catalog.
export const dialogue: Course = {
  id: "ashtavakra-gita",
  title: "The Ashtavakra Gita",
  shortTitle: "Ashtavakra Gita",
  tagline: "A king asks how to get free.",
  description: "Read the exchange between Janaka and Aṣṭāvakra, one challenge at a time.",
  learningGoals: ["Distinguish the witness from the witnessed", "Trace the four dissolutions"],
  status: "active",
  accent: {
    id: "agd-indigo", primary: "#A78BFA", secondary: "#8B5CF6",
    glow: "#A78BFA40", surfaceTint: "#8B5CF614", borderTint: "#A78BFA40", textOnPrimary: "#111215",
  },
  islandPosition: { x: -45, y: -252 },
  islandTiles: [{ q: 0, r: 0 }],
  estimatedHours: 26 / 60,
  modules: [{
    id: "agd-a", courseId: "ashtavakra-gita", order: 1,
    title: "The King and the Witness", shortLabel: "Witness", era: "Ch. 1–7",
    description: "From the witness to the ocean and its waves.",
    hookLine: "Can a king own the sky inside a jar?",
    emblemImage: "/images/art/agd-emblem.svg",
    hexCoord: { q: 0, r: 0 }, lessons: [ag01, ag02],
  }],
};

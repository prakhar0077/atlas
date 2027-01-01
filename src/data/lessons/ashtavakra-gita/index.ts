import type { Course } from "@/types/curriculum";
import { ag01 } from "./01";
import { ag02 } from "./02";
import { ag03 } from "./03";
import { ag04 } from "./04";
import { ag05 } from "./05";

// Direct reader access only. Do not publish this draft to the Universe catalog.
export const dialogue: Course = {
  id: "ashtavakra-gita",
  title: "The Ashtavakra Gita",
  shortTitle: "Ashtavakra Gita",
  tagline: "A king asks how to get free.",
  description:
    "Read the exchange between Janaka and Aṣṭāvakra, one challenge at a time.",
  learningGoals: [
    "Distinguish the witness from the witnessed",
    "Trace the four dissolutions",
    "Separate bounded practice from identity audits",
    "Hold public accountability alongside non-doership",
  ],
  status: "active",
  accent: {
    id: "agd-indigo",
    primary: "#A78BFA",
    secondary: "#8B5CF6",
    glow: "#A78BFA40",
    surfaceTint: "#8B5CF614",
    borderTint: "#A78BFA40",
    textOnPrimary: "#111215",
  },
  islandPosition: { x: -45, y: -252 },
  islandTiles: [{ q: 0, r: 0 }],
  estimatedHours: 48 / 60,
  modules: [
    {
      id: "agd-a",
      courseId: "ashtavakra-gita",
      order: 1,
      title: "The King and the Witness",
      shortLabel: "Witness",
      era: "Ch. 1–7",
      description: "From the witness to the ocean and its waves.",
      hookLine: "Can a king own the sky inside a jar?",
      emblemImage: "/images/art/agd-emblem.svg",
      hexCoord: { q: 0, r: 0 },
      lessons: [ag01, ag02],
    },
    {
      id: "agd-b",
      courseId: "ashtavakra-gita",
      order: 2,
      title: "The Work of Wanting",
      shortLabel: "Wanting",
      era: "Ch. 8–16",
      description:
        "Six verbs, an unanswered thread, and the supervisor who followed you onto the cushion.",
      hookLine: "What happens when the hand starts collecting acts of letting go?",
      emblemImage: "/images/art/agd-b-emblem.jpg",
      hexCoord: { q: 1, r: -1 },
      lessons: [ag03, ag04],
    },
    {
      id: "agd-c",
      courseId: "ashtavakra-gita",
      order: 3,
      title: "The Last Question",
      shortLabel: "Last Q",
      era: "Ch. 17–20",
      description:
        "Putting the unbound mind beside public power, repair logs, and the forceps of insight.",
      hookLine: "Who gets to keep the answer?",
      emblemImage: "/images/art/agd-c-emblem.jpg",
      hexCoord: { q: 1, r: 0 },
      lessons: [ag05],
    },
  ],
};

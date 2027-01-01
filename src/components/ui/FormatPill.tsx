"use client";

import { LessonFormat } from "@/types/curriculum";
import { useReader } from "@/components/reader/ReaderContext";
import {
  BookOpen,
  FlaskConical,
  PlayCircle,
  Sparkles,
  BarChart3,
} from "lucide-react";

const FORMAT_STYLES: Record<
  LessonFormat,
  {
    dark: { bg: string; text: string; border: string };
    light: { bg: string; text: string; border: string };
    Icon: typeof BookOpen;
  }
> = {
  "Wait But Why": {
    dark: {
      bg: "bg-amber-500/12",
      text: "text-amber-300",
      border: "border-amber-500/30",
    },
    light: {
      bg: "bg-amber-500/15",
      text: "text-amber-800",
      border: "border-amber-700/40",
    },
    Icon: Sparkles,
  },
  "The Pudding": {
    dark: {
      bg: "bg-emerald-500/12",
      text: "text-emerald-300",
      border: "border-emerald-500/30",
    },
    light: {
      bg: "bg-emerald-500/12",
      text: "text-emerald-800",
      border: "border-emerald-700/40",
    },
    Icon: BarChart3,
  },
  "Interactive Lab": {
    dark: {
      bg: "bg-sky-500/12",
      text: "text-sky-300",
      border: "border-sky-500/30",
    },
    light: {
      bg: "bg-sky-500/12",
      text: "text-sky-700",
      border: "border-sky-700/40",
    },
    Icon: FlaskConical,
  },
  YouTube: {
    dark: {
      bg: "bg-rose-500/12",
      text: "text-rose-300",
      border: "border-rose-500/30",
    },
    light: {
      bg: "bg-rose-500/12",
      text: "text-rose-700",
      border: "border-rose-700/40",
    },
    Icon: PlayCircle,
  },
  Reading: {
    dark: {
      bg: "bg-zinc-500/15",
      text: "text-zinc-300",
      border: "border-zinc-500/30",
    },
    light: {
      bg: "bg-zinc-900/[0.06]",
      text: "text-zinc-700",
      border: "border-zinc-600/40",
    },
    Icon: BookOpen,
  },
};

export function FormatPill({
  format,
  tone,
}: {
  format: LessonFormat;
  tone?: "light" | "dark";
}) {
  const { darkInk } = useReader();
  const resolvedTone = tone ?? (darkInk ? "dark" : "light");
  const entry = FORMAT_STYLES[format];
  const palette = entry[resolvedTone];
  const Icon = entry.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium tracking-tight ${palette.bg} ${palette.text} ${palette.border}`}
    >
      <Icon className="h-3 w-3 shrink-0" />
      {format}
    </span>
  );
}

import { LessonFormat } from "@/types/curriculum";
import {
  BookOpen,
  FlaskConical,
  PlayCircle,
  Sparkles,
  BarChart3,
} from "lucide-react";

const FORMAT_STYLES: Record<
  LessonFormat,
  { bg: string; text: string; border: string; Icon: typeof BookOpen }
> = {
  "Wait But Why": {
    bg: "bg-amber-500/12",
    text: "text-amber-300",
    border: "border-amber-500/30",
    Icon: Sparkles,
  },
  "The Pudding": {
    bg: "bg-emerald-500/12",
    text: "text-emerald-300",
    border: "border-emerald-500/30",
    Icon: BarChart3,
  },
  "Interactive Lab": {
    bg: "bg-sky-500/12",
    text: "text-sky-300",
    border: "border-sky-500/30",
    Icon: FlaskConical,
  },
  YouTube: {
    bg: "bg-rose-500/12",
    text: "text-rose-300",
    border: "border-rose-500/30",
    Icon: PlayCircle,
  },
  Reading: {
    bg: "bg-zinc-500/15",
    text: "text-zinc-300",
    border: "border-zinc-500/30",
    Icon: BookOpen,
  },
};

export function FormatPill({ format }: { format: LessonFormat }) {
  const style = FORMAT_STYLES[format];
  const Icon = style.Icon;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium tracking-tight ${style.bg} ${style.text} ${style.border}`}
    >
      <Icon className="h-3 w-3 shrink-0" />
      {format}
    </span>
  );
}

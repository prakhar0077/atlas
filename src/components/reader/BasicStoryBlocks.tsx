"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { StoryBlock } from "@/types/curriculum";
import { useReader } from "@/components/reader/ReaderContext";
import { EASE_OUT, SPRING_SOFT } from "@/lib/motion";
import { EntityChip, MarginEntityPeek } from "@/components/reader/EntityChip";

export function ChapterAnchorBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "chapterAnchor" }>;
}) {
  const {
    darkInk,
    reduceMotion,
    accentPrimary,
    accentSecondary,
    textOnAccent,
    artDirection,
    artTheme,
  } = useReader();

  return (
    <motion.div
      id={`anchor-${block.id}`}
      data-anchor-id={block.id}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
      className="mx-auto max-w-[680px] pt-10 pb-2 scroll-mt-24 [&_h2]:text-balance [&_p]:text-pretty"
    >
      {artDirection === "dossier" ? (
        <div className="border-l-4 pl-4" style={{ borderColor: accentPrimary }}>
          <div className="flex items-center gap-2">
            <span
              className="font-mono text-xs font-bold uppercase tracking-widest px-2 py-0.5"
              style={{ backgroundColor: accentPrimary, color: textOnAccent }}
            >
              [ FILE // {block.anchorLabel} ]
            </span>
            <span
              className="font-mono text-[11px] uppercase tracking-wider"
              style={{ color: accentSecondary }}
            >
              EYES ONLY
            </span>
          </div>
          <h2 className={`mt-2.5 text-2xl sm:text-3xl leading-tight ${artTheme.headlineClass}`}>
            {block.title}
          </h2>
          {block.subtitle && (
            <p className="mt-1.5 font-mono text-xs sm:text-sm leading-relaxed opacity-75">
              {block.subtitle}
            </p>
          )}
        </div>
      ) : artDirection === "broadsheet" ? (
        <div className="border-t-2 border-b border-current/80 py-4">
          <div className="flex items-center justify-between gap-3">
            <span
              className="font-broadsheet text-3xl sm:text-5xl font-bold leading-none"
              style={{ color: accentPrimary }}
            >
              {block.anchorLabel}
            </span>
            <span className="micro-label opacity-65">
              SECTION CHRONICLE
            </span>
          </div>
          <h2 className={`mt-2.5 text-2xl sm:text-3xl leading-tight ${artTheme.headlineClass}`}>
            {block.title}
          </h2>
          {block.subtitle && (
            <p className="mt-1.5 font-serif italic text-sm sm:text-base leading-relaxed opacity-80">
              {block.subtitle}
            </p>
          )}
        </div>
      ) : artDirection === "blueprint" ? (
        <div>
          <div className="flex items-center gap-3">
            <span
              className="font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 border"
              style={{ borderColor: accentPrimary, color: accentPrimary }}
            >
              SPEC // {block.anchorLabel}
            </span>
            <div className="h-px flex-1" style={{ backgroundColor: `${accentPrimary}44` }} />
          </div>
          <h2 className={`mt-3 text-2xl sm:text-3xl leading-tight ${artTheme.headlineClass}`}>
            {block.title}
          </h2>
          {block.subtitle && (
            <p className="mt-2 text-sm sm:text-base leading-relaxed opacity-75">
              {block.subtitle}
            </p>
          )}
        </div>
      ) : (
        <div>
          <div className="flex items-center gap-3">
            <span
              data-year={/^\d{4}$/.test(block.anchorLabel) || undefined}
              className={`${artTheme.headlineClass} text-4xl sm:text-6xl leading-none`}
              style={{ color: accentPrimary }}
            >
              {block.anchorLabel}
            </span>
            <div
              className={`h-px flex-1 ${
                darkInk ? "bg-white/20" : "bg-current/20"
              }`}
            />
          </div>
          <h2 className={`mt-3 text-2xl sm:text-3xl leading-tight ${artTheme.headlineClass}`}>
            {block.title}
          </h2>
          {block.subtitle && (
            <p className="mt-2 text-sm sm:text-base leading-relaxed opacity-75">
              {block.subtitle}
            </p>
          )}
        </div>
      )}
    </motion.div>
  );
}

export function NarrativeTextBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "narrativeText" }>;
}) {
  const { darkInk, entities, artTheme, isScrollMode } = useReader();
  const marginEntity = block.marginEntityId
    ? entities[block.marginEntityId]
    : undefined;

  return (
    <div className="relative mx-auto max-w-[680px]">
      {!isScrollMode && marginEntity && (
        <div className="hidden lg:block absolute -left-44 top-0">
          <MarginEntityPeek entity={marginEntity} />
        </div>
      )}

      <p
        className={`${artTheme.bodyProseClass} text-[17px] md:text-[19px] leading-[1.72] tracking-[-0.005em] ${
          block.dropCap ? "editorial-dropcap" : ""
        }`}
      >
        {block.segments.map((seg, idx) => {
          if (seg.entityId) {
            return (
              <EntityChip
                key={idx}
                entityId={seg.entityId}
                label={seg.text}
              />
            );
          }
          if (seg.emphasis === "bold") {
            return (
              <strong
                key={idx}
                className={
                  darkInk
                    ? artTheme.boldHighlightDarkClass
                    : artTheme.boldHighlightLightClass
                }
              >
                {seg.text}
              </strong>
            );
          }
          if (seg.emphasis === "italic") {
            return (
              <em key={idx} className="italic">
                {seg.text}
              </em>
            );
          }
          if (seg.emphasis === "mono") {
            return (
              <code
                key={idx}
                className={`font-mono text-[0.86em] rounded px-1.5 py-0.5 ${
                  darkInk ? "bg-white/10" : "bg-black/5"
                }`}
              >
                {seg.text}
              </code>
            );
          }
          return <span key={idx}>{seg.text}</span>;
        })}
      </p>
    </div>
  );
}

export function AvatarQuoteBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "avatarQuote" }>;
}) {
  const { darkInk, reduceMotion, accentPrimary, artTheme } = useReader();
  const ringColor = accentPrimary;

  return (
    <motion.blockquote
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={reduceMotion ? { duration: 0.01 } : SPRING_SOFT}
      className={`mx-auto max-w-[680px] p-5 sm:p-6 ${
        darkInk ? artTheme.pullQuoteDarkClass : artTheme.pullQuoteLightClass
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-dotted text-sm font-bold text-white shadow-sm"
          style={{
            backgroundColor: ringColor,
            borderColor: darkInk ? "#FAF8F4" : "#1A1A1A",
          }}
        >
          {block.initials}
        </div>
        <div>
          <p className="font-serif text-lg sm:text-xl font-medium italic leading-relaxed">
            &ldquo;{block.quote}&rdquo;
          </p>
          <footer className="mt-3 flex flex-wrap items-center gap-2 text-xs font-sans">
            <span className="font-bold">{block.speaker}</span>
            {block.role && <span className="opacity-65">• {block.role}</span>}
            {block.year && (
              <span
                className="rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold"
                style={{
                  backgroundColor: `${ringColor}20`,
                  color: ringColor,
                }}
              >
                {block.year}
              </span>
            )}
          </footer>
        </div>
      </div>
    </motion.blockquote>
  );
}

export function CollapsibleTangentBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "collapsibleTangent" }>;
}) {
  const [open, setOpen] = useState(false);
  const { darkInk, reduceMotion, accentPrimary, artTheme } = useReader();

  return (
    <div className="mx-auto max-w-[680px]">
      <div
        className={`transition-colors ${
          darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="w-full min-h-[48px] flex items-center justify-between gap-3 px-4 py-3 text-left"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <motion.span
              animate={{ rotate: open ? 90 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.18, ease: EASE_OUT }}
              className="shrink-0"
              style={{ color: accentPrimary }}
            >
              <ChevronRight className="h-4 w-4" />
            </motion.span>
            <div className="min-w-0">
              <span
                className="font-mono text-[11px] font-bold uppercase tracking-wider block"
                style={{ color: accentPrimary }}
              >
                {block.pillLabel}
              </span>
              <span className="text-sm font-semibold block truncate">
                {block.title}
              </span>
            </div>
          </div>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
              darkInk ? "bg-white/10 text-zinc-300" : "bg-black/5 text-stone-700"
            }`}
          >
            {open ? "Hide" : "Expand"}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.08 : 0.24, ease: EASE_OUT }}
              className="overflow-hidden"
            >
              <div className="border-t border-current/10 px-4 py-4 space-y-3">
                {block.summary && (
                  <p className="text-xs font-mono uppercase tracking-wider opacity-70">
                    {block.summary}
                  </p>
                )}
                {block.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className={`font-serif text-base leading-relaxed opacity-85`}
                  >
                    {p}
                  </p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function CheckpointQuizBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "checkpointQuiz" }>;
}) {
  const { darkInk, reduceMotion, accentPrimary, artTheme } = useReader();
  const [answers, setAnswers] = useState<Record<number, number>>({});

  return (
    <div
      className={`mx-auto max-w-[680px] p-5 sm:p-6 ${
        darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
      }`}
    >
      <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider mb-4">
        <Sparkles className="h-4 w-4" style={{ color: accentPrimary }} />
        <span>{block.title ?? "Quick Checkpoint"}</span>
      </div>

      <div className="space-y-6">
        {block.questions.map((q, qIdx) => {
          const chosen = answers[qIdx];
          const answered = typeof chosen === "number";

          return (
            <div key={qIdx} className="space-y-2.5">
              <p className="font-serif text-base sm:text-lg font-semibold leading-snug">
                {q.question}
              </p>

              <div className="space-y-2">
                {q.options.map((opt, oIdx) => {
                  const isCorrect = oIdx === q.correctIndex;
                  const isPicked = chosen === oIdx;

                  let styleClass = darkInk
                    ? `${artTheme.innerStageDarkClass} hover:border-white/35`
                    : `${artTheme.innerStageLightClass} hover:border-black/40`;

                  if (answered) {
                    if (isCorrect) {
                      styleClass =
                        "border-emerald-500 bg-emerald-500/15 font-medium";
                    } else if (isPicked) {
                      styleClass = "border-rose-500 bg-rose-500/15";
                    } else {
                      styleClass = darkInk
                        ? "border-white/5 opacity-55"
                        : "border-stone-200 opacity-55";
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                      }
                      className={`w-full min-h-[46px] flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition ${styleClass}`}
                    >
                      <span>{opt}</span>
                      {answered && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {answered && (
                  <motion.div
                    initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      reduceMotion
                        ? { duration: 0.01 }
                        : { duration: 0.22, ease: EASE_OUT }
                    }
                    className={`rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed border-l-4 ${
                      darkInk ? "bg-white/5 text-zinc-300" : "bg-white/80 text-stone-700"
                    }`}
                    style={{ borderLeftColor: accentPrimary }}
                  >
                    {q.explanation}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FurtherReadingBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "furtherReading" }>;
}) {
  const { darkInk, accentPrimary, artTheme } = useReader();

  return (
    <section
      className={`mx-auto max-w-[680px] p-5 sm:p-6 ${
        darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
      }`}
    >
      <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider mb-4">
        <BookOpen className="h-4 w-4" style={{ color: accentPrimary }} />
        <span>{block.title ?? "Further Reading & Sources"}</span>
      </div>

      <div className="space-y-3">
        {block.items.map((item, idx) => (
          <div
            key={idx}
            className={`rounded-2xl border p-4 ${
              darkInk
                ? "border-white/10 bg-[#17191F]"
                : "border-[#E3DDD0] bg-white/80"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span
                  className="micro-label inline-block rounded px-1.5 py-0.5 font-bold mb-1"
                  style={{
                    backgroundColor: `${accentPrimary}20`,
                    color: accentPrimary,
                  }}
                >
                  {item.kind}
                </span>
                <h4 className="text-sm font-bold leading-snug">{item.title}</h4>
                <div className="text-xs opacity-65 mt-0.5">
                  {item.authorOrOutlet}
                </div>
              </div>
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${item.title}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
            <p className="mt-2 text-xs leading-relaxed opacity-80">
              {item.note}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BookQuoteCardBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "bookQuoteCard" }>;
}) {
  const { darkInk, reduceMotion, accentPrimary, textOnAccent, artTheme } =
    useReader();

  return (
    <motion.aside
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={reduceMotion ? { duration: 0.01 } : SPRING_SOFT}
      className={`relative mx-auto max-w-[720px] p-6 sm:p-8 overflow-hidden ${
        darkInk ? artTheme.pullQuoteDarkClass : artTheme.pullQuoteLightClass
      }`}
    >
      {/* Oversized Typographic Poster Quote Mark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 right-5 font-serif text-[120px] leading-none opacity-15 select-none"
        style={{ color: accentPrimary }}
      >
        &rdquo;
      </span>

      <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
        <span
          className="micro-label inline-flex items-center gap-1.5 font-bold px-2.5 py-1 rounded-full"
          style={{ backgroundColor: accentPrimary, color: textOnAccent }}
        >
          <BookOpen className="h-3 w-3" />
          From the Book
        </span>
        {block.year && (
          <span className="font-mono text-xs font-semibold opacity-60">
            {block.year}
          </span>
        )}
      </div>

      <blockquote className="relative z-10 font-serif text-2xl sm:text-3xl font-semibold italic leading-[1.32] tracking-tight">
        &ldquo;{block.quote}&rdquo;
      </blockquote>

      <div className="relative z-10 mt-6 pt-4 border-t border-current/15 flex flex-wrap items-baseline justify-between gap-2 text-xs">
        <div>
          <span className="font-bold text-sm">{block.author}</span>
          <span className="opacity-70"> — {block.bookTitle}</span>
        </div>
        {block.accentNote && (
          <span className="font-mono text-[11px] opacity-75">
            {block.accentNote}
          </span>
        )}
      </div>
    </motion.aside>
  );
}

export function StatFlashBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "statFlash" }>;
}) {
  const {
    darkInk,
    reduceMotion,
    accentPrimary,
    accentSecondary,
    artDirection,
    artTheme,
  } = useReader();

  const figureColor =
    artDirection === "dossier" ? accentSecondary : accentPrimary;

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={reduceMotion ? { duration: 0.01 } : SPRING_SOFT}
      className={`mx-auto max-w-[720px] px-6 py-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row sm:items-center gap-5 ${
        darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
      }`}
    >
      <div
        className={`${artTheme.headlineClass} text-5xl sm:text-6xl leading-none shrink-0 tabular-nums`}
        style={{ color: figureColor }}
      >
        {block.figure}
      </div>
      <div className="min-w-0 sm:border-l sm:border-current/20 sm:pl-5">
        <div
          className="font-mono text-xs font-bold uppercase tracking-widest"
          style={{ color: accentPrimary }}
        >
          {block.label}
        </div>
        <p
          className={`mt-1.5 ${artTheme.bodyProseClass} text-base sm:text-lg leading-relaxed opacity-85`}
        >
          {block.context}
        </p>
      </div>
    </motion.div>
  );
}

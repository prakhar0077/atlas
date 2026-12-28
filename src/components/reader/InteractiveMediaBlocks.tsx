"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  GitCompare,
  MessageCircle,
  Play,
  RotateCcw,
} from "lucide-react";
import { StoryBlock } from "@/types/curriculum";
import { useReader } from "@/components/reader/ReaderContext";

export function ForensicDiffBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "forensicDiff" }>;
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
  const [highlightedIndex, setHighlightedIndex] = useState<number>(
    block.rows.length - 1
  );
  const [sweeping, setSweeping] = useState(false);

  useEffect(() => {
    if (!sweeping) return;
    let idx = 0;
    setHighlightedIndex(0);
    const timer = setInterval(() => {
      idx += 1;
      if (idx >= block.rows.length) {
        setSweeping(false);
        clearInterval(timer);
      } else {
        setHighlightedIndex(idx);
      }
    }, 650);
    return () => clearInterval(timer);
  }, [sweeping, block.rows.length]);

  return (
    <section
      className={`mx-auto max-w-[900px] p-4 sm:p-6 ${
        darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider"
            style={{ color: accentPrimary }}
          >
            <GitCompare className="h-3.5 w-3.5" />
            Forensic Diff
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-semibold mt-0.5">
            {block.title}
          </h3>
          {block.subtitle && (
            <p className="text-xs sm:text-sm opacity-70 mt-1">
              {block.subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={reduceMotion}
            onClick={() => setSweeping(true)}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition active:scale-95 disabled:opacity-45"
            style={{ backgroundColor: accentPrimary, color: textOnAccent }}
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Play
          </button>
          <button
            type="button"
            onClick={() => {
              setSweeping(false);
              setHighlightedIndex(-1);
            }}
            className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider transition ${
              darkInk
                ? "border-white/15 hover:bg-white/5"
                : "border-stone-300 bg-white/70 hover:bg-white"
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Column Labels */}
      <div className="hidden sm:grid sm:grid-cols-12 gap-3 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider opacity-65">
        <div className="col-span-3">Dimension</div>
        <div className="col-span-4 text-rose-500">{block.leftLabel}</div>
        <div className="col-span-5 text-emerald-500">{block.rightLabel}</div>
      </div>

      <div className="space-y-2.5">
        {block.rows.map((row, idx) => {
          const isLit = idx <= highlightedIndex && row.diverges !== false;
          return (
            <motion.div
              key={row.key}
              animate={
                isLit && !reduceMotion
                  ? { scale: [1, 1.008, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: 0.3 }}
              onClick={() => setHighlightedIndex(idx)}
              style={
                isLit
                  ? {
                      borderColor:
                        artDirection === "dossier"
                          ? accentSecondary
                          : accentPrimary,
                    }
                  : undefined
              }
              className={`cursor-pointer p-3.5 sm:p-4 font-mono text-xs transition ${
                darkInk
                  ? artTheme.innerStageDarkClass
                  : artTheme.innerStageLightClass
              } ${isLit ? "shadow-sm" : "opacity-85"}`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-3 items-start">
                <div className="sm:col-span-3 font-bold uppercase tracking-wide text-[11px] opacity-80">
                  {row.key}
                </div>
                <div
                  className={`sm:col-span-4 rounded-lg px-2.5 py-1.5 border ${
                    darkInk
                      ? "bg-rose-500/15 border-rose-500/30 text-rose-300"
                      : "bg-rose-500/10 border-rose-500/25 text-rose-800"
                  }`}
                >
                  <span className="sm:hidden block text-[10px] uppercase opacity-70 mb-0.5">
                    {block.leftLabel}
                  </span>
                  - {row.leftValue}
                </div>
                <div
                  className={`sm:col-span-5 rounded-lg px-2.5 py-1.5 border font-semibold ${
                    darkInk
                      ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                      : "bg-emerald-500/10 border-emerald-500/30 text-emerald-900"
                  }`}
                >
                  <span className="sm:hidden block text-[10px] uppercase opacity-70 mb-0.5">
                    {block.rightLabel}
                  </span>
                  + {row.rightValue}
                </div>
              </div>
              {row.note && isLit && (
                <div className="mt-2 font-sans text-xs opacity-75 pl-1">
                  ↳ {row.note}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export function HistoricalChatBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "historicalChat" }>;
}) {
  const { darkInk, reduceMotion, accentPrimary, artTheme } = useReader();
  const [visibleCount, setVisibleCount] = useState(block.messages.length);

  return (
    <section
      className={`mx-auto max-w-[680px] p-5 sm:p-6 ${
        darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-4 border-b border-current/10 pb-3.5">
        <div>
          <span
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider"
            style={{ color: accentPrimary }}
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Simulated Thread
          </span>
          <h3 className="font-serif text-lg sm:text-xl font-semibold mt-0.5">
            {block.title}
          </h3>
          {block.context && (
            <p className="text-xs opacity-65 mt-0.5">{block.context}</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            setVisibleCount(1);
            let count = 1;
            const timer = setInterval(() => {
              count += 1;
              setVisibleCount(count);
              if (count >= block.messages.length) clearInterval(timer);
            }, 420);
          }}
          className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-[11px] font-semibold transition shrink-0 ${
            darkInk
              ? "border-white/15 hover:bg-white/5"
              : "border-stone-300 bg-white/80 hover:bg-white"
          }`}
        >
          <RotateCcw className="h-3 w-3" />
          Replay
        </button>
      </div>

      <div className="space-y-4">
        {block.messages.slice(0, visibleCount).map((msg, idx) => {
          const isRight = msg.align === "right";
          return (
            <motion.div
              key={msg.id}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.28,
                delay: reduceMotion ? 0 : Math.min(idx * 0.06, 0.25),
              }}
              className={`flex items-start gap-3 ${
                isRight ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-dotted text-xs font-bold text-white"
                style={{
                  backgroundColor: msg.accentColor ?? accentPrimary,
                  borderColor: darkInk ? "#FAF8F4" : "#1A1A1A",
                }}
              >
                {msg.initials}
              </div>

              <div
                className={`max-w-[82%] rounded-2xl border px-4 py-3 ${
                  isRight
                    ? darkInk
                      ? "bg-[#222632] border-white/15"
                      : "bg-white border-[#DDD5C5]"
                    : darkInk
                    ? "bg-[#12141A] border-white/10"
                    : "bg-[#FAF8F4] border-[#E3DDD0]"
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 text-[11px] mb-1">
                  <span className="font-bold">{msg.sender}</span>
                  <span className="font-mono opacity-55">{msg.handle}</span>
                  <span className="font-mono opacity-50 ml-auto">
                    {msg.timestamp}
                  </span>
                </div>
                <p className="font-sans text-sm leading-relaxed">{msg.text}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function ArchivalIllustration({
  variant,
  darkInk,
  accentPrimary,
}: {
  variant: Extract<StoryBlock, { type: "archivalCard" }>["illustration"];
  darkInk: boolean;
  accentPrimary: string;
}) {
  const stroke = darkInk ? "#E5E7EB" : "#1A1A1A";
  const paper = darkInk ? "#181A20" : "#FAF8F4";

  if (variant === "ballot-box-1952") {
    return (
      <svg viewBox="0 0 420 180" className="w-full h-44">
        {/* Stick figure voter on left */}
        <circle cx="58" cy="54" r="14" fill="none" stroke={stroke} strokeWidth="2.5" />
        <line x1="58" y1="68" x2="58" y2="118" stroke={stroke} strokeWidth="2.5" />
        <line x1="58" y1="84" x2="94" y2="76" stroke={stroke} strokeWidth="2.5" />
        <line x1="58" y1="84" x2="36" y2="104" stroke={stroke} strokeWidth="2.5" />
        <line x1="58" y1="118" x2="42" y2="152" stroke={stroke} strokeWidth="2.5" />
        <line x1="58" y1="118" x2="74" y2="152" stroke={stroke} strokeWidth="2.5" />
        {/* Indelible ink finger dot */}
        <circle cx="96" cy="75" r="4" fill={accentPrimary} />

        {/* Arrow */}
        <path
          d="M 110 86 C 145 72, 165 72, 195 82"
          fill="none"
          stroke={accentPrimary}
          strokeWidth="2.2"
          strokeDasharray="4 4"
        />

        {/* Steel Ballot Box 1 */}
        <rect x="205" y="64" width="76" height="84" rx="6" fill={paper} stroke={stroke} strokeWidth="2.5" />
        <line x1="226" y1="64" x2="260" y2="64" stroke={accentPrimary} strokeWidth="4" />
        <circle cx="243" cy="108" r="18" fill={`${accentPrimary}25`} stroke={accentPrimary} strokeWidth="2" />
        <text x="243" y="112" textAnchor="middle" fontSize="11" fontFamily="monospace" fill={stroke}>
          HUT
        </text>

        {/* Steel Ballot Box 2 */}
        <rect x="305" y="64" width="76" height="84" rx="6" fill={paper} stroke={stroke} strokeWidth="2.5" />
        <line x1="326" y1="64" x2="360" y2="64" stroke={accentPrimary} strokeWidth="4" />
        <circle cx="343" cy="108" r="18" fill={`${accentPrimary}25`} stroke={accentPrimary} strokeWidth="2" />
        <text x="343" y="112" textAnchor="middle" fontSize="10" fontFamily="monospace" fill={stroke}>
          TREE
        </text>

        <text x="210" y="28" textAnchor="middle" fontSize="11" fontFamily="monospace" fill={stroke}>
          ONE BOX PER CANDIDATE • VISUAL SYMBOL PROTOCOL
        </text>
      </svg>
    );
  }

  if (variant === "cook-vs-chef" || variant === "first-principles-tree") {
    return (
      <svg viewBox="0 0 440 200" className="w-full h-48">
        {/* LEFT: THE COOK (Following Recipe / Analogy) */}
        <text x="108" y="22" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="bold" fill={stroke}>
          THE COOK (ANALOGY)
        </text>
        {/* Stick figure Cook */}
        <circle cx="80" cy="56" r="13" fill="none" stroke={stroke} strokeWidth="2.3" />
        {/* Sweat drop / panic */}
        <path d="M 98 46 Q 104 52 98 56 Q 94 52 98 46" fill="#F43F5E" />
        <line x1="80" y1="69" x2="80" y2="112" stroke={stroke} strokeWidth="2.3" />
        <line x1="80" y1="84" x2="112" y2="76" stroke={stroke} strokeWidth="2.3" />
        <line x1="80" y1="84" x2="58" y2="100" stroke={stroke} strokeWidth="2.3" />
        <line x1="80" y1="112" x2="65" y2="142" stroke={stroke} strokeWidth="2.3" />
        <line x1="80" y1="112" x2="95" y2="142" stroke={stroke} strokeWidth="2.3" />
        {/* Memorized Recipe Scroll */}
        <rect x="114" y="60" width="56" height="40" rx="4" fill={paper} stroke={stroke} strokeWidth="2" />
        <line x1="122" y1="72" x2="162" y2="72" stroke={stroke} strokeWidth="1.5" />
        <line x1="122" y1="81" x2="156" y2="81" stroke={stroke} strokeWidth="1.5" />
        <line x1="122" y1="90" x2="148" y2="90" stroke="#F43F5E" strokeWidth="1.5" />
        <rect x="34" y="154" width="148" height="30" rx="8" fill="rgba(244,63,94,0.12)" stroke="#F43F5E" strokeWidth="1.5" />
        <text x="108" y="173" textAnchor="middle" fontSize="10" fontFamily="monospace" fill={stroke}>
          Missing butter? Total crash!
        </text>

        {/* Divider */}
        <line x1="220" y1="20" x2="220" y2="186" stroke={stroke} strokeOpacity="0.18" strokeDasharray="4 4" />

        {/* RIGHT: THE CHEF (First Principles) */}
        <text x="332" y="22" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="bold" fill={accentPrimary}>
          THE CHEF (FIRST PRINCIPLES)
        </text>
        {/* Chef Hat */}
        <path d="M 284 44 C 280 30, 316 30, 312 44 Z" fill={`${accentPrimary}33`} stroke={accentPrimary} strokeWidth="2" />
        {/* Stick figure Chef */}
        <circle cx="298" cy="56" r="13" fill="none" stroke={stroke} strokeWidth="2.3" />
        <line x1="298" y1="69" x2="298" y2="112" stroke={stroke} strokeWidth="2.3" />
        <line x1="298" y1="84" x2="332" y2="78" stroke={stroke} strokeWidth="2.3" />
        <line x1="298" y1="84" x2="274" y2="96" stroke={stroke} strokeWidth="2.3" />
        <line x1="298" y1="112" x2="283" y2="142" stroke={stroke} strokeWidth="2.3" />
        <line x1="298" y1="112" x2="313" y2="142" stroke={stroke} strokeWidth="2.3" />
        {/* Flavor & Physics Building Blocks */}
        <rect x="336" y="56" width="66" height="18" rx="5" fill={`${accentPrimary}25`} stroke={accentPrimary} strokeWidth="1.5" />
        <text x="369" y="68" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill={stroke}>FAT + ACID</text>
        <rect x="336" y="80" width="66" height="18" rx="5" fill={`${accentPrimary}25`} stroke={accentPrimary} strokeWidth="1.5" />
        <text x="369" y="92" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill={stroke}>HEAT + SALT</text>
        <rect x="258" y="154" width="148" height="30" rx="8" fill={`${accentPrimary}20`} stroke={accentPrimary} strokeWidth="1.8" />
        <text x="332" y="173" textAnchor="middle" fontSize="10" fontFamily="monospace" fill={stroke}>
          Invents new dish from axioms
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 160" className="w-full h-40">
      <circle cx="95" cy="80" r="46" fill={`${accentPrimary}20`} stroke={accentPrimary} strokeWidth="2.2" />
      <text x="95" y="84" textAnchor="middle" fontSize="11" fontFamily="monospace" fill={stroke}>
        MORAL ACT
      </text>
      <path d="M 150 80 L 228 80" stroke={stroke} strokeWidth="2" strokeDasharray="5 4" />
      <rect x="236" y="38" width="166" height="84" rx="12" fill={paper} stroke={stroke} strokeWidth="2.2" />
      <text x="319" y="74" textAnchor="middle" fontSize="11" fontWeight="bold" fill={stroke}>
        EMPIRE DILEMMA
      </text>
      <text x="319" y="96" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill={accentPrimary}>
        Ignore OR Lose Legitimacy
      </text>
    </svg>
  );
}

export function ArchivalCardBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "archivalCard" }>;
}) {
  const [open, setOpen] = useState(false);
  const { darkInk, reduceMotion, accentPrimary, artTheme } = useReader();

  return (
    <figure
      className={`mx-auto max-w-[760px] p-5 sm:p-6 ${
        darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span
          className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider"
          style={{
            backgroundColor: `${accentPrimary}22`,
            color: accentPrimary,
          }}
        >
          {block.badge}
        </span>
      </div>

      <h3 className="font-serif text-xl font-semibold mb-3">{block.title}</h3>

      <div
        className={`p-3 ${
          darkInk ? artTheme.innerStageDarkClass : artTheme.innerStageLightClass
        }`}
      >
        <ArchivalIllustration
          variant={block.illustration}
          darkInk={darkInk}
          accentPrimary={accentPrimary}
        />
      </div>

      <figcaption className="mt-3 font-mono text-[11px] opacity-65">
        {block.sourceCaption}
      </figcaption>

      <div className="mt-2 border-t border-current/10 pt-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-mono font-semibold opacity-80 hover:opacity-100"
        >
          <ChevronRight
            className={`h-3.5 w-3.5 transition-transform ${
              open ? "rotate-90" : ""
            }`}
          />
          More details
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.p
              initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              className="overflow-hidden font-serif text-sm sm:text-base leading-relaxed opacity-85 pb-1"
            >
              {block.moreDetails}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </figure>
  );
}

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function YoutubeEmbedBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "youtubeEmbed" }>;
}) {
  const [activated, setActivated] = useState(false);
  const { darkInk, accentPrimary, artTheme } = useReader();

  const embedUrl = block.playlistId
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${block.playlistId}&autoplay=1`
    : `https://www.youtube-nocookie.com/embed/${block.videoId}?autoplay=1${
        block.startSeconds ? `&start=${block.startSeconds}` : ""
      }${block.endSeconds ? `&end=${block.endSeconds}` : ""}`;

  const thumbnailUrl = block.videoId
    ? `https://i.ytimg.com/vi/${block.videoId}/hqdefault.jpg`
    : null;

  return (
    <section
      className={`mx-auto max-w-[780px] overflow-hidden ${
        darkInk ? artTheme.cardDarkClass : artTheme.cardLightClass
      }`}
    >
      <div className="relative aspect-video w-full bg-zinc-900">
        {activated ? (
          <iframe
            src={embedUrl}
            title={block.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setActivated(true)}
            aria-label={`Play ${block.title}`}
            className="group relative h-full w-full flex items-center justify-center overflow-hidden text-left"
          >
            {thumbnailUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={thumbnailUrl}
                alt={block.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(245,158,11,0.28),#111215_70%)]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

            <div className="relative z-10 flex flex-col items-center gap-2.5 px-4 text-center text-white">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-600 shadow-2xl transition-transform group-hover:scale-110">
                <Play className="h-7 w-7 fill-current ml-0.5" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider bg-black/60 px-2.5 py-1 rounded-full">
                {block.channel} • {block.duration}
              </span>
            </div>
          </button>
        )}
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-serif text-lg font-semibold">{block.title}</h4>
          <div className="flex items-center gap-2">
            {typeof block.startSeconds === "number" && (
              <span
                className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md"
                style={{
                  backgroundColor: `${accentPrimary}20`,
                  color: accentPrimary,
                }}
              >
                Clip {formatClock(block.startSeconds)}
                {typeof block.endSeconds === "number"
                  ? ` – ${formatClock(block.endSeconds)}`
                  : ""}
              </span>
            )}
            {block.externalUrl && (
              <a
                href={block.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] underline opacity-75 hover:opacity-100"
              >
                Open on YouTube
              </a>
            )}
          </div>
        </div>
        <p className="mt-2 text-xs sm:text-sm leading-relaxed opacity-80">
          <strong className="font-semibold">Curator Note:</strong>{" "}
          {block.curatorNote}
        </p>
      </div>
    </section>
  );
}

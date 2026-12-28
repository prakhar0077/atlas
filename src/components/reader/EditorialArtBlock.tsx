"use client";

import { motion } from "framer-motion";
import { StoryBlock } from "@/types/curriculum";
import { useReader } from "@/components/reader/ReaderContext";

const STYLE_LABELS: Record<
  Extract<StoryBlock, { type: "editorialArt" }>["artStyle"],
  string
> = {
  risograph: "Risograph Plate",
  woodcut: "Woodcut Archive",
  cinematic: "Widescreen Plate",
  papercraft: "Papercraft Cutout",
  "ink-sketch": "Broadsheet Ink",
};

export function EditorialArtBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "editorialArt" }>;
}) {
  const { darkInk, reduceMotion, accentPrimary, textOnAccent } = useReader();

  const widthClass = block.bleed ? "max-w-[900px]" : "max-w-[700px]";

  const frameClass = (() => {
    switch (block.artStyle) {
      case "risograph":
        return darkInk
          ? "rounded-xl border-2 border-zinc-600 bg-[#1B1C22] p-3 sm:p-4 shadow-xl"
          : "rounded-xl border-2 border-zinc-900 bg-white p-3 sm:p-4 shadow-[4px_4px_0px_#0F172A]";
      case "woodcut":
        return "rounded-none border-2 border-stone-700 bg-[#141413] text-[#EFECE4] p-4 sm:p-5 shadow-2xl";
      case "cinematic":
        return "rounded-2xl overflow-hidden shadow-2xl border border-current/15";
      case "papercraft":
        return darkInk
          ? "rounded-3xl border border-white/15 bg-[#1B1E26] p-3 sm:p-4 shadow-2xl"
          : "rounded-3xl border border-black/10 bg-white p-3 sm:p-4 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.28)]";
      case "ink-sketch":
        return darkInk
          ? "rounded-xl border-2 border-dashed border-stone-500 bg-[#1E1A17] p-3 sm:p-4"
          : "rounded-xl border-2 border-dashed border-stone-800/80 bg-[#FAF6EC] p-3 sm:p-4";
    }
  })();

  const isCinematic = block.artStyle === "cinematic";

  return (
    <motion.figure
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`mx-auto ${widthClass} ${frameClass}`}
    >
      <div className="relative overflow-hidden rounded-lg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={block.imageUrl}
          alt={block.caption}
          loading="lazy"
          className="w-full aspect-video object-cover block"
        />

        {block.artStyle === "risograph" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-multiply"
            style={{
              backgroundImage:
                "radial-gradient(rgba(0,0,0,0.9) 1px, transparent 1px)",
              backgroundSize: "4px 4px",
            }}
          />
        )}

        {isCinematic && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_52%,rgba(0,0,0,0.45)_100%)]"
          />
        )}

        <span
          className="absolute top-3 left-3 rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest shadow-sm"
          style={{ backgroundColor: accentPrimary, color: textOnAccent }}
        >
          {STYLE_LABELS[block.artStyle]}
        </span>
      </div>

      <figcaption
        className={`flex flex-wrap items-baseline justify-between gap-2 ${
          isCinematic ? "px-4 py-3.5" : "pt-3"
        }`}
      >
        <span
          className={`font-serif text-sm leading-snug ${
            block.artStyle === "woodcut" ? "italic" : ""
          }`}
        >
          {block.caption}
        </span>
        {block.creditOrTag && (
          <span className="font-mono text-[10px] uppercase tracking-wider opacity-65 shrink-0">
            {block.creditOrTag}
          </span>
        )}
      </figcaption>
    </motion.figure>
  );
}

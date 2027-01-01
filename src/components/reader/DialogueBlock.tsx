"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { StoryBlock } from "@/types/curriculum";
import { SPRING_SNAPPY, SPRING_SOFT } from "@/lib/motion";
import { useReader } from "./ReaderContext";

type Dialogue = Extract<StoryBlock, { type: "ashtavakraDiagram" | "ashtavakraVerse" }>;

const witness = [
  ["Elements", "A spoon strikes porcelain. Start with vibration in the air. Can you hear where the sound ends?"],
  ["Body", "The sound fades. A tightness remains in your jaw. That sensation can be noticed too."],
  ["Mind", "“Why are they still stirring?” Even the complaint has a beginning and an end. What heard it?"],
  ["Pure awareness", "The paper was visible through every layer. Even this empty diagram is an object you see. The witness is what knows it."],
];

const ocean = [
  ["Bundle", "5.1 · Untie the cargo. Which part of the ship owns the voyage? Try separating the king’s duties from his need for praise."],
  ["Bubble", "5.2 · The bubble rises out of the sea. Its outline changes. Where would a second substance come from?"],
  ["Appearance", "5.3 · The apparent snake resolves into a coil of rope. Which danger disappeared when the light changed?"],
  ["Equanimity", "5.4 → 7.1 · Increase the wind. The sailor must respond to the swell. Does the ocean need to reject it?"],
];

function Diagram({ sea }: { sea: boolean }) {
  const { reduceMotion, accentPrimary } = useReader();
  const systemReduced = useReducedMotion();
  const still = reduceMotion || systemReduced;
  const [step, setStep] = useState(0);
  const [wind, setWind] = useState(40);
  const steps = sea ? ocean : witness;
  const soft = still ? { duration: 0 } : SPRING_SOFT;
  const snap = still ? { duration: 0 } : SPRING_SNAPPY;
  const swell = 6 + wind * 0.42;
  return (
    <figure className="mx-auto max-w-[680px] rounded-2xl border border-current/20 p-4 sm:p-6">
      <h3 className="text-xl font-bold">{sea ? "Four dissolutions · Laya" : "Witness vs. object"}</h3>
      <svg aria-hidden="true" className="my-3 w-full rounded-xl" viewBox="0 0 480 238">
        {sea ? (
          <>
            <rect width="480" height="238" fill="#10243c" />
            <circle cx="384" cy="51" r="26" fill="#ffdfa0" />
            {[0,1,2,3].map(i => {
              const y = 148 + i * 23;
              const a = swell * (1 - i * .18);
              return <motion.path key={i} initial={false} transition={soft}
                animate={{ d: `M0 ${y} Q80 ${y+a} 160 ${y} T320 ${y} T480 ${y} V260 H0 Z` }}
                fill={["#356780","#215065","#183e55","#102c40"][i]} stroke="#97dacf" strokeWidth="2" />;
            })}
            <motion.g initial={false} transition={soft}
              animate={{ y: 148 - swell / 2, x: 240, rotate: (wind-40)/8 }}>
              <path d="M-61 -9 H61 L40 9 H-38Z" fill="#e69c61" />
              <path d="M0 -12 V-91" stroke="#ffedd0" strokeWidth="3"/>
              <path d="M-5 -86 L-49 -20 H-5Z M6 -70 Q46 -42 44 -20 H6Z" fill="#fff3d7"/>
              {[0,1,2].map(i=><motion.rect key={i} x={-49+i*12} y="-20" width="10" height="10" fill="#d57544"
                initial={false} transition={snap} animate={{ y: step ? 45+i*9 : 0, opacity: step ? 0 : 1 }}/>)}
            </motion.g>
            {[0,1,2].map(i=><motion.circle key={i} cx={80+i*30} cy={138-i*23} r={10+i*3}
              stroke="#b7ece8" fill="none" strokeWidth="2" initial={false} transition={soft}
              animate={{cy:step===1 ? 117-i*30 : 180,opacity:step===1 ? 1 : 0}}/>)}
            <motion.path stroke="#f6c882" strokeWidth="5" strokeLinecap="round" fill="none"
              initial={false} transition={soft}
              animate={{opacity:step===2?1:0, pathLength:step===2?1:0}}
              d="M40 117 C10 58 152 63 131 105 C115 142 42 101 70 87 C106 61 138 127 167 95"/>
            <motion.path d="M34 39 h105 M62 54 h112 M95 24 h48" stroke="#ddd" strokeLinecap="round"
              initial={false} transition={soft} animate={{x:wind*.45,opacity:.15+wind*.007}}/>
          </>
        ) : (
          <>
            <rect width="480" height="238" fill="#fff9df"/>
            {["#f7ce66","#7cc8b6","#3568bc"].map((color,i)=>{
              const layer = 2-i;
              const y = 92 + i*43;
              return <motion.g key={layer} initial={false} transition={soft}
                animate={{x:step>layer ? 340 : 0, y:step>layer ? -62 : 0,opacity:step>layer ? 0 : 1}}>
                <path d={`M60 ${y} l180 -62 180 62 -180 62Z`} fill={color} stroke="#192a40" strokeWidth="2"/>
                <text x="240" y={y-23} fill={i===2?"white":"#15243b"} fontSize="18" textAnchor="middle">{witness[layer][0]}</text>
              </motion.g>;
            })}
            <motion.g initial={false} transition={snap} animate={{opacity:step===3?1:0}}>
              <circle cx="240" cy="118" r="76" fill="none" stroke="#796437" strokeDasharray="3 6"/>
              <text x="240" y="124" textAnchor="middle" fill="#302818" fontSize="18">What knows?</text>
            </motion.g>
          </>
        )}
      </svg>
      {sea && <label className="flex min-h-11 items-center gap-3 text-sm">Wind
        <input className="h-11 min-w-0 flex-1" style={{accentColor:accentPrimary}} type="range"
          value={wind} onChange={e=>setWind(Number(e.target.value))}/>
        <span className="w-12 tabular-nums">{wind}%</span>
      </label>}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {steps.map(([name],i)=><motion.button key={name} type="button" aria-pressed={step===i}
          onClick={()=>setStep(i)} whileTap={still?undefined:{scale:.96}} transition={snap}
          className="min-h-11 rounded-lg border border-current/30 px-1 text-sm aria-pressed:font-bold"
          style={step===i?{boxShadow:`inset 0 -3px ${accentPrimary}`}:undefined}>{name}</motion.button>)}
      </div>
      <figcaption aria-live="polite" className="mt-4 text-base leading-relaxed">{steps[step][1]}</figcaption>
      <button type="button" className="mt-2 min-h-11 px-1 text-sm font-semibold underline underline-offset-4"
        onClick={()=>{setStep((step+1)%4);if(step===3)setWind(40);}}>
        {step===3?"Start over":sea?"Next dissolution →":"Peel back a layer →"}
      </button>
    </figure>
  );
}

export default function DialogueBlock({block}:{block:Dialogue}) {
  if(block.type==="ashtavakraDiagram") return <Diagram sea={block.variant==="ocean"}/>;
  return (
    <figure className="mx-auto max-w-[680px] border-y border-current/25 py-6">
      <figcaption className="mb-4 font-mono text-sm font-bold">{block.speaker} · Aṣṭāvakragītā {block.ref}</figcaption>
      <p lang="sa" className="text-xl leading-relaxed sm:text-2xl">{block.line1}<br/>{block.line2}</p>
      <p lang="sa-Latn" className="mt-3 text-sm italic leading-relaxed opacity-90">{block.iast}</p>
      <blockquote className="my-5 font-serif text-2xl leading-snug">{block.translation}</blockquote>
      <p className="text-sm leading-relaxed">{block.note}</p>
    </figure>
  );
}

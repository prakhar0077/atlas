"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ImprintSlide } from "@/types/books";
import { EASE_OUT, SPRING_SNAPPY, SPRING_SOFT } from "@/lib/motion";

interface ImprintVisualStageProps {
  visual?: ImprintSlide["visual"];
  accentColor: string;
  reduceMotion?: boolean;
  darkMode?: boolean;
  /** When false, all infinite/looping animations pause to save battery offscreen. */
  isActive?: boolean;
}

export function ImprintVisualStage({
  visual,
  accentColor,
  reduceMotion = false,
  darkMode = false,
  isActive = true,
}: ImprintVisualStageProps) {
  const [inView, setInView] = useState(false);
  const shouldLoop = isActive && inView && !reduceMotion;

  const viewportProps = {
    amount: 0.4 as const,
  };

  if (!visual) {
    return (
      <motion.div
        viewport={viewportProps}
        onViewportEnter={() => setInView(true)}
        onViewportLeave={() => setInView(false)}
        className="relative flex h-full w-full items-center justify-center"
      >
        <motion.div
          animate={shouldLoop ? { scale: [1, 1.06, 1] } : { scale: 1 }}
          transition={
            shouldLoop
              ? { duration: 6, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.25, ease: EASE_OUT }
          }
          className="h-32 w-32 rounded-full opacity-25 blur-2xl"
          style={{ backgroundColor: accentColor }}
        />
      </motion.div>
    );
  }

  // 1. Split Metaphor (Charma-Drishti vs Atma-Drishti)
  if (visual.kind === "split-metaphor") {
    const leftLabel = visual.labels?.find((l) => l.side === "left");
    const rightLabel = visual.labels?.find((l) => l.side === "right");

    return (
      <motion.div
        viewport={viewportProps}
        onViewportEnter={() => setInView(true)}
        onViewportLeave={() => setInView(false)}
        className="relative flex h-full w-full items-center justify-center px-4 py-4"
      >
        <svg
          viewBox="0 0 360 220"
          className="h-full w-full max-w-[380px] overflow-visible lg:max-w-[620px]"
          role="img"
          aria-label="Split metaphor diagram"
        >
          {/* Left chamber: Surface / Skin vision */}
          <motion.rect
            x="18"
            y="28"
            width="138"
            height="148"
            rx="16"
            fill={darkMode ? "rgba(180,83,9,0.18)" : "rgba(254,243,199,0.85)"}
            stroke="#D97706"
            strokeWidth="2"
            strokeDasharray="6 4"
            initial={reduceMotion ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
          />
          {/* Jagged / crooked shell icon on left */}
          <motion.path
            d="M52 108 L70 72 L92 100 L114 66 L128 118 L86 138 Z"
            fill="none"
            stroke="#B45309"
            strokeWidth="2.5"
            strokeLinejoin="round"
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.0, ease: EASE_OUT }}
          />
          <circle cx="88" cy="100" r="8" fill="#D97706" opacity="0.28" />

          {/* Connecting dividing line */}
          <motion.line
            x1="180"
            y1="20"
            x2="180"
            y2="184"
            stroke={darkMode ? "rgba(255,255,255,0.2)" : "rgba(15,23,42,0.18)"}
            strokeWidth="1.5"
            strokeDasharray="3 5"
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: EASE_OUT }}
          />
          <motion.circle
            cx="180"
            cy="102"
            r="14"
            fill={darkMode ? "#1E293B" : "#FFFFFF"}
            stroke={accentColor}
            strokeWidth="2"
            initial={reduceMotion ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, ...SPRING_SOFT }}
          />
          <text
            x="180"
            y="106"
            textAnchor="middle"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="700"
            fill={accentColor}
          >
            VS
          </text>

          {/* Right chamber: Luminous Witness */}
          <motion.rect
            x="204"
            y="28"
            width="138"
            height="148"
            rx="16"
            fill={darkMode ? "rgba(15,118,110,0.22)" : "rgba(204,251,241,0.7)"}
            stroke="#0F766E"
            strokeWidth="2"
            initial={reduceMotion ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
          />
          {/* Concentric serene circles */}
          {[42, 28, 14].map((r, i) => (
            <motion.circle
              key={r}
              cx="273"
              cy="102"
              r={r}
              fill="none"
              stroke="#0F766E"
              strokeWidth={i === 2 ? "2.5" : "1.5"}
              opacity={i === 2 ? 1 : 0.45 + i * 0.15}
              initial={reduceMotion ? false : { scale: 0.4, opacity: 0 }}
              animate={
                shouldLoop
                  ? { scale: [1, 1.07, 1], opacity: i === 2 ? 1 : 0.55 }
                  : { scale: 1, opacity: i === 2 ? 1 : 0.55 }
              }
              transition={
                shouldLoop
                  ? {
                      scale: { duration: 4 + i, repeat: Infinity, ease: "easeInOut" },
                      opacity: { duration: 0.65, delay: 0.2 + i * 0.12, ease: EASE_OUT },
                    }
                  : { duration: 0.35, ease: EASE_OUT }
              }
            />
          ))}
          <circle cx="273" cy="102" r="5" fill="#F59E0B" />

          {/* Floating crisp bottom labels */}
          {leftLabel && (
            <foreignObject x="8" y="182" width="160" height="34">
              <div className="flex justify-center">
                <span
                  className="inline-block rounded-md border px-2 py-0.5 text-[10px] font-semibold leading-tight text-center shadow-sm"
                  style={{
                    backgroundColor: darkMode ? "#1E1B18" : "#FFFBEB",
                    borderColor: "#D97706",
                    color: darkMode ? "#FCD34D" : "#92400E",
                  }}
                >
                  {leftLabel.text}
                </span>
              </div>
            </foreignObject>
          )}
          {rightLabel && (
            <foreignObject x="192" y="182" width="160" height="34">
              <div className="flex justify-center">
                <span
                  className="inline-block rounded-md border px-2 py-0.5 text-[10px] font-semibold leading-tight text-center shadow-sm"
                  style={{
                    backgroundColor: darkMode ? "#0B2421" : "#F0FDFA",
                    borderColor: "#0F766E",
                    color: darkMode ? "#5EEAD4" : "#115E59",
                  }}
                >
                  {rightLabel.text}
                </span>
              </div>
            </foreignObject>
          )}
        </svg>
      </motion.div>
    );
  }

  // 2. Animated SVG Diagram (Witness vs Mind, Rope & Snake, or Temple Space)
  if (visual.kind === "animated-svg-diagram") {
    if (visual.diagramVariant === "temple-space") {
      // 01 temple-space: Draw amber walls around "Inside". Tilt one wall, then open both.
      // A single teal grid spans "Inside" and "Outside" without bending.
      return (
        <motion.div
          viewport={viewportProps}
          onViewportEnter={() => setInView(true)}
          onViewportLeave={() => setInView(false)}
          className="relative flex h-full w-full items-center justify-center px-3 py-2"
        >
          <svg
            viewBox="0 0 320 220"
            className="h-full w-full max-w-[360px] overflow-visible lg:max-w-[620px]"
            role="img"
            aria-label="Temple walls bending and opening while space remains unchanged"
          >
            {/* Unbroken Teal Space Grid (spanning Inside & Outside continuously) */}
            <g
              stroke="#14B8A6"
              strokeWidth="0.9"
              strokeOpacity={darkMode ? 0.34 : 0.38}
            >
              {[40, 76, 112, 148, 184].map((y) => (
                <line key={`h-${y}`} x1="20" y1={y} x2="300" y2={y} />
              ))}
              {[40, 80, 120, 160, 200, 240, 280].map((x) => (
                <line key={`v-${x}`} x1={x} y1="24" x2={x} y2="196" />
              ))}
            </g>

            {/* Space Labels */}
            <text
              x="54"
              y="112"
              textAnchor="middle"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="700"
              fill={darkMode ? "#94A3B8" : "#64748B"}
            >
              OUTSIDE
            </text>
            <text
              x="266"
              y="112"
              textAnchor="middle"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="700"
              fill={darkMode ? "#94A3B8" : "#64748B"}
            >
              OUTSIDE
            </text>
            <text
              x="160"
              y="116"
              textAnchor="middle"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="700"
              fill={darkMode ? "#5EEAD4" : "#0F766E"}
            >
              INSIDE
            </text>

            {/* Left Amber Temple Wall — tilts slightly then opens outward */}
            <motion.g
              style={{ transformOrigin: "110px 164px" }}
              initial={reduceMotion ? { rotate: -58, opacity: 0.35 } : { rotate: 0, opacity: 1 }}
              animate={
                shouldLoop
                  ? { rotate: [0, 12, -58, -58, 0], opacity: [1, 1, 0.38, 0.38, 1] }
                  : { rotate: -58, opacity: 0.35 }
              }
              transition={
                shouldLoop
                  ? {
                      duration: 7,
                      times: [0, 0.25, 0.58, 0.86, 1],
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  : { duration: 0.35, ease: EASE_OUT }
              }
            >
              <line
                x1="110"
                y1="164"
                x2="110"
                y2="68"
                stroke="#F59E0B"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Right Amber Temple Wall — opens outward */}
            <motion.g
              style={{ transformOrigin: "210px 164px" }}
              initial={reduceMotion ? { rotate: 58, opacity: 0.35 } : { rotate: 0, opacity: 1 }}
              animate={
                shouldLoop
                  ? { rotate: [0, 0, 58, 58, 0], opacity: [1, 1, 0.38, 0.38, 1] }
                  : { rotate: 58, opacity: 0.35 }
              }
              transition={
                shouldLoop
                  ? {
                      duration: 7,
                      times: [0, 0.25, 0.58, 0.86, 1],
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  : { duration: 0.35, ease: EASE_OUT }
              }
            >
              <line
                x1="210"
                y1="164"
                x2="210"
                y2="68"
                stroke="#F59E0B"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Amber Temple Roof Arch — lifts & fades gently when walls open */}
            <motion.path
              d="M100 68 L160 32 L220 68"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
              initial={reduceMotion ? { y: -14, opacity: 0.25 } : { y: 0, opacity: 1 }}
              animate={
                shouldLoop
                  ? { y: [0, 0, -14, -14, 0], opacity: [1, 1, 0.22, 0.22, 1] }
                  : { y: -14, opacity: 0.25 }
              }
              transition={
                shouldLoop
                  ? {
                      duration: 7,
                      times: [0, 0.25, 0.58, 0.86, 1],
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  : { duration: 0.35, ease: EASE_OUT }
              }
            />

            {/* Amber Base Floor */}
            <line
              x1="102"
              y1="164"
              x2="218"
              y2="164"
              stroke="#F59E0B"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Subtle Unmoving Center Dot */}
            <motion.circle
              cx="160"
              cy="100"
              r="3.5"
              fill="#14B8A6"
              animate={
                shouldLoop
                  ? { scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }
                  : { scale: 1, opacity: 0.85 }
              }
              transition={
                shouldLoop
                  ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25, ease: EASE_OUT }
              }
            />

            {/* Bottom Caption */}
            <text
              x="160"
              y="212"
              textAnchor="middle"
              fontSize="10"
              fontFamily="serif"
              fontWeight="700"
              fill={darkMode ? "#5EEAD4" : "#0F766E"}
            >
              Walls tilt and fall — the space never bends
            </text>
          </svg>
        </motion.div>
      );
    }

    if (visual.diagramVariant === "rope-and-snake") {
      return (
        <motion.div
          viewport={viewportProps}
          onViewportEnter={() => setInView(true)}
          onViewportLeave={() => setInView(false)}
          className="relative flex h-full w-full items-center justify-center px-3 py-3"
        >
          <svg
            viewBox="0 0 380 230"
            className="h-full w-full max-w-[390px] overflow-visible lg:max-w-[620px]"
            role="img"
            aria-label="Rope and Snake flashlight metaphor diagram"
          >
            {/* Dark Shadow Half (Ignorance / Overthinking) */}
            <rect
              x="16"
              y="22"
              width="174"
              height="172"
              rx="14"
              fill={darkMode ? "rgba(15,23,42,0.85)" : "rgba(30,41,59,0.92)"}
            />
            {/* Coiled Snake Shadow Silhouette */}
            <motion.path
              d="M72 152 C52 146, 56 118, 86 114 C112 110, 122 92, 110 74 C102 62, 122 54, 134 66 C140 72, 130 82, 122 76"
              fill="none"
              stroke="#EF4444"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="6 4"
              initial={reduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
            <motion.circle
              cx="126"
              cy="65"
              r="3"
              fill="#FCA5A5"
              animate={shouldLoop ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.85 }}
              transition={
                shouldLoop
                  ? { duration: 1.8, repeat: Infinity }
                  : { duration: 0.2, ease: EASE_OUT }
              }
            />
            <text
              x="103"
              y="174"
              textAnchor="middle"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="700"
              fill="#FCA5A5"
            >
              DARKNESS · &ldquo;SNAKE&rdquo;
            </text>

            {/* Warm Lantern Light Half (Clarity / Sakshi) */}
            <rect
              x="190"
              y="22"
              width="174"
              height="172"
              rx="14"
              fill={darkMode ? "rgba(15,118,110,0.22)" : "rgba(254,249,195,0.9)"}
              stroke="#0F766E"
              strokeWidth="1.5"
            />
            {/* Flashlight Cone */}
            <motion.polygon
              points="280,44 212,158 348,158"
              fill={darkMode ? "rgba(251,191,36,0.16)" : "rgba(251,191,36,0.3)"}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
            <circle cx="280" cy="44" r="6" fill="#F59E0B" />
            <motion.circle
              cx="280"
              cy="44"
              r="11"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1.5"
              animate={
                shouldLoop
                  ? { scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }
                  : { scale: 1, opacity: 0.6 }
              }
              transition={
                shouldLoop
                  ? { duration: 2.5, repeat: Infinity }
                  : { duration: 0.25, ease: EASE_OUT }
              }
            />
            {/* Simple Harmless Rope Coil */}
            <motion.path
              d="M236 144 C252 126, 294 128, 306 142 C314 152, 266 160, 250 148 C242 142, 262 132, 292 138"
              fill="none"
              stroke="#0F766E"
              strokeWidth="5.5"
              strokeLinecap="round"
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.5, duration: 1.1, ease: "easeInOut" }}
            />
            <text
              x="277"
              y="174"
              textAnchor="middle"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="700"
              fill={darkMode ? "#5EEAD4" : "#0F766E"}
            >
              LIGHT · JUST ROPE
            </text>

            {/* Center Divider Badge */}
            <motion.circle
              cx="190"
              cy="108"
              r="17"
              fill={darkMode ? "#171A1F" : "#FFFFFF"}
              stroke={accentColor}
              strokeWidth="2"
              initial={reduceMotion ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, ...SPRING_SOFT }}
            />
            <text
              x="190"
              y="112"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill={accentColor}
            >
              →
            </text>

            {/* Bottom Takeaway Pill */}
            <rect
              x="76"
              y="202"
              width="228"
              height="22"
              rx="11"
              fill={darkMode ? "#1E293B" : "#F0FDFA"}
              stroke="#0F766E"
              strokeWidth="1.2"
            />
            <text
              x="190"
              y="216"
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="serif"
              fontWeight="700"
              fill={darkMode ? "#5EEAD4" : "#115E59"}
            >
              Don&apos;t fight the snake — switch on the Witness
            </text>
          </svg>
        </motion.div>
      );
    }

    const leftLabel = visual.labels?.find((l) => l.side === "left");
    const rightLabel = visual.labels?.find((l) => l.side === "right");

    return (
      <motion.div
        viewport={viewportProps}
        onViewportEnter={() => setInView(true)}
        onViewportLeave={() => setInView(false)}
        className="relative flex h-full w-full items-center justify-center px-3 py-3"
      >
        <svg
          viewBox="0 0 380 230"
          className="h-full w-full max-w-[390px] overflow-visible lg:max-w-[620px]"
          role="img"
          aria-label="Witness vs Passing Thoughts diagram"
        >
          {/* Outer Luminous Screen / Field (Sakshi) */}
          <motion.ellipse
            cx="190"
            cy="115"
            rx="108"
            ry="88"
            fill={darkMode ? "rgba(20,184,166,0.12)" : "rgba(204,251,241,0.55)"}
            stroke="#0F766E"
            strokeWidth="2"
            initial={reduceMotion ? false : { scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
          />

          {/* Orbiting inner wave paths representing thoughts */}
          <motion.path
            d="M115 110 C135 60, 215 62, 248 110 C272 145, 195 178, 150 155 C120 140, 108 125, 115 110 Z"
            fill="none"
            stroke="#D97706"
            strokeWidth="2"
            strokeDasharray="5 4"
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* Thought spark bursts */}
          {[
            { cx: 145, cy: 86, label: "joy" },
            { cx: 222, cy: 96, label: "fear" },
            { cx: 170, cy: 148, label: "doubt" },
          ].map((node, idx) => (
            <motion.g
              key={node.label}
              animate={
                shouldLoop
                  ? { y: [0, idx % 2 === 0 ? -5 : 5, 0] }
                  : { y: 0 }
              }
              transition={
                shouldLoop
                  ? { duration: 3.5 + idx * 0.6, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25, ease: EASE_OUT }
              }
            >
              <circle cx={node.cx} cy={node.cy} r="16" fill="#F59E0B" opacity="0.22" />
              <circle cx={node.cx} cy={node.cy} r="5.5" fill="#D97706" />
              <text
                x={node.cx}
                y={node.cy - 10}
                textAnchor="middle"
                fontSize="9"
                fontFamily="monospace"
                fontWeight="700"
                fill={darkMode ? "#FDE68A" : "#92400E"}
              >
                {node.label}
              </text>
            </motion.g>
          ))}

          {/* Still Center Point: Sakshi */}
          <motion.circle
            cx="190"
            cy="115"
            r="14"
            fill="#0F766E"
            initial={reduceMotion ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, ...SPRING_SNAPPY }}
          />
          <motion.circle
            cx="190"
            cy="115"
            r="22"
            fill="none"
            stroke="#0F766E"
            strokeWidth="1.5"
            animate={
              shouldLoop
                ? { scale: [1, 1.35, 1], opacity: [0.65, 0, 0.65] }
                : { scale: 1, opacity: 0.45 }
            }
            transition={
              shouldLoop
                ? { duration: 3, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.25, ease: EASE_OUT }
            }
          />
          <circle cx="190" cy="115" r="4" fill="#FEF3C7" />

          {/* Callout Pointer Lines (Imprint Style!) */}
          <motion.line
            x1="145"
            y1="86"
            x2="66"
            y2="52"
            stroke="#D97706"
            strokeWidth="1.5"
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          />
          <circle cx="66" cy="52" r="3" fill="#D97706" />
          <motion.text
            x="64"
            y="42"
            textAnchor="middle"
            fontSize="11"
            fontFamily="serif"
            fontWeight="700"
            fill={darkMode ? "#FCD34D" : "#92400E"}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {leftLabel?.text ?? "Passing Thoughts"}
          </motion.text>

          <motion.line
            x1="204"
            y1="115"
            x2="314"
            y2="162"
            stroke="#0F766E"
            strokeWidth="1.5"
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.65, duration: 0.5 }}
          />
          <circle cx="314" cy="162" r="3" fill="#0F766E" />
          <motion.text
            x="312"
            y="180"
            textAnchor="middle"
            fontSize="11"
            fontFamily="serif"
            fontWeight="700"
            fill={darkMode ? "#5EEAD4" : "#0F766E"}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
          >
            {rightLabel?.text ?? "Witness (Sakshi)"}
          </motion.text>

          {/* Base Pill */}
          <rect
            x="130"
            y="196"
            width="120"
            height="24"
            rx="6"
            fill={darkMode ? "#1E293B" : "#FEF3C7"}
            stroke="#D97706"
            strokeWidth="1.2"
          />
          <text
            x="190"
            y="212"
            textAnchor="middle"
            fontSize="10"
            fontFamily="serif"
            fontWeight="700"
            fill={darkMode ? "#FDE68A" : "#78350F"}
          >
            Untouched Awareness
          </text>
        </svg>
      </motion.div>
    );
  }

  // 3. Sanskrit Verse Poster Card
  if (visual.kind === "sanskrit-verse") {
    return (
      <motion.div
        viewport={viewportProps}
        onViewportEnter={() => setInView(true)}
        onViewportLeave={() => setInView(false)}
        className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          animate={
            shouldLoop
              ? { scale: [1, 1.1, 1], opacity: [0.18, 0.28, 0.18] }
              : { scale: 1, opacity: 0.2 }
          }
          transition={
            shouldLoop
              ? { duration: 6, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.3, ease: EASE_OUT }
          }
          className="absolute h-44 w-44 rounded-full blur-2xl"
          style={{ backgroundColor: accentColor }}
        />
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="relative whitespace-pre-line font-serif text-xl sm:text-2xl font-semibold leading-relaxed tracking-wide max-w-md"
          style={{ color: darkMode ? "#99F6E4" : "#0F766E" }}
        >
          {visual.sanskritText}
        </motion.p>
        <div
          className="relative my-4 h-px w-16"
          style={{ backgroundColor: accentColor, opacity: 0.45 }}
        />
        <motion.p
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.45, ease: EASE_OUT }}
          className={`relative whitespace-pre-line font-serif italic text-xs sm:text-sm max-w-md leading-relaxed ${
            darkMode ? "text-zinc-300" : "text-slate-600"
          }`}
        >
          {visual.transliteration}
        </motion.p>
      </motion.div>
    );
  }

  // 4. Generated Art floating cleanly on the open canvas (zero boxy cutout!)
  return (
    <motion.div
      viewport={viewportProps}
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
      className="relative flex h-full w-full items-center justify-center"
    >
      {visual.imageUrl && (
        <motion.img
          src={visual.imageUrl}
          alt=""
          initial={reduceMotion ? false : { opacity: 0.9, scale: 0.98 }}
          animate={
            shouldLoop
              ? { opacity: 1, scale: [1, 1.03, 1] }
              : { opacity: 1, scale: 1 }
          }
          transition={
            shouldLoop
              ? {
                  opacity: { duration: 0.4, ease: EASE_OUT },
                  scale: { duration: 14, repeat: Infinity, ease: "easeInOut" },
                }
              : { duration: 0.3, ease: EASE_OUT }
          }
          className="h-full max-h-[36dvh] lg:max-h-[64dvh] w-auto max-w-full rounded-2xl object-contain"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 96% 96% at 50% 50%, black 72%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 96% 96% at 50% 50%, black 72%, transparent 100%)",
          }}
        />
      )}
    </motion.div>
  );
}

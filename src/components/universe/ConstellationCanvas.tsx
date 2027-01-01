"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Crosshair,
  Minus,
  Plus,
} from "lucide-react";
import { Course, LearningProgressState, Module } from "@/types/curriculum";
import { getModuleStats } from "@/lib/curriculum";

interface ConstellationCanvasProps {
  courses: Course[];
  progress: LearningProgressState;
  onSelectModule: (course: Course, mod: Module) => void;
}

interface StarParticle {
  x: number; // normalized 0..1
  y: number; // normalized 0..1
  r: number;
  depth: number; // 0.12 | 0.28 | 0.48
  phase: number;
  speed: number;
  color: string;
}

interface ConstellationLayout {
  course: Course;
  cx: number;
  cy: number;
  orbitRadius: number;
  modulePositions: Array<{
    mod: Module;
    x: number; // world coord
    y: number; // world coord
    starSeed: number;
  }>;
  ambientStars: Array<{ dx: number; dy: number; r: number; alpha: number }>;
}

const MIN_SCALE = 0.72;
const MAX_SCALE = 2.6;
const REVEAL_THRESHOLD = 1.38;
const FOCUS_SCALE = 1.88;

// Portrait-first balanced world coordinates so all 3 active constellations frame cleanly on 390px phones
const COURSE_ANCHORS: Record<string, { x: number; y: number }> = {
  "indian-politics": { x: -82, y: -125 },
  "design-thinking": { x: 75, y: -18 },
  "forging-kurukshetra": { x: -24, y: 128 },
  psychology: { x: 112, y: -195 },
  philosophy: { x: -145, y: 38 },
  economics: { x: -102, y: 218 },
  strategy: { x: 122, y: 185 },
};

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function seededRand(seed: number) {
  const s = Math.sin(seed * 91.3458) * 47453.5453;
  return s - Math.floor(s);
}

function hexToRgba(hex: string, alpha: number) {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return `rgba(255,255,255,${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

export function ConstellationCanvas({
  courses,
  progress,
  onSelectModule,
}: ConstellationCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayLayerRef = useRef<HTMLDivElement>(null);

  // Camera state lives purely in refs for locked 60/120fps touch panning & pinch-zooming
  const camRef = useRef({
    x: 0,
    y: 0,
    scale: 0.96,
    targetX: 0,
    targetY: 0,
    targetScale: 0.96,
    animating: false,
    vx: 0,
    vy: 0,
  });

  // Active pointers for native multi-touch pan & pinch
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const gestureRef = useRef({
    dragging: false,
    didMove: false,
    lastCenterX: 0,
    lastCenterY: 0,
    lastPinchDist: 0,
    lastTime: 0,
  });

  // Lightweight React state updated ONLY on threshold/settlement changes
  const [isZoomedIn, setIsZoomedIn] = useState(false);
  const [focusedCourseId, setFocusedCourseId] = useState<string | null>(null);
  const [sliderScale, setSliderScale] = useState(0.96);
  const [comingSoonToast, setComingSoonToast] = useState<string | null>(null);
  const lastModeRef = useRef(false);
  const lastSliderEmitRef = useRef(0);
  const sliderScaleRef = useRef(0.96);

  // Build deterministic constellation layouts & module capsule positions
  const [mapWidth, setMapWidth] = useState(390);
  const layouts = useMemo<ConstellationLayout[]>(() => {
    return courses.map((course, cIdx) => {
      const point = COURSE_ANCHORS[course.id] ?? course.islandPosition;
      // Spread centers without stretching module orbits or tap targets.
      const spread = clamp((mapWidth - 390) / 410 + 1, 0.75, 4);
      const anchor = { x: point.x * spread, y: point.y };
      const count = course.modules.length;
      const orbitBase = count <= 1 ? 0 : count <= 5 ? 64 : 78;

      const modulePositions = course.modules.map((mod, mIdx) => {
        if (count === 1) {
          return { mod, x: anchor.x, y: anchor.y - 38, starSeed: cIdx * 31 + mIdx };
        }
        // Organic non-overlapping staggered elliptical spiral so capsules read crisply horizontally
        const angle = (mIdx / count) * Math.PI * 2 - Math.PI / 2 + (cIdx % 2 === 0 ? 0.25 : -0.18);
        const radiusX = orbitBase * (mIdx % 2 === 0 ? 1.18 : 0.88) + (count >= 6 ? 10 : 0);
        const radiusY = orbitBase * (mIdx % 2 === 0 ? 0.78 : 1.05);
        return {
          mod,
          x: anchor.x + Math.cos(angle) * radiusX,
          y: anchor.y + Math.sin(angle) * radiusY,
          starSeed: cIdx * 37 + mIdx * 13,
        };
      });

      const ambientStars = Array.from({ length: course.status === "active" ? 9 : 4 }).map(
        (_, i) => {
          const seed = cIdx * 97 + i * 19;
          const a = seededRand(seed) * Math.PI * 2;
          const d = 18 + seededRand(seed + 1) * (course.status === "active" ? 68 : 42);
          return {
            dx: Math.cos(a) * d,
            dy: Math.sin(a) * d,
            r: 0.7 + seededRand(seed + 2) * 1.4,
            alpha: 0.25 + seededRand(seed + 3) * 0.55,
          };
        }
      );

      return {
        course,
        cx: anchor.x,
        cy: anchor.y,
        orbitRadius: orbitBase,
        modulePositions,
        ambientStars,
      };
    });
  }, [courses, mapWidth]);

  // Pre-compute deep space background stars once
  const bgStars = useMemo<StarParticle[]>(() => {
    const palette = ["#FFFFFF", "#E0ECFF", "#FEF3C7", "#C7D2FE", "#BAE6FD"];
    return Array.from({ length: 190 }).map((_, i) => {
      const layerRand = seededRand(i * 7 + 1);
      const depth = layerRand < 0.55 ? 0.12 : layerRand < 0.85 ? 0.28 : 0.48;
      return {
        x: seededRand(i * 11 + 3),
        y: seededRand(i * 17 + 5),
        r: depth === 0.12 ? 0.65 + seededRand(i) * 0.65 : depth === 0.28 ? 0.9 + seededRand(i) * 0.8 : 1.2 + seededRand(i) * 1.0,
        depth,
        phase: seededRand(i * 23 + 9) * Math.PI * 2,
        speed: 0.5 + seededRand(i * 29 + 11) * 1.4,
        color: palette[i % palette.length],
      };
    });
  }, []);

  // Compute nearest active constellation when zoomed in
  const findNearestActiveCourse = useCallback(
    (camX: number, camY: number, camScale: number): string | null => {
      const worldCenterX = -camX / camScale;
      const worldCenterY = -camY / camScale;
      let bestId: string | null = null;
      let bestDist = Infinity;
      for (const l of layouts) {
        if (l.course.status !== "active") continue;
        const d = Math.hypot(l.cx - worldCenterX, l.cy - worldCenterY);
        if (d < bestDist) {
          bestDist = d;
          bestId = l.course.id;
        }
      }
      return bestId;
    },
    [layouts]
  );

  // Sync initial scale for phone / tablet / desktop
  useEffect(() => {
    if (typeof window === "undefined") return;
    const w = window.innerWidth;
    const initialScale = w < 460 ? 0.92 : w < 900 ? 1.02 : 1.08;
    const cam = camRef.current;
    cam.scale = initialScale;
    cam.targetScale = initialScale;
    cam.x = 0;
    cam.y = 0;
    cam.targetX = 0;
    cam.targetY = 0;
    setSliderScale(initialScale);
  }, []);

  const clampPan = useCallback((x: number, y: number, s: number) => {
    const limitX = 320 * s;
    const limitY = 390 * s;
    return { x: clamp(x, -limitX, limitX), y: clamp(y, -limitY, limitY) };
  }, []);

  const flyTo = useCallback(
    (worldX: number, worldY: number, nextScale: number, focusId: string | null = null) => {
      const clampedScale = clamp(nextScale, MIN_SCALE, MAX_SCALE);
      const p = clampPan(-worldX * clampedScale, -worldY * clampedScale, clampedScale);
      const cam = camRef.current;
      cam.targetX = p.x;
      cam.targetY = p.y;
      cam.targetScale = clampedScale;
      cam.vx = 0;
      cam.vy = 0;
      cam.animating = true;
      setFocusedCourseId(focusId);
    },
    [clampPan]
  );

  const handleReset = useCallback(() => {
    const w = typeof window !== "undefined" ? window.innerWidth : 1024;
    const initialScale = w < 460 ? 0.92 : w < 900 ? 1.02 : 1.08;
    flyTo(0, 0, initialScale, null);
  }, [flyTo]);

  const handleSliderZoom = useCallback(
    (nextScaleRaw: number) => {
      const cam = camRef.current;
      const nextScale = clamp(nextScaleRaw, MIN_SCALE, MAX_SCALE);
      const ratio = nextScale / cam.scale;
      const p = clampPan(cam.x * ratio, cam.y * ratio, nextScale);
      cam.targetX = p.x;
      cam.targetY = p.y;
      cam.targetScale = nextScale;
      cam.vx = 0;
      cam.vy = 0;
      cam.animating = true;
      setSliderScale(nextScale);
      sliderScaleRef.current = nextScale;
    },
    [clampPan]
  );

  const handleSelectConstellation = useCallback(
    (layout: ConstellationLayout) => {
      if (gestureRef.current.didMove) return;
      if (layout.course.status !== "active") {
        setComingSoonToast(`${layout.course.shortTitle} constellation — arriving soon`);
        return;
      }
      // Zoom smoothly into this constellation cluster and reveal capsules!
      const isPhone = typeof window !== "undefined" && window.innerWidth < 520;
      const targetS = layout.course.modules.length <= 1 ? (isPhone ? 1.65 : 1.85) : isPhone ? 1.62 : FOCUS_SCALE;
      flyTo(layout.cx, layout.cy, targetS, layout.course.id);
    },
    [flyTo]
  );

  useEffect(() => {
    if (!comingSoonToast) return;
    const t = setTimeout(() => setComingSoonToast(null), 2200);
    return () => clearTimeout(t);
  }, [comingSoonToast]);

  // Main 60fps Canvas Render Loop + Direct GPU Transform Sync
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = container.clientWidth;
    let height = container.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth;
      setMapWidth(width);
      height = container.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const renderFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      const cam = camRef.current;

      // 1. Update smooth inertial physics or fly-to easing
      if (cam.animating) {
        const ease = 0.14;
        const dx = cam.targetX - cam.x;
        const dy = cam.targetY - cam.y;
        const ds = cam.targetScale - cam.scale;
        cam.x += dx * ease;
        cam.y += dy * ease;
        cam.scale += ds * ease;
        if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2 && Math.abs(ds) < 0.002) {
          cam.x = cam.targetX;
          cam.y = cam.targetY;
          cam.scale = cam.targetScale;
          cam.animating = false;
        }
      } else if (!gestureRef.current.dragging && (Math.abs(cam.vx) > 0.05 || Math.abs(cam.vy) > 0.05)) {
        const p = clampPan(cam.x + cam.vx, cam.y + cam.vy, cam.scale);
        cam.x = p.x;
        cam.y = p.y;
        cam.vx *= 0.92;
        cam.vy *= 0.92;
      }

      // 2. Apply GPU-composited transform DIRECTLY to HTML overlay layer (zero React re-renders!)
      if (overlayLayerRef.current) {
        overlayLayerRef.current.style.transform = `translate3d(${cam.x.toFixed(2)}px, ${cam.y.toFixed(2)}px, 0) scale(${cam.scale.toFixed(4)})`;
      }

      // 3. Emit React state only when crossing zoom threshold or periodically for slider UI
      const zoomed = cam.scale >= REVEAL_THRESHOLD;
      if (zoomed !== lastModeRef.current) {
        lastModeRef.current = zoomed;
        setIsZoomedIn(zoomed);
        if (!zoomed) {
          setFocusedCourseId(null);
        } else {
          setFocusedCourseId((prev) => prev ?? findNearestActiveCourse(cam.x, cam.y, cam.scale));
        }
      }
      if (timeMs - lastSliderEmitRef.current > 90 && Math.abs(cam.scale - sliderScaleRef.current) > 0.025) {
        lastSliderEmitRef.current = timeMs;
        sliderScaleRef.current = cam.scale;
        setSliderScale(cam.scale);
      }

      // 4. Draw Deep Obsidian Space Sky
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.42,
        20,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85
      );
      bgGrad.addColorStop(0, "#0A1020");
      bgGrad.addColorStop(0.52, "#050811");
      bgGrad.addColorStop(1, "#020307");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle diagonal Milky Way stardust veil
      ctx.save();
      ctx.translate(width * 0.5 + cam.x * 0.05, height * 0.5 + cam.y * 0.05);
      ctx.rotate(-0.42);
      const bandGrad = ctx.createLinearGradient(0, -180, 0, 180);
      bandGrad.addColorStop(0, "rgba(148,163,184,0)");
      bandGrad.addColorStop(0.5, "rgba(148,163,184,0.045)");
      bandGrad.addColorStop(1, "rgba(148,163,184,0)");
      ctx.fillStyle = bandGrad;
      ctx.fillRect(-width, -180, width * 2, 360);
      ctx.restore();

      // 5. Draw 3-Layer Parallax Twinkling Background Stars
      for (let i = 0; i < bgStars.length; i++) {
        const s = bgStars[i];
        const px = ((s.x * width + cam.x * s.depth) % width + width) % width;
        const py = ((s.y * height + cam.y * s.depth) % height + height) % height;
        const twinkle = 0.4 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.globalAlpha = twinkle * (s.depth === 0.12 ? 0.55 : s.depth === 0.28 ? 0.78 : 0.95);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 6. World Space Constellation Nebulae, Orbits, Links & Core Stars
      ctx.save();
      ctx.translate(width * 0.5 + cam.x, height * 0.5 + cam.y);
      ctx.scale(cam.scale, cam.scale);

      const revealMix = clamp((cam.scale - 1.15) / (REVEAL_THRESHOLD + 0.22 - 1.15), 0, 1);

      // Faint inter-galactic bridge lines connecting the 3 active star systems
      const activeLayouts = layouts.filter((l) => l.course.status === "active");
      ctx.strokeStyle = "rgba(148, 163, 184, 0.11)";
      ctx.lineWidth = 1 / Math.max(0.8, cam.scale);
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      for (let i = 0; i < activeLayouts.length; i++) {
        const a = activeLayouts[i];
        const b = activeLayouts[(i + 1) % activeLayouts.length];
        ctx.moveTo(a.cx, a.cy);
        ctx.lineTo(b.cx, b.cy);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      for (const layout of layouts) {
        const isActive = layout.course.status === "active";
        const color = layout.course.accent.primary;

        // Soft glowing nebula bloom
        const nebulaR = isActive ? 105 + revealMix * 38 : 62;
        const neb = ctx.createRadialGradient(layout.cx, layout.cy, 4, layout.cx, layout.cy, nebulaR);
        neb.addColorStop(0, hexToRgba(color, isActive ? 0.28 : 0.08));
        neb.addColorStop(0.45, hexToRgba(color, isActive ? 0.09 : 0.025));
        neb.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = neb;
        ctx.beginPath();
        ctx.arc(layout.cx, layout.cy, nebulaR, 0, Math.PI * 2);
        ctx.fill();

        // Ambient cluster starlight dust
        for (const st of layout.ambientStars) {
          ctx.fillStyle = hexToRgba(color, isActive ? st.alpha : st.alpha * 0.35);
          ctx.beginPath();
          ctx.arc(layout.cx + st.dx, layout.cy + st.dy, st.r, 0, Math.PI * 2);
          ctx.fill();
        }

        if (isActive) {
          // Subtle rotating dotted orbital ring (Wish Star / Astra aesthetic)
          const ringR = layout.orbitRadius * (0.45 + revealMix * 0.55) || 28;
          ctx.save();
          ctx.translate(layout.cx, layout.cy);
          ctx.rotate(t * 0.06 + layout.cx * 0.01);
          ctx.strokeStyle = hexToRgba(color, 0.25 + revealMix * 0.14);
          ctx.lineWidth = 0.9 / Math.max(0.8, cam.scale);
          ctx.setLineDash([2, 6]);
          ctx.beginPath();
          ctx.ellipse(0, 0, ringR, ringR * 0.72, 0.25, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();

          // Constellation lines connecting anchor star to each module star
          ctx.strokeStyle = hexToRgba(color, 0.2 + revealMix * 0.36);
          ctx.lineWidth = 1.05 / Math.max(0.85, cam.scale);
          ctx.beginPath();
          for (const mp of layout.modulePositions) {
            const mx = layout.cx + (mp.x - layout.cx) * (0.34 + revealMix * 0.66);
            const my = layout.cy + (mp.y - layout.cy) * (0.34 + revealMix * 0.66);
            ctx.moveTo(layout.cx, layout.cy);
            ctx.lineTo(mx, my);
          }
          ctx.stroke();

          // Individual module star nodes along the constellation
          for (const mp of layout.modulePositions) {
            const mx = layout.cx + (mp.x - layout.cx) * (0.34 + revealMix * 0.66);
            const my = layout.cy + (mp.y - layout.cy) * (0.34 + revealMix * 0.66);
            const pulse = 1 + 0.18 * Math.sin(t * 2.2 + mp.starSeed);
            const nodeGlow = ctx.createRadialGradient(mx, my, 0, mx, my, 9 * pulse);
            nodeGlow.addColorStop(0, "rgba(255,255,255,0.95)");
            nodeGlow.addColorStop(0.38, hexToRgba(color, 0.55));
            nodeGlow.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = nodeGlow;
            ctx.beginPath();
            ctx.arc(mx, my, 9 * pulse, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#FFFDF7";
            ctx.beginPath();
            ctx.arc(mx, my, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }

          // Central radiant Anchor Star (crisp luminous core!)
          const corePulse = 1 + 0.08 * Math.sin(t * 1.8 + layout.cy * 0.05);
          const coreGlow = ctx.createRadialGradient(layout.cx, layout.cy, 0, layout.cx, layout.cy, 26 * corePulse);
          coreGlow.addColorStop(0, "#FFFFFF");
          coreGlow.addColorStop(0.26, "#FFF7DC");
          coreGlow.addColorStop(0.55, hexToRgba(color, 0.45));
          coreGlow.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = coreGlow;
          ctx.beginPath();
          ctx.arc(layout.cx, layout.cy, 26 * corePulse, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(layout.cx, layout.cy, 6.2 * corePulse, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Distant coming-soon star cluster core
          ctx.fillStyle = hexToRgba(color, 0.52);
          ctx.beginPath();
          ctx.arc(layout.cx, layout.cy, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [layouts, bgStars, clampPan, findNearestActiveCourse]);

  // Native Pointer Events for buttery multi-touch pinch-zoom + inertial flick pan
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-ui-interactive='true']")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const cam = camRef.current;
    cam.animating = false;
    cam.vx = 0;
    cam.vy = 0;

    const pts = Array.from(pointersRef.current.values());
    gestureRef.current.dragging = true;
    gestureRef.current.didMove = false;
    gestureRef.current.lastTime = performance.now();

    if (pts.length === 1) {
      gestureRef.current.lastCenterX = pts[0].x;
      gestureRef.current.lastCenterY = pts[0].y;
      gestureRef.current.lastPinchDist = 0;
    } else if (pts.length >= 2) {
      gestureRef.current.lastCenterX = (pts[0].x + pts[1].x) * 0.5;
      gestureRef.current.lastCenterY = (pts[0].y + pts[1].y) * 0.5;
      gestureRef.current.lastPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const pts = Array.from(pointersRef.current.values());
    const cam = camRef.current;
    const g = gestureRef.current;

    if (pts.length === 1) {
      const dx = pts[0].x - g.lastCenterX;
      const dy = pts[0].y - g.lastCenterY;
      if (Math.hypot(dx, dy) > 2.5) g.didMove = true;

      const p = clampPan(cam.x + dx, cam.y + dy, cam.scale);
      cam.x = p.x;
      cam.y = p.y;
      cam.targetX = p.x;
      cam.targetY = p.y;

      const dt = Math.max(8, performance.now() - g.lastTime);
      cam.vx = (dx / dt) * 14;
      cam.vy = (dy / dt) * 14;

      g.lastCenterX = pts[0].x;
      g.lastCenterY = pts[0].y;
      g.lastTime = performance.now();
    } else if (pts.length >= 2 && containerRef.current) {
      g.didMove = true;
      const cx = (pts[0].x + pts[1].x) * 0.5;
      const cy = (pts[0].y + pts[1].y) * 0.5;
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);

      const dx = cx - g.lastCenterX;
      const dy = cy - g.lastCenterY;

      if (g.lastPinchDist > 8) {
        const rect = containerRef.current.getBoundingClientRect();
        const localX = cx - (rect.left + rect.width * 0.5);
        const localY = cy - (rect.top + rect.height * 0.5);

        const nextScale = clamp(cam.scale * (dist / g.lastPinchDist), MIN_SCALE, MAX_SCALE);
        const worldX = (localX - cam.x) / cam.scale;
        const worldY = (localY - cam.y) / cam.scale;

        const p = clampPan(localX - worldX * nextScale + dx, localY - worldY * nextScale + dy, nextScale);
        cam.x = p.x;
        cam.y = p.y;
        cam.scale = nextScale;
        cam.targetX = p.x;
        cam.targetY = p.y;
        cam.targetScale = nextScale;
      }

      g.lastCenterX = cx;
      g.lastCenterY = cy;
      g.lastPinchDist = dist;
    }
  };

  const onPointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    const pts = Array.from(pointersRef.current.values());
    if (pts.length === 0) {
      gestureRef.current.dragging = false;
      setSliderScale(camRef.current.scale);
      setTimeout(() => {
        gestureRef.current.didMove = false;
      }, 40);
    } else if (pts.length === 1) {
      gestureRef.current.lastCenterX = pts[0].x;
      gestureRef.current.lastCenterY = pts[0].y;
      gestureRef.current.lastPinchDist = 0;
    }
  };

  // Smooth Wheel Zoom on Laptop/Desktop
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const cam = camRef.current;
      cam.animating = false;
      const factor = e.deltaY < 0 ? 1.1 : 0.91;
      const nextScale = clamp(cam.scale * factor, MIN_SCALE, MAX_SCALE);

      const rect = el.getBoundingClientRect();
      const localX = e.clientX - (rect.left + rect.width * 0.5);
      const localY = e.clientY - (rect.top + rect.height * 0.5);
      const worldX = (localX - cam.x) / cam.scale;
      const worldY = (localY - cam.y) / cam.scale;

      const p = clampPan(localX - worldX * nextScale, localY - worldY * nextScale, nextScale);
      cam.x = p.x;
      cam.y = p.y;
      cam.scale = nextScale;
      cam.targetX = p.x;
      cam.targetY = p.y;
      cam.targetScale = nextScale;
      setSliderScale(nextScale);
      sliderScaleRef.current = nextScale;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [clampPan]);

  const focusedCourse = useMemo(
    () => courses.find((c) => c.id === focusedCourseId) ?? null,
    [courses, focusedCourseId]
  );

  // Convert slider value (0..100) <-> scale
  const sliderPercent = ((sliderScale - MIN_SCALE) / (MAX_SCALE - MIN_SCALE)) * 100;

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUpOrCancel}
      onPointerCancel={onPointerUpOrCancel}
      className="relative h-full w-full overflow-hidden touch-none select-none cursor-grab active:cursor-grabbing bg-[#03050B]"
    >
      {/* Single 60fps Deep Space Canvas (Stars + Nebulae + Constellation Lines) */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Direct-Transform GPU HTML Overlay (Names in Macro View, Capsules in Zoom View) */}
      <div
        ref={overlayLayerRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-0 w-0 will-change-transform"
        style={{ transformOrigin: "0 0" }}
      >
        {layouts.map((layout) => {
          const isActive = layout.course.status === "active";
          const color = layout.course.accent.primary;

          return (
            <div key={layout.course.id}>
              {/* 1. Constellation Anchor Star Hit Target + Minimal Floating Name (Macro View) */}
              <div
                className={`absolute transition-opacity duration-300 ${
                  isZoomedIn
                    ? "opacity-25 pointer-events-none"
                    : "opacity-100 pointer-events-auto"
                }`}
                style={{
                  left: layout.cx,
                  top: layout.cy,
                  transform: "translate(-50%, -22px)",
                }}
              >
                <button
                  type="button"
                  onClick={() => handleSelectConstellation(layout)}
                  className="group flex flex-col items-center focus:outline-none min-w-[100px] min-h-[70px]"
                >
                  {/* Invisible generous touch halo over the glowing canvas star */}
                  <span className="block h-11 w-11 rounded-full transition-transform group-hover:scale-110 group-active:scale-95" />
                  <span
                    className={`mt-1 whitespace-nowrap px-2 py-0.5 text-center transition-colors ${
                      isActive
                        ? "font-serif text-[15px] sm:text-lg font-medium tracking-wide text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] group-hover:text-white"
                        : "font-sans text-xs sm:text-sm font-medium tracking-wide text-zinc-300/90"
                    }`}
                  >
                    {layout.course.shortTitle}
                  </span>
                </button>
              </div>

              {/* 2. Kinnu-Style Module Capsules (ONLY Revealed When Zoomed In!) */}
              {isActive && (
                <div
                  className={`transition-opacity duration-300 ${
                    isZoomedIn ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  {layout.modulePositions.map((mp) => {
                    const mStats = getModuleStats(mp.mod, progress);
                    const isDone = mStats.isComplete;
                    return (
                      <div
                        key={mp.mod.id}
                        className="absolute"
                        style={{
                          left: mp.x,
                          top: mp.y,
                          transform: "translate(-50%, -50%)",
                        }}
                      >
                        <button
                          type="button"
                          data-ui-interactive="true"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!isZoomedIn || gestureRef.current.didMove) return;
                            onSelectModule(layout.course, mp.mod);
                          }}
                          className={`group flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-left backdrop-blur-md shadow-[0_6px_18px_rgba(0,0,0,0.55)] transition-transform duration-150 active:scale-95 hover:scale-105 ${
                            isZoomedIn ? "pointer-events-auto" : "pointer-events-none"
                          }`}
                          style={{
                            backgroundColor: isDone
                              ? hexToRgba(color, 0.24)
                              : "rgba(10, 14, 24, 0.86)",
                            borderColor: isDone
                              ? color
                              : hexToRgba(color, 0.58),
                            // Keep capsules crisp and readable at zoomed-in scale
                            transform: "scale(0.62)",
                            transformOrigin: "center",
                          }}
                        >
                          <span
                            className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                            style={{
                              backgroundColor: isDone ? "#10B981" : hexToRgba(color, 0.22),
                              border: isDone ? "none" : `1.5px solid ${color}`,
                            }}
                          >
                            {isDone ? (
                              <Check className="h-2.5 w-2.5 text-white stroke-[3]" />
                            ) : (
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: color }}
                              />
                            )}
                          </span>
                          <span className="whitespace-nowrap font-sans text-[12px] font-semibold tracking-tight text-white">
                            {mp.mod.shortLabel}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Top-Center Contextual Pill When Zoomed Into a Constellation */}
      <AnimatePresence>
        {isZoomedIn && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            data-ui-interactive="true"
            className="pointer-events-auto fixed left-1/2 top-16 sm:top-4 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-[#0B1020]/88 px-2 py-1.5 backdrop-blur-xl shadow-xl"
          >
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[30px] items-center gap-1 rounded-full px-2.5 text-[11px] font-medium text-zinc-200 hover:bg-white/10 transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Stars</span>
            </button>
            {focusedCourse && (
              <>
                <span className="h-3.5 w-px bg-white/15" />
                <Link
                  href={`/course/${focusedCourse.id}`}
                  className="inline-flex min-h-[30px] items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition hover:bg-white/10"
                  style={{ color: focusedCourse.accent.primary }}
                >
                  <span className="max-w-[130px] truncate">{focusedCourse.shortTitle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right-Side Minimal Vertical Zoom Slider (Wish Star / Astra Style) */}
      <div
        data-ui-interactive="true"
        className={`pointer-events-auto fixed right-4 sm:right-5 sm:top-1/2 sm:-translate-y-1/2 z-30 flex sm:flex-col items-center gap-2 ${isZoomedIn ? "max-sm:bottom-28" : "max-sm:top-[76px]"}`}
      >
        <div className="flex sm:flex-col items-center sm:gap-2 rounded-full border border-white/15 bg-[#0A0E1B]/72 sm:px-1.5 sm:py-2.5 backdrop-blur-xl shadow-lg">
          <button
            type="button"
            onClick={() => handleSliderZoom(camRef.current.scale + 0.35)}
            aria-label="Zoom in"
            className="flex h-11 w-11 sm:h-7 sm:w-7 items-center justify-center rounded-full text-zinc-200 hover:bg-white/10 active:scale-90 transition"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>

          {/* Compact vertical slider track */}
          <div className="relative hidden sm:flex h-24 w-5 items-center justify-center">
            <div className="h-20 w-[2px] rounded-full bg-white/25" />
            <div
              className="pointer-events-none absolute bottom-2 w-[2px] rounded-full bg-amber-300"
              style={{ height: `${clamp(sliderPercent, 0, 100) * 0.8}px` }}
            />
            <span
              className="pointer-events-none absolute h-3 w-3 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
              style={{ bottom: `${clamp(sliderPercent, 0, 100) * 0.72 + 8}px` }}
            />
            <input
              type="range"
              min={MIN_SCALE}
              max={MAX_SCALE}
              step={0.02}
              value={sliderScale}
              onChange={(e) => handleSliderZoom(Number(e.target.value))}
              aria-label="Zoom level"
              className="absolute h-24 w-6 cursor-pointer opacity-0"
              style={{
                writingMode: "vertical-lr",
                direction: "rtl",
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => handleSliderZoom(camRef.current.scale - 0.35)}
            aria-label="Zoom out"
            className="flex h-11 w-11 sm:h-7 sm:w-7 items-center justify-center rounded-full text-zinc-200 hover:bg-white/10 active:scale-90 transition"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          aria-label="Recenter constellations"
          className="flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/15 bg-[#0A0E1B]/72 text-zinc-200 backdrop-blur-xl shadow-lg hover:bg-white/15 active:scale-90 transition"
        >
          <Crosshair className="h-4 w-4" />
        </button>
      </div>

      {/* Subtle Bottom Hint */}
      <AnimatePresence>
        {!isZoomedIn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-x-0 bottom-[96px] z-20 flex justify-center px-4"
          >
            <span className="rounded-full border border-white/10 bg-[#070B14]/70 px-3.5 py-1 text-[11px] font-medium tracking-wide text-zinc-400 backdrop-blur-md">
              Tap a star or pinch to reveal modules
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Coming Soon Toast */}
      <AnimatePresence>
        {comingSoonToast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="pointer-events-none fixed left-1/2 bottom-[132px] z-40 -translate-x-1/2 rounded-full border border-white/15 bg-[#111728]/95 px-4 py-2 text-xs font-medium text-zinc-200 shadow-xl backdrop-blur-md whitespace-nowrap"
          >
            {comingSoonToast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

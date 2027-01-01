import { ArticleArtDirection } from "@/types/curriculum";

export interface ArtDirectionTheme {
  id: ArticleArtDirection;
  label: string;
  badgeText: string;
  defaultDark: boolean;
  /** Primary & Secondary Accents — completely decoupled from course accent */
  primaryAccentLight: string;
  primaryAccentDark: string;
  secondaryAccentLight: string;
  secondaryAccentDark: string;
  textOnAccentLight: string;
  textOnAccentDark: string;
  /** Canvas background & ink */
  canvasLightClass: string;
  canvasDarkClass: string;
  patternLightStyle: React.CSSProperties;
  patternDarkStyle: React.CSSProperties;
  /** Sticky header */
  headerLightClass: string;
  headerDarkClass: string;
  /** Cards & inner stages */
  cardLightClass: string;
  cardDarkClass: string;
  innerStageLightClass: string;
  innerStageDarkClass: string;
  /** Typography */
  headlineClass: string;
  bodyProseClass: string;
  boldHighlightLightClass: string;
  boldHighlightDarkClass: string;
  /** Quote box override */
  pullQuoteLightClass: string;
  pullQuoteDarkClass: string;
}

export const ART_DIRECTION_THEMES: Record<
  ArticleArtDirection,
  ArtDirectionTheme
> = {
  sketchbook: {
    id: "sketchbook",
    label: "Sketchbook",
    badgeText: "NOTEBOOK // WBW",
    defaultDark: false,
    primaryAccentLight: "#2563EB",
    primaryAccentDark: "#60A5FA",
    secondaryAccentLight: "#FEF08A",
    secondaryAccentDark: "#FACC15",
    textOnAccentLight: "#FFFFFF",
    textOnAccentDark: "#0F172A",
    canvasLightClass: "bg-[#FFFFFF] text-[#0F172A]",
    canvasDarkClass: "bg-[#0B1120] text-[#F1F5F9]",
    patternLightStyle: {
      backgroundImage: "radial-gradient(#CBD5E1 1.35px, transparent 1.35px)",
      backgroundSize: "22px 22px",
    },
    patternDarkStyle: {
      backgroundImage: "radial-gradient(#1E293B 1.35px, transparent 1.35px)",
      backgroundSize: "22px 22px",
    },
    headerLightClass: "border-slate-900/15 bg-white/92",
    headerDarkClass: "border-slate-800 bg-[#0B1120]/92",
    cardLightClass:
      "rounded-xl border-2 border-slate-900 bg-white text-[#0F172A] shadow-[4px_4px_0px_#0F172A]",
    cardDarkClass:
      "rounded-xl border-2 border-blue-400/70 bg-[#111827] text-[#F1F5F9] shadow-[4px_4px_0px_#2563EB]",
    innerStageLightClass:
      "rounded-lg border-2 border-slate-900/80 bg-[#F8FAFC] text-[#0F172A]",
    innerStageDarkClass:
      "rounded-lg border border-blue-400/40 bg-[#0F172A] text-[#F1F5F9]",
    headlineClass: "font-grotesk font-bold tracking-tight",
    bodyProseClass: "font-sans",
    boldHighlightLightClass:
      "font-semibold bg-[#FEF08A] text-[#0F172A] px-1.5 py-0.5 rounded-sm box-decoration-clone",
    boldHighlightDarkClass:
      "font-semibold bg-[#FACC15]/25 text-[#FEF08A] px-1.5 py-0.5 rounded-sm box-decoration-clone",
    pullQuoteLightClass:
      "rounded-xl border-2 border-slate-900 bg-[#FEF9C3] text-[#0F172A] shadow-[4px_4px_0px_#0F172A]",
    pullQuoteDarkClass:
      "rounded-xl border-2 border-blue-400/70 bg-[#172554]/50 text-[#F1F5F9] shadow-[4px_4px_0px_#2563EB]",
  },

  broadsheet: {
    id: "broadsheet",
    label: "Broadsheet",
    badgeText: "ARCHIVE // 1930s PRESS",
    defaultDark: false,
    primaryAccentLight: "#991B1B",
    primaryAccentDark: "#F87171",
    secondaryAccentLight: "#78350F",
    secondaryAccentDark: "#FBBF24",
    textOnAccentLight: "#FFFFFF",
    textOnAccentDark: "#1C1917",
    canvasLightClass: "bg-[#ECE5D5] text-[#1C1917]",
    canvasDarkClass: "bg-[#1A1614] text-[#EAE2D3]",
    patternLightStyle: {
      backgroundImage:
        "linear-gradient(to bottom, rgba(28,25,23,0.035) 1px, transparent 1px)",
      backgroundSize: "100% 34px",
    },
    patternDarkStyle: {
      backgroundImage:
        "linear-gradient(to bottom, rgba(234,226,211,0.035) 1px, transparent 1px)",
      backgroundSize: "100% 34px",
    },
    headerLightClass: "border-stone-900/30 bg-[#ECE5D5]/95",
    headerDarkClass: "border-stone-700/70 bg-[#1A1614]/95",
    cardLightClass:
      "rounded-none border border-stone-900 bg-[#F4EFE2] text-[#1C1917]",
    cardDarkClass:
      "rounded-none border border-stone-600 bg-[#231E1B] text-[#EAE2D3]",
    innerStageLightClass:
      "rounded-none border border-stone-900/35 bg-[#ECE5D5] text-[#1C1917]",
    innerStageDarkClass:
      "rounded-none border border-stone-600/50 bg-[#171311] text-[#EAE2D3]",
    headlineClass: "font-broadsheet font-bold tracking-tight",
    bodyProseClass: "font-serif",
    boldHighlightLightClass: "font-bold text-[#991B1B]",
    boldHighlightDarkClass: "font-bold text-[#FCA5A5]",
    pullQuoteLightClass:
      "rounded-none border-y-2 border-x border-stone-900 bg-[#F7F2E7] text-[#1C1917]",
    pullQuoteDarkClass:
      "rounded-none border-y-2 border-x border-stone-500 bg-[#26201C] text-[#EAE2D3]",
  },

  dossier: {
    id: "dossier",
    label: "Dossier",
    badgeText: "CLASSIFIED // WAR ROOM",
    defaultDark: true,
    primaryAccentLight: "#B91C1C",
    primaryAccentDark: "#EF4444",
    secondaryAccentLight: "#B45309",
    secondaryAccentDark: "#F59E0B",
    textOnAccentLight: "#FFFFFF",
    textOnAccentDark: "#FFFFFF",
    canvasLightClass: "bg-[#E8E2D0] text-[#18181B]",
    canvasDarkClass: "bg-[#111413] text-[#E7E5E4]",
    patternLightStyle: {
      backgroundImage:
        "repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(24,24,27,0.05) 36px)",
    },
    patternDarkStyle: {
      backgroundImage:
        "repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(255,255,255,0.03) 36px)",
    },
    headerLightClass: "border-zinc-900/35 bg-[#E8E2D0]/95",
    headerDarkClass: "border-emerald-950 bg-[#111413]/95",
    cardLightClass:
      "rounded-none border border-zinc-900/75 bg-[#F4EFE2] text-[#18181B]",
    cardDarkClass:
      "rounded-none border border-stone-700/80 bg-[#1A1F1D] text-[#E7E5E4]",
    innerStageLightClass:
      "rounded-none border border-zinc-900/40 bg-[#E5DEC9] text-[#18181B]",
    innerStageDarkClass:
      "rounded-none border border-stone-700 bg-[#111513] text-[#E7E5E4]",
    headlineClass: "font-mono font-bold tracking-tight uppercase",
    bodyProseClass: "font-serif",
    boldHighlightLightClass:
      "font-mono text-[0.9em] font-bold bg-[#B91C1C]/15 text-[#991B1B] px-1",
    boldHighlightDarkClass:
      "font-mono text-[0.9em] font-bold bg-[#EF4444]/20 text-[#FCA5A5] px-1",
    pullQuoteLightClass:
      "rounded-none border-l-4 border border-zinc-900 bg-[#F2ECDC] text-[#18181B]",
    pullQuoteDarkClass:
      "rounded-none border-l-4 border border-stone-700 bg-[#1A1F1D] text-[#E7E5E4]",
  },

  datalab: {
    id: "datalab",
    label: "Data Lab",
    badgeText: "SWISS DATA // ESSAY",
    defaultDark: false,
    primaryAccentLight: "#E11D48",
    primaryAccentDark: "#FB7185",
    secondaryAccentLight: "#0D9488",
    secondaryAccentDark: "#2DD4BF",
    textOnAccentLight: "#FFFFFF",
    textOnAccentDark: "#09090B",
    canvasLightClass: "bg-[#FAFAFA] text-[#09090B]",
    canvasDarkClass: "bg-[#09090B] text-[#FAFAFA]",
    patternLightStyle: {
      backgroundImage:
        "linear-gradient(to right, rgba(9,9,11,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(9,9,11,0.04) 1px, transparent 1px)",
      backgroundSize: "48px 48px",
    },
    patternDarkStyle: {
      backgroundImage:
        "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
      backgroundSize: "48px 48px",
    },
    headerLightClass: "border-zinc-900/15 bg-[#FAFAFA]/92",
    headerDarkClass: "border-zinc-800 bg-[#09090B]/92",
    cardLightClass:
      "rounded-2xl border border-zinc-900 bg-white text-[#09090B]",
    cardDarkClass:
      "rounded-2xl border border-zinc-700 bg-[#141418] text-[#FAFAFA]",
    innerStageLightClass:
      "rounded-xl border border-zinc-900/20 bg-[#F4F4F5] text-[#09090B]",
    innerStageDarkClass:
      "rounded-xl border border-zinc-700/80 bg-[#09090B] text-[#FAFAFA]",
    headlineClass: "font-grotesk font-bold tracking-tight",
    bodyProseClass: "font-serif",
    boldHighlightLightClass: "font-bold text-[#E11D48]",
    boldHighlightDarkClass: "font-bold text-[#FB7185]",
    pullQuoteLightClass:
      "rounded-2xl border-2 border-zinc-900 bg-white text-[#09090B]",
    pullQuoteDarkClass:
      "rounded-2xl border border-zinc-700 bg-[#141418] text-[#FAFAFA]",
  },

  blueprint: {
    id: "blueprint",
    label: "Blueprint",
    badgeText: "STUDIO // SPEC",
    defaultDark: false,
    primaryAccentLight: "#1D4ED8",
    primaryAccentDark: "#38BDF8",
    secondaryAccentLight: "#0891B2",
    secondaryAccentDark: "#93C5FD",
    textOnAccentLight: "#FFFFFF",
    textOnAccentDark: "#071426",
    canvasLightClass: "bg-[#EFF6FF] text-[#0F172A]",
    canvasDarkClass: "bg-[#071426] text-[#E0F2FE]",
    patternLightStyle: {
      backgroundImage:
        "linear-gradient(to right, #BFDBFE 1px, transparent 1px), linear-gradient(to bottom, #BFDBFE 1px, transparent 1px)",
      backgroundSize: "24px 24px",
    },
    patternDarkStyle: {
      backgroundImage:
        "linear-gradient(to right, rgba(56,189,248,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.14) 1px, transparent 1px)",
      backgroundSize: "24px 24px",
    },
    headerLightClass: "border-blue-600/25 bg-[#EFF6FF]/92",
    headerDarkClass: "border-sky-400/25 bg-[#071426]/92",
    cardLightClass:
      "rounded-lg border border-blue-700/40 bg-white/95 text-[#0F172A]",
    cardDarkClass:
      "rounded-lg border border-sky-400/40 bg-[#0B1D36]/95 text-[#E0F2FE]",
    innerStageLightClass:
      "rounded-md border border-blue-600/30 bg-[#DBEAFE]/55 text-[#0F172A]",
    innerStageDarkClass:
      "rounded-md border border-sky-400/30 bg-[#06101F] text-[#E0F2FE]",
    headlineClass: "font-grotesk font-bold tracking-tight",
    bodyProseClass: "font-sans",
    boldHighlightLightClass:
      "font-semibold text-[#1D4ED8] underline decoration-[#0891B2] decoration-2 underline-offset-4",
    boldHighlightDarkClass:
      "font-semibold text-[#38BDF8] underline decoration-[#93C5FD] decoration-2 underline-offset-4",
    pullQuoteLightClass:
      "rounded-lg border border-blue-700/45 border-l-4 border-l-[#1D4ED8] bg-white text-[#0F172A]",
    pullQuoteDarkClass:
      "rounded-lg border border-sky-400/45 border-l-4 border-l-[#38BDF8] bg-[#0B1D36] text-[#E0F2FE]",
  },

  zine: {
    id: "zine",
    label: "Zine",
    badgeText: "PRINT // ISSUE 01",
    defaultDark: false,
    primaryAccentLight: "#EA580C",
    primaryAccentDark: "#FB923C",
    secondaryAccentLight: "#14532D",
    secondaryAccentDark: "#34D399",
    textOnAccentLight: "#FFFFFF",
    textOnAccentDark: "#0B1911",
    canvasLightClass: "bg-[#FFFDF7] text-[#14231A]",
    canvasDarkClass: "bg-[#0B1911] text-[#FFFBEB]",
    patternLightStyle: {
      backgroundImage:
        "radial-gradient(rgba(20, 83, 45, 0.08) 1px, transparent 1px)",
      backgroundSize: "28px 28px",
    },
    patternDarkStyle: {
      backgroundImage:
        "radial-gradient(rgba(251, 146, 60, 0.09) 1px, transparent 1px)",
      backgroundSize: "28px 28px",
    },
    headerLightClass: "border-emerald-950/15 bg-[#FFFDF7]/92",
    headerDarkClass: "border-emerald-900 bg-[#0B1911]/92",
    cardLightClass:
      "rounded-2xl border-2 border-[#14532D]/20 bg-white text-[#14231A] shadow-sm",
    cardDarkClass:
      "rounded-2xl border border-emerald-700/60 bg-[#12261A] text-[#FFFBEB] shadow-sm",
    innerStageLightClass:
      "rounded-xl border border-[#14532D]/20 bg-[#F4FBF6] text-[#14231A]",
    innerStageDarkClass:
      "rounded-xl border border-emerald-800 bg-[#08130D] text-[#FFFBEB]",
    headlineClass: "font-broadsheet font-bold tracking-tight",
    bodyProseClass: "font-serif",
    boldHighlightLightClass: "font-bold text-[#C2410C]",
    boldHighlightDarkClass: "font-bold text-[#FB923C]",
    pullQuoteLightClass:
      "rounded-2xl border-l-8 border-l-[#EA580C] border border-[#14532D]/20 bg-[#FFFBEB] text-[#14231A]",
    pullQuoteDarkClass:
      "rounded-2xl border-l-8 border-l-[#FB923C] border border-emerald-700/60 bg-[#12261A] text-[#FFFBEB]",
  },
};

export function getArtDirectionTheme(
  artDirection?: ArticleArtDirection
): ArtDirectionTheme {
  return ART_DIRECTION_THEMES[artDirection ?? "datalab"];
}

function parseHexRgb(hex: string): [number, number, number] | null {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(lumA: number, lumB: number): number {
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

function rgbToHex([r, g, b]: [number, number, number]): string {
  return (
    "#" +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"))
      .join("")
  );
}

/**
 * Ensures CTA button foreground/background pairs meet WCAG AA (>= 4.5:1).
 * Preserves the theme accent whenever possible, darkening the fill only when needed.
 */
export function getAccessibleButtonColors(
  accentHex: string,
  preferredTextHex: string
): { backgroundColor: string; color: string } {
  const bgRgb = parseHexRgb(accentHex);
  const fgRgb = parseHexRgb(preferredTextHex);
  if (!bgRgb || !fgRgb) {
    return { backgroundColor: accentHex, color: preferredTextHex };
  }

  const bgLum = relativeLuminance(bgRgb);
  const fgLum = relativeLuminance(fgRgb);
  if (contrastRatio(bgLum, fgLum) >= 4.5) {
    return { backgroundColor: accentHex, color: preferredTextHex };
  }

  // Try darkening the accent slightly when white text is preferred (preserves brand vibe)
  const whiteLum = 1;
  const darkLum = relativeLuminance([17, 18, 21]);
  if (fgLum > 0.5) {
    let cur: [number, number, number] = [...bgRgb];
    for (let i = 0; i < 6; i++) {
      cur = [cur[0] * 0.86, cur[1] * 0.86, cur[2] * 0.86];
      if (contrastRatio(relativeLuminance(cur), whiteLum) >= 4.5) {
        return { backgroundColor: rgbToHex(cur), color: "#FFFFFF" };
      }
    }
  }

  return contrastRatio(bgLum, darkLum) >= contrastRatio(bgLum, whiteLum)
    ? { backgroundColor: accentHex, color: "#111215" }
    : { backgroundColor: "#111215", color: "#FFFFFF" };
}

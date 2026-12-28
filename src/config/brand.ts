export const BRAND_CONFIG = {
  name: "Atlas",
  displayName: "Atlas.",
  subtitle: "Knowledge Universe",
  tagline: "Personal AI-Powered Learning Atlas",
  description:
    "Explore interconnected fields of knowledge through interactive hexagonal islands, curated pathways, and deep editorial lessons.",
  storageKey: "atlas_learning_progress_v1",
  themeColor: "#111215",
  accentCoral: "#F26444",
} as const;

export type BrandConfig = typeof BRAND_CONFIG;

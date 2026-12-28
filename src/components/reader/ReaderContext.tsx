"use client";

import { createContext, useContext } from "react";
import { ArticleArtDirection, EntityReference } from "@/types/curriculum";
import {
  ART_DIRECTION_THEMES,
  ArtDirectionTheme,
} from "@/config/artDirections";

export interface ReaderContextValue {
  darkInk: boolean;
  reduceMotion: boolean;
  artDirection: ArticleArtDirection;
  artTheme: ArtDirectionTheme;
  accentPrimary: string;
  accentSecondary: string;
  textOnAccent: string;
  isScrollMode?: boolean;
  entities: Record<string, EntityReference>;
}

const ReaderContext = createContext<ReaderContextValue>({
  darkInk: false,
  reduceMotion: false,
  artDirection: "datalab",
  artTheme: ART_DIRECTION_THEMES.datalab,
  accentPrimary: "#E11D48",
  accentSecondary: "#0D9488",
  textOnAccent: "#FFFFFF",
  isScrollMode: false,
  entities: {},
});

export function ReaderProvider({
  value,
  children,
}: {
  value: ReaderContextValue;
  children: React.ReactNode;
}) {
  return (
    <ReaderContext.Provider value={value}>{children}</ReaderContext.Provider>
  );
}

export function useReader() {
  return useContext(ReaderContext);
}

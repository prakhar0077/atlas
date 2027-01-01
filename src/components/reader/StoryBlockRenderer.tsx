"use client";

import { StoryBlock } from "@/types/curriculum";
import dynamic from "next/dynamic";
import {
  AvatarQuoteBlock,
  BookQuoteCardBlock,
  ChapterAnchorBlock,
  CheckpointQuizBlock,
  CollapsibleTangentBlock,
  FurtherReadingBlock,
  NarrativeTextBlock,
  StatFlashBlock,
} from "@/components/reader/BasicStoryBlocks";
import { PlayableSimulationBlock } from "@/components/reader/PlayableSimulationBlock";
import { ScrollyVisualBlock } from "@/components/reader/ScrollyVisualBlock";
import {
  ArchivalCardBlock,
  ForensicDiffBlock,
  HistoricalChatBlock,
  YoutubeEmbedBlock,
} from "@/components/reader/InteractiveMediaBlocks";
import { EditorialArtBlock } from "@/components/reader/EditorialArtBlock";
import {
  ArchetypeTradeoffExplorer,
  CombatFrameScrubber,
  UnityMovieSetMap,
  VerticalSlicePicker,
  WarriorKitMatrix,
} from "@/components/reader/KurukshetraWidgets";

const DialogueBlock = dynamic(() => import("./DialogueBlock"));
const AshtavakraLessonWidgets = {
  PullQuoteBlock: dynamic(() =>
    import("./AshtavakraLessonWidgets").then((m) => m.PullQuoteBlock)
  ),
  InterpretiveDebateBlock: dynamic(() =>
    import("./AshtavakraLessonWidgets").then((m) => m.InterpretiveDebateBlock)
  ),
  UnansweredThreadLedger: dynamic(() =>
    import("./AshtavakraLessonWidgets").then((m) => m.UnansweredThreadLedger)
  ),
  PracticeVsIdentityAuditor: dynamic(() =>
    import("./AshtavakraLessonWidgets").then((m) => m.PracticeVsIdentityAuditor)
  ),
  CivicRemediationLedger: dynamic(() =>
    import("./AshtavakraLessonWidgets").then((m) => m.CivicRemediationLedger)
  ),
};

export function SingleStoryBlock({ block }: { block: StoryBlock }) {
  switch (block.type) {
    case "ashtavakraDiagram":
    case "ashtavakraVerse":
      return <DialogueBlock block={block} />;
    case "pullQuote":
      return <AshtavakraLessonWidgets.PullQuoteBlock block={block} />;
    case "interpretiveDebate":
      return <AshtavakraLessonWidgets.InterpretiveDebateBlock block={block} />;
    case "unansweredThreadLedger":
      return <AshtavakraLessonWidgets.UnansweredThreadLedger />;
    case "practiceVsIdentityAuditor":
      return <AshtavakraLessonWidgets.PracticeVsIdentityAuditor />;
    case "civicRemediationLedger":
      return <AshtavakraLessonWidgets.CivicRemediationLedger />;
    case "chapterAnchor":
      return <ChapterAnchorBlock block={block} />;
    case "narrativeText":
      return <NarrativeTextBlock block={block} />;
    case "avatarQuote":
      return <AvatarQuoteBlock block={block} />;
    case "playableSimulation":
      return <PlayableSimulationBlock block={block} />;
    case "scrollyVisual":
      return <ScrollyVisualBlock block={block} />;
    case "forensicDiff":
      return <ForensicDiffBlock block={block} />;
    case "historicalChat":
      return <HistoricalChatBlock block={block} />;
    case "archivalCard":
      return <ArchivalCardBlock block={block} />;
    case "collapsibleTangent":
      return <CollapsibleTangentBlock block={block} />;
    case "youtubeEmbed":
      return <YoutubeEmbedBlock block={block} />;
    case "checkpointQuiz":
      return <CheckpointQuizBlock block={block} />;
    case "furtherReading":
      return <FurtherReadingBlock block={block} />;
    case "bookQuoteCard":
      return <BookQuoteCardBlock block={block} />;
    case "statFlash":
      return <StatFlashBlock block={block} />;
    case "editorialArt":
      return <EditorialArtBlock block={block} />;
    case "archetypeTradeoffExplorer":
      return <ArchetypeTradeoffExplorer />;
    case "combatFrameScrubber":
      return <CombatFrameScrubber />;
    case "warriorKitMatrix":
      return <WarriorKitMatrix />;
    case "unityMovieSetMap":
      return <UnityMovieSetMap />;
    case "verticalSlicePicker":
      return <VerticalSlicePicker />;
    default:
      return null;
  }
}

export function StoryBlockRenderer({ blocks }: { blocks: StoryBlock[] }) {
  return (
    <div className="space-y-7 sm:space-y-9">
      {blocks.map((block) => (
        <div key={block.id} data-block-id={block.id}>
          <SingleStoryBlock block={block} />
        </div>
      ))}
    </div>
  );
}

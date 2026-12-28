import { Module } from "@/types/curriculum";

export const FORGING_KURUKSHETRA_MODULES: Module[] = [
  {
    id: "fk-mod-1-blueprint",
    courseId: "forging-kurukshetra",
    order: 1,
    title: "The Architect's Blueprint",
    shortLabel: "Blueprint",
    era: "PRE-PRODUCTION",
    description:
      "Slay the Scope Monster, decode crunchy combat timing, design asymmetric Mahabharata warriors, and prepare your Unity 6 + AI studio stack.",
    hookLine:
      "From blank Unity project to your playable Level 1 Kurukshetra vertical slice—in 5 interactive essays.",
    // Leave emblemImage undefined until /images/art/kurukshetra-emblem.png is added;
    // ModulePreviewDrawer automatically renders the golden Rath Chakra SVG fallback with zero 404s.
    emblemImage: undefined,
    hexCoord: { q: 0, r: 0 },
    lessons: [
      // =====================================================================
      // LESSON 1: zine
      // =====================================================================
      {
        id: "scope-monster-18-day-superpower",
        courseId: "forging-kurukshetra",
        moduleId: "fk-mod-1-blueprint",
        order: 1,
        title: "The Scope Monster & The 18-Day Superpower",
        subtitle:
          "Why locking your Mahabharata game to discrete battlefield days turns a massive epic into a shippable solo project.",
        estimatedMinutes: 6,
        formats: ["Wait But Why", "The Pudding", "YouTube"],
        era: "LESSON 01",
        artDirection: "zine",
        entities: {
          "scope-monster": {
            id: "scope-monster",
            name: "The Scope Monster",
            dates: "Day 1–Day 14",
            role: "Indie Dev Nemesis",
            bio: "The irresistible urge to add open worlds, 300 NPCs, and dynamic weather before your grey capsule can even dodge properly.",
            initials: "SM",
            accentColor: "#C2410C",
          },
          greyboxing: {
            id: "greyboxing",
            name: "Greyboxing",
            dates: "Prototype Phase",
            role: "Design Technique",
            bio: "Building your arena out of plain untextured cubes and capsules to prove the movement and combat feel fun before spending time on art.",
            initials: "GB",
            accentColor: "#0F766E",
          },
        },
        blocks: [
          {
            id: "fk1-anchor-1",
            type: "chapterAnchor",
            anchorLabel: "LESSON 01",
            title: "The Day 1 Hallucination",
            subtitle: "Meet the villain that kills 90% of first games",
          },
          {
            id: "fk1-n1",
            type: "narrativeText",
            dropCap: true,
            segments: [
              {
                text: "Every first-time game developer has the exact same hallucination on Day 1. You close your eyes and see a 40-hour, hyper-realistic open-world epic where you can ride a chariot from Hastinapura to Kurukshetra, talk to 300 NPCs, switch between 18 warriors mid-battle, and dynamically bend the weather with ",
              },
              { text: "Brahmastra", emphasis: "italic" },
              { text: " physics." },
            ],
          },
          {
            id: "fk1-n2",
            type: "narrativeText",
            segments: [
              {
                text: "Two weeks later, you have a gray cube stuck inside a floor, 47 broken C# scripts, and a folder on your desktop called ",
              },
              { text: "Mahabharat_Game_FINAL_v2_BROKEN", emphasis: "mono" },
              { text: ". Meet " },
              { text: "The Scope Monster", entityId: "scope-monster" },
              {
                text: ". It has killed more indie games than bad code, lack of funding, and computer crashes combined.",
              },
            ],
          },
          {
            id: "fk1-stat-1",
            type: "statFlash",
            figure: "18 Days → 1 Slice",
            label: "The Golden Scoping Rule",
            context:
              "Don't build the whole war. Build one 2-minute battle until it feels unforgettable.",
          },
          {
            id: "fk1-anchor-2",
            type: "chapterAnchor",
            anchorLabel: "DESIGN",
            title: "Why Non-Open-World Kurukshetra Is Genius",
            subtitle: "Constraints don't shrink a game—they concentrate its electricity",
          },
          {
            id: "fk1-n3",
            type: "narrativeText",
            segments: [
              {
                text: "By locking your game to the Kurukshetra battlefield and structuring it as ",
              },
              {
                text: "discrete warrior missions tied to specific days of the 18-day war",
                emphasis: "bold",
              },
              {
                text: ", you just slayed the Scope Monster before opening a single engine. Zero wasted map space: you don't need towns, shops, fetch quests, or empty roads. Every square meter exists for combat and drama.",
              },
            ],
          },
          {
            id: "fk1-n4",
            type: "narrativeText",
            segments: [
              {
                text: "It also unlocks ",
              },
              { text: "modular expansion", emphasis: "bold" },
              {
                text: ": ship Day 18 (Bhima vs. Duryodhana) as a complete, playable game—and add Day 13 (Abhimanyu's Chakravyuh) a month later without touching the core architecture. Just like Netflix's Kurukshetra frames the war through individual warriors' inner conflicts, each level becomes a tight chapter with its own emotional stakes.",
              },
            ],
          },
          {
            id: "fk1-quote-1",
            type: "bookQuoteCard",
            quote:
              "A game is a series of interesting decisions—not a checklist of features. If your grey capsule isn't fun to move, gold armor won't save it.",
            author: "Core Principle of Greyboxing",
            bookTitle: "Forging Kurukshetra · Field Note 01",
            accentNote: "Prove the fun in plain grey before decorating",
          },
          {
            id: "fk1-anchor-3",
            type: "chapterAnchor",
            anchorLabel: "LOOK & FEEL",
            title: "The Tomb Raider (2013) × Kurukshetra Formula",
            subtitle: "Atmosphere and readability beat 8K skin pores",
          },
          {
            id: "fk1-n5",
            type: "narrativeText",
            segments: [
              {
                text: "Beginners think \"good graphics\" means ray-traced sweat. It doesn't. ",
              },
              { text: "Tomb Raider (2013)", emphasis: "italic" },
              {
                text: " still looks striking over a decade later because of atmosphere and readability: warm golden-hour backlighting, drifting dust and embers, high-contrast shadows, and grounded materials. Pair that with stylized silhouettes and glowing celestial VFX, and it becomes totally achievable for a solo AI-assisted developer using ",
              },
              { text: "greyboxing", entityId: "greyboxing" },
              { text: " first." },
            ],
          },
          {
            id: "fk1-widget",
            type: "archetypeTradeoffExplorer",
          },
          {
            id: "fk1-anchor-4",
            type: "chapterAnchor",
            anchorLabel: "WATCH",
            title: "Watch & Absorb (22 min)",
            subtitle: "Two essential talks before you open Unity",
          },
          {
            id: "fk1-yt-1",
            type: "youtubeEmbed",
            videoId: "UvCri1tqIxQ",
            title: "Making Your First Game: Minimum Viable Product",
            channel: "Extra Credits",
            duration: "~8 min",
            curatorNote:
              "Learn how to strip an ambitious idea down to its smallest playable core without losing what makes it exciting.",
          },
          {
            id: "fk1-yt-2",
            type: "youtubeEmbed",
            videoId: "ekOp35B1Bdg",
            title: "How To PROPERLY Start Making A Game",
            channel: "Game Dev Guide",
            duration: "~14 min",
            curatorNote:
              "Covers the 4 pillars beginners skip: a 1-page Game Design Document, greybox prototyping, version control (Git), and realistic planning.",
          },
          {
            id: "fk1-quiz",
            type: "checkpointQuiz",
            title: "Quick Sanity Check",
            questions: [
              {
                question:
                  "Which Kurukshetra archetype carries the lowest scope risk while keeping combat depth high for V1?",
                options: [
                  "One-vs-Thousand Musou armies",
                  "Tactical 1v1 / Boss Duels",
                  "40-hour Open World Hastinapura",
                ],
                correctIndex: 1,
                explanation:
                  "Tactical 1v1 duels keep arenas compact, AI logic clean, and let you spend all your polish on crunchy hitstop and telegraphs.",
              },
            ],
          },
        ],
      },

      // =====================================================================
      // LESSON 2: sketchbook
      // =====================================================================
      {
        id: "secret-physics-crunchy-combat",
        courseId: "forging-kurukshetra",
        moduleId: "fk-mod-1-blueprint",
        order: 2,
        title: "The Secret Physics of \"Crunchy\" Combat",
        subtitle:
          "How hitstop, telegraphs, and a tight 30-second loop turn a wet noodle swing into Bhima's bronze gada.",
        estimatedMinutes: 7,
        formats: ["Wait But Why", "Interactive Lab", "YouTube"],
        era: "LESSON 02",
        artDirection: "sketchbook",
        entities: {
          hitstop: {
            id: "hitstop",
            name: "Hitstop (Freeze-Frame)",
            dates: "40–80 ms",
            role: "Game Juice Mechanic",
            bio: "Freezing the attacker and target animations for 3–5 frames right on contact so the brain perceives immense weight and impact.",
            initials: "HS",
            accentColor: "#2563EB",
          },
          "core-loop": {
            id: "core-loop",
            name: "Core Gameplay Loop",
            dates: "15–30 sec",
            role: "Design Heartbeat",
            bio: "The tight repeating cycle of Read → React → Punish → Release that the player executes hundreds of times per level.",
            initials: "CL",
            accentColor: "#1D4ED8",
          },
        },
        blocks: [
          {
            id: "fk2-anchor-1",
            type: "chapterAnchor",
            anchorLabel: "LESSON 02",
            title: "The Wet Noodle Problem",
            subtitle: "Same damage math (-20 HP), completely different universe of emotion",
          },
          {
            id: "fk2-n1",
            type: "narrativeText",
            dropCap: true,
            segments: [
              {
                text: "Imagine swinging Bhima's massive bronze ",
              },
              { text: "gada", emphasis: "italic" },
              {
                text: " at an enemy warrior. Version A: you press Click, an animation plays, and the enemy's health bar silently drops from 100 to 80.",
              },
            ],
          },
          {
            id: "fk2-n2",
            type: "narrativeText",
            segments: [
              {
                text: "Version B: Bhima pulls the mace back for 0.3 seconds (weight!). The swing connects—and for 60 milliseconds, the entire game freezes via ",
              },
              { text: "Hitstop", entityId: "hitstop" },
              {
                text: ". The camera jolts two pixels down. Golden sparks burst off armor. A deep bass thud shakes your speakers. Version A is a wet noodle. Version B is ",
              },
              { text: "Game Juice", emphasis: "bold" },
              { text: "." },
            ],
          },
          {
            id: "fk2-stat-1",
            type: "statFlash",
            figure: "50–80 ms",
            label: "The Hitstop Sweet Spot",
            context:
              "Pausing animation for 3–5 frames on impact tricks the human brain into feeling mass through a mouse and keyboard.",
          },
          {
            id: "fk2-anchor-2",
            type: "chapterAnchor",
            anchorLabel: "HEARTBEAT",
            title: "Your 30-Second Core Gameplay Loop",
            subtitle: "Four repeating beats before menus or cutscenes",
          },
          {
            id: "fk2-n3",
            type: "narrativeText",
            segments: [
              {
                text: "Before you worry about story dialogues or menus, design your ",
              },
              { text: "Core Gameplay Loop", entityId: "core-loop" },
              {
                text: ". In Kurukshetra, that four-beat rhythm is: (1) ",
              },
              { text: "Read", emphasis: "bold" },
              { text: " the rival's stance or weapon telegraph; (2) " },
              { text: "React", emphasis: "bold" },
              { text: " with a dodge or parry; (3) " },
              { text: "Punish", emphasis: "bold" },
              { text: " with combos to fill the Astra Gauge; (4) " },
              { text: "Release", emphasis: "bold" },
              { text: " a celestial astra to shatter the enemy's guard." },
            ],
          },
          {
            id: "fk2-anchor-3",
            type: "chapterAnchor",
            anchorLabel: "TIMING",
            title: "The Three-Act Attack Play",
            subtitle: "Wind-Up · Active Hit · Recovery",
          },
          {
            id: "fk2-n4",
            type: "narrativeText",
            segments: [
              {
                text: "Every satisfying melee or bow attack is secretly measured in milliseconds across three acts: ",
              },
              { text: "Wind-Up", emphasis: "bold" },
              {
                text: " (gives a fair visual cue), ",
              },
              { text: "Active Frames + Hitstop", emphasis: "bold" },
              {
                text: " (the crisp damage window where weight registers), and ",
              },
              { text: "Recovery", emphasis: "bold" },
              {
                text: " (the follow-through that creates risk if you miss and Duryodhana punishes you).",
              },
            ],
          },
          {
            id: "fk2-widget",
            type: "combatFrameScrubber",
          },
          {
            id: "fk2-quote-1",
            type: "bookQuoteCard",
            quote:
              "Fairness is just good telegraphing. Players will forgive a brutal boss that kills them 10 times—as long as they can see the mistake they made.",
            author: "Combat Design Rule #1",
            bookTitle: "Forging Kurukshetra · Field Note 02",
            accentNote: "Human visual reaction time is ~200 ms",
          },
          {
            id: "fk2-yt-1",
            type: "youtubeEmbed",
            videoId: "aDE69s3pp7M",
            title: "Core Game Loops",
            channel: "Timothy Cain (co-creator of Fallout)",
            duration: "~14 min",
            curatorNote:
              "A masterclass from a legendary director on defining the exact repeating loop that holds your entire game together.",
          },
          {
            id: "fk2-quiz",
            type: "checkpointQuiz",
            title: "Timing Check",
            questions: [
              {
                question: "Why does an attack need a Recovery window after hitting or missing?",
                options: [
                  "To slow down the frame rate for older laptops",
                  "To create risk and reward so button mashing gets punished",
                  "To hide animation glitches",
                ],
                correctIndex: 1,
                explanation:
                  "Recovery forces commitment. Without it, players could spam attacks infinitely with zero tactical decision-making.",
              },
            ],
          },
        ],
      },

      // =====================================================================
      // LESSON 3: dossier
      // =====================================================================
      {
        id: "arjuna-vs-bhishma-asymmetric-warriors",
        courseId: "forging-kurukshetra",
        moduleId: "fk-mod-1-blueprint",
        order: 3,
        title: "Why Arjuna Shouldn't Play Like Bhishma",
        subtitle:
          "Translating Mahabharata lore into one mechanical signature rule per warrior—and structuring bosses as multi-phase conversations.",
        estimatedMinutes: 7,
        formats: ["The Pudding", "Interactive Lab", "YouTube"],
        era: "LESSON 03",
        artDirection: "dossier",
        entities: {
          sakurai: {
            id: "sakurai",
            name: "Masahiro Sakurai",
            dates: "Director",
            role: "Super Smash Bros. Creator",
            bio: "Known for translating a character's core personality and fantasy into a single unmistakable mechanical rule before balancing stats.",
            initials: "MS",
            accentColor: "#EF4444",
          },
        },
        blocks: [
          {
            id: "fk3-anchor-1",
            type: "chapterAnchor",
            anchorLabel: "FILE 03 // ROSTER",
            title: "The Reskin Trap",
            subtitle: "Five warriors with identical dodge speeds and combos kill the magic",
          },
          {
            id: "fk3-n1",
            type: "narrativeText",
            dropCap: true,
            segments: [
              {
                text: "Here is the trap most multi-character games fall into: they create five playable warriors, give them five different 3D models... and make all five play identically. Same dodge speed, same 3-hit combo, same health bar, just a different glowing color on the ultimate move. If playing ",
              },
              { text: "Arjuna", emphasis: "bold" },
              { text: " feels like playing " },
              { text: "Bhishma", emphasis: "bold" },
              { text: " with a bow skin, your game loses the magic of the Mahabharata." },
            ],
          },
          {
            id: "fk3-n2",
            type: "narrativeText",
            segments: [
              {
                text: "When ",
              },
              { text: "Masahiro Sakurai", entityId: "sakurai" },
              {
                text: " designs fighters, he starts with a core fantasy translated into ",
              },
              { text: "one mechanical rule", emphasis: "bold" },
              {
                text: " that forces the player to think differently. Tap each dossier file below to inspect how four iconic Kurukshetra warriors separate mechanically.",
              },
            ],
          },
          {
            id: "fk3-widget",
            type: "warriorKitMatrix",
          },
          {
            id: "fk3-stat-1",
            type: "statFlash",
            figure: "3 Attacks → 1 Boss",
            label: "Encounter Economy",
            context:
              "Three well-telegraphed, combinable moves beat twenty chaotic, unreadable animations every time.",
          },
          {
            id: "fk3-anchor-2",
            type: "chapterAnchor",
            anchorLabel: "FILE 03B // BOSSES",
            title: "Multi-Phase Duels as Conversations",
            subtitle: "Teach → Layer Pressure → Deliver the Climax",
          },
          {
            id: "fk3-n3",
            type: "narrativeText",
            segments: [
              {
                text: "A great boss fight isn't a giant health sponge. In ",
              },
              { text: "Phase 1", emphasis: "bold" },
              {
                text: ", the boss teaches the language with 3 readable moves one at a time. In ",
              },
              { text: "Phase 2 (60% HP)", emphasis: "bold" },
              {
                text: ", dust kicks up or Karna ignites his chariot aura and chains two previously learned attacks together. In ",
              },
              { text: "Phase 3 (25% HP)", emphasis: "bold" },
              {
                text: ", a mythic story beat triggers maximum tension.",
              },
            ],
          },
          {
            id: "fk3-quote-1",
            type: "bookQuoteCard",
            quote:
              "A boss fight is an exam on the skills your level just taught the player—graded in real time.",
            author: "Encounter Design Principle",
            bookTitle: "Forging Kurukshetra · Dossier 03",
            accentNote: "Escalate patterns, never fairness violations",
          },
          {
            id: "fk3-yt-1",
            type: "youtubeEmbed",
            videoId: "_TjTBE9ii8k",
            title: "How a Super Smash Bros. Fighter is Designed",
            channel: "Video Game Animation Study",
            duration: "~19 min",
            curatorNote:
              "The best breakdown on YouTube of how to turn a character's lore and personality into stats, movesets, silhouettes, and animations.",
          },
          {
            id: "fk3-yt-2",
            type: "youtubeEmbed",
            videoId: "F8T6Ul4aHTI",
            title: "How Cuphead's Bosses (Try to) Kill You",
            channel: "Game Maker's Toolkit",
            duration: "~18 min",
            curatorNote:
              "Shows exactly how great games layer patterns, force player movement, and escalate boss phases without feeling cheap.",
          },
        ],
      },

      // =====================================================================
      // LESSON 4: blueprint
      // =====================================================================
      {
        id: "ai-studio-stack-unity-movie-set",
        courseId: "forging-kurukshetra",
        moduleId: "fk-mod-1-blueprint",
        order: 4,
        title: "Your AI Studio Stack: Unity 6 & The Movie-Set Trick",
        subtitle:
          "Six plain-English editor concepts so you can direct Codex and Antigravity like a movie director—not a panicked beginner.",
        estimatedMinutes: 6,
        formats: ["Interactive Lab", "Reading", "YouTube"],
        era: "LESSON 04",
        artDirection: "blueprint",
        entities: {
          urp: {
            id: "urp",
            name: "Unity 6 URP",
            dates: "LTS 2026",
            role: "Universal Render Pipeline",
            bio: "Unity's modern, laptop-friendly graphics pipeline delivering golden-hour fog, shadows, and glowing celestial shaders without Unreal 5's heavy GPU cost.",
            initials: "URP",
            accentColor: "#1D4ED8",
          },
          git: {
            id: "git",
            name: "Git / GitHub Desktop",
            dates: "Day 1 Rule",
            role: "Infinite Time Machine",
            bio: "Commit before every major AI prompt so you can instantly roll back a scene or C# script if an agent breaks something.",
            initials: "GIT",
            accentColor: "#0891B2",
          },
        },
        blocks: [
          {
            id: "fk4-anchor-1",
            type: "chapterAnchor",
            anchorLabel: "SPEC // 04",
            title: "A Game Engine Is Just a Movie Set",
            subtitle: "Running at 60 frames per second, directed by you and coded with AI",
          },
          {
            id: "fk4-n1",
            type: "narrativeText",
            dropCap: true,
            segments: [
              {
                text: "When beginners hear \"game engine,\" they picture a cockpit with 400 unlabeled switches. And when they hear \"I'll build it with AI,\" they imagine typing ",
              },
              { text: "make Mahabharat game", emphasis: "italic" },
              {
                text: " and watching an .exe pop out. Neither is true. ",
              },
              { text: "Codex or Gemini Antigravity is your Lead Programmer—not your Director.", emphasis: "bold" },
            ],
          },
          {
            id: "fk4-n2",
            type: "narrativeText",
            segments: [
              {
                text: "For a 3D action game built with AI agents, ",
              },
              { text: "Unity 6 URP", entityId: "urp" },
              {
                text: " wins right now: it ships with official AI plugin/CLI/MCP workflows, runs smoothly on gaming laptops, and unlocks a zero-modeling art pipeline using Unity Asset Store terrain, free Adobe Mixamo combat animations, and AI-generated mythic props (a gada, Gandiva bow, war banners).",
              },
            ],
          },
          {
            id: "fk4-stat-1",
            type: "statFlash",
            figure: "6 Editor Nouns",
            label: "Your Minimum Viable Vocabulary",
            context:
              "Scene, GameObject, Component, Inspector, Prefab, Animator. Learn these 6 nouns and you can direct any AI coding agent.",
          },
          {
            id: "fk4-widget",
            type: "unityMovieSetMap",
          },
          {
            id: "fk4-n3",
            type: "narrativeText",
            segments: [
              {
                text: "One golden rule before writing a single line of C#: install ",
              },
              { text: "GitHub Desktop", entityId: "git" },
              {
                text: " on Day 1 and commit your project before every big AI prompt. Coding agents can occasionally edit a scene in a way you can't Ctrl+Z inside Unity. Git is your infinite time machine.",
              },
            ],
          },
          {
            id: "fk4-quote-1",
            type: "bookQuoteCard",
            quote:
              "Treat every AI-generated script like a pull request from a junior engineer: lock your engine version and UI framework up front, and commit to Git before every milestone.",
            author: "AI Game Dev Rule",
            bookTitle: "Forging Kurukshetra · Blueprint 04",
            accentNote: "Unity 6 LTS + URP + UI Toolkit + Git",
          },
          {
            id: "fk4-yt-1",
            type: "youtubeEmbed",
            videoId: "LMkR0EXcnAM",
            title: "Unity Beginner Tutorial 2026 – Complete Introduction to Unity",
            channel: "Unity Essentials",
            duration: "~8 min",
            curatorNote:
              "A fast, zero-fluff 8-minute tour of the Unity Editor windows, materials, and components.",
          },
          {
            id: "fk4-yt-2",
            type: "youtubeEmbed",
            videoId: "agCi68QHvOo",
            title: "How To Make 3D Game In Unity 6 - 2026 (Beginner Tutorial)",
            channel: "Unity 6 Guide",
            duration: "~18 min",
            curatorNote:
              "Walks through building a working 3D player controller, Cinemachine third-person camera, and polished lighting in Unity 6 in under 20 minutes.",
          },
        ],
      },

      // =====================================================================
      // LESSON 5: datalab
      // =====================================================================
      {
        id: "seven-day-sprint-level-1-vertical-slice",
        courseId: "forging-kurukshetra",
        moduleId: "fk-mod-1-blueprint",
        order: 5,
        title: "The 7-Day Sprint & Your Level 1 Vertical Slice",
        subtitle:
          "Your exit ramp out of Tutorial Hell: lock one iconic Kurukshetra battle and copy your ready-made Level 1 mission brief.",
        estimatedMinutes: 5,
        formats: ["The Pudding", "Interactive Lab", "Reading"],
        era: "LESSON 05",
        artDirection: "datalab",
        blocks: [
          {
            id: "fk5-anchor-1",
            type: "chapterAnchor",
            anchorLabel: "SPRINT 05",
            title: "Your Exit Ramp Out of Tutorial Hell",
            subtitle: "Watching 50 game dev videos doesn't ship a prototype",
          },
          {
            id: "fk5-n1",
            type: "narrativeText",
            dropCap: true,
            segments: [
              {
                text: "Reading about swimming doesn't teach you to swim—and watching 50 game dev videos without shipping a prototype is called ",
              },
              { text: "Tutorial Hell", emphasis: "bold" },
              {
                text: ". Over the next 7 days, your only job is to complete five small research outputs so we go straight into building a real, playable ",
              },
              { text: "Level 1 Vertical Slice", emphasis: "bold" },
              { text: " in Unity 6." },
            ],
          },
          {
            id: "fk5-stat-1",
            type: "statFlash",
            figure: "7 Days",
            label: "To Production Kickoff",
            context:
              "2 days of combat study + 1 day of scoping + 1 mood board + 2 days of Unity basics = ready to build.",
          },
          {
            id: "fk5-widget",
            type: "verticalSlicePicker",
          },
          {
            id: "fk5-diff",
            type: "forensicDiff",
            title: "Your 7-Day Research Sprint Checklist",
            subtitle: "Day-by-day execution before opening Milestone 1",
            leftLabel: "Day Block",
            rightLabel: "Concrete Output",
            rows: [
              {
                key: "Combat Study",
                leftValue: "Days 1–2",
                rightValue: "Watch 10m each of Ghost of Tsushima, Tomb Raider (2013), Ryse. Note 3 loves + 2 frustrations.",
                diverges: false,
              },
              {
                key: "Lock Level 1",
                leftValue: "Day 3",
                rightValue: "Pick Day 18, Day 13, or Day 17. Write warrior, weapon, 3 basic moves, 1 astra, win/loss.",
                diverges: true,
              },
              {
                key: "Mood Board",
                leftValue: "Day 4",
                rightValue: "Collect 10–15 lighting, dust, armor & HUD screenshots. Lock camera angle.",
                diverges: false,
              },
              {
                key: "Engine Sandbox",
                leftValue: "Days 5–6",
                rightValue: "Install Unity Hub, Unity 6 LTS (URP), GitHub Desktop. Move a capsule with smooth camera.",
                diverges: true,
              },
              {
                key: "Kickoff",
                leftValue: "Day 7",
                rightValue: "Paste your copied Level 1 brief to write your 1-page GDD & start Milestone 1.",
                diverges: true,
              },
            ],
          },
          {
            id: "fk5-quote-1",
            type: "bookQuoteCard",
            quote:
              "A finished 2-minute greybox duel beats an unfinished 40-hour epic every single time.",
            author: "The Vertical Slice Manifesto",
            bookTitle: "Forging Kurukshetra · Final Brief",
            accentNote: "Ship Level 1, then expand the war",
          },
          {
            id: "fk5-reading",
            type: "furtherReading",
            title: "Quick Launch Resources",
            items: [
              {
                title: "The Art of Game Design: A Book of Lenses",
                authorOrOutlet: "Jesse Schell",
                kind: "Book",
                note: "The gold standard for evaluating combat feel, player curiosity, and fair difficulty.",
              },
              {
                title: "Unity 6 LTS & URP Documentation",
                authorOrOutlet: "Unity Technologies",
                kind: "Archive",
                note: "Keep this bookmarked to verify Cinemachine and Input System setups.",
              },
            ],
          },
        ],
      },
    ],
  },
];

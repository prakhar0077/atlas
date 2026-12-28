import { ENTITIES } from "@/data/entities";
import { LessonBlueprint, Module, StoryBlock } from "@/types/curriculum";

export const FLAGSHIP_COOK_VS_CHEF_BLOCKS: StoryBlock[] = [
  {
    id: "ca-fp-01",
    type: "chapterAnchor",
    anchorLabel: "STAGE 01",
    title: "Why Smart People Build Copycat Products",
    subtitle:
      "Most problem-solving isn't really thinking—it's slightly remixing whatever the person next to you already shipped.",
  },
  {
    id: "nt-fp-1",
    type: "narrativeText",
    dropCap: true,
    marginEntityId: "aristotle",
    segments: [
      {
        text: "When you design a new checkout flow or plan a career move, your brain reaches for an energy-saving shortcut: reasoning by analogy. Over 2,300 years ago, ",
      },
      { text: "Aristotle", entityId: "aristotle", emphasis: "bold" },
      {
        text: " spotted the flaw—true mastery starts only when you strip away habit down to ",
      },
      { text: "first principles", emphasis: "italic" },
      { text: ", the bedrock truths that cannot be deduced from anything simpler." },
    ],
  },
  {
    id: "ac-cook-chef",
    type: "archivalCard",
    badge: "Mental Model • Wait But Why",
    title: "The Cook vs. The Chef",
    sourceCaption:
      "Adapted from Tim Urban's 'The Cook and the Chef' — Recipe Follower vs. Flavor Physicist",
    illustration: "cook-vs-chef",
    moreDetails:
      "A Cook memorizes recipes created by someone else. Swap butter for olive oil or change the altitude, and the Cook freezes. A Chef understands heat transfer, emulsions, acid-fat balance, and Maillard browning—so they can improvise a dish from whatever sits in the fridge.",
  },
  {
    id: "ca-fp-02",
    type: "chapterAnchor",
    anchorLabel: "STAGE 02",
    title: "The $600 vs. $80 Battery Teardown",
    subtitle:
      "How separating raw physics from inherited manufacturing overhead rewrites an entire industry.",
  },
  {
    id: "nt-fp-2",
    type: "narrativeText",
    segments: [
      {
        text: "By analogy, early electric vehicle teams looked at market quotes and concluded: 'Battery packs cost $600/kWh, so affordable EVs are impossible.' First principles asks a much ruder question: what are the actual atoms inside a battery worth on the London Metal Exchange?",
      },
    ],
  },
  {
    id: "sf-battery",
    type: "statFlash",
    figure: "~$80",
    label: "Raw Commodity Floor / kWh",
    context:
      "Decomposing a $600/kWh market quote to spot metal prices exposed a 7.5x gap between physical laws and legacy packaging overhead.",
  },
  {
    id: "bqc-norman",
    type: "bookQuoteCard",
    quote:
      "Two of the most important characteristics of good design are discoverability and understanding.",
    author: "Don Norman",
    bookTitle: "The Design of Everyday Things",
    year: "1988",
    accentNote: "Core Affordance Principle",
  },
  {
    id: "fd-battery",
    type: "forensicDiff",
    title: "Battery Pack Cost: By Analogy ($600/kWh) vs. First Principles (~$80/kWh)",
    subtitle:
      "Tap PLAY to watch each layer of inherited market pricing break down to raw commodity cost.",
    leftLabel: "Reasoning by Analogy ($600/kWh)",
    rightLabel: "First Principles (~$80/kWh)",
    rows: [
      {
        key: "Pricing Anchor",
        leftValue: "Historical OEM supplier quote: $600/kWh",
        rightValue: "Spot raw materials on commodity markets: ~$80/kWh",
        diverges: true,
        note: "Reveals a ~7.5x gap between physical element value and finished pack price.",
      },
      {
        key: "Active Cathode Metals",
        leftValue: "Bundled black-box module markup",
        rightValue: "Lithium + Nickel + Cobalt + Manganese (~$46/kWh)",
        diverges: true,
      },
      {
        key: "Anode, Foil & Separator",
        leftValue: "Legacy tiered vendor margins",
        rightValue: "Carbon graphite + Aluminum + Polymer (~$22/kWh)",
        diverges: true,
      },
      {
        key: "Conclusion",
        leftValue: "'Wait 15 years for suppliers to cut costs'",
        rightValue: "'Re-engineer factory assembly to capture the $520 gap'",
        diverges: true,
        note: "Physics sets the floor ($80); manufacturing cleverness determines how close you get.",
      },
    ],
  },
  {
    id: "ca-fp-03",
    type: "chapterAnchor",
    anchorLabel: "STAGE 03",
    title: "The Assumption Shredder: Why UPI Ate Cash & Cards",
    subtitle:
      "Scrub the simulator to peel off four legacy assumptions on how money must move.",
  },
  {
    id: "ps-shredder",
    type: "playableSimulation",
    title: "Assumption Shredder: Bank Wire & Card Rails vs. India's UPI",
    subtitle:
      "Press PLAY or drag STEP to shred 4 conventional banking assumptions down to an open protocol.",
    variant: "assumption-shredder",
    totalSteps: 100,
    metricLabel: "Layers Shredded",
    description:
      "Traditional payments assumed you needed physical branches, plastic swipe networks (2% fees), and closed app wallets. India's UPI stripped every middle layer down to one open protocol: Virtual Payment Address + instant inter-bank API settlement.",
    shredderLayers: [
      {
        layer: "1. Physical Branch & Cheque Clearing",
        legacyAssumption: "Requires paper signatures & 2-day batch settlement",
        firstPrinciplesTruth: "Money is just authenticated ledger messages",
      },
      {
        layer: "2. Plastic Card & 2% MDR Toll",
        legacyAssumption: "Merchants must buy swipe terminals & pay card fees",
        firstPrinciplesTruth: "A ₹5 printed QR code + phone camera replaces hardware",
      },
      {
        layer: "3. Closed Wallets (Pay-App Silos)",
        legacyAssumption: "Sender & receiver must install the exact same app",
        firstPrinciplesTruth: "Open interoperable IDs (@upi) work across any bank/app",
      },
      {
        layer: "4. Bedrock UPI Protocol",
        legacyAssumption: "Small ₹10 chai payments are too costly to digitize",
        firstPrinciplesTruth: "Near-zero marginal cost unlocks 14B+ monthly txns",
      },
    ],
  },
  {
    id: "ca-fp-04",
    type: "chapterAnchor",
    anchorLabel: "STAGE 04",
    title: "Design Thinking + First Principles: The Hybrid Map",
    subtitle:
      "First principles tells you what is physically possible; Design Thinking tells you what humans actually want.",
  },
  {
    id: "sv-venn",
    type: "scrollyVisual",
    title: "Where Design Thinking Meets First Principles Across Industries",
    subtitle:
      "Scrub across four real-world arenas to see how human empathy and physics axioms combine.",
    variant: "venn-intersection",
    sliderLabel: "Industry Arena",
    steps: [
      {
        label: "Consumer Apps",
        caption:
          "Software faces few hard physics barriers—human psychology, habits, and cognitive load dominate (Design Thinking leads).",
        vennOverlap: 32,
        vennLeftLabel: "Design Thinking (Empathy)",
        vennRightLabel: "First Principles (Physics)",
        metrics: [
          { label: "Human Empathy Weight", value: 88, max: 100, baseline: 60, unit: "%" },
          { label: "Hard Physics Weight", value: 25, max: 100, baseline: 60, unit: "%" },
        ],
      },
      {
        label: "EV & Aerospace",
        caption:
          "Mass ratios, battery energy density, and thermal limits dictate survival—First Principles leads while cockpit UX keeps pilots safe.",
        vennOverlap: 48,
        vennLeftLabel: "Design Thinking (Ergonomics)",
        vennRightLabel: "First Principles (Thermodynamics)",
        metrics: [
          { label: "Human Empathy Weight", value: 45, max: 100, baseline: 60, unit: "%" },
          { label: "Hard Physics Weight", value: 94, max: 100, baseline: 60, unit: "%" },
        ],
      },
      {
        label: "Rural Healthcare",
        caption:
          "Cold-chain logistics meet deep cultural trust: breakthroughs require both low-cost physics and empathetic field observation.",
        vennOverlap: 76,
        vennLeftLabel: "Design Thinking (Trust)",
        vennRightLabel: "First Principles (Unit Cost)",
        metrics: [
          { label: "Human Empathy Weight", value: 84, max: 100, baseline: 60, unit: "%" },
          { label: "Hard Physics Weight", value: 78, max: 100, baseline: 60, unit: "%" },
        ],
      },
      {
        label: "India-Scale UPI & AI",
        caption:
          "Maximum overlap: open-protocol cost elimination combined with effortless 2-tap vernacular QR usability for 500M+ users.",
        vennOverlap: 90,
        vennLeftLabel: "Design Thinking (2-Tap UX)",
        vennRightLabel: "First Principles (Open Rails)",
        metrics: [
          { label: "Human Empathy Weight", value: 91, max: 100, baseline: 60, unit: "%" },
          { label: "Hard Physics Weight", value: 89, max: 100, baseline: 60, unit: "%" },
        ],
      },
    ],
  },
  {
    id: "hc-studio",
    type: "historicalChat",
    title: "The Eternal Studio Argument: Users First or Physics First?",
    context: "A 2,300-year-old philosopher, a cognitive scientist & a founder walk into a whiteboard session",
    messages: [
      {
        id: "c1",
        sender: "Aristotle",
        handle: "@lyceum_archai",
        initials: "AR",
        timestamp: "09:00",
        text: "Stop sketching screens! First deduce the irreducible axioms—what does the physical law of cost and latency permit?",
        accentColor: "#10B981",
        align: "left",
      },
      {
        id: "c2",
        sender: "Don Norman",
        handle: "@affordances",
        initials: "DN",
        timestamp: "09:02",
        text: "Careful, Aristotle. Plenty of 'physically optimal' inventions died because human beings couldn't figure out which side of the door to push.",
        accentColor: "#34D399",
        align: "right",
      },
      {
        id: "c3",
        sender: "Startup Founder",
        handle: "@ship_fast",
        initials: "SF",
        timestamp: "09:04",
        text: "Wait—so I interview 15 street vendors in Bengaluru to spot the friction, AND shred the $2 card-terminal cost down to a ₹5 QR sticker?",
        accentColor: "#F59E0B",
        align: "left",
      },
      {
        id: "c4",
        sender: "Don Norman",
        handle: "@affordances",
        initials: "DN",
        timestamp: "09:05",
        text: "Now you're cooking like a Chef. Empathy frames the right question; first principles breaks the cost floor.",
        accentColor: "#34D399",
        align: "right",
      },
    ],
  },
  {
    id: "yt-vox",
    type: "youtubeEmbed",
    videoId: "wOrmr5kT-48",
    externalUrl: "https://www.youtube.com/watch?v=wOrmr5kT-48",
    title: "Vox: How to Solve Problems Like a Designer",
    channel: "Vox • Featuring Tim Brown (IDEO)",
    duration: "5m 14s",
    curatorNote:
      "Notice how IDEO turns vague complaints into tangible rough prototypes in hours—bridging observation straight into physical testing.",
  },
  {
    id: "cq-fp",
    type: "checkpointQuiz",
    title: "Chef's Intuition Check",
    questions: [
      {
        question:
          "Why did decomposing an EV battery pack to Lithium, Nickel, and Cobalt ($80/kWh) matter when market packs cost $600/kWh?",
        options: [
          "It proved raw elements could be bought directly at retail gas stations",
          "It revealed that 85%+ of the cost was packaging & manufacturing—not an unbreakable law of physics",
          "It meant design empathy didn't matter for cars",
        ],
        correctIndex: 1,
        explanation:
          "First principles separates immutable physical floors from negotiable engineering and supply-chain habits.",
      },
      {
        question:
          "In the Hybrid Playbook, what role does Design Thinking play alongside First Principles?",
        options: [
          "It ensures the physically optimal solution actually fits human habits, mental models, and real-world trust",
          "It replaces unit economics with nicer gradients",
          "It skips prototyping completely",
        ],
        correctIndex: 0,
        explanation:
          "First principles discovers what is possible; Design Thinking ensures humans understand, trust, and love using it.",
      },
    ],
  },
  {
    id: "fr-fp",
    type: "furtherReading",
    title: "Essential Bookshelf",
    items: [
      {
        title: "The Design of Everyday Things",
        authorOrOutlet: "Don Norman",
        kind: "Book",
        note: "The foundational field guide to affordances, signifiers, conceptual models, and human-centered error prevention.",
      },
      {
        title: "Change by Design",
        authorOrOutlet: "Tim Brown (IDEO)",
        kind: "Book",
        note: "How rapid prototyping, field observation, and integrative framing unlock breakthroughs across organizations.",
      },
      {
        title: "The Great Mental Models, Vol. 1: General Thinking Concepts",
        authorOrOutlet: "Shane Parrish • Farnam Street",
        kind: "Book",
        note: "Sharp chapters on First Principles, Inversion, Second-Order Thinking, and Map vs. Territory.",
      },
    ],
  },
];

function blueprint(
  plannedTopics: string[],
  keyQuestions: string[],
  readingTitle: string,
  readingSource: string,
  readingNote: string,
  video?: { title: string; channel: string; note: string }
): LessonBlueprint {
  return {
    plannedTopics,
    keyQuestions,
    readingRecommendations: [
      { title: readingTitle, source: readingSource, note: readingNote },
    ],
    videoRecommendation: video,
  };
}

export const DESIGN_THINKING_MODULES: Module[] = [
  {
    id: "dt-mod-1-framing",
    courseId: "design-thinking",
    order: 1,
    title: "How Humans Actually Solve Problems (and Get Stuck)",
    shortLabel: "01\nProblem Framing",
    era: "Module 01",
    description:
      "Cognitive shortcuts, functional fixedness, analogy traps, and why problem framing beats premature solutions.",
    hexCoord: { q: -1, r: 0 },
    lessons: [
      {
        id: "cook-vs-chef-first-principles",
        courseId: "design-thinking",
        moduleId: "dt-mod-1-framing",
        order: 1,
        title: "The Cook vs. The Chef: Analogy vs. First Principles",
        subtitle:
          "How to strip away inherited industry assumptions and build from fundamental truths.",
        estimatedMinutes: 8,
        formats: ["Wait But Why", "The Pudding", "Interactive Lab", "YouTube"],
        era: "Lesson 1.1",
        artDirection: "blueprint",
        entities: ENTITIES,
        blocks: FLAGSHIP_COOK_VS_CHEF_BLOCKS,
      },
      {
        id: "functional-fixedness-einstellung",
        courseId: "design-thinking",
        moduleId: "dt-mod-1-framing",
        order: 2,
        title: "Functional Fixedness & The Einstellung Trap",
        subtitle: "Why expertise sometimes blinds us to the simplest solution in the room.",
        estimatedMinutes: 6,
        formats: ["Interactive Lab", "Reading"],
        era: "Lesson 1.2",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Duncker's Candle Problem & Luchins' Water Jug experiments",
            "Why 'best practices' lock teams into yesterday's constraints",
            "The Beginner's Mind reset checklist",
          ],
          ["When does domain expertise become a cognitive cage?"],
          "Thinking, Fast and Slow",
          "Daniel Kahneman",
          "Part II on cognitive ease, availability bias, and WYSIATI."
        ),
      },
      {
        id: "reframing-before-pixels",
        courseId: "design-thinking",
        moduleId: "dt-mod-1-framing",
        order: 3,
        title: "Reframing: Are You Solving the Slow Elevator?",
        subtitle: "How changing the question eliminates whole categories of wasted engineering.",
        estimatedMinutes: 7,
        formats: ["Wait But Why"],
        era: "Lesson 1.3",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "The classic Slow Elevator mirror reframe",
            "5 Whys vs. Root Constraint Mapping",
            "Separating symptoms from structural incentives",
          ],
          ["What happens when you stop speeding up the elevator and make waiting feel effortless?"],
          "Are Your Lights On?",
          "Donald Gause & Gerald Weinberg",
          "Playful masterclass on diagnosing who actually has the problem."
        ),
      },
    ],
  },
  {
    id: "dt-mod-2-engine",
    courseId: "design-thinking",
    order: 2,
    title: "Design Thinking Deep Dive — The 5-Stage Engine",
    shortLabel: "02\n5-Stage Engine",
    era: "Module 02",
    description:
      "Empathize, Define, Ideate, Prototype, Test—as a non-linear feedback loop.",
    hexCoord: { q: 0, r: -1 },
    lessons: [
      {
        id: "empathize-ethnography",
        courseId: "design-thinking",
        moduleId: "dt-mod-2-engine",
        order: 1,
        title: "Empathize: Watch What People Do, Not What They Say",
        subtitle: "Contextual inquiry, workarounds, and unspoken user friction.",
        estimatedMinutes: 7,
        formats: ["The Pudding", "YouTube"],
        era: "Lesson 2.1",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Revealed vs. stated preferences in field observation",
            "Spotting duct-tape workarounds as product goldmines",
            "Running non-leading 15-minute user interviews",
          ],
          ["Why do focus groups lie while contextual observation tells the truth?"],
          "The Mom Test",
          "Rob Fitzpatrick",
          "How to talk to users without fishing for compliments.",
          {
            title: "Introduction to Design Thinking",
            channel: "Stanford d.school",
            note: "Shows real-world rapid field empathy and messy prototype testing.",
          }
        ),
      },
      {
        id: "define-and-ideate",
        courseId: "design-thinking",
        moduleId: "dt-mod-2-engine",
        order: 2,
        title: "Define & Ideate: Point-of-View Statements & Divergent Volume",
        subtitle: "Crafting crisp 'How Might We' prompts that unlock 30 ideas in 10 minutes.",
        estimatedMinutes: 6,
        formats: ["Interactive Lab"],
        era: "Lesson 2.2",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Writing sharp 'How Might We...' problem frames",
            "Crazy 8s & separating divergent generation from convergent filtering",
            "Inversion brainstorming: 'How could we guarantee failure?'",
          ],
          ["Why does premature judgment kill the second-order breakthrough idea?"],
          "Change by Design",
          "Tim Brown",
          "Chapters 3–4 on divergent vs. convergent cycles."
        ),
      },
      {
        id: "prototype-and-test",
        courseId: "design-thinking",
        moduleId: "dt-mod-2-engine",
        order: 3,
        title: "Prototype to Think: Cardboard Before Code",
        subtitle: "Why low-fidelity tests surface flaws 10x cheaper than polished builds.",
        estimatedMinutes: 7,
        formats: ["Wait But Why", "Reading"],
        era: "Lesson 2.3",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "The Palm Pilot wooden block story",
            "Wizard-of-Oz prototypes for AI & workflow tools",
            "Measuring comprehension vs. polish during user tests",
          ],
          ["Why do users give more honest feedback on sketchy paper prototypes than glossy UIs?"],
          "Sprint",
          "Jake Knapp",
          "Practical 5-day prototype validation playbook."
        ),
      },
    ],
  },
  {
    id: "dt-mod-3-first-principles",
    courseId: "design-thinking",
    order: 3,
    title: "First Principles Thinking — Stripping Away Assumptions",
    shortLabel: "03\nFirst Principles",
    era: "Module 03",
    description:
      "Socratic questioning, Five Whys, physics-level unit economics, and constraint inversion.",
    hexCoord: { q: 1, r: -1 },
    lessons: [
      {
        id: "socratic-axiom-audit",
        courseId: "design-thinking",
        moduleId: "dt-mod-3-first-principles",
        order: 1,
        title: "The Socratic Axiom Audit",
        subtitle: "Testing every 'we have to' against physics, law, and human biology.",
        estimatedMinutes: 7,
        formats: ["Interactive Lab", "Reading"],
        era: "Lesson 3.1",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Classifying constraints: Hard Physics vs. Policy vs. Habit",
            "The 6-step Socratic cross-examination template",
            "Case example: Why rockets weren't reusable until 2015",
          ],
          ["Which constraint in your current project is actually just an unchallenged habit?"],
          "The Great Mental Models, Vol. 1",
          "Shane Parrish",
          "Includes structured First Principles & Map vs. Territory toolkits."
        ),
      },
      {
        id: "unit-economics-physics",
        courseId: "design-thinking",
        moduleId: "dt-mod-3-first-principles",
        order: 2,
        title: "Fermi Estimation & Cost-Floor Math",
        subtitle: "Back-of-the-envelope calculations that spot 10x opportunities.",
        estimatedMinutes: 8,
        formats: ["The Pudding", "Interactive Lab"],
        era: "Lesson 3.2",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Order-of-magnitude Fermi estimation",
            "Computing theoretical minimum energy, compute, or time cost",
            "Finding the gap between theoretical floor and retail price",
          ],
          ["How can 3 minutes of mental math invalidate a 40-slide pitch deck?"],
          "Street-Fighting Mathematics",
          "Sanjoy Mahajan",
          "Dimensional analysis and order-of-magnitude intuition."
        ),
      },
      {
        id: "inversion-and-second-order",
        courseId: "design-thinking",
        moduleId: "dt-mod-3-first-principles",
        order: 3,
        title: "Inversion & Second-Order Consequences",
        subtitle: "Avoid stupidity first—then trace what happens after step two.",
        estimatedMinutes: 7,
        formats: ["Wait But Why"],
        era: "Lesson 3.3",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Jacobi's 'Invert, always invert' applied to product reliability",
            "First-order metric wins vs. second-order trust collapse",
            "Pre-mortem exercises before launch",
          ],
          ["What happens 90 days after your shiny new growth hack ships?"],
          "Poor Charlie's Almanack",
          "Charlie Munger",
          "Classic essays on inversion and latticework mental models."
        ),
      },
    ],
  },
  {
    id: "dt-mod-4-hybrid",
    courseId: "design-thinking",
    order: 4,
    title: "The Hybrid Playbook — Combining Both Frameworks",
    shortLabel: "04\nHybrid Playbook",
    era: "Module 04",
    description:
      "Pairing First Principles cost/system floors with Design Thinking usability and progressive disclosure.",
    hexCoord: { q: 0, r: 0 },
    lessons: [
      {
        id: "affordances-and-zoom",
        courseId: "design-thinking",
        moduleId: "dt-mod-4-hybrid",
        order: 1,
        title: "Progressive Disclosure & Spatial Zoom",
        subtitle: "Why Atlas uses a Hex-Map at 1.0x and reveals modules only past 1.35x.",
        estimatedMinutes: 7,
        formats: ["Interactive Lab", "The Pudding"],
        era: "Lesson 4.1",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Miller's / Cowan's 4-chunk working memory limit",
            "Semantic zoom (Macro Silhouette -> Micro Nodes -> Reader)",
            "Spring physics for interruptible touch gestures on iPad",
          ],
          ["How do you pack 40+ lessons on screen without feeling like a spreadsheet?"],
          "The Design of Everyday Things",
          "Don Norman",
          "Signifiers, constraints, and natural spatial mapping."
        ),
      },
      {
        id: "explorable-explanations",
        courseId: "design-thinking",
        moduleId: "dt-mod-4-hybrid",
        order: 2,
        title: "Explorable Explanations: Text Meets Live Simulations",
        subtitle: "Learning from Bret Victor, Nicky Case, and The Pudding.",
        estimatedMinutes: 8,
        formats: ["The Pudding", "Interactive Lab"],
        era: "Lesson 4.2",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Why passive paragraphs fade while sliders build intuition",
            "Scrollytelling choreography without scroll-jacking",
            "Dual-theme design: Dark Obsidian maps vs. Warm Paper reading",
          ],
          ["When does an interactive graphic teach faster than 1,000 words?"],
          "Explorable Explanations",
          "Bret Victor (worrydream.com)",
          "The foundational essay behind interactive data journalism."
        ),
      },
      {
        id: "system-checklist-synthesis",
        courseId: "design-thinking",
        moduleId: "dt-mod-4-hybrid",
        order: 3,
        title: "The Hybrid Loop: Axiom -> Empathy -> Prototype",
        subtitle: "A repeatable 4-step operating checklist for any problem.",
        estimatedMinutes: 6,
        formats: ["Reading"],
        era: "Lesson 4.3",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Step 1: Strip assumptions to physical/economic floor",
            "Step 2: Observe real human friction in context",
            "Step 3: Build a 1-day test of the smallest wedge",
          ],
          ["How do you sequence physics analysis and user interviews in a single week?"],
          "Inspired",
          "Marty Cagan",
          "Discovery techniques pairing viability, feasibility, and usability."
        ),
      },
    ],
  },
  {
    id: "dt-mod-5-cases",
    courseId: "design-thinking",
    order: 5,
    title: "Cross-Industry Case Studies (Aerospace, Healthcare, India-Scale UPI & AI)",
    shortLabel: "05\nCase Studies",
    era: "Module 05",
    description:
      "How SpaceX, Aravind Eye Care, UPI, and modern AI interfaces broke century-old floors.",
    hexCoord: { q: -1, r: 1 },
    lessons: [
      {
        id: "case-aerospace-reusability",
        courseId: "design-thinking",
        moduleId: "dt-mod-5-cases",
        order: 1,
        title: "Aerospace: Why Throwing Away a 747 After One Flight Was Insane",
        subtitle: "Propellant = 0.3% of rocket cost; hardware reuse changes everything.",
        estimatedMinutes: 7,
        formats: ["Wait But Why"],
        era: "Lesson 5.1",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Fuel cost vs. carbon-fiber/aluminum airframe cost",
            "Propulsive landing feedback loops & rapid turnarounds",
            "Design for reusability under extreme thermal loads",
          ],
          ["Why did aerospace accept disposable vehicles for 50 years?"],
          "Liftoff",
          "Eric Berger",
          "Early engineering culture and first-principles hardware iteration."
        ),
      },
      {
        id: "case-healthcare-aravind",
        courseId: "design-thinking",
        moduleId: "dt-mod-5-cases",
        order: 2,
        title: "Healthcare: Aravind Eye Care & The ₹150 Intraocular Lens",
        subtitle: "Combining McDonald's throughput empathy with $2 lens manufacturing.",
        estimatedMinutes: 8,
        formats: ["The Pudding", "Reading"],
        era: "Lesson 5.2",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Dr. V's cataract assembly line separating surgeon skill from prep",
            "Aurolab cutting imported $200 lenses down to $2",
            "Cross-subsidizing free rural care with zero quality compromise",
          ],
          ["How can world-class surgical quality become 100x cheaper simultaneously?"],
          "Infinite Vision",
          "Pavithra Mehta & Suchitra Shenoy",
          "The story of Aravind Eye Care's compassionate systems engineering."
        ),
      },
      {
        id: "case-upi-and-ai-ux",
        courseId: "design-thinking",
        moduleId: "dt-mod-5-cases",
        order: 3,
        title: "India-Scale UPI & Designing Trustworthy AI Interfaces",
        subtitle: "Open digital rails meet human-centered interaction patterns.",
        estimatedMinutes: 8,
        formats: ["Interactive Lab", "The Pudding"],
        era: "Lesson 5.3",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "UPI's interoperable protocol vs. walled-garden card networks",
            "Voice & vernacular QR feedback loops for first-time smartphone users",
            "AI interfaces: moving from blank chatboxes to structured interactive canvases",
          ],
          ["Why do open protocols paired with 2-tap UX outscale closed super-apps?"],
          "The Art of Doing Science and Engineering",
          "Richard Hamming",
          "Thinking deeply about systems that compound over decades."
        ),
      },
    ],
  },
  {
    id: "dt-mod-6-capstone",
    courseId: "design-thinking",
    order: 6,
    title: "Personal Capstone — Build Your Own Solution",
    shortLabel: "06\nCapstone",
    era: "Module 06",
    description:
      "Pick one messy problem in your life or work, shred its assumptions, interview 3 people, and ship a prototype.",
    hexCoord: { q: 1, r: 0 },
    lessons: [
      {
        id: "capstone-problem-pick",
        courseId: "design-thinking",
        moduleId: "dt-mod-6-capstone",
        order: 1,
        title: "Step 1: Pick a Messy Problem & Run the Axiom Shredder",
        subtitle: "List 5 assumptions your target domain treats as untouchable.",
        estimatedMinutes: 8,
        formats: ["Interactive Lab"],
        era: "Lesson 6.1",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Selecting a personal workflow, civic pain, or product bottleneck",
            "Separating physical/time constraints from social habits",
            "Writing a crisp 1-sentence 'How Might We' thesis",
          ],
          ["What everyday annoyance are you tolerating purely out of habit?"],
          "Designing Your Life",
          "Bill Burnett & Dave Evans",
          "Applying Stanford d.school reframing to personal decisions."
        ),
      },
      {
        id: "capstone-field-test",
        courseId: "design-thinking",
        moduleId: "dt-mod-6-capstone",
        order: 2,
        title: "Step 2: 3 Field Observations & The 24-Hour Sketch",
        subtitle: "Observe real behavior before committing a single line of code or budget.",
        estimatedMinutes: 8,
        formats: ["Reading"],
        era: "Lesson 6.2",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Running 3 short observation sessions",
            "Sketching 3 wildly different prototypes (10-minute rule)",
            "Picking the riskiest assumption to test first",
          ],
          ["What surprised you in the first 5 minutes of watching someone else try it?"],
          "The Lean Startup",
          "Eric Ries",
          "Minimum viable experiment design."
        ),
      },
      {
        id: "capstone-ship-reflect",
        courseId: "design-thinking",
        moduleId: "dt-mod-6-capstone",
        order: 3,
        title: "Step 3: Ship, Measure Second-Order Effects & Publish",
        subtitle: "Close the loop and distill your personal first-principles playbook.",
        estimatedMinutes: 7,
        formats: ["Wait But Why", "Interactive Lab"],
        era: "Lesson 6.3",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Shipping v0.1 to 5 real users",
            "Logging what broke vs. what delighted",
            "Adding your case study to your personal Knowledge Bank",
          ],
          ["What did reality teach you that no whiteboard could predict?"],
          "The Innovator's Method",
          "Nathan Furr & Jeff Dyer",
          "Synthesizing insight, rapid testing, and scaling."
        ),
      },
    ],
  },
];

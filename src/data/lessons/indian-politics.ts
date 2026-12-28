import { ENTITIES } from "@/data/entities";
import { LessonBlueprint, Module, StoryBlock } from "@/types/curriculum";

export const FLAGSHIP_WIRING_DEMOCRACY_BLOCKS: StoryBlock[] = [
  {
    id: "ca-1947",
    type: "chapterAnchor",
    anchorLabel: "1947",
    title: "The Audacious Bet",
    subtitle:
      "Every Western pundit assumed democracy required wealth and high literacy. India decided to test the opposite.",
  },
  {
    id: "nt-1947",
    type: "narrativeText",
    dropCap: true,
    marginEntityId: "patel",
    segments: [
      {
        text: "In August 1947, India was 16% literate, reeling from Partition, and stitching together 565 semi-sovereign kingdoms under ",
      },
      { text: "Sardar Vallabhbhai Patel", entityId: "patel", emphasis: "bold" },
      {
        text: ". Most newly independent nations either froze elections or restricted ballots to property owners.",
      },
    ],
  },
  {
    id: "nt-1947-2",
    type: "narrativeText",
    marginEntityId: "ambedkar",
    segments: [
      { text: "Instead, " },
      { text: "Dr. B.R. Ambedkar", entityId: "ambedkar", emphasis: "bold" },
      {
        text: " and the Constituent Assembly skipped every gradualist ladder and wired universal adult franchise straight into Article 326—giving 173 million citizens an equal vote overnight.",
      },
    ],
  },
  {
    id: "sf-1951",
    type: "statFlash",
    figure: "173.2M",
    label: "Eligible Voters Overnight",
    context:
      "When Article 326 took effect, India enfranchised more citizens in a single stroke than the United States, United Kingdom, and France combined.",
  },
  {
    id: "bqc-shani",
    type: "bookQuoteCard",
    quote:
      "Before a single ballot was cast, the drafting of the universal electoral roll transformed millions of subjects into equal citizens on paper.",
    author: "Ornit Shani",
    bookTitle: "How India Became Democratic",
    year: "2017",
    accentNote: "Cambridge University Press",
  },
  {
    id: "ca-1950",
    type: "chapterAnchor",
    anchorLabel: "1950",
    title: "One Mathematician vs. 173 Million Names",
    subtitle:
      "How a quiet ICS officer stood up to an impatient Prime Minister—and saved 2.8 million women's names.",
  },
  {
    id: "nt-1950",
    type: "narrativeText",
    marginEntityId: "sukumar-sen",
    segments: [
      { text: "Prime Minister " },
      { text: "Jawaharlal Nehru", entityId: "nehru", emphasis: "bold" },
      {
        text: " wanted polls immediately in early 1951. His newly minted Chief Election Commissioner, Gold Medalist mathematician ",
      },
      { text: "Sukumar Sen", entityId: "sukumar-sen", emphasis: "bold" },
      {
        text: ", refused to rush until the rolls were mathematically airtight.",
      },
    ],
  },
  {
    id: "ct-women-rolls",
    type: "collapsibleTangent",
    pillLabel: "2.8 Million Entries • The Roll Crisis",
    title: "Why Sukumar Sen Deleted 2.8 Million Entries Overnight",
    summary: "No anonymous 'wife of' entries allowed on the Republic's first ledger.",
    paragraphs: [
      "When state clerks sent in preliminary voter lists from Bihar, UP, and Rajasthan, nearly 2.8 million women were listed purely as 'wife of Ram' or 'mother of Mohan'—local custom discouraged uttering a woman's given name to strangers.",
      "Sen declared the entries unconstitutional and ordered a sweeping re-registration. Politicians grumbled at the delay, yet Sen held firm: citizenship belonged to named individuals, not households.",
    ],
  },
  {
    id: "sv-electorate",
    type: "scrollyVisual",
    title: "Scale Shock: India's 1951 Electorate vs. Peer Democracies",
    subtitle:
      "Scrub across countries to see why observers called India's first election the largest administrative act in history.",
    variant: "bar-baseline",
    sliderLabel: "Country",
    steps: [
      {
        label: "India (1951)",
        caption:
          "173.2 million eligible voters—more than the US, UK, and France combined—with 83.4% non-literate citizens.",
        metrics: [
          {
            label: "Eligible Voters (Millions)",
            value: 173.2,
            max: 180,
            baseline: 98,
            unit: "M",
          },
          {
            label: "Literacy Rate",
            value: 16.6,
            max: 100,
            baseline: 85,
            unit: "%",
          },
        ],
      },
      {
        label: "United States (1952)",
        caption:
          "Even the world's wealthiest democracy had ~98M voting-age citizens—and Jim Crow still disenfranchised millions in the South.",
        metrics: [
          {
            label: "Eligible Voters (Millions)",
            value: 98,
            max: 180,
            baseline: 98,
            unit: "M",
          },
          {
            label: "Literacy Rate",
            value: 97,
            max: 100,
            baseline: 85,
            unit: "%",
          },
        ],
      },
      {
        label: "United Kingdom (1951)",
        caption:
          "Britain's electorate of 34.9M fit inside a single Indian state like Uttar Pradesh.",
        metrics: [
          {
            label: "Eligible Voters (Millions)",
            value: 34.9,
            max: 180,
            baseline: 98,
            unit: "M",
          },
          {
            label: "Literacy Rate",
            value: 98,
            max: 100,
            baseline: 85,
            unit: "%",
          },
        ],
      },
      {
        label: "France (1951)",
        caption:
          "France had only extended the vote to women six years earlier in 1944; India did so from Constitution Day One.",
        metrics: [
          {
            label: "Eligible Voters (Millions)",
            value: 24.5,
            max: 180,
            baseline: 98,
            unit: "M",
          },
          {
            label: "Literacy Rate",
            value: 96,
            max: 100,
            baseline: 85,
            unit: "%",
          },
        ],
      },
    ],
  },
  {
    id: "ca-1951",
    type: "chapterAnchor",
    anchorLabel: "1951",
    title: "Steel Boxes, Bullocks & Indelible Ink",
    subtitle:
      "How do you guarantee secret ballots when 83% of voters cannot read a candidate's name?",
  },
  {
    id: "ac-ballot",
    type: "archivalCard",
    badge: "Hardware Hack • 1951",
    title: "The Visual Symbol & Separate-Box Protocol",
    sourceCaption:
      "2.47 million steel ballot boxes • 620 million ballot slips • CSIR silver-nitrate ink",
    illustration: "ballot-box-1952",
    moreDetails:
      "Instead of printing one overwhelming text sheet, Sukumar Sen placed one sealed steel box per candidate inside the curtained booth—each painted with a vivid symbol (two bullocks, a hut, an elephant, a banyan tree). Voters simply dropped a single pre-stamped slip into their chosen symbol's box, while silver-nitrate ink prevented double voting.",
  },
  {
    id: "ps-wiring",
    type: "playableSimulation",
    title: "Election Logistics Simulator (Oct 1951 – Feb 1952)",
    subtitle:
      "Hit PLAY or scrub STEP to wire 224,000 polling booths from snowbound Himachal to coastal Travancore.",
    variant: "election-wiring",
    totalSteps: 100,
    metricLabel: "Booths Wired",
    unit: "k",
    description:
      "Because snow would cut off Himachal Pradesh's Chini and Pangi valleys by November, voting opened there on October 25, 1951—four months before the rest of India cast ballots in January–February 1952 across 68 phases.",
  },
  {
    id: "hc-warroom",
    type: "historicalChat",
    title: "1951 Election Commission War Room",
    context: "Composite reconstruction based on ECI records & press dispatches",
    messages: [
      {
        id: "w1",
        sender: "Skeptical British Journalist",
        handle: "@fleet_st_1951",
        initials: "BJ",
        timestamp: "Oct 1951",
        text: "Come now, Mr. Sen—173 million voters across jungles and deserts, and over 80% can't read. Won't they eat the ballots or vote twice?",
        accentColor: "#6B7280",
        align: "left",
      },
      {
        id: "w2",
        sender: "Sukumar Sen",
        handle: "@cec_india",
        initials: "SS",
        timestamp: "Oct 1951",
        text: "Every candidate gets a steel box with a bold icon—two bullocks, a hut, an oil lamp. And our chemists at CSIR just brewed indelible ink that stains for weeks.",
        accentColor: "#F59E0B",
        align: "right",
      },
      {
        id: "w3",
        sender: "Jawaharlal Nehru",
        handle: "@pm_nehru",
        initials: "JN",
        timestamp: "Nov 1951",
        text: "I'm covering 25,000 miles by plane, train, and jeep to speak directly to villagers. Treat them with respect and they understand every nuance.",
        accentColor: "#EA580C",
        align: "left",
      },
      {
        id: "w4",
        sender: "Skeptical British Journalist",
        handle: "@fleet_st_1951",
        initials: "BJ",
        timestamp: "Feb 1952",
        text: "45.7% turnout, peaceful queues, and barely 1% invalid votes?! Fleet Street owes India an apology.",
        accentColor: "#6B7280",
        align: "left",
      },
    ],
  },
  {
    id: "ca-1952",
    type: "chapterAnchor",
    anchorLabel: "1952",
    title: "The First Lok Sabha Arrives",
    subtitle:
      "489 seats, 53 parties, and the birth of the Nehruvian parliamentary consensus.",
  },
  {
    id: "sv-seats",
    type: "scrollyVisual",
    title: "1951–52 Lok Sabha Seat Distribution (489 Seats)",
    subtitle:
      "Scrub the counting slider from early mountain constituencies to the final 489-seat Parliament.",
    variant: "seat-distribution",
    sliderLabel: "Counting Phase",
    steps: [
      {
        label: "Phase 1 • Early Returns (95 Seats)",
        caption:
          "Early returns from Himachal, Travancore-Cochin, and urban centers show strong Congress leads alongside lively Communist and Socialist pockets.",
        metrics: [
          { label: "Seats Declared", value: 95, max: 489, baseline: 245 },
          { label: "National Turnout So Far", value: 49, max: 100, baseline: 45, unit: "%" },
        ],
        seatBreakdown: [
          { party: "Congress (INC)", seats: 62, color: "#F59E0B" },
          { party: "CPI", seats: 9, color: "#EF4444" },
          { party: "Socialist", seats: 5, color: "#FB7185" },
          { party: "Independents & Others", seats: 19, color: "#64748B" },
        ],
      },
      {
        label: "Phase 2 • Heartland Surge (290 Seats)",
        caption:
          "UP, Bihar, and Bombay sweep heavily toward the Congress 'Two Bullocks' symbol while independent kings and local fronts hold key pockets.",
        metrics: [
          { label: "Seats Declared", value: 290, max: 489, baseline: 245 },
          { label: "National Turnout So Far", value: 44, max: 100, baseline: 45, unit: "%" },
        ],
        seatBreakdown: [
          { party: "Congress (INC)", seats: 218, color: "#F59E0B" },
          { party: "CPI", seats: 12, color: "#EF4444" },
          { party: "Socialist", seats: 9, color: "#FB7185" },
          { party: "Independents & Others", seats: 51, color: "#64748B" },
        ],
      },
      {
        label: "Final Verdict • 489 Seats",
        caption:
          "Congress wins 364 of 489 seats on 45% vote share—a commanding majority paired with sharp parliamentary opposition from CPI (16) and Socialists (12).",
        metrics: [
          { label: "Seats Declared", value: 489, max: 489, baseline: 245 },
          { label: "Final Turnout", value: 45.7, max: 100, baseline: 45, unit: "%" },
        ],
        seatBreakdown: [
          { party: "Congress (INC)", seats: 364, color: "#F59E0B" },
          { party: "Independents", seats: 37, color: "#94A3B8" },
          { party: "CPI", seats: 16, color: "#EF4444" },
          { party: "Socialist", seats: 12, color: "#FB7185" },
          { party: "KMPP & Others", seats: 60, color: "#38BDF8" },
        ],
      },
    ],
  },
  {
    id: "yt-pradhanmantri",
    type: "youtubeEmbed",
    playlistId: "PLZUEx-xeivcc7d0Ufy0nNnn5c7a4w18_f",
    videoId: "gvZJQpmrHyg",
    externalUrl:
      "https://www.youtube.com/playlist?list=PLZUEx-xeivcc7d0Ufy0nNnn5c7a4w18_f",
    title: "ABP News: Pradhanmantri (Hosted by Shekhar Kapur)",
    channel: "ABP News • Season 1 Series",
    duration: "Series Playlist",
    curatorNote:
      "Shekhar Kapur's archival docuseries brings the 1947–1952 integration and election battles vividly to life—watch the opening episodes on princely integration and India's first general election.",
  },
  {
    id: "cq-1952",
    type: "checkpointQuiz",
    title: "Check Your Intuition",
    questions: [
      {
        question:
          "How did Sukumar Sen enable 83% non-literate voters to cast secret ballots without confusion?",
        options: [
          "Booth officers asked voters aloud behind a curtain",
          "One sealed steel box per candidate with a bold visual symbol inside the booth",
          "Voters wrote their candidate's initials in silver ink",
        ],
        correctIndex: 1,
        explanation:
          "Separate symbol-marked steel boxes let every citizen drop a pre-stamped slip privately—turning visual clarity into constitutional secrecy.",
      },
      {
        question:
          "In the 1951–52 verdict, what share of the 489 Lok Sabha seats did the Indian National Congress win?",
        options: ["198 seats", "245 seats", "364 seats (on ~45% vote share)"],
        correctIndex: 2,
        explanation:
          "First-past-the-post converted Congress's 45% vote share into a 364-seat supermajority while seating a diverse opposition.",
      },
    ],
  },
  {
    id: "fr-1952",
    type: "furtherReading",
    title: "Further Reading & Archives",
    items: [
      {
        title: "India After Gandhi: The History of the World's Largest Democracy",
        authorOrOutlet: "Ramachandra Guha",
        kind: "Book",
        note: "Chapter 7 ('The Biggest Gamble in History') captures the color, skepticism, and triumph of the 1951–52 vote.",
      },
      {
        title: "How India Became Democratic",
        authorOrOutlet: "Ornit Shani • Cambridge University Press",
        kind: "Book",
        note: "Shows how building the universal electoral roll between 1947 and 1950 taught citizens to claim equality before the first ballot.",
      },
      {
        title: "The 1951–52 Election Archives & Retrospectives",
        authorOrOutlet: "The Hindu & The Indian Express Archives",
        kind: "Archive",
        note: "Primary dispatches on Sukumar Sen's steel boxes, party symbols, and polling across remote mountain and island booths.",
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

export const INDIAN_POLITICS_MODULES: Module[] = [
  {
    id: "ip-mod-1-crucible",
    courseId: "indian-politics",
    order: 1,
    title: "The Ideological Crucible (1885–1947)",
    shortLabel: "1885–1947\nCrucible",
    era: "1885–1947",
    description:
      "Moderates, Swadeshi, Gandhian satyagraha, Ambedkar vs. Gandhi on caste, and the 1947 endgame.",
    hexCoord: { q: -1, r: -1 },
    lessons: [
      {
        id: "petitions-to-swadeshi",
        courseId: "indian-politics",
        moduleId: "ip-mod-1-crucible",
        order: 1,
        title: "From Drain Theory to Swadeshi (1885–1919)",
        subtitle: "How statistical critique ignited anti-colonial consciousness.",
        estimatedMinutes: 7,
        formats: ["Wait But Why", "Reading"],
        era: "1885–1919",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Dadabhai Naoroji's Drain Theory balance sheet",
            "1905 Partition of Bengal & the Swadeshi boycott toolkit",
            "Surat Split (1907) & the Lucknow Pact (1916)",
          ],
          ["Why did economic numbers radicalize early Indian lawyers faster than moral appeals?"],
          "India's Struggle for Independence",
          "Bipan Chandra",
          "Chapters 5–10 on early economic nationalism and Swadeshi mobilization."
        ),
      },
      {
        id: "gandhi-satyagraha-os",
        courseId: "indian-politics",
        moduleId: "ip-mod-1-crucible",
        order: 2,
        title: "Gandhi, Salt & The Mass Operating System",
        subtitle: "Turning non-cooperation and civil disobedience into pan-Indian coordination.",
        estimatedMinutes: 8,
        formats: ["The Pudding", "YouTube"],
        era: "1919–1942",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Champaran, Kheda & Non-Cooperation (1920)",
            "The 1930 Dandi Salt March network cascade",
            "Poona Pact (1932): Gandhi–Ambedkar debate on representation",
          ],
          ["How did a pinch of sea salt create an inescapable dilemma for the British Raj?"],
          "Gandhi: The Years That Changed the World",
          "Ramachandra Guha",
          "Covers the Salt March and Poona Pact negotiations in sharp detail."
        ),
      },
      {
        id: "partition-constitutional-endgame",
        courseId: "indian-politics",
        moduleId: "ip-mod-1-crucible",
        order: 3,
        title: "Cabinet Mission to Radcliffe's Line (1945–47)",
        subtitle: "Why federation talks collapsed and Partition accelerated.",
        estimatedMinutes: 9,
        formats: ["Reading", "Interactive Lab"],
        era: "1945–1947",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "1946 Cabinet Mission three-tier plan",
            "Direct Action Day & breakdown of interim coalition",
            "Mountbatten Plan & the 5-week Radcliffe boundary",
          ],
          ["Could a looser federal bargain in 1946 have prevented Partition?"],
          "Midnight's Furies",
          "Nisid Hajari",
          "Taut narrative of the final 18 months before August 1947."
        ),
      },
    ],
  },
  {
    id: "ip-mod-2-republic",
    courseId: "indian-politics",
    order: 2,
    title: "Wiring the Republic & The Nehruvian Consensus (1947–1964)",
    shortLabel: "1947–64\nRepublic",
    era: "1947–1964",
    description:
      "Universal suffrage, princely integration, linguistic states, and non-alignment.",
    hexCoord: { q: 0, r: -1 },
    lessons: [
      {
        id: "wiring-democracy-1952",
        courseId: "indian-politics",
        moduleId: "ip-mod-2-republic",
        order: 1,
        title: "1951–52: How to Wire the World's Largest Democracy",
        subtitle:
          "The logistics, drama, and audacious design behind India's first general election.",
        estimatedMinutes: 9,
        formats: ["The Pudding", "Wait But Why", "YouTube", "Interactive Lab"],
        era: "1947–1952",
        artDirection: "datalab",
        entities: ENTITIES,
        blocks: FLAGSHIP_WIRING_DEMOCRACY_BLOCKS,
      },
      {
        id: "integrating-565-states",
        courseId: "indian-politics",
        moduleId: "ip-mod-2-republic",
        order: 2,
        title: "Patel, Menon & The 565-Piece Jigsaw Puzzle",
        subtitle: "Junagadh, Hyderabad, Kashmir, and the Instrument of Accession.",
        estimatedMinutes: 8,
        formats: ["The Pudding", "YouTube"],
        era: "1947–1949",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "V.P. Menon's Standstill Agreement & Instrument of Accession",
            "Bhopal, Travancore, Junagadh & Operation Polo in Hyderabad",
            "Article 370 & Kashmir's accession timeline",
          ],
          ["How did Patel & Menon persuade 560+ rulers in under two years without civil war?"],
          "The Story of the Integration of the Indian States",
          "V.P. Menon",
          "First-hand account by the civil servant who drafted the accessions.",
          {
            title: "Pradhanmantri — Episode 1 & 2 (Integration of States)",
            channel: "ABP News",
            note: "Covers Patel & Menon's negotiations with Hyderabad, Junagadh, and Travancore.",
          }
        ),
      },
      {
        id: "linguistic-states-1956",
        courseId: "indian-politics",
        moduleId: "ip-mod-2-republic",
        order: 3,
        title: "1956: Why Linguistic States Saved Indian Unity",
        subtitle: "From Potti Sriramulu's fast to the States Reorganisation Act.",
        estimatedMinutes: 7,
        formats: ["Wait But Why", "Reading"],
        era: "1953–1960",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Dhar Commission & JVP skeptics vs. linguistic reality",
            "Creation of Andhra (1953) & Fazl Ali Commission (1956)",
            "Comparing India's linguistic federalism with Sri Lanka & Pakistan",
          ],
          ["Why did accommodating mother tongues reduce secessionism instead of fueling it?"],
          "India After Gandhi (Chapter 9)",
          "Ramachandra Guha",
          "Contrasts India's linguistic accommodation with neighboring language conflicts."
        ),
      },
    ],
  },
  {
    id: "ip-mod-3-centralization",
    courseId: "indian-politics",
    order: 3,
    title: "Shastri, Indira & The Centralization of Power (1964–1977)",
    shortLabel: "1964–77\nIndira Era",
    era: "1964–1977",
    description:
      "1965, the 1967 coalition shock, Congress split, 1971 war, and the 21-month Emergency.",
    hexCoord: { q: 1, r: -1 },
    lessons: [
      {
        id: "shastri-and-1967-shock",
        courseId: "indian-politics",
        moduleId: "ip-mod-3-centralization",
        order: 1,
        title: "Jai Jawan Jai Kisan & The 1967 Electoral Earthquake",
        subtitle: "How eight states slipped out of Congress hands in a single cycle.",
        estimatedMinutes: 7,
        formats: ["Wait But Why", "Reading"],
        era: "1964–1968",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Lal Bahadur Shastri, 1965 war & Green Revolution launch",
            "1967 Assembly flips: DMK in Madras & SVD coalitions in North India",
            "Origin of 'Aya Ram Gaya Ram' floor-crossing",
          ],
          ["What broke Congress's uninterrupted state monopoly in 1967?"],
          "The Indian Express — 1967 Archive",
          "The Indian Express",
          "Deep dive on the rise of anti-Congress coalition politics in 1967."
        ),
      },
      {
        id: "1969-split-1971-war",
        courseId: "indian-politics",
        moduleId: "ip-mod-3-centralization",
        order: 2,
        title: "Bank Nationalization, 1971 & Plebiscitary Power",
        subtitle: "Indira Gandhi outmaneuvers the Syndicate and reshapes South Asia.",
        estimatedMinutes: 8,
        formats: ["The Pudding", "YouTube"],
        era: "1969–1973",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "1969 Congress split & 'Garibi Hatao' direct voter appeal",
            "1971 Bangladesh Liberation War & Shimla Agreement",
            "Kesavananda Bharati (1973): Birth of the Basic Structure doctrine",
          ],
          ["How did 'Basic Structure' emerge just two years before the Emergency?"],
          "1971: A Global History of the Creation of Bangladesh",
          "Srinath Raghavan",
          "Geopolitical and domestic context of the 1971 war."
        ),
      },
      {
        id: "1975-emergency-reversal",
        courseId: "indian-politics",
        moduleId: "ip-mod-3-centralization",
        order: 3,
        title: "Midnight Arrests & The 1977 Verdict",
        subtitle: "Article 352, JP's Total Revolution, and the 44th Amendment guardrails.",
        estimatedMinutes: 9,
        formats: ["Interactive Lab", "Reading"],
        era: "1975–1977",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Allahabad High Court verdict & JP Movement",
            "21 months under MISA, press censorship & ADM Jabalpur",
            "March 1977 landslide & the 44th Constitutional Amendment",
          ],
          ["Why did an authoritarian regime voluntarily call—and lose—a free election in 1977?"],
          "Emergency Chronicles",
          "Gyan Prakash",
          "Forensic study of the institutional suspension and restoration of 1975–77."
        ),
      },
    ],
  },
  {
    id: "ip-mod-4-fractures",
    courseId: "indian-politics",
    order: 4,
    title: "Fractures, Dynasties & The Turbulent 1980s (1977–1990)",
    shortLabel: "1977–90\nFractures",
    era: "1977–1990",
    description:
      "Janata collapse, Punjab & Assam crises, 1984, Shah Bano, and Bofors.",
    hexCoord: { q: -1, r: 0 },
    lessons: [
      {
        id: "janata-experiment-1980",
        courseId: "indian-politics",
        moduleId: "ip-mod-4-fractures",
        order: 1,
        title: "The Janata Experiment & Indira's Return",
        subtitle: "Why India's first non-Congress national government imploded in 28 months.",
        estimatedMinutes: 7,
        formats: ["Wait But Why"],
        era: "1977–1982",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Morarji Desai, Charan Singh & ideological contradictions",
            "Dual-membership crisis & 1980 comeback",
            "Rise of regional satraps like N.T. Rama Rao (TDP)",
          ],
          ["Why did voters punish coalition infighting in 1980?"],
          "The Paradoxical Prime Minister / 1980s Histories",
          "The Hindu Archives",
          "Essays on NTR's 1983 Andhra sweep and regional assertion."
        ),
      },
      {
        id: "1984-tragedy-rajiv-mandate",
        courseId: "indian-politics",
        moduleId: "ip-mod-4-fractures",
        order: 2,
        title: "Punjab, 1984 & Rajiv Gandhi's 404-Seat Peak",
        subtitle: "How a historic supermajority unraveled within four years.",
        estimatedMinutes: 8,
        formats: ["Reading", "YouTube"],
        era: "1984–1987",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Operation Blue Star, assassination & anti-Sikh pogroms",
            "1984 sympathy wave (404 seats) & Anti-Defection Law (10th Schedule)",
            "Telecom revolution & Sam Pitroda vs. political missteps",
          ],
          ["How did a 404-seat majority evaporate by 1989?"],
          "24 Akbar Road",
          "Rasheed Kidwai",
          "Inside account of Congress's 1980s leadership transitions."
        ),
      },
      {
        id: "shah-bano-bofors-vp-singh",
        courseId: "indian-politics",
        moduleId: "ip-mod-4-fractures",
        order: 3,
        title: "Shah Bano, Ayodhya Locks & Bofors",
        subtitle: "How competing appeasements and anti-corruption politics shattered the center.",
        estimatedMinutes: 8,
        formats: ["The Pudding", "Reading"],
        era: "1985–1990",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Shah Bano judgment & 1986 parliamentary reversal",
            "Opening the Babri locks & V.P. Singh's Bofors crusade",
            "1989 hung Parliament: the end of single-party majority for 25 years",
          ],
          ["How did 1985–89 set the stage for both Mandal and Mandir?"],
          "The Turbulent 1980s",
          "Vinay Sitapati / Indian Express",
          "Explains the twin pivots of identity and anti-corruption politics."
        ),
      },
    ],
  },
  {
    id: "ip-mod-5-reset",
    courseId: "indian-politics",
    order: 5,
    title: "The Great Reset — 1991, Mandal & Kamandal (1990–1998)",
    shortLabel: "1990–98\nReset",
    era: "1990–1998",
    description:
      "The 3 M's—Markets, Mandal, Mandir—plus 73rd/74th local self-government.",
    hexCoord: { q: 0, r: 0 },
    lessons: [
      {
        id: "1991-forex-liberalisation",
        courseId: "indian-politics",
        moduleId: "ip-mod-5-reset",
        order: 1,
        title: "47 Tonnes of Gold: The 1991 Economic Reset",
        subtitle: "How Rao and Manmohan Singh dismantled the Licence Raj.",
        estimatedMinutes: 9,
        formats: ["Wait But Why", "Interactive Lab"],
        era: "1991",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "Two weeks of forex reserves & airlifting gold to London",
            "The July 24, 1991 Budget & delicensing industrial policy",
            "How Narasimha Rao managed a minority Parliament",
          ],
          ["Why did a minority government achieve reforms that 400-seat majorities avoided?"],
          "Half-Lion: How P.V. Narasimha Rao Transformed India",
          "Vinay Sitapati",
          "Masterful political biography of the 1991 reform maneuvering."
        ),
      },
      {
        id: "mandal-and-kamandal",
        courseId: "indian-politics",
        moduleId: "ip-mod-5-reset",
        order: 2,
        title: "Mandal & Kamandal: The Twin Realignments",
        subtitle: "OBC reservations, Rath Yatra, 1992, and the rise of caste-regional parties.",
        estimatedMinutes: 9,
        formats: ["The Pudding", "Reading"],
        era: "1990–1996",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "V.P. Singh implements 27% OBC quota & Indra Sawhney (1992)",
            "BJP's growth from 2 seats (1984) to 120 (1991) & 161 (1996)",
            "Rise of SP, BSP, RJD & vernacular caste representation",
          ],
          ["How did Mandal & Mandir permanently transform North India's party system?"],
          "India's Silent Revolution",
          "Christophe Jaffrelot",
          "Classic study of backward-caste political empowerment."
        ),
      },
      {
        id: "panchayati-raj-united-front",
        courseId: "indian-politics",
        moduleId: "ip-mod-5-reset",
        order: 3,
        title: "73rd Amendment & United Front Coalitions",
        subtitle: "Women's local quotas and the 1997 'Dream Budget.'",
        estimatedMinutes: 7,
        formats: ["Reading"],
        era: "1992–1998",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "73rd & 74th Constitutional Amendments: 3 million local seats",
            "Gowda, Gujral & the Gujral Doctrine in foreign policy",
            "S.R. Bommai judgment (1994) curbing misuse of Article 356",
          ],
          ["How did the S.R. Bommai ruling protect opposition-ruled states?"],
          "The Hindu — Bommai Judgment Explainer",
          "The Hindu",
          "Shows how the Supreme Court strengthened Indian federalism."
        ),
      },
    ],
  },
  {
    id: "ip-mod-6-coalitions",
    courseId: "indian-politics",
    order: 6,
    title: "Coalition Mastery, Kargil & The UPA Decade (1998–2014)",
    shortLabel: "1998–2014\nCoalitions",
    era: "1998–2014",
    description:
      "NDA stability under Vajpayee, Kargil, Pokhran-II, and UPA's rights-based welfare.",
    hexCoord: { q: 1, r: 0 },
    lessons: [
      {
        id: "vajpayee-nda-pokhran-kargil",
        courseId: "indian-politics",
        moduleId: "ip-mod-6-coalitions",
        order: 1,
        title: "Pokhran-II, Kargil & Coalition Dharma",
        subtitle: "How Vajpayee made a 24-party alliance govern for a full five-year term.",
        estimatedMinutes: 8,
        formats: ["Wait But Why", "YouTube"],
        era: "1998–2004",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "1998 nuclear tests & managing US sanctions",
            "1999 Kargil War & Lahore Bus diplomacy",
            "Golden Quadrilateral highways & Telecom NTP-99",
          ],
          ["What institutional tools kept a 24-party NDA coalition intact from 1999 to 2004?"],
          "Vajpayee: The Years That Changed India",
          "Shakti Sinha",
          "Insider account of NDA coalition management and infrastructure push."
        ),
      },
      {
        id: "upa-rights-and-nuclear-deal",
        courseId: "indian-politics",
        moduleId: "ip-mod-6-coalitions",
        order: 2,
        title: "RTI, MGNREGA & The 2008 Nuclear Deal",
        subtitle: "High-growth years, rights-based legislation, and Manmohan Singh's boldest stand.",
        estimatedMinutes: 8,
        formats: ["The Pudding", "Reading"],
        era: "2004–2009",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "2004 'India Shining' upset & Common Minimum Programme",
            "RTI (2005), MGNREGA (2005) & Forest Rights Act",
            "2008 Indo-US Civil Nuclear Deal confidence vote",
          ],
          ["How did rights-based laws alter citizen expectations of the Indian welfare state?"],
          "The Accidental Prime Minister / UPA Economic Reviews",
          "Sanjaya Baru / Indian Express",
          "Detailed look at UPA-I policymaking and the 2008 trust vote."
        ),
      },
      {
        id: "iac-anti-corruption-2014-shift",
        courseId: "indian-politics",
        moduleId: "ip-mod-6-coalitions",
        order: 3,
        title: "2G, Anna Hazare & The Road to 2014",
        subtitle: "Policy paralysis, Aadhaar's quiet birth, and India's smartphone inflection.",
        estimatedMinutes: 7,
        formats: ["Reading"],
        era: "2010–2014",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "India Against Corruption & Lokpal wave",
            "Launch of Aadhaar (UIDAI) & Direct Benefit Transfers",
            "Social media & televised campaigning ahead of 2014",
          ],
          ["Why did a coalition era collapse so abruptly in May 2014?"],
          "2014: The Election That Changed India",
          "Rajdeep Sardesai",
          "Reportage on the 2014 media, youth, and governance shift."
        ),
      },
    ],
  },
  {
    id: "ip-mod-7-new-era",
    courseId: "indian-politics",
    order: 7,
    title: "The New Hegemony & Today's Political Landscape (2014–Present)",
    shortLabel: "2014–Now\nNew Era",
    era: "2014–Present",
    description:
      "Return of single-party majorities, GST, Digital Public Infrastructure, and the 2024 coalition pivot.",
    hexCoord: { q: 0, r: 1 },
    lessons: [
      {
        id: "single-party-return-2014-2019",
        courseId: "indian-politics",
        moduleId: "ip-mod-7-new-era",
        order: 1,
        title: "2014 & 2019: Return of the Dominant Party",
        subtitle: "Labharthi welfare, nationalism, and structural BJP expansion.",
        estimatedMinutes: 8,
        formats: ["The Pudding", "Reading"],
        era: "2014–2019",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "First single-party Lok Sabha majority since 1984",
            "GST Council & cooperative vs. centralized fiscal federalism",
            "Welfare delivery (Ujjwala, PM-Awas, Jan Dhan) as electoral engine",
          ],
          ["How did welfare delivery and booth micro-targeting create a new electoral coalition?"],
          "The Verdict: Decoding India's Elections",
          "Prannoy Roy & Dorab Sopariwala",
          "Data-driven analysis of Indian voting behavior across decades."
        ),
      },
      {
        id: "dpi-aadhaar-upi-governance",
        courseId: "indian-politics",
        moduleId: "ip-mod-7-new-era",
        order: 2,
        title: "India Stack: Aadhaar, UPI & The Digital State",
        subtitle: "How open public digital protocols transformed welfare and retail payments.",
        estimatedMinutes: 8,
        formats: ["Interactive Lab", "The Pudding"],
        era: "2016–Present",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "JAM Trinity: Jan Dhan + Aadhaar + Mobile",
            "UPI's open protocol vs. proprietary payment networks",
            "Privacy, Puttaswamy judgment (2017) & state capacity",
          ],
          ["Why is India's Digital Public Infrastructure studied globally as a governance model?"],
          "Rebooting India",
          "Nandan Nilekani & Viral Shah",
          "Design philosophy behind population-scale digital rails."
        ),
      },
      {
        id: "2024-mandate-and-federal-balance",
        courseId: "indian-politics",
        moduleId: "ip-mod-7-new-era",
        order: 3,
        title: "2024 & The Return of Coalition Bargaining",
        subtitle: "Delimitation debates, state elections, and India's enduring voter balance.",
        estimatedMinutes: 7,
        formats: ["Wait But Why", "Reading"],
        era: "2024–Present",
        entities: ENTITIES,
        blocks: [],
        blueprint: blueprint(
          [
            "2024 verdict: 240 seats & NDA coalition partners (TDP, JD(U))",
            "North–South fiscal & upcoming delimitation tensions",
            "Institutional checks across Parliament, states, and judiciary",
          ],
          ["What did the 2024 election prove about the durability of India's constitutional balance?"],
          "How India Votes — 2024 Post-Poll Analysis",
          "Lokniti-CSDS / The Hindu",
          "Empirical breakdown of voter priorities in 2024."
        ),
      },
    ],
  },
];

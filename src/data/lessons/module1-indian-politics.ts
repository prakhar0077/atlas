import type { Lesson } from "@/types/curriculum";

/**
 * Module 1: The Ideological Crucible (1885–1947)
 * Course: Modern Indian Politics & Political History
 *
 * NOTE FOR ANTIGRAVITY:
 * Match `courseId`, `moduleId`, and lesson `id`s below to the exact IDs
 * currently registered in `src/data/courses.ts` for Module 1 (1885–1947 Crucible).
 */
export const INDIAN_POLITICS_MODULE_1_LESSONS: Lesson[] = [
  // =========================================================================
  // LESSON 1.1 — THE FOUR IDEAS OF INDIA (1885–1925)
  // =========================================================================
  {
    id: "petitions-to-swadeshi",
    courseId: "indian-politics",
    moduleId: "ip-mod-1-crucible",
    order: 1,
    title: "The Four Ideas of India",
    subtitle:
      "Before anyone fought the British together, four rival movements fought over what 'India' was even supposed to be.",
    estimatedMinutes: 11,
    formats: ["Wait But Why", "The Pudding", "Reading"],
    era: "1885–1925",
    artDirection: "sketchbook",
    entities: {
      "ao-hume": {
        id: "ao-hume",
        name: "Allan Octavian Hume",
        dates: "1829–1912",
        role: "Retired British ICS officer & INC Co-founder",
        bio: "Helped convene the first Indian National Congress in 1885, hoping an elite constitutional forum would act as a 'safety valve' against another 1857-style revolt.",
        initials: "AH",
        accentColor: "#94A3B8",
      },
      naoroji: {
        id: "naoroji",
        name: "Dadabhai Naoroji",
        dates: "1825–1917",
        role: "Grand Old Man of India & Economist",
        bio: "First Indian elected to the British Parliament (1892). Authored the 'Drain of Wealth' theory, proving British rule systematically extracted Indian capital.",
        initials: "DN",
        accentColor: "#F59E0B",
      },
      tilak: {
        id: "tilak",
        name: "Bal Gangadhar Tilak",
        dates: "1856–1920",
        role: "Leader of the 'Extremist' Wing of Congress",
        bio: "Rejected Moderate 'prayer and petition' politics. Used public Ganesh Chaturthi and Shivaji festivals to build mass nationalist mobilization—and coined 'Swaraj is my birthright.'",
        initials: "BT",
        accentColor: "#EA580C",
      },
      "syed-ahmed": {
        id: "syed-ahmed",
        name: "Sir Syed Ahmad Khan",
        dates: "1817–1898",
        role: "Educator & Founder of Aligarh Movement",
        bio: "Urged Muslims to embrace modern Western education (founding MAO College, later AMU), while warning that majoritarian British-style democracy would permanently subordinate India's Muslim minority.",
        initials: "SA",
        accentColor: "#10B981",
      },
      savarkar: {
        id: "savarkar",
        name: "Vinayak Damodar Savarkar",
        dates: "1883–1966",
        role: "Revolutionary & Ideologue of Hindutva",
        bio: "Jailed in the Cellular Jail (Andamans) for revolutionary activity. In 1923 wrote 'Essentials of Hindutva', defining Indian nationhood through shared fatherland (Pitribhu) and holy land (Punyabhu).",
        initials: "VS",
        accentColor: "#F97316",
      },
      hedgewar: {
        id: "hedgewar",
        name: "Keshav Baliram Hedgewar",
        dates: "1889–1940",
        role: "Founder of the Rashtriya Swayamsevak Sangh (RSS)",
        bio: "A former Congress activist in Nagpur who concluded Hindu society lacked internal discipline and unity. Founded the RSS in 1925 to build character through daily neighborhood shakhas.",
        initials: "KH",
        accentColor: "#D97706",
      },
      "mn-roy": {
        id: "mn-roy",
        name: "M. N. Roy",
        dates: "1887–1954",
        role: "Revolutionary & Co-founder of the CPI",
        bio: "Helped found the Communist Party of India in Tashkent (1920) and debated Lenin on colonial revolutions. Viewed British rule through global capitalism and class struggle rather than religion or elite nationalism.",
        initials: "MR",
        accentColor: "#EF4444",
      },
    },
    blocks: [
      {
        id: "1-1-anchor-intro",
        type: "chapterAnchor",
        anchorLabel: "1885",
        title: "A Polite Room in Bombay",
        subtitle: "How 72 English-educated lawyers accidentally lit a century-long argument.",
      },
      {
        id: "1-1-text-1",
        type: "narrativeText",
        dropCap: true,
        marginEntityId: "ao-hume",
        segments: [
          {
            text: "School textbooks often tell the freedom struggle like a single-player video game: ",
          },
          { text: "Good Indians vs. British Empire.", emphasis: "bold" },
          {
            text: " In reality, the period between 1885 and 1925 was a four-way ideological clash over a much harder question: ",
          },
          {
            text: "when the British eventually leave, who actually owns this country—and what holds it together?",
            emphasis: "italic",
          },
        ],
      },
      {
        id: "1-1-art-four-ideas",
        type: "editorialArt",
        imageUrl: "/images/art/lesson1-1-four-ideas.png",
        artStyle: "risograph",
        caption:
          "Four rival blueprints—Civic Congress, Muslim Safeguards, Cultural Hindutva, and Class Revolution—converging on nineteenth-century Bombay.",
        creditOrTag: "ATLAS RISOGRAPH // 1885–1925",
        bleed: true,
      },
      {
        id: "1-1-text-2",
        type: "narrativeText",
        segments: [
          {
            text: "The first blueprint arrived in December 1885, when 72 delegates gathered at Gokuldas Tejpal Sanskrit College in Bombay with the help of retired British civil servant ",
          },
          { text: "A. O. Hume", entityId: "ao-hume" },
          {
            text: ". The early Indian National Congress wasn't plotting revolution—it opened its sessions with cheers for Queen Victoria.",
          },
        ],
      },
      {
        id: "1-1-stat-delegates",
        type: "statFlash",
        figure: "72 Delegates",
        label: "December 1885 • Bombay",
        context:
          "Lawyers, journalists, and reformers convened at Gokuldas Tejpal Sanskrit College for the first Indian National Congress—opening with cheers for Queen Victoria.",
      },
      {
        id: "1-1-bqc-chandra",
        type: "bookQuoteCard",
        quote:
          "If Hume and other English liberals hoped to use the Congress as a safety-valve, the Congress leaders hoped to use Hume as a lightning conductor.",
        author: "Bipan Chandra",
        bookTitle: "India's Struggle for Independence",
        year: "1989",
        accentNote: "The Lightning Conductor Thesis",
      },
      {
        id: "1-1-text-3",
        type: "narrativeText",
        marginEntityId: "naoroji",
        segments: [
          {
            text: "These early 'Moderates'—led by thinkers like ",
          },
          { text: "Dadabhai Naoroji", entityId: "naoroji" },
          {
            text: "—genuinely believed in British liberalism. Their subjective bet was simple: if we prove with rigorous data that colonial rule is 'un-British' and draining India's wealth, fair-minded Englishmen will grant us self-governance.",
          },
        ],
      },
      {
        id: "1-1-tangent-1",
        type: "collapsibleTangent",
        pillLabel: "Wait—was Congress a British 'Safety Valve'?",
        title: "The Safety Valve Debate",
        summary:
          "Did Hume create Congress to help Indians, or to stop another 1857 rebellion?",
        paragraphs: [
          "For decades, critics—including Extremist leader Lala Lajpat Rai and later Marxist historians—argued Hume founded the INC as a 'safety valve' to let educated Indian frustration vent harmlessly through polite resolutions rather than violent uprisings.",
          "Modern historians like Bipan Chandra flip the metaphor: Indian leaders like Naoroji and Gokhale used Hume as a 'lightning conductor.' A purely Indian political body in 1885 would have been crushed immediately by the Raj; having a retired British ICS officer at the front kept the colonial state from shutting the room down.",
        ],
      },
      {
        id: "1-1-anchor-1905",
        type: "chapterAnchor",
        anchorLabel: "1905–1907",
        title: "The Split That Changed Everything",
        subtitle: "Lord Curzon partitions Bengal, and polite petitions die overnight.",
      },
      {
        id: "1-1-text-4",
        type: "narrativeText",
        marginEntityId: "tilak",
        segments: [
          {
            text: "In 1905, Viceroy Curzon sliced Bengal in two—officially for 'administrative efficiency,' politically to weaken the nerve center of Bengali nationalism by creating a Muslim-majority East Bengal. To younger leaders like ",
          },
          { text: "Bal Gangadhar Tilak", entityId: "tilak" },
          {
            text: ", twenty years of Moderate begging had produced nothing.",
          },
        ],
      },
      {
        id: "1-1-quote-tilak",
        type: "avatarQuote",
        quote:
          "We will not achieve any success in our labours if we croak once a year like a frog.",
        speaker: "Bal Gangadhar Tilak",
        role: "Extremist Congress Leader, mocking annual Moderate sessions",
        year: "1907",
        initials: "BT",
        accentColor: "#EA580C",
      },
      {
        id: "1-1-diff-mod-ext",
        type: "forensicDiff",
        title: "The Surat Split (1907): Two Theories of Power",
        subtitle:
          "How the Moderates and Extremists diagnosed British rule completely differently.",
        leftLabel: "Moderates (Naoroji / Gokhale)",
        rightLabel: "Extremists (Lal-Bal-Pal)",
        rows: [
          {
            key: "View of the British",
            leftValue: "Flawed but persuadable via law & moral appeal",
            rightValue: "Inherently extractive; yields only to pressure",
            diverges: true,
            note: "This split literally ended in shoes being thrown on stage at Surat.",
          },
          {
            key: "Core Method",
            leftValue: "Petitions, legislative councils, constitutional reform",
            rightValue: "Swadeshi (boycott), passive resistance, mass mobilization",
            diverges: true,
          },
          {
            key: "Political Base",
            leftValue: "Urban, English-educated lawyers & professionals",
            rightValue: "Lower middle class, students, cultural festivals",
            diverges: true,
            note: "Tilak's use of Hindu religious imagery energized masses—but alarmed Muslim elites.",
          },
          {
            key: "End Goal",
            leftValue: "Gradual self-government within the British Empire",
            rightValue: "Swaraj (complete self-rule) as an immediate birthright",
            diverges: true,
          },
        ],
      },
      {
        id: "1-1-anchor-1906",
        type: "chapterAnchor",
        anchorLabel: "1906",
        title: "Idea #2: The Fear of Permanent Minorityhood",
        subtitle: "Why the All-India Muslim League was born in Dhaka.",
      },
      {
        id: "1-1-text-5",
        type: "narrativeText",
        marginEntityId: "syed-ahmed",
        segments: [
          {
            text: "To understand why the All-India Muslim League formed in 1906, you have to step inside the genuine anxiety of North India's Muslim aristocracy. After 1857, the former Mughal ruling class had fallen behind in English education and government jobs. ",
          },
          { text: "Sir Syed Ahmad Khan", entityId: "syed-ahmed" },
          {
            text: " had already warned them: in a simple 'one person, one vote' democracy without safeguards, a 25% minority could be permanently outvoted by a 75% majority.",
          },
        ],
      },
      {
        id: "1-1-text-6",
        type: "narrativeText",
        segments: [
          {
            text: "When the British signaled upcoming council reforms, a delegation of Muslim nobles met Viceroy Minto in Simla (1906) and demanded ",
          },
          { text: "separate electorates", emphasis: "bold" },
          {
            text: "—reserved seats where only Muslim voters would elect Muslim representatives. The Morley-Minto Reforms of 1909 granted it. ",
          },
          {
            text: "Crucial nuance: in 1906, the League was NOT asking for Pakistan.",
            emphasis: "italic",
          },
          {
            text: " It wanted power-sharing guarantees inside an undivided India.",
          },
        ],
      },
      {
        id: "1-1-stat-1909",
        type: "statFlash",
        figure: "1909",
        label: "Morley-Minto Separate Electorates",
        context:
          "Reserved legislative seats where only Muslim voters elected Muslim representatives—31 years before Pakistan was ever demanded.",
      },
      {
        id: "1-1-anchor-1923",
        type: "chapterAnchor",
        anchorLabel: "1923–1925",
        title: "Ideas #3 & #4: Cultural Nationalism vs. Class Revolution",
        subtitle: "Hindutva, the RSS, and the Communist Party enter the arena.",
      },
      {
        id: "1-1-text-7",
        type: "narrativeText",
        marginEntityId: "savarkar",
        segments: [
          {
            text: "By the 1920s, two more radically distinct blueprints rejected the Congress's territorial nationalism from opposite directions. First, ",
          },
          { text: "V. D. Savarkar", entityId: "savarkar" },
          {
            text: " published ",
          },
          { text: "Essentials of Hindutva (1923)", emphasis: "italic" },
          {
            text: ". Unlike orthodox temple Hinduism, Savarkar framed Hindutva as a political and cultural identity: a nation belongs to those for whom India is both ",
          },
          { text: "Pitribhu", emphasis: "mono" },
          { text: " (fatherland) and " },
          { text: "Punyabhu", emphasis: "mono" },
          {
            text: " (holy land)—a definition that explicitly included Sikhs, Buddhists, and Jains, while problematizing Muslims and Christians whose sacred sites lay outside India.",
          },
        ],
      },
      {
        id: "1-1-text-8",
        type: "narrativeText",
        marginEntityId: "hedgewar",
        segments: [
          {
            text: "Two years later, in 1925, Nagpur physician ",
          },
          { text: "K. B. Hedgewar", entityId: "hedgewar" },
          {
            text: " founded the ",
          },
          { text: "Rashtriya Swayamsevak Sangh (RSS)", emphasis: "bold" },
          {
            text: ". Hedgewar's diagnosis was deeply organizational: India fell to foreign rulers not because invaders were strong, but because Hindu society was fractured by caste and complacency. Rather than contesting elections, the RSS focused on long-term cultural consolidation through daily ",
          },
          { text: "shakhas", emphasis: "italic" },
          { text: "." },
        ],
      },
      {
        id: "1-1-text-9",
        type: "narrativeText",
        marginEntityId: "mn-roy",
        segments: [
          {
            text: "In the very same year—1925—the ",
          },
          { text: "Communist Party of India (CPI)", emphasis: "bold" },
          {
            text: " formally convened in Kanpur (building on ",
          },
          { text: "M. N. Roy's", entityId: "mn-roy" },
          {
            text: " 1920 Tashkent group). To Indian Communists, religious identity was a distraction and Congress was a 'bourgeois' party of landlords and industrialists. Real freedom meant smashing both British imperialism and domestic feudalism.",
          },
        ],
      },
      {
        id: "1-1-visual-four-ideas",
        type: "scrollyVisual",
        title: "Mapping the Four Blueprints of 1925",
        subtitle:
          "Scrub across each movement to see where it placed its primary political gravity.",
        variant: "bar-baseline",
        sliderLabel: "BLUEPRINT",
        steps: [
          {
            label: "1. Indian National Congress (1885)",
            caption:
              "Territorial civic nationalism: anyone living in India is Indian. Big-tent coalition balancing landlords, industrialists, and peasants.",
            metrics: [
              { label: "Territorial / Civic Focus", value: 92, max: 100 },
              { label: "Religious / Cultural Identity", value: 25, max: 100 },
              { label: "Class Redistribution", value: 45, max: 100 },
              { label: "Mass Reach by 1925", value: 85, max: 100 },
            ],
          },
          {
            label: "2. All-India Muslim League (1906)",
            caption:
              "Minority-safeguard nationalism: initially elite constitutional protection, later evolving into separate Muslim nationhood.",
            metrics: [
              { label: "Territorial / Civic Focus", value: 35, max: 100 },
              { label: "Religious / Cultural Identity", value: 90, max: 100 },
              { label: "Class Redistribution", value: 20, max: 100 },
              { label: "Mass Reach by 1925", value: 30, max: 100 },
            ],
          },
          {
            label: "3. Hindu Mahasabha & RSS (1915 / 1925)",
            caption:
              "Civilizational / cultural nationalism: defined India through Hindu heritage (Hindutva) and grassroots cultural organization.",
            metrics: [
              { label: "Territorial / Civic Focus", value: 40, max: 100 },
              { label: "Religious / Cultural Identity", value: 95, max: 100 },
              { label: "Class Redistribution", value: 25, max: 100 },
              { label: "Mass Reach by 1925", value: 22, max: 100 },
            ],
          },
          {
            label: "4. Communist Party of India (1925)",
            caption:
              "Internationalist class politics: rejected religious nationalism and bourgeois Congress alike, organizing textile workers and peasants.",
            metrics: [
              { label: "Territorial / Civic Focus", value: 55, max: 100 },
              { label: "Religious / Cultural Identity", value: 5, max: 100 },
              { label: "Class Redistribution", value: 98, max: 100 },
              { label: "Mass Reach by 1925", value: 18, max: 100 },
            ],
          },
        ],
      },
      {
        id: "1-1-bqc-guha",
        type: "bookQuoteCard",
        quote:
          "I wished to narrate, in as rich detail as I could, the conflict-ridden history of this unnatural nation and unlikely democracy.",
        author: "Ramachandra Guha",
        bookTitle: "India After Gandhi",
        year: "2007",
        accentNote: "Prologue on Indian Pluralism",
      },
      {
        id: "1-1-chat-1925",
        type: "historicalChat",
        title: "Group Chat: 'What Even Is India?' (1925)",
        context:
          "A fictionalized collision of the actual ideological positions held by these four camps in the mid-1920s.",
        messages: [
          {
            id: "m1",
            sender: "Congress Moderate",
            handle: "@inc_civic",
            initials: "IN",
            timestamp: "10:02 AM",
            text: "Keep it simple: India is a geographic and constitutional nation. Every resident—Hindu, Muslim, Parsi, Christian—is an equal citizen.",
            accentColor: "#F59E0B",
            align: "left",
          },
          {
            id: "m2",
            sender: "Muslim League",
            handle: "@aiml_safeguards",
            initials: "ML",
            timestamp: "10:04 AM",
            text: "Easy to say when you're 75% of the electorate. Without separate electorates and weighted representation, 'equal citizenship' just means permanent Hindu majority rule.",
            accentColor: "#10B981",
            align: "right",
          },
          {
            id: "m3",
            sender: "Savarkar",
            handle: "@hindutva_1923",
            initials: "VS",
            timestamp: "10:06 AM",
            text: "Separate electorates are suicidal! Nationhood isn't a hotel lease—it's shared blood, culture, and Punyabhu. Everyone is welcome as a citizen, but the cultural core of Hindustan is Hindu.",
            accentColor: "#F97316",
            align: "left",
          },
          {
            id: "m4",
            sender: "M. N. Roy",
            handle: "@cpi_tashkent",
            initials: "MR",
            timestamp: "10:08 AM",
            text: "You're all arguing over flags and temples while British capital and Indian zamindars rob the exact same peasant. Wake me up when we talk about land and factories.",
            accentColor: "#EF4444",
            align: "right",
          },
        ],
      },
      {
        id: "1-1-quiz",
        type: "checkpointQuiz",
        title: "Quick Check: The Four Blueprints",
        questions: [
          {
            question:
              "What was the All-India Muslim League's primary demand when it was founded in 1906?",
            options: [
              "Immediate creation of a separate sovereign state called Pakistan",
              "Separate electorates and political safeguards within British India",
              "Complete boycott of all British institutions and courts",
              "Abolition of the zamindari land system",
            ],
            correctIndex: 1,
            explanation:
              "In 1906, the League was a loyalist, elite organization seeking separate electorates and representation guarantees—not Partition, which only became an official demand 34 years later in 1940.",
          },
          {
            question:
              "How did Savarkar's 1923 definition of 'Hindutva' differ from orthodox religious Hinduism?",
            options: [
              "It required strict adherence to Vedic rituals",
              "It defined nationhood politically and culturally around shared Fatherland (Pitribhu) and Holy Land (Punyabhu)",
              "It was purely an economic doctrine inspired by Dadabhai Naoroji",
              "It rejected any role for culture in politics",
            ],
            correctIndex: 1,
            explanation:
              "Savarkar—himself a rationalist—framed Hindutva as a civilizational-political identity tied to Pitribhu and Punyabhu, distinct from orthodox religious practice.",
          },
        ],
      },
      {
        id: "1-1-reading",
        type: "furtherReading",
        title: "Go Deeper",
        items: [
          {
            title: "India's Struggle for Independence",
            authorOrOutlet: "Bipan Chandra et al.",
            kind: "Book",
            note: "The classic breakdown of the Moderate–Extremist split, Swadeshi, and early ideological formations.",
          },
          {
            title: "From Plassey to Partition and After",
            authorOrOutlet: "Sekhar Bandyopadhyay",
            kind: "Book",
            note: "Balanced, sharp university-level history showing how caste, class, and communal politics intersected with Congress.",
          },
          {
            title: "Jugalbandi: The BJP Before Modi",
            authorOrOutlet: "Vinay Sitapati",
            kind: "Book",
            note: "Opening chapters offer a crisp, fair-minded explanation of Savarkar, Hedgewar, and the birth of the RSS.",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // LESSON 1.2 — FROM DRAWING ROOMS TO THE STREETS (1915–1942)
  // =========================================================================
  {
    id: "gandhi-satyagraha-os",
    courseId: "indian-politics",
    moduleId: "ip-mod-1-crucible",
    order: 2,
    title: "From Drawing Rooms to the Streets",
    subtitle:
      "Gandhi turned an elite debating club into a mass movement—and triggered the fiercest intellectual clashes in Indian history with Ambedkar, Bose, and Jinnah.",
    estimatedMinutes: 13,
    formats: ["The Pudding", "Wait But Why", "YouTube"],
    era: "1915–1942",
    artDirection: "broadsheet",
    entities: {
      gandhi: {
        id: "gandhi",
        name: "Mohandas Karamchand Gandhi",
        dates: "1869–1948",
        role: "Leader of the Indian Independence Movement",
        bio: "Returned from South Africa in 1915. Transformed Congress into a mass party via Satyagraha, Khadi, and village-level organization—while insisting moral means mattered as much as political ends.",
        initials: "MG",
        accentColor: "#F59E0B",
      },
      ambedkar: {
        id: "ambedkar",
        name: "Dr. B. R. Ambedkar",
        dates: "1891–1956",
        role: "Jurist, Economist & Champion of Dalit Rights",
        bio: "Columbia & LSE-trained scholar who argued political independence without dismantling caste would merely transfer power from British masters to upper-caste Indian elites.",
        initials: "BA",
        accentColor: "#3B82F6",
      },
      bose: {
        id: "bose",
        name: "Subhas Chandra Bose",
        dates: "1897–1945",
        role: "President of INC (1938–39) & Leader of the INA",
        bio: "Resigned from the elite ICS to fight British rule. Believed Gandhian non-violence alone wouldn't dislodge an empire; sought armed international leverage during WWII.",
        initials: "SB",
        accentColor: "#EF4444",
      },
      jinnah: {
        id: "jinnah",
        name: "Muhammad Ali Jinnah",
        dates: "1876–1948",
        role: "Constitutional Lawyer & Leader of the Muslim League",
        bio: "Once hailed as the 'Ambassador of Hindu-Muslim Unity' (Lucknow Pact, 1916). Alienated by Gandhi's mass-religious mobilization and Congress's 1937 refusal to share power, he pivoted to become the architect of Pakistan.",
        initials: "MJ",
        accentColor: "#10B981",
      },
    },
    blocks: [
      {
        id: "1-2-anchor-1915",
        type: "chapterAnchor",
        anchorLabel: "1915–1922",
        title: "The Disruption of Elite Politics",
        subtitle: "How a London-trained barrister in a dhoti hijacked the Congress—and why Jinnah walked out.",
      },
      {
        id: "1-2-text-1",
        type: "narrativeText",
        dropCap: true,
        marginEntityId: "gandhi",
        segments: [
          {
            text: "When ",
          },
          { text: "Mahatma Gandhi", entityId: "gandhi" },
          {
            text: " stepped off the ship in Bombay in 1915, Congress was still a seasonal club of English-speaking lawyers. Within five years, he rewrote its operating system: membership dropped to ",
          },
          { text: "4 annas", emphasis: "mono" },
          {
            text: ", provincial committees were reorganized along linguistic lines, and politics moved out of courtrooms into peasant fields in Champaran and Kheda.",
          },
        ],
      },
      {
        id: "1-2-art-dandi",
        type: "editorialArt",
        imageUrl: "/images/art/lesson1-2-dandi-march.png",
        artStyle: "ink-sketch",
        caption:
          "Marchers in hand-spun khadi winding toward the Arabian Sea during the 1930 Dandi Salt March.",
        creditOrTag: "ARCHIVAL INK PLATE // 1930",
        bleed: true,
      },
      {
        id: "1-2-text-2",
        type: "narrativeText",
        marginEntityId: "jinnah",
        segments: [
          {
            text: "But Gandhi's first nationwide gamble—merging the 1920 Non-Cooperation Movement with the ",
          },
          { text: "Khilafat Movement", emphasis: "bold" },
          {
            text: " (protesting Britain's dismantling of the Ottoman Caliphate)—had an explosive side effect. ",
          },
          { text: "Muhammad Ali Jinnah", entityId: "jinnah" },
          {
            text: ", then a secular constitutionalist inside Congress, was horrified. He warned Gandhi that injecting religious fervor into mass street politics would unleash forces neither of them could ever put back in the bottle.",
          },
        ],
      },
      {
        id: "1-2-sim-satyagraha",
        type: "playableSimulation",
        title: "How Satyagraha Scaled (1917–1930)",
        subtitle:
          "Step through how Gandhi turned localized grievances into a nationwide nervous system—and watch what happened when violence broke out.",
        variant: "satyagraha-network",
        totalSteps: 6,
        metricLabel: "Mobilization Wave",
        unit: "phase",
        description:
          "Tracks the leap from Champaran (1917) and Rowlatt Satyagraha (1919) to Non-Cooperation (1920), the abrupt halt at Chauri Chaura (1922), and the masterstroke of the Dandi Salt March (1930).",
      },
      {
        id: "1-2-card-salt",
        type: "archivalCard",
        badge: "POLITICAL DESIGN MASTERCLASS · 1930",
        title: "Why Salt? The Genius of the Dandi March",
        sourceCaption:
          "241 miles, 24 days, 78 marchers — and a tax every single Indian paid.",
        illustration: "salt-march-diagram",
        moreDetails:
          "When Gandhi announced he would break the British salt monopoly, both Viceroy Irwin and many Congress intellectuals laughed—how could boiling seawater topple an empire? That was the brilliance: salt cut across caste, religion, class, and language. Every household needed it, every village understood the injustice immediately, and the British looked absurd arresting people for picking up mud from their own coast.",
      },
      {
        id: "1-2-stat-dandi",
        type: "statFlash",
        figure: "241 Miles",
        label: "24 Days • The Dandi Salt March",
        context:
          "78 marchers walked from Sabarmati Ashram to the sea in 1930, turning an everyday kitchen tax into a nationwide civil disobedience wave.",
      },
      {
        id: "1-2-anchor-1932",
        type: "chapterAnchor",
        anchorLabel: "1932",
        title: "Clash #1: Gandhi vs. Ambedkar",
        subtitle: "Two moral titans—and a wound Indian politics still feels today.",
      },
      {
        id: "1-2-text-3",
        type: "narrativeText",
        marginEntityId: "ambedkar",
        segments: [
          {
            text: "If you want to understand Indian politics beyond slogans, study September 1932. ",
          },
          { text: "Dr. B. R. Ambedkar", entityId: "ambedkar" },
          {
            text: " had convinced the British at the Round Table Conferences that 'Depressed Classes' (Dalits) were a distinct political minority who needed ",
          },
          { text: "separate electorates", emphasis: "bold" },
          {
            text: "—so Dalit representatives would be accountable solely to Dalit voters, not dependent on upper-caste patronage.",
          },
        ],
      },
      {
        id: "1-2-text-4",
        type: "narrativeText",
        segments: [
          {
            text: "Gandhi, sitting in Yerwada Jail, viewed separate electorates as a permanent vivisection of Hindu society that would freeze untouchability in law forever. He began a ",
          },
          { text: "fast unto death", emphasis: "bold" },
          {
            text: ". Facing immense moral pressure—and the real risk of violent backlash against Dalits if Gandhi died—Ambedkar signed the ",
          },
          { text: "Poona Pact (1932)", emphasis: "bold" },
          {
            text: ", trading separate electorates for more reserved seats inside joint electorates. Ambedkar got seats, but felt he lost independent political leverage.",
          },
        ],
      },
      {
        id: "1-2-quote-ambedkar",
        type: "avatarQuote",
        quote:
          "Gandhiji, I have no homeland. How can I call this land my own homeland and this religion my own wherein we are treated worse than cats and dogs?",
        speaker: "Dr. B. R. Ambedkar",
        role: "Speaking to Gandhi in Bombay, August 1931",
        year: "1931",
        initials: "BA",
        accentColor: "#3B82F6",
      },
      {
        id: "1-2-bqc-ambedkar",
        type: "bookQuoteCard",
        quote:
          "Political tyranny is nothing compared to the social tyranny and a reformer who defies society is a more courageous man than a politician who defies the government.",
        author: "Dr. B. R. Ambedkar",
        bookTitle: "Annihilation of Caste",
        year: "1936",
        accentNote: "Social vs. Political Freedom",
      },
      {
        id: "1-2-anchor-1939",
        type: "chapterAnchor",
        anchorLabel: "1938–1942",
        title: "Clash #2: Gandhi vs. Subhas Chandra Bose",
        subtitle: "When 'Britain's peril is India's opportunity' collided with moral restraint.",
      },
      {
        id: "1-2-text-5",
        type: "narrativeText",
        marginEntityId: "bose",
        segments: [
          {
            text: "In 1939, ",
          },
          { text: "Subhas Chandra Bose", entityId: "bose" },
          {
            text: " ran for a second term as Congress President against Gandhi's handpicked candidate, Pattabhi Sitaramayya—and ",
          },
          { text: "Bose won", emphasis: "bold" },
          {
            text: ". Gandhi openly called Sitaramayya's defeat 'more mine than his.' Unable to get the Congress Working Committee to cooperate, Bose resigned, formed the Forward Bloc, escaped house arrest in Calcutta, and eventually led the Indian National Army (INA).",
          },
        ],
      },
      {
        id: "1-2-diff-gandhi-bose",
        type: "forensicDiff",
        title: "The Strategic Divide: Gandhi vs. Bose (1939–43)",
        subtitle: "Both wanted Purna Swaraj (total independence). They disagreed on almost everything about how to get there.",
        leftLabel: "Mahatma Gandhi",
        rightLabel: "Subhas Chandra Bose",
        rows: [
          {
            key: "World War II Strategy",
            leftValue: "Wait & negotiate morally; refused to ally with Fascist Axis powers",
            rightValue: "'Enemy's enemy is a friend'—strike immediately while Britain is weak",
            diverges: true,
          },
          {
            key: "Economic Vision",
            leftValue: "Decentralized village republics, Khadi, trusteeship",
            rightValue: "Rapid state-led industrialization & national planning",
            diverges: true,
          },
          {
            key: "Means vs. Ends",
            leftValue: "Impure violent means corrupt the freedom you win",
            rightValue: "No empire leaves peacefully without credible force",
            diverges: true,
          },
        ],
      },
      {
        id: "1-2-anchor-1937",
        type: "chapterAnchor",
        anchorLabel: "1937",
        title: "Clash #3: The Turning Point Nobody Talks About Enough",
        subtitle: "How the 1937 provincial elections radicalized Jinnah.",
      },
      {
        id: "1-2-text-6",
        type: "narrativeText",
        segments: [
          {
            text: "Here is a fact that surprises most people: in the 1937 provincial elections, ",
          },
          { text: "the Muslim League bombed", emphasis: "bold" },
          {
            text: ". It won barely 4.8% of the Muslim vote and failed to win power even in Muslim-majority Punjab and Bengal. Congress swept 8 of 11 provinces.",
          },
        ],
      },
      {
        id: "1-2-stat-1937",
        type: "statFlash",
        figure: "4.8%",
        label: "Muslim League Vote Share in 1937",
        context:
          "Before pivoting to mass mobilization, the League failed to win a single Muslim-majority province—a shock that transformed Jinnah's strategy.",
      },
      {
        id: "1-2-text-7",
        type: "narrativeText",
        segments: [
          {
            text: "In the United Provinces (UP), the League expected a coalition ministry with Congress. Flushed with victory, Congress refused—offering League leaders cabinet posts only if they dissolved the League's separate identity and merged into Congress. To ",
          },
          { text: "Jinnah", entityId: "jinnah" },
          {
            text: ", that was the point of no return: Congress would not share power as equals. Within three years, he rebuilt the League from scratch into a mass movement—and passed the ",
          },
          { text: "1940 Lahore Resolution", emphasis: "bold" },
          { text: "." },
        ],
      },
      {
        id: "1-2-bqc-nehru",
        type: "bookQuoteCard",
        quote:
          "She was like some ancient palimpsest on which layer upon layer of thought and reverie had been inscribed, and yet no succeeding layer had completely hidden or erased what had been written previously.",
        author: "Jawaharlal Nehru",
        bookTitle: "The Discovery of India",
        year: "1946",
        accentNote: "Written in Ahmednagar Fort",
      },
      {
        id: "1-2-youtube",
        type: "youtubeEmbed",
        playlistId: "PL4gSUwMBf0L0p8mciCow7pSMs0ZViBe1R",
        externalUrl:
          "https://www.youtube.com/playlist?list=PL4gSUwMBf0L0p8mciCow7pSMs0ZViBe1R",
        title: "Pradhanmantri (Season 1) — Opening Episodes",
        channel: "ABP News (Hosted by Shekhar Kapur)",
        duration: "45 min / ep",
        curatorNote:
          "Watch Episode 1 right after finishing Module 1 to see how these exact pre-1947 tensions spilled directly into the integration of princely states and the making of the new Indian state.",
      },
      {
        id: "1-2-quiz",
        type: "checkpointQuiz",
        title: "Check Your Understanding",
        questions: [
          {
            question:
              "Why did Dr. B. R. Ambedkar view the Poona Pact (1932) as a bitter compromise?",
            options: [
              "It abolished all reserved seats for Dalits in legislatures",
              "Under the pressure of Gandhi's fast, he had to give up separate electorates for reserved seats inside joint electorates",
              "It banned Dalits from joining the Indian National Congress",
              "It delayed Indian independence by ten years",
            ],
            correctIndex: 1,
            explanation:
              "Ambedkar believed that under joint electorates, upper-caste majorities in a constituency would still decide which Dalit candidate won—weakening independent Dalit political voice.",
          },
          {
            question:
              "Why were the 1937 provincial elections a major inflection point for Jinnah and the Muslim League?",
            options: [
              "The League won a landslide majority across India",
              "Congress's sweeping win and refusal to form a coalition ministry in UP convinced Jinnah that Congress would not share power with the League",
              "The British banned the Muslim League after 1937",
              "Jinnah became the Chief Minister of Bengal",
            ],
            correctIndex: 1,
            explanation:
              "Humiliated at the polls in 1937 and shut out of UP's cabinet, Jinnah concluded constitutional safeguards wouldn't hold against a dominant Congress—driving his pivot to mass Muslim nationalism.",
          },
        ],
      },
      {
        id: "1-2-reading",
        type: "furtherReading",
        title: "Primary Voices & Biographies",
        items: [
          {
            title: "Annihilation of Caste",
            authorOrOutlet: "Dr. B. R. Ambedkar",
            kind: "Book",
            note: "Read the annotated edition (with Gandhi's reply and Ambedkar's rejoinder) to see their intellectual debate unfiltered.",
          },
          {
            title: "Gandhi: The Years That Changed the World (1914–1948)",
            authorOrOutlet: "Ramachandra Guha",
            kind: "Book",
            note: "Richly documented account of Gandhi's battles with both the Raj and his Indian rivals.",
          },
          {
            title: "His Majesty's Opponent: Subhas Chandra Bose and India's Struggle against Empire",
            authorOrOutlet: "Sugata Bose",
            kind: "Book",
            note: "A nuanced portrait of Bose's political philosophy and his complex respect-yet-rivalry with Gandhi.",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // LESSON 1.3 — 1946–47: THE PARTITION ENDGAME (INTERACTIVE LAB)
  // =========================================================================
  {
    id: "partition-constitutional-endgame",
    courseId: "indian-politics",
    moduleId: "ip-mod-1-crucible",
    order: 3,
    title: "The Partition Decision Tree (1946–47)",
    subtitle:
      "Was Partition inevitable? Step inside the 18-month chess match between Nehru, Patel, Jinnah, Gandhi, and Mountbatten where every remaining option looked worse than the last.",
    estimatedMinutes: 12,
    formats: ["Interactive Lab", "The Pudding", "Reading"],
    era: "1945–1947",
    artDirection: "dossier",
    entities: {
      nehru: {
        id: "nehru",
        name: "Jawaharlal Nehru",
        dates: "1889–1964",
        role: "Congress Leader & Future First Prime Minister",
        bio: "Believed modernizing a poor, vast nation required a strong central government capable of economic planning—making a paralyzed, loose federation unacceptable to him.",
        initials: "JN",
        accentColor: "#F59E0B",
      },
      patel: {
        id: "patel",
        name: "Sardar Vallabhbhai Patel",
        dates: "1875–1950",
        role: "Congress Organizational Strongman & Future Deputy PM",
        bio: "Pragmatic realist. After seeing the Interim Government deadlock in 1946–47, concluded that 'amputating a diseased limb' was better than letting civil war destroy all of India.",
        initials: "VP",
        accentColor: "#D97706",
      },
      mountbatten: {
        id: "mountbatten",
        name: "Lord Louis Mountbatten",
        dates: "1900–1979",
        role: "Last Viceroy of British India",
        bio: "Arrived in March 1947 with a mandate to exit fast. Advanced the transfer of power from June 1948 to August 15, 1947—leaving just 73 days to divide an empire.",
        initials: "LM",
        accentColor: "#64748B",
      },
      radcliffe: {
        id: "radcliffe",
        name: "Sir Cyril Radcliffe",
        dates: "1899–1977",
        role: "Chairman of the Boundary Commissions",
        bio: "A British lawyer who had never set foot in India before July 1947. Given five weeks and outdated census maps to draw borders slicing through Punjab and Bengal.",
        initials: "CR",
        accentColor: "#475569",
      },
    },
    blocks: [
      {
        id: "1-3-anchor-1945",
        type: "chapterAnchor",
        anchorLabel: "1945–46",
        title: "The Election That Locked the Chessboard",
        subtitle: "In just eight years, the Muslim League went from 4.8% to a near-total sweep.",
      },
      {
        id: "1-3-text-1",
        type: "narrativeText",
        dropCap: true,
        segments: [
          {
            text: "After World War II, Britain was broke and desperate to leave India. Before negotiating the exit, they held provincial and central elections in the winter of 1945–46. The results didn't just count votes—",
          },
          { text: "they proved India now had two completely polarized electorates.", emphasis: "bold" },
        ],
      },
      {
        id: "1-3-art-radcliffe",
        type: "editorialArt",
        imageUrl: "/images/art/lesson1-3-radcliffe-desk.png",
        artStyle: "woodcut",
        caption:
          "Midnight, summer 1947: five weeks and outdated census maps to slice Punjab and Bengal.",
        creditOrTag: "CLASSIFIED PLATE // 1947",
        bleed: true,
      },
      {
        id: "1-3-visual-elections",
        type: "scrollyVisual",
        title: "1937 vs. 1945–46: How the Electorate Polarized",
        subtitle:
          "Scrub from 1937 to 1945–46 to see how completely the Muslim League captured reserved Muslim seats—giving Jinnah veto power.",
        variant: "seat-distribution",
        sliderLabel: "ELECTION CYCLE",
        steps: [
          {
            label: "1937 Provincial Elections (Reserved Muslim Seats: 482)",
            caption:
              "In 1937, regional parties (like Punjab's Unionists and Bengal's Krishak Praja Party) dominated Muslim seats. The League won barely a fifth.",
            metrics: [
              { label: "Muslim League Share of Muslim Seats", value: 22, max: 100, unit: "%" },
              { label: "Regional / Non-League Share", value: 78, max: 100, unit: "%" },
            ],
            seatBreakdown: [
              { party: "All-India Muslim League", seats: 106, color: "#10B981" },
              { party: "Regional & Independent Muslim Parties", seats: 350, color: "#64748B" },
              { party: "Indian National Congress (Muslim seats)", seats: 26, color: "#F59E0B" },
            ],
          },
          {
            label: "1945–46 Central Assembly (Reserved Muslim Seats: 30)",
            caption:
              "Eight years later, campaigning on a single slogan—Pakistan—the League swept 30 out of 30 Muslim seats in the Central Assembly (and 425 of 492 in provinces).",
            metrics: [
              { label: "Muslim League Share (Central)", value: 100, max: 100, unit: "%" },
              { label: "Congress Share (General Seats)", value: 91, max: 100, unit: "%" },
            ],
            seatBreakdown: [
              { party: "All-India Muslim League (Muslim Seats)", seats: 30, color: "#10B981" },
              { party: "Congress (General Seats)", seats: 57, color: "#F59E0B" },
              { party: "Others / Europeans / Independents", seats: 15, color: "#64748B" },
            ],
          },
        ],
      },
      {
        id: "1-3-stat-1946",
        type: "statFlash",
        figure: "30 / 30",
        label: "1945–46 Central Assembly Sweep",
        context:
          "In eight years, the Muslim League surged from 22% of reserved provincial seats to sweeping every single Muslim seat in the Central Assembly.",
      },
      {
        id: "1-3-anchor-1946",
        type: "chapterAnchor",
        anchorLabel: "MAY–AUG 1946",
        title: "The Last Off-Ramp: The Cabinet Mission Plan",
        subtitle: "One united India with a weak Centre—or two Indias with a strong Centre?",
      },
      {
        id: "1-3-text-2",
        type: "narrativeText",
        marginEntityId: "nehru",
        segments: [
          {
            text: "In May 1946, Britain proposed one final compromise to avoid Partition: the ",
          },
          { text: "Cabinet Mission Plan", emphasis: "bold" },
          {
            text: ". India would stay united, but with a razor-thin central government handling only Defence, Foreign Affairs, and Communications. Everything else would be run by three semi-autonomous provincial groups—two of them Muslim-majority.",
          },
        ],
      },
      {
        id: "1-3-text-3",
        type: "narrativeText",
        marginEntityId: "patel",
        segments: [
          {
            text: "Shockingly, Jinnah initially accepted it (as a stepping stone). Then, at a July 1946 press conference, ",
          },
          { text: "Jawaharlal Nehru", entityId: "nehru" },
          {
            text: " declared that once the Constituent Assembly met, it would be sovereign and not permanently bound by the grouping rules. Jinnah panicked, withdrew acceptance, and called ",
          },
          { text: "Direct Action Day (August 16, 1946)", emphasis: "bold" },
          {
            text: ". Calcutta erupted into four days of horrifying communal killings, spreading to Noakhali, Bihar, and Punjab.",
          },
        ],
      },
      {
        id: "1-3-bqc-jalal",
        type: "bookQuoteCard",
        quote:
          "The Lahore resolution should therefore be seen as a bargaining counter.",
        author: "Ayesha Jalal",
        bookTitle: "The Sole Spokesman",
        year: "1985",
        accentNote: "Revisionist Bargaining Thesis",
      },
      {
        id: "1-3-sim-shredder",
        type: "playableSimulation",
        title: "The Partition Decision Tree: Why Every Leader Folded",
        subtitle:
          "Peel back the 4 layers of the 1946–47 stalemate to see the real subjective calculus inside each leader's head.",
        variant: "assumption-shredder",
        totalSteps: 4,
        metricLabel: "Decision Layer",
        unit: "of 4",
        description:
          "Examines the four competing realities—Nehru's strong-centre state vision, Patel's Interim Government deadlock, Jinnah's 'moth-eaten' dilemma, and Britain's 73-day rush—that locked in Partition.",
        shredderLayers: [
          {
            layer: "Layer 1: Nehru's Dilemma (Unity vs. Governability)",
            legacyAssumption:
              "Common myth: Congress simply gave in to British pressure.",
            firstPrinciplesTruth:
              "Nehru believed a weak, 3-tier federal Centre with permanent League vetoes would paralyze economic planning and invite Balkanization. Better a slightly smaller, cohesive modern state than a broken federation.",
          },
          {
            layer: "Layer 2: Patel's Experience in the Interim Govt",
            legacyAssumption:
              "Common myth: Congress and the League could have co-governed peacefully.",
            firstPrinciplesTruth:
              "When the League joined the Interim Government, Finance Minister Liaquat Ali Khan blocked every Congress ministry budget. Patel concluded: 'If we don't accept Partition, we won't have one Pakistan—we'll have a Pakistan in every office.'",
          },
          {
            layer: "Layer 3: Jinnah's 'Moth-Eaten' Trap",
            legacyAssumption:
              "Common myth: Jinnah got the exact Pakistan he dreamed of.",
            firstPrinciplesTruth:
              "Jinnah wanted ALL of undivided Punjab and Bengal (including Calcutta). Patel turned his own Two-Nation logic back on him: if India must be divided by religion, then Punjab and Bengal must be sliced too—leaving Jinnah a 'truncated, moth-eaten' Pakistan.",
          },
          {
            layer: "Layer 4: Mountbatten's 73-Day Sprint",
            legacyAssumption:
              "Common myth: August 15, 1947 was carefully prepared.",
            firstPrinciplesTruth:
              "Britain moved the exit up by 10 months to escape responsibility for a looming civil war. Cyril Radcliffe had 5 weeks to draw borders, and the maps were kept secret until August 17—two days AFTER Independence.",
          },
        ],
      },
      {
        id: "1-3-stat-73days",
        type: "statFlash",
        figure: "73 Days",
        label: "Time Given to Divide an Empire of 400M People",
        context:
          "Advancing Britain's exit from June 1948 to August 15, 1947 left Sir Cyril Radcliffe five weeks and outdated maps to slice Punjab and Bengal.",
      },
      {
        id: "1-3-diff-cabinet-partition",
        type: "forensicDiff",
        title: "Cabinet Mission Plan (1946) vs. Mountbatten Plan (June 3, 1947)",
        subtitle: "What India traded away—and what it gained—by choosing Partition over loose federation.",
        leftLabel: "Cabinet Mission (United Loose Federation)",
        rightLabel: "Mountbatten Plan (Partition)",
        rows: [
          {
            key: "Central Government",
            leftValue: "Weak Centre (only Defence, Foreign Affairs, Comms)",
            rightValue: "Strong, sovereign Centre able to integrate 560+ princely states",
            diverges: true,
          },
          {
            key: "Punjab & Bengal",
            leftValue: "Undivided provinces inside Muslim-majority Groups B & C",
            rightValue: "Partitioned down the middle along Radcliffe's line",
            diverges: true,
            note: "Triggered the displacement of ~14 million people and 1–2 million deaths.",
          },
          {
            key: "Political Veto",
            leftValue: "Communal parity & group vetoes baked into the Constitution",
            rightValue: "Clear parliamentary majority without permanent communal veto",
            diverges: true,
          },
        ],
      },
      {
        id: "1-3-chat-1947",
        type: "historicalChat",
        title: "June 1947: The Room Where Partition Was Sealed",
        context:
          "How the four key voices actually reasoned in the summer of 1947.",
        messages: [
          {
            id: "p1",
            sender: "Sardar Patel",
            handle: "@home_minister",
            initials: "VP",
            timestamp: "June 2, 1947",
            text: "Look at Punjab and Bengal. The administration is collapsing. If a limb is poisoned, you amputate it to save the body—and we keep a strong Centre that can unite the princely states.",
            accentColor: "#D97706",
            align: "left",
          },
          {
            id: "p2",
            sender: "Mahatma Gandhi",
            handle: "@bapu_noakhali",
            initials: "MG",
            timestamp: "June 2, 1947",
            text: "You are both exhausted and rushing. Even if the whole of India burns, we must not concede Partition on the basis of religion. Why are my closest colleagues no longer listening to me?",
            accentColor: "#F59E0B",
            align: "right",
          },
          {
            id: "p3",
            sender: "M. A. Jinnah",
            handle: "@quaid_league",
            initials: "MJ",
            timestamp: "June 3, 1947",
            text: "Cutting Punjab and Bengal gives me a moth-eaten, truncated Pakistan. I hate the borders—but it is the only sovereign shelter left on the table. I nod yes.",
            accentColor: "#10B981",
            align: "left",
          },
          {
            id: "p4",
            sender: "Lord Mountbatten",
            handle: "@viceroy_exit",
            initials: "LM",
            timestamp: "June 3, 1947",
            text: "Splendid. August 15th it is—anniversary of Japan's surrender. Somebody hand Sir Cyril Radcliffe a ruler and a map of Punjab.",
            accentColor: "#64748B",
            align: "right",
          },
        ],
      },
      {
        id: "1-3-quote-gandhi",
        type: "avatarQuote",
        quote:
          "My life's work seems to be over. I hope God will spare me further humiliation.",
        speaker: "Mahatma Gandhi",
        role: "In Calcutta on August 15, 1947 — fasting while Delhi celebrated",
        year: "1947",
        initials: "MG",
        accentColor: "#F59E0B",
      },
      {
        id: "1-3-bqc-khan",
        type: "bookQuoteCard",
        quote:
          "Far from a spontaneous aberration, the violence of this period was frequently marked by its cold-blooded planning and execution.",
        author: "Yasmin Khan",
        bookTitle: "The Great Partition",
        year: "2007",
        accentNote: "Social History of 1947",
      },
      {
        id: "1-3-quiz",
        type: "checkpointQuiz",
        title: "Endgame Check",
        questions: [
          {
            question:
              "Why did Sardar Patel and Jawaharlal Nehru ultimately accept Partition instead of the 1946 Cabinet Mission Plan?",
            options: [
              "They wanted Punjab and Bengal to stay completely undivided",
              "They concluded a weak, veto-paralyzed federal Centre would prevent governing and unifying India, while communal violence was escalating toward civil war",
              "Gandhi personally ordered them to sign the Mountbatten Plan",
              "The Muslim League had lost all seats in the 1945–46 elections",
            ],
            correctIndex: 1,
            explanation:
              "Both Patel and Nehru prioritized a strong, functional central state capable of integrating the princely states and modernizing India over a fragile three-tier federation paralyzed by communal vetoes.",
          },
          {
            question:
              "Why did Jinnah describe the final June 3, 1947 Partition award as a 'moth-eaten' Pakistan?",
            options: [
              "Because Britain refused to grant Pakistan independence until 1950",
              "Because Congress insisted on partitioning Punjab and Bengal as well, denying Pakistan the non-Muslim halves of those provinces (including Calcutta)",
              "Because the Princely States were barred from joining Pakistan",
              "Because Pakistan received no share of the Indian Army",
            ],
            correctIndex: 1,
            explanation:
              "Jinnah had hoped for undivided Punjab and Bengal; applying the same demographic logic inside those provinces sliced both in half.",
          },
        ],
      },
      {
        id: "1-3-reading",
        type: "furtherReading",
        title: "Essential Partition Histories",
        items: [
          {
            title: "The Great Partition: The Making of India and Pakistan",
            authorOrOutlet: "Yasmin Khan",
            kind: "Book",
            note: "Captures both the high-politics rush in Delhi and the devastating human chaos on the ground.",
          },
          {
            title: "Freedom at Midnight",
            authorOrOutlet: "Dominique Lapierre & Larry Collins",
            kind: "Book",
            note: "Reads like a thriller—unmatched pacing for the Mountbatten–Radcliffe countdown of summer 1947.",
          },
          {
            title: "The Sole Spokesman: Jinnah, the Muslim League and the Demand for Pakistan",
            authorOrOutlet: "Ayesha Jalal",
            kind: "Book",
            note: "The famous revisionist thesis arguing Jinnah used the Pakistan demand as a bargaining chip for parity at an undivided Centre.",
          },
        ],
      },
    ],
  },
];
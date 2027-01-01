import type { Book, BookModule } from "@/types/books";
import type { Lesson } from "@/types/curriculum";
import { ag01 } from "@/data/lessons/ashtavakra-gita/01";
import { ag02 } from "@/data/lessons/ashtavakra-gita/02";

function articleUnit(lesson: Lesson, thumbnailImage: string): BookModule {
  return {
    id: `ag-unit-${lesson.order}`,
    bookId: lesson.courseId,
    order: lesson.order,
    unitLabel: `UNIT ${lesson.order}`,
    title: lesson.title,
    subtitle: lesson.subtitle,
    thumbnailImage,
    estimatedMinutes: lesson.estimatedMinutes,
    lessonId: lesson.id,
    slides: [],
  };
}

export const ASHTAVAKRA_GITA_BOOK: Book = {
  id: "ashtavakra-gita",
  title: "Ashtavakra Gita",
  author: "Aṣṭāvakra (traditional attribution)",
  editionOrTranslator:
    "Atlas visual edition • Informed by the Chinmaya teaching tradition",
  category: "Eastern Wisdom & Vedanta",
  tagline: "A king asks how to be free. Who does he think is bound?",
  coverImage: "/images/books/ashtavakra-gita.png",
  shelfTintColor: "rgba(24, 128, 118, 0.46)",
  accentColor: "#0F766E",
  estimatedMinutes: 53,
  modules: [
    articleUnit(ag01, "/images/art/agd-01.svg"),
    articleUnit(ag02, "/images/art/agd-02.svg"),

    // =========================================================================
    // UNIT 3: The Marvellous Self — Rope, Snake & Illusion of Suffering
    // =========================================================================
    {
      id: "ag-unit-3",
      bookId: "ashtavakra-gita",
      order: 3,
      unitLabel: "UNIT 3",
      title: "The Marvellous Self",
      subtitle:
        "The rope and the snake, the 2 AM overthinking spiral, and Janaka's explosive 'Aho!' awakening.",
      thumbnailImage: "/images/books/ashtavakra/unit3-rope-snake.svg",
      estimatedMinutes: 7,
      slides: [
        {
          id: "ag-u3-s1",
          slideType: "visual-concept",
          eyebrow: "VERSE 2.7 · VIVARTA (SUPERIMPOSITION)",
          headline: "You don't kill the snake with a stick—you flip on the light",
          body: "Suddenly, King Janaka wakes up laughing in disbelief: 'Just as a harmless coiled rope in dim twilight looks like a deadly cobra, I hallucinated a fragile, suffering little universe inside my own infinite Self!' Knowledge doesn't fight suffering to the death; it simply illuminates that the monster was never there.",
          deepDiveExample: {
            label: "Swami Chinmayananda on Vivarta (Illusion)",
            content:
              "In Advaita Vedanta, 'Vivarta' means an apparent transformation that never actually changes the underlying reality. The rope did NOT chemically mutate into a viper and then back into hemp when you shone your flashlight. It was 100% rope the entire time you were sweating and screaming! Similarly, Chinmayananda explains that inner bondage isn't a concrete wall needing dynamite; it's a low-light misreading of who you are. One honest flash of clarity dissolves panic completely—no dead snake to sweep away afterward.",
          },
          visual: {
            kind: "generated-art",
            imageUrl: "/images/books/ashtavakra/unit3-rope-snake.svg",
          },
          sourceFooter: "Insight from Ashtavakra Gita · Verse 2.7 (Swami Chinmayananda)",
        },
        {
          id: "ag-u3-s2",
          slideType: "original-example",
          eyebrow: "MODERN ANXIETY DECODED",
          headline: "The 2 AM 'Let's talk tomorrow' snake",
          body: "Every modern human has been bitten by a phantom rope at 2 AM. Your manager sends three neutral words: 'Let's talk tomorrow.' That message is the rope. Within four minutes, your dark bedroom turns it into a full-blown cobra: 'I'm getting fired, my career is finished, everyone secretly hates me.'",
          deepDiveExample: {
            label: "Original Example · Turning On the Flashlight",
            content:
              "Notice the bizarre power of a hallucinated snake: your blood pressure rises, sleep vanishes, and your chest tightens as if a real viper were coiled under your desk—all caused by an unverified story projected onto neutral text! Next morning, the conversation turns out to be about shifting a deadline by two days. Practicing Ashtavakra's rope-and-snake filter means catching the projection mid-spiral: 'What is the actual hemp rope (bare fact) here, and what is the dramatic cobra shadow my tired mind painted around it?'",
          },
          visual: {
            kind: "split-metaphor",
            labels: [
              { text: "The Rope · 3 Neutral Words", side: "left", color: "#0F766E" },
              { text: "The Snake · 2 AM Catastrophe", side: "right", color: "#B45309" },
            ],
          },
          sourceFooter: "Insight from Ashtavakra Gita · Applied Ch. 2 (Swami Chinmayananda)",
        },
        {
          id: "ag-u3-s3",
          slideType: "quote-commentary",
          eyebrow: "VERSE 2.1 · THE CHAPTER SHIFT",
          headline: "Aho! Oh, how marvellous—for so long I fooled myself",
          body: "Chapter 2 flips dramatically: the teacher falls silent and the student erupts into poetic awe. 'Aho!' Janaka exclaims—the Sanskrit gasp of pure wonder. 'Spotless, utterly peaceful, pure Awareness am I, beyond nature's tug-of-war—all this time I was tricked into playing small!'",
          deepDiveExample: {
            label: "Swami Chinmayananda · Why Awakening Feels Like Relief",
            content:
              "Chinmayananda points out that true spiritual insight never makes a person stiff, self-righteous, or solemnly tragic. It produces Janaka's exact response: amazed laughter and deep, shoulder-dropping relief! It's like searching your entire house for twenty minutes in panic—only to realize your reading glasses were resting on top of your own forehead the entire time. You don't gain a new soul; you burst out laughing at how thoroughly you overlooked what was right here.",
          },
          visual: {
            kind: "sanskrit-verse",
            sanskritText: "अहो निरञ्जनः शान्तो बोधोऽहं प्रकृतेः परः ।",
            transliteration: "Aho nirañjanaḥ śānto bodho'haṁ prakṛteḥ paraḥ",
          },
          sourceFooter: "Insight from Ashtavakra Gita · Verse 2.1 (Swami Chinmayananda)",
        },
        {
          id: "ag-u3-s4",
          slideType: "animated-diagram",
          eyebrow: "PSYCHOLOGICAL MECHANIC",
          headline: "Why wrestling your thoughts makes the snake stronger",
          body: "If you grab a broom and try to beat up a shadow-cobra on a dim path, you only convince your nervous system harder that the threat is real. Fighting anxious thoughts gives them oxygen. Stepping back quietly and switching on the flashlight of Witness-awareness collapses the illusion on its own.",
          deepDiveExample: {
            label: "Real-Life Application · The Flashlight Check",
            content:
              "Notice how trying NOT to think of an embarrassing memory guarantees you replay it in 4K. That is wrestling the snake. Instead, borrow Ashtavakra's effortless posture: let the thought stand in the light without arguing or feeding it. Simply note, 'Ah—an old fear projection is playing right now.' Deprived of your panic and belief, even the loudest snake quietly relaxes back into plain, harmless hemp rope.",
          },
          visual: {
            kind: "animated-svg-diagram",
            diagramVariant: "rope-and-snake",
          },
          sourceFooter: "Insight from Ashtavakra Gita · Ch. 2 Reflection (Swami Chinmayananda)",
        },
      ],
    },

    // =========================================================================
    // UNIT 4: Waves on the Ocean — Seeing the Self in All
    // =========================================================================
    {
      id: "ag-unit-4",
      bookId: "ashtavakra-gita",
      order: 4,
      unitLabel: "UNIT 4",
      title: "Waves on the Ocean",
      subtitle:
        "Why jealousy collapses at the waterline, gold jewelry's secret, and Ashtavakra's sharp test of Janaka.",
      thumbnailImage: "/images/books/ashtavakra/unit4-ocean-waves.svg",
      estimatedMinutes: 7,
      slides: [
        {
          id: "ag-u4-s1",
          slideType: "visual-concept",
          eyebrow: "VERSE 2.4 · SHARED SUBSTRATUM",
          headline: "A small wave envying a giant wave is pure comedy",
          body: "Waves crest, foam explodes, tiny bubbles shimmer—and then every single shape melts effortlessly back into the exact same ocean. Imagine a three-foot wave feeling inferior next to a thirty-foot wave, when both are literally 100% seawater wearing temporary haircuts.",
          deepDiveExample: {
            label: "Swami Chinmayananda · Melting Comparison & Envy",
            content:
              "Chinmayananda observes that almost all modern misery comes from forgetting the water and obsessing over wave-height: salaries, follower counts, house sizes, titles. When you recognize the single infinite Consciousness rising as every person and moment, chronic envy starts feeling slightly absurd—like your left hand getting jealous because your right hand holds the pen. You can still play your unique wave-role enthusiastically, without mistaking temporary height for actual worth.",
          },
          visual: {
            kind: "generated-art",
            imageUrl: "/images/books/ashtavakra/unit4-ocean-waves.svg",
          },
          sourceFooter: "Insight from Ashtavakra Gita · Verse 2.4 (Swami Chinmayananda)",
        },
        {
          id: "ag-u4-s2",
          slideType: "original-example",
          eyebrow: "THE JEWELER'S EYE",
          headline: "Gold rings, chains, and broken earrings are all one gold",
          body: "Walk into a jeweler's shop with a royal crown, a wedding ring, and a bent antique earring. A crowd argues over which design looks trendier; the jeweler ignores the drama and simply weighs the 24-karat gold. Atma-drishti is training your eyes to see the gold in every human you meet.",
          deepDiveExample: {
            label: "Original Example · Seeing Past Temporary Shapes",
            content:
              "Think of how differently you navigate a room when you keep the jeweler's eye awake. The barista, the CEO, the stressed commuter, and the difficult colleague are simply different ornaments shaped out of the exact same living Awareness. Forms change shape, rust, or go out of style every decade—nobody ever says 'a ring is superior gold to a bangle.' Knowing the shared gold lets you treat everyone with effortless dignity without acting fake or submissive.",
          },
          visual: {
            kind: "split-metaphor",
            labels: [
              { text: "Crowd Eye · Ring vs. Broken Chain", side: "left", color: "#B45309" },
              { text: "Jeweler Eye · Pure 24K Gold", side: "right", color: "#0F766E" },
            ],
          },
          sourceFooter: "Insight from Ashtavakra Gita · Ch. 2 Analogy (Swami Chinmayananda)",
        },
        {
          id: "ag-u4-s3",
          slideType: "quote-commentary",
          eyebrow: "CHAPTER 3 · THE TEACHER'S ROAST",
          headline: "Eloquent words don't fool a real master",
          body: "Right after Janaka delivers breathtaking poetry about cosmic oneness, Ashtavakra doesn't hand out a trophy—he puts him on the spot! 'If you truly know you are the infinite Self, King, why does even a flicker of greed, fear, or attachment to your palace still tug at your heart?'",
          deepDiveExample: {
            label: "Swami Chinmayananda · The Trap of 'Spiritual Fluency'",
            content:
              "Chapter 3 is Ashtavakra's timeless check against spiritual bypassing. Today it's shockingly easy to read ten philosophy books, drop terms like 'non-duality' at dinner, and feel very enlightened—until someone scratches our parked car or skips us for a promotion. Ashtavakra refuses to confuse pretty vocabulary with lived equanimity. The real exam of Vedanta happens not while quoting verses on a quiet cushion, but in how lightly you hold praise, criticism, money, and loss in the middle of Tuesday afternoon.",
          },
          visual: {
            kind: "sanskrit-verse",
            sanskritText: "अविनाशिनमात्मानमेकं विज्ञाय तत्त्वतः । तवात्मज्ञस्य धीरस्य कथमर्थार्जने रतिः ॥",
            transliteration:
              "Avināśinam ātmānam ekaṁ vijñāya tattvataḥ / Tavātmajñasya dhīrasya katham arthārjane ratiḥ",
          },
          sourceFooter: "Insight from Ashtavakra Gita · Verse 3.1 (Swami Chinmayananda)",
        },
        {
          id: "ag-u4-s4",
          slideType: "reflection-check",
          eyebrow: "JANAKA'S FAMOUS TEST",
          headline: "'Even if Mithila burns, nothing of mine is burned'",
          body: "Janaka famously ruled a wealthy kingdom while holding an astonishing inner stance: 'Infinite is my wealth, yet nothing is mine. Even if my capital Mithila burns to ashes, nothing that is truly mine is lost.' How do you build boldly in the world without chaining your peace to the scoreboard?",
          deepDiveExample: {
            label: "Real-Life Application · Building Without Clinging",
            content:
              "Notice that Janaka didn't burn down his own palace to prove he was spiritual! He ran Mithila decisively, repaired roads, settled disputes, and protected citizens—yet his inner worth wasn't stapled to whether every project succeeded. Think of your own goals (a career, a game you're building, relationships): pour 100% craft and care into the work, while quietly refusing to hand over your peace as collateral to unpredictable outcomes.",
          },
          visual: {
            kind: "animated-svg-diagram",
            diagramVariant: "witness-vs-mind",
            labels: [
              { text: "Kingdom / Scoreboard", side: "left", color: "#D97706" },
              { text: "Untouched Center", side: "right", color: "#0F766E" },
            ],
          },
          sourceFooter: "Insight from Ashtavakra Gita · Ch. 3–4 (Swami Chinmayananda)",
        },
      ],
    },

    // =========================================================================
    // UNIT 5: Action Without Doership — The Movie Screen & The Ego
    // =========================================================================
    {
      id: "ag-unit-5",
      bookId: "ashtavakra-gita",
      order: 5,
      unitLabel: "UNIT 5",
      title: "Action Without Doership",
      subtitle:
        "The unburned cinema screen, dissolving 'Kartritva' anxiety, and the hilarious trap of spiritual ambition.",
      thumbnailImage: "/images/books/ashtavakra/unit5-movie-screen.svg",
      estimatedMinutes: 6,
      slides: [
        {
          id: "ag-u5-s1",
          slideType: "visual-concept",
          eyebrow: "CH. 5–15 · THE SIGNATURE METAPHOR",
          headline: "Blazing fires and floods never burn or wet the movie screen",
          body: "Watch an epic blockbuster unfold on a giant cinema screen: infernos roar, monsoons drench whole armies, golden crowns tumble into dust. Then the house lights flicker on—and the pure white canvas stays spotless, completely dry, cool, and unscarred. You are that screen.",
          deepDiveExample: {
            label: "Swami Chinmayananda · The Screen & The Plot",
            content:
              "Chinmayananda loves the cinema-screen metaphor because it instantly resolves life's biggest paradox: you don't need to freeze the movie or turn off the projector to be peaceful! Peace doesn't require boring, conflict-free days. Peace is simply remembering your true nature as the untouched white screen that allows fire, rain, comedy, and heartbreak to play vividly across it without soaking up a single drop of damage.",
          },
          visual: {
            kind: "generated-art",
            imageUrl: "/images/books/ashtavakra/unit5-movie-screen.svg",
          },
          sourceFooter: "Insight from Ashtavakra Gita · Ch. 5–15 (Swami Chinmayananda)",
        },
        {
          id: "ag-u5-s2",
          slideType: "visual-concept",
          eyebrow: "KARTRITVA · DISMANTLING THE EGO TAX",
          headline: "Doing is effortless; 'Doership' is what burns you out",
          body: "Ashtavakra never tells King Janaka to resign and disappear into a Himalayan cave. He dismantles Kartritva—the tense inner narrator whispering 'I am doing this, what if I fail, what will they think of me?' Drop the narrator, and the exact same action keeps flowing—with half the fatigue.",
          deepDiveExample: {
            label: "Swami Chinmayananda · Action vs. Anxious Ownership",
            content:
              "Notice how tiring life feels when every email, workout, and creative task carries an invisible emotional backpack labeled 'My entire identity depends on this!' That backpack is Kartritva (sense of doership). It turns simple effort into chronic friction. When you act wholeheartedly as a calm instrument—doing what needs to be done cleanly right now, without dramatizing the doer—quality goes up while mental exhaustion plunges.",
          },
          visual: {
            kind: "split-metaphor",
            labels: [
              { text: "Doership · 'What if I fail?'", side: "left", color: "#B45309" },
              { text: "Clean Action · Wholehearted Focus", side: "right", color: "#0F766E" },
            ],
          },
          sourceFooter: "Insight from Ashtavakra Gita · Ch. 10–12 (Swami Chinmayananda)",
        },
        {
          id: "ag-u5-s3",
          slideType: "original-example",
          eyebrow: "MODERN EQUIVALENT",
          headline: "Why athletes in 'Flow State' stop thinking about themselves",
          body: "Think of a cricketer timing a cover drive off a 145 km/h ball, or a jazz pianist improvising effortlessly. The moment the anxious ego ('Wait, don't mess up—everyone is watching!') vanishes, reflexes sharpen, movement turns liquid, and time seems to slow down. Flow is a tiny glimpse of action without doership.",
          deepDiveExample: {
            label: "Original Example · Getting Out of Your Own Way",
            content:
              "Ever noticed how you walk completely naturally across a room—until someone points a camera at you and says 'walk normally'? Instantly you become stiff and robotic! Why? Because the self-conscious doer hijacked a naturally intelligent process. Life works the exact same way: when over-controlling micromanagement steps back, intuition, skill, and composure rise right to the surface.",
          },
          visual: {
            kind: "animated-svg-diagram",
            diagramVariant: "witness-vs-mind",
            labels: [
              { text: "Anxious Narrator", side: "left", color: "#D97706" },
              { text: "Effortless Flow", side: "right", color: "#0F766E" },
            ],
          },
          sourceFooter: "Insight from Ashtavakra Gita · Applied Flow (Swami Chinmayananda)",
        },
        {
          id: "ag-u5-s4",
          slideType: "quote-commentary",
          eyebrow: "THE ULTIMATE PARADOX",
          headline: "Even chasing 'enlightenment' can become an ego project",
          body: "In one of the wittiest twists in world philosophy, Ashtavakra catches the spiritual seeker red-handed: frantically forcing your mind to 'stop thinking' or bragging about meditation streaks is just the ego wearing prayer beads. True stillness arrives not by straining harder, but when the striver finally exhales.",
          deepDiveExample: {
            label: "Swami Chinmayananda · Dropping Spiritual Tension",
            content:
              "Chinmayananda points out that trying to wrestle your mind into silence is like trying to smooth ripples on a pond by slapping the water harder with both hands—you just create bigger waves! Meditation stops feeling like homework the moment you stop demanding a dramatic cosmic trophy from it. Sit lightly, drop the demand to 'achieve' a special state, and notice the quiet stillness that was already humming beneath the noise.",
          },
          visual: {
            kind: "sanskrit-verse",
            sanskritText: "ध्यानं त्यजसि चेत् तात सुखं स्वात्मानमाप्स्यसि ।",
            transliteration: "Drop even the strain of trying to grasp stillness—rest naturally as what you are",
          },
          sourceFooter: "Insight from Ashtavakra Gita · Ch. 11 & 15 (Swami Chinmayananda)",
        },
      ],
    },

    // =========================================================================
    // UNIT 6: The Jivanmukta — Living Free in the Middle of the World
    // =========================================================================
    {
      id: "ag-unit-6",
      bookId: "ashtavakra-gita",
      order: 6,
      unitLabel: "UNIT 6",
      title: "The Jivanmukta",
      subtitle:
        "What real freedom looks like in a noisy street, the dry leaf in the wind, and a 1-minute daily reset.",
      thumbnailImage: "/images/books/ashtavakra/unit6-jivanmukta.svg",
      estimatedMinutes: 7,
      slides: [
        {
          id: "ag-u6-s1",
          slideType: "visual-concept",
          eyebrow: "CH. 18–20 · LIVING LIBERATION",
          headline: "Completely ordinary outside. Utterly unshakeable inside.",
          body: "Hollywood pictures an enlightened sage levitating silently on a lonely mountaintop. Ashtavakra paints someone far cooler: a Jivanmukta ('liberated while living') who walks comfortably through bustling markets, laughs warmly, builds meaningful work, and eats dinner—without a shred of anxious clinging underneath.",
          deepDiveExample: {
            label: "Swami Chinmayananda · Masters of Life, Not Fugitives",
            content:
              "Chinmayananda insists Vedanta does not create withdrawn zombies or humorless mystics. The Jivanmukta enjoys a sunrise more vividly than anyone else because they aren't nervously trying to freeze it in place! They grieve when something hurts, laugh heartily at good jokes, handle hard conversations cleanly—and move right on without lugging resentment or nostalgia into tomorrow.",
          },
          visual: {
            kind: "generated-art",
            imageUrl: "/images/books/ashtavakra/unit6-jivanmukta.svg",
          },
          sourceFooter: "Insight from Ashtavakra Gita · Ch. 18 (Swami Chinmayananda)",
        },
        {
          id: "ag-u6-s2",
          slideType: "original-example",
          eyebrow: "ASHTAVAKRA'S FAMOUS IMAGE",
          headline: "Moving through life like a dry leaf in the wind",
          body: "Ashtavakra compares the free person to a crisp dry leaf carried effortlessly by the breeze. When wind lifts it skyward, it doesn't boast 'I conquered the heavens!' When wind sets it down in the grass, it doesn't weep 'I've failed!' It stays light, adaptable, and fully present wherever the current lands.",
          deepDiveExample: {
            label: "Original Example · Lightness Without Passivity",
            content:
              "Being like a dry leaf does NOT mean having zero plans or letting people walk over you. It means staying psychologically un-rigid when real life throws detours: delayed flights, sudden reorganizations, unexpected wins. Most suffering comes from screaming at the wind because we demanded a south breeze today. The sage uses smart sails when steering is useful—and lets go effortlessly the second weather shifts.",
          },
          visual: {
            kind: "split-metaphor",
            labels: [
              { text: "Heavy Stone · Fights Every Detour", side: "left", color: "#B45309" },
              { text: "Dry Leaf · Light & Adaptable", side: "right", color: "#0F766E" },
            ],
          },
          sourceFooter: "Insight from Ashtavakra Gita · Verse 18.21 (Swami Chinmayananda)",
        },
        {
          id: "ag-u6-s3",
          slideType: "quote-commentary",
          eyebrow: "CHAPTER 20 · THE FINAL DISSOLUTION",
          headline: "When the nightmare ends, you stop bragging about the tiger",
          body: "At the pinnacle of Chapter 20, even the spiritual scoreboard disappears. Once you wake up safely from a terrifying nightmare, do you spend breakfast dramatically bragging that you defeated the dream-tiger? No—you smile and pour your tea. Even the labels 'bondage' and 'liberation' quietly evaporate.",
          deepDiveExample: {
            label: "Swami Chinmayananda · Closing Silence",
            content:
              "In the final verses, Ashtavakra removes the very last crutch: the concept of being a 'seeker' who achieved 'enlightenment.' As long as you loudly declare 'I am liberated!', there is still a subtle ego standing on stage holding a microphone. Chinmayananda leaves readers in expansive, smiling silence—nothing left to prove, nothing missing from this moment, free to live generously and playfully right here.",
          },
          visual: {
            kind: "sanskrit-verse",
            sanskritText: "क्व बन्धः क्व च वा मोक्षः क्व हर्षः क्व विषादिता ।",
            transliteration: "Where now is bondage? Where liberation? Where feverish joy or bleak despair?",
          },
          sourceFooter: "Insight from Ashtavakra Gita · Ch. 20 (Swami Chinmayananda)",
        },
        {
          id: "ag-u6-s4",
          slideType: "reflection-check",
          eyebrow: "YOUR 60-SECOND TAKEAWAY",
          headline: "The 1-Minute Daily Ashtavakra Reset",
          body: "Four crisp breaths whenever the day gets loud: (1) Pause the scroll—drop Charma-drishti labels. (2) Spot the phantom 2 AM snake and shine the flashlight on bare facts. (3) Step back from the burning movie to the untouched white screen. (4) Re-enter action lightly—full effort, zero doership.",
          deepDiveExample: {
            label: "Real-Life Practice · Bringing All 6 Units Together",
            content:
              "Bookmark this final card and revisit it once a day for a week:\n• Seconds 0–15: Relax your jaw and shoulders. Ask: 'Am I judging skin (Charma-drishti) or seeing clearly?'\n• Seconds 15–30: Name the mood passing through without calling it 'me' ('Anxiety is weather in the sky').\n• Seconds 30–45: Separate bare fact (rope) from catastrophic story (snake).\n• Seconds 45–60: Pick the one clean next action right in front of you—and do it calmly, like Janaka ruling Mithila with an unburned center.",
          },
          visual: {
            kind: "animated-svg-diagram",
            diagramVariant: "rope-and-snake",
          },
          sourceFooter: "Complete Synthesis · Ashtavakra Gita (Swami Chinmayananda)",
        },
      ],
    },
  ],
};

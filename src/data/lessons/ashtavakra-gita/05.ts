import type { Lesson } from "@/types/curriculum";

export const ag05: Lesson = {
  id: "agd-unbound-mind",
  courseId: "ashtavakra-gita",
  moduleId: "agd-c",
  order: 1,
  title: "Portrait of the Unbound Mind",
  subtitle:
    "A king, a cracked river bridge, and the splinter left behind by a good decision.",
  era: "Ch. 17–19",
  estimatedMinutes: 8,
  artDirection: "zine",
  formats: ["Reading", "Interactive Lab"],
  blocks: [
    /* ── Movement 1 — A Concrete Disturbance ── */
    {
      id: "agd-05-m1",
      type: "chapterAnchor",
      anchorLabel: "Ch. 17 · Opening",
      title: "The Cracked Pier at Dawn",
      scrollTitle: "Follow the hand",
      subtitle:
        "A signature tells us who issued the order. It never tells us what is inside their head.",
    },
    {
      id: "agd-05-p01",
      type: "narrativeText",
      dropCap: true,
      segments: [
        {
          text: "Imagine a stone river bridge with a cracked central pier at dawn, cold mist still clinging to the timber railings. Close it before sunrise, and the village on the far bank loses its only route to market before the harvest spoils. Leave it open for one more week, and the rising monsoon current may make the decision for you in the worst possible way.",
        },
      ],
    },
    {
      id: "agd-05-p02",
      type: "narrativeText",
      segments: [
        {
          text: "Notice how quickly the stakes changed from Lesson 4. Letting a meditation streak expire at midnight costs nobody else a livelihood. Walking into a council chamber with a royal wax seal in your pocket is a completely different test, because other people have to live inside the consequences of your calm.",
        },
      ],
    },
    {
      id: "agd-05-p03",
      type: "narrativeText",
      segments: [
        {
          text: "To be clear, this bridge is our invented test case—the Aṣṭāvakragītā supplies a king and a sage, not a Mithila infrastructure ledger. Yet Chapters 17 through 19 spend more than a hundred verses painting a portrait of the unbound mind moving through ordinary public life, and a real civic dilemma is the sharpest way to test whether that portrait holds up.",
        },
      ],
    },
    {
      id: "agd-05-p04",
      type: "narrativeText",
      segments: [
        {
          text: "Can someone give up authorship of action and still put a name on an order that harms people?",
          emphasis: "bold",
        },
      ],
    },
    {
      id: "agd-05-p05",
      type: "narrativeText",
      segments: [
        {
          text: "In Chapter 17, Aṣṭāvakra describes someone who sees, hears, eats, speaks, and walks like everyone else—yet “does nothing even while acting” (17.12–15, 17.19). Stand on the far bank and watch Janaka stamp his seal to close the bridge. You can see his hand press the wax, and you can read his name on the decree, but you cannot see whether his worth depends on being hailed as a savior.",
        },
      ],
    },

    /* ── Movement 2 — The First Answer ── */
    {
      id: "agd-05-m2",
      type: "chapterAnchor",
      anchorLabel: "Ch. 17 · 17.12–17.19",
      title: "A Verse That Should Bother You",
      scrollTitle: "The awkward half",
      subtitle:
        "Why does Aṣṭāvakra put compassion in the exact same sentence as violence?",
    },
    {
      id: "agd-05-p06",
      type: "narrativeText",
      segments: [
        {
          text: "Before we admire Aṣṭāvakra’s portrait of the free mind, we need to look straight at the line most modern summaries quietly edit out. In Chapter 1, the sage began by telling Janaka to drink compassion (",
        },
        { text: "dayā", emphasis: "italic" },
        {
          text: ") like nectar. Sixteen chapters later, in verse 17.16, he writes a sentence that should make every careful reader stop cold.",
        },
      ],
    },
    {
      id: "agd-05-verse-1",
      type: "ashtavakraVerse",
      ref: "17.16",
      speaker: "Aṣṭāvakra",
      line1: "न हिंसा नैव कारुण्यं नौद्धत्यं न च दीनता ।",
      line2: "नाश्चर्यं नैव च क्षोभः क्षीणसंसरणे नरे ॥",
      iast: "na hiṃsā naiva kāruṇyaṃ nauddhatyaṃ na ca dīnatā | nāścaryaṃ naiva ca kṣobhaḥ kṣīṇasaṃsaraṇe nare ||",
      translation:
        "There is neither violence nor even compassion, neither arrogance nor meekness, neither astonishment nor agitation in the person whose wandering has worn away.",
      note: "Do not blur over naiva kāruṇyaṃ (“nor even compassion”). The emphatic particle naiva (“not at all”) lands right on kāruṇyaṃ, pairing it symmetrically with hiṃsā (violence). Keeping that friction visible beside 1.2 prevents us from turning the text into a cozy self-help slogan.",
    },
    {
      id: "agd-05-p07",
      type: "narrativeText",
      segments: [
        {
          text: "Why would an intelligent reader take verse 17.16 seriously instead of throwing the book across the room? One charitable reading sees Aṣṭāvakra stripping away ",
        },
        { text: "paired self-images", emphasis: "italic" },
        {
          text: "—the theatrical bully and the theatrical rescuer who secretly needs someone else’s misery to feel noble. Verse 17.17 reinforces that reading immediately, noting that the free person neither hates sense-experience nor hungers for it.",
        },
      ],
    },
    {
      id: "agd-05-p08",
      type: "narrativeText",
      segments: [
        {
          text: "Think of a hospital director signing a revised weekend rota after an emergency shortage. Nurses and doctors can check who works Saturday night and whether shift caps were respected. They cannot read the director’s inner motives off the ink of her signature—and a relief agency that stops publishing tearful photos of grateful recipients might be practicing quiet respect, or it might be hiding empty trucks.",
        },
      ],
    },
    {
      id: "agd-05-p09",
      type: "narrativeText",
      segments: [
        {
          text: "That is why a villager standing beside a closed bridge has every right to push back against verse 17.16. Saying “I have moved beyond both violence and compassion” may sound sublime inside a philosophy debate, yet people on the far bank cannot cross a state of mind. What matters to them is whether a safe ferry actually hits the water before noon.",
        },
      ],
    },
    {
      id: "agd-05-p10",
      type: "narrativeText",
      segments: [
        {
          text: "Even if we accept the philosophical distinction between ego-driven pity and clear-eyed responsiveness, an institutional gap remains wide open. A public order cannot rest on an invisible claim about the ruler’s consciousness. It needs a signature, a budget, and a way for ordinary people to verify what happened to the deliveries.",
        },
      ],
    },
    {
      id: "agd-05-p11",
      type: "narrativeText",
      segments: [
        {
          text: "In Chapter 18—at one hundred verses, by far the longest chapter in the entire Aṣṭāvakragītā—the sage turns directly to the question of costume, status, and power. He puts a king and a beggar side by side, and forces us to see where spiritual equality ends and material power begins.",
        },
      ],
    },
    {
      id: "agd-05-pq1",
      type: "pullQuote",
      text: "People on the far bank cannot cross a state of mind.",
    },
    {
      id: "agd-05-plate-a",
      type: "editorialArt",
      imageUrl: "/images/art/agd-05-plate-a.jpg",
      artStyle: "cinematic",
      caption: "A seal can close a bridge. It cannot settle who bears the cost.",
      creditOrTag: "Ch. 17 · Plate I",
      bleed: true,
    },

    /* ── Movement 3 — The Difficult Case ── */
    {
      id: "agd-05-m3",
      type: "chapterAnchor",
      anchorLabel: "Ch. 18 · 18.7–18.91",
      title: "Exchange the Crown and the Bowl",
      scrollTitle: "Swap the costumes",
      subtitle:
        "The crown adds no consciousness. It adds considerable purchasing power.",
    },
    {
      id: "agd-05-p12",
      type: "narrativeText",
      segments: [
        {
          text: "Chapter 18 refuses to let anyone turn outward poverty into a badge of holiness—or outward royalty into a disqualification. Twice, near the start and near the end of the chapter, Aṣṭāvakra places sovereignty right beside begging and declares them equal in the eye of freedom.",
        },
      ],
    },
    {
      id: "agd-05-verse-2",
      type: "ashtavakraVerse",
      ref: "18.11",
      speaker: "Aṣṭāvakra",
      line1: "स्वाराज्ये भैक्ष्यवृत्तौ च लाभालाभे जने वने ।",
      line2: "निर्विकल्पस्वभावस्य न विशेषोऽस्ति योगिनः ॥",
      iast: "svārājye bhaikṣyavṛttau ca lābhālābhe jane vane | nirvikalpasvabhāvasya na viśeṣo'sti yoginaḥ ||",
      translation:
        "In sovereign rule and in living by alms, in gain and loss, in the crowd and in the forest, there is no distinction for the yogi whose nature is free of conceptual division.",
      note: "svārājye (sovereignty / self-rule) and bhaikṣyavṛttau (living on begged alms) sit in exact locative symmetry, governed by na viśeṣo’sti (“there is no difference”). The verse denies that any social costume is closer to consciousness—not that both costumes carry the same civic obligations.",
    },
    {
      id: "agd-05-p13",
      type: "narrativeText",
      segments: [
        {
          text: "Eighty verses later, in 18.91, Aṣṭāvakra doubles down on the pairing, saying that beggar or king (",
        },
        { text: "bhikṣurvā bhūpatirvāpi", emphasis: "italic" },
        {
          text: "), the one free of craving shines, with the anxious sorting of things into “good” and “bad” melted away. On a purely inner level, that is an extraordinary refusal of spiritual snobbery: you don’t have to flee to a cave to be free, and wearing rags doesn’t guarantee it.",
        },
      ],
    },
    {
      id: "agd-05-p14",
      type: "narrativeText",
      segments: [
        {
          text: "Now drop that exact verse into a real workplace. Suppose a corporate board chair and an overnight cleaner have both read Chapters 1 through 18 and both genuinely couldn’t care less about office prestige. In consciousness, neither stands a millimeter above the other. Yet only one of them can walk into Monday’s meeting and authorize paid medical leave.",
        },
      ],
    },
    {
      id: "agd-05-p15",
      type: "narrativeText",
      segments: [
        {
          text: "The exact same asymmetry holds on the riverbank. Throughout verses 18.64 through 18.66, Aṣṭāvakra describes an unbound person who neither clings to results nor retreats into paralysis—yet inner non-insistence never erases institutional leverage. Janaka and a passing beggar may be equally unbound in consciousness, yet Janaka holds the treasury key and the beggar still has to ask for a crossing. Treating equality of Self as an excuse to ignore unequal power doesn’t honor Chapter 18—it weaponizes it.",
        },
      ],
    },
    {
      id: "agd-05-p16",
      type: "narrativeText",
      segments: [
        {
          text: "Imagine now that Janaka makes the hard call at dawn: he closes the cracked bridge to save lives and releases treasury funds to run a temporary wooden ferry. That evening, it feels like a clean, decisive act of governance. Then the next morning, a farmer walks up to the palace gate with a petition that ruins the neat ending.",
        },
      ],
    },
    {
      id: "agd-05-p17",
      type: "narrativeText",
      segments: [
        {
          text: "The replacement ferry can carry foot passengers, the farmer reports, but its gunwales are too narrow for livestock. If the animals cannot reach market by afternoon, three dozen families lose their season’s income. Now the king’s decision is under public fire—and his next move tests everything Chapters 17 and 18 actually mean.",
        },
      ],
    },

    /* ── Movement 4 — The Experiment ── */
    {
      id: "agd-05-m4",
      type: "chapterAnchor",
      anchorLabel: "Ch. 18 · Live Test",
      title: "A Petition Arrives at Dawn",
      scrollTitle: "Stamp the order",
      subtitle:
        "Test three responses from the king’s desk. Watch which meter moves—and which one stays locked.",
    },
    {
      id: "agd-05-p18",
      type: "narrativeText",
      segments: [
        {
          text: "Before stamping an order below, make a prediction. Three responses sit on Janaka’s desk: publish the original engineering report to prove he was right, resign immediately so nobody can accuse him of clinging to office, or log the lost trips and fund a proper barge. Which move actually changes the village’s crossing—and will any of them move the inner-freedom meter?",
        },
      ],
    },
    {
      id: "agd-05-widget",
      type: "civicRemediationLedger",
    },
    {
      id: "agd-05-p19",
      type: "narrativeText",
      segments: [
        {
          text: "Look at the two meters side by side. Publishing the inspection report proved the bridge really was cracked, yet left the livestock stranded on the mudbank. Resigning looked dramatically detached, yet stripped the desk of the authority needed to fund a fix. Only the third order moved the village’s crossing from blocked to scheduled—while the inner-freedom meter stayed stubbornly locked on ",
        },
        { text: "Unauditable", emphasis: "italic" },
        { text: "." },
      ],
    },
    {
      id: "agd-05-p20",
      type: "narrativeText",
      segments: [
        {
          text: "That locked meter is the quiet heart of Chapter 18’s closing verses. In 18.97, Aṣṭāvakra writes that the blessed one is not distracted in distraction, not poised in absorption, and “not even wise in his wisdom” (",
        },
        { text: "pāṇḍitye’pi na paṇḍitaḥ", emphasis: "italic" },
        {
          text: "). By 18.98–100, peace refuses to reside in scholarship, praise, long life, a crowd, or a forest.",
        },
      ],
    },
    {
      id: "agd-05-verse-3",
      type: "ashtavakraVerse",
      ref: "18.91",
      speaker: "Aṣṭāvakra",
      line1: "भिक्षुर्वा भूपतिर्वापि यो निष्कामः स शोभते ।",
      line2: "भावेषु गलिता यस्य शोभनाऽशोभना मतिः ॥",
      iast: "bhikṣurvā bhūpatirvāpi yo niṣkāmaḥ sa śobhate | bhāveṣu galitā yasya śobhanā'śobhanā matiḥ ||",
      translation:
        "Whether a beggar or a king, the one free of craving shines—whose judgment of ‘good’ and ‘bad’ toward things has melted away.",
      note: "Notice the verbal play between śobhate (“shines / stands clear”) and śobhanā’śobhanā matiḥ (“the fixed verdict of ‘good’ and ‘bad’”). Letting go of personal image-defense makes it easier—not harder—to hear a farmer’s complaint as fresh operational data rather than a personal insult.",
    },
    {
      id: "agd-05-p21",
      type: "narrativeText",
      segments: [
        {
          text: "Watch how that works in a modern software team after a faulty release. A lead rolls back a broken deploy and calls a review meeting. One kind of meeting finds the missing integration test and patches the pipeline. Another kind of meeting burns ninety minutes rehearsing who sounded smartest during the outage—and changes nothing about Tuesday’s deploy.",
        },
      ],
    },
    {
      id: "agd-05-p22",
      type: "narrativeText",
      segments: [
        {
          text: "Notice what happens to public accountability when that shift takes hold. You don’t need a ruler who claims mystical perfection; you need a ruler whose ego is small enough to read a failed ferry log without shooting the messenger. Verse 18.97’s refusal to pose as “wise in wisdom” turns out to have a surprisingly practical edge: it removes the defensive pride that hides early mistakes until they become disasters.",
        },
      ],
    },
    {
      id: "agd-05-p23",
      type: "narrativeText",
      segments: [
        {
          text: "When a decision-maker stops needing every past order to prove they are infallible, a farmer’s petition stops feeling like an ambush. A decision can be revisable without making the decision-maker a fraud. Yet even after the livestock barge is ordered, one subtle danger remains: what happens inside Janaka’s head at midnight after the council goes home?",
        },
      ],
    },
    {
      id: "agd-05-pq2",
      type: "pullQuote",
      text: "A decision can be revisable without making the decision-maker a fraud.",
    },

    /* ── Movement 5 — The Strongest Objection ── */
    {
      id: "agd-05-m5",
      type: "chapterAnchor",
      anchorLabel: "Ch. 19 · 19.1–19.8",
      title: "Do Not Leave the Forceps Inside",
      scrollTitle: "Put down the forceps",
      subtitle:
        "Janaka returns with a surgical metaphor—and a quiet warning about keeping the cure in the wound.",
    },
    {
      id: "agd-05-p24",
      type: "narrativeText",
      segments: [
        {
          text: "In Chapter 19, Janaka speaks for the first time since Chapter 14. His opening image is astonishingly physical—not clouds, not sky, not jewels, but a field surgeon’s pincers reaching deep into the chest to pull out a lodged arrowhead.",
        },
      ],
    },
    {
      id: "agd-05-verse-4",
      type: "ashtavakraVerse",
      ref: "19.1",
      speaker: "Janaka",
      line1: "तत्त्वविज्ञानसन्दंशमादाय हृदयोदरात् ।",
      line2: "नानाविधपरामर्शशल्योद्धारः कृतो मया ॥",
      iast: "tattvavijñānasandaṃśamādāya hṛdayodarāt | nānāvidhaparāmarśaśalyoddhāraḥ kṛto mayā ||",
      translation:
        "Taking the forceps of insight into reality, I have drawn out from deep within my heart the thorn of many kinds of deliberation.",
      note: "sandaṃśa is a pair of pincers or surgical forceps; śalya is a lodged point, splinter, or arrowhead; parāmarśa means deliberation or anxious reflection. Catch the grammatical irony at the very end: kṛto mayā (“done by me”)—even while celebrating the end of conceptual splinters, the first-person pronoun is still holding the forceps.",
    },
    {
      id: "agd-05-p25",
      type: "narrativeText",
      segments: [
        {
          text: "Look at what happens immediately after verse 19.1. In verses 19.2 through 19.8, Janaka begins asking the stark ",
        },
        { text: "kva?", emphasis: "italic" },
        {
          text: " (“where?”) questions that will dominate the final chapter: where now are dharma, wealth, pleasure, duality, and even non-duality? Having used the forceps of insight to pull out the thorn of endless deliberation, he refuses to leave the forceps wedged inside his chest.",
        },
      ],
    },
    {
      id: "agd-05-p26",
      type: "narrativeText",
      segments: [
        {
          text: "Now press the strongest objection against this entire three-chapter arc. If the unbound king puts down deliberation (",
        },
        { text: "parāmarśa", emphasis: "italic" },
        {
          text: "), drops fixed judgments of “good” and “bad” (18.91), and stands beyond both violence and compassion (17.16), what protects the villagers if a future ruler uses this exact language to shrug off catastrophic incompetence?",
        },
      ],
    },
    {
      id: "agd-05-p27",
      type: "narrativeText",
      segments: [
        {
          text: "That objection is not a cheap quibble—it is the most serious ethical test any non-dual text ever faces. History is crowded with leaders who spoke fluently about destiny, detachment, and transcendent calm while ordinary people paid the price for their negligence. Notice how our two major interpretive lenses wrestle with that exact risk.",
        },
      ],
    },
    {
      id: "agd-05-debate",
      type: "interpretiveDebate",
      title: "Two Readings of 17.16–19.1",
      leftLabel: "Disciplined Advaita · Chinmayananda reading",
      leftBody:
        "Separates the standpoint of the actionless Self from the public role (vyavahāra) that still bears concrete duties and consequences. On this reading, Chapter 1’s ethical demand (1.2) never expires; the real test is whether non-doership becomes a cowardly exemption from repair.",
      leftCost:
        "Chapter 17.16’s flat refusal of familiar moral labels (naiva kāruṇyaṃ) still refuses to sit quietly inside a neat civic rulebook.",
      rightLabel: "Radical Inquiry · Osho reading",
      rightBody:
        "Exposes the hidden vanity of the “compassionate savior” who needs the villager’s gratitude to confirm his virtue. A spontaneous, un-self-conscious response might fix the ferry cleaner than moral theater ever could.",
      rightCost:
        "Spontaneity is impossible to verify from across the river—so public institutions still require open records, complaint channels, and reversible orders.",
    },
    {
      id: "agd-05-p28",
      type: "narrativeText",
      segments: [
        {
          text: "Hold both lenses in view and the boundary becomes unmistakable. Chapter 19’s forceps are meant to pull out ",
        },
        { text: "self-referential rumination", emphasis: "italic" },
        {
          text: "—the midnight courtroom in Janaka’s head replaying every sharp tone from the morning hearing to decide whether he is still a good king. They are not meant to shred the bridge inspection log.",
        },
      ],
    },
    {
      id: "agd-05-p29",
      type: "narrativeText",
      segments: [
        {
          text: "Keep the repair log on the council desk, where any farmer can check the barge schedule and the review date. Meanwhile, ask what the midnight courtroom inside your own skull is actually trying to fix. Replaying an insult at 2:00 AM adds zero crossings to the river.",
        },
      ],
    },
    {
      id: "agd-05-p30",
      type: "narrativeText",
      segments: [
        {
          text: "Look again at verses 19.2 through 19.8 to see how far Janaka carries that discipline. One by one, he asks where dharma, wealth, pleasure, past, future, duality, and non-duality stand now that the thorn is out. He refuses to turn even his own cleanest philosophical breakthrough into a permanent badge pinned to his sleeve.",
        },
      ],
    },
    {
      id: "agd-05-p31",
      type: "narrativeText",
      segments: [
        { text: "That is why Janaka’s ironic " },
        { text: "“by me”", emphasis: "italic" },
        {
          text: " in 19.1 matters so much. Even the triumph of “I have extracted my own rumination” can turn into a shiny new identity if you keep clutching the pincers. A surgical tool has done its job only when it is washed, folded onto the cloth, and left alone.",
        },
      ],
    },
    {
      id: "agd-05-plate-b",
      type: "editorialArt",
      imageUrl: "/images/art/agd-05-plate-b.jpg",
      artStyle: "woodcut",
      caption:
        "A useful instrument becomes a second splinter if you leave it in the wound.",
      creditOrTag: "Ch. 19 · Plate II",
      bleed: true,
    },

    /* ── Movement 6 — The Changed Scene ── */
    {
      id: "agd-05-m6",
      type: "chapterAnchor",
      anchorLabel: "Ch. 19 · Return",
      title: "After the Hearing",
      scrollTitle: "Keep the log, close the court",
      subtitle:
        "A useful instrument becomes a second splinter if you leave it in the wound.",
    },
    {
      id: "agd-05-p32",
      type: "narrativeText",
      segments: [
        {
          text: "Return to the riverbank a week later. The cracked stone bridge is still closed while masons shore up the central pier, and the wider livestock barge is making steady crossings before market opens. On the notice board beside the landing sits the review date, stamped with the king’s seal so anyone can hold the office to its word.",
        },
      ],
    },
    {
      id: "agd-05-p33",
      type: "narrativeText",
      segments: [
        {
          text: "Nobody standing on the mudbank can tell whether Janaka is enlightened, and nobody needs to. The villagers don’t require a metaphysical certificate from the palace, nor do they need a ruler who announces that he has transcended compassion; they require a crossing that carries cattle safely and an office that answers when something breaks.",
        },
      ],
    },
    {
      id: "agd-05-p34",
      type: "narrativeText",
      segments: [
        {
          text: "Back inside the chamber, the king doesn’t spend the evening polishing his reputation as a humble reformer or replaying the farmer’s sharpest accusation to see who won the exchange. The first order was flawed, the correction was funded, and the review date is pinned in public ink. The forceps are lying open on the cloth.",
        },
      ],
    },
    {
      id: "agd-05-pq3",
      type: "pullQuote",
      text: "A useful instrument becomes a second splinter if you leave it in the wound.",
    },
    {
      id: "agd-05-p35",
      type: "narrativeText",
      segments: [
        {
          text: "Yet one last piece of scaffolding is still standing right in the middle of the room. Notice how smoothly we just resolved the ethical dilemma by leaning on a crisp distinction: ",
        },
        { text: "everyday public dealings", emphasis: "italic" },
        { text: " on one side, and " },
        { text: "ultimate non-dual truth", emphasis: "italic" },
        {
          text: " on the other—the king’s civic role versus the witness’s silence, the student learning versus the teacher instructing.",
        },
      ],
    },
    {
      id: "agd-05-p36",
      type: "narrativeText",
      segments: [
        { text: "What happens when Janaka turns that exact " },
        { text: "kva?", emphasis: "italic" },
        {
          text: " (“where?”) question onto the very scaffolding that made all five lessons safe to explain—including the distinction between bound and free, student and guru, one and two? In Lesson 6, Chapter 20 dismantles the final fourteen verses of the book, and Aṣṭāvakra never speaks another word.",
        },
      ],
    },
    {
      id: "agd-05-p37",
      type: "narrativeText",
      segments: [
        {
          text: "After a decision you regret, which unanswered question could still change the outcome for someone else—and which question is only asking for a kinder verdict on you?",
          emphasis: "bold",
        },
      ],
    },
    {
      id: "agd-05-sources",
      type: "furtherReading",
      items: [
        {
          title: "Aṣṭāvakragītā · Ch. 17–19",
          kind: "Archive",
          authorOrOutlet: "WisdomLib (John Richards Sanskrit Edition)",
          url: "https://www.wisdomlib.org/hinduism/book/ashtavakra-gita-sanskrit/",
          note: "Sanskrit Devanagari, IAST, and verse numbering cross-verified against the blueprint’s 19.1 citation. English translations by Atlas. The river bridge case is an editorial construction.",
        },
        {
          title: "Ashtavakra Gita",
          kind: "Book",
          authorOrOutlet: "Swami Chinmayananda",
          note: "Separating the actionless Self from public role duties (vyavahāra).",
        },
        {
          title: "Maha Geeta · Radical Inquiry",
          kind: "Essay",
          authorOrOutlet: "Osho",
          url: "https://osholive.com/maha-geeta/discourse-8",
          note: "On dropping moral theater and un-self-conscious responsiveness.",
        },
      ],
    },
  ],
};

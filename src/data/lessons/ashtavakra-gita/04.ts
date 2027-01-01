import type { Lesson } from "@/types/curriculum";

export const ag04: Lesson = {
  id: "agd-paradox-of-trying",
  courseId: "ashtavakra-gita",
  moduleId: "agd-b",
  order: 2,
  title: "The Paradox of Trying",
  subtitle:
    "The productivity system that followed you onto the meditation cushion—and why hammering gold cannot make it more gold.",
  era: "Ch. 12–16",
  estimatedMinutes: 7,
  artDirection: "blueprint",
  formats: ["Reading", "Interactive Lab"],
  blocks: [
    /* ── Movement 1 — A Concrete Disturbance ── */
    {
      id: "agd-04-m1",
      type: "chapterAnchor",
      anchorLabel: "Ch. 12 · Opening",
      title: "Two Minutes Before Midnight",
      scrollTitle: "Save the streak",
      subtitle:
        "The productivity system that followed you onto the meditation cushion.",
    },
    {
      id: "agd-04-p01",
      type: "narrativeText",
      dropCap: true,
      segments: [
        {
          text: "Your meditation app says you have been free of striving for 183 consecutive days. It is 11:58 on a Wednesday night, your eyes are burning, and your teeth are already brushed. You have exactly two minutes to sit on a cushion, close your eyes, and hit start before the midnight clock wipes your record back to zero.",
        },
      ],
    },
    {
      id: "agd-04-p02",
      type: "narrativeText",
      segments: [
        {
          text: "Watch your posture in those final ninety seconds. Your shoulders are tight, your jaw is clenched, and you are annoyed at the hallway light leaking under the door because it is ruining your calm. You keep glancing at the countdown ring to make sure the session registers before twelve. You aren’t resting—you are filing a late-night compliance report with a tiny digital flame icon.",
        },
      ],
    },
    {
      id: "agd-04-p03",
      type: "narrativeText",
      segments: [
        {
          text: "At the end of Lesson 3, we caught the supervisor transferring desks. The moment you stopped micromanaging your Tuesday inbox, the exact same manager walked into the liberation department wearing a cleaner shirt and carrying a fresh clipboard. Now, instead of grading your proposals or your salary band, it grades your serenity—and it works just as late.",
        },
      ],
    },
    {
      id: "agd-04-p04",
      type: "narrativeText",
      segments: [
        {
          text: "If a discipline can expose a false identification, when does the discipline start feeding it?",
          emphasis: "bold",
        },
      ],
    },
    {
      id: "agd-04-p05",
      type: "narrativeText",
      segments: [
        {
          text: "In Chapter 12 of the Aṣṭāvakragītā, King Janaka finally speaks again after four full chapters of silence. He does not return with a triumphant report about how well he has conquered Aṣṭāvakra’s six verbs. Instead, he walks straight into the absurdity of 11:58 PM—and discovers that his cure has quietly joined the list of things that exhaust him.",
        },
      ],
    },

    /* ── Movement 2 — The First Answer ── */
    {
      id: "agd-04-m2",
      type: "chapterAnchor",
      anchorLabel: "Ch. 12–13 · 12.1–13.7",
      title: "The Supervisor Stays Late",
      scrollTitle: "The boss comes home",
      subtitle:
        "Rest becomes another shift the moment it requires a performance review.",
    },
    {
      id: "agd-04-p06",
      type: "narrativeText",
      segments: [
        {
          text: "Janaka opens Chapter 12 by tracing a retreat that any exhausted perfectionist will recognize. First, he says in 12.1, he grew intolerant of bodily busyness. Then he grew tired of long conversations. Finally, he grew tired of thought itself—only to hit a wall in 12.7 when he noticed that trying to contemplate the unthinkable immediately turns it into one more thought.",
        },
      ],
    },
    {
      id: "agd-04-p07",
      type: "narrativeText",
      segments: [
        {
          text: "That realization leads him to one of the most unsettling symmetries in Indian philosophy. Most of us assume that if compulsive activity is the disease, disciplined inactivity must be the medicine. In verse 12.6, Janaka puts both prescriptions on the exact same side of the scale.",
        },
      ],
    },
    {
      id: "agd-04-verse-1",
      type: "ashtavakraVerse",
      ref: "12.6",
      speaker: "Janaka",
      line1: "कर्मानुष्ठानमज्ञानाद् यथैवोपरमस्तथा ।",
      line2: "बुध्वा सम्यगिदं तत्त्वमेवमेवाहमास्थितः ॥",
      iast: "karmānuṣṭhānamajñānād yathaivoparamastathā | budhvā samyagidaṃ tattvamevamevāhamāsthitaḥ ||",
      translation:
        "Just as undertaking action comes from ignorance, so too does abstaining from it. Having rightly understood this truth, I abide just as I am.",
      note: "Keep the symmetry of yathā eva ... tathā (“just as ... so too”). uparama means desisting, ceasing, or abstaining from work. Janaka is not praising laziness; he is exposing that a grim program of stopping can be driven by the exact same anxious premise (ajñānāt) that drove the grim program of doing.",
    },
    {
      id: "agd-04-p08",
      type: "narrativeText",
      segments: [
        {
          text: "An intelligent reader can feel why that symmetry lands so hard. Imagine blocking off a Sunday evening to recover from burnout, then checking your pulse every twenty minutes to verify whether the recovery is working. Your workload and staffing may genuinely need to change, but the internal inspection isn’t rest—it is an unpaid second shift.",
        },
      ],
    },
    {
      id: "agd-04-p09",
      type: "narrativeText",
      segments: [
        {
          text: "In Chapter 13, Janaka pushes the same audit into lifestyle minimalism. You might think the solution is to get rid of the palace, the calendar, and every distraction that keeps the supervisor busy. Janaka tests that escape route in the opening verse of Chapter 13 and finds it already occupied.",
        },
      ],
    },
    {
      id: "agd-04-verse-2",
      type: "ashtavakraVerse",
      ref: "13.1",
      speaker: "Janaka",
      line1: "अकिञ्चनभवं स्वास्थ्यं कौपीनत्वेऽपि दुर्लभम् ।",
      line2: "त्यागादाने विहायास्मादहमासे यथासुखम् ॥",
      iast: "akiñcanabhavaṃ svāsthyaṃ kaupīnatve'pi durlabham | tyāgādāne vihāyāsmādahamāse yathāsukham ||",
      translation:
        "The ease born of owning nothing is hard to find even when reduced to a loincloth. Therefore, abandoning both renunciation and acquisition, I sit at ease.",
      note: "Notice kaupīnatve’pi (“even in the state of wearing only a loincloth”). And notice that tyāga (giving up) and ādāna (taking in) are fused into a single dual compound (tyāgādāne), treated as one pair of habits to set down together.",
    },
    {
      id: "agd-04-p10",
      type: "narrativeText",
      segments: [
        {
          text: "A loincloth is still an outfit, and an empty room still has plenty of square footage for a very large reputation. In verse 13.4, Janaka notes that insisting on action or insisting on non-action (",
        },
        { text: "karmanaiṣkarmyanirbandha", emphasis: "italic" },
        {
          text: ") both belong to someone still defending a body-bound identity. By 13.3, he replaces that whole tug-of-war with a strikingly ordinary sentence: doing whatever comes to be done (",
        },
        { text: "yadā yatkartumāyāti", emphasis: "italic" },
        { text: "), he sits at ease." },
      ],
    },
    {
      id: "agd-04-p11",
      type: "narrativeText",
      segments: [
        {
          text: "Picture a dedicated minimalist spending his entire Saturday adjusting the lighting to photograph his spotless, empty desk. Next door, his neighbor borrows a screwdriver, tightens a loose cabinet hinge, and puts the tool back in the drawer. Neither the photograph nor the repair proves anyone’s inner state—which is precisely the puzzle Janaka confronts next.",
        },
      ],
    },
    {
      id: "agd-04-pq1",
      type: "pullQuote",
      text: "There is room in an empty house for a very large reputation.",
    },
    {
      id: "agd-04-plate-a",
      type: "editorialArt",
      imageUrl: "/images/art/agd-04-plate-a.jpg",
      artStyle: "papercraft",
      caption: "Every step is folded out of the ground already underfoot.",
      creditOrTag: "Ch. 12–13 · Plate I",
      bleed: true,
    },

    /* ── Movement 3 — The Difficult Case ── */
    {
      id: "agd-04-m3",
      type: "chapterAnchor",
      anchorLabel: "Ch. 14 · 14.1–14.4",
      title: "Retiring the Liberation Department",
      scrollTitle: "An unscheduled evening",
      subtitle:
        "Why identical outward behavior can conceal two completely different demands.",
    },
    {
      id: "agd-04-p12",
      type: "narrativeText",
      segments: [
        {
          text: "Chapter 14 is only four verses long, yet it quietly dismantles the way most readers expect an enlightened person to look. In 14.2, Janaka asks where wealth, friends, sense-objects, and even scripture stand once craving has melted. Then in 14.3 he drops a line that startles any earnest seeker: having recognized the witness, he has no anxiety even about liberation (",
        },
        { text: "na cintā muktaye mama", emphasis: "italic" },
        { text: ")." },
      ],
    },
    {
      id: "agd-04-p13",
      type: "narrativeText",
      segments: [
        {
          text: "Stop and test that claim against a real workday. Consider Priya, a quantitative researcher who closes her laptop cleanly at 6:00 PM on a Thursday while a stubborn model bug is still unsolved. Watch her walk out the door from across the hallway. What exactly just happened?",
        },
      ],
    },
    {
      id: "agd-04-p14",
      type: "narrativeText",
      segments: [
        {
          text: "Three completely different stories fit the exact same physical footage. Maybe Priya solved the hardest part and knows sleep will clarify the rest. Maybe she quietly gave up and stopped caring about the team’s deadline. Or maybe she is performing “healthy work-life balance” while secretly rehearsing the bug all evening over dinner.",
        },
      ],
    },
    {
      id: "agd-04-p15",
      type: "narrativeText",
      segments: [
        {
          text: "Janaka himself admits this radical ambiguity in verse 14.4. Outwardly, someone whose inner commentary has gone quiet moves freely—sometimes looking almost erratic or aimless to an outside observer. A timesheet, a calendar, or a 183-day app streak cannot tell the difference between ease, apathy, and rehearsed calm.",
        },
      ],
    },
    {
      id: "agd-04-p16",
      type: "narrativeText",
      segments: [
        {
          text: "In verse 14.1, Janaka compares someone whose mind has naturally emptied to a sleeper who wakes up without needing a strategy for waking. Yet you cannot look across an office hallway and spot who woke up and who merely checked out. Outward stillness is a blank screen onto which onlookers project whatever story they already prefer.",
        },
      ],
    },
    {
      id: "agd-04-p17",
      type: "narrativeText",
      segments: [
        {
          text: "That creates a genuine problem for anyone trying to live thoughtfully. If stopping work can be ignorance, if minimalism can be vanity, and if an empty calendar proves nothing, how do you tell a sane, useful discipline apart from a self-important ego project?",
        },
      ],
    },
    {
      id: "agd-04-p18",
      type: "narrativeText",
      segments: [
        {
          text: "Before Aṣṭāvakra steps back in with his answer in Chapter 15, we can test the distinction directly on a single ten-minute morning. Notice that the outward ritual won’t change by a single second—only the hidden job you hand the clock.",
        },
      ],
    },

    /* ── Movement 4 — The Experiment ── */
    {
      id: "agd-04-m4",
      type: "chapterAnchor",
      anchorLabel: "Ch. 12 & 15 · Live Test",
      title: "One Timer, Two Jobs",
      scrollTitle: "Run the clock twice",
      subtitle:
        "Read the same ten-minute morning twice. Which demand can the clock actually meet?",
    },
    {
      id: "agd-04-p19",
      type: "narrativeText",
      segments: [
        {
          text: "Before touching the mode switch below, make a prediction. You sit down for ten minutes, the kitchen kettle whistles at 04:12, and the bell rings at 10:00. If you treat those ten minutes as a serious spiritual test rather than a plain bounded sit, do you expect the session to end cleaner—or refuse to end at all?",
        },
      ],
    },
    {
      id: "agd-04-widget",
      type: "practiceVsIdentityAuditor",
    },
    {
      id: "agd-04-p20",
      type: "narrativeText",
      segments: [
        {
          text: "Look closely at what diverged at 10:00. The clock didn’t change, and the kettle didn’t become quieter. Under Job A, the practice had a stopping rule: ten minutes elapsed, the bell rang, and you stood up to make tea. Under Job B, the bell couldn’t close the session because “becoming an unshakeable person” has no finish line.",
        },
      ],
    },
    {
      id: "agd-04-p21",
      type: "narrativeText",
      segments: [
        {
          text: "That is the exact moment Aṣṭāvakra re-enters the dialogue in Chapter 15. He watches Janaka circle the paradox of trying and cuts straight through it with a metallic image that every classical Advaita reader knows by heart.",
        },
      ],
    },
    {
      id: "agd-04-verse-3",
      type: "ashtavakraVerse",
      ref: "15.14",
      speaker: "Aṣṭāvakra",
      line1: "यत्त्वं पश्यसि तत्रैकस्त्वमेव प्रतिभाससे ।",
      line2: "किं पृथग्भासते स्वर्णात्कटकाङ्गदनूपुरम् ॥",
      iast: "yattvaṃ paśyasi tatraikastvameva pratibhāsase | kiṃ pṛthagbhāsate svarṇātkaṭakāṅgadanūpuram ||",
      translation:
        "In whatever you see, you alone shine forth as one. Do a bracelet, an armlet, and an anklet shine apart from gold?",
      note: "pṛthak (“apart / separate”) governs the ablative svarṇāt (“from gold”). A bracelet (kaṭaka), an armlet (aṅgada), and an anklet (nūpura) differ in contour, never in metal. The analogy exposes a category error: confusing a change of form with a change of nature.",
    },
    {
      id: "agd-04-p22",
      type: "narrativeText",
      segments: [
        {
          text: "Watch what happens when you hold a jeweler’s hammer over a gold bracelet. Hammering can flatten a curve, polish a scratch, or turn a bracelet into an anklet. Those are real, trainable changes of shape. What no hammer on earth can ever do is make a gold bracelet ",
        },
        { text: "more golden", emphasis: "italic" },
        { text: "." },
      ],
    },
    {
      id: "agd-04-p23",
      type: "narrativeText",
      segments: [
        {
          text: "Compare that to a concert pianist practicing scales every morning. She practices to play more evenly, hold steady tempo, and keep her wrists loose—all bounded, trainable skills. If she secretly asks each clean scale to establish her right to exist, no tempo on the metronome will ever settle that second demand.",
        },
      ],
    },
    {
      id: "agd-04-p24",
      type: "narrativeText",
      segments: [
        {
          text: "Aṣṭāvakra sharpens the same point on either side of the gold verse. In 15.5, he tells Janaka that attraction and aversion are properties of the mind, never of awareness itself. In 15.15, he commands him to drop the anxious boundary-drawing of ",
        },
        { text: "this is I, this is not I", emphasis: "italic" },
        {
          text: "—because every time you inspect your progress, you split the metal into a judge and a lump of ore.",
        },
      ],
    },
    {
      id: "agd-04-p25",
      type: "narrativeText",
      segments: [
        {
          text: "Now notice the limit of the analogy. A pianist’s skill is real, and training attention on a cushion can genuinely make someone less reactive in a tense meeting. Calling awareness “already gold” cannot teach you how to read sheet music, debug Priya’s model, or listen without interrupting—yet Aṣṭāvakra’s final verse in Chapter 15 still refuses to soften its shock.",
        },
      ],
    },
    {
      id: "agd-04-pq2",
      type: "pullQuote",
      text: "What tool would make gold more golden?",
    },

    /* ── Movement 5 — The Strongest Objection ── */
    {
      id: "agd-04-m5",
      type: "chapterAnchor",
      anchorLabel: "Ch. 15–16 · 15.20–16.11",
      title: "Drop the Meditation Too",
      scrollTitle: "When practice becomes pride",
      subtitle:
        "Chapter 15 ends by telling the student to abandon meditation—and Chapter 16 mocks spiritual conceit.",
    },
    {
      id: "agd-04-p26",
      type: "narrativeText",
      segments: [
        {
          text: "Most spiritual handbooks end a chapter with a comforting routine: breathe in for four counts, practice daily, check back in a year. Aṣṭāvakra closes Chapter 15 by pulling the cushion straight out from under the king’s knees.",
        },
      ],
    },
    {
      id: "agd-04-verse-4",
      type: "ashtavakraVerse",
      ref: "15.20",
      speaker: "Aṣṭāvakra",
      line1: "त्यजैव ध्यानं सर्वत्र मा किञ्चिद्धृदि धारय ।",
      line2: "आत्मा त्वं मुक्त एवासि किं विमृश्य करिष्यसि ॥",
      iast: "tyajaiva dhyānaṃ sarvatra mā kiñciddhṛdi dhāraya | ātmā tvaṃ mukta evāsi kiṃ vimṛśya kariṣyasi ||",
      translation:
        "Abandon meditation completely everywhere, and hold nothing in your heart. You are the Self, already free—what will you accomplish by brooding over it?",
      note: "tyajaiva fuses the imperative tyaja (“abandon / drop”) with the emphatic particle eva (“indeed / right away”). And vimṛśya (“having deliberated / mentally turned over”) targets the anxious habit of inspecting your own freedom like a fragile specimen.",
    },
    {
      id: "agd-04-p27",
      type: "narrativeText",
      segments: [
        {
          text: "Chapter 16 turns up the satire even higher. In 16.3, Aṣṭāvakra declares that everyone suffers from exertion (",
        },
        { text: "āyāsāt", emphasis: "italic" },
        {
          text: "). In 16.4, he delivers a dry caricature of someone so thoroughly done with striving that they feel exhausted even by opening and closing their eyes. Then in 16.10, he drops the joke and names the real danger: whoever harbors conceit about liberation (",
        },
        { text: "yasyābhimāno mokṣe’pi", emphasis: "italic" },
        { text: ") is neither knower nor yogi, only a sharer in suffering." },
      ],
    },
    {
      id: "agd-04-p28",
      type: "narrativeText",
      segments: [
        {
          text: "Give the skeptic the floor right here. Telling a distracted, anxious reader to “abandon meditation everywhere” and praising someone too lazy to blink sounds like reckless advice. Most people don’t suffer from too much contemplative discipline; they suffer from racing thoughts, broken focus, and habits they have never once sat still long enough to see.",
        },
      ],
    },
    {
      id: "agd-04-p29",
      type: "narrativeText",
      segments: [
        {
          text: "If you treat 15.20 as a blanket ban on all practice, you hand every undisciplined impulse a philosophical hall pass. On the other hand, if you treat meditation as a permanent career ladder whose graduation date is always next year, you prove Aṣṭāvakra’s exact warning in 16.10. Two serious traditions read this collision very differently.",
        },
      ],
    },
    {
      id: "agd-04-debate",
      type: "interpretiveDebate",
      title: "Two Readings of 15.20 & 16.10",
      leftLabel: "Disciplined Advaita · Chinmayananda reading",
      leftBody:
        "Separates preparation from recognition. Regular practice steadies a turbulent mind enough to actually hear a subtle teaching, even though steadiness itself cannot manufacture an already present Self.",
      leftCost:
        "Preparation can quietly harden into an endless credentialing program where “now” is always postponed until you feel purer.",
      rightLabel: "Radical Inquiry · Osho reading",
      rightBody:
        "Lets 15.20 land at full voltage—because the meditator checking over his shoulder for progress is busy splitting experience in two. Even so, Osho’s own eighth Maha Geeta discourse acknowledges that meditation still matters when the alternative is unconscious mental noise.",
      rightCost:
        "Announcing that you have “dropped all methods” can easily become the slickest ego-performance of all.",
    },
    {
      id: "agd-04-p30",
      type: "narrativeText",
      segments: [
        {
          text: "Read both lenses side by side and Chapter 16’s sharpest psychological verses snap into focus. In 16.6 and 16.8, Aṣṭāvakra observes that engagement breeds craving while grim withdrawal breeds aversion—so the “detached” ascetic who hates sense-objects is trapped in the exact same cage as the sensualist who chases them. Neither teacher is attacking ten quiet minutes on a chair; both are attacking the hidden contract that turns ten quiet minutes into proof of spiritual rank.",
        },
      ],
    },
    {
      id: "agd-04-p31",
      type: "narrativeText",
      segments: [
        {
          text: "Look back at verse 16.1 and its twin closing refrain in 16.11: you can study or hear countless scriptures—even if Śiva, Viṣṇu, or Brahmā himself were your instructor—yet there is no ease without forgetting everything (",
        },
        { text: "sarvavismaraṇādṛte", emphasis: "italic" },
        {
          text: "). That isn’t praise for amnesia; it is the moment a skill stops being a scoreboard.",
        },
      ],
    },
    {
      id: "agd-04-p32",
      type: "narrativeText",
      segments: [
        {
          text: "You can practice scales, sit for ten minutes, or close your laptop at six without asking any of those acts to stamp a gold star on your forehead. Once the scoreboard leaves the room, the paradox of trying loses its teeth.",
        },
      ],
    },
    {
      id: "agd-04-plate-b",
      type: "editorialArt",
      imageUrl: "/images/art/agd-04-plate-b.jpg",
      artStyle: "ink-sketch",
      caption:
        "The hammer can change the curve of the bracelet. It cannot add a single grain of gold.",
      creditOrTag: "Ch. 15 · Plate II",
      bleed: true,
    },

    /* ── Movement 6 — The Changed Scene ── */
    {
      id: "agd-04-m6",
      type: "chapterAnchor",
      anchorLabel: "Ch. 16 · Return",
      title: "Midnight",
      scrollTitle: "Let the streak expire",
      subtitle:
        "The app knows exactly how long the timer ran. It knows nothing about the sitter.",
    },
    {
      id: "agd-04-p33",
      type: "narrativeText",
      segments: [
        {
          text: "Return to 11:58 on Wednesday night. Your eyes are still burning, your teeth are still brushed, and the meditation app is still waiting for two hasty minutes to rescue day 183. You feel the familiar tug to protect the badge—and recognize it instantly as the supervisor asking for overtime. This time, you lock the phone, set it on the nightstand, and go to sleep.",
        },
      ],
    },
    {
      id: "agd-04-p34",
      type: "narrativeText",
      segments: [
        {
          text: "At midnight, the counter resets to zero. Nothing inside the previous 183 mornings evaporated because a database row flipped from 183 to 0. Losing a record changes one narrow fact about a record; it cannot rewrite a single breath you actually took, and it cannot decide whether you sit again tomorrow morning.",
        },
      ],
    },
    {
      id: "agd-04-p35",
      type: "narrativeText",
      segments: [
        {
          text: "Tomorrow, if you do sit down for ten minutes before breakfast, the cushion gets its real job back. You sit, you hear the kettle whistle, you return to breathing, and when the bell rings you stand up and make tea. No supervisor stays behind to grade your enlightenment, and no loincloth or empty desk has to testify on your behalf.",
        },
      ],
    },
    {
      id: "agd-04-pq3",
      type: "pullQuote",
      text: "The timer can end a session. It cannot certify the sitter.",
    },
    {
      id: "agd-04-p36",
      type: "narrativeText",
      segments: [
        {
          text: "Still, notice how insulated a ten-minute morning sit is. Letting a personal app streak expire costs nobody else a meal, a paycheck, or a safe road home. Private freedom is remarkably easy to admire when the only person living inside the consequences of your calm is you.",
        },
      ],
    },
    {
      id: "agd-04-p37",
      type: "narrativeText",
      segments: [
        {
          text: "What happens when King Janaka steps off the cushion and walks back into his council chamber, where a cracked river bridge is about to cut off a village’s route to market? In Lesson 5, Chapters 17 through 19 put the unbound mind under public scrutiny—asking whether someone who drops authorship of action can still sign an order that harms real people.",
        },
      ],
    },
    {
      id: "agd-04-p38",
      type: "narrativeText",
      segments: [
        {
          text: "Choose one practice or habit you genuinely value. If every record, streak, and audience for it disappeared permanently tonight, which part of it would you still want to do tomorrow morning?",
          emphasis: "bold",
        },
      ],
    },
    {
      id: "agd-04-sources",
      type: "furtherReading",
      items: [
        {
          title: "Aṣṭāvakragītā · Ch. 12–16",
          kind: "Archive",
          authorOrOutlet: "WisdomLib (John Richards Sanskrit Edition)",
          url: "https://www.wisdomlib.org/hinduism/book/ashtavakra-gita-sanskrit/",
          note: "Sanskrit Devanagari, IAST, and verse numbering cross-verified against the blueprint’s 12.6 citation. English translations by Atlas.",
        },
        {
          title: "Ashtavakra Gita",
          kind: "Book",
          authorOrOutlet: "Swami Chinmayananda",
          note: "Advaita commentary separating preparatory steadiness from direct recognition.",
        },
        {
          title: "Maha Geeta · Talk 8",
          kind: "Essay",
          authorOrOutlet: "Osho",
          url: "https://osholive.com/maha-geeta/discourse-8",
          note: "On meditation versus the meditator keeping score.",
        },
      ],
    },
  ],
};

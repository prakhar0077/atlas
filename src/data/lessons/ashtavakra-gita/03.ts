import type { Lesson } from "@/types/curriculum";

export const ag03: Lesson = {
  id: "agd-anatomy-of-bondage",
  courseId: "ashtavakra-gita",
  moduleId: "agd-b",
  order: 1,
  title: "Anatomy of Bondage",
  subtitle:
    "Six ordinary verbs, an unanswered message, and why throwing the phone away keeps the trial running.",
  era: "Ch. 8–11",
  estimatedMinutes: 7,
  artDirection: "dossier",
  formats: ["Reading", "Interactive Lab"],
  blocks: [
    /* ── Movement 1 — A Concrete Disturbance ── */
    {
      id: "agd-03-m1",
      type: "chapterAnchor",
      anchorLabel: "Ch. 8 · Opening",
      title: "The Audience in the Room",
      scrollTitle: "Face down at 9:04",
      subtitle: "Nothing arrived, and six things happened.",
    },
    {
      id: "agd-03-p01",
      type: "narrativeText",
      dropCap: true,
      segments: [
        {
          text: "At 9:02 on a Tuesday morning, you send a proposal you have spent four days refining. At 9:03, you open the Sent folder to admire the email that has already left your hands, spotting a comma you would now pay a surprising amount of money to move. At 9:04, you turn your phone face down on the desk with the deliberate ceremony of someone sealing a hazardous specimen.",
        },
      ],
    },
    {
      id: "agd-03-p02",
      type: "narrativeText",
      segments: [
        {
          text: "Notice the choreography of that third minute. Nobody asked you to flip the phone over, and nobody is grading your composure. You did it to prove—mostly to yourself—that you are above hovering over an inbox. Yet two minutes later you still know the exact angle of the glass against the wood, and your ears are tuned for the faintest vibration across the desk.",
        },
      ],
    },
    {
      id: "agd-03-p03",
      type: "narrativeText",
      segments: [
        {
          text: "At the close of Lesson 2, we left King Janaka with an uncomfortable question: if nobody could ever hear about something you gave up, which part of the satisfaction would disappear? That question doesn’t stay inside ancient palaces. It sits right beside your face-down phone, watching to see whether your performance of detachment still requires an audience.",
        },
      ],
    },
    {
      id: "agd-03-p04",
      type: "narrativeText",
      segments: [
        {
          text: "How can the same attachment make you grab for a thing one minute and want to destroy it the next?",
          emphasis: "bold",
        },
      ],
    },
    {
      id: "agd-03-p05",
      type: "narrativeText",
      segments: [
        {
          text: "For the next four chapters of the Aṣṭāvakragītā—Chapters 8 through 11—King Janaka goes completely silent. Not a single royal exclamation interrupts the text until Chapter 12. After Janaka’s soaring declarations of boundless space in Chapters 6 and 7, the sage stops letting the king admire his own metaphors and opens a forensic case file on how an ordinary mind builds its own cage in broad daylight.",
        },
      ],
    },

    /* ── Movement 2 — The First Answer ── */
    {
      id: "agd-03-m2",
      type: "chapterAnchor",
      anchorLabel: "Ch. 8 · 8.1–8.4",
      title: "Six Verbs, One Wire",
      scrollTitle: "Six verbs before breakfast",
      subtitle:
        "Why pushing something away belongs in the exact same column as grabbing it.",
    },
    {
      id: "agd-03-p06",
      type: "narrativeText",
      segments: [
        {
          text: "Most of us picture bondage as a heavy external chain—a bad contract, a demanding boss, a possession we cannot bear to lose. Aṣṭāvakra refuses to give bondage a solid noun. In the opening verse of Chapter 8, he reduces the entire predicament to six restless verbs running inside a single quiet afternoon.",
        },
      ],
    },
    {
      id: "agd-03-verse-1",
      type: "ashtavakraVerse",
      ref: "8.1",
      speaker: "Aṣṭāvakra",
      line1: "तदा बन्धो यदा चित्तं किञ्चिद् वाञ्छति शोचति ।",
      line2: "किञ्चिन् मुञ्चति गृह्णाति किञ्चिद्धृष्यति कुप्यति ॥",
      iast: "tadā bandho yadā cittaṃ kiñcid vāñchati śocati | kiñcin muñcati gṛhṇāti kiñciddhṛṣyati kupyati ||",
      translation:
        "Then there is bondage when the mind longs for something, grieves, lets something go, takes hold, exults over something, or grows angry.",
      note: "Look closely at muñcati (“releases” or “lets go”), placed right beside gṛhṇāti (“grasps” or “takes hold”). Both sit inside the bondage catalogue, not the liberation catalogue. The six verbs form a diagnostic inventory rather than a fixed sequence, and kiñcid (“something”) repeats three times to show that the object itself barely matters—only the mind’s posture toward it.",
    },
    {
      id: "agd-03-p07",
      type: "narrativeText",
      segments: [
        {
          text: "Read those six verbs against your Tuesday morning. You long for a quick reply. You grieve the stretch of silence. You mentally dismiss the client and shove the conversation aside. Ten minutes later you reopen the thread, exult when three typing dots appear, and flare with anger when the dots vanish without a word.",
        },
      ],
    },
    {
      id: "agd-03-p08",
      type: "narrativeText",
      segments: [
        {
          text: "An intelligent reader can accept the first half of Aṣṭāvakra’s diagnosis almost immediately. Of course craving and anger bind the mind; everyone has felt an afternoon hijacked by a refresh button. What makes verse 8.1 genuinely startling is the third verb: ",
        },
        { text: "muñcati", emphasis: "italic" },
        {
          text: ", letting go. Aṣṭāvakra puts rejection on the exact same side of the ledger as grasping.",
        },
      ],
    },
    {
      id: "agd-03-p09",
      type: "narrativeText",
      segments: [
        {
          text: "Why would walking away count as bondage? Because the mind can use renunciation as a weapon. When you slam a laptop shut, delete a thread, or announce that you no longer care what a client thinks, the object hasn’t lost its authority over you. You have simply reversed the polarity of the magnet while keeping the circuit live.",
        },
      ],
    },
    {
      id: "agd-03-p10",
      type: "narrativeText",
      segments: [
        {
          text: "In verse 8.2, the sage states the mirror image: liberation is when the mind does not long, grieve, reject, grasp, exult, or rage. Then in 8.3 and 8.4 he tightens the screw. Bondage appears whenever the mind clings to any single view or experience (",
        },
        { text: "dṛṣṭiṣu", emphasis: "italic" },
        {
          text: "), because behind every frantic grab and every dramatic dismissal stands the same claimant saying ",
        },
        { text: "I", emphasis: "italic" },
        { text: "." },
      ],
    },
    {
      id: "agd-03-p11",
      type: "narrativeText",
      segments: [
        { text: "His closing line in Chapter 8 is almost playful: knowing this, " },
        { text: "helayā", emphasis: "italic" },
        {
          text: "—lightly, without grim heroics—neither seize anything nor cast anything away. That sounds effortless on the page. Put it beside a real deadline, though, and a sharper problem immediately surfaces: what happens when you genuinely don’t know which move to make next?",
        },
      ],
    },
    {
      id: "agd-03-pq1",
      type: "pullQuote",
      text: "The phone is face down. The audience is still in the room.",
    },
    {
      id: "agd-03-plate-a",
      type: "editorialArt",
      imageUrl: "/images/art/agd-03-plate-a.jpg",
      artStyle: "risograph",
      caption:
        "The two hands disagree completely. The thread between them stays just as tight.",
      creditOrTag: "Ch. 8 · Plate I",
      bleed: true,
    },

    /* ── Movement 3 — The Difficult Case ── */
    {
      id: "agd-03-m3",
      type: "chapterAnchor",
      anchorLabel: "Ch. 9–10 · 9.1–10.8",
      title: "One More Expert, One Higher Floor",
      scrollTitle: "Shopping for certainty",
      subtitle:
        "When advice becomes a search for a world without risk, and yesterday’s win becomes today’s floor.",
    },
    {
      id: "agd-03-p12",
      type: "narrativeText",
      segments: [
        {
          text: "Consider Maya, a product lead preparing a major software release on a Friday afternoon. Her engineering mentor tells her to ship now and patch bugs in the wild. Her design advisor warns that one rough launch will burn user trust for a year. Both advisors are experienced, articulate, and flatly opposed.",
        },
      ],
    },
    {
      id: "agd-03-p13",
      type: "narrativeText",
      segments: [
        {
          text: "Maya could inspect the actual failure cost, check rollback speed, and make a reversible call. Instead, she spends three hours messaging a third mentor, then a fourth, scrolling podcasts for a tie-breaking framework. She tells herself she is gathering data. In reality, she is hunting for an authority who can remove the risk of being wrong.",
        },
      ],
    },
    {
      id: "agd-03-p14",
      type: "narrativeText",
      segments: [
        {
          text: "Chapter 9 of the Aṣṭāvakragītā walks straight into Maya’s afternoon. Aṣṭāvakra asks a devastatingly dry question in verses 9.1 and 9.4: when, in all of human history, did the paired opposites (",
        },
        { text: "dvandvāni", emphasis: "italic" },
        {
          text: ") of done and undone ever settle down for anyone? What age or stage of life ever arrived free of conflicting duties?",
        },
      ],
    },
    {
      id: "agd-03-verse-2",
      type: "ashtavakraVerse",
      ref: "9.5",
      speaker: "Aṣṭāvakra",
      line1: "नाना मतं महर्षीणां साधूनां योगिनां तथा ।",
      line2: "दृष्ट्वा निर्वेदमापन्नः को न शाम्यति मानवः ॥",
      iast: "nānā mataṃ maharṣīṇāṃ sādhūnāṃ yogināṃ tathā | dṛṣṭvā nirvedamāpannaḥ ko na śāmyati mānavaḥ ||",
      translation:
        "Seeing the varied opinions of great sages, holy people, and yogis alike, what human being, having arrived at disenchantment, does not grow calm?",
      note: "nirveda is often translated harshly as “disgust” or “world-weariness,” which misses its precision here. Built from niḥ (out of / away from) and veda (knowing / acquiring), it marks the quiet relief that arrives when you stop expecting the next expert opinion (mataṃ) to abolish uncertainty.",
    },
    {
      id: "agd-03-p15",
      type: "narrativeText",
      segments: [
        { text: "Notice what Aṣṭāvakra is " },
        { text: "not", emphasis: "italic" },
        {
          text: " saying. He isn’t claiming that sages are frauds or that Maya shouldn’t test her code. He is pointing out that even the highest authorities disagree—so if your peace depends on unanimous consensus, you have signed up for a permanent wait. By verse 9.8, he names the real engine: ",
        },
        { text: "vāsanā", emphasis: "italic" },
        {
          text: ", the latent inclinations that keep supplying a fresh object for the same restless search.",
        },
      ],
    },
    {
      id: "agd-03-p16",
      type: "narrativeText",
      segments: [
        {
          text: "Chapter 10 zooms in even closer on that engine and gives it a sharper name: ",
        },
        { text: "tṛṣṇā", emphasis: "italic" },
        {
          text: ", thirst. In verse 10.1, the sage sweeps aside not only desire and wealth tangled with harm, but even ",
        },
        { text: "dharma", emphasis: "italic" },
        {
          text: "—meritorious duty—when it is used as a bargaining chip for permanence. Even good deeds, he warns in 10.7, never gave the mind rest in the dense forest of the world.",
        },
      ],
    },
    {
      id: "agd-03-p17",
      type: "narrativeText",
      segments: [
        {
          text: "Think of what happens when a long-awaited raise finally clears your bank account. For the first month, rent stops feeling like a threat; that material relief is real and worth celebrating. Six months later, the new number quietly becomes the floor you are now afraid to fall below, measured against the next salary band up. Bondage isn’t just wanting what you lack—it is the moving baseline that turns every finish line into a minimum requirement.",
        },
      ],
    },
    {
      id: "agd-03-pq2",
      type: "pullQuote",
      text: "Yesterday’s finish line appears on today’s list of minimum requirements.",
    },

    /* ── Movement 4 — The Experiment ── */
    {
      id: "agd-03-m4",
      type: "chapterAnchor",
      anchorLabel: "Ch. 8 & 10 · Live Test",
      title: "The Unanswered Thread",
      scrollTitle: "Test the silence",
      subtitle:
        "Change your reaction four different ways. Watch what happens to the message—and to the wire.",
    },
    {
      id: "agd-03-p18",
      type: "narrativeText",
      segments: [
        {
          text: "Before touching anything below, make a prediction. Your 9:02 AM proposal still has zero replies. If you refresh the outbox, you probably expect your tension to climb. What if you instead archive the thread and walk away to prove you don’t care? Test all four moves below—and keep your eyes on the top fact card while you do.",
        },
      ],
    },
    {
      id: "agd-03-widget",
      type: "unansweredThreadLedger",
    },
    {
      id: "agd-03-p19",
      type: "narrativeText",
      segments: [
        {
          text: "Look at the ledger you just generated. Every time you refreshed, rehearsed a defensive reply, or dramatically muted the thread to prove your composure, the line stayed pulled tight—and the top card never budged by a single syllable. Only your own side of the wire got louder, adding timestamp after timestamp to an empty room.",
        },
      ],
    },
    {
      id: "agd-03-p20",
      type: "narrativeText",
      segments: [
        {
          text: "When you toggle “Strip my interpretations,” the raw fact left standing is almost embarrassingly plain: one email was sent at 9:02, and no reply has arrived yet. Everything else—the urgency, the wounded pride, the theatrical indifference—was manufactured locally. That is the exact target of Chapter 10’s starkest definition of bondage.",
        },
      ],
    },
    {
      id: "agd-03-verse-3",
      type: "ashtavakraVerse",
      ref: "10.4",
      speaker: "Aṣṭāvakra",
      line1: "तृष्णामात्रात्मको बन्धस्तन्नाशो मोक्ष उच्यते ।",
      line2: "भवासंसक्तिमात्रेण प्राप्तितुष्टिर्मुहुर्मुहुः ॥",
      iast: "tṛṣṇāmātrātmako bandhastannāśo mokṣa ucyate | bhavāsaṃsaktimātreṇa prāptituṣṭirmuhurmuhuḥ ||",
      translation:
        "Bondage has the nature of thirst alone; its destruction is called liberation. Simply through non-clinging to becoming, there is the contentment of attainment again and again.",
      note: "Notice the double repetition of mātra (“only / nothing but”): tṛṣṇā-mātra-ātmakaḥ (bondage is nothing more than thirst) and bhava-asaṃsakti-mātreṇa (simply by not clinging to becoming). The grammar strips bondage of any external jailer.",
    },
    {
      id: "agd-03-p21",
      type: "narrativeText",
      segments: [
        {
          text: "Just two verses earlier, in 10.2, Aṣṭāvakra tells Janaka to look at friends, land, wealth, and houses as a dream or a magic show lasting three or five days. In 10.6 he adds a blunt empirical reminder: even when you clung fiercely to kingdoms and pleasures, you still lost them. Clinging never bought insurance against change; it only turned every temporary arrangement into a referendum on your survival.",
        },
      ],
    },
    {
      id: "agd-03-p22",
      type: "narrativeText",
      segments: [
        {
          text: "Now notice where the interactive model stops. Setting a noon deadline and lining up a backup supplier did not magically conjure a reply, and it must not pretend the missing answer doesn’t matter. If a client ghosts a major contract, your payroll, your team’s schedule, and your rent still face a concrete external constraint.",
        },
      ],
    },
    {
      id: "agd-03-p23",
      type: "narrativeText",
      segments: [
        {
          text: "The experiment isolates one narrow, crucial illusion: confusing a ",
        },
        { text: "real logistical problem", emphasis: "italic" },
        { text: " with the " },
        { text: "identity audition", emphasis: "italic" },
        {
          text: " layered on top of it. A logistical deadline can be handled in two minutes. An audition to prove that you matter—or that you are too enlightened to care—has no stopping rule.",
        },
      ],
    },
    {
      id: "agd-03-p24",
      type: "narrativeText",
      segments: [
        {
          text: "Still, a careful reader should feel a flash of resistance right here. Showing that an unanswered email is mostly self-inflicted drama is easy. What happens when Aṣṭāvakra pushes this logic all the way into Chapter 11 and claims that ",
        },
        { text: "all", emphasis: "italic" },
        { text: " suffering comes from anxious thought alone?" },
      ],
    },

    /* ── Movement 5 — The Strongest Objection ── */
    {
      id: "agd-03-m5",
      type: "chapterAnchor",
      anchorLabel: "Ch. 11 · 11.1–11.8",
      title: "Where the Cure Goes Too Far",
      scrollTitle: "When worry isn’t the whole story",
      subtitle:
        "Chapter 11 makes the boldest claim in the section—and invites the sharpest pushback.",
    },
    {
      id: "agd-03-p25",
      type: "narrativeText",
      segments: [
        {
          text: "Chapter 11 abandons the tone of psychological diagnosis and turns into an eight-verse hammer. Every single verse ends its first line with the same word: ",
        },
        { text: "niścayī", emphasis: "italic" },
        {
          text: ", the person of settled certainty. Rise and fall happen by their own nature (11.1). ",
        },
        { text: "Īśvara", emphasis: "italic" },
        {
          text: " alone creates everything here (11.2). Calamity and prosperity, pleasure and pain, birth and death arrive in their season by ",
        },
        { text: "daiva", emphasis: "italic" },
        { text: "—destiny or unseen circumstance (11.3–11.4)." },
      ],
    },
    {
      id: "agd-03-p26",
      type: "narrativeText",
      segments: [
        {
          text: "We shouldn’t sanitize those theological claims into secular productivity tips. Aṣṭāvakra is deliberately dismantling a monarch’s assumption that his personal willpower is the sole author of every outcome in Mithila. When he strips agency away from the anxious ego and hands it to nature or ",
        },
        { text: "Īśvara", emphasis: "italic" },
        {
          text: ", he is testing whether the king can let go of cosmic micromanagement. Then, in verse 11.5, the sage delivers the sharpest—and most contestable—line of the entire chapter.",
        },
      ],
    },
    {
      id: "agd-03-verse-4",
      type: "ashtavakraVerse",
      ref: "11.5",
      speaker: "Aṣṭāvakra",
      line1: "चिन्तया जायते दुःखं नान्यथेहेति निश्चयी ।",
      line2: "तया हीनः सुखी शान्तः सर्वत्र गलितस्पृहः ॥",
      iast: "cintayā jāyate duḥkhaṃ nānyatheheti niścayī | tayā hīnaḥ sukhī śāntaḥ sarvatra galitaspṛhaḥ ||",
      translation:
        "Certain that suffering is born from anxious thought and from nothing else here, free of it, one is happy, calm, with craving melted away everywhere.",
      note: "cintayā (instrumental singular of cintā) means “through brooding worry / anxious thought,” not neutral problem-solving. The sting lies in nānyathā iha (“and in no other way here”)—an uncompromising exclusivity that forces every serious reader to test where psychological relief ends and moral evasion begins.",
    },
    {
      id: "agd-03-p27",
      type: "narrativeText",
      segments: [
        {
          text: "Give the skeptic the microphone. If someone loses a paycheck because a supplier broke a contract, or watches a family member fall ill, telling them “suffering comes from worry and nothing else” sounds less like liberation and more like a convenient alibi for the powerful. Calling all hardship self-created would erase real negligence, real unfairness, and real grief.",
        },
      ],
    },
    {
      id: "agd-03-p28",
      type: "narrativeText",
      segments: [
        {
          text: "Look back at Chapter 8 as well. If bondage is longing, grieving, exulting, and getting angry, does a free human being never celebrate a friend’s recovery or protest an injustice? If you read verses 8.1 and 11.5 as a flat behavioral code, you end up with a stone statue—calm, unbothered, and useless to anyone who needs help.",
        },
      ],
    },
    {
      id: "agd-03-p29",
      type: "narrativeText",
      segments: [
        {
          text: "Serious readers of the Aṣṭāvakragītā split right over this exact pressure point, and their disagreement produces very different lives. Neither reading lets you off the hook cheaply, because each one protects one truth of the text at a real cost to another.",
        },
      ],
    },
    {
      id: "agd-03-debate",
      type: "interpretiveDebate",
      title: "Two Readings of 8.1 & 11.5",
      leftLabel: "Disciplined Advaita · Chinmayananda reading",
      leftBody:
        "Distinguishes ordinary preference from existential dependence. On this reading, Chapters 8 through 11 use stark, clinical language to train discrimination until a result stops deciding who you are—without banning practical care or ethical action.",
      leftCost:
        "Softening nānyathā iha (“nothing else”) into a polite distinction between preference and attachment risks domesticating a text that intentionally shocks the listener out of familiar comfort.",
      rightLabel: "Radical Inquiry · Osho reading",
      rightBody:
        "Takes verses 8.4 and 11.5 at full voltage by hunting down the owner of the problem. Even a disciplined campaign to conquer craving can breed a subtler craving to be the most unruffled person in the room. Immediate inquiry interrupts that ego-project on the spot.",
      rightCost:
        "It cannot substitute for a fair contract, a backup supplier, or an honest response to someone else’s real pain.",
    },
    {
      id: "agd-03-p30",
      type: "narrativeText",
      segments: [
        {
          text: "Look at what survives even if you reject Chapter 11’s theology of ",
        },
        { text: "daiva", emphasis: "italic" },
        { text: " and push back hard against " },
        { text: "nānyathā iha", emphasis: "italic" },
        {
          text: ". A crisp psychological distinction remains intact: the first blow of a setback is an event in the world, while the fiftieth mental rehearsal of that setback is pure ",
        },
        { text: "cintā", emphasis: "italic" },
        {
          text: ". Rehearsing a rejection fifty times never signs a contract, pays rent, or repairs a relationship.",
        },
      ],
    },
    {
      id: "agd-03-p31",
      type: "narrativeText",
      segments: [
        {
          text: "Verses 11.6 through 11.8 push even further, stepping past the body (“neither am I this body, nor is it mine”) and past the whole spectacle of the world back into pure awareness (",
        },
        { text: "bodho ’ham", emphasis: "italic" },
        {
          text: "). Whether or not you accept that metaphysical leap, the practical boundary holds: you can take uncertainty seriously without hiring worry as your full-time manager.",
        },
      ],
    },
    {
      id: "agd-03-plate-b",
      type: "editorialArt",
      imageUrl: "/images/art/agd-03-plate-b.jpg",
      artStyle: "ink-sketch",
      caption:
        "Every step redraws the floor beneath it—while the morning sits untouched at the edge of the desk.",
      creditOrTag: "Ch. 10–11 · Plate II",
      bleed: true,
    },

    /* ── Movement 6 — The Changed Scene ── */
    {
      id: "agd-03-m6",
      type: "chapterAnchor",
      anchorLabel: "Ch. 11 · Return",
      title: "Noon on Tuesday",
      scrollTitle: "Send one follow-up",
      subtitle: "A plan can be finished before the future has agreed to it.",
    },
    {
      id: "agd-03-p32",
      type: "narrativeText",
      segments: [
        {
          text: "Return to the desk at 12:00 PM. The phone is still sitting beside your keyboard, and the proposal you sent at 9:02 still has no reply. Maya’s mentors still disagree about Friday’s release, and the raise that once felt abundant still sits below the next band up. Nothing in the external world has magically resolved itself because you read four chapters of Sanskrit philosophy.",
        },
      ],
    },
    {
      id: "agd-03-p33",
      type: "narrativeText",
      segments: [
        {
          text: "Yet the room looks unmistakably different. You no longer need to flip the phone face down to stage a silent performance of superiority, nor do you need to refresh the outbox six times to see whether you still matter. Both gestures belonged to the same taut wire, and both left the message untouched.",
        },
      ],
    },
    {
      id: "agd-03-p34",
      type: "narrativeText",
      segments: [
        {
          text: "Instead, you send one plain, courteous follow-up naming a clear decision window, and you email your backup supplier so the project’s timeline does not hang on a single inbox. Then you close the tab, push your chair back, and eat lunch without rehearsing the client’s reply between bites. The uncertainty has not ended, and the supplier still holds real leverage, but your response to uncertainty finally has an endpoint.",
        },
      ],
    },
    {
      id: "agd-03-pq3",
      type: "pullQuote",
      text: "A plan can be finished before the future has agreed to it.",
    },
    {
      id: "agd-03-p35",
      type: "narrativeText",
      segments: [
        {
          text: "That small shift exposes the hidden trap waiting right around the corner. Suppose you do close the tab calmly, eat lunch without checking once, and feel a quiet surge of satisfaction as you wash your plate: ",
        },
        {
          text: "Look how unattached I am today. Not a single one of Aṣṭāvakra’s six verbs got me.",
          emphasis: "italic",
        },
      ],
    },
    {
      id: "agd-03-p36",
      type: "narrativeText",
      segments: [
        {
          text: "Notice who just walked back into the room wearing a cleaner shirt. The supervisor who used to monitor your inbox has simply transferred to the liberation department, quietly tracking your daily streak of non-attachment. When Janaka finally breaks his four-chapter silence in Lesson 4, that exact paradox—the effort to stop making effort—will blow the whole project open.",
        },
      ],
    },
    {
      id: "agd-03-p37",
      type: "narrativeText",
      segments: [
        {
          text: "Think of something you recently walked away from or rejected—an argument, an app, an ambition, or a person’s approval. What power, if any, does it still have over how you arrange your day?",
          emphasis: "bold",
        },
      ],
    },
    {
      id: "agd-03-sources",
      type: "furtherReading",
      items: [
        {
          title: "Aṣṭāvakragītā · Ch. 8–11",
          kind: "Archive",
          authorOrOutlet: "WisdomLib (John Richards Sanskrit Edition)",
          url: "https://www.wisdomlib.org/hinduism/book/ashtavakra-gita-sanskrit/",
          note: "Sanskrit Devanagari, IAST, and verse numbering cross-verified against Vaidika Vignanam and Sanskrit Wikisource. English translations by Atlas.",
        },
        {
          title: "Ashtavakra Gita",
          kind: "Book",
          authorOrOutlet: "Swami Chinmayananda",
          note: "Sustained Advaita reading distinguishing preference from existential dependence.",
        },
        {
          title: "Maha Geeta · Radical Inquiry",
          kind: "Essay",
          authorOrOutlet: "Osho",
          url: "https://osholive.com/maha-geeta/discourse-8",
          note: "On hunting down the owner of the problem rather than suppressing the reaction.",
        },
      ],
    },
  ],
};

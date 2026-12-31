import { Book, BookModule } from "@/types/books";

/**
 * Atlas • Aṣṭāvakra Gītā | Planned 10-Unit Visual Edition
 * Unit 1 is now live (10 slides, ~16 min) with custom `temple-space` SVG animation.
 * Units 2–6 retain the prior draft until replaced by GPT's expanded units.
 */
export const ashtavakraUnit1: BookModule = {
  id: "ag-unit-1",
  bookId: "ashtavakra-gita",
  order: 1,
  unitLabel: "UNIT 1",
  title: "The boy at the gate",
  subtitle:
    "A father loses a debate. A king asks three questions. Who gets to decide what you are?",
  thumbnailImage: "/images/books/ashtavakra/unit1-janaka-court.svg",
  estimatedMinutes: 16,
  slides: [
    {
      id: "ag-u1-s1",
      slideType: "visual-concept",
      eyebrow: "PROLOGUE · MITHILĀ",
      headline: "He came looking for his father",
      body: "In his twelfth year, a boy is pulled off the lap of the man he calls Father. His playmate has just told him the man is his grandfather. By the time Aṣṭāvakra leaves for King Janaka’s court, he knows what happened to his father, and he has a splendid sales pitch for the trip. There will be debates, he tells his companion, and excellent food.",
      deepDiveExample: {
        label: "Why the boy needs to get inside",
        content:
          "The Mahābhārata gives us two stories about the boy’s father. First comes the story behind his name. While Sujātā was pregnant, the child spoke from her womb to question his father’s recitation. Kahoḍa, embarrassed in front of his pupils, cursed him. Aṣṭa means eight and vakra means bent. The epic explains the eight bends in the boy’s body through the fury of a teacher who could bear a whole night of study more easily than a moment of correction.\n\nThe second story begins with money. Sujātā had asked how they would manage when the baby came. Kahoḍa went to Janaka’s court for help, lost a debate to Bandin and was submerged in water. His family kept this from the child. The lap belongs to Uddālaka. The playmate who pulls him away is Śvetaketu, his uncle, almost exactly his own age.\n\nHere is the detail I would keep if the whole story had to fit on a postcard. The boy cries, goes home, asks his mother where his father is, then invites the very person who hurt him to come along. Now the two of them have to get past a man employed to keep children out.",
      },
      visual: {
        kind: "generated-art",
        imageUrl: "/images/books/ashtavakra/unit1-janaka-court.svg",
      },
      sourceFooter: "Mahābhārata · Vana Parva 3.132.3–4, 8–20",
    },
    {
      id: "ag-u1-s2",
      slideType: "quote-commentary",
      eyebrow: "AT THE GATE · AṢṬĀVAKRA SPEAKS",
      headline: "How old is an argument?",
      body: "The gatekeeper has a perfectly respectable theory of education. Children learn from elders, learning takes time, and the assembly admits learned elders. Aṣṭāvakra has spotted a small administrative problem with this theory. If the man at the gate can settle the question by inspecting the colour of your hair, what exactly are the scholars inside going to do?",
      deepDiveExample: {
        label: "Read the verse • What makes an elder?",
        content:
          "“A grey head alone makes nobody an elder. Even a child who understands is counted an elder by the gods.”\n\nNa means “not”. Tena means “by that”, answered by yena, “by which” or here “because”. Sthaviraḥ is an elder and bhavati means “becomes”. Asya means “his”, palitam “grey” and śiraḥ “head”. Read the joined yenāsya as yena plus asya. The first line denies that one visible fact settles the question.\n\nBālaḥ is a child. Api adds the surprise, “even”. Yaḥ means “whoever” and prajānāti means “understands clearly”, from pra and √jñā, to know. Tam means “that person”, devāḥ “the gods”, sthaviram “as an elder”, and viduḥ “they know” or “recognise”. The little mark in bālo ’pi records a dropped vowel.\n\nGive the gatekeeper his strongest case. Experience often improves judgment. But suppose an intern has just noticed that your revenue forecast counts March twice. How many birthdays would turn that observation into a valid objection? You can test the arithmetic today. The boy has earned a hearing. He still has a debate to win.",
      },
      visual: {
        kind: "sanskrit-verse",
        sanskritText:
          "न तेन स्थविरो भवति येनास्य पलितं शिरः ।\nबालोऽपि यः प्रजानाति तं देवाः स्थविरं विदुः ॥",
        transliteration:
          "na tena sthaviro bhavati yenāsya palitaṃ śiraḥ |\nbālo ’pi yaḥ prajānāti taṃ devāḥ sthaviraṃ viduḥ ||",
      },
      sourceFooter: "Mahābhārata · Vana Parva 3.133.5–11 · Verse 11",
    },
    {
      id: "ag-u1-s3",
      slideType: "quote-commentary",
      eyebrow: "THE DEBATE · KAHOḌA SPEAKS",
      headline: "This time, his father listens",
      body: "The duel runs on numbers. Bandin and Aṣṭāvakra take turns naming things that come in ones, twos, threes, all the way to thirteen, where Bandin stalls halfway through a verse. The boy supplies the missing half. Then the defeated scholars return from the waters, and one of them has something extraordinary to say about being outdone by his own son.",
      deepDiveExample: {
        label: "Read the verse • A father revises his verdict",
        content:
          "Bandin explains that the scholars had gone to a sacrifice held by his father, Varuṇa. Among those who return is Kahoḍa. He tells Janaka that his son has accomplished what he could not. Then he generalises. “A strong son may be born to a weak man, a wise one to a foolish man, or a learned one to someone without learning, O Janaka.”\n\nUta introduces each fresh possibility, “and again”. Abalasya means “of one without strength” and balavān “possessing strength”. Bālasya means “of a child” or, here, “of someone immature”. Paṇḍitaḥ means “wise”. Vā means “or”. Aviduṣaḥ is “of one who does not know”, vidvān “one who knows”, both built on √vid, to know. Putraḥ means “son”, Janaka addresses the king, and jāyate, from √jan, means “is born”. The final verb serves all three pairs.\n\nListen for bāla. At the gate it named the young person presumed incapable of wisdom. In the father’s mouth it can describe an adult. Kahoḍa once punished a correction when his pupils could hear it. Now he acknowledges his son’s superiority in front of a king. Which performance required more learning?",
      },
      visual: {
        kind: "sanskrit-verse",
        sanskritText:
          "उताबलस्य बलवानुत बालस्य पण्डितः ।\nउत वाविदुषो विद्वान्पुत्रो जनक जायते ॥",
        transliteration:
          "utābalasya balavānuta bālasya paṇḍitaḥ |\nuta vāviduṣo vidvānputro janaka jāyate ||",
      },
      sourceFooter: "Mahābhārata · Vana Parva 3.134.7–25, 31–34 · Verse 34",
    },
    {
      id: "ag-u1-s4",
      slideType: "animated-diagram",
      eyebrow: "TWO WAYS OF SEEING · DṚṢṬI",
      headline: "Can a crooked wall bend space?",
      body: "When you draw a temple with one wall leaning in, your pencil changes the shape of the room, but did anything happen to space itself? Now try the analogy where it gets uncomfortable. In a video call, you watch your own face flinch at a question. How quickly does a movement of the mouth become a discovery about who you are?",
      deepDiveExample: {
        label: "Try Chinmayananda’s temple analogy",
        content:
          "A familiar retelling has scholars laugh at the boy’s appearance. Keep that scene distinct from the epic’s exchange about age. Two teaching terms help explain its force. Carma means skin, and dṛṣṭi, from √dṛś, means seeing or a way of seeing. Carma-dṛṣṭi stops at the surface. Ātma-dṛṣṭi asks what is true of the Self, ātman, when the surface changes.\n\nIn the temple analogy associated with Swami Chinmayananda’s edition, the walls let us refer to “the space in the temple”. Demolish a wall. Which part of space has to be carried outside with the rubble? The boundary was real enough to obstruct a pilgrim. We made a further move when we assigned that boundary to space itself.\n\nApply the distinction carefully. A body can hurt. A room can exclude someone who needs a ramp. Fix the entrance. The philosophical question is whether a physical limit also belongs to the awareness to which the limit is evident. Space is a useful comparison precisely up to that point. Space does not know a wall. You know the flinch, and a moment later you also know the verdict you passed on it.",
      },
      visual: {
        kind: "animated-svg-diagram",
        diagramVariant: "temple-space",
      },
      sourceFooter:
        "Mahābhārata 3.133.9–11 · Temple analogy from Chinmaya Publications’ Aṣṭāvakra Gītā overview",
    },
    {
      id: "ag-u1-s5",
      slideType: "quote-commentary",
      eyebrow: "AṢṬĀVAKRA GĪTĀ 1.1 · JANAKA SPEAKS",
      headline: "The king says “how” three times",
      body: "When you open the Aṣṭāvakra Gītā itself, the gatekeeper, the contest and the water have vanished. The person with the power to admit a teacher now asks to be taught. Janaka wants to know how knowledge is gained, how freedom will come and how dispassion is acquired. Why would a man who has already asked how to be free still need a third question about letting go?",
      deepDiveExample: {
        label: "Read 1.1 • Three questions, one request",
        content:
          "Pause each time you reach kathaṃ, “how”. You will hear the king restart twice. His three questions have different grammatical shapes.\n\nJñānam, from √jñā, is knowledge. Avāpnoti, from ava and √āp, means “one obtains”. In the next clause muktiḥ, liberation, comes from √muc, to release. Bhaviṣyati is the future of √bhū, to be or become. Now freedom itself is the subject. How will it come about? The joined muktirbhaviṣyati is what happens to muktiḥ before that voiced consonant.\n\nVairāgyam means dispassion. Ca adds “and”. The third kathaṃ leads to prāptam, “attained”, from pra and √āp. Etad gathers the whole request into “this”. Brūhi is the command “tell”, mama means “of me”, idiomatically “to me” here, and prabho addresses a revered master.\n\nThe Sanskrit gives us the word “knowledge” without naming its object. We read it as knowledge of the Self because of the teacher’s reply in 1.3. That matters. Had the king asked for better information about the world, the obvious next move would be to give him some. Aṣṭāvakra will instead invite him to examine the knower.",
      },
      visual: {
        kind: "sanskrit-verse",
        sanskritText:
          "कथं ज्ञानमवाप्नोति कथं मुक्तिर्भविष्यति ।\nवैराग्यं च कथं प्राप्तमेतद् ब्रूहि मम प्रभो ॥",
        transliteration:
          "kathaṃ jñānamavāpnoti kathaṃ muktirbhaviṣyati |\nvairāgyaṃ ca kathaṃ prāptametad brūhi mama prabho ||",
      },
      sourceFooter: "Aṣṭāvakra Gītā · 1.1 · Janaka’s three questions",
    },
    {
      id: "ag-u1-s6",
      slideType: "animated-diagram",
      eyebrow: "FIRST HOW · JÑĀNA",
      headline: "Who noticed the impostor?",
      body: "The moment you get the promotion, your shoulders climb towards your ears, a wave of dread arrives, and a very articulate voice explains that the hiring committee has made a clerical error. You can identify the tension, the feeling and the argument separately. Now try to identify the one to whom all three are obvious. What would you look for?",
      deepDiveExample: {
        label: "Take the body, mind and intellect apart",
        content:
          "Swami Chinmayananda’s BMI model gives us three handles on the episode. B is the body, including the shoulders. M is the mind in its feeling and doubting function. I is the intellect, which discriminates and arrives at judgments, including some spectacularly bad ones. The letters describe functions. There need be no little committee sitting behind your eyes.\n\nTry to locate the witness, sākṣī. Perhaps a picture appears of a calmer you sitting behind the frightened you. Good. Is the picture known? If so, it belongs with the other things you can report. Perhaps the picture disappears and there is a pleasant blank. You noticed that too. Even the diagram’s glowing centre is another thing you see.\n\nThe argument takes a precise first step. Any candidate you can point to as an object leaves open the question of what knows it. Advaita directs the word “I” to the awareness already evident in each report. A minute of introspection alone cannot establish every claim Advaita makes about that awareness. It can expose a curious habit, though. Asked about the knower, we keep handing over increasingly subtle things known.",
      },
      visual: {
        kind: "animated-svg-diagram",
        diagramVariant: "witness-vs-mind",
      },
      sourceFooter: "Aṣṭāvakra Gītā · 1.1, 1.3, 1.7 · Chinmayananda’s BMI framework",
    },
    {
      id: "ag-u1-s7",
      slideType: "original-example",
      eyebrow: "SECOND HOW · MUKTI",
      headline: "Nine heads. Ten wet people.",
      body: "When ten travellers cross a river, each of them counts the survivors on the far bank, gets nine, and bursts into grief. A stranger promises to produce the missing traveller without getting his feet wet. If you can see how he will do it, you have spotted a difficulty in Janaka’s second question. When, exactly, will the tenth person arrive?",
      deepDiveExample: {
        label: "What a sentence can change",
        content:
          "Have the first traveller count aloud. At nine the stranger points to the counter and says, “You are the tenth.” The group gains a piece of knowledge. Nobody gains a travelling companion. Yet a real search ends, and the person who was about to dive back into the current stays on the bank.\n\nThis traditional Vedānta illustration gives us a name for an odd kind of attainment, prāptasya prāptiḥ, gaining what is already gained. The mistake survives nine accurate observations. Its source is the counter’s unexamined decision about who belongs in the count. Chinmaya teachers distinguish non-apprehension from misapprehension. The counter overlooks his own presence, then supplies a tragedy to explain the gap. Advaita calls these two functions āvaraṇa, veiling, and vikṣepa, projection. Counting the same nine people more carefully could keep the search going all afternoon.\n\nHere is the limit of the story. A traveller can be counted as one more body. In the previous experiment, every additional object left the knower unaccounted for. The comparison concerns how an error ends. If I mistake a limit of the body for a limit of the Self, knowledge can correct that attribution. If someone really is missing, start the search. Everything depends on diagnosing which problem you have. Can a person cling to the search itself?",
      },
      visual: {
        kind: "split-metaphor",
        labels: [
          { text: "Nine counted", side: "left", color: "#F59E0B" },
          { text: "Ten present", side: "right", color: "#14B8A6" },
        ],
      },
      sourceFooter: "Aṣṭāvakra Gītā · 1.1, 1.4 · Traditional tenth-man illustration",
    },
    {
      id: "ag-u1-s8",
      slideType: "original-example",
      eyebrow: "SKEPTIC’S OBJECTION · THIRD HOW",
      headline: "Wouldn’t detachment make me a lousy friend?",
      body: "It’s two in the morning. A friend has written to ask whether you’re still awake. You care about her, you have an interview at nine, and a small part of you would dearly love to be the person she always calls first. If vairāgya means loosening attachment, which of those three facts are you supposed to stop caring about?",
      deepDiveExample: {
        label: "Separate care from the need to be needed",
        content:
          "Take the objection seriously. People can use the language of detachment to make neglect sound spiritually expensive. A friend who needs help gets very little comfort from hearing that your awareness is boundless.\n\nRāga, related to √rañj, to colour, names the attraction that colours judgment. Vairāgya is the condition of being free of that colouring. In the Tattvabodha, dispassion extends even to the pleasures you hope to earn in a future world. Here we can examine one tiny reward available tonight, the pleasure of being indispensable.\n\nAsk what happened. Suppose she needs someone close by and her sister lives two doors down. You can stay on the call while she wakes her sister. Now imagine she thanks you, hangs up and spends the next hour talking to her sister instead. What, precisely, feels lost? Her situation has improved. Your starring role has shrunk.\n\nThat little sting is useful evidence. It reveals a private bargain hidden inside an act of care. Dispassion lets the friend’s actual need carry more weight than the bargain. It also explains why Janaka might ask about letting go. How well can I examine an idea if my happiness depends on the verdict?",
      },
      visual: {
        kind: "split-metaphor",
        labels: [
          { text: "Need me", side: "left", color: "#F59E0B" },
          { text: "What helps?", side: "right", color: "#14B8A6" },
        ],
      },
      sourceFooter: "Aṣṭāvakra Gītā · 1.1 · Vairāgya · Tattvabodha 1.2",
    },
    {
      id: "ag-u1-s9",
      slideType: "visual-concept",
      eyebrow: "ADHIKĀRĪ · THE PREPARED STUDENT",
      headline: "The gatekeeper had a point",
      body: "Imagine sending your best work to someone whose judgment you trust. It comes back with a single devastating correction, and halfway through reading it you’re already drafting the defence. The teacher is available, the words are legible, and the lesson has almost no chance of getting through. What would have to change for you to finish reading?",
      deepDiveExample: {
        label: "Four qualifications in one difficult email",
        content:
          "An adhikārī is someone equipped for a particular inquiry. The Tattvabodha groups the preparation for Self-inquiry into four qualifications, sādhana-catuṣṭaya. This is a teaching framework we bring to Janaka’s question. He never recites a list of his credentials.\n\nFirst comes viveka, discrimination between the enduring and the transient. Even a glowing review has a short life. Second comes vairāgya. Can you afford to learn something at the cost of that glow?\n\nThird is a wealth of six disciplines, ṣaṭ-sampatti. Watch them work together. Śama steadies the mind. Dama keeps your finger off Send. Uparama, here understood as attending to your own duty, brings you back to checking the work. Titikṣā bears the sting. Śraddhā gives the teacher and the teaching enough trust for a fair hearing. Samādhāna holds attention on the disputed sentence until you understand it. You may still find the reviewer mistaken.\n\nFourth is mumukṣutva, the desire for liberation. Here the email analogy runs out. You can become superb at taking feedback while remaining utterly dependent on approval. Do you want a better review, or freedom from having to build a self out of reviews?",
      },
      visual: {
        kind: "generated-art",
        imageUrl: "/images/books/ashtavakra/unit2-witness-sky.svg",
      },
      sourceFooter:
        "Aṣṭāvakra Gītā · 1.1 · Tattvabodha 1.1–1.4, Sādhana-catuṣṭaya",
    },
    {
      id: "ag-u1-s10",
      slideType: "reflection-check",
      eyebrow: "60 SECONDS · RETURN TO THE GATE",
      headline: "Whose verdict did you let in?",
      body: "Pick a small moment from today when you decided what sort of person you are. Perhaps you missed a question in a meeting and the gatekeeper in your head quietly stamped “out of my depth” across your forehead. Give Janaka’s three questions twenty seconds each. Which part of that verdict deserves to come through the gate with you?",
      deepDiveExample: {
        label: "Run the minute • Save one sentence",
        content:
          "Start a minute timer. Choose a mild example you can examine without getting swept away. Keep your eyes open.\n\n0–20 seconds · Knowledge. Name one observable event, then the story it became. Try “I asked her to repeat the question” and “Everyone knows I’m out of my depth”. Say each slowly. Which claim could a recording verify? Notice that you are aware of both the memory and the conclusion.\n\n20–40 seconds · Freedom. Let the embarrassing sentence come back exactly as it was. Can you hear it inwardly and still choose a useful next move? Try composing the question you actually needed to ask. If your face is still warm, include that fact. The exercise has no calmness requirement.\n\n40–60 seconds · Dispassion. Imagine nobody will ever know you fixed the mistake. Which action is still worth taking? In Reflection Notes, finish “Even without the credit, I will” with one specific verb and its object.\n\nStop there. This minute tests a habit of judgment. It cannot certify liberation. Look at the action you chose. Did it require honesty, patience, perhaps some kindness? The king has asked for knowledge of the Self. His teacher’s first reply will sound surprisingly like advice about character.",
      },
      visual: {
        kind: "animated-svg-diagram",
        diagramVariant: "witness-vs-mind",
      },
      sourceFooter:
        "Aṣṭāvakra Gītā · 1.1–2 · Atlas reflection on Janaka’s questions",
    },
  ],
};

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
  estimatedMinutes: 50,
  modules: [
    ashtavakraUnit1,

    // =========================================================================
    // UNIT 2: You Are Not the Body-Mind — The 5 Nectars & Instant Freedom
    // =========================================================================
    {
      id: "ag-unit-2",
      bookId: "ashtavakra-gita",
      order: 2,
      unitLabel: "UNIT 2",
      title: "You Are Not the Body-Mind",
      subtitle:
        "Poison vs. the 5 nectars, the untouched sky, and Ashtavakra's radical no-ladder shortcut.",
      thumbnailImage: "/images/books/ashtavakra/unit2-witness-sky.svg",
      estimatedMinutes: 7,
      slides: [
        {
          id: "ag-u2-s1",
          slideType: "quote-commentary",
          eyebrow: "VERSE 1.2 · EMOTIONAL DECLUTTERING",
          headline: "Drop obsession like poison; drink the 5 nectars",
          body: "Before revealing cosmic truth, Ashtavakra hands Janaka a practical mind-detox. Reject obsessive craving for sensory validation like poison, and cultivate five calming qualities like nectar: Forgiveness (Kshama), Straightforwardness (Arjava), Compassion (Daya), Contentment (Tosha), and Truth (Satya).",
          deepDiveExample: {
            label: "Swami Chinmayananda · Why Virtues Aren't Boring Rules",
            content:
              "Chinmayananda clarifies that Vedanta doesn't preach grim asceticism or ask you to hate good coffee, music, or love. 'Poison' refers specifically to obsessive dependency—when your peace collapses if you don't get the compliment, upgrade, or outcome. The five nectars are psychological engineering: Forgiveness drains grudge-noise; Straightforwardness ends the mental exhaustion of maintaining fake personas; Compassion dissolves tunnel vision; Contentment quiets frantic comparison; Truth aligns thoughts with reality. Only a decluttered mirror can reflect the Witness cleanly.",
          },
          visual: {
            kind: "sanskrit-verse",
            sanskritText:
              "मुक्तिमिच्छसि चेत्तात विषयान् विषवत् त्यज । क्षमार्जवदयातोषसत्यं पीयूषवद् भज ॥",
            transliteration:
              "Muktim icchasi cet tāta viṣayān viṣavat tyaja / Kṣamārjava-dayā-toṣa-satyaṁ pīyūṣavad bhaja",
          },
          sourceFooter: "Insight from Ashtavakra Gita · Verse 1.2 (Swami Chinmayananda)",
        },
        {
          id: "ag-u2-s2",
          slideType: "visual-concept",
          eyebrow: "VERSES 1.3–1.4 · CORE SHIFT",
          headline: "You are the vast sky—never the storm passing through",
          body: "Ashtavakra strips away every cramped label in two breaths: 'You are neither earth, water, fire, air, nor space. Know yourself as the Witness (Sakshi) of all these—and be happy right now!' Thunderclaps, dark clouds, and flocks of birds tear across the sky, yet the sky itself never gets soaked, bruised, or crowded.",
          deepDiveExample: {
            label: "Original Modern Example · The CCTV Camera",
            content:
              "Imagine a security camera mounted quietly above a chaotic city intersection. In a single afternoon, it films a fender-bender, a wedding parade, torrential monsoon rain, and a shouting match. When you check the camera lens at midnight, is it bent from the crash? Soaked by the rain? Furious about the traffic? Zero trace. Your witnessing Awareness works the same way: moods roar through like monsoon clouds, but the awareness watching them stays spacious, clear, and completely undamaged.",
          },
          visual: {
            kind: "generated-art",
            imageUrl: "/images/books/ashtavakra/unit2-witness-sky.svg",
          },
          sourceFooter: "Insight from Ashtavakra Gita · Verses 1.3–1.4 (Swami Chinmayananda)",
        },
        {
          id: "ag-u2-s3",
          slideType: "visual-concept",
          eyebrow: "VERSE 1.11 · THE RADICAL SHOCKWAVE",
          headline: "No 40-year ladder: bondage is purely a mistaken belief",
          body: "Most texts say 'climb ten rungs, meditate for decades, maybe next lifetime.' Ashtavakra swings a surgical scalpel straight at the root: 'One who believes I am free is free right now; one who insists I am bound stays bound.' As a famous Sanskrit saying puts it, whatever you obsessively imagine yourself to be, you become.",
          deepDiveExample: {
            label: "Swami Chinmayananda's Crucial Safety Warning",
            content:
              "Chinmayananda adds an essential caution so nobody misuses Verse 1.11 as spiritual laziness. Ashtavakra is NOT telling an angry, greedy person to shout 'I am free!' and skip self-work—that's just an ego wearing a saffron sticker. This radical teaching works like a master surgeon's scalpel: meant for a mature, steady mind ready to drop the story of limitation immediately. You don't earn sunlight by digging for 40 years; you simply stop sitting inside the closet telling yourself it's midnight.",
          },
          visual: {
            kind: "split-metaphor",
            labels: [
              { text: "Gradual Ladder · 'Someday I'll be free'", side: "left", color: "#B45309" },
              { text: "Direct Vision · 'I am Witness NOW'", side: "right", color: "#0F766E" },
            ],
          },
          sourceFooter: "Insight from Ashtavakra Gita · Verse 1.11 (Swami Chinmayananda)",
        },
        {
          id: "ag-u2-s4",
          slideType: "original-example",
          eyebrow: "CHINMAYANANDA'S CLASSIC TEST",
          headline: "The 'Sunlight in a Gutter' test",
          body: "Your finest triumph and your most embarrassing blunder both appear inside the exact same Awareness. Like sunlight streaming equally onto a marble palace floor and a muddy alleyway, Consciousness illuminates your proudest promotion and your worst meltdown—without ever puffing up in the palace or getting soiled in the mud.",
          deepDiveExample: {
            label: "Original Example · Checking Your Inner Weather",
            content:
              "Notice how deeply the ego loves extreme identities: either 'I'm crushing it, I'm unstoppable!' or 'I'm a hopeless failure.' Both extremes steal your center because they treat the mood as your permanent identity. Next time a great win arrives, enjoy it lightly—sunlight in the palace. Next time a messy setback lands, stay steady—sunlight in the gutter. Notice the light itself didn't change brightness by a single watt.",
          },
          visual: {
            kind: "animated-svg-diagram",
            diagramVariant: "witness-vs-mind",
            labels: [
              { text: "Palace & Gutter Events", side: "left", color: "#D97706" },
              { text: "Unstained Light", side: "right", color: "#0F766E" },
            ],
          },
          sourceFooter: "Insight from Ashtavakra Gita · Ch. 1 Commentary (Swami Chinmayananda)",
        },
      ],
    },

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

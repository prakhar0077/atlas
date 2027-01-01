import type { Lesson } from "@/types/curriculum";

export const ag01: Lesson = {
  id: "agd-lightning-strike",
  courseId: "ashtavakra-gita",
  moduleId: "agd-a",
  order: 1,
  title: "The Lightning Strike",
  subtitle: "Three requests from a king and one unsettling change of subject.",
  era: "Ch. 1–2",
  estimatedMinutes: 13,
  artDirection: "sketchbook",
  formats: ["Reading", "Interactive Lab"],
  blocks: [
    {
      "id": "agd-01-beat-1",
      "type": "chapterAnchor",
      "anchorLabel": "1.1–2",
      "title": "Three requests from a man who gives orders",
      "scrollTitle": "A king runs out of commands",
      "subtitle": "Try ordering yourself to lose interest in something."
    },
    { id: "agd-01-p-1-1", type: "narrativeText", dropCap: true, segments: [{ text: "You can take a crown off in a second. The dent it leaves across your forehead takes a little longer. Now imagine telling yourself to stop caring whether anybody saw you wearing it." }] },
    { id: "agd-01-p-1-2", type: "narrativeText", segments: [{ text: "The first voice in the Aṣṭāvakra Gītā belongs to the person asking for help. Janaka, a king, has three questions. How does someone acquire knowledge? How will freedom come about? How does one get dispassion? He addresses the sage as “my lord.” For the duration of this conversation, somebody else gets to say how things are." }] },
    { id: "agd-01-p-1-3", type: "narrativeText", segments: [{ text: "Before we give him an answer, try separating the three requests with a small experiment. Think of the person whose opinion of you has survived every attempt to convince yourself that you couldn’t care less. You understand this arrangement remarkably well. You know which childhood dinner table it started at. You can predict, almost to the minute, how long a dismissive remark will spoil your afternoon." }] },
    { id: "agd-01-p-1-4", type: "narrativeText", segments: [{ text: "There’s knowledge of a sort. You could also leave the dinner early. There’s a measure of freedom. And in the taxi home you’re composing a wonderfully casual account of your latest success, just in case they ask. That third box, the one labelled vairāgya, remains conspicuously empty." }] },
    {
      "id": "agd-01-boxes",
      "type": "collapsibleTangent",
      "pillLabel": "The king’s vocabulary",
      "title": "Can you fill just one box?",
      "summary": "Three words in 1.1 that resist being collapsed into a single wish.",
      "paragraphs": [
        "Jñāna · knowledge. Can I see what is happening?",
        "Mukti · release. What would it mean to be free of it?",
        "Vairāgya · dispassion. Has the fascination itself worn off? Try answering yes to just one."
      ]
    },
    { id: "agd-01-p-1-5", type: "narrativeText", segments: [{ text: "The sage answers the part about wanting freedom first. His prescription in 1.2 is ferocious. Treat the objects of the senses as you would poison. Cultivate forgiveness, straightforwardness, compassion, contentment and truth as if they were nectar. If you came here for a serene picture of a man watching clouds, the opening has gone rather badly." }] },
    { id: "agd-01-p-1-6", type: "narrativeText", segments: [{ text: "Why put straightforwardness in a conversation about consciousness? Imagine asking an assistant for an honest account of a failed project when she knows precisely what happened to the last person who brought you unwelcome news. Your delicate instrument for discovering truth has been calibrated to tell you how wonderful you are. A king can live inside that instrument for decades." }] },
    { id: "agd-01-p-1-7", type: "narrativeText", segments: [{ text: "That’s one reason to take the prescription seriously. It also sets a trap for a certain kind of diligent reader. You’ve just drawn up a five-point plan to become fit for freedom. In two verses the teacher is going to say you could be free right now." }] },
    {
      "id": "agd-01-beat-2",
      "type": "chapterAnchor",
      "anchorLabel": "1.3–7",
      "title": "The observer you can draw",
      "scrollTitle": "Point to the one looking",
      "subtitle": "Anything you manage to point to has joined the scene."
    },
    {
      "id": "agd-01-verse-1-3",
      "type": "ashtavakraVerse",
      "ref": "1.3",
      "speaker": "Aṣṭāvakra",
      "line1": "न पृथ्वी न जलं नाग्निर्न वायुर्द्यौर्न वा भवान् ।",
      "line2": "एषां साक्षिणमात्मानं चिद्रूपं विद्धि मुक्तये ॥",
      "iast": "na pṛthvī na jalaṃ nāgnir na vāyur dyaur na vā bhavān | eṣāṃ sākṣiṇam ātmānaṃ cidrūpaṃ viddhi muktaye ||",
      "translation": "You are neither earth nor water nor fire nor air nor sky. For liberation know yourself as the witness of these, whose nature is consciousness.",
      "note": "Sākṣī means witness. The command viddhi asks Janaka to recognize something about himself."
    },
    { id: "agd-01-p-2-1", type: "narrativeText", segments: [{ text: "Take an ordinary noise, the clink of a teaspoon against a cup. With your eyes shut you can tell when it begins and ends. You can also feel your jaw tighten when the person at the next table keeps stirring long after the sugar must have dissolved." }] },
    { id: "agd-01-p-2-2", type: "narrativeText", segments: [{ text: "Watch how quickly the scene fills up. There’s the sound. Then there’s tension along the hinge of the jaw. Then the astonishingly confident judgment that this stranger is doing it on purpose. The sound was easy to call an object of awareness. The judgment feels much more like you." }] },
    { id: "agd-01-p-2-3", type: "narrativeText", segments: [{ text: "Aṣṭāvakra starts with the old inventory of the physical world, earth through sky. In 1.5 he includes social classification and stage of life. By 1.6 pleasure and pain, right and wrong, have been assigned to mind. He’s steadily moving items from the side of the page headed “what I am” to the side headed “what is known.”" }] },
    {
      "id": "agd-01-lab",
      "type": "ashtavakraDiagram",
      "variant": "witness"
    },
    { id: "agd-01-p-2-4", type: "narrativeText", segments: [{ text: "If you pictured a little fellow operating the controls somewhere behind your eyes, give him a chair. Give him a worried expression. You’ve just demonstrated the problem in 1.7. You can look at him. Who knows the chair and the worry? Installing a second fellow behind the first buys you another chair." }] },
    { id: "agd-01-p-2-5", type: "narrativeText", segments: [{ text: "The Sanskrit word sākṣī ordinarily has a familiar job. A witness at a trial saw something happen. She might be wrong about the colour of a coat, but she was there. The sage borrows that intimacy and strips away the witness’s address. In 1.3 the form sākṣiṇam goes with ātmānam, the very self you are being asked to recognize." }] },
    { id: "agd-01-p-2-6", type: "narrativeText", segments: [{ text: "There’s a small, useful psychological discovery available here even if you doubt the metaphysics. The sentence “I’ve ruined everything” can be heard as a sentence. Its certainty has a sound and a tempo. A moment ago it was the judge. Now it can give evidence alongside the other witnesses. The sage has a far bigger claim in mind, and we’ll need to keep the difference visible." }] },
    {
      "id": "agd-01-beat-3",
      "type": "chapterAnchor",
      "anchorLabel": "1.8–11",
      "title": "The snake with a first-person voice",
      "scrollTitle": "Who signed the bite?",
      "subtitle": "There are two snakes in this argument. Keep them separate."
    },
    {
      "id": "agd-01-verse-1-8",
      "type": "ashtavakraVerse",
      "ref": "1.8",
      "speaker": "Aṣṭāvakra",
      "line1": "अहं कर्तेत्यहंमानमहाकृष्णाहिदंशितः ।",
      "line2": "नाहं कर्तेति विश्वासामृतं पीत्वा सुखं चर ॥",
      "iast": "ahaṃ kartetyahaṃmānamahākṛṣṇāhidaṃśitaḥ | nāhaṃ karteti viśvāsāmṛtaṃ pītvā sukhaṃ cara ||",
      "translation": "Bitten by the great black snake of the conceit “I am the doer,” drink the nectar of trust in “I am not the doer” and go about happily.",
      "note": "Kartā is the doer. The antidote changes ahaṃ to nāhaṃ with a single negation. The imperative cara sends the listener back into motion."
    },
    { id: "agd-01-p-3-1", type: "narrativeText", segments: [{ text: "What an extraordinary choice of animal. An arrow comes from somewhere. A snake can be curled up beside your bare foot while you’re looking for the enemy on the horizon. Aṣṭāvakra locates the venom inside one of the handiest sentences ever invented. I did it." }] },
    { id: "agd-01-p-3-2", type: "narrativeText", segments: [{ text: "Consider a pianist coming offstage after a spectacular wrong note. She knows exactly which finger landed a key too far to the left. At midnight, however, the finger has disappeared from the story. So have the unfamiliar piano, the rehearsal lost to a delayed train and the other four thousand notes. What remains is an apparently complete account of a human being. I am a fraud." }] },
    { id: "agd-01-p-3-3", type: "narrativeText", segments: [{ text: "In the morning she can slow the passage down, change the fingering and apologize to the violinist whose entrance she disrupted. Each correction needs a good account of cause and effect. None requires the extra proposition that an isolated little author manufactured the entire concert out of herself." }] },
    {
      "id": "agd-01-aside",
      "type": "statFlash",
      "figure": "1.8",
      "label": "A question for the pianist",
      "context": "A wrong note needs a better fingering. What would you prescribe for a wrong self?"
    },
    { id: "agd-01-p-3-4", type: "narrativeText", segments: [{ text: "That’s the accessible edge of the argument. The verse goes further than distributing credit fairly. Its antidote is confidence in non-doership. Aṣṭāvakra denies agency to the witnessing Self altogether. If that sounds dangerous, keep an eye on who reaches for the antidote. A king announcing that nobody issued yesterday’s cruel order would have a very interested audience in the cells below." }] },
    {
      "id": "agd-01-plate",
      "type": "editorialArt",
      "imageUrl": "/images/art/agd-01.svg",
      "artStyle": "ink-sketch",
      "caption": "A rope, a bend, a little bad light. Where did the snake come from?",
      "bleed": true
    },
    { id: "agd-01-p-3-5", type: "narrativeText", segments: [{ text: "Two verses later another snake appears. This one is a rope seen in poor light. Suppose a friend brings a lamp. How long does it take the snake to get out of the rope? The question is funny because it smuggles in the very error the lamp corrected. There was never a tenant to evict." }] },
    { id: "agd-01-p-3-6", type: "narrativeText", segments: [{ text: "Your heart may still be pounding. This is how something can change in an instant and take an hour to subside. In 1.4 the little word eva presses on adhunā, now. The invitation is startlingly immediate. The rope image gives it a logic. Whether the whole of our predicament is really an error of this kind remains an open question for the reader." }] },
    {
      "id": "agd-01-beat-4",
      "type": "chapterAnchor",
      "anchorLabel": "1.12–20",
      "title": "The problem with a perfect meditation",
      "scrollTitle": "Suppose the bell rings",
      "subtitle": "Does the witness go away when concentration breaks?"
    },
    { id: "agd-01-p-4-1", type: "narrativeText", segments: [{ text: "By 1.12 the witness has acquired some formidable descriptions. It is whole, free, unattached and inactive. Then comes a particularly rude interruption for the serious student. In 1.15 the very undertaking of samādhi, meditative absorption, is called bondage. Imagine hearing that after arranging childcare and taking two buses to a meditation hall." }] },
    { id: "agd-01-p-4-2", type: "narrativeText", segments: [{ text: "Here’s the difficulty. You sit for forty minutes. For three of them the restless commentary falls quiet. Then a bus changes gear outside and the commentary comes roaring back to deliver its review. A terrible session, it says. You were there for the quiet. You’re here for the review. Which of those two conditions made knowing possible?" }] },
    { id: "agd-01-p-4-3", type: "narrativeText", segments: [{ text: "A disciplined Advaita teacher can defend the forty minutes. A restless listener may need considerable preparation to hear an unfamiliar argument without immediately converting it into a familiar one. A more radical reader can point out that the promise of a better session tomorrow is an excellent way to keep recognition permanently scheduled for tomorrow. Both readers owe the woman on the bus an explanation of what her practice is for." }] },
    { id: "agd-01-p-4-4", type: "narrativeText", segments: [{ text: "At the chapter’s close the teacher supplies two drawings. A face appears in a mirror. Can you cut out the face and leave the reflecting surface behind? Then a pot sits in open space. Its mouth lets you distinguish inside from outside. Where exactly does the space itself acquire a seam?" }] },
    { id: "agd-01-p-4-5", type: "narrativeText", segments: [{ text: "Keep the pot. The pupil is going to hand it back to the teacher several chapters from now, with a small but devastating amendment." }] },
    {
      "id": "agd-01-beat-5",
      "type": "chapterAnchor",
      "anchorLabel": "2.1–14",
      "title": "A word escapes the king",
      "scrollTitle": "Aho!",
      "subtitle": "Janaka’s first answer sounds like someone finding his glasses on his face."
    },
    {
      "id": "agd-01-verse-2-1",
      "type": "ashtavakraVerse",
      "ref": "2.1",
      "speaker": "Janaka",
      "line1": "अहो निरञ्जनः शान्तो बोधोऽहं प्रकृतेः परः ।",
      "line2": "एतावन्तमहं कालं मोहेनैव विडम्बितः ॥",
      "iast": "aho nirañjanaḥ śānto bodho’haṃ prakṛteḥ paraḥ | etāvantamahaṃ kālaṃ mohenaiva viḍambitaḥ ||",
      "translation": "Oh! I am stainless, quiet awareness, beyond nature. All this time I have been made a fool of by delusion alone.",
      "note": "Aho signals discovery. Viḍambitaḥ gives it a rueful edge. The king has been taken in."
    },
    { id: "agd-01-p-5-1", type: "narrativeText", segments: [{ text: "The first syllables of Janaka’s answer are the best clue to how to read the next twenty-five verses. Aho is an exclamation. Try saying it with the irritation of someone who has spent half an hour hunting for a pair of glasses through which he has been conducting the search. There’s delight in the discovery and a sting in the time lost." }] },
    { id: "agd-01-p-5-2", type: "narrativeText", segments: [{ text: "Then he appears to contradict himself. In 2.2 the whole world is his. Or else absolutely nothing is. The first possibility follows if the same awareness lights up his body and the world. For the second, try drawing the title deed. Who stands outside the whole to take possession of it?" }] },
    { id: "agd-01-p-5-3", type: "narrativeText", segments: [{ text: "Janaka tries water and foam, woven cloth and thread, sugar and cane juice. Each does a slightly different job. Foam makes a convincing crowd of separate little things. Pull a cloth apart and the search for a substance in addition to the threads comes up empty. In a crystal of sugar the original juice is almost unrecognizable. Difference in appearance can be spectacular." }] },
    { id: "agd-01-p-5-4", type: "narrativeText", segments: [{ text: "Try it on a family photograph. At normal distance you see your grandmother leaning sideways to stay in the frame. Under a magnifier the crease of her smile breaks into printer dots. The dots explain how the smile appears on paper. They cannot tell you why that particular smile makes you put the photograph down for a moment." }] },
    { id: "agd-01-p-5-5", type: "narrativeText", segments: [{ text: "That limit matters. The fact that everything you experience is known in awareness does not logically settle what exists independently of your experience. Janaka makes the stronger move. In 2.11–14 he repeatedly bows to himself. Imagine the scandal of those words spoken from a throne. Which self could possibly deserve the bow?" }] },
    {
      "id": "agd-01-beat-6",
      "type": "chapterAnchor",
      "anchorLabel": "2.15–25",
      "title": "A merchant loses his ship",
      "scrollTitle": "The wreck in the last paragraph",
      "subtitle": "The sea is at peace. The merchant has a very bad day."
    },
    { id: "agd-01-p-6-1", type: "narrativeText", segments: [{ text: "The neat little sketch of a witness facing an object has served us well. In 2.15 Janaka takes it apart. Knower, knowing and known have no ultimate standing as three separate realities. Imagine three job descriptions on a film set, actor, cameraman and audience, all appearing in the same dream. Count the jobs. Then count the dreams." }] },
    { id: "agd-01-p-6-2", type: "narrativeText", segments: [{ text: "It gets stranger. Even bondage and release lose their footing in 2.18. A crowd feels like a forest in 2.21. In 2.22 Janaka identifies a terribly intimate attachment, the thirst to go on living. Read that slowly. The text is questioning the ownership of a continuing identity. It gives nobody a reason to disregard a living body in danger." }] },
    { id: "agd-01-p-6-3", type: "narrativeText", segments: [{ text: "Now watch the closing scene. Wind rises on an immense ocean. Waves spring up. A merchant is out there with a ship and a cargo, and when the wind of mind falls quiet the world-ship comes to grief. For once the text lets us feel the cost of its magnificent serenity. The merchant had plans." }] },
    { id: "agd-01-p-6-4", type: "narrativeText", segments: [{ text: "Think of closing a business that had quietly become your surname. On Monday you’re relieved to sleep. On Tuesday somebody asks what you do and you reach for an answer that no longer works. The same ending feels like peace from one position and shipwreck from another. Janaka finally pictures living beings as waves rising, colliding, playing and returning of their own accord." }] },
    { id: "agd-01-p-6-5", type: "narrativeText", segments: [{ text: "The sage has listened through this entire astonishing speech. We might expect congratulations. Instead, the very next question concerns the king’s appetite for money." }] },
    { id: "agd-01-p-6-6", type: "narrativeText", segments: [{ text: "When a mistake comes back to you tonight, what still needs repairing after you separate the event from the verdict about its author?", emphasis: "italic" }] },
    {
      "id": "agd-01-sources",
      "type": "furtherReading",
      "items": [
        {
          "title": "Aṣṭāvakragītā · 1–2",
          "kind": "Archive",
          "authorOrOutlet": "Sanskrit Documents",
          "url": "https://sanskritdocuments.org/doc_giitaa/ashtgita.html",
          "note": "Sanskrit source. English verse translations by Atlas. Modern scenes are illustrative."
        },
        {
          "title": "Ashtavakra Gita",
          "kind": "Book",
          "authorOrOutlet": "Swami Chinmayananda",
          "note": "A sustained Advaita reading for experienced students."
        },
        {
          "title": "Maha Geeta · Talk 8",
          "kind": "Essay",
          "authorOrOutlet": "Osho",
          "url": "https://osholive.com/maha-geeta/discourse-8",
          "note": "On the difference between meditation and witnessing."
        }
      ]
    },
  ],
};

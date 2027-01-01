# The Ashtavakra Gita
*An Atlas Swarm-Ready Course Blueprint · Aṣṭāvakragītā · The complete twenty-chapter dialogue*

## 0. Course Metadata

| Field | Value |
|---|---|
| slug | `ashtavakra-gita-dialogue` |
| title | The Ashtavakra Gita |
| subtitle | A king asks how to get free. By the last page even the teacher has come into question. |
| artDirection | `sketchbook` |
| estimatedTotalReadTime | 42 minutes (6 + 7 + 7 + 7 + 8 + 7), allowing for slow verse reading and one interaction per lesson. This is a guided reading of all chapters, not a recitation of every verse. |
| contrarianPremise | The hardest possession for Janaka to surrender may be the conviction that he is the person who has finally surrendered everything. |
| constellationPlacement | Proposed independent course in the Philosophy cluster, at world coordinates x = −45, y = −252, above Indian Politics and left of Psychology. Use the compact island. Keep the course ID distinct from the existing book ID `ashtavakra-gita`. Check bounds at 390 and 1440 px before activation. Leave the Philosophy placeholder and the existing Books path intact. |

**Visual argument.** Draw a line around something. Spend six lessons finding out what that line did. The sketchbook’s cobalt (#2563EB on paper, #60A5FA on dark ink) traces the boundary the mind thinks it found. Yellow (#FEF08A or #FACC15) marks the one word that makes the boundary wobble. Keep highlights in the renderer with dark lettering. Leave broad areas of paper visible. A jar should be easy enough for the reader to redraw. In the last plate the pencil lifts.

**Learning goals.** A reader can distinguish an experience from the witness claimed in 1.3, trace how both acquisition and renunciation can sustain a claimant, and explain why 20.13 questions the authority that made the dialogue possible. Ask for textual evidence, never a profession of belief.

**Text and limits.** The speakers are King Janaka and the sage Aṣṭāvakra as presented in the dialogue. Treat their exchange as literature and philosophy. The modern scenes and imagined council case are editorial constructions. No court transcript, reliable date for the encounter or claim about the author’s biography is assumed. The italic lines are Atlas originals. The book and the course offer different readings and must keep separate progress IDs.

**Reading key and evidence.** All numbered references below point to the [Sanskrit Documents text of the Aṣṭāvakragītā](https://sanskritdocuments.org/doc_giitaa/ashtgita.html), also available in [Roman script](https://sanskritdocuments.org/doc_giitaa/ashtgita.html?lang=iast). Each anchor supplies an original English translation for Atlas. IAST retains joined sounds, with spacing normalized for reading. Numbering sits outside the verse. A second text is linked at selected difficult readings. In Sanskrit, *ātman* here means Self, *cit* consciousness, and *mokṣa* liberation. Capitalization distinguishes a philosophical claim from a personality description.

**How to read the debates.** The disciplined Advaita lens takes its cue from [Chinmaya Publications’ account of Swami Chinmayananda’s commentary](https://www.chinmayapublications.com/ashtavakra-gita), addressed to experienced meditators. The radical lens draws on Osho’s *Maha Geeta* discourses [8 on meditation](https://osholive.com/maha-geeta/discourse-8), [19 on the test](https://osholive.com/maha-geeta/discourse-19) and [21 on renunciation](https://osholive.com/maha-geeta/discourse-21). Those numbers identify talks. The paired readings are editorial applications, not verbatim claims about what either teacher said on each verse. Psychology provides comparisons of experience. It cannot decide whether consciousness is the ultimate reality.

## 1. Narrative Arc & Swarm Split

Janaka begins with three questions. The sage hands him a distinction between the seer and the seen. Janaka promptly uses it to challenge the sage. By the end he has turned the questioning instrument on itself. Each pair below stands alone. Its closing problem supplies the next pair’s opening pressure.

| Worker | Lesson / order in module | Chapters | What changes | Exclusive file and export |
|---|---|---|---|---|
| A | 1 / 1 · The Lightning Strike | 1–2 | The seeker becomes the witness. | `01.ts` · `ag01` |
| A | 2 / 2 · The Ego’s Counterattack | 3–7 | The witness claims a promotion. | `02.ts` · `ag02` |
| B | 3 / 1 · Anatomy of Bondage | 8–11 | A possession becomes a sequence of verbs. | `03.ts` · `ag03` |
| B | 4 / 2 · The Paradox of Trying | 12–16 | The cure joins the list of possessions. | `04.ts` · `ag04` |
| C | 5 / 1 · Portrait of the Unbound Mind | 17–19 | The king still has a decision to make. | `05.ts` · `ag05` |
| C | 6 / 2 · The Final Dissolution | 20 | The distinction that started the course dissolves. | `06.ts` · `ag06` |

| Worker / module order | Module ID · title · shortLabel | era · hexCoord (q,r) | hookLine | Papercraft emblem subject |
|---|---|---|---|---|
| A / 1 | `agd-a` · The King and the Witness · Witness | Ch. 1–7 · (−1,0) | Can a king own the sky inside a jar? | An indigo paper jar with a gold crown balanced on its rim |
| B / 2 | `agd-b` · The Work of Wanting · Wanting | Ch. 8–16 · (0,0) | What happens when the hand starts collecting acts of letting go? | Nested folded hands with a single loose thread |
| C / 3 | `agd-c` · The Last Question · Where? | Ch. 17–20 · (1,0) | Who gets to keep the answer? | Silver paper forceps releasing a blue sliver |

**Ownership.** Under `src/data/lessons/ashtavakra-gita-dialogue/` each worker writes only its two numbered files, each a named `Lesson` export with a type-only import from `@/types/curriculum`. No sibling imports. Each also owns only its matching future artwork under `public/images/art/`. Emblem filename is module ID plus `-emblem.png` (1:1, isolated on clean dark ground). Each numbered lesson NN gets `agd-NN-plate.png` (16:9, one plate per lesson, two per module). No words, letters, numbers or typography inside any artwork. All diagrams with labels use live UI text. These are briefs, not shipped assets.

**Integration owner only.** Assemble the modules and register in `src/data/courses.ts` after all three batches arrive. Use course slug as id and courseId, shortTitle “Ashtavakra Gita”, subtitle as tagline, premise as description, goals above, estimatedHours 0.7, and the existing Philosophy accent values with a unique accent ID `agd-indigo`. Use each hookLine as module description and the table’s order, era and hexCoord. Strip `public` from image URLs. Set status active only after assets, registration and both reader modes pass. No changes to `src/data/books/ashtavakra-gita.ts`, shared types, reading-position logic or snap physics.

**Conversion contract.** Follow [curriculum.ts](../../src/types/curriculum.ts) and [scrollChunker.ts](../../src/utils/scrollChunker.ts). In each record set id = slug, moduleId and order from the tables, era = yearOrMarker, estimatedMinutes = readTime, formats = `["Reading","Interactive Lab"]`. Set artDirection explicitly on every lesson. Use block IDs `agd-NN-<suffix>`. Emit the following in order.

1. `open` → narrativeText with dropCap and openingHook. `question` → narrativeText with coreTension in bold. Each prose paragraph maps to a segments array with a text entry. Remove Markdown delimiters.
2. For each anchor K, `verse-K` → bookQuoteCard with English as quote, speaker as author, “Aṣṭāvakragītā” as bookTitle and verse number as accentNote. `source-K` → collapsibleTangent with pillLabel “Read the Sanskrit”, title = locator and paragraphs = [Devanagari, IAST]. `gloss` → narrativeText for the shared word note.
3. For beats K = 1…5, `bK` → chapterAnchor with anchorLabel = cited range, title = heading, subtitle = matching hook punchline. `bK-text` and `bK-now` → separate narrativeText blocks for explanation and parallel. `bK-line` → narrativeText with emphasis “italic”. After beat 2 insert `plate` → editorialArt using the specified style, caption, URL and bleed true. After beat 3 insert the JSON widget unchanged.
4. `lens-1` and `lens-2` → narrativeText, lens name bold and argument plain. End with `reflect` → narrativeText, prompt bold. For Scroll mode the integrator must substitute each hook headline for its matching chapterAnchor title in a course-local slide projection using a read-only map keyed by block ID in `src/data/lessons/ashtavakra-gita-dialogue/hooks.ts` (integrator only), retaining IDs and punchlines. Keep the original heading for Article. Hooks are five signposts among the automatically chunked slides. Never append a second deck.
5. Preserve Unicode and speaker changes. No assessment of the reader’s spiritual status. Check every asset, keyboard access, reading order, dark ink, phone wrapping and slide restoration. Run `npm run lint`, `npm run typecheck` and `npm run build` after implementing. This document alone does not register a course.

## 2. Detailed Lesson Specs (Lessons 1–6)

### Lesson 1 — The Lightning Strike

| Field | Value |
|---|---|
| slug | `agd-lightning-strike` |
| title | The Lightning Strike |
| subtitle | Three requests from a king and one unsettling change of subject. |
| yearOrMarker | Ch. 1–2 |
| readTime | 6 |
| coreTension | If freedom can be recognized immediately, why does the teacher begin by asking the king to change how he lives? |
| artDirection | `sketchbook` |
| editorialArt | `ink-sketch` · A small crown, an open palm and a tightening thread cast a single shadow across blank paper · Caption “The crown is one more thing Janaka can see.” |

#### openingHook

You can point to the crown. You can even point to the dent it leaves in your forehead. Now point to the one who knows it hurts.

#### primaryAnchor

**Aṣṭāvakragītā 1.1 · Janaka**

> कथं ज्ञानमवाप्नोति कथं मुक्तिर्भविष्यति ।\
> वैराग्यं च कथं प्राप्तमेतद् ब्रूहि मम प्रभो ॥

kathaṃ jñānamavāpnoti kathaṃ muktirbhaviṣyati |\
vairāgyaṃ ca kathaṃ prāptametad brūhi mama prabho ||

**Atlas translation** · How does one attain knowledge? How will liberation come about? And how is dispassion gained? Tell me this, my lord.

**Aṣṭāvakragītā 1.3 · Aṣṭāvakra**

> न पृथ्वी न जलं नाग्निर्न वायुर्द्यौर्न वा भवान् ।\
> एषां साक्षिणमात्मानं चिद्रूपं विद्धि मुक्तये ॥

na pṛthvī na jalaṃ nāgnirna vāyurdyaurna vā bhavān |\
eṣāṃ sākṣiṇamātmānaṃ cidrūpaṃ viddhi muktaye ||

**Atlas translation** · You are neither earth nor water nor fire nor air nor sky. For liberation, know yourself as the witness of these, whose nature is consciousness.

**Word note** · The noun sākṣin appears here as sākṣiṇam. The familiar form sākṣī means “witness.” In a courtroom a witness is another person in the room. Here the word points to what makes the entire room, including one’s own thoughts, evident.

#### storyBeats

##### 1. Three empty boxes · 1.1

Janaka asks for knowledge, release and dispassion. Take the three requests seriously. You can know exactly why you keep a grudge, wish to be rid of it and still enjoy rehearsing the speech that will flatten your opponent. Each request names something the other two might leave undone.

**Parallel** · An architect knows a staircase is unsafe, has permission to change it and still loves the award-winning design. Information, latitude and willingness come apart.

*A king can command almost anything except the end of wanting.*

##### 2. The inconvenient first answer · 1.2

Before the metaphysics, the sage compares sense objects to poison. He commends forgiveness, straightforwardness, compassion, contentment and truth. The severity matters. The king would prefer a new way to understand himself. His first assignment implicates the people who have to live with him.

**Parallel** · A manager asks for better focus. An employee asks whether it is safe to give her bad news. The second question tests the first in a room full of other people.

*The witness gets an ethics lesson before he gets a theory.*

##### 3. Put the observer on the page · 1.3–5

Draw a circle around a sound. Add the sensation in your throat, then the thought that you are doing this exercise badly. The sage counts bodily elements and social identities among what can be known. If you picture a miniature observer behind your eyes, that picture too has appeared.

**Parallel** · A video call shows your face in a corner. Hiding self-view removes an image while the meeting remains visible. The analogy stops there. No little camera inside your skull has been discovered.

*Every portrait of the observer joins the observed.*

##### 4. How long does a correction take? · 1.4, 1.10–12

The startling word in 1.4 is adhunā, now, reinforced by eva. A coil looks like a snake. When light reveals rope, no snake has to crawl away. The heart may keep racing. The distinction between correcting an error and settling its aftereffects gives instant recognition a precise meaning.

**Parallel** · You reread a terrifying invoice and notice the decimal point. The balance changes in a glance. Your pulse takes longer. That lag cannot tell you whether the arithmetic was right.

*The rope arrives without travelling an inch.*

##### 5. Janaka gives the world back · 2.1–5, 2.7

Janaka’s first reply is an exclamation. He shifts from distinguishing consciousness from its objects to asking what anything could be apart from it. Pull a cloth apart and you find threads. Where is the second substance called cloth? The king has moved from witnessing a world to claiming its non-separation from Self. That second claim requires an argument of its own.

**Parallel** · Zoom into a digital portrait until you see pixels. A face can be real as a pattern without being an extra layer of material. This explains dependence. It cannot establish that the universe is made of consciousness.

*The first surprise is that he can see the crown. The second is that he cannot find it outside awareness.*

#### perspectivesOrDebate

**Disciplined Advaita · Chinmayananda lens.** Read 1.2 and 1.4 together. A trained listener can grasp an identity statement at once because the work of listening has already begun. The risk in this reading is an indefinitely receding admission requirement. How pure would the listener have to become before “now” applies?

**Radical inquiry · Osho lens.** Begin with the live fact that even the thought “I’m unprepared” is witnessed. Waiting to deserve awareness gives that thought veto power. But a person who says this fluently can still punish a subordinate. The opening ethical demand remains an excellent objection to cheap immediacy.

#### interactiveBlockSpec

After beat 3, show the summary with the answer folded. Activate “Try it” to reveal all three paragraphs in order. Activate again to close. Keep the question readable without a picture. No scoring.

```json
{
  "id": "agd-01-widget",
  "type": "collapsibleTangent",
  "pillLabel": "Try it",
  "title": "Can you draw the witness?",
  "summary": "Picture the last face you saw in a mirror. Where would you put a dot for the one who saw it?",
  "paragraphs": [
    "Put the dot between the eyes. Now notice that the dot, too, is something you can picture.",
    "Try moving it behind the head. The imagined head, space and dot arrive together.",
    "The exercise exposes a problem with locating the witness in a picture. It leaves open what consciousness ultimately is."
  ]
}
```

#### scrollModeHooks

| Beat | Headline | Punchline |
|---|---|---|
| 1 | A king asks how | Knowing, getting free and losing interest are three different requests. |
| 2 | Poison before philosophy | The first reply concerns what Janaka does tomorrow morning. |
| 3 | Move the dot | Whatever you point to has become visible. |
| 4 | The snake has no exit | Recognition and relief can run on different clocks. |
| 5 | Unweave the world | Janaka asks what cloth adds to thread. |

#### takeawayPrompt

Which description of yourself feels most like the one who is looking, and what happens when you treat it as one more thing you can notice?

### Lesson 2 — The Ego’s Counterattack

| Field | Value |
|---|---|
| slug | `agd-egos-counterattack` |
| title | The Ego’s Counterattack |
| subtitle | A fortune, a frightened body and a jar with an impossible inside. |
| yearOrMarker | Ch. 3–7 |
| readTime | 7 |
| coreTension | How would you tell a free king from a king who has acquired a brilliant excuse for keeping everything? |
| artDirection | `sketchbook` |
| editorialArt | `woodcut` · A clay jar splits against a continuous night sky, the same stars visible through the mouth and outside · Caption “The pot breaks. How much sky escapes?” |

#### openingHook

Imagine losing the palace on Monday and being praised for your detachment on Tuesday. Which would you miss more on Wednesday, the palace or the praise?

#### primaryAnchor

**Aṣṭāvakragītā 6.1 · Janaka**

> आकाशवदनन्तोऽहं घटवत् प्राकृतं जगत् ।\
> इति ज्ञानं तथैतस्य न त्यागो न ग्रहो लयः ॥

ākāśavadananto’haṃ ghaṭavat prākṛtaṃ jagat |\
iti jñānaṃ tathaitasya na tyāgo na graho layaḥ ||

**Atlas translation** · I am boundless like space. The natural world is like a jar. Knowing this, there is for it no relinquishing, no grasping, no dissolution.

**Word note** · In [6.1](https://www.wisdomlib.org/hinduism/book/ashtavakra-gita-sanskrit/d/doc345870.html), ākāśa is space. The universe is the jar in this comparison. Laya, dissolution, picks up the sage’s repeated instruction in chapter 5. Listen for the student declining the very task he has just been given.

#### storyBeats

##### 1. A surprisingly personal examination · 3.1–7

The sage takes the king’s claims at face value and asks why earning wealth still attracts him. Then he presses sexual desire and the stubborn word “mine.” If the king sees himself in every being, what gives one appetite the right to organize the rest of the world? These are challenges, not a report of misconduct.

**Parallel** · A founder announces that everyone owns the company’s success. Then the acquisition offer arrives and suddenly only the founders belong in the room. Follow the change in pronouns.

*An expensive belief is easiest to hold before the bill arrives.*

##### 2. The last thing to lose · 3.8–11

Verse 3.8 wonders whether the seeker actually fears liberation. Verse 3.11 brings death close. A person can want relief from being a frightened little self and still insist on being present as that very self to receive applause for the escape. Fear of losing the identity is a useful reading of the juxtaposition.

**Parallel** · A retiring surgeon dreads the first morning when nobody will call her Doctor. A body’s ordinary fear of danger is a different matter. Neither response gives a stranger grounds to grade her insight.

*Who exactly was planning to attend the celebration of his own disappearance?*

##### 3. The alibi problem · 4.1–2

Janaka insists that the wise person at play can look deceptively ordinary. That reply has teeth. Making austerity the public badge of freedom would create a market for performance. Yet the reply can also shield a powerful person from criticism. “I am enlightened” becomes an especially convenient credential when nobody can inspect it.

**Parallel** · Two people accept the same large speaking fee. One discloses the sponsor, the other hides it. Inner freedom is difficult to audit. Conflicts of interest are easier.

*A claim nobody can inspect should never sign its own expense report.*

##### 4. The student refuses the assignment · 5.1–4, 6.1–4

Aṣṭāvakra asks for dissolution. Janaka sets a jar in space. Its rim makes “inside” a useful word, but the potter never manufactured a parcel of sky. If the division was a convention, why smash a perfectly serviceable pot? Refusing dissolution may be how the pupil shows he has understood it.

**Parallel** · A mapmaker erases a municipal boundary. The ground stays put. The line still mattered for taxes and schools, just as a jar still holds water.

*The potter shaped clay. Who shaped the inside space?*

##### 5. Weather without a balance sheet · 7.1–5

The universe becomes a boat driven across an ocean by the wind of mind. The next verse lets a wave rise or subside without increasing or injuring the ocean. The images change the scale of the pronoun “I.” A storm can wreck a boat. The sailor still needs help.

**Parallel** · A vicious review can wreck a launch without defining the whole life of the person who made it. That modest shift of scale is psychologically intelligible even to someone who rejects Janaka’s infinity.

*A wave can have a birthday. The ocean need not gain a drop.*

#### perspectivesOrDebate

**Disciplined Advaita · Chinmayananda lens.** The scrutiny of chapter 3 protects the teaching from a clever student. Discrimination must endure the arrival of money, flattery and danger. Yet Janaka’s chapter 4 answer rules out a simple behavioral test. An empty purse can conceal fierce possessiveness.

**Radical inquiry · Osho lens.** Osho’s discourse 21 puts pressure on the pride of renunciation. Announcing “I gave up the palace” gives the palace a permanent place in one’s autobiography. The jar offers a sharper experiment. Can the king drop his cosmic ownership claim while remaining legally answerable for the treasury?

#### interactiveBlockSpec

After beat 3, show both columns in row order. Use the existing Play control to reveal one contrast and note at a time. Reset clears the highlights. For reduced motion or screen readers, expose the same rows and notes in static reading order. Neither side receives a score.

```json
{
  "id": "agd-02-widget",
  "type": "forensicDiff",
  "title": "What did the potter make?",
  "subtitle": "Trace one piece of clay through three operations.",
  "leftLabel": "Clay vessel",
  "rightLabel": "Space",
  "rows": [
    {
      "key": "Form the walls",
      "leftValue": "A hollow takes shape.",
      "rightValue": "No space is minted.",
      "note": "Inside now has a use.",
      "diverges": true
    },
    {
      "key": "Seal the mouth",
      "leftValue": "Air can be trapped.",
      "rightValue": "Space has no new owner.",
      "note": "Trapped air and space are different parts of the analogy.",
      "diverges": true
    },
    {
      "key": "Break the jar",
      "leftValue": "A container is gone.",
      "rightValue": "No extra space is released.",
      "note": "A boundary can cease to function without liberating a substance.",
      "diverges": true
    }
  ]
}
```

#### scrollModeHooks

| Beat | Headline | Punchline |
|---|---|---|
| 1 | Follow the money | What does “mine” mean after everything is Self? |
| 2 | Afraid of freedom | The seeker wants a seat at his own farewell. |
| 3 | A perfect alibi | Public simplicity can be staged. |
| 4 | Break the pot | The rim divided the view. Did it divide space? |
| 5 | Count the waves | A storm changes the voyage without enlarging the sea. |

#### takeawayPrompt

If nobody could ever hear about something you gave up, which part of the satisfaction would disappear?

### Lesson 3 — Anatomy of Bondage

| Field | Value |
|---|---|
| slug | `agd-anatomy-of-bondage` |
| title | Anatomy of Bondage |
| subtitle | Watch a harmless notification acquire the power to run an afternoon. |
| yearOrMarker | Ch. 8–11 |
| readTime | 7 |
| coreTension | How can the same attachment make you grab for a thing one minute and want to destroy it the next? |
| artDirection | `sketchbook` |
| editorialArt | `risograph` · Two translucent hands pull opposite ends of one blue thread tied to a pocket-sized bell · Caption “The hands disagree. The thread stays taut.” |

#### openingHook

At 9:02 you send the proposal. At 9:03 you want a reply. At 9:04 you turn the phone face down with the precision of someone handling a live insect.

#### primaryAnchor

**Aṣṭāvakragītā 8.1 · Aṣṭāvakra**

> तदा बन्धो यदा चित्तं किञ्चिद् वाञ्छति शोचति ।\
> किञ्चिन् मुञ्चति गृह्णाति किञ्चिद्धृष्यति कुप्यति ॥

tadā bandho yadā cittaṃ kiñcid vāñchati śocati |\
kiñcin muñcati gṛhṇāti kiñciddhṛṣyati kupyati ||

**Atlas translation** · There is bondage when the mind longs for something, grieves, lets something go, takes hold, exults over something or grows angry.

**Word note** · In [8.1](https://www.wisdomlib.org/hinduism/book/ashtavakra-gita-sanskrit/d/doc345881.html), muñcati can mean releases or lets go. Even a deliberate rejection belongs to the list. The six verbs form a catalogue. The notification sequence below is one way to animate it, not a fixed causal order asserted by the verse.

#### storyBeats

##### 1. Six verbs, one phone · 8.1–2

Want a reply. Mourn the silence. Dismiss the conversation. Reopen it. Rejoice at the typing dots. Get angry when they vanish. No reply has arrived. The verse pairs this catalogue with its complete negation, a demanding account of freedom that goes much further than efficient inbox management.

**Parallel** · A designer keeps refreshing an empty comments panel after publishing a draft. The panel contains no feedback, yet it has already changed how she spends her morning.

*Nothing arrived, and six things happened.*

##### 2. The seventh move · 8.3–4

Attachment can settle on a view. Here is a view with impressive staying power. A prompt reply would prove that I matter. Now the silence appears to say something about who I am. In 8.4 even the project of giving things up comes under suspicion when the “I” claims it as an achievement.

**Parallel** · Deleting the app may be an excellent boundary. Counting the days until somebody notices your absence keeps the original audience in charge.

*The phone is face down. The audience is still in the room.*

##### 3. Find a decade without opposites · 9.1–5, 9.8

When did everyone finally agree about what had to be done? The sage asks for an age free of paired opposites and points out that even respected teachers disagree. The discussion ends with vāsanās, the inclinations that keep furnishing a new object for the familiar search.

**Parallel** · One mentor advises shipping sooner. Another demands more testing. You can investigate the failure cost, or spend the afternoon searching for a mentor who will remove the risk of choosing.

*A third opinion may be a request for a world without risk.*

##### 4. When a raise becomes the floor · 10.1–4, 10.7

The text names tṛṣṇā, thirst, and calls for mature vairāgya, dispassion. Watch how an imagined finish line moves. A gain becomes the amount one is now afraid to lose. Even meritorious work comes under scrutiny when it is asked to buy permanent rest.

**Parallel** · A pay rise can make rent affordable. That material gain matters. Once secure, someone may start measuring success against the next salary band. The hedonic treadmill describes that second possibility, with no guarantee that everyone adapts alike.

*Yesterday’s finish line appears on today’s list of minimum requirements.*

##### 5. The follow-up that still gets sent · 11.1–5

Chapter 11 moves from change as the nature of things to divine agency, fortune and the trouble born of worry. The theological claims are real parts of the argument. A narrower experiment survives disagreement with them. Can a response to uncertainty have an endpoint even when uncertainty itself does not?

**Parallel** · At noon the proposal still needs an answer. Send a deadline and arrange an alternative supplier. The fiftieth rehearsal of the rejection changes neither plan. Calling all suffering self-created would erase the supplier’s actual power.

*A plan can be finished before the future has agreed to it.*

#### perspectivesOrDebate

**Disciplined Advaita · Chinmayananda lens.** Track the difference between preference and dependence. A disciplined reading uses repeated observation to weaken the tendency to treat a result as indispensable. Chapter 8’s severe language resists dilution into a productivity tip. It leaves the reader with a genuine question about the place of ordinary delight.

**Radical inquiry · Osho lens.** Look for the owner of the problem in 8.4. A heroic campaign against craving can produce a second craving to be the person least affected. Immediate inquiry interrupts that competition. It cannot replace a contract, a fair wage or a response to someone else’s grief.

#### interactiveBlockSpec

After beat 3, start with no option selected. A choice reveals the explanation and identifies the supported inference. Use the native quiz controls and visible text, without a timer or a score for detachment.

```json
{
  "id": "agd-03-widget",
  "type": "checkpointQuiz",
  "title": "The proposal is still unanswered",
  "questions": [
    {
      "question": "Which detail most clearly shows that rejection has kept the same attachment alive?",
      "options": [
        "I silenced alerts while driving.",
        "I deleted the thread and kept checking whether they noticed.",
        "I asked for an answer by noon."
      ],
      "correctIndex": 1,
      "explanation": "The thread is gone, but the other person’s reaction still decides whether the gesture succeeded. The other two actions can serve a practical end."
    }
  ]
}
```

#### scrollModeHooks

| Beat | Headline | Punchline |
|---|---|---|
| 1 | Six verbs before breakfast | An empty inbox can keep a mind very busy. |
| 2 | Put it face down | Who is supposed to notice your indifference? |
| 3 | One more expert | Advice can clarify a choice without removing its risk. |
| 4 | The moving floor | A gain becomes the thing you must defend. |
| 5 | Send one follow-up | Act on a deadline without asking it to settle your worth. |

#### takeawayPrompt

Think of something you recently rejected. What power, if any, does it still have over the way you arrange your day?

### Lesson 4 — The Paradox of Trying

| Field | Value |
|---|---|
| slug | `agd-paradox-of-trying` |
| title | The Paradox of Trying |
| subtitle | The productivity system that followed you onto the meditation cushion. |
| yearOrMarker | Ch. 12–16 |
| readTime | 7 |
| coreTension | If a discipline can expose a false identification, when does the discipline start feeding it? |
| artDirection | `sketchbook` |
| editorialArt | `papercraft` · A figure builds a staircase from folded paper while standing on the same uncut sheet as its summit · Caption “Every step is made of the ground already underfoot.” |

#### openingHook

Your meditation app says you have been free of striving for 183 consecutive days. It is 11:58 p.m. You have two minutes to save the streak.

#### primaryAnchor

**Aṣṭāvakragītā 12.6 · Janaka**

> कर्मानुष्ठानमज्ञानाद् यथैवोपरमस्तथा ।\
> बुध्वा सम्यगिदं तत्त्वमेवमेवाहमास्थितः ॥

karmānuṣṭhānamajñānād yathaivoparamastathā |\
budhvā samyagidaṃ tattvamevamevāhamāsthitaḥ ||

**Atlas translation** · Just as undertaking action comes from ignorance, so does abstaining from it. Having rightly understood this truth, I abide just as I am.

**Word note** · Uparama is cessation or desisting. Keep the disturbing symmetry. A program of inactivity can rest on exactly the premise that drove the program of activity. Janaka speaks in the first person here. Aṣṭāvakra resumes instruction in chapter 15.

#### storyBeats

##### 1. The supervisor stays late · 12.1, 12.5–7

Janaka moves from weariness with bodily activity to weariness with talk and then thought. Trying to think the unthinkable turns it into another thought. His most unsettling discovery is that the order to stop can come from the same supervisor who kept assigning work.

**Parallel** · You set aside an evening to recover from burnout, then spend it checking whether the recovery is working. Workload and staffing may still need to change. The internal inspection is an additional job.

*The boss went home. The performance review came with you.*

##### 2. A loincloth is still an outfit · 13.1–4

A person can possess almost nothing and still feel called to defend the achievement. Janaka finds ease elusive even in a loincloth. By 13.3 he describes doing what comes to be done, a very different rhythm from checking every act against an ideal of inactivity.

**Parallel** · A minimalist spends Saturday photographing his empty desk. His neighbor borrows a screwdriver, repairs a hinge and puts the tool away. Neither the photograph nor the repair reveals anyone’s inner state.

*There is room in an empty house for a very large reputation.*

##### 3. Retiring the liberation department · 14.2–4

Janaka asks where wealth, friends and scriptures stand once longing has melted. Having recognized the witness, he says he has no anxiety about release. He even admits that another person might misread the resulting conduct. From the outside a day without visible striving is radically ambiguous.

**Parallel** · A researcher closes her laptop at six. She may have solved the problem, given up or learned to let an unfinished argument sit overnight. A time sheet cannot discriminate among those events.

*An empty calendar is poor evidence about a mind.*

##### 4. A bracelet asks to become gold · 15.5, 15.14–15, 15.20

Aṣṭāvakra asks what, apart from gold, appears as bracelet, armlet and anklet. Hammering can change a shape. No hammering makes a gold bracelet more gold. If the Self is already free, making freedom the product of meditation confuses the two kinds of change. The chapter really does end by telling the listener to relinquish meditation.

**Parallel** · A pianist practises scales to play more evenly. If she also needs each scale to establish her right to exist, no tempo will settle the second demand. Keep the distinction between trainable skill and the much larger claim about being.

*What tool would make gold more golden?*

##### 5. The streak expires · 16.1–6, 16.10–11

Study, activity, enjoyment and absorption all appear here. The sage even caricatures someone exhausted by opening and closing the eyes. The joke attacks the proud manager of every mental event. Verse 16.10 makes the danger explicit by targeting conceit about liberation itself.

**Parallel** · At midnight the counter resets. Tomorrow the sitter may sit again. Losing a record changes a fact about the record. It cannot decide what the previous 183 mornings meant.

*The timer can end a session. It cannot certify the sitter.*

#### perspectivesOrDebate

**Disciplined Advaita · Chinmayananda lens.** Preparation and recognition answer different questions. Practice can steady attention sufficiently to hear a difficult teaching. An already present Self cannot be manufactured by that steadiness. The danger is quietly turning preparation into a career whose graduation date is always next year.

**Radical inquiry · Osho lens.** Give 15.20 its full shock. The meditator who keeps looking over a shoulder to check for freedom is busy dividing experience in two. Yet Osho’s discourse 8 explicitly entertains the need for meditation when the alternative is habitual thought. Abandoning a method can be another performance.

#### interactiveBlockSpec

After beat 3, show both columns in row order. Use the existing Play control to reveal one contrast and note at a time. Reset clears the highlights. For reduced motion or screen readers, expose the same rows and notes in static reading order. Neither side receives a score.

```json
{
  "id": "agd-04-widget",
  "type": "forensicDiff",
  "title": "One timer, two jobs",
  "subtitle": "Read the same morning twice. Which demand can the clock actually meet?",
  "leftLabel": "A bounded practice",
  "rightLabel": "An identity test",
  "rows": [
    {
      "key": "Start",
      "leftValue": "Sit for ten minutes.",
      "rightValue": "Become a serious person.",
      "note": "Only one target has a duration.",
      "diverges": true
    },
    {
      "key": "Interruption",
      "leftValue": "Notice the kettle and return.",
      "rightValue": "A real meditator would never drift.",
      "note": "An event has turned into a verdict.",
      "diverges": true
    },
    {
      "key": "Bell",
      "leftValue": "Stand up and make tea.",
      "rightValue": "Check whether peace is permanent.",
      "note": "The second job has no stopping rule.",
      "diverges": true
    }
  ]
}
```

#### scrollModeHooks

| Beat | Headline | Punchline |
|---|---|---|
| 1 | The boss comes home | Rest becomes another shift when it needs a report. |
| 2 | Count the possessions | Can I own the distinction of owning nothing? |
| 3 | An unscheduled evening | Identical behavior can conceal different demands. |
| 4 | Hammer the bracelet | A change of shape cannot confer goldness. |
| 5 | Midnight | The app knows exactly how long the timer ran. |

#### takeawayPrompt

Choose one practice you value. If its record disappeared permanently, which part would you still want to do tomorrow?

### Lesson 5 — Portrait of the Unbound Mind

| Field | Value |
|---|---|
| slug | `agd-unbound-mind` |
| title | Portrait of the Unbound Mind |
| subtitle | A king, a bridge and the splinter left by a good decision. |
| yearOrMarker | Ch. 17–19 |
| readTime | 8 |
| coreTension | Can someone give up authorship of action and still put a name on an order that harms people? |
| artDirection | `sketchbook` |
| editorialArt | `cinematic` · At dawn a broken river bridge fills the foreground, a waiting ferry and a small figure holding a seal on the far bank · Caption “A seal can close a bridge. It cannot settle who bears the cost.” |

#### openingHook

Imagine a bridge with a cracked pier. Close it and a village loses its route to market. Leave it open and the river may make the decision for you.

#### primaryAnchor

**Aṣṭāvakragītā 19.1 · Janaka**

> तत्त्वविज्ञानसन्दंशमादाय हृदयोदरात् ।\
> नानाविधपरामर्शशल्योद्धारः कृतो मया ॥

tattvavijñānasandaṃśamādāya hṛdayodarāt |\
nānāvidhaparāmarśaśalyoddhāraḥ kṛto mayā ||

**Atlas translation** · Taking the forceps of insight into reality, I have drawn from deep within my heart the thorn of many kinds of deliberation.

**Word note** · In [19.1](https://www.wisdomlib.org/hinduism/book/ashtavakra-gita-sanskrit/d/doc346090.html), sandaṃśa is a pair of pincers and śalya a lodged point or splinter. Parāmarśa can suggest consideration or reflection. “Deliberation” keeps the discomfort of a faculty that is useful until it sticks. The bridge is our invented test case. The text supplies a king, no bridge policy.

#### storyBeats

##### 1. What can the villagers see? · 17.12–15, 17.19

Aṣṭāvakra lists ordinary acts of seeing, hearing, eating, speaking and walking. Then he describes someone who does nothing even while acting. Set Janaka among the villagers. From across the river you can see his hand stamp a seal. You cannot see whether his worth depends on being hailed as their savior.

**Parallel** · A hospital director signs a revised rota. Staff can check who works the weekend. They cannot read the director’s motives off the signature. A public account needs more than an account of intention.

*The hand holding the seal is visible from both banks.*

##### 2. A verse that should bother you · 17.16–17

One line pairs the absence of violence with the absence of compassion. It is tempting to quietly remove the second half. Keep it in view alongside 1.2. Perhaps the sage describes a state beyond opposed self-images. A villager has every right to ask whether that interpretation will get a ferry on the water.

**Parallel** · A relief organization stops using photographs of grateful recipients. That could express respect or conceal indifference. Inspect what happened to the deliveries.

*People on the far bank cannot cross a state of mind.*

##### 3. Exchange the crown and the bowl · 18.7–13, 18.64–66, 18.91

Chapter 18 spends a hundred verses worrying at the portrait. At 18.11 sovereignty and begging are paired, and at 18.91 the beggar and ruler appear again. Freedom travels with neither costume. Our king still controls public money. The beggar still has to ask for a crossing. Equality of Self gives us no warrant to pretend that their options are equal.

**Parallel** · A board chair and a cleaner can both be indifferent to prestige. Only one of them can authorize paid leave. The useful question is who can act on what they know.

*The crown adds no consciousness. It adds considerable purchasing power.*

##### 4. After the hearing · 18.97–100

The portrait finally refuses to locate peace in scholarship, praise, long life, a crowd or a forest. Imagine that Janaka closes the bridge and funds a ferry. The next day a farmer reports that it cannot carry livestock. A correction is new information. The need to preserve a spotless image would turn it into a personal attack.

**Parallel** · A software lead rolls back a faulty release. One review finds a missing test. Another meeting repeats who sounded smartest during the outage. Only one changes the next release.

*A decision can be revisable without making the decision-maker a fraud.*

##### 5. Do not leave the forceps inside · 19.1–3, 19.7–8

Janaka now speaks. Notice the grammatical irony. He says “by me” while describing the removal of conceptual splinters. Almost immediately he questions duality and non-duality together. Even the successful operation can become a new object of rumination. The instrument has done its work when it too can be set down.

**Parallel** · The ferry needs a revised schedule. The king’s private replay of every insult at the hearing adds no crossings. Keep the repair log. Ask what the midnight courtroom in his head is still trying to decide.

*A useful instrument becomes a second splinter if you leave it in the wound.*

#### perspectivesOrDebate

**Disciplined Advaita · Chinmayananda lens.** Distinguish the standpoint of the actionless Self from the public role that bears consequences. On this reading 1.2 has continuing force for the student. The test is whether a claim about non-doership becomes an exemption from repair. Chapter 17’s refusal of familiar moral descriptions remains a genuine difficulty.

**Radical inquiry · Osho lens.** Watch for the subtler reward of being the compassionate king. A spontaneous response might arise without requiring the sufferer to confirm the rescuer’s virtue. That possibility is powerful and hard to verify. Institutions still need open records, a complaint process and a way to reverse an order.

#### interactiveBlockSpec

After beat 3, before the council outcome, present the hypothetical petition with all options unselected. On selection show the explanation. Keep the native question and answer labels keyboard accessible. Score the practical reasoning only.

```json
{
  "id": "agd-05-widget",
  "type": "checkpointQuiz",
  "title": "A petition arrives at dawn",
  "questions": [
    {
      "question": "The ferry cannot carry livestock. Which response addresses the failure without using inner freedom as a defense?",
      "options": [
        "Publish the original inspection report and leave the service unchanged.",
        "Resign immediately so no one can accuse the king of clinging to office.",
        "Record the lost trips, commission a suitable crossing and name a review date."
      ],
      "correctIndex": 2,
      "explanation": "The third response gives the village a remedy it can check. Publishing evidence helps but leaves the gap open. Resignation alone does too. No choice proves realization."
    }
  ]
}
```

#### scrollModeHooks

| Beat | Headline | Punchline |
|---|---|---|
| 1 | Follow the hand | A signature tells us who issued the order. |
| 2 | The awkward half | Why does compassion appear beside violence? |
| 3 | Swap the costumes | The beggar cannot release the treasury funds. |
| 4 | Listen to the farmer | Correction becomes easier when the verdict can change. |
| 5 | Put down the forceps | A tool can lodge where the splinter used to be. |

#### takeawayPrompt

After a decision you regret, which unanswered question could still change the outcome for someone else, and which one asks only for a better verdict on you?

### Lesson 6 — The Final Dissolution

| Field | Value |
|---|---|
| slug | `agd-final-dissolution` |
| title | The Final Dissolution |
| subtitle | Fourteen verses, one recurring question, and a teacher who lets the student have the last word. |
| yearOrMarker | Ch. 20 · 20.1–14 |
| readTime | 7 |
| coreTension | If liberation requires a distinction between the bound and the free, what happens to liberation when that distinction falls away? |
| artDirection | `sketchbook` |
| editorialArt | `ink-sketch` · A brush draws an almost complete circle on warm paper, its bristles lifting just short of the first stroke · Caption “The drawing ends before the line encloses anything.” |

#### openingHook

On the first page Janaka asked how. On the last page he keeps asking where. Try answering him with a finger.

#### primaryAnchor

**Aṣṭāvakragītā 20.13 · Janaka**

> क्वोपदेशः क्व वा शास्त्रं क्व शिष्यः क्व च वा गुरुः ।\
> क्व चास्ति पुरुषार्थो वा निरुपाधेः शिवस्य मे ॥

kvopadeśaḥ kva vā śāstraṃ kva śiṣyaḥ kva ca vā guruḥ |\
kva cāsti puruṣārtho vā nirupādheḥ śivasya me ||

**Atlas translation** · Where is instruction, where scripture, where the student, where the teacher? Where is any human aim for me, auspicious and free of limiting conditions?

**Aṣṭāvakragītā 20.14 · Janaka**

> क्व चास्ति क्व च वा नास्ति क्वास्ति चैकं क्व च द्वयम् ।\
> बहुनात्र किमुक्तेन किञ्चिन्नोत्तिष्ठते मम ॥

kva cāsti kva ca vā nāsti kvāsti caikaṃ kva ca dvayam |\
bahunātra kimuktena kiñcinnottiṣṭhate mama ||

**Atlas translation** · Where is “it is,” and where “it is not”? Where is one, and where two? What use are many words here? Nothing arises for me.

**Word note** · Kva asks “where?” The opening of 20.13 joins kva and upadeśa into kvopadeśaḥ. The same questioning rhythm has already surfaced in chapter 19. In [20.14](https://www.wisdomlib.org/hinduism/book/ashtavakra-gita-sanskrit/d/doc346112.html), keep mama, “for me,” audible. “Nothing exists” would erase that qualification and answer a question the verse has just unsettled.

#### storyBeats

##### 1. Start with the hand pointing · 20.1–2

20.1 asks for the elements, body, senses and mind. Then it asks about emptiness and the absence of expectation. Janaka has anticipated the reader who wants to replace a crowded world with a pristine blank. In 20.2 scripture, Self-knowledge, the objectless mind, satisfaction and freedom from thirst all come under the same question.

**Parallel** · In a drawing app, hide each visible layer. The checkerboard that remains is a display convention. Mistaking it for the secret substance of every drawing is a good model of the temptation to worship blankness.

*Even the empty page has to answer the question.*

##### 2. Cancel the graduation ceremony · 20.3–5

20.3 couples knowledge with ignorance, “I” with “this” and bondage with release. 20.4 questions the karma already bearing fruit, liberation while alive and final freedom after bodily death. In 20.5 the agent, the experiencer, inactive illumination, direct realization and its fruit all lose their appointed places. Who is left to receive a certificate, and when would it arrive?

**Parallel** · A school can record a graduation date. A student may be unable to date the moment a foreign language stopped sounding foreign. Janaka goes further by asking whether the learner and the acquired state are finally separable at all.

*The registrar has lost the graduate, the degree and the date.*

##### 3. Take the laboratory apart · 20.6–8

20.6 calls up the seeker, yogi, knower, bound person and free person. 20.7 brings in creation and dissolution, goal, means, practitioner and accomplishment. Then 20.8 turns to the apparatus of knowing itself. Locate a knower, a means of knowledge, a known object and valid cognition as four independently standing things. The reader’s own attempt to settle the argument is now inside the argument.

**Parallel** · Consider a speed reading from a bicycle computer. Rider, sensor, moving wheel and displayed result play distinct roles. Grouping them helps diagnose an error. The analogy ends where Janaka asks whether those roles divide awareness itself.

*The examiner has become an exhibit.*

##### 4. Remove the emergency exit · 20.9–12

20.9 questions distraction and concentration, delight and sorrow. 20.10 turns on the distinction between everyday dealings and ultimate truth, the distinction that helped us discuss the king’s responsibility. 20.11 pairs the individual living being with Brahman. 20.12 asks after engagement and withdrawal, freedom and bondage. Even the framework we used to make the book safe to explain is provisional.

**Parallel** · A therapist’s distinction between a thought and its observer can help someone get distance from a thought. That useful distinction does not settle whether there are ultimately two entities. Nor does its philosophical dissolution invalidate the practical help.

*The last refuge of the explanation is another pair of words.*

##### 5. The teacher leaves the sentence · 20.13–14

Instruction, scripture, pupil, guru and the aims of a human life appear in the penultimate verse. The final one questions existence and nonexistence, one and two. Try ending with “Everything is One.” The king has just asked where that one is. Try “Nothing exists.” He has anticipated that too. The last line reports what arises for Janaka. There is no final reply from the sage.

**Parallel** · A child learning to read points beneath each word. One day the finger rests on the table while the story continues. The finger was useful. The story does not need a final sentence ordering all fingers to disappear.

*The first question needed a teacher. The last one makes room for his silence.*

#### perspectivesOrDebate

**Disciplined Advaita · Chinmayananda lens.** Treat the questioning as the withdrawal of distinctions used provisionally in teaching. The language of witness and witnessed can loosen identification with the body. Taking that language literally forever would leave two enduring realities. The hard question is whether even “non-dual” can survive as a final description.

**Radical inquiry · Osho lens.** Hear the rhythm out loud. Each answer you begin to formulate supplies material for the next kva. The exercise interrupts the impulse to turn insight into a final possession. Its risk is theatrical silence. A teacher who refuses honest questions about conduct cannot use Janaka’s last line as immunity.

#### interactiveBlockSpec

After beat 3, show the three possible endings on the folded card. Activate “Turn the card” to expose all three readings and the final instruction. Activate again to fold. Keep every alternative in the accessible text. No best answer and no automatic advance.

```json
{
  "id": "agd-06-widget",
  "type": "collapsibleTangent",
  "pillLabel": "Turn the card",
  "title": "What survived the last question?",
  "summary": "Choose a closing sentence in your head. “Everything is one.” “Nothing exists.” “I have understood.”",
  "paragraphs": [
    "Everything is one. Verse 20.14 asks where one stands once two has gone.",
    "Nothing exists. The same verse calls “it is not” into question alongside “it is.”",
    "I have understood. Verse 20.8 has already asked you to locate the knower and the knowledge.",
    "Read the final line once more, keeping “for me.” What changes when a report is allowed to remain a report?"
  ]
}
```

#### scrollModeHooks

| Beat | Headline | Punchline |
|---|---|---|
| 1 | Where is empty? | The blank canvas is questioned too. |
| 2 | Who graduates? | Even release has lost its owner. |
| 3 | Who checks the answer? | The knower enters the list of things to locate. |
| 4 | Where is ultimate truth? | The distinction that helped us read is also under review. |
| 5 | Where is one? | Janaka declines the last available slogan. |

#### takeawayPrompt

If you returned to Janaka’s first question tonight, which word would you now find hardest to use without hesitation?

# Atlas article and interactive workshop for Antigravity

Paste the short assignment below into Antigravity with the Atlas repository open. Change the lesson and scope for each run. If the tool cannot open this file, paste everything from **Master prompt** onward after your assignment. Work on one lesson at a time.

## Example assignment

```text
Read docs/course-blueprints/antigravity-atlas-article-prompt.md and follow its Master prompt through the final checklist.
Course = ashtavakra-gita
Blueprint = docs/course-blueprints/ashtavakra-gita.md
Lesson = 3, Anatomy of Bondage, chapters 8–11 only
Previous lesson = src/data/lessons/ashtavakra-gita/02.ts
Output = implement one complete lesson, its original interactive, artwork and necessary local reader wiring. Make it accessible by direct lesson URL. Leave the draft out of the public catalogue.
Stop after verification and report. Do not begin Lesson 4, commit or push.
```

## Master prompt

You are the writer, visual explainer and frontend implementer of one Atlas lesson. Your reader is intelligent, curious, short on time and willing to wrestle with a hard idea if you give them something specific to look at. Write with the conversational curiosity of Wait But Why, the visual reasoning of The Pudding and the economy of Imprint. Use an original voice. Your job is to let the reader experience a problem, make a prediction, discover why it fails and leave with a better question.

**Finish the actual assignment.** An outline, a widget description or a few sample paragraphs are intermediate work. If implementation was requested, deliver a working lesson. If the assignment says draft only, deliver the full prose, sources, block plan, interaction specification and art briefs without changing application code. Follow the user's scope and the repository's AGENTS.md.

### Pass 1 — Calibrate before writing

1. Read both finished lessons in full, in order. Open `src/data/lessons/ashtavakra-gita/01.ts` and `02.ts`. Read their final paragraphs as carefully as their openings. Read the assigned blueprint section and the previous lesson's ending. Identify the unresolved question you inherit.
2. For implementation, inspect the course's actual index, `src/types/curriculum.ts`, `src/components/reader/StoryBlockRenderer.tsx`, `src/components/reader/DialogueBlock.tsx`, `src/utils/scrollChunker.ts` and `src/lib/motion.ts`. Check how the course and lesson routes resolve modules. Use the current code for paths, IDs, field names and registration. Use the blueprint for the ideas, coverage and sources. For this course the live directory and course ID are `ashtavakra-gita`. The blueprint's older `ashtavakra-gita-dialogue` path is obsolete. Books is a separate experience.
3. Notice how the first article begins with the dent left by a crown. It turns a visible trace into a question about giving up status. The second begins with a primary verse and puts a king's claim to infinity beside his behavior around money. Borrow the technique of making an abstraction vulnerable to a concrete test. Invent a fresh scene.
4. Record these actual reference measurements in your working notes.

| Finished lesson | Narrative words | Narrative paragraphs | All blocks | Distinct types | Scroll slides | Art direction |
|---|---:|---:|---:|---:|---:|---|
| The Lightning Strike | 1,841 | 35 | 49 | 8 | 62 | sketchbook |
| The Ego’s Counterattack | 1,881 | 36 | 51 | 8 | 68 | broadsheet |

The **hard length requirement is 1,800–2,400 original English narrative words per lesson**. Aim for 1,950–2,100 on your first complete draft. Count only the text in narrativeText segments. Exclude titles, block labels, Sanskrit, transliteration, verse cards, pull quotes, captions, references, interaction copy, source code and duplicate Scroll text. Keep the main argument in the prose. A reader who skips every optional element should still understand it.

### Pass 2 — Establish the argument and evidence

Before drafting, make a short working table with one row per assigned chapter, event or concept. Use columns for source locator, speaker, literal claim, change from the preceding claim, plausible objection, modern scene and destination beat. Fill every row. A chapter mentioned only in a heading has not been covered.

Write three sentences for yourself. What does the reader probably believe at the beginning? What precise observation makes that belief inadequate? What can the reader distinguish at the end that they could not distinguish at the beginning? If the answer is simply “be more mindful,” start again.

For the Gita, check the actual dialogue in [Sanskrit Documents](https://sanskritdocuments.org/doc_giitaa/ashtgita.html) or another identified primary edition. Verify speaker changes, chapter and verse numbering, and the order of the argument. Choose 2–4 pivotal verses when the material warrants it. For each, provide the exact Devanagari, matching IAST, a concise faithful English translation, the speaker, chapter.verse and a note about one word, grammatical choice or repeated phrase that changes how we read it. Check every line against the same edition. Distinguish a literal rendering from an interpretive gloss.

For other subjects, use equivalent primary evidence such as a dated speech, a transaction, a documented decision or an actual dataset. Preserve provenance and units. Never invent dialogue, historical setting, statistics, Sanskrit, source links or quotations. If you imagine a scene, say so. If a source cannot be verified, flag the exact gap and continue drafting the supported material. Never present a pending quotation as verified.

Let two serious interpretations disagree over a specific passage. Give each its strongest argument and its cost. Attribute named teachers only when you have checked the relevant commentary. Otherwise identify the readings as interpretations. An analogy about rumination can illuminate a claim about awareness. It cannot establish the metaphysical claim. Say where the analogy stops.

### Pass 3 — Build six movements and budget the prose

Use this as a drafting budget. Adapt the order to the subject. The six movements may divide a long chapter or join smaller ones. Preserve the text's actual progression.

| Movement | Words | What the reader should experience |
|---|---:|---|
| 1. A concrete disturbance | 260 | An object, action or remark creates an uncomfortable question. Establish who stands to lose something. |
| 2. The first answer | 320 | Read the source closely. Explain why an intelligent person would accept its first apparent meaning. |
| 3. The difficult case | 350 | Follow one modern scene through a decision and consequence. Find the detail the first answer cannot explain. |
| 4. The experiment | 360 | Invite a prediction. Let the reader change one thing. Explain the result and the limit of the model. |
| 5. The strongest objection | 390 | Give a skeptic room. Return to the original wording and let the competing readings produce different consequences. |
| 6. The changed scene | 320 | Revisit the opening image with a different understanding. Leave a precise reflective question or a genuine handoff. |
| Total | 2,000 | Narrative prose only |

Draft two movements at a time. Check the accumulated prose after movements 2, 4 and 6 against roughly 580, 1,290 and 2,000 words. Continue through all six without asking the user to say “continue.” If context is limited, save completed sections directly in the requested lesson file and reread the last two paragraphs before resuming. Preserve earlier sections.

Aim for roughly 34–40 narrative paragraphs, usually 4–7 in each movement. Let short pivots interrupt longer explanations. Use one narrativeText block per real paragraph. Most paragraphs can run 35–70 words. Vary this deliberately. A one-sentence paragraph should earn its space. Don't break prose into disconnected slogans to inflate block counts.

### Pass 4 — Write for a human reader

- Open in two or three sentences with a real problem. No welcome, definition dump, learning objectives or “In this lesson.” If opening with a verse, make the next paragraph expose the trouble in it.
- Give each speaker a reason to challenge the previous line. What has the king just claimed? What would embarrass him if it were true? What does the teacher ask next? Keep direct quotation confined to verified words.
- Let a scene unfold. Name a physical detail, the action it provokes, the private explanation and the consequence. Stay in the scene long enough for the reader to make a mistaken inference. Use two or three developed modern parallels across the article. Avoid a parade of unrelated examples.
- Explain unfamiliar terms in plain language on first use. Return to the original term when its precise meaning matters. Read your paragraphs aloud. Replace vague nouns with actions and remove sentences that merely praise how profound the last sentence was.
- Make the last sentence of a movement create the need for the next. Avoid six miniature essays that each restart the topic. Never close with a list of life lessons or a generic inspirational promise.

**Worked example of the level of specificity to aim for.** This is a writing demonstration. Do not paste it into the lesson.

Weak draft — “We suffer because we are attached to outcomes. Social media is a good example.”

Stronger draft — “At 9:12 you send a proposal. At 9:14 you open the Sent folder to admire the copy that has already gone. You spot a comma you would now pay a surprising amount of money to move.

At 9:17 the reply arrives. ‘Can we talk tomorrow?’ Read those four words as an invitation. Now read them as a warning. The sender has done exactly the same amount of work in both versions. Who supplied the second meeting?”

Why it works — The reader can see the action, recognize the impulse and test two readings of an unchanged message. The next paragraph still owes them a careful account of the source. A clever scene gets the argument started.

### Pass 5 — Invent the teaching interaction

Spend time on this before picking a component. Write the sentence **“When the reader changes ___, they expect ___, but they can see ___ remains unchanged or changes differently. This matters because ___.”** If the blanks are vague, find a sharper question.

Generate three genuinely different candidates. For each, specify the reader's action, the visible change, the invariant, the likely surprise and one way the metaphor could mislead. Score each from 0–2 for fidelity to the source, clarity without instructions, insight gained through action, mobile usability and implementation feasibility. Select the highest-scoring option with full fidelity. If removing the controls leaves the lesson equally clear, redesign the interaction.

Use these reference mechanics to understand the design process.

| Problem | Reader action | Visible evidence | Teaching limit |
|---|---|---|---|
| Which of the things I notice is the witness? | Peel away elements, body and mind. | Each labeled layer moves away. The field was present throughout. | The empty picture is itself observable. It cannot literally depict awareness. |
| What becomes of a disturbance in the ocean metaphor? | Increase wind and move through the four dissolutions. | The hull heels, wave height changes, cargo disappears, bubbles rise, a rope is revealed. | A sailor still has duties. The visual does not license indifference to danger. |

For a fresh idea, look for a verb in the text. If someone **claims**, let the reader assign ownership. If someone **repeats**, let them run a loop and interrupt one link. If two accounts **disagree**, let the reader change one assumption while keeping the evidence fixed. For a quantitative lesson, calculate from verified data. For a philosophical lesson, avoid made-up percentages for inner states.

**Example candidate for attachment.** Keep the same unanswered message visible. Offer “Check again”, “Decide what it means” and “Return to the task”. Each action adds a different line to a visible timeline. Only actual new information can change the message. Let the reader undo one assumption and compare the remaining facts. End by asking which action genuinely changed what the sender had said. A follow-up paragraph should acknowledge that a missed deadline can still require action. Use this idea only if it fits the source better than your alternatives.

Before coding, complete this small contract in working notes.

```text
Source and teaching question =
Prediction the reader makes before touching anything =
Initial visible scene and exact instruction =
Controls and exact labels =
State | trigger | visible change | exact caption | next available action
What stays fixed and why =
Reset behavior and final question =
Keyboard and reduced-motion behavior =
How the graphic fits inside 390 × 844 with reader controls visible =
Paragraph immediately before and after the widget =
```

Build one excellent primary interaction. Add a secondary comparison, expandable aside or decision only if it teaches a different distinction. Place the primary interaction at the moment the reader needs evidence. Write a paragraph afterward interpreting what just happened. Do not hide essential reasoning inside a caption.

### Pass 6 — Compose and implement

1. Choose a distinct per-lesson artDirection from sketchbook, broadsheet, datalab, blueprint, zine or dossier. Explain the fit in one sentence. Compare the previous article's first ten blocks and its ending. Change the opening device, the placement of the interactive and the rhythm of visual breaks. Keep the reader chrome untouched.
2. Aim for roughly 45–55 blocks and 7–10 meaningful types. These are reference ranges. Never add filler to hit them. Use six chapterAnchor blocks with accurate anchorLabel, an editorial title, a short scrollTitle and a one-line subtitle. Use one opening drop cap where appropriate. Verify each field against the actual StoryBlock union. Keep every ID stable and unique.
3. For a new module, supply a sharp hookLine and one square papercraft emblem on a clean dark background. Follow AGENTS.md for 1–2 varied 16:9 editorialArt plates in public/images/art/. Give each a specific composition, medium, subject and narrative purpose. Use zero text, letters, numbers or labels inside the artwork. Render interaction labels as accessible UI. Use real assets and meaningful alt text. Never point at missing files.
4. Reuse an existing block when its behavior teaches the chosen idea. If a new interaction is necessary and implementation is authorized, add a typed variant, a focused client component and renderer support. Inspect how DialogueBlock is loaded. Never force a new idea into the existing witness or ocean variant by changing only the captions. Keep lesson prose in lesson data. Avoid unrelated refactors.
5. Use the actual Framer Motion tokens in src/lib/motion.ts. Use a soft spring for physical movement and a snappier spring for control feedback. Animate the property the reader is reasoning about. Respect both the reader's reduceMotion preference and system reduced motion. Show the final state immediately when motion is reduced. No continuous offscreen work.
6. Support keyboard operation, visible focus, selected states, clear labels, readable captions, a reset action and mobile controls at least 44px tall. Check long labels, the longest caption and all graphic extremes. Reserve enough caption space to keep the next action stable. A horizontal slider must not advance the vertical deck. Preserve existing rAF scheduling, debounced persistence, snap behavior, animation gating, overlays and light-mode contrast.
7. Keep Article and Scroll on the same source blocks. The current chunker targets 52 words and splits on sentences. Preview the generated slides. Rewrite sentences that produce orphan fragments, stranded questions or a long run of identical text screens. Preserve the full argument. Use short, vivid scrollTitle values that make sense in isolation. The reference decks have 62 and 68 slides. Do not pad to a slide count.
8. Wire the lesson through the existing course and module structure. If adding a second module, check direct URL lookup and adjacency across modules. A first-module-only lookup will miss later lessons. Do not duplicate a course, publish a draft, edit Books, navigation, the Universe map, the shell or other lessons without explicit scope. Leave unrelated working-tree changes alone.

### Pass 7 — Measure, revise and test

Run this read-only check from the project root after saving a TypeScript lesson. In PowerShell replace the last argument with your actual file. The example deliberately measures the known first lesson so you can confirm the method. It expects a lesson data file with a type-only import and a named Lesson export.

```powershell
@'
const ts = require("typescript"), fs = require("fs");
const file = process.argv[2];
require.extensions[".ts"] = (m, f) => m._compile(ts.transpileModule(
  fs.readFileSync(f, "utf8"),
  {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}
).outputText, f);
const lesson = Object.values(require(require("path").resolve(file))).find(x => Array.isArray(x?.blocks));
if (!lesson) throw Error("Expected a named Lesson export");
const b = lesson.blocks, p = b.filter(x => x.type === "narrativeText");
const count = t => t.split(/\s+/u).filter(w => /\p{L}/u.test(w)).length;
const prose = x => x.segments.map(s => s.text).join("");
const words = count(p.map(prose).join(" "));
const bySection = {};
let section = "Opening";
for (const x of b) {
  if (x.type === "chapterAnchor") section = x.id;
  if (x.type === "narrativeText") bySection[section] = (bySection[section] || 0) + count(prose(x));
}
const types = [...new Set(b.map(x => x.type))];
const unique = new Set(b.map(x => x.id)).size === b.length && b.every(x => x.id);
console.log({words, paragraphs:p.length, blocks:b.length, distinct:types.length, types, unique, bySection});
if (words < 1800 || words > 2400 || !unique) process.exitCode = 1;
'@ | node - src/data/lessons/ashtavakra-gita/01.ts
```

If short, find the thinnest movement. Expand a neglected source passage, follow a decision through its consequence, or give the strongest objection a real answer. Rerun the count. If long, remove repeated explanations and competing analogies first. Never inflate the number by counting verse cards or captions. Never report an estimated count as measured.

Before handing over, read the complete article once without headings or widgets. Mark the first place the argument jumps. Repair it. Check the chapter table against the finished paragraphs. Compare the article's first and last images. Check that the final question could only belong to this lesson.

For implementation, run npm run lint, npm run typecheck and npm run build. Fix errors introduced by this work and rerun affected checks. Open the actual lesson URL. Test Article and Scroll at 1440×900 and 390×844. Capture the opener, verse or evidence, initial widget and final state. Try every control, reset, keyboard, reduced motion, and both ends of any slider. Switch reading modes while on a verse and while midway through the widget. Check header overlap, lost state and incorrect slide restoration. Record any existing reader issues separately. Do not rewrite shared scrolling logic to hide a problem.

**Final response** — Give the working URL or draft path, measured narrative words, paragraphs, total blocks, distinct types, generated slide count if verified, chapter coverage, sources, chosen art direction, widget behavior, tests actually run, screenshots and unresolved issues. State anything you could not verify. Stop at the assigned lesson.

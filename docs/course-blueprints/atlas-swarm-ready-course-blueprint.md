# Atlas Swarm-Ready Course Blueprint

Copy this file into the authoring prompt or supply its path. Replace only the three inputs below. Return one fully populated UTF-8 Markdown document at `docs/course-blueprints/<slug>.md`. Keep this master unchanged.

| Input | Supply |
|---|---|
| [TOPIC] | Subject, scope, boundaries and any required sequence |
| [ART_DIRECTION] | One of sketchbook, broadsheet, datalab, blueprint, zine, dossier |
| [DEPTH_AND_LENSES] | Primary materials, thinkers, contested readings, analogies, depth, language and citation requirements |

**Fixed voice.** Combine the curious, patient explanation of Wait But Why, the visual reasoning of The Pudding and the economy of Imprint. Begin with an incident, object or contradiction. Let a reader make a prediction before you complicate it. Use precise verbs, concrete stakes and short paragraphs. No throat-clearing, generic textbook lists, invented dialogue presented as history, motivational filler or borrowed signature phrases. A diagram should let the reader discover something.

**Fixed output.** Use the following three H2s verbatim. Replace every instruction with final copy. Repeat the lesson record exactly six times. Use H3 for lessons, H4 for required subsections and H5 for numbered beats. Preserve the camelCase field names. Never leave decisions, research, draft prose or widget copy to the implementer.

## 0. Course Metadata

| Field | Value |
|---|---|
| slug | Unique kebab-case course ID derived from [TOPIC] |
| title | Publication title |
| subtitle | Concrete promise |
| artDirection | [ART_DIRECTION] and a short rationale using the corresponding Atlas theme values |
| estimatedTotalReadTime | Sum of six integer readTime values in minutes, with an estimate basis |
| contrarianPremise | One defensible sentence that unsettles a plausible assumption |
| constellationPlacement | Nearby cluster, coordinates, collision check and namespace constraints |

Include three observable learning goals and links to primary editions and reliable interpretive sources. Separate attested facts, translations, attributed readings, modern analogies and invented scenarios. Follow [DEPTH_AND_LENSES] throughout. State disagreements or edition variants where material.

## 1. Narrative Arc & Swarm Split

Describe a single image or question that changes over six lessons. Give A lessons 1–2, B lessons 3–4 and C lessons 5–6. For each specify source range, module ID, title, order, short label, hookLine, hexCoord, unique file/export, emblem and plate paths. No worker may import a sibling worker or edit shared files. One integrator owns registration, shared types, final build and review.

Supply an explicit mapping to the repository's current Course, Module, Lesson and StoryBlock fields. Include deterministic IDs and block insertion order for both reading modes. Give each Lesson an explicit art direction. Specify one square, dark-background, text-free papercraft emblem per module and one or two text-free widescreen plates per lesson with rotating styles, captions and motifs. Keep assets under `public/images/art/`. Distinguish future production briefs from existing files.

## 2. Detailed Lesson Specs (Lessons 1–6)

### Lesson N — Final title

| Field | Value |
|---|---|
| slug | Stable unique lesson ID |
| title | Exact reader-facing title |
| subtitle | One line |
| yearOrMarker | Honest date or source marker |
| readTime | Integer minutes |
| coreTension | One question or paradox the lesson can sustain |
| artDirection | Explicit lesson value |
| editorialArt | Style, composition, caption and path or deterministic path rule |

#### openingHook

Two or three punchy sentences. Put the reader inside the problem before naming the theory.

#### primaryAnchor

Give an authentic quotation, attested event or original verse with speaker, precise locator, verifiable source link, original language, transliteration where relevant and a faithful English rendering. For Sanskrit use Devanagari, IAST and chapter.verse. Identify who translated it. Explain one consequential word or contextual detail.

#### storyBeats

##### 1. Crisp heading

Write five or six ordered beats with final narrative prose and precise source pointers. Each must advance the argument, include a concrete mechanism or incident, then a separate **Parallel** paragraph with a modern example and its limits, then exactly one *italicized editorial pull-quote*. Never pass editorial copy off as historical speech.

#### perspectivesOrDebate

Two named interpretive lenses. Give each its strongest case, textual evidence, practical consequence and pressure point. Distinguish a thinker’s documented position from an application of their method. A modern analogy may illuminate an argument without proving it.

#### interactiveBlockSpec

Provide one or two fully specified, independently renderable interactions. Prefer existing StoryBlock variants. Include exact labels, starting state, action, all content states, feedback, reset or replay behavior and accessible fallback. Give literal valid JSON block objects with unique IDs. For a quiz use zero-based correctIndex. Test interpretation, never spiritual attainment.

#### scrollModeHooks

Four or five rows with beat number, short headline and a single-line punchline. Specify how the slide copy maps into Scroll mode without duplicating Article prose or creating a second scroll controller.

#### takeawayPrompt

One concrete, open reflective question. Leave room for a reader who disagrees.

<!-- End of repeated record. Before delivery check six lessons, three disjoint pairs, full coverage, verified anchors, exact time sum, unique paths/IDs and parseable interactions. During implementation run npm run lint, npm run typecheck and npm run build. -->

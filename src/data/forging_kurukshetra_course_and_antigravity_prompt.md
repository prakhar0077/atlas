# Forging Kurukshetra: Game Design & AI Development 101
**Course Package & Google Antigravity Build Prompt for Atlas Knowledge Universe**

> **Course Subtitle:** *From Zero to Building a Level-Based Mahabharata Action Game with Unity 6 & AI Agents*
> **Format:** *Wait But Why* × *The Pudding* Visual Essays + Embedded YouTube Curriculum + Interactive Components
> **Target App:** Atlas Knowledge Universe (`Article | Scroll` Dual-Mode Reader)

---

# Part 1: Course Metadata & Module Blueprint

| Field | Value |
| :--- | :--- |
| **Course ID** | `forging-kurukshetra` |
| **Title** | Forging Kurukshetra: Game Dev 101 |
| **Tagline** | How to design, scope, and build a level-based Mahabharata action game from scratch using Unity 6 and AI coding agents. |
| **Course Accent Color** | `#D97706` (Kurukshetra Amber / Gold) |
| **Module 1 Title** | Module 1: The Architect's Blueprint |
| **Module 1 Emblem (`emblemImage`)** | `public/images/art/kurukshetra-emblem.png` (3D papercraft golden chariot wheel *Rath Chakra* crossed with an arrow on a warm parchment plinth) |
| **Total Lessons** | 5 Visual Essays + 7 Embedded YouTube Videos + 5 Interactive Pudding-Style Widgets |

### Lesson-to-Theme Architecture

| # | Lesson Title | `artDirection` Theme | Interactive Pudding Widget | Embedded YouTube Video(s) |
| :--- | :--- | :--- | :--- | :--- |
| **01** | The Scope Monster & The 18-Day Superpower | `zine` | `ArchetypeTradeoffExplorer` | `UvCri1tqIxQ`, `ekOp35B1Bdg` |
| **02** | The Secret Physics of "Crunchy" Combat | `sketchbook` | `CombatFrameScrubber` | `aDE69s3pp7M` |
| **03** | Why Arjuna Shouldn't Play Like Bhishma | `dossier` | `WarriorKitMatrix` | `_TjTBE9ii8k`, `F8T6Ul4aHTI` |
| **04** | Your AI Studio Stack: Unity 6 & The Movie-Set Trick | `blueprint` | `UnityMovieSetMap` | `LMkR0EXcnAM`, `agCi68QHvOo` |
| **05** | The 7-Day Sprint & Your Level 1 Vertical Slice | `datalab` | `VerticalSlicePicker` | *(Recap + Action Checklist)* |

---

# Part 2: Full Written Course Content (*Wait But Why* × *The Pudding* Essays)

---

## Lesson 1: The Scope Monster & The 18-Day Superpower
**Theme:** `zine` (Color-blocked bold magazine hero, punchy editorial callouts)
**Read Time:** 6 min + 22 min video

### Hero Hook
Every first-time game developer has the exact same hallucination on Day 1.

You close your eyes and see a 40-hour, hyper-realistic open-world epic where you can ride a chariot from Hastinapura to Kurukshetra, talk to 300 NPCs, switch between 18 warriors mid-battle, and dynamically bend the weather with *Brahmastra* physics.

Two weeks later, you have a gray cube stuck inside a floor, 47 broken C# scripts, and a folder on your desktop called `Mahabharat_Game_FINAL_v2_BROKEN`.

Meet **The Scope Monster**. It has killed more indie games than bad code, lack of funding, and computer crashes combined.

### Why Non-Open-World Kurukshetra Is a Genius Design Decision
Here is the secret that veteran game directors know and beginners learn the hard way: **constraints don't shrink a game—they concentrate its electricity.**

By locking your game to the **Kurukshetra battlefield** and structuring it as **discrete warrior missions tied to specific days of the 18-day war**, you just slayed the Scope Monster before opening a single engine. Look at what that single decision buys you:
- **Zero wasted map space:** You don't need towns, shops, fetch quests, or empty roads. Every square meter exists for combat and drama.
- **Modular expansion:** You can ship *Day 18: Bhima vs. Duryodhana* as a complete, playable game—and add *Day 13: Abhimanyu's Chakravyuh* a month later without touching the core architecture.
- **Built-in narrative framing:** Just like Netflix's *Kurukshetra* frames the war through individual warriors' inner conflicts, each level becomes a tight, self-contained chapter with its own emotional stakes.

### The *Tomb Raider (2013)* × *Kurukshetra* Visual Formula
Beginners think "good graphics" means 8K skin pores and ray-traced sweat. It doesn't.

*Tomb Raider (2013)* still looks great over a decade later because of **atmosphere and readability**: warm golden-hour backlighting, drifting dust and embers, high-contrast shadows, and grounded, weathered materials. Pair that atmospheric lighting with the **stylized character silhouettes and glowing celestial VFX** of Netflix's *Kurukshetra*, and you get a look that is both striking and realistic for a solo AI-assisted developer to achieve.

### Micro-Cards (for `Article | Scroll` Mode)
- **`statFlash`**: **18 Days -> 1 Vertical Slice** — *Don't build the whole war. Build one 2-minute battle until it feels unforgettable.*
- **`bookQuoteCard`**: *"A game is a series of interesting decisions—not a checklist of features. If your grey capsule isn't fun to move, gold armor won't save it."* — Core Principle of Greyboxing

### Interactive Widget Spec: `ArchetypeTradeoffExplorer`
A 3-tab interactive visual card selector comparing the three ways to build a level-based Kurukshetra game, showing bars for **Scope Risk**, **Combat Depth**, **AI Coding Friendliness**, and **Visual Spectacle**:
1. **Tactical 1v1 / Boss Duels** (*Ghost of Tsushima* duels) — High combat depth, lowest scope risk, **Recommended for V1**.
2. **Linear Set-Piece Missions** (*Ryse: Son of Rome*) — Medium scope risk, scripted formations + mini-bosses, **Ideal for V2**.
3. **One-vs-Thousand (Musou)** (*Dynasty Warriors*) — Highest spectacle, highest crowd-AI & performance risk, **Save for V3+**.

### Watch & Absorb (Embedded YouTube Videos)
- **Video 1:** *Making Your First Game: Minimum Viable Product* — `https://www.youtube.com/watch?v=UvCri1tqIxQ` (ID: `UvCri1tqIxQ`)
  - *Why watch:* Learn how to strip an ambitious idea down to its smallest playable core without losing what makes it exciting.
- **Video 2:** *How To PROPERLY Start Making A Game* — `https://www.youtube.com/watch?v=ekOp35B1Bdg` (ID: `ekOp35B1Bdg`)
  - *Why watch:* Covers the 4 pillars beginners skip: a 1-page Game Design Document, greybox prototyping, version control (Git), and realistic planning.

---

## Lesson 2: The Secret Physics of "Crunchy" Combat
**Theme:** `sketchbook` (White dot-grid, cobalt blue ink diagrams, yellow highlighter accents)
**Read Time:** 7 min + 14 min video

### Hero Hook
Imagine swinging Bhima's massive bronze *gada* (mace) at an enemy warrior.

Now imagine two versions of that exact same swing:
- **Version A:** You press Click. An animation plays. The enemy's health bar silently drops from 100 to 80.
- **Version B:** You press Click. Bhima pulls the mace back for 0.3 seconds (weight!). The swing connects—and for **60 milliseconds**, the entire game *freezes* on impact. The camera jolts two pixels down. A burst of golden sparks flies off the armor. A deep bass thud shakes your speakers. The enemy staggers backward.

Exact same damage math (`-20 HP`). Completely different universe of emotion.

In game design, Version A is called the **Wet Noodle Problem**. Version B is called **Game Juice**—and it is the secret reason indie games with simple graphics can feel better than $100 million studio games.

### The Core Gameplay Loop (Your 30-Second Heartbeat)
Before you worry about menus, cutscenes, or story dialogues, you have to design your **Core Gameplay Loop**—the tight 15-to-30-second rhythm the player repeats hundreds of times.

For a Kurukshetra action game, your heartbeat looks like this:
1. **Read** — Spot the rival's stance or glowing weapon telegraph.
2. **React** — Dodge, parry, or reposition using stamina.
3. **Punish** — Land a light/heavy combo or loosed arrow to build your **Astra Gauge**.
4. **Release** — Trigger a signature celestial *astra* to break the enemy's guard and shift the fight's momentum.

If that 4-step loop feels electric in a plain grey box, you have a real game.

### The Anatomy of a Single Attack (Why Timing Beats Button Mashing)
Every great melee or bow attack in *Ghost of Tsushima*, *Dark Souls*, or *God of War* is secretly a three-act play measured in milliseconds:
- **1. Wind-Up (Startup / Telegraph):** The warrior pulls back the mace or draws the bowstring. This gives the player (and the enemy!) a fair visual cue to react. Too short = feels unfair. Too long = feels sluggish.
- **2. Active Frames (The Hit):** The exact window where the weapon hitbox can deal damage. When it connects, we inject **Hitstop** (a 40–80ms freeze-frame) so the brain registers mass and force.
- **3. Recovery:** The follow-through before you can move or block again. Recovery is what creates **risk**—if you swing recklessly and miss, Duryodhana punishes your recovery window.

### Micro-Cards (for `Article | Scroll` Mode)
- **`statFlash`**: **50–80 ms of Hitstop** — *Pausing animation for 3–5 frames on impact tricks the human brain into feeling weight through a mouse and keyboard.*
- **`bookQuoteCard`**: *"Fairness is just good telegraphing. Players will forgive a brutal boss that kills them 10 times—as long as they can see the mistake they made."* — Combat Design Rule #1

### Interactive Widget Spec: `CombatFrameScrubber`
A *The Pudding*-style interactive timeline visualizer where the learner drags three sliders (**Wind-Up ms**, **Active + Hitstop ms**, **Recovery ms**) and clicks **"Simulate Strike"** to watch a visual impact bar & feedback readout classify the feel (e.g., *"Snappy Arjuna Arrow"*, *"Heavy Bhima Mace Smash"*, or *"Unfair Instant Hit"*).

### Watch & Absorb (Embedded YouTube Video)
- **Video 3:** *Core Game Loops* (Timothy Cain, co-creator of *Fallout*) — `https://www.youtube.com/watch?v=aDE69s3pp7M` (ID: `aDE69s3pp7M`)
  - *Why watch:* A masterclass from a legendary director on defining the exact repeating loop that holds your entire game together.

---

## Lesson 3: Why Arjuna Shouldn't Play Like Bhishma
**Theme:** `dossier` (Dark charcoal/slate war-room, signal-red tactical stamps, amber highlights)
**Read Time:** 7 min + 37 min video

### Hero Hook
Here is the trap most multi-character games fall into: they create five playable warriors, give them five different 3D models... and make all five play identically. Same dodge speed, same 3-hit combo, same health bar, just a different glowing color on the ultimate move.

If playing **Arjuna** feels like playing **Bhishma** with a bow skin, your game loses the entire magic of the Mahabharata.

### Designing Asymmetric Warriors (The "One Signature Rule" Framework)
When Masahiro Sakurai designs fighters for *Super Smash Bros.*, he doesn't start with stats—he starts with a **core fantasy** translated into **one mechanical rule** that forces the player to think differently.

Look how cleanly the Mahabharata's warriors translate into distinct gameplay rules:

| Warrior | Core Fantasy | Signature Mechanical Rule | Tactical Weakness |
| :--- | :--- | :--- | :--- |
| **Arjuna** | Precision & celestial versatility | **Focus Draw:** Aiming slows time briefly; chaining headshots/weak-points charges elemental *Astras* (*Agneyastra*, *Varunastra*). | Fragile up close; punished if cornered without stamina. |
| **Bhishma** | Unstoppable immovable fortress | **Vow of Resolve:** Perfect parries reflect arrow volleys and build a massive poise shield; slow movement, devastating counters. | Low dodge mobility; vulnerable to flanking pressure. |
| **Bhima** | Raw, earth-shattering momentum | **Crushing Poise:** Heavy mace swings cannot be interrupted mid-swing and shatter enemy shields/stances. | Long recovery windows—missing a heavy swing leaves him wide open. |
| **Abhimanyu** | Relentless speed inside chaos | **Chakravyuh Flow:** Every consecutive hit or dodge without taking damage increases attack speed and dash distance. | Low max HP; losing momentum in a crowd is fatal. |

### Boss Design: Turning Mythic Duels into Multi-Phase Stories
A great boss fight isn't a giant health sponge—it's a **conversation**.

Look at how *Cuphead* and *Ghost of Tsushima* structure memorable duels:
- **Phase 1 (Teach the Language):** The boss uses 3 clear, readable attacks one at a time. The player learns the rhythm.
- **Phase 2 (Layer the Pressure):** At 60% HP, the battlefield changes—dust kicks up, or Karna ignites his chariot aura. Now the boss chains two previously learned attacks together.
- **Phase 3 (The Climax):** At 25% HP, a dramatic story beat triggers (e.g., Bhishma unleashing a storm of arrows, or Karna's wheel sinking into the earth), forcing the player to use everything they learned under maximum tension.

### Micro-Cards (for `Article | Scroll` Mode)
- **`statFlash`**: **3 Attacks -> 1 Great Boss** — *Three well-telegraphed, combinable moves beat twenty chaotic, unreadable animations every time.*
- **`bookQuoteCard`**: *"A boss fight is an exam on the skills your level just taught the player—graded in real time."* — Encounter Design Principle

### Interactive Widget Spec: `WarriorKitMatrix`
An interactive war-room dossier selector where the learner clicks between **Arjuna**, **Bhishma**, **Bhima**, and **Abhimanyu** to compare their **Range**, **Mobility**, **Poise/Defense**, and **Astra Complexity** bars, plus inspect their Signature Rule and Phase-Shift mechanic.

### Watch & Absorb (Embedded YouTube Videos)
- **Video 4:** *How a Super Smash Bros. Fighter is Designed* — `https://www.youtube.com/watch?v=_TjTBE9ii8k` (ID: `_TjTBE9ii8k`)
  - *Why watch:* The best breakdown on YouTube of how to turn a character's lore and personality into stats, movesets, silhouettes, and animations.
- **Video 5:** *How Cuphead's Bosses (Try to) Kill You* — `https://www.youtube.com/watch?v=F8T6Ul4aHTI` (ID: `F8T6Ul4aHTI`)
  - *Why watch:* Shows exactly how great games layer patterns, force player movement, and escalate boss phases without feeling cheap.

---

## Lesson 4: Your AI Studio Stack — Unity 6 & The Movie-Set Trick
**Theme:** `blueprint` (Cool ice-tint CAD grid, deep cobalt & cyan technical callouts)
**Read Time:** 6 min + 26 min video

### Hero Hook
When beginners hear "game engine," they picture a cockpit with 400 unlabeled switches. And when they hear "I'll build it with AI," they imagine typing *"make Mahabharat game"* into a chat box and watching an `.exe` pop out.

Neither is true. Here is the real mental model: **a game engine is just a movie set that runs 60 times per second**, and **Codex / Gemini Antigravity is your Lead Programmer**—not your Director.

### Why Unity 6 (LTS) Is Your Best Engine in 2026
You have three major engine options: Unity, Unreal Engine 5, and Godot. For a beginner building a 3D action game with **Codex or Antigravity**, **Unity 6 (URP — Universal Render Pipeline)** wins decisively right now:
1. **Official AI Agent Pipeline:** Unity 6.0+ ships with a free official plugin, CLI, and MCP server that plugs directly into Codex and Antigravity. That means your coding agent can inspect your project, write clean C# scripts, and follow Unity-specific skills cleanly.
2. **Hardware-Friendly Visuals:** URP gives you crisp lighting, fog, and glowing *astra* shaders without choking a gaming laptop the way heavy Unreal Engine 5 Lumen/Nanite scenes can.
3. **The Zero-Modeling Art Pipeline:** You do *not* need to spend 6 months learning Blender. You can assemble *Tomb Raider (2013)*-grade scenes by combining:
   - **Unity Asset Store:** Modular terrain, ancient stone ruins, dust particles, and stylized shaders.
   - **Mixamo (Free by Adobe):** Hundreds of ready-made 3D humanoid combat animations (sword slashes, bow draws, dodges, hit reactions).
   - **AI 3D Generators:** Custom mythic props—a *gada*, a golden *Gandiva* bow, war banners, and chariot wheels.

### The Unity Editor Translated Into Plain English (The Movie-Set Metaphor)
You don't need to master C# before starting. You only need to recognize **6 concepts** in the Unity Editor so you can review what AI builds:
- **Scene** = The Movie Set (your Kurukshetra arena).
- **GameObject** = Any Actor or Prop on set (Arjuna, a chariot, a torch, the camera).
- **Component** = A Skill or Property attached to an actor (a `Rigidbody` gives it gravity; a `Health.cs` script gives it HP).
- **Inspector** = The Control Panel where you tweak numbers (change `moveSpeed` from `5` to `7` without touching code!).
- **Prefab** = A Reusable Blueprint (design one enemy soldier or arrow once, spawn 50 identical copies).
- **Animator** = The Choreography Flowchart (switches cleanly from *Idle -> Run -> Draw Bow -> Fire*).

### One Golden Rule for AI Coding in Unity
Install **GitHub Desktop** on Day 1 and commit your project before every big AI prompt. Coding agents can occasionally edit a scene or script in a way you can't `Ctrl+Z` inside Unity. Git is your infinite time machine.

### Micro-Cards (for `Article | Scroll` Mode)
- **`statFlash`**: **6 Editor Concepts** — *Scene, GameObject, Component, Inspector, Prefab, Animator. Learn these 6 nouns and you can direct any AI coding agent.*
- **`bookQuoteCard`**: *"Treat every AI-generated script like a pull request from a junior engineer: lock your engine version and UI framework up front, and commit to Git before every milestone."* — AI Game Dev Rule

### Interactive Widget Spec: `UnityMovieSetMap`
An interactive clickable diagram mapping the **6 Unity Editor Concepts** to their **Kurukshetra Game Example** (e.g., clicking **Prefab** highlights *"Agneyastra Arrow Blueprint: Mesh + Flame Particle + Damage Script"* and shows what the AI writes vs. what you tweak in the Inspector).

### Watch & Absorb (Embedded YouTube Videos)
- **Video 6:** *Unity Beginner Tutorial 2026 – Complete Introduction to Unity* — `https://www.youtube.com/watch?v=LMkR0EXcnAM` (ID: `LMkR0EXcnAM`)
  - *Why watch:* A fast, zero-fluff 8-minute tour of the Unity Editor windows, materials, and components.
- **Video 7:** *How To Make 3D Game In Unity 6 - 2026 (Beginner Tutorial)* — `https://www.youtube.com/watch?v=agCi68QHvOo` (ID: `agCi68QHvOo`)
  - *Why watch:* Walks through building a working 3D player controller, Cinemachine third-person camera, and polished lighting in Unity 6 in under 20 minutes.

---

## Lesson 5: The 7-Day Research Sprint & Your Level 1 Vertical Slice
**Theme:** `datalab` (Swiss gallery white + jet-black hero, high-precision rose & teal accents)
**Read Time:** 5 min + Interactive Decision Matrix

### Hero Hook
Reading about swimming doesn't teach you to swim—and watching 50 game dev videos without shipping a prototype is called **Tutorial Hell**.

This final lesson is your **exit ramp out of Tutorial Hell**. Over the next 7 days, your only job is to complete five small research outputs so that when you return to me in **PM & Prompt Lead Mode**, we go straight into building a real, playable **Level 1 Vertical Slice** in Unity 6.

### Choosing Your Level 1 Vertical Slice
Pick **one** of these three iconic Kurukshetra moments as your very first build. You can always add the other two as Level 2 and Level 3 later:

1. **Option A: Day 18 — Bhima vs. Duryodhana (The Mace Duel)**
   - *Gameplay:* Pure 1v1 melee arena duel. Light strike, heavy poise smash, dodge roll, and stamina management.
   - *Why pick it:* Simplest technical scope (no projectile physics, no crowd AI). Fastest path to a polished, crunchy combat feel.
2. **Option B: Day 13 — Abhimanyu in the Chakravyuh (The Survival Ring)**
   - *Gameplay:* Circular battlefield arena; fight incoming waves of soldiers before facing a mini-boss commander.
   - *Why pick it:* Captures the epic scale of Kurukshetra immediately while keeping the arena tight and controlled.
3. **Option C: Day 17 — Arjuna vs. Karna (The Celestial Archery Duel)**
   - *Gameplay:* Over-the-shoulder bow aiming (like *Tomb Raider 2013*) + dodging enemy volleys + charging *Astras*.
   - *Why pick it:* Closest to your *Tomb Raider* + *Kurukshetra* visual dream, with slightly more camera and VFX complexity.

### Your 7-Day Research Sprint Checklist
- **Days 1–2 (Combat Research):** Watch 10 minutes of raw gameplay each for *Ghost of Tsushima* duels, *Tomb Raider (2013)* bow combat, and *Ryse: Son of Rome*. Write down **3 mechanics you love** and **2 frustrations to avoid**.
- **Day 3 (Lock Level 1):** Pick Option A, B, or C above and write a half-page spec: *Warrior, Weapon, 3 Basic Moves, 1 Special Astra, Win/Loss Condition.*
- **Day 4 (Visual Mood Board):** Collect 10–15 reference screenshots of lighting, dust, armor palettes, and health bars from *Kurukshetra* and *Tomb Raider (2013)*. Lock your camera choice (over-the-shoulder vs. wider third-person).
- **Days 5–6 (Unity 6 + Git Sandbox):** Install **Unity Hub**, **Unity 6 LTS (3D URP)**, and **GitHub Desktop**. Follow the two Lesson 4 videos to move a grey capsule around a flat plane with a smooth camera.
- **Day 7 (Production Kickoff):** Bring your Level 1 choice and mood notes back to Gemini. We will write your 1-page Game Design Document (GDD), create your Codex/Antigravity project rules file (locking Unity 6 + URP + UI Toolkit), and execute Milestone 1 prompt-by-prompt.

### Micro-Cards (for `Article | Scroll` Mode)
- **`statFlash`**: **7 Days to Production** — *2 days of combat study + 1 day of scoping + 1 mood board + 2 days of Unity basics = ready to build.*
- **`bookQuoteCard`**: *"A finished 2-minute greybox duel beats an unfinished 40-hour epic every single time."* — The Vertical Slice Manifesto

### Interactive Widget Spec: `VerticalSlicePicker`
An interactive 3-card decision matrix for **Day 18 (Bhima vs. Duryodhana)**, **Day 13 (Abhimanyu Chakravyuh)**, and **Day 17 (Arjuna vs. Karna)** displaying Complexity Score, Core Mechanics, and a **"Select as My Level 1"** toggle that generates a copyable 1-paragraph mission brief ready to paste into the next planning session.

---

# Part 3: Copy-Paste Master Prompt for Google Antigravity

Copy everything inside the block below and paste it directly into **Google Antigravity** inside your **Atlas Knowledge Universe** project workspace.

```markdown
You are working on **Atlas Knowledge Universe**, our interactive multi-course visual learning web app (Wait But Why × The Pudding × Kinnu style).

### Goal
Add a brand-new, complete second course titled **"Forging Kurukshetra: Game Dev 101"** (`id: "forging-kurukshetra"`) alongside our existing Modern Indian Politics course—without breaking any existing routes, styles, or data.

### Architectural & Design Requirements
1. **Course & Module Registration**
   - Register `forging-kurukshetra` in the course catalog with accent color `#D97706` (Kurukshetra Amber).
   - Add **Module 1: "The Architect's Blueprint"** to the Kinnu-style hexagonal-peaked module preview bottom sheet, with an `emblemImage` pointing to `/images/art/kurukshetra-emblem.png` (if the image isn't generated yet, create a clean SVG/CSS fallback emblem of a golden chariot wheel so there are zero broken images on Vercel).
2. **Per-Lesson `artDirection` Themes**
   - Strictly reuse our existing 6 per-lesson `artDirection` themes so each lesson feels visually distinct while staying decoupled from the course accent color:
     - Lesson 1: `"zine"`
     - Lesson 2: `"sketchbook"`
     - Lesson 3: `"dossier"`
     - Lesson 4: `"blueprint"`
     - Lesson 5: `"datalab"`
3. **Dual-Mode Reader (`Article | Scroll`) Compatibility**
   - Every lesson MUST work cleanly in both **Article Mode** and the Instagram-inspired vertical snap-scroll **Scroll Mode**.
   - Include the `statFlash` and `bookQuoteCard` micro-cards defined for each of the 5 lessons.
   - For all Framer Motion scroll animations, strictly use `viewport={{ once: true, amount: "some" }}` so tall cards never get stuck invisible on iPad or mobile scrolling.
4. **New Reusable `youtubeEmbed` Content Block**
   - Add a clean, responsive 16:9 `youtubeEmbed` block type supported in both Article Mode and Scroll Mode.
   - Use privacy-enhanced embeds (`https://www.youtube-nocookie.com/embed/${videoId}`) with `loading="lazy"`, rounded editorial frame matching the lesson's `artDirection`, a short "Why Watch" caption, and a direct fallback "Open on YouTube" link.
   - Embed these exact 7 verified YouTube video IDs in their assigned lessons:
     - Lesson 1: `UvCri1tqIxQ` (*Making Your First Game: Minimum Viable Product*), `ekOp35B1Bdg` (*How To PROPERLY Start Making A Game*)
     - Lesson 2: `aDE69s3pp7M` (*Core Game Loops*)
     - Lesson 3: `_TjTBE9ii8k` (*How a Super Smash Bros. Fighter is Designed*), `F8T6Ul4aHTI` (*How Cuphead's Bosses (Try to) Kill You*)
     - Lesson 4: `LMkR0EXcnAM` (*Unity Beginner Tutorial 2026*), `agCi68QHvOo` (*How To Make 3D Game In Unity 6 - 2026*)
5. **5 Interactive *The Pudding*-Style Visual Components**
   - Build 5 lightweight, mobile-friendly, interactive React components (one per lesson) and register them in the lesson renderer:
     1. `ArchetypeTradeoffExplorer` (Lesson 1): Interactive 3-tab comparison (1v1 Duels vs. Linear Set-Pieces vs. Musou) with animated metric bars for Scope Risk, Combat Depth, AI Friendliness, and Spectacle.
     2. `CombatFrameScrubber` (Lesson 2): Interactive sliders for Wind-Up (ms), Active/Hitstop (ms), and Recovery (ms) with a "Simulate Strike" visual impact bar and live feel classification.
     3. `WarriorKitMatrix` (Lesson 3): Dark war-room dossier tabs for Arjuna, Bhishma, Bhima, and Abhimanyu comparing Range, Mobility, Poise, and Astra Complexity + Signature Rule card.
     4. `UnityMovieSetMap` (Lesson 4): Interactive 6-node clickable map (Scene, GameObject, Component, Inspector, Prefab, Animator) showing the movie-set metaphor and Kurukshetra example.
     5. `VerticalSlicePicker` (Lesson 5): Interactive 3-card selector for Day 18 (Bhima vs. Duryodhana), Day 13 (Abhimanyu Chakravyuh), and Day 17 (Arjuna vs. Karna) with a button that generates and copies a 1-paragraph Level 1 mission brief to clipboard.
6. **Full Written Content**
   - Populate all 5 lessons verbatim with the *Wait But Why* × *The Pudding* essay copy, tables, checklists, and micro-cards provided in **Part 2** above.
7. **Vercel Production Readiness Check**
   - Run `npm run build` (or the project's build command) and fix any TypeScript, ESLint, or SSR/hydration errors so the repo is 100% ready to deploy to Vercel.
   - Verify no hardcoded localhost URLs, missing image paths, or horizontal overflow on mobile (390px) and iPad (768px–1024px) viewports.
```

---

# Part 4: Quick Vercel Deployment & Testing Checklist

Once Google Antigravity finishes adding the course and passes `npm run build`:

1. **Push to GitHub:** Commit the new course branch (or `main`) from GitHub Desktop or terminal.
2. **Import to Vercel:** Go to [vercel.com/new](https://www.google.com/search?q=https%3A%2F%2Fvercel.com%2Fnew), import your **Atlas Knowledge Universe** GitHub repository, keep the auto-detected framework preset (Next.js / Vite), and click **Deploy**.
3. **5-Minute Device QA (Laptop + iPad + Pixel):**
   - Switch between **Modern Indian Politics** and **Forging Kurukshetra** from the course hub.
   - Open all 5 lessons in both **Article** and **Scroll** mode—confirm zero invisible Framer Motion cards on iPad.
   - Test all 7 YouTube embeds load cleanly and play inline on mobile.
   - Interact with all 5 Pudding widgets (sliders, tabs, and the Lesson 5 copy-brief button).

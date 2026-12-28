# Atlas — Editorial & Curriculum Authoring Rules

## Standing Art & Design Rule for All New Modules & Lessons

Whenever adding a new module or lesson to Atlas:

1. **Assign a distinct `artDirection`** (`"sketchbook" | "broadsheet" | "dossier" | "datalab" | "blueprint" | "zine"`) on every `Lesson` so the Editorial Reader overrides the course accent color and renders a unique visual world.
2. **Generate 1 papercraft `emblemImage`** (1:1 square, isolated on a clean dark background, zero text/letters) for the module's hexagonal preview popup (`Module.emblemImage`), paired with a sharp 1-line `Module.hookLine`.
3. **Generate 1–2 varied `editorialArt` plates** (16:9 widescreen, rotating across `"risograph"`, `"woodcut"`, `"ink-sketch"`, `"papercraft"`, and `"cinematic"` styles, strictly **zero text, words, or letters inside any image**), saved directly in `public/images/art/`.
4. **Verify TypeScript & Production Build**: Run `npm run lint`, `npm run typecheck`, and `npm run build` after wiring new lessons or assets.

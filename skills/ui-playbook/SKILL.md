---
name: ui-playbook
description: The house process for any UI work, so nothing ships looking AI-made. Before building or restyling a website, landing page, web app, mobile app, desktop app, dashboard, component or slide, check the project for an approved design sheet and follow it. If there is none, run the full process first - understand the app, collect real references into a references folder with a gallery, write the analysis, build a design sheet and the component library from it, check everything with the design skills (Emil Kowalski's rules, taste, Impeccable, web guidelines), and get the user's approval. Use whenever the user asks to build, design, redesign, restyle, polish or review any interface, to "set up the UI" or "use the kit" on an app, or says something looks generic, sloppy, templated, AI-made or vibe coded.
---

# UI playbook

The rule behind everything here: **no UI is built before there is an approved design sheet, and every UI after that is built from the sheet.** The sheet is made from real references, checked with the design skills and approved by the user, so everything that follows starts from taste instead of from the model's defaults.

**This is not one house style.** A phone app for parents, a trading dashboard, a game and a fashion site should look nothing alike. The only hard limits are the AI tells in Part A of `references/house-rules.md` (resting shadows, gradients, pills and badges everywhere, icons in tinted tiles, purple, the AI-default fonts, the template landing page). Inside those limits, experiment: the references and the user's taste decide the look.

**The kit's library.** The file `KIT_PATH` next to this SKILL.md holds the folder the kit was cloned to. Its `library/` has past reference studies, galleries, prototypes and design sheets from other products (a video tool, a desktop app, a YC prep site, marketing sites, a phone app). They are probably not about this app. Use them to see what each step of this process produces and the level of finish to aim for; reuse one directly only when this app is genuinely close to it. If `KIT_PATH` is missing, look for a `ui-taste-kit` folder in the home directory.

Keep the user posted with one line at the start of each step. The whole first run takes a while; that is expected.

## Step 0: is there an approved sheet?

Look in the project for `DESIGN.md` and a design sheet (usually `design-system/index.html`).

- **Approved** (DESIGN.md has `Approved by ... on <date>`): go to **Build mode** at the end. Do not redesign.
- **Sheet but not approved:** go to step 7.
- **No sheet:** run steps 1 to 7, in order. Say in one line that you are setting up the design first.
- **A one-line fix with no sheet** (a typo, one spacing bug): do it within the house rules and offer the full process afterwards.

## Step 1: understand the app

Before looking at anyone else's design, know this one. Write `design/APP.md`:

1. **What it is and who it is for**, in plain sentences. Read the README, AGENTS.md or CLAUDE.md, docs, landing copy, the package files.
2. **Platform and stack:** web (which framework, which styling: Tailwind, CSS modules, plain CSS), React Native or Expo, Flutter, SwiftUI, Electron, and so on. Where styles and components live now.
3. **Every screen or section**, from the routes or navigation, with the one job each does.
4. **What exists today:** run the app if you can (or open its pages) and screenshot the main screens at 1440 and 390 (for web: `node <design-taste-frontend>/scripts/inspect.mjs <url> --out design/current`), and list the current colours, fonts and components. Note what already works and must be kept.
5. **The components it needs:** buttons, inputs, lists, cards, navigation, sheets, tables, charts, empty and loading states, and the product's own pieces.
6. **What only this product has:** its name and what it means, real numbers, materials, the one constraint. This is what keeps the design from being generic.
7. **Surface type:** persuade (marketing), operate (app, dashboard), read (docs) or experience (portfolio). For mobile also read `references/mobile.md`.

Ask the user only what you cannot find out, in one message, including: "Any apps or sites whose look you like for this?"

## Step 2: the references folder

Never design from imagination. Build `design/references/` from 10 to 40 real, well-made products. Method: `references/reference-study.md`.

1. **Look at the library first.** Read `<KIT_PATH>/library/README.md` and open one or two past studies to see what a good references folder, analysis and sheet look like. Reuse a study's sites or picks only if this app is in the same category or serves the same people; otherwise collect fresh references for this product.
2. **Pick sites:** the user's favourites first; the best products in the same category; products the same users already love; two or three craft anchors for the surface type (persuade: Linear, Stripe, Vercel, Raycast; operate: Linear, Attio, Notion; mobile: the category leaders on the App Store, Mobbin). Write them to `design/references/sites.txt`, one `slug url` per line, grouped with `# heading` lines.
3. **Capture:** `node <this-skill>/scripts/capture-refs.mjs design/references --list design/references/sites.txt` (desktop and mobile, screen-by-screen slices, computed fonts, sizes, colours and radii in `tokens.json`). For app screens behind a login, save screenshots by hand into `design/references/<app>/`.
4. **Gallery:** `node <this-skill>/scripts/gallery.mjs design/references` writes `design/references/index.html`. Tell the user to open it, mark the ones they like with Keep and paste back the copied list. Save their answer as `design/references/PICKS.md`. For app screens, an annotated gallery with a note and a pattern tag per screen is even better (the library's `heyreel/app-references/index.html` is the model).
5. **Analysis:** read the slices of the picked sites (not just the full page) and write `design/references/ANALYSIS.md`: what they share, with numbers from `tokens.json`; the screen or section vocabulary; **what we take**; **what we leave and why**; and one or two **signatures** that come from this product, not from the references.
6. Add `design/references/**/*.jpg` and `*.png` to `.gitignore`: they are other companies' screens, for study only. Take principles and proportions; never copy their copy, logos, illustrations or signature assets.

## Step 3: direction

In DESIGN.md (template: `templates/DESIGN.md`), write the direction in one or two sentences plus the signatures. Choose type with `references/fonts.md` (the faces people now read as AI-made, and good alternatives). Then prove the picks before building for real: make a quick clickable prototype (a single HTML page, or a Claude artifact if the agent has them) of the main screen, with a switch for each open question (light or dark, where settings sit, how a picker shows, which type pairing), so the user sees every option against the others and chooses. Record the choices in DESIGN.md. The library's HeyReel `APP-DIRECTION.md` shows this step. Bold is fine; safe and average is the failure. For marketing pages, the `design-taste-frontend` run (inventory, draw a direction, section blueprints) is a good second source.

## Step 4: craft and motion (Emil Kowalski)

Load the `emil-design-eng` skill and decide every interaction rule for this product: easing curves, durations, what animates and what never does, press feedback, hover only on real pointers, enter and exit, focus, popovers, sheets and toasts. Write them as tokens (`--ease-out`, `--dur-press`, `--dur-ui`) and short rules.

## Step 5: the design sheet and the components

Build both together, in the project's own stack, so the sheet shows the real thing:

- **Tokens** in code: colours with roles, type scale, spacing, radii, borders, motion (CSS variables, a Tailwind theme, a React Native theme object, Flutter ThemeData).
- **Components** in the project's component folder: every part from `design/APP.md`, in every state (rest, hover, press, focus, disabled, loading, error, empty), plus the product's own pieces.
- **The sheet:** `design-system/index.html` (or a `/design-system` route that imports the real components) showing foundations, every component in every state, two or three key screens assembled from them, the motion rules live, and the numbered rules. What it must contain: `references/design-sheet.md`.
- **DESIGN.md:** direction, tokens table, rules, references used, exceptions.

Real content from the app, never lorem ipsum. In code, make raw colours and sizes impossible to use outside the tokens (a lint rule or a theme hook), as the library's school-tracker example does.

## Step 6: check with the skills

Run every check on the sheet and the components, fix what they find, and note any false positive in DESIGN.md:

1. `references/house-rules.md`: Part A must pass; Part B changes need a reason.
2. `design-taste-frontend`: `scripts/lint.mjs` on the source and `scripts/inspect.mjs <sheet>` at 1440, 768 and 390 (exit code 1 means not done).
3. `impeccable`: the detector (`scripts/impeccable detect`), then `critique` for a scored review and `audit` for accessibility and responsiveness.
4. `emil-design-eng`: review every interaction against the step 4 rules.
5. `web-design-guidelines`: accessibility and interface-guideline review of the component code.
6. `ux-copy` and `stop-slop` on all words in the UI.
7. Look at the screenshots yourself and fix the three worst problems. At most three rounds.

## Step 7: approval

Show the user the sheet (screenshots and the file path or URL), with three lines: the direction, which references it came from, what the checks found and fixed. Apply their changes to the sheet and components, not to pages. When they approve, add `Approved by <name> on <YYYY-MM-DD>.` to DESIGN.md's Status, and add to the project's CLAUDE.md or AGENTS.md:

> UI: follow DESIGN.md and design-system/. Read both before any UI change. New patterns go into the sheet first and need approval.

Never mark a sheet approved yourself.

## Build mode (an approved sheet exists)

- Read DESIGN.md and the sheet first. Use only its tokens and components.
- Need something new? Add it to the sheet and components first, show the user, then use it.
- After building a screen, screenshot it next to the sheet; run the step 6 checks on it.
- When the user corrects a design decision, update DESIGN.md and the sheet in the same task.

## Files in this skill

| File | What it is |
| --- | --- |
| `references/house-rules.md` | Part A: the AI tells (hard bans). Part B: defaults. Per-platform notes |
| `references/reference-study.md` | How to choose, capture and analyse references |
| `references/design-sheet.md` | What the sheet must show |
| `references/fonts.md` | AI-default fonts to avoid and good alternatives |
| `references/mobile.md` | The mobile path |
| `scripts/capture-refs.mjs` | Capture sites: screenshots, slices, computed styles |
| `scripts/gallery.mjs` | Gallery page to browse captures and mark picks |
| `templates/DESIGN.md` | DESIGN.md template |

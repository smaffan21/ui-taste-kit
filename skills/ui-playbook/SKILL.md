---
name: ui-playbook
description: The house process for any UI work, so nothing ships looking AI-made. Before building or restyling a website, landing page, app screen, dashboard, component or slide, check the project for an approved design sheet and follow it. If there is none, make one first: study real reference products, apply Emil Kowalski's design engineering rules, run the anti-slop checks, build a design sheet page, and get the user's approval. Works for websites, web apps, mobile apps, desktop apps and slides. Use whenever the user asks to build, design, redesign, restyle, polish or review any interface, or says something looks generic, sloppy, templated, AI-made or "vibe coded".
---

# UI playbook

The rule behind everything here: **no UI is built before there is an approved design sheet, and every UI after that is built from the sheet.** The sheet is what stops drift. It is made from real references, checked against Emil Kowalski's craft rules and the anti-slop rules, and approved by the user, so anything that follows it starts from taste instead of from the model's defaults.

**This is not one house style.** A phone app for parents, a trading dashboard, a game and a fashion site should look nothing alike. The only hard limits are the AI tells in Part A of `references/house-rules.md` (resting shadows, gradients, pills and badges everywhere, icons in tinted tiles, purple, the AI-default fonts, the template landing page). Inside those limits, experiment: the references and the user's taste decide the look, and each project gets its own sheet.

## Step 0: is there an approved sheet?

Look in the project for `DESIGN.md` and a design sheet page (usually `design-system/index.html`).

- **Approved sheet exists** (DESIGN.md has a line `Approved by ... on <date>`): go to **Build mode** at the bottom. Do not redesign, do not re-run the study.
- **Sheet exists but not approved:** finish step 7 (show it, get approval) before building pages.
- **No sheet:** run steps 1 to 7. Tell the user in one line that you are making the design sheet first and why.
- **A tiny fix in a project with no sheet** (a typo, one spacing bug): just do it, following `references/house-rules.md`. Offer the sheet afterwards; never block a small fix on it.

## Step 1: brief

Write five lines in `design/BRIEF.md`:

1. What the product is, in one plain sentence.
2. Who uses it and in what situation.
3. The one job this surface must do (sign up, find a record, compare plans).
4. What only this product has: its name and what it means, its real numbers, its materials, its constraint. This is what keeps the design from being generic.
5. Surface type and platform: **persuade** (marketing, landing), **operate** (app, dashboard, settings), **read** (docs, blog) or **experience** (portfolio, showcase), and web, mobile (iOS, Android, React Native, Flutter), desktop or slides. It changes which references you look for and what the sheet shows. For mobile, follow `references/mobile.md` alongside this file.

Ask the user only for what you cannot infer, and ask once: "Any sites or apps whose look you like for this?" Their answer goes straight into step 2.

## Step 2: references

Never design from imagination. Find 6 to 15 real, well-made products to learn from. Full method: `references/reference-study.md`.

- **Same category:** the best products doing the same job (for a habit tracker, the best habit trackers).
- **Same audience, different category:** what these users already find polished.
- **Taste anchors:** 2 or 3 sites known for craft in this surface type. Persuade: Linear, Stripe, Vercel, Raycast, Arc, Family. Operate: Linear app, Notion, Height, Attio, Vercel dashboard. Read: Stripe docs, Tailwind docs. Galleries for discovery: godly.website, One Page Love, Awwwards, siteinspire, Land-book, and Mobbin for app screens.
- Any site the user named comes first.

Capture them (desktop 1440 and mobile 390, screen-by-screen slices and computed styles):

```
node <this-skill>/scripts/capture-refs.mjs design/references <url> <url> ...
```

Read the slices, not just the full-page image. Then write `design/references/ANALYSIS.md` with four parts: what the references share (numbers from `tokens.json`: heading sizes, weights, tracking, radii, colours), the section or screen vocabulary they use, **what we take**, and **what we leave and why**. `examples/refrain/references/ANALYSIS.md` in the kit is the model to copy.

Screenshots are third-party material: add `design/references/**/*.jpg` to `.gitignore`. Take principles, proportions and patterns. Never copy their copy, logos, illustrations or signature assets.

Show the user 3 to 5 of the strongest captures with one line each on what you want to take, and let them react before you commit to a direction.

## Step 3: direction

Write the direction in DESIGN.md as one or two sentences plus one or two **signatures**: specific, ownable moves that come from the product itself (Refrain: a red pen that strikes out bad names, a yellow marker on the word that matters). A direction is not "clean and modern".

Choose type with `references/fonts.md`: it lists the faces people now read as AI-made and good alternatives.

Try two or three directions as quick screens before committing when the brief is open; show them side by side and let the user pick. Bold is fine. Safe and average is the failure mode.

For marketing pages, the `design-taste-frontend` skill's run (inventory, draw a direction, its section blueprints) is a good second source of directions and type and palette pairings; use it alongside the references, not instead of them.

## Step 4: Emil's rules (craft and motion)

Load the `emil-design-eng` skill and decide, for the sheet, every interaction rule it covers: easing curves, durations, what animates and what never does, press feedback, hover only on real pointers, enter and exit, focus rings, how popovers and toasts behave. Write the decisions into the sheet's Motion and Interaction section as tokens (`--ease-out`, `--dur-press`, `--dur-ui`) and short rules. Defaults if nothing better comes up: strong ease-out, 150 to 250 ms for UI, buttons scale to 0.97 on press, never `transition: all`, never ease-in on entering elements, respect `prefers-reduced-motion`.

## Step 5: anti-slop

Run all three layers on the draft sheet and fix what they find:

1. **House rules:** `references/house-rules.md`. Part A (the AI tells) must pass. Part B is defaults: break one if the design needs it, and note why in DESIGN.md.
2. **design-taste-frontend gate:** its `scripts/lint.mjs` on the source and `scripts/inspect.mjs <file-or-url>` in a real browser at 1440/768/390. Exit code 1 means not done.
3. **Impeccable:** its detector (`<impeccable-skill>/scripts/impeccable detect`, see that skill) and `critique` for a scored review.

A finding that is a false positive for this design gets a one-line note in DESIGN.md, not silence.

Copy on the sheet is real copy, run through `stop-slop` (no "Unlock", "Seamless", "Elevate", no not-X-but-Y lines). Standard UI pieces (cookie banners, sign-in, errors, empty states, confirmations) use the wording people know from well-known products; `ux-copy` helps.

## Step 6: build the design sheet

The sheet is a real HTML page in the project, `design-system/index.html` with `design-system/tokens.css` (or `system.css`), plus `DESIGN.md`. What it must contain: `references/design-sheet.md`. In short:

- Foundations: colour tokens with their roles, the type scale with real sample lines, spacing steps, radii, borders, the one rule for depth, icons (one set, one stroke).
- Components in every state: buttons (primary, secondary, quiet; hover, press, focus, disabled, loading), inputs and forms with errors, cards and list rows, navigation, tabs, badges and status, tables if the product has data, modals, toasts, empty, loading and error states.
- The product's own pieces (the thing only this product has), built for real.
- Page patterns: two or three key screens or sections assembled from the parts above.
- Motion and interaction rules from step 4, shown live where possible.
- Rules: the do and don't list for this product, numbered, short.

Use real content from the brief, never lorem ipsum. Placeholders that must not ship get a dashed outline. Template: `templates/DESIGN.md`. Worked examples in the kit: `examples/refrain/` (a marketing site and web tool) and `examples/school-tracker-mobile/` (a React Native phone app). Open their sheets in a browser. Learn the process from them, not the look: your product gets its own.

## Step 7: look, fix, approve

1. Screenshot the sheet at 1440 and 390 (`inspect.mjs` does this). Read the screenshots yourself. Fix the three worst problems. At most three rounds.
2. Show the user the screenshots and the file path, with two or three lines on the direction and what came from which reference.
3. Ask for approval or changes. Apply changes to the sheet, not to pages.
4. When the user approves, add to DESIGN.md's Status: `Approved by <name> on <YYYY-MM-DD>.` Then add this line to the project's `CLAUDE.md` or `AGENTS.md` (create it if missing):

   > UI: follow DESIGN.md and design-system/. Read both before any UI change. New patterns go into the sheet first and need approval.

Never mark a sheet approved yourself.

## Build mode (an approved sheet exists)

- Read DESIGN.md and the sheet before writing UI. Use its tokens and components; no new colours, font sizes, radii, shadows or one-off components.
- Need something the sheet does not have? Add it to the sheet first, in the same style, show the user, then use it. Small and obvious additions (a new icon from the same set) can go in with a note.
- After building, screenshot the page at 1440 and 390 next to the sheet and check they look like one product. Run the step 5 checks on the new page.
- When the user corrects a design decision, update DESIGN.md and the sheet in the same task so the next page gets it right.

## Where the other skills fit

| Skill | Use it for |
| --- | --- |
| `emil-design-eng` | Step 4, and any animation or interaction question |
| `design-taste-frontend` | Step 3 directions for marketing pages; step 5 lint and browser gate |
| `impeccable` | Step 5 detector and critique; `polish`, `audit`, `harden` before shipping; `document` to write DESIGN.md from an existing codebase |
| `frontend-design` | General guidance when building the pages |
| `web-design-guidelines` | Accessibility and interface-guideline review of finished code |
| `ux-copy`, `stop-slop` | Interface copy and any prose on the page |

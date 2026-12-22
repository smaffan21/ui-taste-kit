# ui-taste-kit

A setup for AI coding agents (Claude Code, Codex, Cursor and others) so the interfaces they build stop looking AI-generated.

It installs one process that every UI task goes through:

1. **Look for an approved design sheet** in the project. If there is one, build only from it.
2. If not, **write a short brief** and **study real reference products** (the best ones in the same category), with a script that captures their pages and measures their type, colour and spacing.
3. **Apply Emil Kowalski's design engineering rules** for interaction and motion.
4. **Run the anti-slop checks**: a list of the patterns that give AI-made UI away (resting shadows, gradients, pills everywhere, icons in tinted tiles, purple, the default AI fonts, the template landing page), plus two automated checkers that render the page in a real browser.
5. **Build a design sheet**: one HTML page in the project with every colour, type size, component and key screen, made from real content.
6. **You approve it.** From then on every screen is assembled from the sheet, so it all looks like one product and none of it falls back to the model's defaults.

It is not one house style. Each product gets its own sheet from its own references, and the agents are told to experiment: a phone app, a dashboard and a marketing site should look nothing alike. Only the AI tells are banned.

## Install

Clone this repo, open your agent in the folder, and say:

> Read SETUP.md and set this up for me globally.

Or do it yourself: `node install.mjs` (Node 18+; Node 22 and Chrome for the browser checks).

## What's inside

| Path | What it is |
| --- | --- |
| `skills/ui-playbook/` | The process. `SKILL.md` is the run; `references/` holds the house rules, the reference-study method, what a design sheet contains, the font guide and the mobile path; `scripts/capture-refs.mjs` captures reference sites; `templates/DESIGN.md` |
| `skills/emil-design-eng/` | Emil Kowalski's design engineering rules (MIT) |
| `skills/design-taste-frontend/` | tasteskill: art direction library, lint and real-browser inspector (MIT, Leonxlnx) |
| `skills/impeccable/` | Impeccable: design commands, detector and critique (Apache 2.0, Paul Bakaus) |
| `skills/frontend-design/` | Anthropic's frontend design skill (Apache 2.0) |
| `skills/web-design-guidelines/` | Vercel's interface guidelines review (MIT) |
| `skills/ux-copy/`, `skills/stop-slop/` | Interface copy and anti-AI writing (Apache 2.0, MIT) |
| `examples/refrain/` | A finished run for a web product: the reference study of 42 sites, the design sheet (open `design-system/index.html`) and its DESIGN.md |
| `examples/school-tracker-mobile/` | A finished run for a React Native phone app: the design sheet (`design-system.html`), its tokens package and the UX rules |
| `global/RULES.md` | The short block the installer adds to each agent's global instructions |
| `install.mjs` | Installer for Claude Code and Codex; `SETUP.md` covers other agents |

Learn the process from the examples, not their look. One note: Refrain's display font (Bricolage Grotesque) has since become one of the faces people call AI-made; `references/fonts.md` has the current list and better options.

## Updating

`git pull`, then `node install.mjs` again. It replaces its own rules block and backs up any skill folder it overwrites.

Third-party skills keep their own licences; see `THIRD_PARTY.md`.

# ui-taste-kit

A setup for AI coding agents (Claude Code, Codex, Cursor and others) so the interfaces they build stop looking AI-generated.

It installs **ui-unslopper** (also public on its own at https://github.com/smaffan21/ui-unslopper), one skill with three modes (Strategy, Build, Refine). Every run follows the same order: inspect what is there, write a plan you approve, do only what the plan says, check the result, report. The Build mode, which sets up an app's design, goes like this:

1. **Look for an approved design sheet** in the project. If there is one, build only from it.
2. If not, **understand the app**: what it is, who it is for, its stack, every screen, what it looks like today, the components it needs.
3. **Build a references folder**: capture 10 to 40 real products (screenshots plus their measured fonts, sizes and colours), and open a gallery where you mark the ones you like.
4. **Write the analysis**: what the references share, what to take, what to leave, and the signature moves that belong to this product.
5. **Apply Emil Kowalski's rules** for interaction and motion.
6. **Build the design sheet and the components** in the app's own stack.
7. **Check everything with the design skills**: the anti-slop rules (resting shadows, gradients, pills everywhere, icons in tinted tiles, purple, the AI-default fonts, the template landing page), two checkers that render the page in a real browser, an accessibility and interface review, and a copy pass.
8. **You approve the sheet.** From then on every screen is built from it, so it all looks like one product and none of it falls back to the model's defaults.

It is not one house style. Each product gets its own sheet from its own references, and the agents are told to experiment: a phone app, a dashboard and a marketing site should look nothing alike. Only the AI tells are banned.

## Install

Clone this repo, open your agent in the folder, and say:

> Read SETUP.md and set this up for me globally.

It installs the skills and global rules, then asks which app to start on and runs the process above on it, stopping for you to pick references and to approve the sheet.

Or do it yourself: `node install.mjs` (Node 18+; Node 22 and Chrome for the browser checks).

## What's inside

| Path | What it is |
| --- | --- |
| `skills/ui-unslopper/` | The skill. `SKILL.md` is the run order and picks the mode; `modes/` holds Strategy, Build and Refine; `references/` holds the house rules, the reference-study method, what a design sheet contains, the font guide and the mobile path; `scripts/capture-refs.mjs` captures reference sites and `scripts/gallery.mjs` turns them into a page to pick from; `templates/` holds the DESIGN.md and plan templates |
| `skills/emil-design-eng/` | Emil Kowalski's design engineering rules (MIT) |
| `skills/design-taste-frontend/` | tasteskill: art direction library, lint and real-browser inspector (MIT, Leonxlnx) |
| `skills/impeccable/` | Impeccable: design commands, detector and critique (Apache 2.0, Paul Bakaus) |
| `skills/frontend-design/` | Anthropic's frontend design skill (Apache 2.0) |
| `skills/web-design-guidelines/` | Vercel's interface guidelines review (MIT) |
| `skills/ux-copy/`, `skills/stop-slop/` | Interface copy and anti-AI writing (Apache 2.0, MIT) |
| `library/` | Past reference studies and design sheets from real products: HeyReel (59 annotated app screens from 15 creation apps, 98 marketing sites), Notch (desktop app sheet, website reference spec), YC Ready (54 sites), Refrain, a React Native phone app, Socia. `library/README.md` says what each holds |
| `global/RULES.md` | The short block the installer adds to each agent's global instructions |
| `install.mjs` | Installer for Claude Code and Codex; `SETUP.md` covers other agents |

The library is proof of the flow and a sense of the bar to aim for: what the references looked like, what got picked, the prototype the picks were tried in, and the design system at the end, for products like HeyReel, Notch and Refrain. Reuse a study directly only if your app is close to one. Learn the process from it, not its look. A few older choices in it (Bricolage Grotesque in Refrain, Instrument Serif and glowing gradient buttons in HeyReel) are now on the AI-tell list; `library/README.md` flags them.

The library holds screenshots of other companies' sites and apps for private study only. Keep this repo private.

## Updating

`git pull`, then `node install.mjs` again. It replaces its own rules block and backs up any skill folder it overwrites.

Third-party skills keep their own licences; see `THIRD_PARTY.md`.

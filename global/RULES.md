## UI work (ui-taste-kit)

Before building, redesigning or restyling any interface (website, web app, mobile app, desktop app, slides), follow the ui-playbook skill: `{{SKILLS}}/ui-playbook/SKILL.md`.

1. If the project has an approved design sheet (DESIGN.md with an "Approved by" line, plus `design-system/`), build only from it. New patterns go into the sheet first.
2. If it has none, set the design up before building pages: understand the app, build `design/references/` from real products (see `{{KIT}}/library/` for how past products did it; reuse a study only if the app is close), write the analysis, build the design sheet and the component library, check them with the design skills (`emil-design-eng`, `design-taste-frontend`, `impeccable`, `web-design-guidelines`), then get the user's approval. Never mark a sheet approved yourself.
3. Never ship the AI tells: resting shadows, gradients and glows, pills or badges everywhere, icons in tinted circles or squircles, purple or indigo accents, emoji in UI, eyebrow labels, the template landing page, invented proof, and the AI-default fonts as the identity face (Inter, Geist, Space Grotesk, Instrument Serif, Bricolage Grotesque, Fraunces; see `{{SKILLS}}/ui-playbook/references/fonts.md`).
4. Everything else is open. Each product gets its own look from its references and the user's taste; experiment per product and platform.
5. A one-line fix in a project with no sheet does not need the whole process: fix it within the rules above.

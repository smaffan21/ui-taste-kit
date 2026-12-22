## UI work (ui-taste-kit)

For any interface work (website, web app, mobile app, desktop app, dashboard, slides), use the ui-unslopper skill: `{{SKILLS}}/ui-unslopper/SKILL.md`. It picks a mode (Strategy, Build or Refine) and runs it in a fixed order: inspect, a written plan the user approves, only the work in the plan, checks, a report.

1. If the project has an approved design sheet (DESIGN.md with an "Approved by" line, plus `design-system/`), build only from it. New patterns go into the sheet first.
2. If it has none, set the design up before building pages (Build mode): understand the app, build `design/references/` from real products (see `{{KIT}}/library/` for how past products did it; reuse a study only if the app is close), prototype the picks, build the design sheet and components, check them with the design skills, then get the user's approval. Never mark a sheet approved yourself.
3. Never ship the AI tells: resting shadows, gradients and glows, pills or badges everywhere, icons in tinted circles or squircles, purple or indigo accents, emoji in UI, eyebrow labels, the template landing page, invented proof, and the AI-default fonts as the identity face (Inter, Geist, Space Grotesk, Instrument Serif, Bricolage Grotesque, Fraunces; see `{{SKILLS}}/ui-unslopper/references/fonts.md`).
4. Everything else is open. Each product gets its own look from its references and the user's taste; experiment per product and platform.
5. A one-line fix does not need a full run: fix it within the rules above.

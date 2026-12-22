# Library

Real reference studies and design sheets from products built with this process, December 2026. Use them two ways:

- **As a head start.** If the new app is close to one of these (same category, same audience, same platform), reuse its site list, its picks and its analysis instead of starting from nothing, then add references of your own.
- **As the model of what each step produces.** A references folder with a gallery, a written analysis with numbers, a direction with signatures, a design sheet, a DESIGN.md.

Copy the process and the thinking, not the look: every new product gets its own. Two older choices here are now on the AI-tell list (see the notes in the table); don't carry them over.

Screenshots of other companies' sites and apps are kept here only for private study. Capture galleries hold the first screen of each site (desktop and mobile); `sites.json` lists the URLs, so `capture-refs.mjs` can recapture full pages.

Open a gallery or sheet by serving this folder (`npx serve library` or `python -m http.server --directory library`) and opening the path in a browser.

| Folder | Product and platform | What's in it | Note |
| --- | --- | --- | --- |
| `heyreel/` | HeyReel: a web app and marketing site that turns a screen recording into a filmed-laptop reel | `app-references/`: 59 annotated screens from 15 creation apps (Cap, Captions, Descript, ElevenLabs, HeyGen, Higgsfield, Kling, Krea, Runway and more) with a picker page filtered by pattern (composers, presets, popovers, onboarding, credits, sign-in). `APP-DIRECTION.md`: the direction locked from those picks. `site-references/`: 98 marketing sites in six groups with a gallery and the owner's approved picks; `site-research/`: the written study per group and the combined brief | The annotated app picker is the best model for app references. Its brand uses Instrument Serif and glowing gradient buttons; both are now AI tells |
| `notch-app/` | Notch: a desktop app (Electron) for scripts, recording and meeting recaps | `DESIGN_GUIDE.md` and a full screenshot of its design sheet (every token, button, control, card and page pattern in dark and light) | A Raycast-like quiet desktop tool. Fonts are licensed and not included |
| `notch-website/` | Notch's marketing site | `REFERENCE_SPEC.md` (a reference site measured to the pixel), the bento and feature-card plans, and the picked references for the bento and help centre | Shows how to measure a single reference precisely |
| `ycready/` | YC Ready: a web tool and paid reports for people applying to Y Combinator | `references/`: 54 sites in seven groups (YC itself, accelerators, competing prep tools, investor tools, products with verified revenue, checkout flows, YC company sites) with a gallery and a README of why each group matters; the brand guide | A study that mixes design with "what sells" (revenue per product) |
| `refrain/` | Refrain: a web tool that names products without AI-sounding names | `references/ANALYSIS.md` (42 sites by one maker, measured), the full design sheet (`design-system/index.html` and feature pages) and DESIGN.md | The cleanest end-to-end example of the process. Its display font, Bricolage Grotesque, is now an AI tell |
| `school-tracker-mobile/` | A React Native and Expo phone app for parents | The mobile design sheet (`design-system.html`), the tokens package with contrast tests, and `UX.md` (how the app behaves) | The model for mobile: tokens enforced in code, "what we never do" table |
| `socia-website/` | Socia's marketing site (events and AI workshops for companies) | `DESIGN.md`: the rules that came out of many rounds of owner feedback | A good list of corrections to learn from |

# Top workflow illustrations

Implemented 21 September 2026 in the existing `workflow-1` through `workflow-4` media slots. The four illustrations borrow the connected-diagram and small-output approach of the Fantom reference, using Notch's own workflow and fictional Q2 content.

| Card | Visual | Motion |
| --- | --- | --- |
| Prepare | Notes, PDF and DOCX converge into Writer and a script excerpt | Restrained highlights travel along the connections |
| Present | A script excerpt paired with a speech waveform | Words darken; the waveform and words pause and resume together |
| Record | Screen, Window, Area and Camera cycle as the visual source; microphone and system audio stay separate | Every 3.2 seconds, one continuous upper connection glides to the next input over 700 ms with eased motion, including Camera back to Screen |
| Recap | A conversation branches into a summary, decision and open next step | The three output rows gain emphasis in sequence; follow-ups remain open |

## Ownership and constraints

- `src/workflow-demos.ts` owns server-rendered markup and the visibility/playback controller. `src/workflow-demos.css` owns the vector connections, layout and restrained animation. `src/content/workflows.ts` owns all six locales, including accessible descriptions.
- `src/site.ts` inserts the illustrations; `src/client.ts` initializes them. Preserve the established 282:300.8 slot ratio, textures, four/two/one-column breakpoints and surrounding copy. The four backgrounds use 0.58 texture opacity and 1.3 saturation, with stronger connection strokes and opaque foregrounds for readability.
- `--wf-accent: #0094e6` supplies the shared blue for icons, waveform bars, active source tiles and travelling highlights. Static connections and small tinted surfaces use softer variants; body text stays neutral.
- These are decorative HTML/CSS/SVG illustrations, with no Remotion dependency, interactive fake controls, microphone/camera acquisition, AI requests or recording APIs. Each illustration exposes one localized image description; the visual scene is hidden from assistive technology.
- Motion suspends offscreen and in hidden documents. Reduced motion uses static, fully visible output rows, a partially read script and the Screen source; no animation remains active. A shared frame loop advances Present and Record independently, only accumulating time for visible cards. Source selection updates only when its index changes. The Record connection interpolates its start and first control point together, keeping the recording endpoint fixed; path attributes update only while the position changes.
- Container-relative type and geometry scale together. Keep the localized Present excerpt short enough to retain a gap above the waveform at narrow card widths; a long German compound word previously caused overlap.

## Verification

- Inspected each card in the live Chrome preview while building it sequentially.
- Checked all six locales at 320, 1024 and 1440 px: no horizontal page overflow or content outside the illustration slots. Corrected the German excerpt and rechecked its text/waveform gap at 320 and 1440 px. Visually inspected French phone layouts at 390 px.
- Sampled a complete Present cycle: words advance while the waveform runs, hold while it pauses, then resume together. All four slots had zero running animations offscreen; reduced motion produced zero animations in all four slots. Browser error log was empty.
- `npm run verify` passed both TypeScript checks, ESLint, all 28 existing tests and the 12-page static build.
- Saturation/source-cycle refinement: visually checked the richer backgrounds at desktop and 390 px phone widths. Sampled Screen → Window → Area → Camera → Screen and verified matching connection paths, including Record continuing while Present is offscreen. Reduced motion returns to Screen with one connection and zero running animations. The full verification gate passed again.
- Smooth-motion/blue refinement: sampled a complete cycle at 50 ms intervals in the live preview. Every source transition had 15 distinct positions, including the return sweep; the wire and travelling highlight paths matched throughout. Computed icon and highlight colors were exactly `rgb(0, 148, 230)`. Visually checked desktop and normal preview layouts; reduced motion reset to the Screen path with zero running animations. `npm run verify` passed again (28 tests).

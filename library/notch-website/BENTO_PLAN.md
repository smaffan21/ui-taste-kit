# Supporting bento direction

22 September 2026. Current implementation follows the owner's requested interactive revision. Preserve the opening four workflow cards, scrolling demos and six-role black section.

## Current cards

Keep the existing narrow/wide, wide/narrow geometry, short copy above one dominant upright illustration, and the website's blue texture. `src/bento.ts`, `src/bento.css` and the six-language `src/content/bento.ts` catalog own these cards.

| Position | Heading and copy | Visual and interaction | Purpose |
| --- | --- | --- | --- |
| 1 — narrow | **Present in your language.** Voice following in English, German, Spanish, French, Italian, Portuguese and Arabic. | Seven selectable language names with circular flags around a dotted globe. The active name and flag brighten without an underline; retain a keyboard-only focus outline. A blue marker advances clockwise during autoplay and takes the shortest circular path on manual selection; the central greeting and prepared script example change together. Autoplay every 2.8 seconds when idle. Hover, click/tap or keyboard selection takes control. | Show the supported voice-following languages. |
| 2 — wide | **Your script. Just for you.** Keep your talking points out of screen captures. | One aligned meeting scene with a light Notch teleprompter and continuously scrolling script present only to the left of a draggable divider. Labels: Visible to you / Invisible to others. Match the owner’s Cluely handle reference: a 2px charcoal divider, 44px matching circle and two white opposing chevrons, without a white border or arrow shafts. First visibility triggers a small right/left/centre sweep, then the visitor controls it. | Explain script privacy during screen sharing. |
| 3 — wide | **Alongside your meeting apps.** Keep Notch beside the calls and presentations you already run. | Select Zoom, Google Meet, Teams or Loom using the old site’s unchanged logos. Distinct layouts show a Zoom gallery, Meet speaker/self-view, Teams toolbar/chat sidebar and Loom recording inside Chrome, with its pinned extension icon and in-page recorder/camera bubble. A light Notch teleprompter with toolbar and continuously scrolling text remains above the window without obscuring it. Fade between stationary screens every 3.6 seconds when idle; a single selection highlight slides between app icons. | Demonstrate Notch's floating overlay beside existing meeting tools. |
| 4 — narrow | **Voice following, on your device.** The speech recognition that follows your script runs on your computer. | Dotted laptop containing a continuously repeating waveform. | Explain local speech processing, distinct from the earlier voice-following demo. |

Deep links remain `#fits-your-work`, `#your-language`, `#private-script`, `#meeting-apps` and `#local-voice`. Position-based media slots 3 and 4 now refer to meeting apps and local voice respectively.

## Example scripts

The meeting-app bento uses **Aditya (You)** as the self-view and **Sabina** as the other participant in Google Meet. Zoom and Teams retain **Adam (You)** and **Jerry**; Loom’s presenter camera is Adam. Localise “You” in all six locales. These are fictional sample participants.

Cards 2 and 3 use short, spoken examples from a fictional product walkthrough rather than presentation advice. Card 2 demonstrates a sales demo: “Here’s your team’s dashboard. Let’s open a project.” Card 3 demonstrates customer onboarding: “Invite your team. Assign your first task.” These are presenter scripts, not claims that Notch provides project management. `script` and `meetingScript` in `src/content/bento.ts` own all six translations. The localized examples continue with task ownership and project setup so both teleprompters have enough content to scroll. Both teleprompters retain the first feature card’s light surface, toolbar and faded script edges, rendered at 90% of their original size. Base text is 17px (15px at narrower widths), scaled together with the controls. `src/bento-prompter.ts` owns the shared markup; two identical text copies allow a seamless 14-second loop.

## Interaction contract

- `src/bento-cycle.ts` owns automatic cycling and a fresh full dwell after interaction. Pause while the card is hovered, a selector has keyboard-visible focus, the artwork is offscreen, the tab is hidden or reduced motion is enabled. Pointer clicks must not leave autoplay stuck after the pointer exits. Unchanged visibility updates must not reset the dwell. Resuming must not immediately jump past a manual selection.
- Language/app selectors are actual buttons with selected states and visible focus. Arrow keys, Home and End move selection; touch/click works without hover. Never add animation pause/play or replay controls; this is an explicit owner rule. Keyboard focus/card hover holds the current selection; pointer exit restarts a full dwell after a mouse selection.
- Reduced motion disables automatic cycling and transitions while keeping manual selections usable. The server-rendered state is complete before JavaScript.
- Language examples are prepared copy, not live translation. Start from the page's locale; exploring another language does not change the website locale.
- `src/bento-app-motion.ts` owns screen switching and the shared icon-selection highlight. Keep the outgoing screen fully opaque underneath one 320ms incoming fade. During rapid selection, finish the current fade and use only the latest requested destination; never stack multiple translucent incoming screens or change their position/scale. The highlight uses measured button geometry and follows resize/font changes.
- The meeting-app scene (`src/bento-apps.ts`) keeps four recognisable platform layouts abstract: fictional participants, simple content shapes and decorative controls. Notch follows the light surface, compact close/camera/microphone/settings toolbar and centered script of the first scrolling feature demo. Keep the pill persistent and above the platform frame when scenes change. Platform chrome is the owner-requested exception to conceptual-only bento artwork.
- Privacy uses a native range (0–100) with localized name/value text, pointer/touch dragging, arrow keys and Home/End. The selected/focused handle mixes its charcoal fill with 10% white, without an extra outline ring. After user takeover, the divider and both reveal clips share a short 90ms easing so dragging feels smooth while the native input remains responsive. Reduced motion keeps direct positioning. `src/bento-privacy.ts` owns its one-time 2.45-second 50 → 72 → 28 → 50 introduction, without added easing. Pause it offscreen or in a hidden tab; reduced motion skips it. Pointer/focus/input cancels the introduction permanently so it cannot fight user control. On re-entry, retain the completed or user-selected position. Clip only the teleprompter and side labels; use one unchanged meeting background so both views remain aligned. Retain the visible platform/app limitation below the artwork.
- HTML/CSS/SVG and a small controller implement the interactions. Do not add a Remotion player simply to change selected states. Scripts and the local waveform repeat continuously while visible, pause offscreen/in hidden tabs, and remain static for reduced motion.
- Keep interactive controls out of `aria-hidden` containers and image roles. Localize descriptions and control labels across all six locales. Tests in `tests/bento.test.ts` cover timing, wraparound and independent pause conditions.

## References and owner decisions

Live references inspected 22 September 2026:

| Reference | Useful treatment | Application |
| --- | --- | --- |
| [Vowen](https://vowen.ai/) | A prominent shield in the small privacy card, with generous space. | Reference for restrained privacy hierarchy; the later owner-supplied Cluely comparison replaces the shield execution. |
| [Wispr Flow](https://wisprflow.ai/) | One language example at a time, emphasizing changing words. | Large changing greeting with prepared sample and six supported choices. |
| [Cluely](https://cluely.com/#undetectability) | A direct visible-to-you / invisible-to-others comparison. | The owner supplied screenshots and explicitly requested the draggable comparison on 22 September. Adapt it to a meeting with/without Notch; retain the app/platform limitation rather than borrowing universal invisibility claims. |
| Old Notch website | `../notch-site/src/pages/notch/components/Walkthrough.tsx` supports clicking/hovering app choices and automatically changes the background while keeping Notch above it. | Reuse that interaction relationship with the current blue styling and much simpler app scenes. |

Earlier reference screenshots remain in `docs/references/bento/`; they are design references outside the public build, not capability evidence. The size/theme card, manual pause/resume topic, tilted/two-screen privacy design, and subsequent one-slide/chart privacy execution were rejected. Do not restore them. The owner's latest request supersedes the previous static-language, static-apps, privacy fade and script/shield view-switch decisions. A draggable comparison within one aligned scene is now explicitly requested; the older rejected design used separate screens.

## Claim boundaries

- **Languages:** desktop `models.json` lists six voice models. English is bundled; others need a one-time download. Website cycling does not imply automatic language switching/detection in the product, live translation, or universal language coverage across features.
- **Screen privacy:** superseded for SEO pages by the owner decision of 1 November 2026 (`docs/SEO_FACTS.md`: hidden from all screen sharing); this homepage card still carries the older wording until it is updated. Earlier rule: keep “Protection varies by app and operating system” visible, linking to `/help/getting-started#next`. Desktop `src/main/main.ts` applies content protection subject to preference/entitlement. Do not promise universal invisibility.
- **Meeting apps:** floating-window behavior (`setAlwaysOnTop` / workspace handling in desktop `src/main/main.ts`) is the basis. The old site’s `Walkthrough.tsx` supplies the Zoom, Google Meet, Teams and Loom presentation references; this card demonstrates a floating window alongside them, not meeting detection. Logos show use alongside these apps, not native integrations, endorsement, new capture support or meeting detection as a second feature story.
- **Local speech:** limited to teleprompter recognition (`src/renderer/audio/AudioEngine.ts`). Cloud transcription, captions and AI have separate processing boundaries. Retain `/privacy-and-data`; do not call the entire app offline.

Opening four: workday journey. Scrolling four: capability demonstrations. Bento: language, privacy and setup questions left unanswered. Black section: recognizable professional roles and their work.

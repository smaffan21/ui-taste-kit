# HeyReel app: design direction

Locked on 11 December 2026 from the owner's picks on the reference board (59 screens from 15 creation apps, in `docs/ui-references/`). This is the brief for the logged-in app; `docs/PRODUCT-PLAN.md` says what it does, this says how it should look and feel.

The app is prototyped as a Claude artifact first, to try ideas cheaply, before anything is built on the website stack. It starts from the website's look (Inter, ink on white, the pale sky, pill buttons) but isn't bound to it. The first version (11 December 2026) is at https://claude.ai/artifact/6HSLp9BY8Gccipnj1UvBWW (private to the owner): sign-in, your reels, the composer with every picker, ordering, a reel's page, a live design system page, and a Variants switch for each decision below.

## Direction

| Question | Decision |
|---|---|
| Light or dark | A light app, with a dark stage around the preview so footage looks its best. |
| Where the settings sit | A composer: drop the recording, picture tiles for camera, room, moment and format above it, and one optional line about the reel (feeds the voiceover script). The live preview takes over the middle once a file is in. |
| How camera presets show | A still frame that plays its move on hover (a tap on a phone). |
| What frames the app | A top bar only, no sidebar. |
| How small settings look | Label-over-value tiles: a small label, the current value large, opening a picker. |

The prototype also carries the other answers as switchable variants, so each choice can be seen against the alternatives before it's final.

## Brand (11 December 2026)

The idea: HeyReel is a phone pointed at your laptop. "Filmed, not animated."

- **Mark:** a 9:16 frame tilted 6° like a phone in a hand, with the recording dot on its corner; the wordmark "heyreel" in lowercase. The dot is the only coloured part of the logo. Never straighten or recolour the frame.
- **Type:** Instrument Sans for everything you read and press (400 body, 500 labels, 600 values and buttons, 650 titles, tight tracking on titles). Instrument Serif, regular only, for the few big moments: sign-in, empty states, confirmations. Never two faces in one sentence.
- **Colour:** the website's sky and clouds sit behind every page (fading to white), with tiles and panels as white cards on top. Brand orange `#ff5a2e`, a camera's recording light, is the action colour: primary buttons as a warm gradient (`#ff7a45` to `#e0391a`) with a top highlight, a sheen on hover, a soft orange glow and a 1 px press; also what is chosen (rings, toggles) and what is live (progress, a step in progress). Ink `#101114` carries the words; stage `#0b0c0f` surrounds footage. Status is a dot and a word, never a badge.
- **Voice:** plain, short, on the founder's side; about their app and their reel, never "AI" or "cutting-edge".
- **Imagery:** only our own footage. A reel shown on its own sits on the clouds with a thin light outline and the faintest shadow (sign-in, empty states). No stock or generated photos; GPT Image is for ideation only.
- **No pills or eyebrows:** no badges, tags or small labels above headings; every line on screen is written for the customer (no internal notes).
- **Copy the references:** where a kept reference already solves a screen (Cap's and Pika's sign-in, Captions' upload), follow it rather than inventing a new pattern.
- **Motion:** strong ease-out (`cubic-bezier(.23,1,.32,1)`) for entrances, quicker exits, presses at 97%, under 300 ms in the interface, popovers growing from their button, sliding pills on segmented controls, values that blur-swap when they change, view transitions when the preview changes, hover effects only on devices that hover, reduced motion respected.

The live brand page is in the prototype (Brand in the top bar); its source is `prototype/index.html`.

## What to borrow (kept)

- **Camera presets on one scene** (Pika camera framing and angles, Higgsfield movement grid): every tile shows the same scene, so only the camera changes. In the app the tiles show the customer's own recording on each angle.
- **One action on hover** (Higgsfield): the move plays and a "Use" button appears; the grid stays calm.
- **Rooms as pictures with a name and one line** (Pika locations).
- **Results as 9:16 reels** (Captions styles).
- **Label-over-value tiles** (Krea), **one popover for all output settings** (Kling), **ratio buttons that draw their shape** (Runway).
- **Simple and Advanced** (Suno): the editor starts simple; script, voice, captions and music fold out.
- **Settings beside your finished reels** (Suno create).
- **Upload first, and nothing to press until a file is in** (Captions). The upload must be the most obvious thing on the screen.
- **Empty library that says what to do next** (Cap), made more intuitive: never an empty heading.
- **Clean animated skeletons wherever data loads** (Higgsfield): the final layout in flat blocks with a gentle pulse, no layout shift when data lands.
- **A light frame with credits and jobs** (Pika explore), **plan and credits in plain view, good top buttons** (Submagic home), minus the empty Projects section.
- **Confirmations that feel alive** (Opus Clip trial notice): what you get in ticked lines, one button, motion that responds.
- **Email-and-code sign-in, no password** (Cap), **a reel playing beside the sign-in on a cloud background** (Luma and Pika sign-up).

## To experiment with (maybe)

Higgsfield Cinema Studio composer, Pika video studio composer, Krea video home, ElevenLabs image and video composer, Runway tool session (the breadcrumb), ElevenLabs text-to-speech editor (cost and one button at the foot), HeyGen video agent, Descript new project upload (only if the upload stays obvious; Captions' is better), Submagic how to start (before and after previews), Luma onboarding question, ElevenLabs inline upgrade note.

## Not for us

Gear pickers (camera bodies, lenses, apertures), carousels that hide options, voice and model libraries, recipe selects, plain text ratio lists, advanced popovers, slider settings panels, mode menus, prompt-first homes and landing composers, infinite canvases, onboarding questionnaires and gates, locked step strips, mega menus, plan choice during sign-up, multi-provider sign-in, and any pop-up before the customer has done something (pricing, promos).

## The craft (what the owner cares about most)

The experience from the first open of the website to the finished reel has to feel easy and well made, because a confusing or rough screen costs engagement. In every build, decide and check:

- **Buttons:** one primary per screen (ink pill), a secondary and a quiet text button; every button has hover, press, focus, disabled (with the reason) and loading states.
- **Hover and feedback:** every control answers the pointer within 120 to 180 ms; presets play on hover; popovers and dialogs open from where they were triggered; toasts confirm what happened.
- **Type:** Inter, a small set of sizes used the same way everywhere, numbers in tabular figures.
- **Sizes and spacing:** a 4 px grid, one gap inside a group, a larger one between groups, 44 px touch targets.
- **Formatting:** prices, times and dates written the same way everywhere ("$49", "Ready by Thu 17:00", "0:12").
- **Empty, loading and error states:** each designed, never blank; loading as skeletons; errors inside the block that failed, with what to do.
- **Flow:** no question before the upload, sign-in only when it's needed to save, the preview straight away, paying last.

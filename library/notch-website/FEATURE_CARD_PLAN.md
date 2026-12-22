# Four feature-card demonstrations

23 September 2026: the section title and intro pin at 100px below the navigation; cards and the desktop progress list share an offset calculated from the measured heading height plus a 24px gap. The heading follows the last card when the stack exits. `fitStack` in `src/client.ts` measures localized headings and card heights on font load and resize; if heading plus cards cannot fit with bottom clearance, both heading and cards scroll normally. `.features[data-pinned]` in `src/styles.css` owns the shared sticky offset. This fixes the heading scrolling away while cards remained pinned.

22 September 2026: the four desktop progress rows share one vertically sliding highlight, measured from the active row so localized wrapping and resizing stay aligned. Its 360ms easing matches the bento app selector; number badges fade between their inactive and active colors. Reduced motion switches instantly. The existing scroll-driven selection and card layout are unchanged.

22 September 2026: each scrolling card now has a 32px Hugeicons outline icon above its heading: waveform, recap note, video camera and scissors. The shared renderer supplies them across all six languages; `src/styles.css` keeps them from shrinking inside the copy column.

Scope clarification, 22 September 2026: retain the implemented four scrolling cards in their current order, with their existing copy, demos and sticky layout. Opening-workflow revisions are deferred; the current work plans the supporting bento and tightens black-section audience copy. Meeting detection stays in the Recaps demo; screen-sharing privacy belongs to the supporting bento. See root `AGENTS.md` and `BENTO_PLAN.md` for current content ownership.

Proposed visual plan, 10 September 2026. Based on a read-only inspection of the current Notch_Dev source. This plans the demonstrations; it does not add the media or claim a fresh native-app capture/QA session.

Implementation update, 21 September 2026: card 1 is now a responsive, source-based HTML/CSS teleprompter demonstration. Following the light-mode revision, it uses a centred light teleprompter over the original blue texture with automatic looping and no playback buttons. This supersedes the presentation backdrop and control suggestions below; the longer sample script makes scrolling visible. Card 2 now implements the Meeting Recaps sequence below in the same light-theme direction, with a 22.6-second automatic loop including a brief Google Meet intro and an explicit post-meeting processing time cut. Card 3 now implements a 24-second source-based recording loop: click Area, visibly drag the selection, enable camera and microphone, drag the bubble with the cursor, count down and record the fictional Q2 update with two slide changes. Card 4 now implements a 20.5-second editing loop with cursor-driven trimming, built-in wallpaper, auto-zoom, existing captions, playback and a 720p / 30 fps export dialog. All four cards follow the selected website language and use static reduced-motion states; cards 3 and 4 reset behind a soft fade. See [MEDIA_SLOTS.md](MEDIA_SLOTS.md) for playback and accessibility behavior. No native-app recording was produced.

Keep the existing four cards, headings, textures and sticky layout. Give each card one main visual outcome, shown through a short, silent sequence using the actual Notch UI. Use the same fictional Q2 team-review material across the four clips so they feel connected.

## 1. The Notch (was Smart Teleprompter until 1 December 2026) — your place follows your voice

**Show:** a close crop of the real floating teleprompter beside a presentation window. Keep its script large enough to read; the surrounding presentation is context.

| Beat | Visual |
| --- | --- |
| 0–2 seconds | A prepared script is open in voice mode: “Today, I’ll walk you through the new dashboard.” |
| 2–5 seconds | Read/unread word styling advances with speech and the next line moves into view. Pause briefly, then resume, so the difference from fixed-speed scrolling is clear. |
| 5–7 seconds | Hold on the next sentence, with the teleprompter still close to the camera area. |

**Primary takeaway:** Stay on message without losing your place.

Use the actual word-read/word-unread treatment, not an invented bouncing highlight. Screen-share privacy belongs to the supporting bento, not an additional beat in this scrolling demo. Verify the capture method used and describe hiding from supported screen sharing, not invisibility everywhere. Keep Writer's notes-to-script process in the Prepare workflow card; it would distract from this demonstration.

**Source evidence:** `src/renderer/components/ScriptDisplay.tsx:802` renders voice/manual modes and read/unread words; `src/main/main.ts:236` applies capture protection through the current setting and access boundary.

## 2. Meeting Recaps — return to what mattered

**Show:** the real Recap interface, cropped around one meeting and its content tabs.

| Beat | Visual |
| --- | --- |
| 0–2 seconds | A supported meeting is detected and the real Notch offer appears; the user starts the recap. Keep this brief. |
| 2–4 seconds | Make an explicit editorial time cut to the saved meeting. Show its Transcript tab and a short, readable passage. |
| 4–8 seconds | Switch to Summary, showing a concise overview and follow-ups, then use the existing copy action. Keep Notes visible as another tab rather than opening every screen. |

**Primary takeaway:** Recording, transcript, notes and summary stay together.

Use a staged meeting with fabricated demo content, never a private transcript. Detection offers capture; do not depict it silently recording or producing a summary with no user action. Show the processing/time cut honestly and avoid suggesting cloud generation is instantaneous or offline. Summary output is generated content: proposed headings are example output, not a fixed template guarantee.

**Source evidence:** `src/main/meetingDetect.ts:33` defines supported platforms and meeting-window matching; `src/renderer/meeting/MeetingNotesPanel.tsx:602` owns Start/Stop recap, `:718` owns Summary/Notes/Transcript navigation, and `:755` owns Copy summary.

## 3. Flexible Recording — capture exactly what you need

**Show:** a readable crop of the recording setup alongside the chosen capture area and camera bubble.

| Beat | Visual |
| --- | --- |
| 0–2 seconds | Show the real Display / Window / Area / Camera Only choices; choose Area for this example. |
| 2–5 seconds | Frame the demo area. Enable Camera and Microphone, show the microphone meter, and briefly expose the Record system audio option. |
| 5–8 seconds | Move the camera bubble into a clear corner, start recording and hold on the active recording state. |

**Primary takeaway:** Choose your source, audio and camera placement before recording.

Do not cycle through all four source modes in one clip. Avoid a generic browser recorder mockup: use Notch's recording sidebar and real setup overlay. System audio and source availability depend on platform/permissions; capture a working supported configuration. Save polish, backgrounds and exports for the next card.

**Source evidence:** `src/renderer/recording/RecordingSidebar.tsx:466` owns the source choices; `:493` owns Camera, Microphone and Record system audio; `:605` distinguishes Camera Only from camera overlays; `:638` confirms dragging the bubble during setup.

## 4. Built-in Editing — turn a recording into a finished video

**Show:** the real editor preview with just enough timeline/inspector to explain the change. Reuse the recording from card 3.

| Beat | Visual |
| --- | --- |
| 0–2 seconds | Begin with the unpolished recording and trim a short pause from the timeline. |
| 2–5 seconds | Add a cursor-following zoom and choose a built-in background. Play through the moment so the result is visible. |
| 5–8 seconds | Show readable captions on the finished preview, then briefly open Export video with a supported quality selected. |

**Primary takeaway:** Trim, add emphasis and finish in the same app.

Keep the finished preview dominant. Use existing caption lines in the main loop; a separate processing cut is needed if demonstrating Generate captions. Choose a built-in preset so this demo does not imply Pro-only custom image/color/gradient controls are included in every plan. Export settings should match the signed-in tier and recording/device capability; do not show 4K or instant completed export. Original recordings remain untouched by edits.

**Source evidence:** `src/renderer/editor.tsx:5` describes non-destructive edits; `:431` defines background types; `:2880` exposes caption generation and its processing state; `:3006` owns cursor/pointer zoom; `:3264` opens Export video with quality/frame-rate controls.

## Composition and playback

- Use 6–8 seconds per clip with a short resting frame. One readable UI action at a time; no decorative cursor trails or fake activity counters.
- Design to the actual media slots in [MEDIA_SLOTS.md](MEDIA_SLOTS.md): roughly 453 × 400 on desktop and 327 × 300 on a 390 px phone. At tablet widths the feature media is about 349 × 300. Reframe for phones rather than shrinking a full desktop window into unreadable text.
- On phone, preserve the core moment: spoken words; a summary excerpt; source plus camera; finished edit preview. Secondary controls can be cropped out.
- Use controlled staging content with no account email, private files or real meeting participants. Capture the actual app first; if recreating a motion layer, trace those verified screens and interactions.
- Silent playback only. Pause when offscreen, avoid starting four loops together, provide a pause/replay control for repeated motion, and use the clearest final state as the reduced-motion/static poster.
- Keep existing wrapper dimensions and sticky behavior. Add the demo inside each `data-media-slot="feature-N"`; do not animate the outer feature frames.

## Before producing the media

Capture and verify the four chosen flows in the native app with the intended theme, plan and OS. Approve the staged script, meeting output and recording content. Then produce the desktop/mobile compositions and compare them in the actual website slots. No native app, account, subscription or media-slot content was changed as part of this planning step.

### Recap example participants

Feature 2 uses **Adam (You)** as the local participant and **Sultan** as the other person. Keep avatar initials, transcript speakers, dialogue, action owners and accessible descriptions consistent across all six locales in `src/recap-demo.ts` and `src/content/demos.ts`. These fictional examples are separate from the hero cast.

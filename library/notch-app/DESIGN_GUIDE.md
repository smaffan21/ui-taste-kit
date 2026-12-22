# Notch Design Guide

This guide documents the current Notch visual system as implemented in `CLAUDE.md`, `src/renderer/styles/theme.css`, `src/renderer/styles/studio.css`, and the Studio renderer. Use the code as the final source of truth.

The visual companion is `docs/design-system.html`: every token, button, control, card, navigation element and page pattern, rendered by the app's own stylesheets in both themes, with the markup under each specimen. Serve the repository root so its stylesheet and font links resolve (`python -m http.server 5199`, then open `http://localhost:5199/docs/design-system.html`, or the `design-system` entry in `.claude/launch.json`). Opened straight from disk, Chrome blocks the local fonts.

## Design Direction

The Notch workspace should feel close to the Raycast reference: compact, calm, precise, and low-noise. The UI should look like a focused desktop tool, not a landing page.

- Prefer quiet translucent surfaces, thin dividers, restrained contrast, and small radius values.
- Avoid decorative clutter, floating badges, filler labels, oversized card stacks, and loud gradients.
- Icons sit directly on their surrounding control or page surface. Do not add colored or accent-tinted backing cards beneath icons; use the icon color itself when emphasis is needed.
- Let empty states sit on the page background unless a card adds a real affordance.
- Keep copy short and functional. Users are trying to write, record, review, or configure, not read product marketing.
- Scripts follows a notes-app list/detail layout: a shaded library rail with search, Pinned/Recent groups, previews and dates; a persistent document toolbar; and an independently scrolling writing area. Selected rows use a neutral surface and border, never a colored left stripe. Use the actual Hugeicons pin in rows. Delete requires a confirmation dialog, then offers Undo and visible save-failure recovery. Give the writing field a subtle border, surface, and explicit writing placeholder so it remains recognizable as an input; avoid nesting an import card inside an editor card.
- For Plus/Pro, use plain action labels and keep routine credit counters out of the working view. Show usage notices at 10% remaining or when an action cannot be afforded; preserve exact balances and costs under View usage in Settings. Plan comparisons still disclose actual allowances. This is presentation only, never a change to billing or quota enforcement.
- Use motion lightly: soft fade/rise/pop transitions are already in `studio.css`.

## Themes

Theme state is applied through `document.documentElement.setAttribute("data-theme", theme)`. Theme variables live in `src/renderer/styles/theme.css`, and auxiliary renderer windows must subscribe through `src/renderer/themeSync.ts` so already-open windows update with Studio instead of relying only on their launch-time snapshot.

Dark theme:

- Page: `--bg-page: #191919`
- Base surfaces: `--bg: #141414`, `--bg-secondary: #161616`
- Cards: `--bg-card: rgba(34, 34, 34, 0.72)`
- Card hover: `--bg-card-hover: rgba(42, 42, 42, 0.8)`
- Text: `--text-primary: #ffffff`, `--text-secondary: #b0b0b0`, `--text-dim: #7a7a7a`
- Borders: `--border-subtle: rgba(255, 255, 255, 0.08)`, `--border-card: rgba(255, 255, 255, 0.06)`
- Studio shell: `--studio-sidebar-bg: #1d1d1d`, `--studio-content-bg: #121212`
- Recorder shell: `--rec-bg: #1d1d1d`, matching the Studio sidebar surface

Light theme:

- Page: `--bg-page: #ede9e2`
- Base surfaces: `--bg: #f4f2ee`, `--bg-secondary: #ede9e2`
- Cards: `--bg-card: #fcfbf8`, solid so they stand clear of the page
- Card hover and text fields: `--bg-card-hover: #f7f5f0`
- Secondary buttons and dropdown triggers: `--btn-bg: #ffffff`, hover `#f5f2ed`, pressed `#e8e4dc`
- Text: `--text-primary: #111111`, `--text-secondary: #555555`, `--text-dim: #999999`
- Borders: `--border-subtle: rgba(10, 10, 10, 0.08)`, `--border-card: rgba(10, 10, 10, 0.06)`
- Studio shell: `--studio-sidebar-bg: #f4f2ee`, `--studio-content-bg: #ede9e2`

Accent and state colors:

- Primary accent: `#70d2ff`
- Accent background: `rgba(112, 210, 255, 0.18)`
- Light-surface accent text/icons (`--accent-ink`): the primary accent `#70d2ff`, the same as dark mode (owner decision, 25 October 2026, replacing the darker `#00698f`; a brief `#93d4fe` step the same day was superseded). Filled buttons keep `--studio-button-blue` `#93d4fe`. Solid accent controls use near-black content. It is low-contrast on light surfaces, so never use it alone for body text or the only cue for a state.
- Manual/green state: `#2ecc71`
- Voice/blue state: `#70d2ff`
- Recording/error red appears sparingly, for active capture or destructive/error states only.

Rules:

- Use CSS variables first. Add hardcoded colors only when a local component needs a narrow exception.
- Every hardcoded dark treatment should be checked for a light-mode override.
- Do not create a new theme system beside `[data-theme="dark"]` and `[data-theme="light"]`.

## Typography

Notch uses the same type hierarchy as the product site:

- Headers and titles use locally bundled **PP Neue Montreal** (`--font-display`). Book and Medium are the normal UI weights; Thin is available for intentional large display use.
- Body copy, navigation, buttons, inputs, labels, tooltips, and compact interface chrome use **Geist** (`--font-body`). Geist is self-hosted through `@fontsource-variable/geist` so the desktop app remains offline-capable.
- Interface text uses the shared regular weight (`--font-weight-ui`, `400`) for sidebar labels, buttons, cards, statuses, and supporting copy. Workspace feature titles, Settings section headings, and Settings row titles use medium (`--font-weight-heading`, `500`). The Notch wordmark uses thin (`--font-weight-brand`, `100`), the Home “Ready when you are.” hero retains its established display weight (`--font-weight-hero`, `650`), and numeric plan prices use bold (`--font-weight-price`, `700`).
- Teleprompter script typography is user content and keeps its separate `Plus Jakarta Sans`, `IBM Plex Sans`, and `Consolas` choices.

Type scale (owner request, 25 October 2026). Every interface font size, line height and letter spacing uses a token from `fonts.css`; do not add literal values:

- Sizes: `--text-micro` 9px (compact teleprompter, editor and recording chrome only), `--text-2xs` 10, `--text-xs` 11, `--text-sm` 12, `--text-md` 13, `--text-lg` 14, `--text-xl` 16, `--text-2xl` 20, `--text-3xl` 24, plus `--text-display` (page heroes and setup headings) and `--text-display-lg` (large empty states).
- Line heights: `--leading-none` 1, `--leading-tight` 1.2, `--leading-snug` 1.35, `--leading-normal` 1.45, `--leading-relaxed` 1.55.
- Letter spacing, by size: `--tracking-display` -0.045em for 28px and up, `--tracking-title` -0.02em for 20–24px page titles and the wordmark, and `--tracking-text` 0.015em, set once on `body`, for everything else. Script and caption text use `normal`.
- Weights: `--font-weight-ui` 400, `--font-weight-heading` 500, `--font-weight-title` 550, plus the existing hero, price and brand tokens. Bold in user scripts is content, not UI.

Common Studio sizes:

- Workspace feature titles: `--text-3xl` (24px), weight 500, with a question-mark tooltip explaining their purpose in plain language (`FeatureHeading.tsx`).
- Panel headings: `--text-md` (13px), medium weight.
- Settings row titles: `--text-md` (13px), weight 500; section titles: `--text-lg` (14px), weight 500. Both use normal letter spacing; keep the existing vertical spacing.
- Supporting text: `--text-xs` to `--text-md` (11-13px), `--leading-snug` to `--leading-relaxed` depending on density.
- Large empty-state title: `--text-display-lg`, only for true empty states.

Rules:

- Do not use negative letter spacing in new compact controls. Settings titles retain the explicitly requested tighter lettering above.
- Use the shared font-family and font-weight tokens rather than writing typography values inside individual components.
- Keep dense panels small. Avoid hero-scale type inside cards, sidebars, and tool surfaces.
- Make generated document-like content selectable when users need to copy or reuse it.

## Layout System

Studio shell:

- `.studio-shell` is a two-column grid: a 184px sidebar (64px when collapsed) plus flexible main content.
- `.studio-main` is the independently rounded page surface and owns scrolling; the outer shell stays fixed and uses the sidebar surface.
- Do not add a divider between sidebar and page. Separation comes from the page radius and the light/dark surface contrast.
- The frameless drag strip has a 40px control lane, with its opaque background extended by 1px to align exactly with the rounded main scroll surface. Search stays centered in it, while theme, profile, minimize, and close remain in the right no-drag lane. Never leave a seam where scrolled content can paint above or beside that background.
- Top-bar controls are compact 34px squares inside the 40px drag strip, with 9px rounded hover surfaces and `cursor: default`.

Signed-in accounts use a circular avatar in the top bar, Account settings and the profile menu. Show the plan as a compact overlay on hover or keyboard focus; clicking opens the existing menu. Use a neutral person icon when no Google photo is available.

Spacing and radii:

- `--radius-card: 14px`
- `--radius-button: 8px`
- `--radius-pill: 999px`
- General card padding: `--space-card-padding: 24px`
- Settings cards intentionally use a tighter 5px radius and internal row dividers.

Rules:

- Keep page sections unframed unless the card carries a real tool, list, or repeated item.
- Do not put cards inside cards.
- Preserve stable dimensions for toolbars, icon buttons, toggles, rows, and tab controls so hover text or dynamic state does not shift layout.
- Responsive content grids use viewport-based column counts when an adjacent panel animates. Do not let an `auto-fill` threshold change the number of columns midway through the Studio sidebar transition.

## Studio Navigation

The left nav is quiet and compact:

- Sidebar width: 184px expanded and 64px collapsed; the versioned local preference lives at `notch.studio.sidebarCollapsed.v1`.
- Keep the 40px brand row mounted in both states: expanded shows the Notch logo and wordmark, while collapsed keeps the logo and clips only the wordmark so navigation rows never move vertically. Toggle, logo, and navigation icons retain the same left anchor throughout the width transition; do not temporarily center fixed-width rows inside the still-expanding or shrinking column.
- The sidebar toggle points left when it will collapse the sidebar and right when it will expand it. Its arrow is self-explanatory, so keep the accessible label but do not show an expand/collapse tooltip.
- Nav rows: 40px minimum height. Collapsed rows keep the same targets and expose labels through instant tooltips vertically centered to the right of each icon.
- Home is the default Studio destination. Settings, Feedback, and Help stay grouped at the bottom.
- Active rows use a restrained neutral surface in both themes.
- Bottom utility actions stay grouped in `.studio-sidebar-bottom`.

Use existing nav structure in `src/renderer/studio.tsx` before adding new navigation patterns.

## Settings

Settings structure is owned by `src/renderer/studio.tsx`; styles live in `src/renderer/styles/studio.css`.

Rules:

- Keep the first general settings group at the top without a `General` label.
- Use `.studio-settings-section-title` for section labels such as Appearance, Language, and Microphone.
- Section titles belong outside cards.
- Settings cards are quiet translucent panels with no outer border and subtle row dividers.
- Rows are at least 52px tall with compact copy on the left and controls on the right.
- Setting titles should be regular-medium, not bold.
- Remove helper descriptions when the control is obvious.
- Use custom `.studio-dropdown` menus, not native selects.
- Dropdown menus use border-only separation without cast drop shadows, sit above cards, and flip upward when there is not enough room below.
- Toggles are 30px by 18px, compact, and keep `cursor: default`.

## Scripts

Scripts contains a collapsible, searchable library beside the active document. `src/renderer/scripts/ScriptLibrary.tsx` owns library controls; `src/renderer/studio.tsx` retains the writing tools under `.studio-script-*`. Pinning sorts before recently edited scripts. Documents autosave locally, and load/save failures must show an explicit retry without clearing content. Keep the library independent of AI generation access. Titles, source, polished output, and generation settings belong to each script.

The library has a visible heading and a subtle vertical divider (horizontal when stacked on narrow windows). Pin, Duplicate, and Delete use Hugeicons with hover/focus labels and accessible names; keep deletion confirmation.

- Use `.studio-script-panel` for main source/output panels.
- Panel radius is 7px; surfaces use `--bg-card` with blur.
- Panel headings are 40px tall and divide content with `--border-card`.
- Textareas use `--bg-card-hover`, subtle borders, and thin scrollbars.
- Drag/drop and import actions should stay compact and work-like.

Security note: Script generation calls should stay behind the main process or backend boundary. The renderer should never know provider secrets.

Script formatting uses a small selection-only palette (bold, italic, underline, five theme-aware colors plus Default). Keep it near the selection, inside the viewport, without permanently adding a formatting bar. Preserve native text editing, keyboard access, Undo/Redo and the teleprompter's read/unread cue. Formatting applies to source or polished text independently and persists with the script. Use "Select text to modify." for the hint. The notes focus outline surrounds the full writing surface; the document title stays visually unboxed. The library toggle uses the same left/right arrows as the app sidebar. The teleprompter edit mode exposes compact B/I/U controls.

The palette follows the border-only menu treatment and marks the selected color with a check. Tab enters it from selected text; arrows choose a swatch, Enter applies it, Shift+Tab or Escape returns to the selection, and Tab continues to the next editor control. Keep keyboard focus visible and expose these instructions to assistive technology.

## Recap And Meeting Notes

Recap UI is owned by `src/renderer/meeting/MeetingNotesPanel.tsx`, with `RecapSummary.tsx`, `SpeakerPanel.tsx`, `ExportDialog.tsx` and `recap.css`.

- The page is a list, then a recap's own detail view with a back control, following Read.ai and Otter: title and facts (date, time, duration, platform, speakers) in the header; underlined Summary / Transcript / Notes tabs; and an aside holding the video (when there is one) and Chapters / Speakers. Under 780px of content width the aside stacks above.
- Timestamps are small bordered figures that jump to the moment; they are controls, not badges. Sections whose only line says there is nothing to report are hidden.
- Speakers use neutral initial avatars, a thin accent talk-share bar, and an inline rename form (no popover that a narrow panel would clip). Video frames are small thumbnails beside the speaker's line.
- Summary content should render as readable content, not raw markdown markers.
- The summary copy control is a compact icon action in the Summary header.
- Copy should use the raw markdown text so exported/copied content keeps structure.
- `.studio-meeting-summary-content` should remain selectable with text cursor behavior.
- Keep export, delete, rename, and menu actions close to the meeting detail context.
- Avoid making the meeting recap surface feel like a chat transcript unless the feature explicitly needs that mode.

## Teleprompter Overlay

The overlay is a compact desktop control surface:

- Use the shared variables in `theme.css` for background, text, icon, and glow behavior.
- Voice-follow glow is blue; manual scroll glow is green.
- Keep the teleprompter readable and non-distracting above all else.
- Keep Settings permanently pinned as the rightmost top-bar control; it is not part of the customizable Quick Actions selection.
- Content protection and screen sharing visibility are product/privacy features, not decorative toggles.

## Help

Help should be useful, dense, and calm.

- Use short task-oriented copy.
- Keep Help organized around Get started, Features, and Shortcuts; do not duplicate the page title as a tab label.
- Pair the walkthrough with a short start-reading path, let feature cards navigate directly to their Studio destination, and group shortcuts by task with platform-aware modifier labels.
- Keep tabs and help cards compact. Use quiet borders and surfaces rather than decorative gradients, glow animations, or filler pills.
- Show the actual workflow steps and controls; avoid promotional language and repeated feature prose.
- Keep the app version as quiet footer text on Help and Settings. Software update checks belong in Settings.

## Interaction Details

- Scrollbars should be thin, subtle, and scoped to the actual scroll container.
- The main Studio scroll surface disables overscroll chaining and remains fully covered by the opaque top strip at its upper edge; scrolled content must never bleed into the window gutter.
- Hover states should raise contrast slightly, not repaint the whole surface.
- Cards and containers stay geometrically fixed on hover. Do not translate, scale, lift, or pop them; use a restrained border or surface-contrast change when feedback is useful.
- Compact icon controls use the instant `[data-tooltip]` treatment from `theme.css`; do not reintroduce delayed native `title` tooltips on Notch or recorder controls. The compact teleprompter is the exception to CSS rendering: its hints use the click-through `tooltip.html` BrowserWindow so they can sit beyond the 110px frameless host without clipping or covering script content.
- Tooltip entrances use the shared restrained 140ms scale-and-fade pop with a tiny overshoot so the zoom remains perceptible. Replay it when the teleprompter tooltip BrowserWindow is reused. Keep this feedback short and localized rather than adding larger tooltip travel.
- Interface sounds are soft, short feedback controlled by the Settings **Sound effects** preference. The 3–2–1 recording countdown uses the bundled `foley-soft-ping.wav`; a successfully finalized video uses SND01's celebration sound; completed audio recaps and exports use locally synthesized block tones. Active video export uses SND01's `progress_loop` at a quiet level and stops it before the completion cue or on failure. Teleprompter character input uses the bundled SND01 sine typing variations, while Backspace, Delete, and bold/italic/underline shortcuts use SND01's disabled sound. Successful user-initiated deletion or removal actions use SND02's disabled sound; failed deletes and automatic cleanup stay silent. Enabling Sound effects is the sole toggle exception and plays the bundled `foley-ready.wav` confirmation; switching it off stays silent. Never add sound for hover, navigation, other toggles, scrubbing, continuous dragging, or any moment during active system-audio capture.
- Editor custom gradients use two color stops and a direction control inside the existing Background inspector. Keep the final swatch visibly labeled `Custom`, and render its picker, preview, and export through the same persisted gradient values.
- Frameless Studio and recorder shells share the low-opacity `--window-shadow` token. Keep its blur within the 8px transparent gutter around each custom-rounded window; a wider blur is clipped by Electron's native rectangle and produces visible square edges.
- Cursor should stay default for frameless window controls and toggles.
- Buttons may use small translate/scale feedback, but keep motion under control.
- Sidebar page changes use one shared content-boundary transition: a quick fade out followed by a subtle 4px fade and settle in. Do not add separate entrance animations to individual Studio page roots, and honor reduced-motion preferences.
- Use icon actions when space is tight and the meaning is obvious; add text only when clarity needs it.
- Do not show hover tooltips for unmistakable close × controls; retain an accessible `aria-label`.
- Disable states should dim without changing layout.
- Visible keyboard hints must match the running platform: use `Ctrl` on Windows and command-symbol shortcuts on macOS. Keep the same formatting for a shortcut wherever it appears in Studio and the teleprompter settings overlay.

## Copy Rules

- Use plain product language: Scripts, Recap, Settings, Feedback, and Help.
- Never render all-caps interface text. Do not use `text-transform: uppercase`; keep headings, labels, buttons, tooltips, statuses, and helper copy in sentence case or natural title case, and spell out acronyms when needed.
- Use **Notch** as the visible product name. Never show **Notch Studio** in window titles, navigation, onboarding, help, account, trial, or purchase UI; internal Studio-named types and IPC channels are implementation details only.
- Avoid implementation jargon in UI unless the user needs it to configure the app.
- Be honest about AI and local-first behavior.
- If content leaves the device, say so in the relevant UI or docs.
- Avoid filler labels and badges that restate nearby headings.

## Visual QA Checklist

Before finishing UI changes:

- Check dark and light mode.
- Check the frameless top strip and window controls do not overlap scrollable content.
- Check scrollbars are scoped and subtle.
- Check text fits in compact controls.
- Check hover, disabled, loading, empty, and error states.
- Check generated/markdown-like content is rendered and selectable when appropriate.
- Run `npm run verify` unless the task is documentation-only; use `npm run verify:full` when the change can affect bundling or packaging.

## First run

Owner decisions, 25 October 2026. Copy follows the writing-whip rules: plain, specific, one line where possible.

- Setup is a full-window route (sidebar hidden). Each screen leads with its title and its actions; the subtitle is one short line. Small print (the analytics note, "Your computer will ask for permission next.") sits at the bottom of the window in tertiary text, never under the buttons.
- Setup and welcome headings use the medium heading weight. Card, checklist and step titles on first-run surfaces use 550, between medium and semibold (owner request).
- The work question is multi-select, with the six website roles plus Job interviews (worded as preparing your own talking points) and Something else. It is always skippable.
- Welcome to Notch 2.0 shows once to 1.x upgraders: four upright cards with looping CSS illustrations (teleprompter above a call, a recorded call becoming a summary, notes becoming an AI script, a recording being trimmed and exported), in that order, then Try a practice read and Open teleprompter. What carried over and the plan line sit at the bottom as small print and depend on the account. Without motion, each illustration shows its finished state.
- Home has one Next up card, chosen in `src/shared/homeNext.ts`: a meeting within the hour, then the first steps for someone new, then the last script, then the teleprompter. New users see Get started there (Present with a script, Record a walkthrough, Recap a meeting), ticked from real local activity, with the first step picked from their setup answer. It hides when all three are done or on Hide. Pro and trial add a brief from People.
- Help (rebuilt 24 November 2026) is one scrolling page in a 760px column, no tabs: a search box that filters everything on the device, Start here (practice call, walkthrough video, teleprompter), How do I… grouped by feature (Teleprompter, Prep, Recap, People, Recordings), Fix a problem, Keyboard shortcuts, then Still need help? (help centre, feedback). Answers are `.studio-disclosure` rows, closed until opened, each with numbered steps, a dim note for privacy or a caveat, and buttons that go straight to the screen or Settings page. Its words live in `src/renderer/help/helpContent.ts`; change an answer there whenever the feature changes.

## Software updates

Use the workspace title-bar update indicator and a bottom-right panel with two short release highlights, expandable notes, real download progress, and an explicit Restart to update action. Dismissing the panel keeps the indicator and remembers the notice; a downloaded update may announce readiness once. Keep automatic notices out of active recording, export, and prompting sessions. Never place software update notices or release notes over the teleprompter. Installation handoff says Restarting to update, without an invented percentage.

# Design

The visual system for Refrain (working name until 8 November 2026: the anti-slop namer). The living reference is `design-system/index.html` (open it in a browser); its styles are `design-system/system.css`. The study it is based on is `research/marclou/ANALYSIS.md`.

## Direction

Owner direction (8 November 2026): build the site from Marc Lou's design language rather than from scratch. The system narrows that language to one product. A white page and dark ink, Marc's heavy display type, and two signatures:

- **The red pen:** primary actions, and the stroke that crosses out slop names. Blocked names are shown struck through, because the filter's work is the product.
- **The yellow marker:** highlights the word that matters in a headline or quote, Marc's highlighted-word habit.

## Tokens

| Role | Token | Value |
| --- | --- | --- |
| Page | `--paper` | `#ffffff` |
| Alt section | `--paper-2` | `#f5f4f1` |
| Ink / body / muted | `--ink` / `--ink-2` / `--ink-3` | `#1d1a16` / `#48423a` / `#6b6458` |
| Lines | `--line` / `--line-strong` | `#e7e4dd` / `#d3cfc6` |
| Pen (accent) | `--pen` | `#c8372d` (hover `#ad2c23`) |
| Marker | `--marker` | `#ffe27a` |
| Status | `--ok` / `--warn` | `#2e7a4b` / `#94580a` |
| Dark band | `--night` | `#1d1a16` |
| Display font | `--font-display` | Bricolage Grotesque 800, tracking -0.02 to -0.035em |
| Body font | `--font-body` | DM Sans 400–700 |
| Radius | `--radius-sm` / `--radius` / `--radius-lg` | 6 / 8 / 16px |

Spacing steps: 4, 8, 12, 16, 24, 32, 48, 72, 112px. Sections use 112px vertical padding.

## Moving to Next.js (Tailwind + DaisyUI)

The app uses Next.js with Tailwind and DaisyUI, built fresh in Marc Lou's style and hosted on Cloudflare (owner decisions). The owner approved the design system on 8 November 2026.

- Define a custom DaisyUI theme from the tokens:
  - `primary` = pen
  - `base-100` = paper
  - `base-200` = paper-2
  - `base-content` = ink
  - `neutral` = night
  - `success` = ok
  - `warning` = warn
  - `--rounded-btn: 8px`, `--rounded-box: 16px`
- Load Bricolage Grotesque and DM Sans with `next/font/google` so they self-host.
- Rebuild the product pieces as components: composer, name card, slop score, blocked list, verdict card, counters. DaisyUI has no equivalent for them. Keep their class names from `system.css` as component names.

## Rules

The design system page lists them in full. The short version:

1. One accent; status colours only report status.
2. The composer works in the hero.
3. Every name shows its meaning.
4. Real numbers only; placeholders carry a dashed outline and never ship.
5. Roast patterns, never people.
6. No eyebrow labels, no fake anchor prices, no AI-slop copy.
7. Lucide icons at a 2px stroke.
8. One dark band per page.

## Status

- v0.1, 8 November 2026: design system page built and checked at 1440px and 390px (no horizontal overflow).
- The Impeccable detector's remaining findings are padding warnings on the dashed placeholder outlines and on full-bleed wrappers, which are false positives for this page.
- The brand name is **Refrain** (8 November 2026); it sits beside the existing mark, which has not been redesigned for the name.

## Feature pieces (8 November 2026)

- **Run progress** (`design-system/features/progress.html`):
  - the stage list, with done, active and pending states
  - the row of struck names
  - the .com check bar
  - skeleton cards
  - the "Naming:" line, with the "Not quite? Edit and run again" text button (`.run-summary-edit`)
  - the "Checking you're a person" first line, shown only when the Turnstile token takes longer than 150ms

  The flavour line during the model wait is the only place joke copy sits next to real status, and it is styled visibly quieter.
- **Slop checker** (`features/checker.html`): the form, the verdict card states and the share image colours.
- **Slop index** (`features/slop-index.html`): the pattern and name leaderboards, the Hall of Fame and empty states.
- **Skills** (`features/skills.html`): skill cards and command boxes with a copy button.
- **Shared header and footer:** `app/components/SiteChrome.tsx`.
- **Shortlist and friend vote** (`features/vote.html`): the shortlist panel, the sticky saved bar, the share box, ballot cards, results with the leader highlighted, comments and the share image.
- **SEO pages** (`features/seo.html`): category pages, the comparison layout and the FAQ.
- **Trust pages** (`features/trust.html`): privacy, terms and open stats.
- **Domains and limits** (`features/domains.html`, `features/domains.css`, PLAN.md 22):
  - the "Only names I can register" check chip (`.chip-check`) after the tone chips, inside `.composer-options`. The Generate button keeps `margin-left: auto`, so it stays on the right when the options wrap.
  - on a name card: the free alternative from a registrable run (`.domain.is-free.is-alt`, green and linked), the "Try instead" text button (`.domain-try`), the variant list under the footer (`.domain-variants`) and its empty line (`.domain-variants-empty`)
  - the limit panel (`.limit-panel`, with `.limit-unlock` for share-to-unlock) and the `.notice.is-ok` confirmation, which lives in `system.css`
- **Header and footer:** the footer has five columns (`.footer-grid-wide`). Below 480px the header keeps the brand and button on one line.

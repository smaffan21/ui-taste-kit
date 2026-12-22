# YC Ready brand pack

Open `index.html` for the visual guide; `brand-guide.png` is a picture of it. Everything here is built by `build.py`. Run `python brand/build.py` from the `ycready` folder to rebuild after changing a color or the mark. It needs fontTools and Pillow, and headless Chrome for the PNG exports.

## The logo

- **Mark.** A meerkat, the lookout that keeps the group ready, launching a paper plane: your application, sent. It is orange with a cream belly, and the eye, nose and plane are ink. `trace_meerkat.py` traces it from the chosen concept (`source/meerkat-concept.png`) into `logo/meerkat-paths.json`, which `build.py` uses.
- **Icon.** For favicons and app icons: a portrait of the meerkat on an ink tile, with the paper plane top right where it is looking. A thin cream outline keeps the ink nose and the outline readable on the ink tile. The full meerkat is too thin to read below about 48 px; the icon still shows a face at 16 px. Picked from the options in `brand-ideas/icon-options/` (option F, 20 Dec 2026).
- **Wordmark.** "ycready" in Bricolage Grotesque Bold (weight 700), turned into outlines so no font has to be installed. This is the same font the site uses for headings. The site now shows this exact SVG as its logo, so the logo on the site and in the pack are the same file.
- It comes from round 4 in `../brand-ideas/round4/` ("Meerkat, launch"), picked on 20 Dec 2026. It replaced the earlier pixel-chevron mark.

## Files

| Folder | What's in it |
|---|---|
| `logo/` | `ycready-logo.svg` (primary), `ycready-icon.svg` (app icon), `-on-dark`, `-ink`, `-white`; the mark alone in the same four versions; the wordmark alone |
| `png/` | Logo and mark PNGs at 480 and 1200 px wide, transparent, plus the on-dark version on ink |
| `favicon/` | `favicon.svg` (the icon), `favicon.ico` (16/32/48), `favicon-16.png`, `favicon-32.png`, `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `site.webmanifest` |
| `social/` | `og.png` (1200 × 630 share image), `logo-512.png` (for the Organization logo in structured data) |
| `og/` | `og.html`, the share image's source: a blurred, darkened wall of YC app icons (older names like Airbnb and Stripe, newer ones like Context.dev and Resend) behind a glass card with the headline, an entry box and the meerkat. Its plane is white with an ink outline so it shows as it flies off the card. `build.py` renders it to `social/og.png`. |
| `og-concepts/` | The three share-image concepts (wall, timeline, report) and earlier versions of the wall. |
| `fonts/` | The Bricolage Grotesque 96pt Latin subset that the outlines come from (SIL Open Font License) |

## Colors

| Name | Hex | Use |
|---|---|---|
| Orange | `#ff5b1f` | Mark, buttons, big numbers. Put ink text on it (5.49:1), not white (3.10:1). |
| Orange hover | `#f0521a` | Button hover. Ink text on it is 4.81:1. |
| Orange text | `#c2410c` | Orange words and links on paper (4.96:1). |
| Orange soft | `#ffe9dd` | Highlight backgrounds. |
| Ink | `#1d1c1a` | Text, the eye and the paper plane. |
| Paper | `#fbfaf7` | Background. |

## Rules

- Leave clear space around the logo equal to the height of the word. Don't use the logo below 120 px wide or the full meerkat below 48 px tall; use the icon instead.
- Keep the meerkat orange with a cream belly and the plane in ink. Don't flip, rotate or outline it. The one exception is the icon, which has a thin cream outline so it reads on the ink tile.
- Never put the mark or a letter in an orange square. That is Y Combinator's look.
- Never suggest YC endorses YC Ready. Keep the "independent" line on public pages.

## On the site (`design/`)

- `design/assets/brand/` has copies of `ycready-logo.svg`, `ycready-mark.svg`, the favicon set, `og.png` and `logo-512.png`.
- `design/favicon.ico` is at the site root.
- Every page's logo is `<img src="assets/brand/ycready-logo.svg">`. That includes the generator `design/build/guides.py`.

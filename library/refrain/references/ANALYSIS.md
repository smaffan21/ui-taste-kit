# Marc Lou reference study

Captured 8 November 2026 with `scripts/capture-references.mjs`: 42 sites (marclou.com plus every startup listed on it), desktop (1440px) and mobile (390px) full-page screenshots, and computed styles in each site's `tokens.json`. Screenshots are third-party material for local reference only and are gitignored; rerun the script to recreate them. `python scripts/crop.py <slug>` cuts a capture into viewport slices.

## What the sites share

Counts are across the 42 desktop captures (from `tokens.json`).

| Trait | Finding |
| --- | --- |
| Stack signal | DaisyUI themes on many sites (`data-theme`: light ×10, halloween ×3, plus emerald, dracula, acid, wireframe); Next.js font classes (`__Bricolage_Grotesque_…`, `__Inter_…`) |
| Page background | White or transparent on white on 27; dark grounds on the data toys (DataEmpire, DataRadar, Ship or Die); cream on a few (PoopUp, Pesticide, SuperShrimp) |
| Display face | One per site, often a characterful grotesque: Bricolage Grotesque (ShipFast, LogoFast), Gabarito (ByeDispute, ZenVoice), DM Sans (DataFast), Rubik, Nunito, Outfit, Geist |
| H1 | 60px most common (×11), then 48px (×8) and 72px (×6); weight 900 (×14) or 700 (×12); tracking around -1.5px |
| H2 | 48px (×23), weight 800 (×24) |
| Buttons | 8px radius (×43 of sampled buttons), 14px (×58) or 16px (×25), weight 600 (×47) |
| Cards | Mostly flat: radius 0 or 16–20px, no shadow (×15 none) |

## Section vocabulary (ShipFast template family)

Seen on ShipFast, ZenVoice, ByeDispute, DataFast, CodeFast, PoopUp, MailCheap and others, in roughly this order:

1. Header: logo, three or four links, one button.
2. Hero:
   - centred or split
   - a heavy headline with one highlighted word (a coloured block, underline or italic)
   - one-line subhead
   - one primary button
   - under the button: an objection line ("No credit card required"), an avatar stack with five stars and "N makers…"
3. Logos or "featured on" strip.
4. Problem section, often dark or tinted, sometimes a red-versus-green comparison of "without" and "with".
5. Features: tabs or an accordion beside a product visual.
6. Founder letter ("Hey, it's Marc") with his photo and signature.
7. Pricing: two or three cards, one highlighted with a badge; crossed-out anchor prices; a check list per plan.
8. Testimonials: quotes with highlighted phrases, wall of tweets.
9. FAQ: heading left, accordion right.
10. Final CTA band.
11. Footer: product links, legal, "More from Marc" links, and a founder line at the bottom.

The free-tool sites (Books Calculator, Mood2Movie, Naval 25, Visualize Habit) skip most of this: one centred headline, the tool itself working in the first viewport, a small footer.

## What the design system takes, and what it leaves

Taken:
- one display face with tight tracking
- one accent
- 8px buttons
- highlighted words
- check lists
- the comparison panels
- two-column FAQ
- the founder letter and footer line
- the objection line under buttons
- a working tool in the first viewport, as on the free-tool sites

Left out:
- **Eyebrow labels above headings.** An Impeccable craft-floor ban.
- **Crossed-out anchor prices,** unless a real earlier price existed.
- **Invented social proof.** The product has no users yet.
- **A cream ground.** Tried first, then flagged by the Impeccable detector as the AI-default surface. A product about avoiding AI defaults switched to white, like most of Marc's sites.

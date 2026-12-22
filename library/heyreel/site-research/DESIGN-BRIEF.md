# Design brief: the laptop-reel site

> **Superseded on 7 December 2026:** the site now uses the "Cap clouds" look the owner picked. The current design is described in `../README.md`.

This is the combined brief from 98 reference sites captured on 3 December 2026. The screenshots are in `references/` (open `references/index.html`). The detail per site is in the six `visual-*.md` files beside this one.

## The gap we fill

Almost none of the 98 sites shows a photoreal Mac in a real room:
- The app sites show app windows on wallpapers or flat device frames.
- The mockup tools show studio renders.
- The UGC sites show faces.

The closest are Foreplay's closing image (a laptop lit by its own screen in a dark room), Setapp's hands lifting a MacBook against the sky, and Superwhisper's laptop silhouette. Our footage is the thing nobody else has, so the page should be built around it. **Frame it like a film still, not a mockup.**

## Your picks from the gallery (3 December 2026)

- **The main format: HeyGen's row of scrolling videos.** That's the reel format to build around.
- **Also good:** Penji, ManyPixels, Icon, and the well-made desktop and product sites (the design inspiration).
- **Not bad:** the screen-recording tools.
- **Avoid:** most mockup-library sites look horrible. Don't take anything from Placeit, Mockey, FlexClip, AppLaunchpad and the like.
- **The first screen:** a clear title and a clear value, written from what people search for and want. See `DEMAND.md`.

## Visual direction

**Base:** warm, light and editorial, with one dark "screening room".

- **Page:** warm off-white (#f7f5f0 to #fbf9f6, not pure white). The colour comes from the footage. One accent colour, used for the main button and as light, never spread over small cards. 10 of the 13 usable top desktop-app sites are light, and the best use warm off-whites (Dia, Craft, Wispr Flow, Cursor).
- **The reel wall and the final CTA:** a near-black section using Linear's or Resend's treatment, so the reels glow like a screening. The dark-site reviewers (Resend, Linear, Spline, Screen Studio) all made the same point: on black, the footage is the only colour.
- **Type:**
  - **Display:** one size used hard, 72–96px, line-height 0.95–1.05, tracking −2% to −4%. Either a regular-weight serif (Dia, Wispr Flow, mymind, Descript) or a tight grotesk with one italic-serif word (Arcads, Cap, Designjoy).
  - **Body:** 16–18px, with nothing in between.
  - **Labels:** small uppercase monospace, spaced out, for things like "0:15 · TIKTOK · 9:16". Tight headlines with loose mono labels was the signal that repeated most across the best sites.
  - **Two-tone headings:** first clause in ink, second in grey.
- **Layout:**
  - Content 1100–1280px wide inside 1440; media can go wider and bleed off the edges.
  - 160–240px between sections, with one section pattern repeated: label, heading, media.
  - A floating rounded nav bar.
  - Media in rounded tiles with 16–28px corners, no border, at most one soft shadow.
- **Buttons:** small pill buttons, one primary per view. The price or "Order" goes in the label, with a line of terms underneath.
- **Footer:** designed, not an afterthought. Use a giant cut-off wordmark (NotchNook, Superhuman) or a mono footer with a seal (Dia).

## Page structure (first pass)

1. **Hero.** Either a full-bleed still from one of our reels (the MacBook in the evening room) with the headline over it, or the headline beside 3 reels where the centre one is larger. Reels play muted in a loop and always have a sharp poster frame. Show the price per reel in the hero.
2. **Reel rail.** A slow horizontal row of 9:16 reels, with a pause button. Only the reels near the centre play. Each card gets a mono chip: app name, length, platform.
3. **Before and after, playing in sync.** The raw 16:9 screen recording next to the finished 9:16 reel. None of the 98 sites does this, and it explains the service in one look.
4. **How it works.** A sticky 01/02/03 list (send the recording, we film it, you get the reels) with media that changes as you scroll, as on Dia.
5. **Shots and rooms.** One recording shown across several camera moves and rooms, side by side (Captions, Creatify). Vertical and landscape sit in one row at the same height.
6. **Formats strip.** The same reel in 9:16, 4:5, 1:1 and 16:9, each labelled by channel.
7. **Behind the scenes.** Stills or an orbit of the 3D room and the handheld camera path (Mockuuups shows its photo shoots). This shows the craft.
8. **The dark screening room.** A full reel wall, 4 across on desktop and 2 on mobile, with filter chips. Clicking opens a phone-sized player with sound.
9. **Pricing.** Laid out like a product page (Icon): reel thumbnails on the left. On the right: package name, count and price in one line, option pills, what's included, and a delivery timeline. Public prices and a "Buy" button come first, with "Book a 15-min call" beside it (Designjoy, Vidpros). Turnaround, revisions and the guarantee go in small pills under the button. The brief and recording upload come right after payment.
10. **FAQ**, kept short, then the dark final CTA and the footer.

## Video rules (we sell video, so these are not optional)

- Never show an empty video box. Every video gets a poster image, `preload="metadata"`, a fixed aspect-ratio box, and muted inline autoplay only while it is on screen.
- Loops run 6–12 s and stay under about 3 MB. Above that, use a click-to-play full-screen player with sound.
- One sound toggle per card, which mutes the others. Nothing plays with sound by default.
- `prefers-reduced-motion` gets posters only.
- Show the reel itself, never inside another device mockup on the page. Use a phone frame at most once, for "this is how it looks on TikTok".

## Avoid

The things that made sites look cheap, across all six groups:
- Pop-ups or cookie walls over the hero.
- Countdown timers, crossed-out prices, "−50%" tags.
- Round unverified numbers ("4.2M users", "#1").
- Gradient text, Poppins or Arial headlines, uppercase letter-spaced buttons.
- Many-colour card grids, emoji, 3D blobs and clip art, mascots.
- Chat bubbles, glowing buttons, marquees of logos.
- Long FAQ sections written for search engines.

## Real work only

The site can only show real reels. Rendering other companies' apps without permission is not something we can show. At launch the honest portfolio is the user's own products: Notch (reels already exist), Swipeout, Filly and YC Ready. That gives four real apps, enough for the rail, the before/after and the formats strip.

## Decisions

Settled on 3 December 2026:
- **The 3D MacBook stays.** Big brands market this way and it works.
- **Payments:** the platform renders the reels, so it is a system, not a human service. Polar is fine.
- **Name:** HeyReel for now (6 December 2026), not final: an AI video app already uses it (heyreel.net and the App Store). Lidshot and every other "lid" name were rejected; see `NAMES-50.md` and `NAMES-100.md`. The earlier choice was: Lidshot (3 December 2026), a shot of your laptop. It scores 0 on Refrain's slop check, and lidshot.com was unregistered on that date (Verisign RDAP 404). Runners-up with a free .com: Lidroll, Lidfilm, Desktake. Not bought yet.
- **Prices:** Single reel $49, Launch pack 5 for $179, Monthly 12 for $299. This needs about 10 minutes of human time per reel (`PIPELINE.md`).
- **Headline:** "Your app, filmed on a MacBook."
- **Visual direction:** the contact sheet, dealt by the design skill (seed 520507134). A wall of reel frames with one text panel, close to HeyGen's playing row. The skill's house rules overrule the monospace labels and italic accent words suggested above.

The notes below are kept for the record.

1. **Apple's rule on renders.** Checked on Apple's own pages, 3 December 2026:
   - The [App Store marketing guidelines](https://developer.apple.com/app-store/marketing/guidelines/) list "Rendering in 3D or creating any simulation of an Apple product" as not permitted in marketing.
   - The [trademark guidelines](https://www.apple.com/legal/intellectual-property/guidelinesfor3rdparties.html) allow showing Apple hardware for a compatible product only as "an actual photograph of the genuine Apple product and not an artist's rendering".
   - Tools such as Rotato sell 3D MacBook renders openly, so how strictly Apple enforces this is unclear. Selling renders as a business is still the exposed position.
   - Options:
     - Film real MacBook plates with a real phone and replace the screen in compositing. That fits the photograph rule, and the footage looks even more genuine.
     - A generic laptop model. This loses the notch, which Notch's own reels depend on.
     - Get legal advice and keep the 3D MacBook.
2. **Payments.** Polar's acceptable-use policy excludes human services, so the done-for-you service goes through Stripe. Polar can handle self-serve credits later. Details are in `pricing-and-costs.md`.
3. **Name and domain.** Not chosen yet.

## Best single references

| Use | Site |
| --- | --- |
| Overall feel (warm editorial, sticky steps) | Dia, Craft, Wispr Flow |
| Discipline (spacing, mono captions, dark section) | Linear, Resend |
| Media in rounded tiles over scenery | Cursor, Cap |
| Showing many vertical reels | Icon, Arcads, HeyGen |
| Selling done-for-you creative | Designjoy, Superside, Vidpros |
| Laptop-in-a-room closing image | Foreplay |
| Reel rail and big pull quotes | Jitter |

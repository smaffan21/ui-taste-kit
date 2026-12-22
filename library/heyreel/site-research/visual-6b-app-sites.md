# Visual study 6b: desktop and product sites

Source: `references/screenshots/6-desktop-app-sites/` (desktop fold, full page, mobile fold).
Sites: nothing, notion-calendar, pitch, raycast, reflect, resend, setapp, sunsama, superhuman, superwhisper, teenage-engineering, things, vercel, warp, wispr-flow.

Capture problems (read the entries with these in mind):
- **nothing**: a store-locator modal covers the hero on desktop and mobile, and most lazy-loaded product images and videos below the fold are blank grey or black blocks. Partly usable.
- **vercel**: only the first ~2,700px rendered; the rest of the full page is blank. Hero and first two sections only.
- **wispr-flow**: only the first screen and a half are usable. A pinned, scroll-driven video section was stretched into ~11,000px of blurred video frames. Mobile fold has a cookie banner over the lower half.
- **superwhisper**: the scroll-driven demo after the hero did not render (large black gap), and the page was captured at an odd width. Hero, features, pricing and footer are readable.
- **sunsama**: many feature-card illustrations are blank (lazy loaded). Layout and type are readable.
- **raycast**: page cut at the 14,000px capture limit, so the footer is missing.
- No capture was a hard bot wall; none skipped entirely.

---

## Per-site entries

### Resend — 5/5
- Why: the most "expensive" looking page in the set with almost no colour; a black page, one serif headline and a slowly rotating 3D object.
- Hero: left-aligned text block on the left third, a large serif headline (~96px, regular weight, tight leading) in two lines, a dark 3D glass/metal cube floating centre-right, soft diagonal light sweep across black. Mobile stacks cube above headline, still centred and calm.
- Palette/type: near-black (#000 to #0a0a0a), white and 60% grey text, no accent colour except tiny status pills. Display serif (looks like Domaine Display) for heroes and the closing line, a neutral grotesk (Inter-like) for everything else, monospace for code.
- Product shown as: real UI fragments in dark rounded panels with 1px hairline borders and a faint top glow; a code editor, an email editor, a metrics dashboard. Each section gets its own small glossy 3D icon (envelope, sphere, atom) as a "chapter mark".
- Sections: hero -> logo wall (2 rows, white mono logos) -> integrate (SDK tabs + code) -> developer experience (2 cards) -> MCP -> editor -> audience/analytics -> React email -> deliverability features (3x3 icon grid) -> single big quote (Guillermo Rauch) -> "Everything in your control" dashboard -> testimonials carousel -> serif closing CTA -> footer.
- Proof/CTA: 12-logo wall, one hero-sized founder quote, testimonial cards. CTA is a dark pill button with a 1px light border ("Get started") plus a ghost text link; same pill repeats at the end.
- Steal this: the serif-for-big-moments, sans-for-everything-else split, and the closing section that is just a two-line serif sentence and one button on black.

### Raycast — 5/5
- Why: dark, dense, crafted; every section has its own small interactive idea, and the red brand light is used like a lighting source, not a fill.
- Hero: centred two-line bold sans headline (~64px, tight tracking) sitting on top of huge grainy red diagonal light streaks; a light "Download for Windows" button with a monospace system-requirements line beneath it. Floating glass nav bar with rounded corners.
- Palette/type: #070708 black, Raycast red/coral (#FF6363) only in the light streaks and logo, white text with grey second sentence. Inter for UI, a monospace for labels ("Windows 10+ (x64 or ARM64)", "Favorite Feature:").
- Product shown as: the actual launcher UI floating on a dark "desktop" panel with the red streaks blurred behind it and a dock of mode icons below, i.e. app window on a branded wallpaper. Later: extension cards in brand colours (Linear purple, Spotify green), AI chat UI, a 3D keyboard rendered in dark grey, isometric blue line illustrations in a blueprint grid for the developer section.
- Sections: hero -> "Take shortcuts, not detours" app-on-wallpaper demo -> keyboard/values grid -> extensions carousel with category tabs -> AI agent -> AI features bento -> professionals (named people strip + quote) -> automation bento (snippets, quicklinks, hotkeys) -> "What else can Raycast do" -> community (Slack/X cards + YouTube strip) -> developer blueprint grid -> keyboard footer.
- Proof/CTA: named creators (Guillermo Rauch, MKBHD) as a horizontal people row, community counts (37k members, 90k followers). CTA is a small light rectangular button with a Windows/Apple glyph.
- Steal this: headings written as two sentences where the second is grey ("Take shortcuts, not detours. / One interface, everything you need.") and the product window sitting on a brand-lit wallpaper instead of a device frame.

### Reflect — 4/5
- Why: consistent, atmospheric dark-violet world with a signature glowing "eclipse" light; slightly template-feeling in its centred-everything rhythm.
- Hero: centred one-line headline (~72px, medium weight grotesk), a small pill badge above, two outlined buttons, then a glowing purple ring that rises behind a large app window cropped at the fold.
- Palette/type: deep navy-black (#05040f), violet/indigo glow, white text. Clean grotesk with geometric character (Satoshi/General Sans family look).
- Product shown as: app window directly on the dark background, partly washed by the glow, with a play button over it (video). Further down: abstract light sculptures (cone of light, concentric radar rings, glowing planet) stand in for features.
- Sections: hero -> 8-feature icon grid with hairline dividers -> AI assistant -> "brain superpowers" -> "never lose information" -> privacy (encrypted-text animation) -> pricing ("Choose your device", Free vs Paid on a glowing sphere) -> Reflect Classic -> wall of love -> about (dot globe) -> academy (playable Tetris) -> repeat CTA with the eclipse -> footer.
- Proof/CTA: tweet-style testimonial cards. CTA: "Download for Mac" small violet-bordered button.
- Steal this: one recurring light motif (the eclipse) that opens and closes the page, so the page feels like one object.

### Superhuman — 4/5
- Why: a rare consumer-grade photo hero in a SaaS page; soft lavender palette, generous bento, a confident footer.
- Hero: centred two-line headline (~80px, regular-weight sans, tight), one dark pill CTA with an arrow chip, over a full-bleed dusk-sky portrait photo of a woman in profile; translucent glass UI panels (chat, docs, inbox) float around her. Mobile keeps the photo, drops the panels.
- Palette/type: dusk blue/violet photo, lavender (#E9E3FF) band, warm off-white sections, deep plum (#3a1f2e) footer. Neo-grotesk sans (Superhuman's own, Inter-like but tighter).
- Product shown as: cropped UI panels in bento cards with tinted backgrounds (teal, plum, lavender, sand), each card a single headline plus an off-edge UI crop. Glassy panels in hero.
- Sections: hero -> logo row in bordered cells -> Superhuman Go (bento of 3 + feature tabs) -> 3 feature cards -> big centred quote on lavender -> Mail (bento) -> Docs (bento) -> enterprise (dark plum) -> gradient CTA band -> footer with giant "SUPERHUMAN" wordmark bleeding off the bottom.
- Proof/CTA: logos in a bordered table row, one large quote. CTA: dark navy pill with a violet arrow square inside.
- Steal this: the oversized brand wordmark set into the bottom of the footer, cropped by the page edge.

### Wispr Flow — 4/5 (partial capture)
- Why: the only site here with an editorial serif plus italic, on cream; warm and human. Only the top is assessable.
- Hero: centred, small caps eyebrow ("WISPR FLOW DICTATION"), headline in a large Garamond-style serif with the second line in italic ("Don't type, / just speak."), lilac button with a black 1px border, and a ribbon of transcribed text curling across the page through a waveform pill. 
- Palette/type: cream (#FFFDEB), black, deep green (#034F46), lilac (#E9D8FF) for buttons. Serif display (EB Garamond look) with a clean geometric sans for body.
- Product shown as: the text ribbon itself (the output), then large rounded cards with video (the 45 wpm vs 220 wpm comparison as two tall rounded video panels).
- Sections (visible): announcement bar -> hero -> dark rounded logo band -> green "4x faster than typing" with comparison videos -> (rest not captured).
- Proof/CTA: logo band in a black rounded slab; platform-aware CTA ("Get started on Windows/iPhone").
- Steal this: sections as stacked rounded slabs (cream, then black, then green) that overlap like cards, each with a 24px+ top radius.

### Pitch — 4/5
- Why: loud, confident and colourful; the hero type is enormous. Busy in places but clearly designed.
- Hero: centred, very large geometric sans (~170px, bold, tight) "Create slides that win." over a violet field with blurred template thumbnails drifting behind; prompt box in the middle. Mobile keeps the giant type.
- Palette/type: violet (#5B2DDE) to lavender gradients, deep indigo (#24115e), acid lime (#C8F26E) for the secondary button. Custom geometric sans (Pitch's own, Gilroy-like), monospace eyebrows ("WHY PITCH", "TOOLKIT").
- Product shown as: slide UI crops in rounded cards, a numbered horizontal "(01) Create / (02) Collaborate" carousel, a bento toolkit, plus photography of teams.
- Sections: hero -> logo strip -> vision (prompt demo) -> stats row (4M+, 150+, 5H+) -> how-to carousel -> customer wall (photo + quote cards in alternating violet/lime) -> toolkit bento -> integrations orbit -> solutions tabs (dark) -> templates list -> FAQ (dark) -> giant faint "Let's Pitch" wordmark -> footer.
- Proof/CTA: logo strip, big stat numbers, 2-row testimonial card wall with portraits. CTA pair: white pill "Sign up for free" + lime square "Get a demo".
- Steal this: the huge pale wordmark ("Let's Pitch") above the footer as a sign-off.

### Things — 4/5
- Why: old-school Apple-craft restraint; nothing fashionable, everything precise. The app screenshots are the hero.
- Hero: centred app icon (large, glossy), app name in bold SF-style sans, a paragraph, a blue "Watch Introduction Video" text link with play icon, and an Apple award laurel. Below the fold the Mac app window is tilted in 3D perspective, large and cropped.
- Palette/type: pale blue-grey (#F1F4F8), white, Things blue, Apple-style system sans (SF Pro look).
- Product shown as: perspective-tilted app window, then a clean family shot of iPhone, Mac window, iPad and Watch with soft shadows; platform cards with line-drawn device icons and App Store badges.
- Sections: hero -> tilted app -> "Simply Powerful" device family -> features link -> "Get Things, Get Done" platform cards -> social posts carousel -> press award banner -> press quote grid (two columns, outlet logos) -> newsletter -> footer.
- Proof/CTA: Apple Design Award laurels, press quotes with outlet names (WIRED, MacStories, Wirecutter). CTA: official App Store badges per device, plus a red "Download Free Trial".
- Steal this: per-platform cards with a simple line device icon, OS requirement and price, each with its own store badge.

### Teenage Engineering — 4/5 (seasonal page)
- Why: unmistakably art-directed; uses 3D clay-white relief renders as the whole page. Captured on an advent-calendar takeover, so it is not a normal product page.
- Hero: black nav with oversized lowercase labels and tiny sub-links, line-art icons; below, a grid of 25 numbered white embossed 3D tiles (hand, sphere, umbrella, disc).
- Palette/type: black and warm white-grey only, one green accent. Light-weight lowercase grotesk, small uppercase for notices, Japanese micro-copy as texture.
- Product shown as: 3D rendered objects with soft studio lighting; no UI.
- Sections: nav -> notice -> 5x5 tile grid -> countdown -> footer.
- Proof/CTA: none on this page.
- Steal this: rendered objects lit like a product photo shoot as the main visual language; a reminder that 3D renders read premium when the palette is near-monochrome.

### Notion Calendar — 3.5/5
- Why: tidy and friendly, every section is consistent, but it is a templated light bento page.
- Hero: centred app icon, app name, short bold headline ("It's time." ~64px), paragraph, black primary button + white outlined "Download for Windows". Coloured line-icon tiles scattered around. Below: a MacBook frame with the app window on a pastel macOS wallpaper, iPhone overlapping bottom right, play button.
- Palette/type: white, warm grey (#F7F6F3) cards, small pastel icon tiles in red, yellow, teal, purple, orange. Inter (Notion's sans), plus a serif for the footer quote.
- Product shown as: Mac hardware frame for the hero (the closest thing to our product), then cropped UI in grey rounded bento cards, plus Notion-style ink illustrations of people.
- Sections: hero -> "Time management, simplified" bento -> "Fully integrated with your Notion workspace" bento -> "Work and life" -> tools/integrations grid -> download cards (desktop + mobile with OS badges) -> FAQ -> footer.
- Proof/CTA: no logos, no testimonials. CTAs: black rectangular button, outlined OS button, OS pill badges in the download cards.
- Steal this: download section as two big cards (Desktop App, Mobile App) each with a device preview and OS chips.

### Setapp — 3.5/5
- Why: the hero is a smart idea (real photo of hands holding up a MacBook against sky), but the page below is a busy marketplace with standard parts.
- Hero: centred, bold geometric sans (~80px), two big buttons (black filled, outlined), then a photograph of two hands lifting a MacBook into a pale blue cloudy sky with the Setapp UI on screen. Mobile keeps the laptop photo.
- Palette/type: sky blue, white, black, hot magenta (#E62CBA) accent. Geometric sans (Avenir Next/Gilroy-like).
- Product shown as: real-photo MacBook in hero; app cards with coloured gradients; flat UI screenshot; 3D isometric glossy app tiles.
- Sections: hero -> app category carousel -> pick plan -> trust row -> app icon marquee -> pricing (3 tiers, magenta "Popular") -> how to start (stepper + UI) -> testimonials (video portrait cards) -> benefits bento around a 3D render -> FAQ -> very large SEO footer.
- Proof/CTA: YouTuber video testimonials with follower counts, pricing table, trust row ("Cancel anytime"). CTA: chunky black rectangle.
- Steal this: a real hand-held laptop photo as the hero image; it says "real device, real person" without a render. A reCAPTCHA badge floats over the hero, which cheapens it.

### Warp — 3.5/5
- Why: strong concept (technical drawing, "fig. 1" labels, monospace headlines, visible grid lines) but a lot of grey placeholder-looking boxes and the page is long and uniform.
- Hero: left-aligned monospace headline (~56px, two lines), body in sans, two rectangular buttons (filled, outlined), then a framed "[ fig. 1 — the factory ]" live grid of animated squares.
- Palette/type: off-white with faint lavender, black, electric blue (#2D2DF0) as the only colour, lime for "Book a demo". Monospace display (Departure/GT America Mono family look) + neutral sans body.
- Product shown as: diagrams and UI inside thin-ruled "figure" frames with captions, a YAML code panel, charts. Customer stories use photos with logos.
- Sections: announcement bar -> hero -> logo strip -> define (blueprint UI) -> factory as code -> agents/automation tabs -> CI/CD -> measurement charts -> cost case study -> enterprise (photo cards) -> layers diagram -> control plane -> computer use -> use everywhere (3 product cards) -> FAQ -> grey CTA band -> footer.
- Proof/CTA: "Trusted by 800k+ devs", logo strip, case-study cards. CTA: small square-cornered buttons, lowercase monospace labels.
- Steal this: the "[ fig. N — caption ]" frame around every product visual; it makes demos feel documented and engineered.

### Superwhisper — 3.5/5 (partial capture)
- Why: a cinematic hero (silhouetted face in profile, dusk gradient, the edge of a laptop at right), then a dark page that loses energy and was partly not captured.
- Hero: centred bold sans headline, two lines ("Just speak. Write faster."), paired Mac (white) and Windows (black) download buttons, "Scroll to see demo" cue. Background: blue-to-mauve dusk gradient with a face silhouette left and a laptop silhouette right.
- Palette/type: midnight blue to dusty pink gradient, then black. Inter-like sans.
- Product shown as: scroll-driven demo (not captured), then small dark UI cards, a QR code for mobile, video tutorial thumbnails with a presenter's face.
- Sections: hero -> (scroll demo) -> logo wall + "Used by those who move fast" -> adaptability -> feature cards -> build it yourself -> integrations -> agentic workflows -> mobile -> testimonials (stacked tweet cards) -> pricing (3 tiers, Pro highlighted blue) -> tutorials -> FAQ -> footer.
- Proof/CTA: logos (Meta, Netflix, Uber, Adobe), Karpathy tweet stack. CTA: twin platform buttons with OS glyphs.
- Steal this: hardware shown only as a dark silhouette at the edge of the frame; it implies "desktop app" without a product shot.

### Vercel — 3.5/5 (partial capture)
- Why: extreme restraint; one black triangle with a soft shadow and a lot of white space. Only the top of the page rendered.
- Hero: three-column layout: two-line headline left (~64px, tight, Geist), a 3D black triangle with a radial halo centre, three short lines right. Pill buttons (black filled, white outlined). Logo row at the fold.
- Palette/type: #FAFAFA, black, grey. Geist Sans + Geist Mono (mono subline on mobile).
- Product shown as: customer sites and apps rendered as clean light UI frames (Notion AI chat, Zapier homepage) with a customer metric beside them.
- Sections (visible): hero -> logos -> "Build agents..." (Notion case) -> "Ship apps..." (Zapier case) -> (not captured).
- Proof/CTA: customer case framed as "X powers millions of Y on Vercel" next to the product frame.
- Steal this: pairing each product visual with one customer metric sentence in two tones (black then grey).

### Sunsama — 3/5
- Why: pleasant, warm and clear, but generic SaaS: Helvetica-bold headline, emoji, orange buttons, many grey cards.
- Hero: split layout: three-line bold sans headline left ("Start Calm. Stay Focused. End Confident."), Wirecutter badge above, orange pill CTA; app UI in a soft bordered frame on the right on a peach gradient wash. Logo strip at the fold.
- Palette/type: white, peach/orange gradient (#FF8A3D), grey cards. Helvetica/Arial-like bold sans.
- Product shown as: flat app UI crops in light grey cards; pastel feature mini-cards.
- Sections: hero -> logos -> problem/solution (red X vs green tick) -> features (day phases with pill labels) -> integrations list -> "Everything you need" grid -> enterprise -> compare table -> community bento -> peach CTA -> download chips (iOS, Android, macOS, Windows, Linux) -> footer.
- Proof/CTA: Wirecutter "Named Best" badge repeated three times, logos, YC quote. CTA: orange pill, "14-day free trial, no credit card" beside it.
- Steal this: the press award badge as a compact lock-up above the headline. Avoid the rest.

### Nothing — 3/5 as captured (likely 4 in reality)
- Why: strong brand system (dot-matrix NDot font, light serif headlines, black/white/grey with yellow), but the capture is ruined by a modal and blank lazy media.
- Hero: full-bleed product photo (headphones on silver inflatable texture), bottom-left serif headline (~48px, light), small grey "DISCOVER" button. Floating rounded nav bar with a yellow promo strip above.
- Palette/type: black, #F4F4F4, yellow (#FFC700), red dots. NDot dot-matrix display face for nav, footer and labels; a light serif for headlines; monospace for buttons.
- Product shown as: studio product photography on light grey, campaign photography, video (blank in capture).
- Sections: hero -> event story -> shop by category -> waitlist (black) -> "Make it yours" grid -> campaign -> "Pack your sound" -> speakers -> Charli xcx story -> why buy (icons) -> mailing list -> dot-matrix footer.
- Proof/CTA: retail trust row (free delivery, returns). CTAs are small monospace caps buttons.
- Steal this: the footer menu set in big dot-matrix type, centred; a footer can carry the brand as much as the hero.

---

## Group synthesis

### The 5 best-looking sites, ranked
1. **Resend** — black, one display serif, one 3D object, hairline UI panels. Every section is quiet and every visual is real product. It proves a dark page reads premium when there is no colour noise and the type does the work.
2. **Raycast** — dark with a single brand light (red streaks) used as lighting; product windows float on that light like on a wallpaper. Lots of small, specific ideas (3D keyboard, blueprint grid, two-tone headings) without losing consistency.
3. **Superhuman** — photographic hero with real atmosphere (dusk sky, a person), translucent UI floating in it, then a calm lavender/plum bento and a footer with a giant cropped wordmark. Closest to "lifestyle" without losing product clarity.
4. **Wispr Flow** (top half) — the cream + serif italic + deep green system is the most distinctive and human. Stacked rounded slabs give a strong section rhythm.
5. **Reflect** — a single recurring light motif (glowing eclipse) carries a whole dark page; app window emerging from light is a good model for revealing a product.

Honourable mentions: **Things** for Apple-grade device framing; **Pitch** for scale and confidence of type; **Teenage Engineering** for monochrome 3D render art direction.

### Craft details that make these feel premium
- **Type scale.** Hero headlines are 64 to 96px on desktop (Pitch goes to ~170px), almost always two lines, with negative letter-spacing (about -2% to -4%) and leading near 1.0 to 1.1. Section headings drop to 40 to 56px; body stays 16 to 18px. There is a big jump between headline and body, nothing in between competes.
- **Two-tone headings.** Raycast, Vercel and Resend write the heading as a white/black first clause and a grey second clause. It adds hierarchy without a second font size.
- **One serif moment.** Resend and Wispr Flow use a high-contrast or Garamond-style serif only for display lines; all UI and body text is a neutral grotesk. Mixing in italic for half the headline (Wispr) adds voice.
- **Monospace as seasoning.** Small mono labels for eyebrows, system requirements, figure captions (Raycast, Pitch, Warp, Vercel mobile). Never for body.
- **Grid and margins.** Content column around 1,100 to 1,200px inside 1440; nav often a floating rounded bar with its own border (Raycast, Nothing, Wispr). Section spacing is large: 160 to 240px between sections on the dark sites. Hairline 1px dividers and visible grid lines (Warp, Reflect feature grid, Raycast developer section) make layouts feel engineered.
- **How app windows are framed.** Three patterns:
  1. App window on a branded wallpaper or light field, no device (Raycast, Reflect, Resend). Most premium for a desktop app.
  2. Mac hardware frame with the app on a macOS wallpaper, phone overlapping (Notion Calendar, Things' device family). Clear, but more generic.
  3. Real photography of hardware (Setapp's hands holding a MacBook; Superwhisper's laptop silhouette; Superhuman's person). This is the rarest and most memorable, and it is literally our product.
  Windows get large radius (12 to 20px), soft long shadows on light pages, and a thin top highlight or glow on dark pages. Crops off the card edge are common; the full window is rarely shown.
- **Light vs dark.** The top three are dark or photographic. Dark pages keep one brand colour as light (Raycast red, Reflect violet), not as fills. Light pages that look best (Things, Vercel) are near-monochrome with one accent.
- **Colour.** One accent, used sparingly: buttons, a glow, a status dot. Pitch and Setapp, which use many colours, look busier and cheaper.
- **3D objects.** Small glossy 3D icons as section markers (Resend), a single hero object (Resend cube, Vercel triangle), clay-white renders (Teenage Engineering). They work when lit like studio product shots and kept monochrome.
- **Motion and video.** Autoplay muted loops inside rounded cards (Wispr wpm comparison, Raycast hero window), play buttons over hero windows (Notion Calendar, Reflect), scroll-pinned demos (Superwhisper, Wispr Flow). Live, ambient motion in the hero (Warp's animated grid, Pitch's drifting thumbnails, Wispr's text ribbon) signals "this is a living product".
- **Proof styling.** Logo walls in white monochrome on dark, or inside bordered table cells (Superhuman). One big quote set at heading size beats a carousel of small quotes (Resend, Superhuman). Named-person rows with avatar and handle (Raycast).
- **CTAs.** Small, quiet buttons: dark pill with hairline border (Resend), light rectangle with OS glyph (Raycast), twin platform buttons (Superwhisper). OS glyph inside the button is standard for desktop apps. The best sites repeat one CTA at the end with the hero headline or a short serif line.
- **Footer craft.** Giant cropped wordmark (Superhuman, Pitch), dot-matrix menu (Nothing), status pill "All systems operational" (Resend, Warp), quote in serif (Notion). Footers are designed, not dumped.

### Strongest visual direction for our site
1. **Resend-style dark editorial (primary).** Black ground, a display serif for the two or three big lines, neutral grotesk elsewhere, hairline panels, one recurring 3D object. For us the "object" is the photoreal MacBook in a room: our reels play inside dark rounded frames like Resend's UI panels. It matches the taste of developer-founders and lets the warm, real-room video be the only colour on the page.
2. **Superhuman / Setapp photographic hero.** Lead with a real-looking scene: a hand-held phone shot of the MacBook in a room, full bleed, headline over it, maybe a translucent UI chip or two floating. Setapp shows a photo of hands holding a laptop already sells "real device"; our reels make that the whole point, so the hero should feel like a frame from one of our reels.
3. **Raycast's app-on-light-wallpaper and two-tone headings (for the "before" side).** Show the customer's raw screen recording as a flat window on a branded backdrop, then the finished phone-filmed reel beside it. Borrow Raycast's grey second-clause headings and mono labels for specs (length, aspect ratio, turnaround).

Avoid: Sunsama/Setapp-style multi-colour bento grids, emoji, and many small cards; they read as generic SaaS to this audience. Keep one accent colour and let the video carry warmth.

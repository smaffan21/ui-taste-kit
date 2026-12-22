# Visual research 2: screen recording and product-demo video tools

Source: `references/screenshots/2-demo-video-tools/` (desktop fold 1440x900, full page, mobile fold 390x844).
Scope: visual design only (layout, type, colour, motion cues, media presentation, rhythm). Typeface names are best guesses from the captures unless marked as certain.

## Capture notes

- **Screen Studio, full page: broken.** Everything below the first hero video renders as solid black (scroll-triggered content never loaded). Only the fold, the hero video and the mobile fold are usable. The entry below is scored on those alone.
- **Storylane, full page: partial.** A blank band of about 1,600px sits mid-page (probably a scroll-pinned section).
- Unloaded media in otherwise fine captures: Kapwing hero video (spinner), Clueso hero app frame (blank grid), Guidde "How to create videos" block (empty) and its counters (stuck at "0%"), FocuSee feature panels (empty boxes), Supademo demo-format frame (blank), Synthesia analytics card ("0%"). These are lazy-load or count-up artefacts, but they are a warning: anything that depends on JS to show media or numbers will look broken to crawlers, link previews and slow devices.
- Cookie banners cover part of the fold on Arcade, FocuSee and Supademo (desktop) and on Arcade, Loom, Screen Studio, Supademo (mobile). Not blocking.
- Several pages are cut at the 14,000px capture limit (Cap, Clueso, HeyGen, Screen Studio). Their footers are missing; that is expected.

---

## Per-site entries

### Screen Studio (screen.studio)
- **Score 4/5.** Near-perfect restraint: pure black, one violet accent, one big headline, then the product video does the talking. Only the fold survived capture, so this is a partial judgement.
- **Hero:** centred stack: glowing 3D app icon, Product Hunt "#1 Product of the Day" pill, headline about 80px in a heavy tight sans (Inter Display-style, -2% tracking, two lines), grey subline with key phrases bolded in white, one violet "Download for Mac" button with Apple glyph, tiny "macOS 13.1 or later" note. Below the fold line, a full-width rounded video (radius about 24px) already playing a zoomed, motion-blurred spreadsheet recording.
- **Palette/type:** #000 ground, white type, grey (#8a8a8a) secondary text, violet (#5b3cf5-ish) CTA. Inter-like sans throughout.
- **Media down the page:** the one visible video is shown with no device frame at all, edge to edge within a 1,120px container, with a webcam bubble and word-by-word caption burned in. The video itself demonstrates the product (auto-zoom, motion blur, captions).
- **Sections:** hero → full-width demo video → (rest not captured).
- **Proof/conversion:** Product Hunt award as the eyebrow, single primary CTA repeated in nav. Mobile swaps the CTA to "Email me a link" (smart for a Mac-only app).
- **Steal this:** start the demo video already mid-motion, cropped so it bleeds below the fold. The motion blur in the still makes the page feel alive. **Cheap/dated:** nothing visible.

### Cap (cap.so)
- **Score 4.5/5.** The most complete, consistently crafted page in the group: soft sky photography, a serif/sans pairing, and one card system used everywhere.
- **Hero:** centred, inside a rounded 24px panel filled with a photographic cloud sky. Headline about 64px, regular-weight geometric sans with the second line in a serif italic ("for everyone."). Mode switcher pills (Instant / Studio / Screenshot) with a "Click me" tooltip above the headline. Below: a dark laptop-style device frame showing a desktop wallpaper (Golden Gate, cable car) with the Cap recorder UI on top.
- **Palette/type:** off-white #f7f8fa ground, near-black type, pale blue gradient buttons, small coloured section tags (blue, purple, green, orange). Display sans resembles Neue Montreal; secondary copy and sublines are in a book serif (Newsreader/Instrument Serif-like), which gives the page an editorial feel.
- **Media down the page:** every feature section repeats one module: tag pill → centred 44px headline → serif subline with coloured inline highlights → large rounded card holding an app window over a scenic photo background → tab pills under the card → caption line → 3x2 icon grid. Very rhythmic. Agent section uses a big empty terminal window.
- **Sections:** hero → Instant Mode → Studio Mode → mid CTA strip → Screenshot Mode → Cap AI → Storage → platforms (Mac/Windows/Linux cards) → agents/CLI → testimonial masonry → pricing.
- **Proof/conversion:** "Trusted by 100,000+", GitHub star count in nav, 3-column tweet-style testimonial masonry, 3-tier pricing with a blue "Best value" tag and gradient primary button.
- **Steal this:** product UI floating on a real landscape photo inside a rounded card, so a software screenshot reads as a place. Also the serif-italic second line. **Cheap/dated:** the 3x2 icon-and-sentence grids under every module get repetitive; the terminal block is a large dead rectangle.

### Descript (descript.com)
- **Score 4.5/5.** The strongest brand voice in the group: oxblood ground, heavy serif display, pixel-mono accents. Feels like a magazine, not a SaaS template.
- **Hero:** centred. Red mono eyebrow "AI VIDEO EDITOR", headline about 96px in a heavy high-contrast serif (Tiempos Headline/Signifier-style, tight leading about 1.0), cream on #3a0d1c. Single coral-red CTA. Below: an editor window overlapped by an "Underlord" AI chat panel, flanked by tilted, blurred video thumbnails fanning out to the screen edges.
- **Palette/type:** oxblood #3a0d1c, near-black #120a0c, cream/blush #fff4f4 for light sections, coral-red #f2403a CTA, plum secondary button. Serif display, neutral sans body, a pixelated mono for stats (50%, 116 HRS, +100%).
- **Media down the page:** tabbed carousels (Record / Edit / Refine / Share / Multiply) with arrow buttons; numbered left-list + right media (01 Video podcasts...); blurred video strips in the closing CTA.
- **Sections:** hero → logo bar → 3 quote cards → "whole workflow" tab carousel → AI tools carousel → use-case list → enterprise (light) + stat cards → G2 testimonials → FAQ → dark CTA with video strip → footer.
- **Proof/conversion:** press/brand logos (Vox, Reuters, CBS, NYT), pixel-font stat tiles with customer logos, G2 4.6 badge, testimonial cards with a stacked "folder tab" shadow in plum.
- **Steal this:** dark warm ground + heavy serif + one hot accent. A pixel/mono numeral face for stats is a memorable detail. **Cheap/dated:** the blurred, tilted thumbnails at the hero edges look like loading placeholders; several carousels hide content behind arrows.

### HeyGen (heygen.com)
- **Score 4/5.** Busy but confident. The hero is the most relevant reference in the group because it is a row of vertical, phone-shaped videos.
- **Hero:** centred, headline about 64px in an ultra-heavy, very tightly tracked geometric sans (negative tracking around -4%), short grey subline, cyan CTA + Google sign-in. Below: a horizontal carousel of 9:16 video cards (about 280x400, radius 20px), the centre one active with a gradient outline and pause/mute controls, captions burned into each clip, a category chip on each card (Online Courses, Legal, Finance, Real Estate), dot pager.
- **Palette/type:** #fafafa ground, near-black type, cyan #00c2ff primary, plus lime green, pink and lavender as section tints; 3D glassy ribbon shapes bleed off the right edge.
- **Media down the page:** large tinted "trays" (rounded 32px, pale cyan/green/lilac) holding bento cards of photos and video; original-vs-generated side-by-side; a centred video carousel with prompt overlay; language switch chips over a video.
- **Sections:** hero reel carousel → ratings strip + logo bar → avatar bento → research/before-after → video agent carousel → AI studio → translation → tools grid → trust/compliance → news cards → community events → customer stories.
- **Proof/conversion:** "4.8/5 from 1,000+ reviews", G2 badge, Forbes AI 50, Fortune 100 line repeated as a footer under every tray with a CTA on the right.
- **Steal this:** the 9:16 reel carousel with burned-in captions and a category chip per clip, centre card highlighted. **Cheap/dated:** too many accent colours and the 3D ribbon decoration; Arabic Google button in an English hero (geo bug); every tray repeats the same rating-plus-CTA footer.

### Synthesia (synthesia.io)
- **Score 4/5.** Clean, calm, well-spaced. Good use of colour photography inside a neutral system.
- **Hero:** centred headline about 56px, medium-weight geometric sans (Aeonik/Graphik-like), prompt box as the main interaction, preset chips, "No credit card / 2,000,000 users" micro-proof. Below: a full-bleed strip of mixed video cards (narrow vertical, wide landscape, colour-block) with burned-in typography ("how to run correctly", "RALLY CLUB").
- **Palette/type:** #f7f7f7 ground, ink #0e1128, navy CTAs, accent tints from photography (orange, sage, sky gradients).
- **Media down the page:** alternating 50/50 rows; each visual is a rounded card with a soft photographic gradient backplate (sky blue, sand, olive) and one UI element floating on it. Case studies as tall portrait cards with logo + category chip. Dark navy API section with a code card.
- **Sections:** hero → video strip → logos → tab switch (Video/Sessions/API) → alternating feature rows → Sessions rows → API (dark) → customer portrait carousel → quote cards → "Loved by users" 3-up → logos → gradient support panel → FAQ → gradient CTA → footer.
- **Proof/conversion:** "90% of Fortune 100", logo bar twice, big-quote cards, compliance line. CTAs are paired dark-fill + outline pills, consistent everywhere.
- **Steal this:** the mixed-aspect video strip right under the hero: a 9:16 card next to a 16:9 card next to a colour card reads as "lots of real output". **Cheap/dated:** the gradient-backplate-plus-floating-card pattern is repeated about 10 times and starts to feel templated.

### Trupeer (trupeer.ai)
- **Score 4/5.** Editorial and calm; the only site here that looks like a print publication. Different audience (enterprise), but the art direction is strong.
- **Hero:** left-aligned, headline about 80px in a light editorial serif (Tiempos/Reckless-like, fancy ampersand), three short lines ending "Delivered.". Square-cornered olive and pale-lime buttons. Right: a stacked paper document (SOP) with a video player card overlapping it on a peach-pink gradient, with a webcam bubble.
- **Palette/type:** white, olive #4f5d43, pale lime #dde8c8, warm black #1e1d1a, slate blue for one stat tile. Serif display + plain grotesk body.
- **Media down the page:** halftone/engraved landscape images (green-tinted) used as texture inside stat tiles and the footer; tabbed case-study tiles with huge numerals (140,000 / 1,200); scattered integration logo tiles; thin vertical rule lines framing the content column.
- **Sections:** hero → logo row → "what teams get done" word list → case-study stat tiles → testimonials (dark) → formats gallery → AI agents list + image → integrations scatter → teams/partners cards → enterprise grid (dark) → FAQ → olive CTA + footer with giant wordmark.
- **Proof/conversion:** Salesforce/Lufthansa/Daimler logos, huge stat numerals inside coloured tiles, B&W portrait testimonials.
- **Steal this:** big numerals on a coloured tile with a halftone photo half, and the giant wordmark footer. **Cheap/dated:** nothing cheap; the low-contrast grey second lines of headings hurt legibility.

### Arcade (arcade.software)
- **Score 3.5/5.** Elegant, very white and quiet, with a clever headline, but much of the page is empty space or unrendered placeholders.
- **Hero:** centred headline about 56px, light-regular sans (Inter-like) with inline media pills inside the sentence (a gradient fast-forward chip, a cursor glyph). Faint timecode ruler (00:10, 00:15...) across the top and ghost clip blocks behind, like a video timeline. Prompt box + preset chips.
- **Palette/type:** white, black, grey, plus a yellow-green-pink gradient used only in pills and card headers.
- **Media down the page:** rounded cards with a gradient top band holding brand-kit and product UI; a timeline of clip chips beside a testimonial.
- **Sections:** hero → "Trusted by 40,000+" + logos → floating card → greyed manifesto text → brand-kit card → "wherever you work" 2+1 cards → testimonial with timeline → CTA strip → footer.
- **Proof/conversion:** logos, one quote with a carousel, black pill buttons.
- **Steal this:** the timeline ruler and clip blocks as a background motif, and inline media chips inside the headline. **Cheap/dated:** large blank areas and greyed-out text (scroll reveals not triggered) make the page feel unfinished in capture.

### Clueso (clueso.io)
- **Score 3.5/5.** Crisp type and good gradient art, but the hero media did not load and a sale banner cheapens the top.
- **Hero:** left-aligned, headline about 72px in a wide grotesk with tight tracking (Clash Grotesk/Cabinet Grotesk-like), second half in grey. Pink CTA + outline button. Below: a full-width app window on a blue-pink blurred gradient frame (blank in capture). Faint pink pixel squares drift in the background.
- **Palette/type:** white/#f5f5f5, ink, magenta-pink #e04ad6 accent, black Thanksgiving banner.
- **Media down the page:** 2x2 grid of colourful light-streak gradient tiles each holding a dark UI fragment; masonry of output examples (explainer, animation, social, launch film); sticky scroll list with UI cards on gradient plates; Apple-style product promo thumbnails (Apple Watch, MacBook Pro) as "blueprint" output.
- **Sections:** banner → hero → logos + YC/G2 → output masonry → 4 case-study cards → "start however you like" 2x2 → MCP strip → docs output → blueprints → blue "humans and agents" panel → sticky feature scroll → enterprise.
- **Proof/conversion:** "Backed by Y Combinator", G2 4.8, logo boxes, case-study metrics ("5 hours to 30 minutes").
- **Steal this:** the light-streak gradient tiles (like long-exposure photography) as backplates for UI. **Cheap/dated:** "50% off" sale bar, blank hero frame, and a flat blue cartoon human/robot illustration that clashes with the rest.

### Supademo (supademo.com)
- **Score 3.5/5.** Tidy and modern, but generic: tight heavy grotesk, dotted grid, indigo gradients, G2 badge row.
- **Hero:** centred, "New" pill, headline about 72px in a heavy tightly tracked grotesk (Satoshi/General Sans Black-like), AI tool icons inline in the subline, one indigo CTA. Below: an indigo-to-sky gradient card showing a node diagram (prompt / UI change / Every Monday → outputs).
- **Palette/type:** #f4f4f2 with dot grid, navy #1f2433 band, indigo #4f46e5, soft lavender gradients.
- **Media down the page:** horizontal accordion of tall cards (Convert/Qualify/Close/Onboard/Train), 3-step cards with gradient tops, a tabbed demo frame (blank in capture), feature bento, integration icon grid, stacked testimonial deck.
- **Sections:** ticker → hero → dark trust band (G2 badges + logo board) → how it works → benefits accordion → demo formats → feature bento → integrations → testimonial deck → blog → wave-line CTA → dark footer.
- **Proof/conversion:** "200,000+ professionals at 3,000+ organizations", five G2 badges, logo board with a category dropdown.
- **Steal this:** the stacked-deck testimonial (centre card with cards fanned behind). **Cheap/dated:** scrolling news ticker above the nav; the indigo-gradient-on-dot-grid look is the 2024 default.

### Storylane (storylane.io)
- **Score 3.5/5.** Warm and distinctive thanks to landscape photography, but the type and component work are ordinary.
- **Hero:** left-aligned, headline about 80px in a regular-weight sans (Inter-like), second line in plum. Peach "Talk to RepX" button with avatar + plum "Book a demo". Below: a product window sitting on a photo of pink-orange rolling hills, with a floating AI chat input and a presenter avatar bubble.
- **Palette/type:** warm off-white #fbf7f3, plum #5c0f3d, peach, landscape photo tones; dark brown-black lower section over a desert photo.
- **Media down the page:** 2-up product cards with photo backplates and full-width plum "Learn more" bars; tabbed buying-stage panel with screenshots; customer quote cards with portrait photos over a dark landscape.
- **Sections:** promo bar → hero → logos → 2 product cards → buying-stage tabs → (blank band) → MCP prompt → testimonials on dark photo → showcase strip → CTA → plum footer.
- **Proof/conversion:** G2 4.7 (1600+ reviews) pinned on the hero image, "35 demos in 3 weeks" stat card, "#1 Demo Automation Software" chip.
- **Steal this:** a real landscape photograph as the stage for a software window. **Cheap/dated:** promo bar, a boxy nav with hard-edged buttons, and floating chat widgets crowding the hero.

### Tella (tella.tv)
- **Score 3.5/5.** Quiet, confident and relevant (it shows short-form vertical video), but the headline is undersized and the glitch texture reads as rendering noise.
- **Hero:** left-aligned, small headline about 32px ("All-in-one video creation") with a grey second line; one violet pill CTA. Below: a large rounded panel with tabs (Long form / Short form / Product demos / Video messages) and the video for each; in the full capture, the Short form tab shows two overlapping 9:16 talking-head clips. Background shows RGB pixel-glitch streaks.
- **Palette/type:** white/#fafafa, ink, violet #5b4cf5, glitch colours (lime, pink, cyan). Neutral grotesk, regular weight.
- **Media down the page:** large grey panels holding UI (recording over a spreadsheet, editor timeline, export dialog, share page) with feature chips under each; a 5x5 "Made with Tella" grid of real customer video thumbnails.
- **Sections:** hero → testimonial ticker → statement headline → feature panels (recording, editing, agent, export, share) → "everything after editing" 3-up → tool consolidation → made-with grid → FAQ → CTA → footer.
- **Proof/conversion:** small quote pills in a marquee, the made-with grid as social proof, single violet CTA.
- **Steal this:** the "Made with Tella" wall: a dense grid of real outputs is the most convincing proof for a video product. Also tabs that switch the hero video by format (long/short/demo). **Cheap/dated:** headline too small for a hero; glitch texture looks like a bug in stills.

### Loom (loom.com)
- **Score 3/5.** Competent Atlassian-corporate, nothing more. Big blue rounded blocks and a large logo wall.
- **Hero:** centred, headline about 60px in a bold humanist sans (Atlassian/Charlie Display), two pill CTAs. Below: a wide rounded video (radius 32px, deep drop shadow) of a man talking, big blue play button and "1 min" chip.
- **Palette/type:** white, Atlassian blue #1868db, pale tinted use-case cards (lime, lilac, blue, yellow), black enterprise panel.
- **Media down the page:** alternating feature rows with illustrated mockups (calendar, editor, code); use-case cards with webcam bubbles; enterprise device-stack render on a dark radial glow.
- **Sections:** promo bar → hero video → "400,000 companies" + 21-logo wall → agent promo (blue) → feature rows → security (black) → use cases → feature checklist → blog (blue) → enterprise (dark) → quote carousel → CTA card → footer.
- **Proof/conversion:** biggest logo wall here (Tesla, Disney, Goldman Sachs), counter-style headline, one quote.
- **Steal this:** the play button with "1 min" duration chip on the hero video (sets expectation, invites the click). **Cheap/dated:** generic illustrations, saturated full-bleed blue blocks, checklist section.

### Kapwing (kapwing.com)
- **Score 3/5.** Loud and energetic, but Helvetica-bold-on-gradient and 3D clip-art icons make it feel consumer-template.
- **Hero:** centred white headline about 80px in Helvetica/Arial bold with "anything" in bold italic, over a hot pink-red-orange silk gradient inside a rounded 48px panel. Prompt box, black full-width "Get started". Below: a video card overlapping the panel edge (spinner in capture).
- **Palette/type:** pink-magenta-orange gradient, black, white, #f5f5f5. Helvetica/Arial.
- **Media down the page:** tabbed video player (Cinematic Stories / Social / UGC / Brand), stacked persona cards with 3D icons, tool list with one active item + dark UI preview, timeline ruler under a gradient band, 3D orange video-player object.
- **Sections:** hero → video tabs → MCP (dark) → logos (floating tiles) → persona stack → core tools → gradient statement → AI tools → testimonials → CTA with 3D object → team → footer with giant wordmark.
- **Proof/conversion:** "30 million creators", Google 4.9 / Capterra 4.4 chips, one gradient quote card.
- **Steal this:** the timecode ruler under a gradient band as a section divider. **Cheap/dated:** Arial/Helvetica as the display face, 3D clip-art icons, oversized black pill CTA.

### Guidde (guidde.com)
- **Score 2.5/5.** Standard enterprise SaaS: blue-violet wash, icon cards, all-caps buttons. Nothing about the page says "video".
- **Hero:** centred, headline about 64px in DM Sans-like regular, "#1 AI platform" in blue. A row of six radio-button icon cards ("How can Guidde help you?"), uppercase blue and outline CTAs, logo marquee.
- **Palette/type:** pale blue-to-lilac gradient, royal blue #0a5cff, red logo, a yellow feature card.
- **Media down the page:** illustrated UI fragments (bar charts, numbered steps), a big empty video container, counters.
- **Sections:** hero → logos → use-case tabs → counters → AI adoption cards → review badges → feature card (yellow) → security → how-to video → testimonial carousel → footer.
- **Proof/conversion:** two logo rows, G2/Product Hunt/Chrome ratings strip, counters (stuck at 0% in capture), testimonial carousel.
- **Steal this:** nothing worth copying for our site. **Cheap/dated:** uppercase letter-spaced buttons, icon-card selector, generic gradient wash, empty media blocks, counters that rely on JS.

### FocuSee (focusee.imobie.com)
- **Score 2/5.** The clearest example of what to avoid: Poppins bold, gradient text, promo badges, many dark purple panels with empty media.
- **Hero:** centred, three-line headline about 72px in Poppins Bold with "Polished Videos" in a blue-to-pink gradient, a row of five starred feature labels, gradient "Free Download" + "Black Friday 30% OFF" badge button, purple light-wash at the bottom.
- **Palette/type:** black, violet-indigo gradients, teal and blue tiles. Poppins throughout.
- **Media down the page:** purple gradient panels with left text lists and empty right areas (videos not loaded), cursor-style picker, colour-filled tag tiles, tweet-card carousel.
- **Sections:** hero → recorder UI → AI visual focus → cursor → audio AI → subtitles → feature tile tabs → export → scenes tabs → testimonials → CTA → FAQ → mega footer.
- **Proof/conversion:** "Based on 3,200 customer reviews", celebrity-handle tweet cards, 60-day guarantee, repeated Black Friday buttons, comparison links in the footer.
- **Steal this:** nothing. **Cheap/dated:** gradient text, Poppins, discount badges in the hero, centre-aligned paragraphs everywhere, many near-identical purple panels.

---

## Group synthesis

### The 5 best-looking sites, ranked

1. **Cap.** Most consistent system: one module (tag pill → 44px centred headline → serif subline → rounded media card on a photo → tabs → caption) repeated with discipline. Sky photography and product UI on real landscapes make software feel physical, close to our "app in a real room" idea.
2. **Descript.** Strongest identity: oxblood ground, heavy serif at about 96px, coral-red accent, pixel-mono numerals. It shows a video company can look editorial, not just SaaS.
3. **Screen Studio.** Maximum restraint. Black page, one accent, one headline, then a big product video that is already moving and bleeds below the fold. The video is the design. (Full page did not capture; judged on the fold.)
4. **HeyGen.** The hero row of 9:16 videos with burned-in captions, category chips and a highlighted centre card is the closest existing pattern to selling reels. The rest is busy but well built.
5. **Trupeer** (tied with Synthesia). Editorial serif, olive palette, halftone textures, huge numerals in stat tiles. Synthesia's mixed-aspect video strip under the hero is the other move worth taking.

### What makes the good ones feel premium

- **One headline, big and tight.** Hero headlines run 64 to 96px with leading about 1.0 to 1.05 and slightly negative tracking. Two lines, rarely three. The weak sites either go small (Tella about 32px) or stack three lines of bold Poppins (FocuSee).
- **One accent colour, used only for the primary CTA and a few words.** Screen Studio violet, Descript coral, Cap pale blue. Weak sites use four or five accents (HeyGen, FocuSee, Kapwing).
- **A serif somewhere.** Cap (italic second line plus serif sublines), Descript (serif display), Trupeer (serif display) all feel more crafted than the all-grotesk pages. Pairing a serif display or a serif italic accent word with a neutral sans is the cheapest way to get out of "SaaS template".
- **Media gets a stage, not a frame.** The best pages put the product on something with depth: a photo of sky or landscape (Cap, Storylane), a soft photographic gradient (Synthesia), or pure black (Screen Studio). Rounded containers at 20 to 32px radius, no heavy borders, one soft shadow at most.
- **The media is already moving in the first screen.** Screen Studio's hero video is mid-zoom with motion blur; HeyGen's reels are playing with captions; Synthesia's strip shows burned-in titles. Static hero screenshots (Guidde, Arcade) feel dead by comparison.
- **Repeated section module plus generous vertical space.** Cap and Synthesia keep 160 to 200px between sections and repeat one layout, which reads as a system. Weak sites change layout every section.
- **Proof stays small and specific.** A Product Hunt pill above the headline (Screen Studio), a GitHub count in the nav (Cap), pixel-font stats with a customer logo (Descript). Restrained beats a 21-logo wall.

### What makes the weak ones look cheap

- Promo banners and discount badges at the top or inside the hero (FocuSee, Clueso, Synthesia's Cyber Week bar, Supademo ticker).
- Gradient text and Poppins/Arial display type (FocuSee, Kapwing).
- Uppercase letter-spaced buttons and icon-card selectors (Guidde).
- 3D clip-art icons and cartoon illustrations (Kapwing, Clueso's human/robot, Loom's illustrated mockups).
- Media that depends on JS and shows as empty boxes, spinners or "0%" counters (Guidde, FocuSee, Kapwing, Clueso). For a site selling video, a blank video box is the worst possible failure.
- Centre-aligned body paragraphs and many near-identical coloured panels (FocuSee).
- Decorative noise that reads as a rendering error in stills (Tella's glitch streaks).

### How OUR site should show its reels

1. **Hero = the reels themselves, vertical, already playing.** Take HeyGen's row of 9:16 cards (radius about 20px, captions burned in, muted autoplay loops), but cut it to 3 to 5 real reels, centre one larger and highlighted. Each card gets a small chip with the client app's name/category. No prompt box, no illustration.
2. **Pair one landscape "source" with the vertical "result".** Our pitch is a screen recording turned into a phone-filmed reel. Show a 16:9 flat screen recording beside the 9:16 reel it became, the same idea as HeyGen's "original vs generated" and Synthesia's mixed-aspect strip. This is the before/after that explains the service in one glance.
3. **Show the reel inside a phone, once.** One hero or near-hero moment with the reel in a real-looking phone frame (or held in a hand) sells "made for TikTok/Reels". Elsewhere, show reels frameless so the MacBook-in-a-room footage carries the realism. Do not put a device frame around every clip.
4. **Dark or warm stage, one accent.** Our footage is photoreal rooms and MacBooks. Put it on near-black (Screen Studio) or a warm deep tone (Descript oxblood) so the colour comes from the video, not the page. Keep one accent for the CTA.
5. **A "made with us" wall.** Tella's grid of real outputs is the strongest proof format for a video product. Build a gallery of vertical reels (4 to 6 across on desktop, 2 across on mobile) that play on hover/in view, each labelled with the app name. Real client work only.
6. **Duration and format chips on every reel.** Loom's "1 min" chip on the play button sets expectations. Label ours with length and destination ("0:15 · TikTok", "0:30 · Landing page").
7. **Motion that matches the product.** Our reels have a handheld camera pushing into a screen. Echo that with a slow scale-up of the hero reel on scroll (about 1.0 to 1.06) and a gentle parallax, nothing more. Avoid count-up numbers and scroll-reveal for anything essential.
8. **Never ship an empty video box.** Every video needs a poster frame (a sharp still with visible content), `preload="metadata"`, and muted, inline autoplay. Several sites in this group look broken in screenshots and link previews because their media had no poster.
9. **Type to go with it.** Headline 72 to 96px, tight leading, either a heavy serif (Descript/Trupeer direction) or a tight grotesk with one serif-italic accent word (Cap direction). Keep body copy short; let the reels fill the width.

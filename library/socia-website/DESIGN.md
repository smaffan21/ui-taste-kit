# Socia Design Guidelines

This file captures the current Socia marketing design direction. Use the homepage as the reference surface unless the user says otherwise.

## Source of truth

- Home page: `src/pages/Landing.tsx`
- Partnerships page: `src/pages/Partnerships.tsx`
- About page: `src/pages/About.tsx`
- Shared header: `src/components/LandingRefreshNav.tsx`
- Shared tokens, responsive behavior, marquee, and marketing styles: `src/styles/landing-refresh.css`

## Design direction

Socia is business-first: a UAE team companies hire for hackathons, workshops, and technical events, with AI integration and workflow automation as the secondary service. The builder community is a supporting strength, not the primary sales proposition. The site should not feel like a generic SaaS landing page or a busy event poster.

Use:

- Large editorial display type for true hero statements.
- Warm off-white backgrounds with restrained accent color.
- Strong alignment, simple sections, and generous whitespace.
- Plain-language copy that says what Socia does without institutional jargon.
- Real Socia/community assets when available.

Avoid:

- Decorative labels that do not help users scan.
- One-off page-specific headers.
- Overbuilt cards, nested cards, or decorative UI chrome.
- All-caps eyebrow text.
- Unnecessary numbered steps, colored dots, and small arrows.
- Animated hover lifts on logo strips.

## Header

Home, Partnerships, and About must use the same shared header.

- Component: `LandingRefreshNav`
- Logo: `src/assets/Colored_Black.png`
- Default CTA: `Follow @socia.ae`
- CTA URL: `https://www.instagram.com/socia.ae/`
- Main navigation: For partners, About, Events, FAQ.
- Keep the Notch link in the footer, labeled `Notch`, and out of desktop and mobile headers.
- Keep Blog in the footer when published posts are available; omit it from desktop and mobile headers.
- Keep the centered header shell capped at 960px. This is a width reduction only: retain the 90 by 50px logo, original vertical padding, and existing mobile gutters.
- Header nav should not change page-to-page unless a product page has its own separate navigation.

Do not reintroduce separate `Join Socia`, `Partner with us`, `Email us`, or page-specific header CTAs on the Socia marketing pages. Put those actions in the page body or footer where the user has more context.

## Layout and alignment

Use `--landing-maxw` from `src/styles/landing-refresh.css` for the main marketing pages.

Current intent:

- Content should feel centered and stable, not stuck to the far left.
- On the homepage, event cards and institution headings share the hero, intro, stats, FAQ, and footer content edges. Avoid adding inner padding to their already inset containers.
- Home, Partnerships, and About should share the same visual left edge.
- Heroes can be asymmetric, but the page container should stay consistent.
- Partnerships should align with the homepage rather than using a separate centered hero language.
- Use full-width section bands or unframed layouts. Use cards only for real repeated items, framed tools, modals, or specific stats.

On phones up to 600px, the homepage hero uses a prominent event headline, a smaller AI statement, one concise summary, and two stacked action rows with context and large tap targets. Replace the longer desktop introduction panels at this size so the event portfolio follows the actions without repeated pitches. Keep the full desktop panels on larger screens.

Current token:

```css
--landing-maxw: min(calc(100vw - clamp(20px, 4vw, 56px)), 1480px);
```

## Typography

Use the existing font roles:

- Display: `Inter Tight`
- Serif accent: `Fraunces`, mostly for intentional italic emphasis in hero lines
- Mono: `JetBrains Mono`, only when the small technical label genuinely helps

Rules:

- These typography rules apply to every Socia surface, including admin pages, dashboards, forms, cards, and marketing pages.
- Never use all-caps or CSS-forced uppercase for ordinary labels, status text, navigation, or supporting copy. Acronyms may keep their natural capitalization.
- Never use wide letter spacing on labels or supporting text.
- Do not use monospaced type for ordinary interface copy. Reserve it for genuinely technical content such as code, identifiers, or structured numeric data.
- Do not place decorative kicker or eyebrow text above headings. Labels such as `Private workspace`, `Socia CMS`, `Carousel`, and `Archive` should not be used as visual decoration.
- Remove small text above section titles when it is decorative.
- Keep headings sentence case or natural title case depending on context.
- Keep hero type large only in true hero sections. Smaller panels, cards, and footer content should use tighter sizes.
- Do not scale font size directly with viewport width outside controlled `clamp(...)` values.
- If there is room, use it. Do not cap headings or copy with a narrow `max-width` (for example `60ch`) that forces a line break while space is free beside it. Let text run to the width of its container or column and wrap only when it reaches the edge. Narrow widths are for genuinely narrow columns, not for forcing a shape.

## Copy and CTA hierarchy

The shared header CTA is `Follow @socia.ae`. The two homepage hero panels lead to `Start a project` (`/partnerships#contact`) and `Explore events` (`/events`), with identical destinations on desktop and mobile. Instagram and LinkedIn are the ongoing community update channels.

Use:

- `Follow @socia.ae` for Instagram CTAs.
- `Stay updated on the latest hackathons and opportunities.` for broad update copy.
- WhatsApp community CTAs at the bottom of the page or in context-specific community sections.
- Email CTAs for partnership/contact moments after the partnership value is clear.

Avoid:

- Putting WhatsApp as the first hero/header CTA.
- Repeating explanatory Instagram copy if the CTA already makes the action obvious.
- Internal labels such as `For builders`, `For partners`, `What is Socia?`, `Partner outcomes`, `Service tracks`, `Who we work with`, `Engagement model`, `Why Socia`, and similar small section tags unless the user explicitly asks for them back.

## Lines and shadows

- No decorative lines. Do not put rules above or below cards, steps, stats or list items (for example a line above The problem / What we built), and do not put vertical accent bars beside list items, quotes or bullet points. Separate content with spacing, type and background instead. Functional lines are fine: table rows, form borders, a timeline spine that shows progress, and a card's own outline.
- No shadows anywhere on the site: no box-shadow, drop-shadow or glow on cards, buttons, images, text or floating UI. Two exceptions stay: the shared header bar (and its mobile menu panel) keeps its soft shadow, and focus rings or status halos drawn as `0 0 0 Npx` rings are outlines, not shadows. The only exception is when a task explicitly asks for a creative or experimental design. Use borders, background contrast or a backdrop blur to lift floating elements instead.

## Cards and content blocks

The homepage community section uses a four-card bento: a large 1,000+ community card on the left, 4+ events and 9 partner organizations above a wider AI tools card on the right. Cards use a thin 3px white frame with a 1px line ring and the warm landing palette: a light orange tint for the community card, neutral for events, white for partners and the AI tools card. Do not bring the For partners navy or blue into this section. Photos are square-edged and full-bleed: the community card ends in one large photo beside two stacked ones, split by 3px white gutters that continue the frame. Never tilt or round photos, and do not add loose decorative photos to stat cards. The events card lists the three most recent published events with their month and links to each. The AI tools card cycles through the same four mockups as the For partners AI section in neutral colours with an orange highlight, with the tool list beside it from 601px, and only plays once it is on screen. The partner card shows MBZUAI, Odoo, startAD, NMSS, 42 Abu Dhabi, then AI Tinkerers; event sponsor records stay independent. On phones, stack the community and product cards around a two-column pair of smaller stats. The hero has two panels: events on the left (orange Explore events button) and solutions for businesses on the right (blue Start a project button). Solution cards are white with blue (#198ce5) animated line illustrations; keep orange for events and blue for solutions, including the blue phone Start a project action. Keep the solutions to a few concrete tools (customer support assistant, document and contract processing, grant application review built with NMSS UAE, knowledge assistant, sales follow-up) rather than a long list of generic capabilities. Workflow automation is no longer listed as a tool. Describe the NMSS work in general terms only: no application data, criteria, figures, or internal product details. Do not name prospective clients from proposals (for example the sales and service follow-up work) until they have signed and agreed. From 901px wide, each panel shows its own scrolling row under its copy: event photos on the left, solution cards on the right. With a mouse, hovering a panel expands it and its row to full width and hides the other. Below 901px the panels stay static without rows and the square-edged, image-only photo strip sits full-width at the bottom of the hero, with no heading: no links, captions, navigation arrows, or play/pause controls. It scrolls on desktop and phones without stopping on interaction, while respecting reduced-motion preferences. The strip, the community section copy, card photos, partner logos, and AI tools card copy are editable in the Homepage tab of /admin/events (stored in `site_content`). Empty photo lists draw a fresh mix each visit from the Photos tab (the `photo_library` key: add or remove only, no titles), with each spot taking its own slice so photos do not repeat; with an empty library they fall back to published event media. Library uploads are stored as 480, 960 and 1600px WebP and rendered with `srcset` through `SitePhoto`, which fades each photo in over its average colour. Keep Instagram and LinkedIn with their logos in the community card, without a Join the community link. Use #fd8735 for orange accents, never #bc480f. Accent text that used to be orange (italic heading accents, the community `+`) uses the logo gradient token `--landing-logo-gradient`; on Partners, heading accents use `--landing-blue-gradient` instead.

For published event highlights:

- Do not show `01`, `02`, `03`.
- Do not show colored dots next to numbers.
- Do not show decorative arrows in the card header.
- Do not prefix metadata rows with arrow glyphs.
- Let the title start near the top of the card.
- Keep supporting metadata plain and readable.
- Align Selected work cards on the same top edge and show sponsor logos using the shared homepage event card.

In general:

- Card content should explain the actual offering, not decorate the layout.
- Use icons or visual affordances only when they clarify function.
- Avoid nested cards.

## Logo grids

Logos live in `LogoGrid`: plain white boxes split by hairlines, no outer border or rounded corners, static, with a plain label above saying what the logos are. Home shows the campuses members come from ("Builders from these campuses are in the community."); Partners shows the organisations we've worked with, from the CMS partner logos. Logos are black and white and colour in on hover; nothing moves.
- Hover should not translate logos upward or otherwise move them.
- Keep logos evenly spaced.
- If a source logo has extra canvas or appears visually small, use a targeted modifier class rather than changing every logo.

Current known logo adjustments:

- `zu`: padded mark scale
- `aus`: stronger padded mark scale
- `adu`: wide mark scale
- `uowd`: wide mark scale

## Footer

The footer should be quiet and compact.

- Keep the large `Socia.` footer word smaller than the earlier oversized version.
- Set the footer word in `DM Sans` with the logo gradient (`#ff7a00` to `#f25546` to `#c8105e`).
- Do not re-add footer labels like `On a mission` or `Partner with us`.
- Keep the footer paragraph direct and low-friction.

## Motion

Motion should support scanning, not compete with content.

Use:

- Subtle reveal transitions already present in the refresh pages.
- Small button/link feedback where it does not cause layout shift.

Avoid:

- Logo hover lifts.
- Decorative motion that changes layout or distracts from copy.
- Reintroducing multiple competing animations in one viewport.

## Responsive behavior

Before finishing a visual change, check:

- Header on desktop and mobile.
- Hero alignment against the rest of the page.
- Long button text and paragraph wrapping.
- No text overlap.
- No clipped CTA labels.
- Cards keep stable dimensions and do not jump on hover.

Use responsive constraints such as `clamp(...)`, `minmax(...)`, max widths, and explicit grid behavior rather than brittle fixed widths.

## AI workshops page

Show the work, don't describe it in boxes. Departments are one scene (`HandOver.tsx`): a pile of recognisable things (invoices, WhatsApps, a notepad), an agent ringed by the real app logos in `public/apps`, and the finished work to approve. It plays by itself after a few seconds, and approving is always the visitor's click. Paper may sit at an angle; photos stay straight. Use photos from our own events, never generated people.

## When adding a new Socia marketing page

Start from the current Home/About/Partnerships refresh pattern:

1. Wrap the page in `landing-refresh`.
2. Use `LandingRefreshNav` with `Colored_Black.png`.
3. Use `--landing-maxw` for the main container.
4. Use natural-case headings and avoid decorative eyebrow labels.
5. Use the shared Follow @socia.ae header CTA; keep Instagram and LinkedIn visible in the footer.
6. Put WhatsApp/community conversion near the bottom unless the user asks otherwise.
7. Run `npm run build`.

## Business-first refresh

- Home restores the original editorial layout: the new events/technology headline, two hero panels, Events, the UAE community introduction, community metrics, institution marquee, and the combined old/new FAQ.
- The project panel carries the events/AI subtitle without an em dash. The events panel carries the 1,000+ builder-community copy.
- Keep the new published event cards and visible Explore all events button. Omit sponsor/partner logos from homepage event cards; keep them on Events and Partnerships cards and in event details.
- Do not restore Three ways we back builders or the separate homepage service sections. Services, About, and Events retain the business-first positioning.
- Services gives event delivery more space and earlier placement than AI work. Selected work uses published CMS descriptions, photography, and recorded sponsor/partner roles without invented outcomes.
- Present capabilities through business needs, not unsupported client, integration, savings, or security claims.
- Notch remains in the footer and can appear in the community bento as an existing Socia product, not as proof of client automation work.
- Events is a portfolio with registration embeds only on the Events page. Published highlights remain visible even when no registration is open.
- Use native linked cards, explicit image dimensions, lazy loading, readable supporting text, and compact loading/retry states.
- At 390px wide, keep the long headline readable and both quick hero CTAs visible; stack the two supporting panels below.
- Click analytics use only placement and service category. Inquiry and registration clicks are not completed conversions.
- Shared business copy lives in shared/marketing.js; keep client metadata, static prerenders, and Worker SEO aligned.

## About and Partners page flow

- About leads with one introduction and the team portraits, then a warm community-origin section with one project invitation. Do not split the hero into repeated paragraphs separated by rules.
- The Partners hero covers both halves: `Events and AI,` with `built for your company.` on its own line, then one sentence on events with 1,000+ builders and AI tools for everyday work. Section intros on Partners run full width so headings and their one-sentence copy sit on one line where the screen allows.
- Partners moves from a concise hero straight into the events half (a count-up stats row in outlined boxes from the homepage CMS numbers plus up to 500 registrations per event and 7 emirates; below 1100px the network size sits alone, centred, above an even grid of the other four, with no separate events intro, ), what partners come for (talent, brand, adoption, new ideas, each with an animated flow and how it is measured), how we run a hackathon, with no deliverable pills (Before, as a large-type scroll index with a pinned photo panel: success criteria, end-to-end design, filling the partner's gaps, screened builders, mentors and expert jury, a crewed volunteer team; On the day: the 07:30 to 18:00 photo timeline; After, as an inbox of what arrives with its timing: photos and certificates within 3 days, project catalogue, a hiring shortlist with CVs, recap video and interviews 1 to 2 weeks after, results against the agreed targets, and builder follow-through), then the AI half and a combined process/contact section. Partners has no published-work gallery; event recaps live on Events. The hero has one Start a project action and no on-page links; the floating Events | AI switch handles moving between the two halves.
- The two halves are marked with `data-half="events"` and `data-half="ai"`. A floating Events | AI and automation switch (`ServiceSwitch`) sits bottom right on desktop and as a compact Events | AI pill at the bottom centre on phones. It appears once the events half starts, slides orange for events and blue for AI, jumps between halves on click, and hides before the process/contact section. Events accents are orange (#fd8735); the hero glow, AI band and contact panel stay blue.
- The AI band is a pinned stack on the deep blue background (`AiStack`): the heading, intro and a list of the four tools stay pinned on the left while four cards slide up and stack, so the blue band fills the screen until the last tool. Each card pairs the copy (title, description, NMSS UAE credit where it applies, Good for) with an HTML mockup of the tool working that plays once when the card lands: grant review table and evidence, a CRM record next to a WhatsApp thread, an HR answer with its sources. Mockups use real UAE and UAE-present organisations and tools for relevance (Khalifa University, Zayed University, NYU Abu Dhabi, AUS, Al-Futtaim Toyota, e&, Salesforce, SAP, Microsoft Teams); people and figures stay invented. On phones the cards stop pinning and show the mockup above the copy.
- Partners has one hero project CTA and two service-specific email actions together at the end. No inquiry buttons inside capability sections.
- In these editorial pages, orange actions and orange pills use white text. Secondary actions use a solid blue background with white text, never near-invisible white outlines. On Partners, the hero Start a project and the AI contact action use the homepage glossy blue; the event contact action stays orange. Include visible hover and keyboard-focus states.
- The About roster has six people: Aditya (CEO and Outreach), Adam (CTO), Syed (COO and Community), Sultan (CPO), Maria (Community), and Hamzeh (Events Lead). Preserve their portrait assets and LinkedIn destinations. Use six columns on wide screens, three on tablets, and two on phones.
- Preserve the homepage layout. Shared navigation changes apply across marketing pages.

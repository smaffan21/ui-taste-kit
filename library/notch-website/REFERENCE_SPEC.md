# Notch reference specification

Inspected 10 September 2026 in connected Chrome. Source: https://flowing-process-840895.framer.app/. The Framer project is read-only; this is an independent implementation.

## Layout and typography

- Order: floating navigation; hero and large media; affiliation strip; Prepare/Present/Record/Recap; sticky features; capabilities bento; dark industries; two pricing cards; testimonial carousel; eight FAQs; footer.
- Desktop content: 1200px maximum, 40px minimum gutters. At a 1440px viewport Chrome reserves about 15px for the scrollbar. Most sections have 100px vertical padding and 60px heading-to-content gaps.
- Background #f4f2ee; industry background #212121; primary accent #82d7ff; white card frames. Body #605f5f; text black. Footer subtly darker warm neutral.
- Owner update, 22 September 2026: navigation hover uses the brighter hero/workflow accent #0094e6 via `--blue-accent`; #82d7ff remains the filled-surface/button blue.
- H1: PP Neue Montreal Medium 500, 68px / 74.8px, -0.3px tracking, max-width 700px. Heading top 150px. Hero paragraph 18px / 24.3px, max-width 560px, 16px after heading. Buttons 32px after text, 16px apart. Hero media starts at approximately y502, 1200 × 793, radius 24px; 60px above and 80px below.
- H2: same face/weight, 46px / 50.6px, usually max-width 500px. Feature heading left aligned. Body Geist Regular 400; 18px / 24.3px introductions, 16px / 25.6px card text. H3 cards 20px / 24.8px. Nav/button labels Geist 500, 16px; do not inherit heading font.
- Nav: fixed centered pill at 16px, about 840 × 60px; white background, restrained warm shadow, 44px blue download control. Nav pricing URL in Framer points at a separate template page; implementation maps it to the actual pricing section.
- Workflow: four columns, 24px gaps, 282 × 302px media, radius 24px; title 24px below media, body 8px after title.
- Features: 240px sidebar; 120px separation; 840px card stack. Outer card white, padding 8px, radius 24px; inner 824 × 400, radius 16px. Text 45%, media 55%; 32px text padding, bottom aligned. 24px between cards.
- Capabilities: 1120px bento, 24px gaps; 357/739px alternating widths, 513px height. White 8px frame, radius 20px; inner radius 16px; content padding 24px.
- Industry grid: three columns, six cards, 32px internal padding, 80px pixel icons, 32px icon-to-copy spacing. Preserve visible Notch-specific copy; generic automation subtitle is an approval placeholder.
- Pricing: two 592px cards, 16px gap, approximately 572px tall. White 8px frame, 28px inner padding, 46px prices, full-width pill CTAs. Use Plus $7.99/month and Pro $13.99/month (owner decision, 23 September 2026). Preview actions use sandbox checkouts; production checkout remains disabled pending signed-in account integration. See POLAR_PRODUCTS.md.
- Testimonials: centered 350 × 390px card, receding neighboring cards and previous/next controls in a 707px stage. Fictional people/quotes replaced with explicit development placeholders.
- FAQ: 600px wide, 16px gaps, 16px radius, thin neutral border; open row white. 16px question and 14px answer. Native accessible disclosure behavior substitutes for Framer's unlabelled interactive containers.

## Scroll behavior

Desktop sidebar and cards pin at 120px. Heading scrolls away. Cards share the same sticky top and later siblings cover earlier siblings. No scale, rotation or blur on feature cards. Native document scroll reverses the progression and releases the last card when the parent ends. Sidebar appears observational, without link/button roles or a verified navigation action; implement a non-interactive ordered progress list. Active treatment is pale blue with a blue number. Inspect incoming-card threshold around viewport middle during QA.

## Responsive observations

Framer breakpoints: desktop >=1200; tablet 810–1199; phone <=809. Tablet H1 is 52/59.8, H2 42/50.4 and H3 18/22.32. Tablet sections use 60px padding and 40px heading gaps; workflow has two columns retaining its media aspect ratio. Feature inner cards are 300px tall with a 25% sidebar, 70% stack and 5% gap. Industry cards become two columns with 60px icons and 24px padding. The reference's tablet bento overflows at a fixed 1120px width; the implementation keeps it within the viewport.

At 768, phone layout uses a centered 500px container. At 390, 16px gutters; H1 42/48.3, H2 36/43.2 and H3 18/22.32. Hero media outer height is 641px (the nested source area is 593px plus vertical padding). Workflow becomes one column with 24px row gaps. Features hide sidebar; media moves above text, 300px media height and 24px text padding; cards remain sticky at 120px. The reference's nav and hero controls overflow on narrow phones. The implementation fixes that clipping and exposes compact navigation, also below 1000px where translated navigation needs more room. On short screens, remove feature pinning if a whole card cannot be read.

Reference feature headings, section headings and marketing paragraphs use balanced wrapping. Body paragraphs have -0.1px tracking. Tablet/phone hero paragraphs use 27.9px line height. These details were verified and applied during comparison rather than substituting manual line breaks.

## Assets and content boundaries

PP Neue Montreal Medium WOFF2 was recovered from the user's published Framer project, as were Geist 400/500, Notch artwork and blue background textures. Typography uses real font files, no synthesized heading weight. Deployment rights for the custom font should be confirmed with the owner before public launch. Asset provenance is in qa/reference-assets.json.

Do not reuse Fantom agents/search/folder UIs, fictional avatars/endorsements, template social destinations, or an unconnected newsletter form. Keep clean reusable media areas, real Notch wording, and explicit editorial placeholders. Historical email image paths come from the migration contract. Legal pages preserve the old published text for review, with an explicit local review notice; they are not approved new policies.

Reference screenshots and geometry snapshots are under docs/qa. Full-page geometry is not proof of completed interaction QA; see QA.md for actual checks.

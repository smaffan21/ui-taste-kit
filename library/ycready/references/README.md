# YC Ready: design references

Captured 27 November 2026. **Open `index.html` in a browser** to see every capture as a gallery. Each card links to the full page, the mobile view and the live site.

44 pages from 41 sites, each saved as a desktop first screen, a desktop full page and a mobile first screen. There is also one real Stripe checkout (ShipFast).

| Folder | What's in it | Why it matters |
| --- | --- | --- |
| `screenshots/1-yc-official` | YC home, Apply, Interview Guide, Startup Directory, Startup School, Co-Founder Matching | The visual language founders trust, and components to adapt (company cards, filters) |
| `screenshots/2-accelerators-vcs` | a16z speedrun, Techstars, Antler apply, Entrepreneurs First, South Park Commons, Neo, PearX | How other programmes present applying, terms and dates |
| `screenshots/3-yc-prep-tools` | YC PrepApp, YC Roaster, YC Insights (+ checker), Andi YC Advisor, Rize (AI reviewer + programme), HireCade, YC Interview Simulator, Round Funded, FounderHQ, Leland | Direct competitors: what to beat |
| `screenshots/4-investor-tools` | Angel Match (home + pricing) | The paid investor-list benchmark (about $22.5K / 30 days on TrustMRR) |
| `screenshots/5-trustmrr-performers` | Rezi, Advise.so, DataFast, ApplyAll, Hirevire, Road to Offer, MagicSlides, CodeFast, ShipFast, TrustMRR, Poach.vc | Products with verified revenue: how they sell |
| `screenshots/6-checkout-flows` | ShipFast → Stripe Checkout; CodeFast and HireCade buy buttons | What happens after "buy" |

TrustMRR revenue for the last 30 days, verified through payment providers and read from each startup's public TrustMRR page on 27 November:

| Product | Revenue | What it is |
| --- | --- | --- |
| Rezi | $200K | AI resume builder with a resume score |
| Advise.so | $35K | Paid marketing community |
| DataFast | $27K | Analytics |
| ApplyAll | $24K | Job applications done for you |
| Angel Match | $22.5K | Investor database |
| Hirevire | $13K | Video candidate screening |
| Road to Offer | $7.6K | AI case-interview practice |
| MagicSlides | $7.4K | AI slide decks |
| Poach.vc | $3.2K | Founder leads for VCs |
| CodeFast | $3K | Coding course |

Not captured:

- OpenVC is behind a bot check, and I did not try to get round it.
- Sequoia Arc's page now returns 404.

Scripts to re-capture are `capture.py`, `capture_extra.py` and `build_gallery.py`. They need Python Playwright and installed Chrome.

---

## The brief: what YC Ready should take from all this

### 1. The hero input is the product

- **Rezi:** an upload bar ("Upload or drop your resume") with a **"Score resume"** button.
- **MagicSlides:** one chat-style box that accepts PDF, DOC, PPTX, images, MP4 and YouTube links.
- **DataFast:** one `website.com` field with "Add my website →".

**For YC Ready:** one box in the hero, labelled "What are you building?", with chips for **Deck · YC draft · Video link · Website**. The button says **"Check if I'm YC ready"**. No name, email or template first.

- **YC Roaster's mistake:** six required fields before any value.
- **Rize's mistake:** a "Download Template" step before any value.

### 2. Show the output before asking for input

- **Rezi** puts its **87 "Good" gauge** and fix suggestions beside the drop zone.
- **Poach.vc** shows a sample digest and a **"Download full example CSV"** link.
- **Road to Offer** shows its counters with a **"How we count"** link.
- **YC Roaster** hides its example feedback behind a click. **Andi** shows none.

**For YC Ready:** above the fold, a sample report card (an example startup with Ready / Close / Not yet in each area and one cited source). Under the paid offers, a sample investor-list row and a sample review page.

### 3. Narrow the user first

- **Road to Offer** puts **"Which firm are you preparing for?"** logo tiles right in the hero, including "I don't know yet".
- **Antler's** form has a stage radio with a one-line description for each option.

**For YC Ready:** after the one-liner, ask "Where are you?" with tiles for idea · building · launched · making money, and "Which batch?" with tiles for Spring 2027 · later · not sure.

### 4. Scores must never contradict themselves

YC Insights' checker shows **85/100 "Clear and believable" next to "9 answers are blank."** Rize states different numbers on two pages: 954 vs 1,000+ reviewed, and 3 vs 20 selected.

**For YC Ready:** every rating comes from what was actually submitted and cites its source. Missing input shows "Not checked: add your deck to see this", never a score. Each claim gets a footnote marker, as YC's home page does with "[1]".

### 5. Pricing that feels safe

- **Guarantee in the headline:** ApplyAll's "Real interviews. Real companies. **Or your money back.**"
- **Guarantee under every button:** Road to Offer's "7-day money-back guarantee". ApplyAll's "No subscription · 30-day guarantee".
- **One-time payments, said plainly:** ApplyAll's "One payment. No subscriptions." ShipFast's "Pay once." CodeFast's "Access forever (no subscription)".
- **Anchors and bundles:** strikethrough prices, plus a **bundle card** (ShipFast and CodeFast: $648 → $299). Hirevire: "MOST POPULAR" on the middle card and "Save $600/yr".
- **A who-it's-for line on every tier:** Hirevire, in pink.
- **A ✓/✗ feature grid** with "No hidden fees" under it (Angel Match).

**For YC Ready:**

- Three human products as one-off prices, each with a one-line who-it's-for and a refund promise. For example: "Review not delivered in 72 hours? Full refund."
- A bundle card ("Full prep": review + investor list + mock, shown against the summed price).
- Price on the button: **"Get my review: $149"**.
- HireCade's "Session Snapshot" card is a good template: format · who leads · turnaround · recording · not affiliated.

### 6. Checkout in one step

- **ShipFast's buy button goes straight to Stripe Checkout.** The **coupon is already applied**, Apple Pay and Link sit on top, then only email and card, then "Pay". There is **no account step**.
- **DataFast** shows "$0.00 due today" on its trial.

**For YC Ready:** button → Stripe or Polar checkout → a thank-you page that collects what the reviewer needs (or reuses the report profile). Accounts come later, through a magic link.

### 7. Proof that founders can check

- **ApplyAll:** a wall of raw screenshots (texts, emails, LinkedIn posts, even a cancellation reason: "I FOUND A JOB WITH YOUR SOFTWARE!") and video testimonials with "View LinkedIn profile".
- **DataFast:** real embedded X posts.
- **YC Co-Founder Matching:** claim + face + name + credential chips, captioned "(Actual founders who met on this site and got funded by YC.)"
- **The weakness to beat:** YC PrepApp, HireCade and FounderHQ never name or show their reviewers.

**For YC Ready:**

- Every reviewer gets a card: photo, name, company, batch, LinkedIn.
- Outcomes are self-reported and dated: "Got an interview, W27".
- Never use invented counters.

### 8. Trust and privacy next to the input

- **YC Roaster:** a green **"Privacy, plainly"** box beside the form.
- **HireCade** has the clearest disclaimer of the set: *not affiliated with, endorsed by, or run by Y Combinator, and no outcome is promised*.

**For YC Ready:**

- A privacy line above the drop box: "Not a fund. Not shared. Deleted on request. Never used to train models."
- The non-affiliation line, stated plainly, in the footer and the FAQ.

### 9. Look credible without copying YC

What founder-trusted sites share:

- a warm off-white background with near-black text
- an editorial serif for headlines, a plain sans for body
- one accent colour, used mostly on the main button
- real photos of named people
- specific numbers instead of adjectives
- one primary CTA and plenty of whitespace

**For YC Ready:**

- **Type:** keep the serif + sans pairing, with a different serif from YC's.
- **Colour:** **no orange.** Every competitor (YC PrepApp, YC Roaster, YC Insights, HireCade, FounderHQ, the simulator) is YC orange. That makes them look like knock-offs and gives YC Ready a free way to stand out. Use ink blue or deep green.
- **Background:** use a different tint from YC's cream.

### 10. Components to build, and where each comes from

| Component | Source to study | Use in YC Ready |
| --- | --- | --- |
| Company card: logo, name, location, one-liner, batch chip + industry chips | YC Startup Directory | "Similar YC companies" in the report. Use a neutral batch chip, not orange. |
| Filter rail with counts | YC Startup Directory | Browsing the investor list: stage, check size, region |
| Deadline strip with countdown | Facts from YC Apply (they're buried in prose there); countdown styling from CodeFast/Rezi | Site-wide banner, for example "Spring 2027 · projected 8 Feb · 73 days". Keep it honest. |
| Score gauge + fix list | Rezi | Per-area result display |
| Stat tiles | PearX, Co-Founder Matching | Report summary and sub-scores |
| Service card with a small-caps meta line ("6 MONTHS · NO COST OR EQUITY") | South Park Commons, HireCade Session Snapshot | Paid tiers, for example "72 HOURS · 2 ALUMNI · $149" |
| Narrow long-form article layout | YC Interview Guide | The written report and the guides |
| Accordion FAQ in founders' words | PearX | "Is this affiliated with YC?" first |
| "Not ready yet?" secondary link under the main CTA | YC Apply ("Sign up for reminders") | Email capture for deadline reminders |
| Mode toggles with plain descriptions | YC Interview Simulator ("Interruption mode… 8 to 18 seconds") | Interview pack settings |
| Results table preview | Round Funded (reply rate, check size, stage chips) | Investor-list sample |

### 11. Tone note on interview prep

YC's own Interview Guide says rehearsing beyond the basics is "not useful and is often counter-productive". Position the mock interview to agree with that: it sharpens how clearly you explain your company and your numbers, not a script.

### 12. Things to avoid (all seen in these captures)

- Contact-details walls before value (YC Roaster)
- Hidden prices (YC PrepApp, FounderHQ, Round Funded)
- Self-contradicting scores (YC Insights) and numbers that differ between pages (Rize)
- Fake-feeling scarcity: "(7 left)" (ShipFast), "Limited Spots Left" (Advise). Founders notice.
- Popups over the hero or pricing (Rezi's app popup, TrustMRR's data modal, cookie banners over proof)
- Pages with most items marked "coming soon" (YC Insights: 41 of 46 databases)
- Using YC's logo or orange (Rize, the simulator)

---

## Notes by site

### Competitors: YC prep tools

| Site | Hero and CTA | Input → value | Price on page | Weakest point |
| --- | --- | --- | --- | --- |
| YC PrepApp | "Get 3 YC alumni reviews in 5 days. Guaranteed." · "Start Your Application" | Sign-up, then form + deck | None ("It's Free") | No price, no sample, faceless alumni; also courts angels |
| YC Roaster | "Get your YC application roasted — free." | 6 required fields, then paste/upload | Free | Wall before value; alumni review is a lottery; sample hidden |
| YC Insights checker | "FREE TOOL · NO SIGNUP" | 10 textareas; button needs 3+ answers | $29 / $49 / $99 packs, $190/yr | Long; 85/100 shown with 9 answers blank; no human |
| Andi YC Advisor | "Free AI-powered advice… built by YC alumni" | One paste box (load / clipboard / file) | Free | No output preview; alumni only for "top 3%" |
| Rize (Razorpay) | "AI YC Application Reviewer" | Download template → upload | Free | Numbers differ across pages; YC logo used heavily |
| HireCade | "YC Application Review" · "Reserve Your Spot $499" | Book a seat | $499 one-off, group session | Reviewers never named; no free taste |
| YC Interview Simulator | "70+ real YC questions · interruption mode · free forever" | Two toggles → start (zero steps) | Free | No feedback or recording afterwards |
| FounderHQ | "Before you submit to YC, find out where your application breaks." | Booking embed (captured empty) | Not shown | No price, no faces |
| Leland | "Break into Y Combinator — Full Application Support" | Select an option / free intro call | $255 for 3h (packages $630 to $3,890) | Generic coaching; copy-paste text mentions "each school" |
| Round Funded | "Raise money from 60,000+ active vetted investors" · "Takes 4 minutes" | Profile once | Not on homepage | Mass-outreach framing |
| Angel Match | "Connect with thousands of investors in seconds" | Free sign-up, 3-day trial | $47 / $79 / $279 a month (Black Friday; normally $59 / $99 / $349) | Volume over fit; no human check; subscription |

### What the TrustMRR performers do well

- **Rezi ($200K):**
  - The Black Friday deal is the whole hero: "~~$29~~ $8.70", "You save $60.90", code applied at checkout.
  - It shows a score gauge and a "Score resume" upload bar.
  - Pro bundles a **monthly human expert review**, which is the same AI + human model as YC Ready.
- **ApplyAll ($24K):** an outcome guarantee in the headline, raw screenshot proof, one-off prices ($299 / $349) and buttons that say "Get me interviews →".
- **Advise.so ($35K):** "Apply to Join" makes a $169/month membership feel selective. Its closing question, "Are you ready to join…?", is close to YC Ready's own.
- **DataFast ($27K):** a one-field hero, handwritten notes on the demo ("people are addicted"), and "$0.00 due today".
- **Hirevire ($13K):** a pricing trust strip ("No sales call to buy · Cancel the month you hire") and "7 days free · No credit card" under every button.
- **Road to Offer ($7.6K):** a segmenting picker in the hero, "your first full case is free", a 90-day "best for recruiting season" plan, and a money-back guarantee under each button. The seasonal plan matches YC's deadline cycles well.
- **MagicSlides ($7.4K):** a multi-format drop box and a live "13.6k PPTs created in the last 30 days" counter.
- **ShipFast / CodeFast (Marc Lou):** "By Marc Lou" with a face, a pay-once bundle card, and Stripe Checkout with the coupon pre-applied.
- **Poach.vc:** shows the deliverable itself, a table of example signals and a downloadable sample CSV. This is the model for the $79 investor list.

### YC and accelerators

- **YC:**
  - Warm off-white, serif headlines with italic emphasis, footnoted claims.
  - Real partner photos captioned with company and batch.
  - Black pill "Apply" button.
  - Deadlines buried in prose, which leaves room for a clearer deadline strip.
  - The directory card and filter rail are the best components to adapt.
- **a16z speedrun:** grotesk type, video hero, "What you get" number cards, and a chat-style FAQ with suggestion chips.
- **Antler:** a single dark-card apply form with a stage radio that has a description per option. The best intake reference.
- **PearX:** a stat row (check size, under 25 teams, results vs industry), an accordion FAQ, and "Ready to JOIN PearX?".
- **South Park Commons:** light serif with hand-drawn line art, and service cards with small-caps meta lines.
- **Neo:** states its terms outright ("Startups get $750K uncapped") and says "we prefer warm intros".
- **Techstars:** stock-photo corporate look. The least credible of the set.

### Capture caveats

- DataFast's demo area and CodeFast's lazy images rendered blank.
- Advise.so's hero video did not load.
- Prices on MagicSlides and the ShipFast Stripe page show in local currency (Rs / PKR), because the pages detect location.
- Round Funded and Angel Match full pages are stitched from scrolled frames, so the sticky header repeats.
- YC PrepApp's mobile view caught a loading spinner.
- Entrepreneurs First and some others show cookie banners. These were left untouched.

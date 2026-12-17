# QMC rebrand: reference brief

Functional Enterprises · 17 Dec 2026 · internal

**The job.** Merge qmcglobal.in and qmc-any-car.grexa.site into one new site with a new brand. We keep only QMC's services and text ([content/qmc-content.md](content/qmc-content.md)). The site has to convert: calls, WhatsApp chats and pickup bookings.

**What we promised in the pitch:**
1. QMC's own website with **online pickup/drop booking**.
2. **Automatic WhatsApp updates at every repair stage.** The hook is the line from the pitch, *"Is my car ready yet?"*

**After the site:** a showcase montage video of the demo.

---

## Decisions (17 Dec 2026)

| Topic | Decision |
|---|---|
| Visual direction | **A · Night shift (dark-led)**: black hero, nav, live-updates section and footer; warm paper bands for services, reviews and FAQ |
| The two promised features | **Simulated and video-ready**: a real booking flow, a "Track my car" page and a staff board. WhatsApp messages appear in a phone mock-up and nothing is sent. A demo mode auto-plays the stages for recording |
| Logo | **Clean new vector wordmark** in amber, red and black, presented as a proposal |
| Phone for Call and WhatsApp | **083909 05496** |
| Reviews | **Real Google quotes (first name + initial) and a "219 Google reviews" link**, without the 3.9 score |
| Showcase video | **Two cuts:** 16:9, about 45–60 s, and 9:16, about 20–30 s |

## 1. Where QMC is today

| | qmcglobal.in | qmc-any-car.grexa.site |
|---|---|---|
| Built with | WordPress 7 + Elementor | Grexa auto-generated template |
| Images | AI-made team photos and a tow-truck scene | Gallery is 22 AI promo posters, no real workshop photos |
| Booking | Contact form only | "Enquire" on 72 auto-generated service categories |
| Phone | `tel:9552572037` | 083909 05496 (same as Google) |
| Status updates | none | none |

- **Logo:** an AI raster image (chrome letters, a car and a gear on amber). It works on a poster but can't be read at favicon or WhatsApp-avatar size.
- **Google:** 3.9 ★ from 219 reviews. The good reviews praise the people (Peter, Suraj), the insurance paperwork and the pickup. Google's summary also quotes a one-star line about "very bad management". Our pitch research found a few reviews saying people didn't know what was happening while their car was in. That is the "is my car ready yet?" gap.

Screenshots: [qmc-current/](qmc-current/). It holds desktop and mobile shots of both sites, the Maps profile, the Google posts and the logo files.

## 2. Brand colours, taken from their logo

![palette](palette_from_logo.png)

The brief asks for **dark yellow + red**. Their logo already uses exactly that: amber `#F8A000`, yellow `#F8C800` and red `#B01818` on black.

Rules from the contrast checks:
- **Amber** `#F2A900`
  - Use it as a **fill with black text**: buttons, the active stage and highlights. Black on amber is 9.7:1.
  - Never use amber as text on white. It is only 2.0:1.
- **Signal red** `#C8161D`
  - Use it for **small signals**: live dots, "needs approval", badges.
  - As text, it passes on white/paper (5.9:1).
  - On black, keep it to large type only (3.3:1).
- **Ink** `#0E0D0B` and **warm paper** `#F5F1E8` carry everything else.

## 3. References you recorded (in this folder)

| Recording | Template | Take | Leave |
|---|---|---|---|
| `20261217-1147-55.8639805.mp4` → [frames](frames/01_garagexi_frames.jpg) | **GarageSix / GarageXI** (Framer) | Large service cards in a horizontal scroller with a solid "Enquire" footer bar. Greyed second half of headlines ("…the care *it deserves*"). Numbered process with a sticky image. | Very generic red/white; thin icon row |
| `Screen Recording …171336.mp4` → [frames](frames/02_camber-auto-repair_frames.jpg) | **Camber Auto Repair** (Framer, free) | The conversion skeleton: phone pill + estimate CTA in the nav, a trust-bar marquee under the hero, numbered reasons ("03 On-time: we call the moment your car is ready"), "Open today until 6 pm" strip, FAQ next to a call box | Fake specials, blog, US-style prices |
| `Screen Recording …171504.mp4` → [frames](frames/03_autogear_frames.jpg) | **AUTOGEAR** (Framer) | Dark cinematic mood, condensed display type with one coloured word, tabbed services with big photos, before/after slider (perfect for the body shop), "Not sure what your car needs?" symptom chips, red closing form, giant wordmark footer | All-dark everywhere makes long content tiring |

## 4. More references I found

### Framer templates
- **CarRepair**: [live](https://carrepair-wbs.framer.website/) · [market](https://www.framer.com/marketplace/templates/carrepair/) · [page overview](inspiration/framer_carrepair_page.jpg)
  - **Closest to our palette:** black hero card on a warm page, amber pill CTAs.
  - **Booking form inside the hero.**
  - **Mono ticker:** "FREE LOCAL COLLECTION · ALL MAKES WELCOME".
  - **A quote "receipt"** marked *Awaiting your approval*.
- **Liftbay (Torque & Co.)**: [live](https://liftbay.framer.website/) · [market](https://www.framer.com/marketplace/templates/liftbay/) · [page overview](inspiration/framer_liftbay_page.jpg)
  - **The key pattern for our WhatsApp feature:** a *digital inspection card*. It shows the car, line items marked good/soon/needs attention, the estimate and an **Approve** button.
  - **Hazard-stripe band** in yellow and black.
- **Redline Workshop**: [live](https://redline-template.framer.website/) · [market](https://www.framer.com/marketplace/templates/redline-workshop/) · [hero](inspiration/framer_redline_workshop_hero.jpg)
  - Dark photo hero and a mono small-caps nav.
  - A red "Schedule service" pill.
- **Motix**: [live](https://motix.framer.website/) · [market](https://www.framer.com/marketplace/templates/motix/) · [hero](inspiration/framer_motix_hero.jpg)
  - A thin top bar with the phone number.
  - Very direct "Call us" CTAs.
- **AutoFix**: [live](https://autofix-template.framer.website/) · [market](https://framer.com/marketplace/templates/autofix) · [hero](inspiration/framer_autofix_hero.jpg)
  - Huge condensed uppercase type.
  - Oversized numerals as background texture.
- **Carnov**: [live](https://carnov.framer.website/) · [market](https://framer.com/marketplace/templates/carnov) · [hero](inspiration/framer_carnov_hero.jpg)
  - A "free inspection" form card overlapping the hero photo.

### Dribbble
- **[TAKUMI MOTOREN: interactive car garage website](https://dribbble.com/shots/24863213-TAKUMI-MOTOREN-Interactive-Car-Garage-Website)** ([capture](inspiration/dribbble_takumi_motoren.jpg))
  - Dark UI with interactive service selection and booking steps.
- **[Car Repair Landing Page by Rakib Hassan](https://dribbble.com/shots/25172436--Car-Repair-Landing-Page)** ([capture](inspiration/dribbble_car_repair_landing.jpg))
  - A friendly mechanic-led hero.
  - Team cards.
- **[Service King Collision Repair](https://dribbble.com/shots/11801642-Service-King-Collision-Repair)**
  - A customer app for checking repair status.
- To browse more: [car repair landing pages](https://dribbble.com/search/car-repair-landing-page) · [auto repair shop tag](https://dribbble.com/tags/auto-repair-shop) · [car workshop tag](https://dribbble.com/tags/car-workshop)

### Live products (patterns for the two promised features)
- **[GoMechanic](https://gomechanic.in/)** ([hero](inspiration/live_gomechanic_hero.jpg))
  - The Indian customer's mental model for booking: city → car → mobile number → "Check prices", with free pickup and drop.
  - At least one Trustpilot reviewer says the promised updates never came. **That gap is QMC's opening.**
- **[Fixter](https://www.fixter.co.uk/)** (UK)
  - Built around collection and delivery: book online, the car is collected, then returned.
  - The site blocks automated capture, so open it in a browser.
- **Repair-status products** that send updates at each stage, the same idea we're building over WhatsApp:
  - [CCC repair status updates](https://cccis.com/collision-repairers/consumer-engagement/repair-status-update)
  - [Kimoby status updates](https://www.kimoby.com/en/customer-journey/status-updates)
  - Tesla's service status in its app

## 5. Two directions to choose from

**A · Night shift (dark-led).** Recommended, because it is closest to the AUTOGEAR and GarageXI picks.
- **Dark sections:** black hero, nav, "live updates" section and footer.
- **Light sections:** services, reviews and FAQ sit on warm paper bands, so long content stays easy to read.
- **Accents:** amber CTAs and the active repair stage; red for the live dot and approval alerts.
- **Type:** condensed uppercase display type, a clean sans for body, mono for job IDs and stage labels.
- **Video:** the most cinematic for the montage.

**B · Daylight (light-led).** Like CarRepair, Liftbay and Camber.
- **Base:** cream page, black type, amber CTAs.
- **Dark sections:** only the hero card, the guarantee band and the footer.
- **Feel:** the calmest and most "trustworthy-clinic", but less dramatic on video.

**Type for either direction** (all free Google Fonts):
- **Barlow Condensed** for display. It is designed in the style of road signs and licence plates, which fits a car brand.
- **Inter** or **Geist** for body text.
- **JetBrains Mono** for labels, job IDs (`QMC-2412-0381`) and stage chips.

## 6. The two promised features: how they would work

**Online pickup/drop booking** (`/book`, 4 short steps, mobile first)
1. **Car:** make, model, fuel, registration (optional).
2. **What it needs:** service chips (periodic service, repair, denting & painting, insurance claim, AC, tyres/battery, alignment, polishing) and "Not sure? Describe the problem".
3. **Pickup:** area/address in Goa, date, time slot (Mon–Sat, 9–6); drop at the same address or another one.
4. **You:** name and WhatsApp number, with a tick box for *"Send me repair updates on WhatsApp"*.

After step 4 the customer sees a confirmation with a job ID and a "Track my car" link.

**Automatic WhatsApp updates** (`/track/<job>` + the WhatsApp thread). Each step below sends one WhatsApp message:

| # | Stage | Message (draft) |
|---|---|---|
| 1 | Booked | Pickup booked for {date}, {slot}. Our driver calls 30 min before. Job {id}. Track: {link} |
| 2 | Picked up | Your {car} ({reg}) was picked up at {time}. Pickup photos: {link} |
| 3 | Inspected · estimate ready | Inspection done. Estimate ₹{amount}. [Approve] [Call me] |
| 4 | In repair | Approved. Work has started. Expected ready: {eta} |
| 5 | (Insurance jobs) | Claim registered with {insurer}. Surveyor visit: {date} |
| 6 | Quality check & wash | Repairs done. Final check and wash in progress |
| 7 | Ready · out for delivery | Your {car} is ready. Drop at {slot}. Bill ₹{amount} |
| 8 | Delivered | Delivered. How did we do? {review link} |

- **The staff side:** a simple workshop board. An advisor moves a car card to the next stage, and that move sends the message.
- **Cost of the real version:**
  - It uses the WhatsApp Business Platform (Cloud API) with pre-approved *utility* templates.
  - Meta has charged per message since 1 Jul 2025.
  - Third-party guides put a utility message in India at roughly ₹0.11–0.20. Check Meta's rate card before quoting it.
  - So 8 updates cost about **₹1–2 per car**.

## 7. Things to flag before building

- **Two different phone numbers.** 083909 05496 (Google, Grexa, posters) vs 9552572037 (qmcglobal.in).
- **Unusable photos.**
  - QMC's online "photos" are AI posters.
  - The one real building photo on Maps shows an **"AS AUTO SERV"** banner, not QMC.
  - The demo will use free Unsplash/Pexels photos instead. Where possible they will show cars from the reviews (Swift, Innova, Seltos, Kia, Datsun) rather than US pickups.
- **No invented facts.** QMC hasn't given us prices, warranties, "cars fixed" counts or certifications, so none go on the page.
- **The 3.9 ★ rating.** We need to decide whether to show the number or only the review quotes.
- **The demo must not pass for QMC's live site.** Add `noindex` and a small "Concept by Functional Enterprises" tag wherever it is hosted.

## Sources

- Framer: [CarRepair](https://www.framer.com/marketplace/templates/carrepair/) · [Liftbay](https://www.framer.com/marketplace/templates/liftbay/) · [Redline Workshop](https://www.framer.com/marketplace/templates/redline-workshop/) · [Motix](https://www.framer.com/marketplace/templates/motix/) · [AutoFix](https://framer.com/marketplace/templates/autofix) · [Carnov](https://framer.com/marketplace/templates/carnov) · [AutoGear](https://www.framer.com/marketplace/templates/autogear/) · [GarageSix](https://www.framer.com/marketplace/templates/garagesix/)
- Dribbble: [Takumi Motoren](https://dribbble.com/shots/24863213-TAKUMI-MOTOREN-Interactive-Car-Garage-Website) · [Car Repair Landing Page](https://dribbble.com/shots/25172436--Car-Repair-Landing-Page) · [Service King Collision Repair](https://dribbble.com/shots/11801642-Service-King-Collision-Repair) · [search: car repair landing page](https://dribbble.com/search/car-repair-landing-page) · [tag: auto repair shop](https://dribbble.com/tags/auto-repair-shop) · [tag: car workshop](https://dribbble.com/tags/car-workshop)
- Live: [GoMechanic](https://gomechanic.in/) · [GoMechanic reviews (Trustpilot)](https://ca.trustpilot.com/review/www.gomechanic.in) · [Fixter](https://www.fixter.co.uk/) · [Fixter reviews (Trustpilot)](https://ca.trustpilot.com/review/fixter.co.uk) · [CCC repair status](https://cccis.com/collision-repairers/consumer-engagement/repair-status-update) · [Kimoby status updates](https://www.kimoby.com/en/customer-journey/status-updates)
- WhatsApp pricing: [Meta: pricing on the WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/pricing) · [WATI pricing guide](https://www.wati.io/blog/whatsapp-api-pricing-guide) · [AiSensy: per-message pricing](https://m.aisensy.com/blog/whatsapp-api-new-pricing/)
- QMC: [qmcglobal.in](https://qmcglobal.in) · [qmc-any-car.grexa.site](https://qmc-any-car.grexa.site) · [Google Maps profile](https://maps.app.goo.gl/kiyopVQxsSDM574C8)

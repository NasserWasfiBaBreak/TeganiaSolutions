# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Owners and managers of local service businesses: clinics (physio, dental, wellness), trades and home services (roofing, contractors), law and accounting firms, salons and spas, restaurants and independent shops. Most are in Mississauga and the Peel / Greater Toronto Area, and the studio serves all of Canada.

They are not technical and are busy running the business. They often read on a phone between appointments or jobs. Their job is to get a logo, website, booking or online store that looks credible and brings in customers, without learning web jargon, managing a team of vendors, or getting surprise bills.

## Product Purpose

Tegania Solutions is a design and development studio. It makes logos and branding, new websites, booking systems and online stores, and offers ongoing care and updates.

The tegania.com homepage exists to turn a business owner's visit into an enquiry through the contact form or email. Success means a qualified owner understands what they would get, trusts the studio enough to write in, and knows what happens next.

## Positioning

In the owner's own words, the studio stands for **quality, trust and simplicity**. Three things back that up:

1. **Design and build, with no handoff.** One person designs the site and codes it, so nothing gets lost between a designer and a developer.
2. **Local and reachable.** The studio is based in Mississauga, ON, and clients can meet in person and reach the person doing the work directly.
3. **Plain talk and a fixed price.** Proposals have no jargon and quotes are fixed, so non-technical owners face no surprise bills.

## Operating Context

- Owners find the site through search, referrals or local networking, then judge credibility in a few minutes, often on a phone.
- Enquiries arrive through a FormSubmit-powered form, with a pre-filled email as the fallback. The studio replies by email.
- A typical process is discover, design, build, then launch and care. A typical new website takes about seven weeks, smaller jobs take less, and every quote includes its own timeline.
- Prices are in CAD.

## Capabilities and Constraints

- **Team:** one person, Nasser, does all design and development. The site's voice is "we" by the owner's choice. The site must not claim a team, departments, staff counts or outsourcing partners.
- **Stack:** static HTML, CSS and vanilla JS (`index.html`, `styles.css`, `script.js`, `404.html`) with `?v=` cache-busting. There is no build step. It is hosted on a Linode nginx server at tegania.com, and GitHub Pages serves a copy from `main`.
- **Services:** Logo & Branding, New Websites, Booking & Online Stores, Care & Growth.
- **Still undecided (do not invent):**
  - starting prices;
  - a public phone number;
  - a reply-time promise;
  - FAQ answers on site ownership and hosting cost.

## Brand Commitments

- **Name:** "Tegania Solutions", with the Tegania wordmark and icon in `assets/`.
- **Voice:**
  - warm, plain and confident;
  - "we", by choice;
  - Canadian English spelling (recognise, colour).
- **Location:** "Mississauga, ON · Serving all of Canada".
- **No founder section:** the owner declined a founder bio or photo section on the homepage.

## Evidence on Hand

- **No real client work, testimonials, case studies, reviews, press or metrics exist yet.** Future work must not fabricate any of them, including client logos, star ratings, "trusted by" rows or statistics.
- **Three clearly labelled concept projects** are made-up businesses showing the thinking: Creekside Physio, Ridgeline Roofing and Juniper Salon. They must stay labelled as concepts.
- **Brand assets:** in `assets/`, including the logo SVG, icons and the OG image.

## Product Principles

1. **Simplicity is the product.** Every section should reduce what an owner has to understand or decide.
2. **Earn trust honestly.** Show the thinking, the process and the promises, and never borrow credibility the studio doesn't have.
3. **One maker, end to end.** The design-and-build-without-handoff story is the clearest difference and should be visible, not just stated.
4. **Local, reachable and human.** Make it obvious that there is a real, nearby person to talk to, without a founder section.
5. **Quality shown in the craft.** The site itself is the portfolio piece, so its finish is the proof of quality.

## Accessibility & Inclusion

- Target WCAG 2.1 AA: text contrast, keyboard access, visible focus and screen-reader-friendly structure.
- Respect reduced motion.
- Content must stay readable without JavaScript.
- Touch targets are at least 44px, since owners often read on phones.

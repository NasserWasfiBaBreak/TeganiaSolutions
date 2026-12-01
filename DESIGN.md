---
name: Tegania Solutions
description: A hardware-store paint chip card. Pick the chip, get exactly that colour.
colors:
  card-stock: "#f0efe9"
  stock-gutter: "#e5e4dd"
  plain-band: "#f9f9f7"
  order-card: "#f4f3ee"
  field-paper: "#fbfbf8"
  ink: "#1c1a15"
  ink-soft: "#34322c"
  muted-ink: "#57554e"
  on-chip: "#f6f4ee"
  lake-blue: "#254b65"
  forest-green: "#396647"
  brick-red: "#a74837"
  marigold: "#d9a746"
  error-brick: "#8f3a2b"
typography:
  display:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 7.4vw, 2.9rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 4.4vw, 3.1rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.35rem, 2.6vw, 1.9rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.06em"
rounded:
  chip: "0px"
  box: "2px"
  field: "4px"
  button: "6px"
  card: "8px"
  tab: "14px"
spacing:
  strip-gap: "3px"
  stock-gap: "6px"
  gutter: "16px"
  section: "clamp(4.5rem, 10vw, 8rem)"
  container: "1040px"
components:
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-chip}"
    rounded: "{rounded.button}"
    padding: "0.7rem 1.2rem"
    height: "44px"
  button-ink-hover:
    backgroundColor: "{colors.ink-soft}"
  chip-blue:
    backgroundColor: "{colors.lake-blue}"
    textColor: "{colors.on-chip}"
    rounded: "{rounded.chip}"
  chip-green:
    backgroundColor: "{colors.forest-green}"
    textColor: "{colors.on-chip}"
    rounded: "{rounded.chip}"
  chip-brick:
    backgroundColor: "{colors.brick-red}"
    textColor: "{colors.on-chip}"
    rounded: "{rounded.chip}"
  chip-marigold:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
  order-card:
    backgroundColor: "{colors.order-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "2.6rem 2rem 2rem"
  field-input:
    backgroundColor: "{colors.field-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0.7rem 0.85rem"
    height: "48px"
  promise-tile:
    backgroundColor: "{colors.card-stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "1.4rem 1.4rem 1.6rem"
  concept-stamp:
    backgroundColor: "{colors.card-stock}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "0.35rem 0.65rem"
---

# Design System: Tegania Solutions

## Overview

**Creative North Star: "The Paint Chip Card"**

The whole site is a paint chip card from a hardware store: matte off-white card stock, a strip of square solid colour chips, each with a printed name and a code, and a punched hole at the top. The promise behind the metaphor is literal: pick a chip and you get exactly that colour, designed and built by the same person. Every section after the hero reuses the same materials (chips, stock gutters, printed codes, soft card shadows) rather than introducing new ones.

The density is calm and print-like. Colour is carried only by the four service chips; everything else is card stock and near-black ink. Type is one clean grotesk throughout, set tight and plain, with small printed labels in the manner of a paint-card legend. Controls are ink-black rounded rectangles and plain printed boxes, distinct from the square-cornered chips.

The world was chosen to refuse the previous cream page, italic serif and orange accent, and the headline-plus-laptop-plus-cards template.

**Key Characteristics:**
- Matte card-stock ground with a white band for the explanatory section and alternate sections.
- Four solid chip colours, one per service, always in the same order and with the same code (TG-01 to TG-04).
- Square chips separated by thin card-stock gaps; rounded corners belong to controls and cards only.
- Soft, negative-spread card shadows; nothing glows, nothing has a hard offset.
- One authored motion moment: the pick.

## Colors

Card stock and near-black ink, with four saturated but earthy chip colours that each stand for one service.

### Primary
- **Press Ink** (ink): text, the ink button, checked boxes, numbered markers in "What happens next", focus rings on chips. The only colour for controls.

### Secondary (the chip set)
- **Lake Blue** (lake-blue): Logo & Branding, TG-01. Also the global focus outline and text selection.
- **Forest Green** (forest-green): New Websites, TG-02. Also the form success message.
- **Brick Red** (brick-red): Booking & Online Stores, TG-03. Also the invalid-field border.
- **Marigold** (marigold): Care & Growth, TG-04. Always carries ink text, never light text.

### Neutral
- **Card Stock** (card-stock): the page ground, the nav, the face of service rows and promise tiles, and the concept stamp.
- **Stock Gutter** (stock-gutter): the backing that shows through as the gaps between chips, service rows and promise tiles.
- **Plain Band** (plain-band): the white band for How it works, Work and FAQ.
- **Order Card** (order-card): the quick-start card and the contact order card, with a 12% ink hairline border.
- **Field Paper** (field-paper): input, select, checkbox and choice-chip faces.
- **Soft Ink** (ink-soft) and **Muted Ink** (muted-ink): secondary copy and supporting paragraphs; muted ink holds 6.5:1 on card stock.
- **On-Chip** (on-chip): text on blue, green and brick chips and on the ink button.
- **Error Brick** (error-brick): error text, a darkened brick that keeps contrast on light paper.
- Hairlines are ink at 14% (dividers) and 28% (FAQ rules, badge outlines, nav toggle).

### Named Rules
**The One Chip, One Service Rule.** Each chip colour means exactly one service, in a fixed order: blue, green, brick, marigold. Use them as a set or to point at their service; never use a chip colour as a generic accent.

**The Marigold Takes Ink Rule.** Text on marigold is always ink (on-marigold equals ink); light text on marigold fails contrast.

**The Ink Controls Rule.** Buttons, checked states and numbered markers are ink. Chip colours never fill a call-to-action button.

## Typography

**Display Font:** Public Sans (self-hosted variable woff2, weights 100 to 900, latin and latin-ext subsets), falling back to system-ui
**Body Font:** Public Sans
**Label Font:** Public Sans

**Character:** One sober, government-signage grotesk does every job. Hierarchy comes from size, weight 600 and tight negative tracking on headings, never from a second family.

### Hierarchy
- **Display** (600, fluid on phones and tablets; on desktop 40px on 48px leading at the 1376px comp, scaled with the comp unit): the two-line hero promise, centred.
- **Headline** (600, tight -0.025em): section headings. The contact heading runs one step larger (clamp(2.2rem, 5vw, 3.6rem), -0.03em).
- **Title** (600): service names, project names, and the promise-tile and FAQ question sizes (about 1.15 to 1.2rem) below them.
- **Body** (400, 17px, 16px under 600px, 1.55 leading): paragraphs held to 34 to 62ch; supporting copy in muted ink.
- **Label** (600, 0.72rem, +0.06em): printed codes and the concept stamp. Uppercase only on the concept stamp and the timeline badge ("Week 1").

### Named Rules
**The Printed Legend Rule.** Codes (TG-01, P-01) print at the bottom of their chip or tile, after the name, like a paint-card legend. They are never set above a heading as a kicker.

**The Upright Rule.** All type is upright. No italics for emphasis, no serif, no gradient-filled text.

## Layout

Two layout modes. On desktop (1024px and up) the hero reproduces the approved comp: every hero measurement is written in the comp unit `--u`, one pixel of the 1376px comp scaled to the window (capped at 1600px). The swatch strip has its own unit `--s`, which equals `--u` on desktop and on smaller screens scales the 370px-wide strip to fit the viewport (at most 1.15px). Below 1024px the hero stacks: headline, strip, then quick-start card, centred with a 16px gutter.

Below the hero, content sits in a 1040px container with a 16px side gutter. Sections pad clamp(4.5rem, 10vw, 8rem) vertically and alternate between card stock and the plain white band. Section heads cap at 760px; split heads, the FAQ and contact use two columns that collapse to one at 900px. Groups of like items (service rows, promise tiles, choice chips) are set on a stock backing with a 6px gap, so the gutter itself reads as the card behind the chips. Promises run three across, two at 900px and one at 600px.

## Elevation & Depth

Depth is physical card, not interface glow. Surfaces are flat colour; what lifts is a piece of card (the strip, the pulled chip, the order cards) via a soft shadow with a strong negative spread, so it reads as a sheet resting on the table. The punched hole is the one inset shadow.

### Shadow Vocabulary
- **Card rest** (`box-shadow: 0 20px 40px -26px rgba(28,26,21,.45)`): the contact order card; the quick-start card uses the same shape at the comp scale (0 10px 24px -16px at 35%).
- **Strip lift** (`box-shadow: 0 16px 30px -18px rgba(28,26,21,.45)`): the chip strip; the services list uses 0 18px 40px -28px at 50%.
- **Pulled chip** (`box-shadow: 0 14px 22px -10px rgba(28,26,21,.55)`): the chip pulled out of the strip and its result, the most lifted objects on the page.
- **Punched hole** (`box-shadow: inset 1px 2.5px 3px rgba(28,26,21,.5), 0 0 0 1px rgba(28,26,21,.1)`): the hole in the strip's tab and in the contact card's tab.

### Named Rules
**The Resting Card Rule.** Shadows are soft, offset downward and spread negatively. Never a hard offset shadow, never a coloured glow.

## Shapes

Chips, service swatches, promise tiles, the footer strip and the concept stamp are square (0px). Rounded corners mark what you operate or fill in: buttons 6px, inputs 4px, plain checkboxes 2px, cards 8px. The strip's tab has 14px top corners and a centred circular punched hole; the contact order card repeats the hole at its top edge. Small square bullets (9px) in the chip colour, or ink, replace list dots.

## Components

### Buttons
- **Shape:** gently rounded rectangle (6px), at least 44px tall; 52px in the contact form.
- **Ink:** ink fill, on-chip text, weight 500.
- **Hover / Active:** fill shifts to soft ink; pressed nudges down 1px.
- **Disabled:** 60% opacity with a progress cursor while sending.

### The Chip (signature)
Square solid colour, name above code, both bottom-left in on-chip (ink on marigold). The strip stacks the four chips on stock with 3px comp gaps, under a tab with a punched hole. Hover brightens 8%; focus is a 2px ink outline inset 4px. Chips are toggle buttons with `aria-pressed`.

### The Pull and the Ghost Slot
Picking a chip moves the pulled chip (to the left of the strip) and its result (a miniature site, to the right) to that chip's row and recolours the pulled chip. The slot left behind becomes a pale ghost: 55% of its chip colour mixed into stock, with ink text. This is the system's one authored motion: 0.55s on `cubic-bezier(0.22, 1, 0.36, 1)`, with the result's views crossfading in 0.35s. There are no scroll reveals and no entrance animation.

### Cards (quick-start and order card)
- **Corner Style:** 8px (the desktop quick-start card scales 6px with the comp).
- **Background:** order card with a 12% ink hairline border.
- **Shadow Strategy:** Card rest.
- **Internal Padding:** 1.25rem to 2rem; the contact card adds 2.6rem on top for its punched tab.

### Inputs / Fields
- **Style:** field paper, 1px warm grey stroke (#8f8d86), 4px radius, 48px minimum height; the label sits above in soft ink, 600.
- **Focus:** stroke turns ink and gains a 1px ink ring.
- **Error:** stroke and ring turn brick; the message is error brick, 500.
- **Checkbox (quick-start):** a plain printed box, 1.5px grey stroke, 2px radius; checked fills ink with an on-chip tick.

### Choice Chips (contact form)
A field-paper row holding a small vertical colour chip (22 by 30px) in its service colour at 30% strength. Checked: the chip goes full colour, the row turns white with an ink border and inset ring, and an ink tick appears at the right. Two columns, one under 600px.

### Service Rows
The strip opened into rows: each row is a card-stock face on the stock backing, with a full-height swatch of its chip colour at left carrying the code, then the name and lead, tags and a round plus control. Opening grows the panel (0.5s grid-rows transition), fills the control ink and turns the plus to a minus.

### Promise Tiles
Card-stock tiles on stock, each with an 8px top bar in a chip colour cycling blue, green, brick, marigold; title, body in muted ink, and the code (P-01) printed at the bottom.

### Concept Stamp
A square card-stock label, uppercase label type, pinned to the bottom-left of every concept project shot. Concept work never appears without it.

### Navigation
Sticky card-stock bar; a 14% hairline appears under it once the page scrolls. Links get a 2px ink underline that wipes in from the left on hover and when their section is in view. The ink "Start a project" button sits at the right. Under 1024px the links collapse to a 44px toggle and a full-screen card-stock menu with large 600-weight links and an ink button.

### Footer Strip
A 14px band of the four chip colours in order, across the full width, above the footer row.

## Do's and Don'ts

### Do:
- **Do** set a new group of like items as chips or tiles on a stock backing with a 6px gap.
- **Do** keep the chip order and meaning fixed: blue TG-01, green TG-02, brick TG-03, marigold TG-04.
- **Do** put ink text on marigold and on-chip text on the other three chips.
- **Do** keep buttons ink, 6px radius and at least 44px tall.
- **Do** print codes at the bottom of their chip or tile, after the name.
- **Do** mark every made-up project with the concept stamp.
- **Do** cut all transitions under prefers-reduced-motion.

### Don't:
- **Don't** put an eyebrow or kicker line above a heading.
- **Don't** use italic, a serif, or gradient-filled text.
- **Don't** round the chips, tiles or the footer strip.
- **Don't** use a chip colour as a generic accent or a button fill.
- **Don't** add scroll reveals or entrance animation; the pick is the only authored motion.
- **Don't** show client logos, testimonials, ratings or statistics that do not exist.
- **Don't** use hard offset shadows or coloured glows.

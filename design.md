# Kolors — Light and Dark Design System

## Section rhythm

Dark navy/emerald hero → pale mint marquee → white introduction → pale mint results → dark timeline → white treatment gallery → soft sage text testimonials → white FAQs → dark emerald consultation → white footer.

## Colour tokens

| Colour | HEX | Use |
| --- | --- | --- |
| Deep navy | #221E50 | Hero, timeline, headings on light surfaces |
| Dark emerald | #164F49 | Atmospheric shading, consultation |
| Brand green | #2B8D72 | Links, active states, CTA fills |
| Pale mint | #D3FBE3 | Hero status, italic accents, highlights |
| White | #FFFFFF | Light sections and dark-section text |
| Light mint | #EFFAF4 | Results background |
| Soft sage | #E5F0E9 | Text testimonial section |
| Ink | #25233A | Light-section body text |
| Muted | #626775 | Secondary copy on light surfaces |
| Hairline | #D6E5DF | Light-section separators |

## Typography

DM Sans 400/500/600/700 is the primary family. DM Serif Display Italic 400 supplies selected headline accents. Never use the serif for forms or navigation.

| Role | Desktop | Mobile | Weight / line height |
| --- | --- | --- | --- |
| Hero H1 | 48–68px | 44px | 500 / 1.04 |
| Hero italic | 1em of H1 | 1em | 400 / 1.00 |
| Section heading | 32–44px | 32px | 500 / 1.15 |
| Timeline title | 22–27px | 24px | 600 / 1.30 |
| Body | 16–17px | 16px | 400 / 1.70 |
| Form input | 16px | 16px | 400 / 1.50 |
| Label | 14px | 14px | 600 / 1.50 |
| Eyebrow | 12–13px | 11px | 600–700, 0.19em tracking |
| CTA | 15–16px | 15px | 600 / 1.50 |
| Secondary caption | 12–14px | 11–13px | 400 / 1.60 |

## Layout and motion

1180px maximum containers; 60px desktop side gutters, 36px tablet gutters and 20px mobile gutters. Section padding around 72px desktop and 54px mobile. Cards use approximately 12–14px radii. Hero and introduction echo an architectural arch.

Motion clarifies selection and progression. Desktop treatment pinning is limited to the six-item gallery and includes a skip link. Mobile and reduced-motion visitors get a conventional readable layout. Text testimonials scroll continuously in a stable-height row with arrows. The carousel rests while hovered, keyboard-focused or directly manipulated, without a pause button. FAQ answers use short interruptible expansion with stable inner geometry. All content remains editable HTML, not flattened screenshots.

## Compact sizing rules

Use actual dimensions, never CSS zoom or a scaled page wrapper. The desktop hero is 400–530px tall below the header, with a 48–68px heading, a 39% portrait and compact metadata. Desktop content has a maximum width of 1180px. Keep mobile inputs at 16px to avoid focus zoom on iOS.

DM Sans provides clear body copy and restrained navigation. DM Serif Display italic adds a confident editorial accent to short headings only. Avoid thin serif paragraphs, excessive tracking, or bold italic combinations.

## Content and interaction

The live way2sms-telugu page is the content source. src/sourceContent.js contains its four reasons, six treatments, four full reviews, six FAQs, branch options, eight original results and four video links. content-audit.json records the extraction. Preserve exact source wording when adjusting layout. Keep the separately approved Molecules of Hope hero and introduction as additions. Restore the source Fat to Fit poster, three-field callback form, video testimonials and office/map/footer details. Do not migrate third-party chat or tracking scripts into the redesign.

Before/after artwork must be one intact image per card; no comparison slider, masks, crops, added result captions or pause controls. Both carousels drift continuously, with arrows, touch and reduced-motion support. Timeline image reveals start when the marker reaches 85% of the viewport and finish at 50%; the line and active dot use the same 50% reference. Photos load eagerly to avoid network lag at the reveal.

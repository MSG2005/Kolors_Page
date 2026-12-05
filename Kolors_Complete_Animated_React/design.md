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
| Soft sage | #E5F0E9 | Story stack section |
| Ink | #25233A | Light-section body text |
| Muted | #626775 | Secondary copy on light surfaces |
| Hairline | #D6E5DF | Light-section separators |

## Typography

Manrope 400/500/600/700 is the primary family. Cormorant Garamond Italic 400 supplies selected headline accents. Never use the serif for forms or navigation.

| Role | Desktop | Mobile | Weight / line height |
| --- | --- | --- | --- |
| Hero H1 | up to 92px | 48px | 500 / 1.04 |
| Hero italic | 1.15em of H1 | 1.15em | 400 / 1.00 |
| Section heading | 52–55px | 34–35px | 500 / 1.15 |
| Timeline title | up to 34px | 24px | 600 / 1.30 |
| Body | 17–18px | 16px | 400 / 1.70 |
| Form input | 16px | 16px | 400 / 1.50 |
| Label | 14px | 14px | 600 / 1.50 |
| Eyebrow | 12–13px | 11px | 600–700, 0.19em tracking |
| CTA | 15–16px | 15px | 600 / 1.50 |
| Secondary caption | 12–14px | 11–13px | 400 / 1.60 |

## Layout and motion

1320–1440px maximum containers; 60px desktop side gutters, 36px tablet gutters and 20px mobile gutters. Section padding around 100px desktop and 60px mobile. Cards use approximately 12–14px radii. Hero and introduction echo an architectural arch.

Motion clarifies selection and progression. Desktop treatment pinning is limited to the six-item gallery and includes a skip link. Mobile and reduced-motion visitors get a conventional readable layout. Text-card swaps use GSAP Flip; the same DOM card changes position. FAQ answers use a stretching curved bridge and expanding panel, then settle cleanly. All content remains editable HTML, not flattened screenshots.

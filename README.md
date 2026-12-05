# Kolors Healthcare — compact React redesign

## Run

```bash
npm install
npm run dev
```

Build with `npm run build`. `dist/` contains the production build. Use Node 20.19+ or 22.12+.

## Changes

- Compact desktop scale without browser zoom or transformed wrappers.
- DM Sans and DM Serif Display font system; see design.md.
- Eight intact original before/after images, continuous scrolling, arrows and touch. No comparison slider or pause button.
- Timeline photos reveal by the viewport midpoint, with eagerly loaded assets.
- Source-page treatment, review, FAQ and branch text in src/sourceContent.js.
- Restored Fat to Fit campaign poster, four video testimonials, Google review marks, office details, opening hours, social links, branch list and location map. The previously approved new hero and introduction remain.
- Original three-field callback form: Full Name*, Mobile*, Branch*, Call Me Back. Uses the original Formphonix POST destination and field names; it no longer opens WhatsApp.

## Source and verification

Source HTML fetched 5 December 2026 from https://www.kolorshealthcare.com/way2sms-telugu. content-audit.json records visible source copy. Duplicate desktop/mobile copies are represented once; promotional text inside the campaign image is preserved through the original image. Original chat/tracking scripts and duplicate promotional popups are not copied.

Production build and server-rendered content checks passed. The production callback endpoint has not been submitted with a test lead; confirm lead receipt on the deployed domain. The source has a mismatched footer telephone href; this build uses the displayed number +91 98847 96666. Header telephone remains +91 8144415555. Google Fonts, YouTube and the location map need network access.

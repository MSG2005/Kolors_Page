# Kolors Healthcare — Complete Animated React Website

Complete React 19 / JavaScript / Vite project with the approved light-and-dark design and custom GSAP interactions. No Next.js, TypeScript, database, provider or private animation-library package is required.

## Start

Use Node.js 22.12+ or a newer supported LTS. Open this folder, containing package.json, in your editor.

```bash
npm install
npm run dev
```

## Build and host

```bash
npm run build
npm run preview
```

Upload the CONTENTS of `dist/` to static hosting. Serve with HTTP rather than opening index.html directly from disk. Vite's relative base supports normal subfolder deployment.

`node_modules/` is intentionally excluded. Source, package-lock.json, local images, fonts configuration and production build are included.

## Section and animation map

| Section | Component | Behaviour |
| --- | --- | --- |
| Header | src/components/hero/HeroHeader.jsx | Transparent at top; GSAP transitions padding, navy background, blur and shadow on scroll. Mobile menu closes on selection or Escape. |
| Hero | src/components/hero/EpisodeHero.jsx | Copy stagger, portrait entrance and subtle scroll-linked atmosphere. Scroll to discover remains plain text. |
| Services strip | src/App.jsx | Slow CSS marquee, disabled with reduced motion. |
| Introduction | src/components/intro/IntroSection.jsx | Entry reveal and original 20+, 10L+, 1500+, 20 counters. |
| Results | src/components/results/ResultsGallery.jsx | Independent native accessible comparison slider inside each image card, plus touch-scroll carousel and arrow controls. No autoplay/pause button. |
| Why choose Kolors | src/components/why/WhyTimeline.jsx | Scroll-drawn central line, alternating text rise and photo-opening reveals, active marker ring. Mobile line shifts left. |
| Treatments | src/components/treatments/DiagonalTreatments.jsx | Desktop pinned scroll sequence: current image moves to top-left thumbnail, next grows from bottom-right into feature, copy changes and number rolls. Six steps, reversible on upward scroll. Skip-gallery link provided. |
| Testimonials | src/components/stories/StoryStack.jsx | Click tight text-card stack to unfold. GSAP Flip promotes selected card to feature and returns previous feature to strip; collapse control restores stack. No videos. |
| FAQ | src/components/faq/MorphingFaq.jsx | Question pill expands an answer through an animated curved connector, then settles as a rounded panel. Single open item; repeat click closes it. |
| Consultation | src/components/contact/Consultation.jsx | Validated details open as a WhatsApp draft for visitor review and sending. |
| Footer | src/App.jsx | Brand, section links and policy links. |

All GSAP animation setup uses the official @gsap/react useGSAP hook, component scope and cleanup. Targets use refs where appropriate. Event-driven animations use contextSafe. Window-dependent plugin registration is guarded. Reduced-motion preferences are respected.

### Desktop vs mobile motion

The pinned diagonal treatment gallery runs only above 960px with normal motion preferences. Mobile, tablet and reduced-motion visitors get all six treatments as readable cards, without forced pinning. The alternating timeline retains a single-column layout below 761px. The story stack and FAQs still work on mobile. Reduced motion makes interactive transitions immediate.

These are ORIGINAL implementations of the supplied interaction descriptions. They are not a licensed copy or a claim of pixel-for-pixel equivalence to Annnimate's proprietary source. Motion settings and thresholds are editable within each component.

## Edit content

- `src/website.css`: shared palette, light/dark section backgrounds, layout, typography and responsive rules.
- `src/components/hero/hero.css`: hero, navbar and portrait arch.
- `src/components/intro/intro.css`: introduction layout; website.css supplies its light-theme overrides.
- `src/components/why/why-timeline.css`: dark timeline.
- Treatment content: `treatments` array in DiagonalTreatments.jsx.
- Testimonials: `stories` array in StoryStack.jsx. Some quotes are short excerpts from the supplied original page.
- FAQs: `faqs` array in MorphingFaq.jsx.
- Branch list: `src/components/fat2fit/data.js`.
- Consultation destination: `Consultation.jsx`, currently +91 90144 96666.

## Assets and integrations

- Portrait and consultation imagery are illustrative; they are not actual staff/patient evidence.
- The three result artwork files are retained from the supplied original Kolors assets. Each is an existing side-by-side composite. The comparison component displays its left/right halves through CSS; this is not a registered overlay of separately shot images. For the best comparison, replace the source with approved aligned before/after photographs and adapt the two layers to separate image URLs. Review cropping and labels before publishing.
- No synthetic patient transformation images were created for the implementation.
- The episode viewing link is intentionally absent until the real URL is supplied. The release label is not an active watch button. Confirmed release info is retained; unknown release time is not invented.
- The form does not save leads, email or contact a CRM. It prepares a WhatsApp message; the visitor must send it.
- Google Fonts requires internet access. System fonts provide fallback; self-host fonts if offline operation is needed.
- No analytics scripts, secret values or tracking pixels are included.

## Verification

- Production build passed after dependency cleanup.
- Desktop comparison slider responds to keyboard End and reports 100%.
- Desktop timeline line and ring progression verified in earlier integrated checks.
- Diagonal gallery verified from Weight Loss to Inch Loss: former image moves to top-left, next enlarges at centre, third queues bottom-right.
- Story stack opens and a second selection promotes Priya's card while Ramesh returns to the strip.
- FAQ answer opens and updates aria-expanded.
- 320px, 390px and 768px iframe viewport checks show no horizontal overflow and all six treatment fallback cards.
- 390px menu opens; Escape closes it. Mobile story expansion and small-phone FAQ tested.
- Loaded local images showed no broken resources during desktop checks.

The WhatsApp send action was not executed during testing. Reduced-motion paths are implemented but were not independently emulated in browser QA.

## Source references supplied by the user

- https://annnimate.com/animations/alternating-timeline/react
- https://annnimate.com/animations/diagonal-gallery/react
- https://annnimate.com/animations/photo-stack-gallery/react
- https://annnimate.com/animations/morphing-accordion/react
- Official React hook: https://gsap.com/resources/React/

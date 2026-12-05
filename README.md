# Kolors Healthcare — React JavaScript

A standard client-side React 19 + Vite application using JSX, Tailwind CSS 4 and GSAP. No TanStack Start, TypeScript, Nitro or Lovable runtime is required.

## Run

Use Node.js 22.12+ (or a supported newer LTS).

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

Upload the contents of `dist/` to your static hosting provider. The ZIP includes the built output as well as the editable source.

## Changes

- Supplied Molecules of Hope artwork appears in the hero at its original 2:1 ratio, without cropping or overlapping text.
- GSAP section reveals, statistic counters, treatment image scroll movement, hover interactions and expanding treatment section. Reduced motion preferences are respected; hover interactions only run on devices supporting hover.
- Supporting stock photographs are included locally. Treatment cards use 3:2 crops; the expertise image uses a 4:5 crop. These are illustrative wellness images, not photographs of Kolors equipment or treatment outcomes.
- All application code is JavaScript/JSX.

## Existing integrations and limitations

- The lead form validates fields locally only. It does not save or send enquiries. Connect a CRM/backend before using it to collect real leads.
- The episode artwork contains a printed watch button. It is part of the image; no direct episode URL was supplied, so it is not an active streaming link.
- The original logo and before/after result photographs still use the original external URLs. Google Fonts requires internet access.
- Original marketing copy and testimonials were retained. Review claims and contact information before publishing.

## Supporting image sources

Images downloaded from Unsplash, with IDs retained for replacement/attribution:
- nutrition.jpg: photo-1490645935967-10de6ba17061
- consultation.jpg: photo-1576091160399-112ba8d25d1d
- fitness.jpg: photo-1518611012118-696072aa579a
- movement.jpg: photo-1544367567-0f2fcb009e0b
- body-care.jpg: photo-1540555700478-4be289fbecef
- wellness.jpg: photo-1571019613454-1cb2f99b2d8b

## Validation

Production build passed. Local photographs were opened and visually checked. Automated browser validation was unavailable because the environment did not contain a working Chromium executable.

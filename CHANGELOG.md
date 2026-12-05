# FAQ and client stories motion revision

## Requested changes

- Removed the new testimonial stack/feature effect entirely.
- Text cards now move continuously across a stable-height row.
- Previous/next arrow buttons move by one card; touch scrolling and arrow keys remain available.
- No pause button or pause sign.
- The ticker rests during hover, keyboard focus, drag, manual scrolling and shortly after arrow navigation so text can be read. Reduced-motion preference disables automatic scrolling.
- Seamless repeated groups are hidden from assistive technology; original testimonials remain accessible.

## FAQ correction

- Removed the liquid bridge animation, staged opacity movement and simultaneous corner reshaping.
- Only the previously open answer and the requested answer animate.
- Numeric pixel height is measured once before writes; open panels settle to auto height afterwards.
- Rapid clicks interrupt from the current height rather than queuing transitions.
- The pill and answer retain a joined rounded visual style.

## Files changed

- src/components/stories/StoryStack.jsx (exported component name retained for compatibility)
- src/components/faq/MorphingFaq.jsx
- src/website.css

The full ZIP contains the updated source and rebuilt dist folder. No changes were made to the timeline, treatment gallery or hero behaviours.

## Use

Open the project folder containing package.json:

```bash
npm install
npm run dev
```

To update an existing copy, replace the three source files above and rebuild with npm run build. Do not mix the new component with an older website.css.

Validation: production build passed. This motion revision was not browser-tested in this turn; verify the timing on your target device before publishing.

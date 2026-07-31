# HomeVia Design QA

## Evidence

- Source visual truth:
  - `design-reference-dashboard.png` — 1487 × 1058 px.
  - `design-reference-timeline.png` — 1487 × 1058 px.
  - `design-reference-mobile.png` — 853 × 1844 px.
- Browser-rendered implementation:
  - `qa-dashboard-desktop.png` — 1425 × 1013 px from a 1440 × 1024 browser viewport.
  - `qa-timeline-desktop.png` — 1425 × 1013 px from a 1440 × 1024 browser viewport.
  - `qa-timeline-mobile.png` — 375 × 812 px from a 390 × 844 browser viewport.
- Combined comparison evidence:
  - `qa-compare-dashboard.png`
  - `qa-compare-timeline.png`
  - `qa-compare-mobile.png`
- Density normalization: browser captures used device scale factor 1. Desktop pairs were normalized to 720 × 512 panels; the mobile pair was normalized to 390 × 844 panels before comparison.
- State: deterministic seeded dashboard and Mary Wilson's active episode with one draft visit and upcoming discharge planning.

## Required Fidelity Surfaces

- Fonts and typography: DM Sans and Manrope reproduce the reference's friendly geometric hierarchy. Body text remains readable, headings preserve the intended weight contrast, and no visible truncation occurs at desktop or mobile widths.
- Spacing and layout rhythm: desktop dashboard now uses direction 1's full-height navigation rail, spacious next-action area, and patient queue. The record keeps direction 2's identity header, timeline/rail split, and one-column mobile collapse. Mobile timeline begins at approximately 419 px after the final tightening pass.
- Colors and visual tokens: brand blue, cyan, sky surfaces, amber draft attention, green completion, white, and cool neutral borders remain consistent with the reference set and maintain accessible contrast.
- Image quality and asset fidelity: the supplied HomeVia PNG lockups are used directly and remain sharp at their displayed sizes. No logo, illustration, or icon was recreated with custom SVG or CSS art. Phosphor supplies one consistent UI icon family.
- Copy and content: the dashboard, patient record, fictional-data notice, episode statuses, and next-action language match the selected direction while staying explicit about prototype limitations.
- Focused-region review: logo crops, patient identity header, primary CTA, timeline markers/statuses, sidebar items, mobile accordions, and bottom navigation were inspected at full capture resolution; no additional crop was required because these regions remained legible in the source/implementation composites.

## Browser Verification

- In-app browser console: no warnings or errors on dashboard, desktop timeline, or mobile timeline.
- Primary interactions tested in the in-app browser: selected the Active filter, opened Mary Wilson from the resulting queue, and verified the timeline route and state.
- Responsive inspection: desktop width has no horizontal overflow; the mobile page reports equal `scrollWidth` and `clientWidth` and retains the bottom navigation, disclosures, primary action, and timeline.
- Automated Playwright coverage separately verifies admission validation/resume, visit draft persistence across reload, visit completion, planning/final discharge, timeline updates, print packet content, and mobile overflow.

## Comparison History

1. **P2 — Dashboard navigation diverged from direction 1.** The first implementation reused the timeline top navigation on the dashboard. Fixed by introducing the full-height branded dashboard sidebar, moving the coordinator identity and prototype notice into it, and preserving top navigation only for the patient record.
2. **P2 — Mobile discharge control displaced the timeline.** The first mobile implementation added a second full-width discharge button above the disclosures. Fixed by moving that action into the Outstanding Next Steps disclosure and tightening the patient header, disclosure rows, and page spacing. Post-fix browser evidence places the timeline materially closer to the source without sacrificing access.

No actionable P0, P1, or P2 differences remain. Minor P3 differences are accepted: the implementation uses real project content and a somewhat stronger next-action hierarchy than the generated dashboard mock, and the supplied raster logo includes its original blue background crop.

**final result: passed**

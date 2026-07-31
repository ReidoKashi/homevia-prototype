# HomeVia Social Profile Design QA

## Evidence

- Source visual truth: `design-reference-instagram.png` — 1024 × 1536 px.
- Browser-rendered implementation: `qa-instagram-desktop.png` — 1024 × 1536 px from a 1024 × 1536 CSS viewport.
- Responsive browser capture: `qa-instagram-mobile.png` — 390 × 913 px full-page capture from a 390 × 844 CSS viewport.
- Full-view side-by-side evidence: `qa-compare-instagram.png`.
- Focused comparisons: `qa-compare-instagram-header.png` and `qa-compare-instagram-grid.png`.
- Density normalization: source and desktop implementation are equal pixel dimensions at an effective 1:1 CSS-to-pixel comparison. The in-app browser capture shows mild raster interpolation, but source post crops are rendered at their measured source dimensions with no material upscaling.
- State: initial unfollowed profile, Posts tab selected, all 12 supplied HomeVia posts visible.

## Required Fidelity Surfaces

- Fonts and typography: Arial/system sans recreates the reference's Instagram-like UI hierarchy, weights, compact statistics, and bio rhythm. Copy wraps on the same lines at the reference viewport. The browser capture's antialiasing is softer than the source screenshot but does not change sizing or hierarchy.
- Spacing and layout rhythm: the 852 px centered profile canvas, 76 px header, 160 px avatar, statistics alignment, action row, tab band, grid origin, gutters, and measured per-row heights align with the reference. The mobile layout collapses without horizontal overflow and uses conventional square post tiles.
- Colors and visual tokens: white surface, subtle gray canvas, black text, light controls, HomeVia blue, active-tab rule, and neutral borders match the source's balance and contrast.
- Image quality and asset fidelity: the supplied screenshot was preserved as the source truth and its 12 post images were extracted into individual PNG assets at their measured bounds. The authoritative HomeVia imagery and logo remain intact; no visible brand asset was recreated with CSS or custom SVG. Phosphor icons provide the interface icon family.
- Copy and content: handle, statistics, organization name, bio, website, controls, service labels, and all visible campaign copy match the source. The post-detail captions are realistic extensions visible only after interaction and explicitly label the experience as fictional.

## Browser Verification

- Browser route: `/#/social` in the in-app browser.
- Desktop viewport: 1024 × 1536; `scrollWidth` equals `clientWidth` and the entire reference composition fits the viewport.
- Mobile viewport: 390 × 844; `scrollWidth` equals `clientWidth` with a 913 px page height.
- Primary interactions tested: Follow toggles to Following and increments the follower count; Message opens and closes its local-only composer; a post opens in a detail dialog; Like toggles and increments the count; Reels shows its empty state; Posts restores the grid.
- Console checked after final desktop render: no warnings or errors.
- Production validation: typecheck, lint, unit tests, build, and Sites worker tests all pass.

## Comparison History

1. **P2 — Lower grid rows ended 26 px too low.** The first pass gave all grid rows one aspect ratio, while the source uses visibly shorter third- and fourth-row crops. Fixed by applying measured desktop row ratios. Post-fix evidence in `qa-compare-instagram.png` aligns the final row with the 1536 px viewport.
2. **P2 — Profile details and icons drifted from the source.** The first pass placed the avatar and bio 12 px left of the reference and used generic grid/tag icons. Fixed by aligning those content blocks independently and switching to the closest matching nine-cell grid and tagged-person icons. Post-fix evidence in `qa-compare-instagram-header.png` shows matching header proportions and control placement.

No actionable P0, P1, or P2 findings remain. Accepted P3 differences are limited to minor icon-stroke and browser-rasterization differences from the static source screenshot.

final result: passed

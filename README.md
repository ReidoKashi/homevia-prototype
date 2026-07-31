# HomeVia Transitional Healthcare Prototype

HomeVia is a founder-playable, responsive demonstration of a fictional transitional-care documentation journey. It is a workflow prototype—not a clinical system—and must never contain real patient information.

## Run locally

```bash
npm install
npm run dev
```

Use `npm run check` for formatting, linting, type checking, unit tests, and a production build. Run `npx playwright install chromium` once, then `npm run test:e2e` for desktop and mobile browser journeys.

## Demonstration path

1. Open Mary Wilson from the patient queue.
2. Resume and complete the draft daily visit.
3. Review the updated timeline.
4. Complete discharge planning and final discharge.
5. Open the complete episode packet and print or save it from the browser.

The Demo Guide can reset all fictional data to a deterministic starting point.

## Architecture

- React, TypeScript, Vite, and hash-based routing for static GitHub Pages hosting.
- Feature folders for patients, admission, visits, discharge, printing, and demo controls.
- Central typed episode model with a repository boundary around versioned browser storage.
- Responsive desktop queue and timeline record with phone-specific bottom navigation and one-column forms.
- Browser print layouts; no direct PDF-generation dependency.

## Safety boundary

All names, identifiers, medical details, and organizations shown by the app are fictional. Authentication, cloud synchronization, clinical validation, integrations, signatures, billing, OASIS submission, audit history, and production compliance controls are not implemented. See [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md).

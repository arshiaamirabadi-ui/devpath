# DevPath verification — Python roadmap

## Local verification before publication

- `npm test` covered curriculum content, activity IDs, study time, localization, personal state, and the Weeks 5–24 fingerprint.
- `npm run lint`, `npx tsc -b`, and `npm run build` passed. Vite printed dependency annotation and chunk size warnings.
- The latest curriculum browser run passed 31 Edge tests and 1 iPad WebKit test. Three Firebase sync tests were skipped because they require local emulators.
- `node scripts/test-foundations-storage.mjs` passed five tests using the actual Week 4 lesson example. The checks covered load and save errors, original file bytes, and the multiple-project round-trip.
- The `rahgo.personal.v1` storage key and schema, backup format, and saved StudioFlow checklist indices remain compatible. Checks used isolated browser data and synthetic files.

GitHub Actions verifies the main branch and publishes the resulting build to GitHub Pages.

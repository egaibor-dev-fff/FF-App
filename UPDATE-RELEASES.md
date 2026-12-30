# App releases and exam-safe updates

Version 105.0 introduces a user-controlled update lifecycle. The app checks at launch, when it regains focus or connectivity, and every five minutes while visible. A waiting service worker stays inactive unless the user selects **Upgrade now** or closes every client. **Later** suppresses repeat prompts until the current round is completed (or until the next launch when no round is in progress). The Settings check remains available.

## Release checklist

1. Update the app version in `app.js` (`APP_VERSION`), the matching `VERSION` and `APP_VERSION` in `sw.js`, and both versioned asset URLs in `index.html`. Use one monotonically increasing release version.
2. When actual question-bank identities or answer keys change, bump `BANK_VERSION` and update affected chapter hashes in `data-manifest.json`. Presentation-only clarity edits can preserve stable question identity.
3. Do not reintroduce automatic `skipWaiting()`, automatic reloads, or cache/local-storage clearing in the update check. A complete, version-matched shell is required before a worker is ready.
4. Run `node --check app.js`, `node --check sw.js` and `node tests/update-flow.test.js` from the repo root. The test exercises exam allocation, selection and score restoration, version changes, deferral, completion, and save failure with mocked browser/worker APIs.
5. On a browser test environment, open a round on one release, publish the next release, defer, verify progress, then upgrade and verify the exact round/score and completed result. Repeat on mobile/Safari and with more than one open tab.

A round explicitly upgraded mid-test keeps its original snapshot through completion; new rounds use the current bank. If the browser cannot store the snapshot, the user remains on the current page and may finish the round before upgrading. Old versions lacking the new updater may need one close/reopen or refresh to reach version 105.

## Version 106.0 — question clarity and quality gate

- Reviewed the app-rendered questions from all 36 chapters, EMS and both exam
  pools (17,954 entries; repeated questions across pools are included). Replaced
  the raw textbook-heading fallback with domain-aware scoping, and added
  targeted question, choice and explanation corrections keyed by stable
  original identity. Raw bank files and exam quota plans are unchanged.
- The cast-iron question now specifically asks about load-bearing elements in
  older buildings. Its explanation acknowledges the legitimate plumbing and
  ornamental uses as well. The Architect of the Capitol documents examples at
  https://www.aoc.gov/explore-capitol-campus/buildings-grounds/cast-iron.
- Building-material distinctions also draw on the National Park Service
  architectural cast-iron preservation brief and the Aluminum Association’s
  material-property data.
- Add `node tests/question-quality.test.js` to the release checklist. This test
  renders and constructs choices for every active entry, validates nonempty
  unique displayed choices and one correct choice, checks both cast-iron
  instances, and draws 100 practice exams from each plan with exact quotas.
  This is a structural/wording audit with targeted source checks, not an
  independent technical certification of every answer or every distractor.

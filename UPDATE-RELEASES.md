# App releases and exam-safe updates

Version 105.0 introduces a user-controlled update lifecycle. The app checks at launch, when it regains focus or connectivity, and every five minutes while visible. A waiting service worker stays inactive unless the user selects **Upgrade now** or closes every client. **Later** suppresses repeat prompts until the current round is completed (or until the next launch when no round is in progress). The Settings check remains available.

## Release checklist

1. Update the app version in `app.js` (`APP_VERSION`), the matching `VERSION` and `APP_VERSION` in `sw.js`, and both versioned asset URLs in `index.html`. Use one monotonically increasing release version.
2. When actual question-bank identities or answer keys change, bump `BANK_VERSION` and update affected chapter hashes in `data-manifest.json`. Presentation-only clarity edits can preserve stable question identity.
3. Do not reintroduce automatic `skipWaiting()`, automatic reloads, or cache/local-storage clearing in the update check. A complete, version-matched shell is required before a worker is ready.
4. Run `node --check app.js`, `node --check sw.js` and `node tests/update-flow.test.js`, `node tests/progress-persistence.test.js` from the repo root. The test exercises exam allocation, selection and score restoration, version changes, deferral, completion, and save failure with mocked browser/worker APIs.
5. On a browser test environment, open a round on one release, publish the next release, defer, verify progress, then upgrade and verify the exact round/score and completed result. Repeat on mobile/Safari and with more than one open tab.

Since version 111, every round is snapshotted when it starts and keeps its original questions through ordinary reloads and version changes; new rounds use the current bank. Do not reintroduce bank-version-based session invalidation. If the browser cannot store the snapshot, the user remains on the current page and may finish the round before upgrading. Old versions lacking the new updater may need one close/reopen or refresh to reach version 105.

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

## Version 107.0 — first source-reviewed fact-check batch

- Confirmed authorized access to the academy's fifth-edition course. Prepared an
  explicit item-level audit register (`FF1-FACT-CHECK.json`) for all 2,904 FF1
  questions; 40 individually reviewed or corrected so far, 2,864 pending.
  This is a partial technical review, not certification of the entire bank.
- Fixed 20 question identities (38 displayed entries across chapter and exam
  banks, including 18 FF1 items). Corrections include the erroneous mass-timber
  and ordinary dry-chemical agent answers, and source-specific qualifications
  for steel strength, SCBA duration, cylinder charging, steam expansion and
  Type II construction height. No publisher assessment items were imported.
- Original text/course-specific figures are distinguished from operational
  guidance. Supplemental technical references: AISC Fire Protection FAQ;
  ICC IBC Table 504.4; OSHA 29 CFR 1910.134(h)(3)(iii); USFA Emergency Services
  Ergonomics and Wellness; WoodWorks Tall Mass Timber; Amerex Purple K.
- Stable question identity and allocations are preserved, as is the active
  exam snapshot during an optional update. New rounds receive updated text.
- Regression tests assert corrections in both the chapter and FF1 exam,
  and verify the 2,904-entry progress register. Pending items must not be
  described as independently fact-checked.

## Version 108.0 — question quality update

- Corrected 88 additional FF1 question identities across the chapter and exam
  banks, including technical terminology, ambiguous answer options, and
  equipment-specific and procedure-specific context.
- Added regression coverage for pressure, electrical terminology, solar
  electrical hazards, fire-load density, and rehabilitation.
- Preserve question identities, exam allocation quotas, in-progress snapshots,
  and the optional upgrade workflow.
- The full technical review is ongoing. Tests verify structural integrity and
  selected corrections, not certification of every answer.

## Version 109.0 — Fire Suppression item-by-item review

- Individually reviewed the 242 previously pending Chapter 14 items in the
  Firefighter I pool. Rewrote 102 identities (204 displays across relevant
  exam and chapter banks); accepted the other 140 after source-based review.
- Addressed ambiguous tactical context, electrical hazards, legacy transformer
  fluids, alternative-fuel vehicles, nozzle reaction, and exterior operations.
  Eight items with unverified drill details were replaced by source-supported
  questions about the same practical objectives rather than retaining the
  unsupported recall details.
- Technical cross-checks included NHTSA electric vehicle first-responder
  guidance, DOE alternative fuels and solar safety guidance, EPA PCB
  inspection guidance, OSHA portable-extinguisher guidance, NIJ fire
  investigation guidance, and FSRI fire suppression research.
- Preserve stable question identities, exam category quotas, and the exam-safe
  upgrade workflow. This remains a partial technical review of the entire FF1
  bank; structural validation does not establish technical accuracy.

## Version 110.0 — Forcible Entry item-by-item review

- Completed the review of the 216 remaining FF1 forcible-entry items,
  which brings the section to 220 of 220 reviewed. Rewrote 117 identities
  (234 displays across exam and chapter banks); accepted 99 after checking
  the question, all options and explanation against course material.
- Clarified door and window types, lock hardware, door control, tool
  selection and safety, glass hazards, masonry and wall construction.
  Replaced unsupported exact drill positions, dimensions and movements with
  questions on the underlying course objectives; corrected product-specific
  specifications and assumptions about grout-filled door frames.
- Cross-checks included UL FSRI door control research, New York OFPC
  training, Steel Door Institute, UL Solutions fire-door guidance, Allegion,
  Andersen, Securitech and Hydra-Ram model specifications.
- Keep stable question identities, 100-question section quotas, and the
  exam-safe update workflow. The full FF1 pool is still under review.

## Version 111.0 — Safari update and exam-progress reliability

- Preserve every active round across browser refreshes, service worker activation and question-bank version changes. Save the question snapshot, exact exam allocation, order, index, score, current choice and answer status from the beginning of each round. A legacy round with unavailable question keys is paused rather than silently replaced.
- Keep the existing localStorage key and mirror progress in IndexedDB; load the most recent copy before rendering. Keep explicit Upgrade now / Later behavior. Check the release with cache-busted worker requests and install a synchronized cache-busted app shell without clearing study data.
- Add Save backup / Restore controls in Quiz and Listen settings; an external JSON backup is required to recover after Safari deletes all website data. No accounts, servers or cross-device synchronization were added.
- Add a confirmation before switching away from an active round and prevent reselecting the same chapter from resetting it.
- The 2,904 FF1 and 1,811 FF2 pool records, question edits, exam allocations and BANK_VERSION are unchanged. Run the existing question-quality and update tests plus the new persistence regression. Real Safari/device testing is still required.

## Version 112.0 — Safari navigation redirect recovery (emergency)

- Fix Safari's "Response served by service worker has redirections" on refresh. Cloudflare Pages canonicalizes index.html to the directory; the previous worker fetched index.html with redirect-follow and then reused the response for a manual-mode navigation.
- Pre-cache the canonical app directory URL; allow only a final same-origin canonical-root HTML response and reject redirects for the other shell assets. Construct a fresh HTML Response from the cached bytes for every app navigation, so followed-redirect and URL metadata cannot reach Safari. Fall back to the actual navigation request if the cache is unavailable; other routes pass through. Prevent caching redirected asset responses.
- One-time recovery activation (112.0 only) after all assets are verified and cached: an error page cannot present Upgrade now. Activation claims clients but does not reload pages or clear any caches or progress stores. Subsequent releases must retain the normal optional update behavior.
- Revalidate the worker and app landing page using Pages headers; leave all bank files, question edits, session keys and progress persistence of v111 unchanged.
- Add node tests/service-worker-navigation.test.js to the release gate. The regression uses a real HTTP redirect and native Fetch responses with a mocked service-worker event/cache environment. iOS Safari verification still requires the actual device.

## Version 113.0 — Search and Rescue question clarity

- Corrected 16 FF1 Search and Rescue items, including room-perimeter search wording, O-VEIS roles, variable visibility, transitional attack coordination, ventilation risk, and scenario-specific rescue questions. Applies to matching chapter/exam copies without changing raw identities or exam allocations.
- No progress storage, Safari navigation or update-flow changes. Retains v112 recovery behavior for that release only; v113 waits for user-controlled activation.

## Version 114.0 — FF1 Search and Rescue source-supported corrections

- Reworked 20 ambiguous or unverified Search and Rescue questions into distinct, source-supported learning objectives in the chapter and exam copies. Removed unverified drill-specific positions, exact counts, and standard attributions.
- Raw question identity, all exam allocations, saved-progress schema and optional update behavior unchanged.

## Version 115.0 — FF1 Search and Rescue source-supported corrections

- Reworked 28 Search and Rescue questions in chapter and exam copies; source-supported concepts, clarified ambiguous terminology and removed unsupported drill precision and standard attributions.
- Raw question identity, all exam allocations, saved-progress schema and optional update behavior unchanged.

## Version 116.0 — FF1 PPE and SCBA corrections

- Revised forty PPE and SCBA questions, clarifying equipment limitations, donning scope, contaminants, standards edition and respiratory safety.
- Raw question identity, all exam allocations, saved-progress schema and optional update behavior preserved.

## Version 117.0 — FF1 PPE and SCBA clarification

- Revised eleven questions covering SCBA components, PASS activation, donning, protective hood construction, overhaul and legacy versus consolidated NFPA standards.
- Raw question identity, all exam allocations, saved-progress schema and optional update behavior preserved.

## Version 118.0 — FF1 PPE and SCBA clarification

- Revised fourteen questions covering SCBA donning, closed-circuit breathing, PPE interface and glove protection, air management, redundant alarms, wildland PPE and fit testing.
- Raw question identity, all exam allocations, saved-progress schema and optional update behavior preserved.

## Version 119.0 — FF1 PPE and SCBA clarification

- Revised seven PPE and SCBA questions, clarifying turnout protection, pressure-demand respirators, safe donning, apparatus safety, training benchmarks and smoke toxicity.
- Raw question identity, all exam allocations, saved-progress schema and optional update behavior preserved.

## Version 120.0 — FF1 PPE and SCBA clarification

- Revised five questions covering wildland gloves, SCBA physical training, smoke composition, glove dexterity, and roadway high-visibility apparel exceptions.
- Raw question identity, all exam allocations, saved-progress schema and optional update behavior preserved.

## Version 121.0 — FF1 PPE and SCBA clarification

- Revised four questions on PPE and SCBA load, extrication clothing selection, fuel-dependent smoke toxicity, and compact tool terminology.
- Raw question identity, all exam allocations, saved-progress schema and optional update behavior preserved.

## Version 122.0 — FF1 webbing sling drag question fairness

- Rewrote the reported ambiguous emergency-drag item and its related hand-placement item in Chapter 17 and FF Exam 1. The sling secures the upper body; hand placement can help protect the head. The updated choices distinguish these functions and do not imply that a sling guarantees spinal immobilization.
- Source corroboration: Illinois Office of the State Fire Marshal, Basic Operations Firefighter practical task book, NFPA 1010 (2024), 6.3.9-5, webbing sling drag (page 71): https://sfm.illinois.gov/content/dam/soi/en/web/sfm/sfmdocuments/documents/pse/practical-task-books/basicoperationsfirefighter-NFPA1010-24.pdf#page=72 . Also San Diego Fire-Rescue Department Search & Rescue drill manual, page 18-26: https://exams.sdfdtraining.com/firefighter/res/manuals/Drill_Manual/Chapter_18--Search_and_Rescue.pdf#page=30 . These are corroborating sources, not a claim about exact NJ exam wording.
- Raw question identities, all exam allocations, saved-progress schema, and optional update behavior preserved. New rounds show the revised questions; existing exam snapshots retain their original wording and score.
- Test harness now recognizes the archived public v107 audit snapshot and preserves the completed-PPE-batch assertion for later audit ledgers; no private audit data is published.

## Version 123.0 — FF1 incident rehabilitation clarity

- Rewrote the reported ambiguous rehabilitation-benefit question and six related items. Specify firefighter incident rehab explicitly; distinguish its safety purpose from incident duration, staffing and PPE requirements; replace unsupported claims about historical injury counts or exact lists with clear, risk-based concepts.
- Source: New Jersey Division of Fire Safety, Fire Service Reference Booklet 11, 2023, *Rehab Guidelines for Emergency Responders*, especially Appendix A (N.J.A.C. 5:75-2.9), and guidance on environmental conditions and disposition: https://www.nj.gov/dca/dfs/pdf/Ref%20Booklets/2023%20booklet%2011%20Rehab%20Guideliens%20for%20Emergency%20Responder.pdf .
- Stable raw question identities, answer keys, allocations, saved progress and optional update behavior unchanged. New rounds receive corrected wording; existing exam snapshots retain their original questions and score.

## Version 124.0 — FF1 PPE, SCBA and smoke-hazard clarity

- Twenty-two targeted original question revisions address smoke composition and harm, SCBA equipment inspection and operation, RIC responsibilities, PPE selection and limitations, infection control, and specific toxic exposure. Eight further existing questions were individually source-checked.
- Corroborating public references: OSHA 29 CFR 1910.134 and 1910.1030; NIST Smoke lexicon; EPA Particulate Matter Basics; manufacturer SCBA and helmet guidance; MESC 2026 fifth-edition training skill sheets; CDC carbon monoxide clinical guidance; FDA-approved CYANOKIT label. Equipment-specific procedures are appropriately scoped; use current department protocols.
- Stable raw identities, exact 100-question exam allocations, saved-progress schema and optional update behavior preserved.

## Version 125.0 — FF1 PPE, respiratory protection, and air management

- Nineteen original revisions clarify clothing versus respiratory protection, SCBA thermal damage and exhalation valve function, emergency breathing support, turnout coat construction, role-specific extrication PPE, reserve air, and wildland footwear. Six more questions individually source-checked.
- Public references: OSHA 1910.134, NIST facepiece lens thermal exposure research, NIOSH and CDC, ATSDR PAHs, manufacturer documentation, MESC fifth-edition skill drills, NWCG, and department extrication directives. Equipment and incident-specific choices are scoped.
- Stable question identity, exact 100-item allocations, optional upgrade flow and saved progress preserved.

## Version 126.0 — FF1 SCBA inspection, cleaning and maintenance

- Twelve original revisions sharpen seal interference, coat-method clearance, operational indicators, routine cylinder change, fill-station training and recordkeeping, contamination control, model-specific cleaning and the legacy NFPA 1404/2026 NFPA 1400 distinction. Seven other questions individually source-checked.
- NJ Division of Fire Safety Model Respiratory Protection Program (Reference Booklet 6), OSHA 1910.134, manufacturer instructions, NIOSH and MESC fifth-edition skill drills support the revisions.
- Existing raw question identities, exact 100-question exam allocations, optional update flow and saved progress retained.

## Version 127.0 — FF1 New Jersey SCBA readiness and PPE inspections

- Seven original question revisions clarify NFPA SCBA equipment standard consolidation, breathing-air refill systems, after-use readiness, garment and harness inspection, equipment-specific seals, and NJ operational-inspection intervals. Eight additional items individually source-checked.
- References include the NJ Department of Health SCBA Maintenance guidance, NJ Division of Fire Safety Reference Booklet 6, NFPA standard-development pages, OSHA, manufacturer instructions, USFA and MESC skills guidance.
- Stable raw question identities, chapter/exam copies, exact 100-question allocations, optional upgrade flow and saved progress preserved.

## Version 128.0 — FF1 PPE/SCBA remaining maintenance review

- Twenty-two original question revisions address safe refill and shutdown, readiness checks, team-assisted changeover, specific alarms and displays, approved cleaning and disinfection, rehab, qualified inspection and repair, cylinder defects, and equipment-specific connections and regulator function. Four additional items individually source-checked.
- State-specific NJ DFS and NJ Department of Health guidance, NFPA 1010 (2024) task mapping, OSHA, NIOSH, manufacturer instructions, USFA and MESC skill references.
- Stable raw question identities, exact 100-question allocations, optional upgrade flow and saved progress preserved.

## Version 129.0 — FF1 ground ladders — handling, placement and safety

- Seventeen question revisions address scope, reach, rescue positioning, team handling, tool carrying, hooks, respiratory protection and ladder locks. Six additional items individually source-checked.
- NJ DFS respiratory guidance, NFPA 1010 task mapping, fire-service ground ladder drills, NIOSH and manufacturer instructions.
- Stable raw question identities, exact 100-question allocations, optional upgrade flow and saved progress preserved.

## Version 130.0 — FF1 ground ladders — handling, placement and safety

- Sixteen question revisions clarify actual ladder reach, roof transfer, crew roles, wear protection, rescue communication, footing, approved specialized applications, aerial streams and confined-space access. Eight additional questions individually source-checked.
- Monmouth County Fire Academy NJ ladder guidance, Illinois State Fire Marshal NFPA 1010 task mapping, New Hampshire Fire Academy training, Fresno fire-service ladder guide, OSHA and manufacturer instructions.
- Stable raw question identities, exact 100-question allocations, optional upgrade flow and saved progress preserved.

## Version 131.0 — FF1 ground ladders — handling, placement and safety

- Twenty original question revisions clarify normal placement angle, carry technique, roof transitions, apparatus storage, halyard management, crew roles and attic ladder model ranges. Thirteen additional questions were individually source-checked.
- Monmouth County Fire Academy NJ ladder guidance, Illinois State Fire Marshal NFPA 1010 task mapping, New Hampshire Fire Academy training, Fresno fire-service ladder guide, OSHA and manufacturer instructions.
- Stable raw question identities, exact 100-question allocations, optional upgrade flow and saved progress preserved.

## Version 132.0 — FF1 ground ladders — handling, placement and safety

- Sixteen original question revisions clarify legacy aerial ladder complement, New Jersey flat-raise assignments, ladder materials, protective equipment, rescue equipment and storage, roof ladder control and safe loading. Nine additional questions were individually source-checked.
- Monmouth County Fire Academy NJ ladder guidance, Illinois State Fire Marshal NFPA 1010 task mapping, New Hampshire Fire Academy training, Fresno fire-service ladder guide, OSHA and manufacturer instructions.
- Stable raw question identities, exact 100-question allocations, optional upgrade flow and saved progress preserved.

## Version 133.0 — FF1 ground ladders — handling, placement and safety

- Fifteen original question revisions clarify hazard controls, flat and beam raises, NJ crew commands, Fresno-style ladder use, safe roof-ladder handling, heeling, telescoping aerials and beam construction. Ten additional questions were individually source-checked.
- Monmouth County Fire Academy NJ ladder guidance, Illinois State Fire Marshal NFPA 1010 task mapping, New Hampshire Fire Academy training, Fresno fire-service ladder guide, OSHA and manufacturer instructions.
- Stable raw question identities, exact 100-question allocations, optional upgrade flow and saved progress preserved.

## Version 134.0 — FF1 ground ladders and water-supply valve clarity

- Fifteen revisions clarify immediate hazards, ladder components, horizontal use restrictions, fly sections, roof-ladder handling, occupant communication, staypole clearance, New Jersey-specific crew roles, and inspection documentation. Fifteen additional ladder questions were individually source-checked.
- Edward flagged the water-supply control-valve question. Three related water-supply questions now specify sectional isolation valves or a dry-barrel hydrant outlet hose gate; explanations distinguish isolation from pressure regulation, pumps and hydrant outlet controls.
- EPA water distribution training and fire-service hydrant guidance support the three corrections, including one previously checked item reopened for clarity.
- Monmouth County Fire Academy NJ ladder guidance, Illinois State Fire Marshal NFPA 1010 task mapping, New Hampshire Fire Academy training, Fresno fire-service ladder guide, OSHA and manufacturer instructions.
- Stable raw question identities, exact 100-question allocations, optional upgrade flow and saved progress preserved.

## Version 135.0 — FF1 ground ladder inspection and maintenance

- Fifteen original revisions address safe return to service, testing triggers, roof-hook condition, beam and finish defects, approved cleaning and lubrication, wire-rope tension, documentation and functional checks. Fourteen additional questions were individually source-checked.
- Cross-checked against NFPA 1930/1932 development references, the February 2026 New Jersey MEL Safety Institute equipment testing bulletin, manufacturer guidance, and fire academy performance criteria.
- Chapter 12 ladder review is complete. Stable raw question identities, exact 100-question allocations, optional upgrade flow and saved progress preserved.

## Version 136.0 — Standalone practice-exam question wording

- Revised 115 distinct question identities that depended on textbook, course, chapter, numbered drill, or lesson references. Includes mortise lock identification and rewrites of source-specific numeric examples into transferable concepts.
- Preserved existing raw question identities and exam allocation rules. This wording pass is separate from the ongoing factual audit.
- Revised one additional Chapter 13 / Exam 1 question to distinguish the purpose of staging excess hose from a specific coupling location.

## Version 137.0 — Sprinkler and standpipe FDC question clarity

- Clarified one Chapter 13 / FF Exam 1 question: supplying an existing fire-protection water supply through a fire department connection during active suppression is supplemental supply, not shutting off the building water main or raising municipal-main pressure.
- Explains the distinction for manual standpipes and New Jersey FDC exceptions; sources: N.J.A.C. 5:23-3.14 sections 912.1 and 912.1A, FEMA National Fire Academy Fire Protection Systems for Emergency Operations Unit 6.
- Raw question identity, answer key, exam allocations and saved rounds unchanged.

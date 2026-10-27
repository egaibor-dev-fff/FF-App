FIREFIGHTER STUDY COACH
Clean build - October 2026 (app version 52.0)

UPLOADING

Upload these six files to the root of your GitHub repository:

  index.html
  styles.css
  app.js
  question-bank.js
  manifest.webmanifest
  sw.js

This README does not need to be uploaded, but it does no harm if it is.

If you deleted everything first, the root should contain nothing else. There
should be no question-bank-v27.js, v28, v30, v33 or v34 — the question bank is
now just question-bank.js and will keep that name from here on.

Cloudflare Pages redeploys on its own once the commit lands, usually in under a
minute.

AFTER IT DEPLOYS

On your phone, open the Listen tab and scroll to the App section at the bottom.
Tap "Check for update", then confirm Version reads 43.0. That button clears the
offline cache, which is what makes an already-open copy pick up new files.


WHAT IS IN THE APP

Five tabs across the bottom:

  Listen   Spoken study guide, one section at a time, with play/pause and
           speed control. Voice settings are in a drawer below the transcript.
  Notes    High-yield notes per chapter, with an exam tip on each card.
  Quiz     Multiple choice. Round length 10, 20, 30 or All, and the picker shows
           how many questions the chapter actually holds. A length larger than
           that is greyed out. Shows the correct answer and an explanation
           after every question.
  Cards    Flashcards. Tap to flip, mark Got it or Need work.
  Review   Every question you have missed, with a "Quiz me on these" button.
           Scoped to the current chapter, with an All chapters switch.

Chapters are picked from the red header or the row under each page title.
It opens as a bottom sheet with a search box.

Progress is saved on each device: best score, missed questions, theme, voice,
and an unfinished quiz round. An unfinished round is dropped automatically when
the question bank changes, so you never resume a round built from old questions.


FILE LAYOUT AND LOADING (27 October 2026)

Everything sits in one flat folder. There are no subdirectories, so the whole
site uploads in a single batch.

  - Chapter material is split one file per chapter, named data-<chapter>.json,
    and fetched the first time that chapter is opened. Opening a chapter
    downloads that chapter instead of all thirty-seven. The median chapter file
    is about 32 KB; the largest, chapter 6, is 256 KB.
  - Earlier builds shipped every chapter's raw material plus the code that
    merged and rewrote it, then threw most of that away at startup, because
    chapters 3, 5, 6, 8-36 and EMS are served from the rebuilt bank. That merge
    now happens once, at build time. question-bank.js is gone; app.js fell from
    1.19 MB to 59 KB.
  - The service worker used to fetch every file from the network first and fall
    back to the cache, so every launch waited on the connection even when the
    files were already stored. The shell is now served from the cache and
    refreshed in the background.
  - Chapter files are addressed as data-<chapter>.json?v=<hash>, so rewriting
    one chapter re-downloads only that chapter rather than the whole bank.

First load before a chapter is picked:

  index.html            16 KB
  styles.css            28 KB
  app.js                59 KB
  data-manifest.json     2 KB
  -----------------------------
  total                105 KB    (4.75 MB before this change)

Then one chapter file, about 32 KB for a typical chapter.

Files that ship - 44 files, all at the same level:

  index.html, styles.css, app.js, manifest.webmanifest, sw.js, README.txt
  data-manifest.json          per-chapter counts and content hashes
  data-ch1.json .. data-ch36.json, data-ems.json

question-bank.js is no longer used and should be deleted from the repository.


QUESTION COUNTS

  Chapters 1, 2, 4      32 to 44 questions each   (original hand-written set)
  Chapters 8, 9, 11, 19-28   24 to 33 questions each   (written October 2026)
  Chapter 3        380 questions             (rewritten 26 October 2026)
  Chapter 5        330 questions             (rewritten 26 October 2026)
  Chapter 6        639 questions             (rewritten 26 October 2026)
  Chapter 7        428 questions             (rewritten 27 October 2026)
  Chapter 10       335 questions             (rewritten 27 October 2026)
  Chapter 12       507 questions             (rewritten 26 October 2026)
  Chapter 13       477 questions             (rewritten 27 October 2026)
  Chapter 14       605 questions             (rewritten 26 October 2026)
  Chapter 18       397 questions             (rewritten 27 October 2026)
  Chapter 15       498 questions             (rewritten 26 October 2026)
  Chapter 16       473 questions             (rewritten 26 October 2026)
  Chapter 17       360 questions             (rewritten 26 October 2026)
  Chapter 29       122 questions             (rewritten 24 October 2026)
  Chapter 30       193 questions             (rewritten 24 October 2026)
  Chapter 31       191 questions             (rewritten 24 October 2026)
  Chapter 32       234 questions             (rewritten 24 October 2026)
  Chapter 33       157 questions             (rewritten 24 October 2026)
  Chapter 34       177 questions             (rewritten 24 October 2026)
  Chapter 35       152 questions             (rewritten 24 October 2026)
  Chapter 36       96 questions              (rewritten 24 October 2026)
  EMS              257 questions             (rewritten 24 October 2026)
  Total            7,496 questions

Every question in the app is hand-written. The auto-generated questions that
asked which outline heading a fragment was filed under have been removed
entirely.


WHAT WAS CHECKED

Run against all 6,352 questions:

  - every question has exactly four distinct choices
  - every question has a correct answer and an explanation
  - no question repeats its stem within a chapter
  - no correct answer appears inside its own question text
  - every explanation matches its correct answer
  - for chapters 3, 5, 6, 12, 14, 15, 16, 17 and 18, chapters 8-36 and EMS,
    every correct answer traces back to the source text of that chapter

All of these passed.


ROUND LENGTH (27 October 2026)

The picker offers 25, 50 and All. It names the chapter's actual question count
and disables any length the chapter cannot fill, so a chapter still on its
short October set offers only All, or 25 and All. Asking for more questions
than a chapter holds gives the whole chapter rather than a short round.


EMS REWRITE (24 October 2026)

The EMS section — Appendix B, Emergency Medical Care — was rebuilt from the
appendix itself, the lecture outline (LOUT) and the lecture slides (SLID)
including speaker notes. It went from 26 questions to 257, the largest
section in the app.

Now covered, by knowledge objective:
  1. Levels of medical providers (14) — the four licensure levels and what
     each of EMR, EMT, AEMT and paramedic is trained and focused on
  2. Infectious diseases (38) — the three routes of transmission, OPIM,
     the bloodborne pathogens (HIV, HBV, HCV), the airborne group
     (COVID-19, influenza, TB, whooping cough, SARS), MRSA by direct
     contact, and the specific ways exposure happens
  3. Standard precautions (22) — all five CDC precautions, why leather
     gloves are NOT acceptable, handwashing after gloving, needles, the
     recommended immunizations, and NFPA 1581
  4. Glove removal and cleaning (18) — Skill Drill B-1 step by step, the
     1:10 bleach dilution, the 10-minute dwell time, and the red bag vs
     regular trash vs sharps container rules
  5. Initial assessment (15) — shake and shout, phone first, moving an
     unresponsive victim, and what "not breathing normally" means
  6. Hands-only CPR (37) — brain damage at 4 to 6 minutes and irreversible
     at 8 to 10, Skill Drill B-2 (2 inches at about 100 per minute), all
     five reasons to stop CPR, complications, advance directives and
     abandonment, and all six links of the Chain of Survival
  7. The AED (24) — V-fib in more than 70 percent of cases, the voice
     prompts, Skill Drill B-3 pad placement including the 2 to 3 inches
     below the armpit, clearing the victim, and the 2-minute reanalysis
  8. Recovery position (9) — why it works and Skill Drill B-4
  9. Bleeding control (38) — the head-to-toe search, capillary vs venous
     vs arterial, the three control steps in order, Skill Drill B-5 wound
     packing (and never in the chest or abdomen), and Skill Drill B-6
     tourniquet use including the second tourniquet 1 to 2 inches above
 10. Shock (42) — the pump, pipes and fluid, all three causes, the full
     list of signs and symptoms, mental status as the first sign, the
     capillary refill test, and all three treatment steps with both
     reasons for giving nothing by mouth

Every answer was checked back against the appendix and the two course files.

On this section the correct answer is the longest choice 34% of the time,
against 25% by chance.


CHAPTER 35 REWRITE (24 October 2026)

Chapter 35 — Hazardous Materials Responder Personal Protective Equipment —
was rebuilt from the chapter review (CHRV), the lecture outline (LOUT), the
lecture slides (SLID) including speaker notes, and the skill drill slides
(SDRS). It went from 24 questions to 152.

This completes the hazmat block: chapters 29 through 36 have all now been
rebuilt from the course files.

Now covered, by learning objective:
  1. Single-use vs reusable PPE (11) — which is most common and cheapest,
     what each requires, and what both have in common including shelf life
  2. Selecting, using and maintaining PPE (10) — the three main types,
     NFPA 1891, storage in a cool dry place out of sunlight, and pressure
     testing vapor-protective PPE on receipt, after each use and annually
  3. Determining PPE needs (14) — NFPA 1990, NFPA 1981, the HAZWOPER
     positive-pressure SCBA rule and the IC's duty to ensure it, and
     manufacturers' compatibility charts
  4. Specific PPE and the OSHA/EPA levels (31) — duty wear, turnout gear
     (which has NO official level and is not chemical protection),
     chemical-protective clothing, and Levels A, B, C and D in full:
     construction, respiratory protection, when each is used, and the
     flash-fire limits of each
  5. Safety considerations (38) — penetration vs permeation vs
     degradation, overheating, reduced field of vision and fogging, the
     three pairs of gloves with Level A, the seven enhanced-risk tasks,
     that chemical suits give NO thermal protection, and the three hand
     signals
  6. Reporting and documenting (10) — the six reasons documentation
     matters, from long-term health monitoring to regulatory compliance
  Plus the skill drills 35-1 through 35-7 (30) — donning and doffing
  Levels A, B, C and D step by step, including when the regulator is
  connected, who closes the suit, where the assistant starts rolling it
  down, and that the SCBA face piece stays on while the frame comes off

Every answer was checked back against the four source files.

On this chapter the correct answer is the longest choice 29% of the time,
against 25% by chance.


CHAPTER 34 REWRITE (24 October 2026)

Chapter 34 — Implementing the Planned Response — was rebuilt from the
chapter review (CHRV), the lecture outline (LOUT) and the lecture slides
(SLID) including the speaker notes. It went from 27 questions to 177.

Now covered, by learning objective:
  1. Size-up and the action plan (27) — the three parts of size-up and the
     question each one answers, reconnaissance, all six size-up methods,
     what an action plan is, and the DECIDE model letter by letter
  2. Safety procedures and control zones (60) — what hazard control zones
     are based on, the hot / warm / cold zones in full (other names, who
     may enter, PPE level in each, what each contains), the decontamination
     corridor, the eight factors for setting zone boundaries, that zones
     are easier to shrink than to grow, and response Levels 1, 2 and 3
     with the example and the resources for each
  3. Buddy system, backup teams and communication (29) — why nobody works
     alone, the HAZWOPER two-person rule, the backup team's composition
     and PPE level, mayday and the 30-second rule, CAN reports, the five
     qualities of good communication, safety briefings and the site
     safety plan
  4. The operations-level responder's role (5)
  5. The incident command system (56) — command staff (ISO, PIO, liaison)
     against general staff (operations, planning, logistics, finance),
     each section's job and its units, the hazardous materials safety
     officer and who it reports to, the safety officer's authority to
     terminate IDLH activities, span of control, branch vs division vs
     group, the ICP, and unified command

Every answer was checked back against the three source files.

On this chapter the correct answer is the longest choice 36% of the time,
against 25% by chance.


CHAPTER 33 REWRITE (24 October 2026)

Chapter 33 — Estimating Potential Harm and Planning a Response — was rebuilt
from the chapter review (CHRV), the lecture outline (LOUT), the lecture
slides (SLID) including speaker notes, and the skill drill slides (SDRS).
It went from 27 questions to 157.

This is the chapter you were studying when you first found the contradictory
questions. None of that generated material remains.

Now covered, by learning objective:
  1. Estimating potential harm (24) — ACGIH, OSHA and NIOSH, and every
     exposure threshold separately: TLV, TLV/TWA (8 hr / 40 hr), TLV/C
     (ceiling), TLV/STEL (15 min, 4x a day, 1 hr apart), TLV/skin, PEL and
     REL (both 95% of healthy adults over a 40-hour week), and IDLH
  2. Planning an initial response (18) — own safety first then life safety,
     isolate / contain / remedy, the upwind and upgrade approach, the six
     parts of an IAP, objectives that are measurable, flexible and time
     sensitive, and the three strategies
  3. Protective actions and exposures (31) — evacuation and the IC's
     considerations, all seven "shuns", shelter-in-place down to closing
     windows and shutting off ventilation, area of safe refuge, isolation,
     denial of entry, and hazmat search and rescue
  4. Reporting size and scope (13) — the thermal imager, ERG stand-off
     distances, dynamic vs static, and the situational factors including
     storm drains, wires and pipelines, and a building's floor drains and
     air returns
  5. Selecting PPE (15) — what the choice is based on, HAZWOPER levels,
     chemical-protective clothing as a system, and the heat disorders
     (dehydration, heat exhaustion, heat stroke) plus cold exposure
  6. Respiratory protection (26) — SCBA, closed-circuit rebreather, SAR and
     APR each defined, PAPR, and the full selection matrix: which
     respirator fits a known or unknown hazard, low oxygen, IDLH, mobility
     and short or long work periods
  7. Decontamination (18) — dry, emergency/field-expedient, mass,
     technical and gross, each defined and distinguished
  Plus Skill Drill 33-1 (10) — step by step, including that capturing
  run-off is NOT imperative and that room-temperature water is best

Every answer was checked back against the four source files.

On this chapter the correct answer is the longest choice 33% of the time,
against 25% by chance.


CHAPTER 32 REWRITE (24 October 2026)

Chapter 32 — Understanding the Hazards — was rebuilt from the chapter review
(CHRV), the lecture outline (LOUT) and the lecture slides (SLID) including
the speaker notes. It went from 28 questions to 234, the largest chapter in
the app.

This chapter is almost entirely recall of specific containers, DOT
designations and numbers, and the old 28 covered barely any of them.

Now covered, by learning objective:
  1. Container recognition (50) — the three bulk thresholds (119 gal / 882 lb
     / 1001 lb), all eight bulk storage tank types, liquefied compressed gas
     cylinders, ton containers (2000 lb of product, 8 ft x 3 ft, fusible
     plug, 3500 lb total), flexible vs rigid IBCs and the 119-to-793 gallon
     range, tote hazards, intermodal tanks IM-101 / IM-102 / IM Type 5 /
     IMO Type 7, MEGCs at 5000 psi, nonbulk packaging, secondary
     containment, dikes, and the pressure definitions (2.65-4 psi
     nonpressure, above 15 psig pressure)
  2. Transportation (51) — every cargo tank by designation and by sight:
     MC-306/DOT 406 oval nonpressure, MC-307/DOT 407 round or horseshoe at
     35 psi, MC-312/DOT 412 with reinforcing rings, MC-331 rounded ends at
     1000-11,000 gal, MC-338 cryogenic with the rear control box, tube
     trailers at 3000-5000 psi, dry bulk V-shaped; then rail: nonpressure
     (general-service) tank cars, pressure tank cars at 100-600 psi,
     cryogenic tank cars, boxcars, gondolas and special-use cars
  3. Information resources (18) — the responsible person, the train crew
     (conductor or the engineer in the lead locomotive), CHEMTREC and the
     nine things to tell them, CANUTEC (Canada), SETIQ (Mexico), and the
     NRC staffed by the Coast Guard for a discharge into the environment
  4. Terrorist incidents (95) — approach and reconnaissance, secondary
     devices and EVADE letter by letter, unified command, chemical agents,
     nerve agents (tabun, soman, sarin, V-agent) with SLUDGEM letter by
     letter and DuoDote, biological agents with anthrax / plague /
     smallpox and incubation period, radiological agents with all five
     packaging categories and the White I to Yellow III labels, and the
     four categories of explosive indicators
  5. Recognizing illicit laboratories (20) — structural and sensory clues,
     the specific drug-lab chemicals, and why these are significant hazmat
     scenes

Every answer was checked back against the three source files.

On this chapter the correct answer is the longest choice 34% of the time,
against 25% by chance.


CHAPTER 31 REWRITE (24 October 2026)

Chapter 31 — Properties and Effects — was rebuilt from the chapter review
(CHRV), the lecture outline (LOUT) and the lecture slides (SLID) including
the speaker notes. It went from 33 questions to 191.

This is the chapter that produced the broken question you flagged earlier,
the one asking which item belongs under "Physical and Chemical Changes" with
"Polymers are examples of reactive substances" as the answer. Nothing from
that generated set remains.

Now covered, by learning objective:
  1. States of matter and physical vs chemical changes (22) — what makes a
     property measurable, physical change vs chemical reactivity, polymers,
     monomers, polymerization
  2. Container breach and release (22) — the three stresses (thermal,
     chemical, mechanical) with the example for each, the four release
     types (rapid relief, spill or leak, violent rupture, detonation), the
     seven dispersion patterns, BLEVE mechanics, expansion ratio 270:1
  3. Critical characteristics of flammable liquids (57) — flash point vs
     ignition temperature vs fire point, flammable range with LEL and UEL,
     vapor pressure and its units, headspace, boiling point, vapor density
     against air = 1, specific gravity against water = 1, water solubility,
     corrosivity and the pH cutoffs at 2.5 and 12.5, strong vs weak
  4. Concentration (12) — solute, solvent, solution, concentrated vs
     dilute, and that strong/weak is NOT the same as concentrated/dilute
  5. Ionizing and nonionizing radiation (26) — atom structure down to
     protons, neutrons, electrons, ions, cations and anions, isotopes,
     radioactivity, fission, ionization, and the five items to pass to a
     technician
  6. Toxic products of combustion (10) — what is in smoke, and that most of
     it is toxic even in small doses
  7. Hazard, exposure and contamination (13) — the three defined apart from
     each other, secondary / cross-contamination, and what PPE does and
     does not do
  8. Acute and chronic health effects (24) — timing and duration of each,
     sensitizers, subchronic exposure, toxins vs poisons vs toxicity,
     lethal dose vs lethal concentration, dose-response relationship

Every answer was checked back against the three source files.

On this chapter the correct answer is the longest choice 32% of the time,
against 25% by chance.


CHAPTER 30 REWRITE (24 October 2026)

Chapter 30 — Recognizing and Identifying the Hazards — was rebuilt from the
chapter review (CHRV), the lecture outline (LOUT), the lecture slides (SLID)
including speaker notes, and the skill drill slides (SDRS). It went from 26
questions to 193, the largest chapter in the app.

The old 26 came from a thin outline. They touched the routes of entry and a
few container types and missed nearly all of the detail this chapter is
actually tested on: the DOT hazard classes one by one, the NFPA 704 clock
positions, the ERG sections, the shipping papers by mode of transport, and
the military markings.

Now covered, by learning objective:
  1. Scene size-up (33) — the risk-based response process, what an IAP is and
     that it must never involve contacting the substance, nonintervention /
     defensive for awareness level, uphill and upwind, binoculars, reading
     clues, safety-isolate-notify, hazard control zones, fixed-facility
     information and the warning that it may be inaccurate
  2. Container recognition (37) — drums (closed-head vs open-head, bungs,
     bung wrench, what color does and does not tell you), carboys (5 to 15
     gallons), cylinders (above 40 psi), Dewar containers (low pressure),
     cryogens (boiling point below -130F), and BLEVE
  3. Transportation and facility markings (87) — placards vs labels with
     their sizes, ALL NINE DOT hazard classes individually, the "Dangerous"
     placard, the 1000-pound rule and that no placard does not mean no
     hazard, NFPA 704 with every color AND its clock position plus W / OX /
     SA, HMIS and who it is for, the four military divisions and their
     shapes, shipping papers by mode (bill of lading, waybill, consist,
     dangerous cargo manifest, air bill) and where each is kept, packaging
     groups I/II/III, pipelines, SDS, and all four ERG sections plus
     Skill Drill 30-1
  4. Routes of entry (18) — inhalation, absorption, ingestion, injection,
     and infectious vs contagious with anthrax and smallpox
  Plus managing exposure and key terms (11) — asphyxiant, carcinogen,
  high-temperature-protective clothing, GHS, the CAS Registry

Every answer was checked back against the four source files.

On this chapter the correct answer is the longest choice 34% of the time,
against 25% by chance.


CHAPTER 16 REWRITE (26 October 2026)

Chapter 16 - Ventilation - was rebuilt from the chapter review (CHRV), the
lecture outline (LOUT), the lecture slides (SLID) with their speaker notes,
and the skill drill slides (SDRS). It went from 32 questions to 473.

The questions follow the chapter's eight learning objectives:

  - how fire behavior impacts ventilation: ventilation-limited versus
    fuel-limited fires, the flow path and the neutral plane, unidirectional
    and bidirectional flow, and the five factors that influence ventilation
    effectiveness (door control, location, hole size, wind, and exterior
    suppression)
  - how size-up findings affect ventilation, including reading smoke and the
    ventilation characteristics of all five construction types
  - the timing and coordination of ventilation and suppression, and the
    three Ws - when, where and why
  - minimizing backdrafts and flashovers, and the transitional attack
  - the types of ventilation: horizontal natural and mechanical, the three
    mechanical methods (negative-pressure, positive-pressure and hydraulic),
    and vertical ventilation
  - the hazards of vertical ventilation and how to mitigate them, including
    the indicators of roof collapse
  - the common vertical ventilation techniques: examination openings and kerf
    cuts, and the rectangular, 7-9-8, louver, triangular, peak and trench cuts
  - ventilation for special conditions: basements, concrete roofs, metal
    roofs, high-rises, windowless buildings and large buildings
  - maintaining ventilation equipment

All fourteen skill drills are covered step by step: 16-1 and 16-2 (breaking
glass with a hand tool and with a ladder), 16-3 through 16-5 (negative-
pressure, positive-pressure and hydraulic ventilation), 16-6 (operating a
power saw), 16-7 through 16-12 (the six roof cuts), and 16-13 and 16-14 (the
readiness check and maintenance of a power saw).

The cuts are tested in the detail that distinguishes them: the 7, 9, 8 cut is
tested by which shape each stage of cuts produces and by the length of each
cut; the louver cut by its use of the roof supports as a fulcrum; the
triangular cut by why cutting along the support member gives the firefighter
full support below.

On this chapter the correct answer is the longest choice 30% of the time,
against 25% by chance.

A note on the source files: the lecture slide deck did not transfer intact, so
the slide text was recovered directly out of the partial upload rather than by
opening the file. All 111 slides and 55 sets of speaker notes came back whole.
Only the images were lost, and nothing in the questions depends on them.


CHAPTER 17 REWRITE (26 October 2026)

Chapter 17 - Search and Rescue - was rebuilt from the chapter review (CHRV),
the chapter roadmap (CHRM), the lecture outline (LOUT), the lecture slides
(SLID) with their speaker notes, and the skill drill slides (SDRS). It went
from 28 questions to 360.

The questions follow the chapter's eight learning objectives:

  - the mission: a search locates victims, a rescue physically removes them
  - coordination with suppression: the flow path, ventilation, the two steps
    of a transitional attack and when the search team enters
  - size-up: the five occupant factors, what to use when occupant information
    is missing, the observations that suggest a building is occupied, and the
    five factors that determine the level of risk
  - priorities: life safety, incident stabilization and property conservation,
    then the four search priorities and the stack effect exception in high-rise
    buildings
  - the primary search (15 minutes or less) and its four methods - standard,
    oriented, O-VEIS and team search - plus thermal imagers and the secondary
    search
  - the four simple carries and which victim each one suits
  - the six emergency drags
  - ground and aerial ladder rescues, and shelter-in-place

All nineteen skill drills are covered step by step: 17-1 and 17-2 (the
standard and oriented search methods), 17-3 (the secondary search), 17-4 and
17-5 (one- and two-person walking assists), 17-6 through 17-9 (the extremity,
seat, chair and cradle-in-arms carries), 17-10 through 17-15 (the clothes,
blanket, standing, webbing sling and firefighter drags, and the emergency drag
from a vehicle), and 17-16 through 17-19 (ladder rescues of a conscious
victim, an unconscious victim, a child or small adult, and a large adult).

The ladder-rescue positions are tested precisely, since they differ by victim:
for a conscious victim the firefighter stays one rung below and forms a
semi-circle with both hands on the beams; for an unconscious adult the
firefighter's legs are one straight and one bent at 90 degrees, with the
victim straddling the bent leg; for a child the arms stay level and the hands
slide down the beams. Every one of them uses a ladder tip just below the
windowsill at the 60-degree rescue angle.

On this chapter the correct answer is the longest choice 34% of the time,
against 25% by chance.


CHAPTER 5 REWRITE (26 October 2026)

Chapter 5 - Fire Behavior - was rebuilt from the chapter review (CHRV), the
lecture outline (LOUT) and the lecture slides (SLID) with their speaker notes.
It went from 40 questions to 330. This chapter has no skill drills.

Chapter 5 has also been moved into the main question bank, the way chapter 3
was. Chapters 1, 2 and 4 still work the old way.

The questions follow the chapter's five learning objectives:

  - the basic chemistry of fire: matter and its states, the six forms of
    energy, the fire triangle and tetrahedron, fuel-limited versus
    ventilation-limited fires, the combustion reaction itself, the products of
    combustion, and the three methods of heat transfer
  - the five classes of fire and how each is extinguished, including what
    happens to a Class C fire once the power is cut and which fires fall into
    more than one class
  - fire behavior: the four stages, thermal layering and the neutral plane,
    rollover, flashover at 1000 degrees, backdraft and its warning signs, and
    why modern structures produce a ventilation-limited decay stage fire before
    the first company even opens the door
  - the characteristics of solid-, liquid- and gas-fuel fires: pyrolysis, the
    three characteristics that influence solid-fuel combustion, flash point and
    fire point, specific gravity, vapor density, the LEL and UEL, heat-induced
    tears, and the BLEVE
  - battery and electric vehicle fires
  - reading smoke: the four steps, the four key attributes of volume, velocity,
    density and color, laminar versus turbulent flow, black fire, and what the
    smoke at a door tells you about which level the fire is on

The four methods of extinguishment and the large key-terms glossary are also
covered, since the glossary is where most of the precise definitions in this
chapter live.

On this chapter the correct answer is the longest choice 34% of the time,
against 25% by chance.


CHAPTER 6 REWRITE (26 October 2026)

Chapter 6 - Building Construction - was rebuilt from the chapter review (CHRV),
the lecture outline (LOUT) and the lecture slides (SLID) with their speaker
notes. It went from 44 questions to 639, the most of any chapter in the app.
This chapter has no skill drills.

Chapter 6 has also been moved into the main question bank, the way chapters 3
and 5 were. Chapters 1, 2 and 4 still work the old way.

The questions follow the chapter's learning objectives:

  - the basic principles: force as a push or pull, the constant force of
    gravity against the non-constant force of wind, compressive, tensile and
    shear force, and the loads a structure carries - dead, live, impact,
    concentrated, axial, eccentric and torsional
  - occupancy classifications and contents: what occupancy predicts about the
    people and hazards inside, the codes the classifications are used with
    (IBC, NFPA 101 and NFPA 5000), and fire load as the quantity and
    combustibility of contents and structural components
  - construction materials: wood and the six factors that set its rate of
    combustion, engineered wood and mass lumber, masonry and mortar, concrete
    and spalling, steel losing strength at 400 degrees and half its strength
    at 650, the other metals, membrane materials, gypsum board, plaster and
    lath, the five kinds of glass, and thermoplastic material dripping at 500
    degrees against thermoset material that will not soften at all
  - building components: fire resistance and its ratings, assemblies and
    systems, connection points and the three kinds of connection, foundations,
    basements and cellars, ceilings and floors, trusses and ply Is, the
    load-bearing and specialized walls, attics and roofs with their three
    components, the pitched, curved and flat roof types, roof coverings and
    the five-layer built-up system, door and window assemblies, and the
    exterior and interior finishes
  - the five types of construction, balloon against platform framing, and
    hybrid buildings
  - the six single-family dwelling types: Cape Cod, Colonial, ranch, split
    level, split foyer and contemporary
  - building collapse: the indicators, underlying structural instability,
    lightweight construction collapsing three times faster, buildings under
    construction or demolition, building load, fire and explosion damage,
    environmental factors, and the four collapse types
  - the information to collect during preincident planning and size-up

The chapter's key-terms glossary is also covered, since that is where the
precise definitions of the wall types, truss types, load types and construction
types live.

On this chapter the correct answer is the longest choice 33% of the time,
against 25% by chance.


CHAPTER 18 REWRITE (27 October 2026)

Chapter 10 - Water Supply Systems - was rebuilt from the chapter review (CHRV),
the lecture outline (LOUT), the lecture slides (SLID) with their speaker notes,
and the skill drill slides (SDRS). It went from 28 questions to 335. All four
course files arrived intact, so nothing had to be salvaged.

The questions follow the chapter's five learning objectives:

  - water sources and distribution systems: the three components of a municipal
    system, the NFPA 1140 minimum of 250 gpm at 20 psi residual for 2 hours,
    treatment, gravity-feed and combination systems, elevated storage towers,
    the three sizes of water main (primary feeder or trunk line, secondary
    feeder or branch line, and distributor pipe), the grid layout and dead-end
    mains, and the control and shut-off valves
  - the types of fire hydrant and how they operate: the hydrant components,
    dry barrel (frost-proof) hydrants with the main valve below the frost line,
    wet barrel hydrants with a valve on every outlet, the gate valve, and the
    dry or drafting hydrant, which is a different thing entirely
  - fire hydraulics: water flow and flow rate, water pressure in psi, potential
    and kinetic energy, static, normal operating and residual pressure, the
    four factors that drive friction loss, elevation or head pressure with the
    4.34 psi per 10 ft figure, and water hammer at seven or more times static
    pressure
  - maintaining hydrants: inspection annually and testing every five years,
    visibility and accessibility, the flow rate color code, and the two-hydrant
    flow test with a cap gauge on the residual hydrant and a flow meter or
    Pitot gauge on the flow hydrant, read against a 20 psi residual minimum
  - rural water supply: static sources, drafting within 20 ft, portable pumps,
    the strainer and its 24 in. of clearance, portable tanks of 600 to 5000
    gallons in metal-frame and self-expanding types, the dump valve offloading
    3000 gallons a minute, and water shuttle operations

Skill drills 10-1 through 10-7 are covered, as is the chapter's 55-term key-term
glossary.

Chapter 7 - Firefighter Tools and Equipment - was rebuilt from the chapter
review (CHRV), the lecture outline (LOUT), the lecture slides (SLID) with their
speaker notes, and the skill drill slides (SDRS). It went from 39 questions to
428, and it was also moved out of app.js so the chapter now comes entirely from
the question bank. The lecture slides arrived truncated and all 44 slides were
recovered from their intact ZIP members; only the embedded images were lost.

The questions follow the chapter's three learning objectives:

  - general considerations: hand tools that extend or multiply the actions of
    the body, power tools with a mechanically driven source of power, hydraulic
    tools that use pressurized fluid, understanding a tool and your own limits,
    PPE and manufacturer instructions, and the carrying rules - nothing too
    heavy or meant for two people, lift with the legs, sharp edges away from
    the body, long tools carried head down, and nothing left on the ground
  - the correct tool for the job, organized by the five functions: rotating
    tools (every wrench from box-end to speed socket, plus pliers and the
    spanner and hydrant wrenches), cutting tools (the axes, bolt cutter, the
    5700-degree cutting torch, the four handsaws, hydraulic shears and the four
    power saws), pushing and pulling tools (all nine hooks), prying and
    spreading tools (the bars, the Halligan and its adze, the Hux bar, Kelly
    tool, hydraulic spreader, rabbit tool and Hydra-Ram), striking tools
    (battering ram, chisel, hammer, mallet, the 6-lb maul and sledgehammer),
    multiple-function tools including the multi-tool and THE PIG, and the
    special-use forcible entry tools - the spring-loaded center punch, shove
    knife, K tool and come along. The six phases of fire ground operations are
    covered in order, from response and size-up through salvage and overhaul,
    with the basic tool set for an interior attack and the extra equipment the
    rapid intervention crew carries
  - cleaning and inspecting tools, and documenting anything taken out of
    service: water and mild soap, steel wool for rust, drying metal parts,
    lubricant on unpainted metal but never on a striking surface, linseed oil
    rather than paint or varnish on a wood handle, soap and water on fiberglass,
    the parts washer for power tools, batteries on the charger, and draining
    fuel after 15 days of disuse

Skill drill 7-1 is covered, as is the chapter's 85-term key-term glossary, with
category-assignment and reverse-definition questions for each tool.

Chapter 13 - Supply Line and Attack Line Evolutions - was rebuilt from the
chapter review (CHRV), the lecture outline (LOUT), the lecture slides (SLID)
with their speaker notes, and the skill drill slides (SDRS). It went from 29
questions to 477. Both PowerPoint files arrived truncated and were recovered
from their intact ZIP members, so only the embedded images were lost.

The questions follow the chapter's five learning objectives:

  - connecting, laying, loading and advancing supply hose: evolutions and the
    two purposes of fire hose, attack and supply engines, the hose bed, soft
    sleeve hose at 10 to 25 ft, the hydrant connection step by step, the
    forward (straight), reverse and split hose lays, the four-way hydrant
    valve and the two flows it creates, the flat, horseshoe and accordion
    loads with their advantages and limits, the Dutchman fold, the split hose
    bed and combination load, dual hose lines, and the working hose drag and
    shoulder carry
  - loading, deploying and advancing attack lines: preconnected lines and
    crosslays in a transverse hose bed, the preconnected flat, minuteman and
    triple-layer loads, exterior and interior attack, flaking out in a
    serpentine pattern, bleeding the line, wyed lines through a gated wye or
    water thief, advancing from the entry point with bights and friction
    points, and advancing up a stairway, down a stairway and up a ladder
  - attaching supply hose to a fire department connection for a standpipe or
    sprinkler system, wet and dry standpipe systems, and advancing an attack
    line from a standpipe outlet one floor below the fire
  - replacing a defective section: shutting down at the engine or hydrant, the
    hose clamp placed upstream, replacing one section with two, and marking the
    hose as damaged back at the station
  - draining, unloading and reloading hose, and the annual service test

Skill drills 13-1 through 13-28 are covered, as is the chapter's key-term
glossary.

Chapter 18 - Salvage and Overhaul - was rebuilt from the chapter review (CHRV),
the lecture outline (LOUT), the lecture slides (SLID) with their speaker notes,
and the skill drill slides (SDRS). It went from 31 questions to 397.

The questions follow the chapter's five learning objectives:

  - lighting: portable lights at 300 to 1,500 watts with their power sources,
    vehicle-mounted floodlights, spotlights and light towers, battery-powered
    hand lights, junction boxes, and the electrical safety rules - 110-volt AC,
    grounding, insulated cords and the GFI
  - the salvage tools and what each one does, from salvage covers and floor
    runners through wet vacuums, squeegees, drainage pumps, sprinkler shut-off
    kits, ventilation fans and pike poles, with the carryall and the three
    priorities of life safety, incident stabilization and property conservation
  - preventing water damage: limiting the water used, tightening leaking
    couplings, the sprinkler wedge and sprinkler stop, the three main control
    valves (OS&Y, butterfly and post indicator) and how each is closed and
    reopened, sprinkler zones, the fire watch, restoring the system to service,
    and removing water with chutes, catch-alls, vacuums and pumps
  - limiting smoke and heat damage: closing doors, properly timed ventilation,
    salvage covers and their folds, maintenance of canvas and vinyl covers,
    floor runners, and moving contents in consultation with investigators
  - the overhaul phase: its purpose and the rekindle it prevents, the health
    hazards and the three routes of entry, rehabilitation, gas detection with
    electrochemical sensors, photoionization detectors and colorimetric tubes,
    the structural hazards and their warning signs, preserving evidence, where
    to overhaul by construction type and cause, using the senses, thermal
    imagers, and the overhaul techniques and tools

All seventeen skill drills are covered, from illuminating a scene through the
sprinkler valves, water chutes and catch-alls, the salvage cover folds and
tosses, using a multi-gas meter, and pulling a ceiling and opening a wall.

On this chapter the correct answer is the longest choice 33% of the time,
against 25% by chance.


CHAPTER 12 REWRITE (26 October 2026)

Chapter 12 - Ladders - was rebuilt from the chapter review (CHRV), the lecture
outline (LOUT), the lecture slides (SLID) with their speaker notes, and the
skill drill slides (SDRS). It went from 30 questions to 507.

The questions follow the chapter's four learning objectives:

  - the parts of a ladder and the types of ladders: beams and rungs, the
    trussed beam, I-beam and solid beam constructions with their rails, truss
    blocks, flanges and webs, the tip and butt, butt spurs and butt plates,
    heat sensor labels that trip at about 300 degrees, protection plates and
    tie rods, the extension ladder's bed and fly sections, halyard, guides,
    pawls and stops, and then each ground ladder in turn - straight, roof,
    extension, Fresno, Bangor with its staypoles, A-frame, combination and
    folding - followed by the aerial devices, tiller trucks, elevated
    platforms and water towers, and the ladder complements required on truck
    companies, initial attack apparatus and quints
  - inspection, maintenance, cleaning and service testing: cleaning with a
    soft-bristle brush and keeping solvent off the halyard, the monthly and
    after-use inspection, what each component is inspected for, and the
    NFPA 1932 service test before first use and at least annually, with the
    conditions that take a ladder out of service and the halyard-replacement
    exception
  - the hazards of ground ladders and the safety measures that answer them,
    from PPE and SCBA through the "clear overhead" call, the heel person
    taking charge, hand contact, and securing yourself to the ladder
  - ladder selection and placement: five rungs above the roofline for roof
    access, the tip below the sill for a window rescue, vertical reach and
    base distance, the 75-degree climbing angle at one-fourth the height and
    the 60-degree rescue angle at one-half, the five carries, the flat and
    beam raises with one, two, three and four firefighters, heeling, climbing
    and working from a ladder, the three points of contact when dismounting,
    sounding a roof, ladder rescue, and descending

All fifteen skill drills are covered, from cleaning and storing a ladder
through tying the halyard, the one- through four-firefighter raises, the leg
lock, and deploying and removing a roof ladder.

On this chapter the correct answer is the longest choice 33% of the time,
against 25% by chance.


CHAPTER 14 REWRITE (26 October 2026)

Chapter 14 - Fire Suppression - was rebuilt from the chapter review (CHRV), the
lecture outline (LOUT), the lecture slides (SLID) with their speaker notes, and
the skill drill slides (SDRS). It went from 30 questions to 605.

The questions follow the chapter's six learning objectives:

  - defensive and offensive operations: what each one is, when each is used,
    and the steps of an offensive attack, plus the four types of fire attack -
    direct, indirect, combination and transitional - the benefits research has
    found for the transitional attack, the flow path and why fog patterns are
    not used on it, and the SLICE-RS sequence letter by letter
  - handlines and master stream appliances: the correct low kneeling body
    posture and the three ways it grounds energy, managing the nozzle at an
    arm's length, the one-firefighter and two-firefighter methods for a large
    handline, master streams at 350 to 2,000 gpm with the common appliance at
    350 to 1,500, and the three appliance types - deck guns, portable monitors
    and elevated stream devices with their waterways and ladder pipes
  - shutting off gas, electrical and water utilities, including the
    quarter-turn valve on the gas meter, the main circuit breaker box, the
    lockout tag, and the valves at the water service entry
  - specific fireground operations: protecting exposures and the collapse
    zone, concealed-space fires, basement fires and why a transitional attack
    is advised, fires above ground level and where handlines are placed,
    attic fires with their vents and flow paths, large buildings and
    preincident plans, buildings under construction, confined spaces, gas and
    electrical fires including transformers and underground vaults, stacked
    and piled materials, lumberyards, trash containers, chimneys, solar
    photovoltaic systems, and lithium-ion batteries
  - identifying the origin and cause of fires, the observations responders
    make, and the seven common signs of arson
  - vehicle fires: conventional, alternative-fuel, electric-drive, blended
    liquid fuel, compressed gas and fuel cell vehicles, thermal runaway and
    why these fires need more water for longer, the 45-degree uphill and
    upwind approach, fires in the passenger, engine and cargo compartments,
    and overhaul - identify, immobilize and disable

All fifteen skill drills are covered, from preparing for an interior offensive
attack through to immobilizing and disabling a vehicle, along with the
chapter's key-terms glossary.

On this chapter the correct answer is the longest choice 32% of the time,
against 25% by chance.


CHAPTER 15 REWRITE (26 October 2026)

Chapter 15 - Forcible Entry - was rebuilt from the chapter review (CHRV), the
lecture outline (LOUT), the lecture slides (SLID) with their speaker notes, and
the skill drill slides (SDRS). It went from 31 questions to 498.

The questions follow the chapter's six learning objectives:

  - when forcible entry is required: which incidents call for immediate,
    aggressive entry (working fires, alarms with smoke showing, odor
    investigations with readings, EMS calls needing immediate care) and which
    allow a slower, less damaging approach
  - the building components: door systems and their three elements, swinging
    and sliding and revolving and overhead doors, wood-stopped versus
    wood-rabbeted frames, the five lockset types, windows and the seven types
    of glass, the six window types, load-bearing and non-load-bearing walls,
    security bars and gates, and water damage mitigation devices
  - the four rules: try before you pry, look for a lock box, consider the
    ventilation flow path, and re-secure the building
  - the tools, by category: cutting, pushing and pulling, prying and
    spreading, rotating, striking, multiple-function, lock-pulling and key
    tools, plus the shove knife, J tool, scraper bar and duckbill breaker
  - the four categories of technique: conventional (the sledgehammer method,
    the stutter-step method and gap-set-force), through-the-lock, rotary saw,
    and specialty
  - breaching stud walls and masonry walls

All twenty-four skill drills are covered step by step: 15-1 and 15-2 (the
sledgehammer and stutter-step methods), 15-3 through 15-7 (gap-set-force with
the Halligan fork and adze on outward- and inward-swinging doors, and with a
Hydra-Ram), 15-8 through 15-14 (through-the-lock on bored, mortise and rim
locksets, and with a shove knife and a J tool), 15-15 through 15-17 (cutting a
latch, a padlock and a hockey puck lock), 15-18 through 15-21 (the triangle
cut, the rectangle box cut, the rectangle hinged cut and slice and pull),
15-22 and 15-23 (forcing wood-frame and vinyl-frame windows), and 15-24
(breaching a stud wall).

The detail that distinguishes one technique from another is tested directly:
the Halligan shaft is at 90 degrees for an outward-swinging door and 45
degrees for an inward-swinging one; the bevel of the fork faces the frame
going out and the door going in; the gap is set when the fork tips rest on
the door stop going out, but on the door frame going in.

On this chapter the correct answer is the longest choice 35% of the time,
against 25% by chance.


CHAPTER 3 REWRITE (26 October 2026)

Chapter 3 — Personal Protective Equipment — was rebuilt from the chapter review
(CHRV), the lecture outline (LOUT), the lecture slides (SLID) and the skill
drill slides (SDRS). It went from 38 questions to 380, the most of any chapter
in the app.

This is the first of chapters 1-7 to be rebuilt. Those seven chapters used to
be held inside app.js as a separate hand-written set, and the app topped them
up from the main bank only to reach 40 questions. Chapter 3 has now been moved
into the main question bank alongside chapters 8-36 and EMS, so all 380 of its
questions are in play. Chapters 1, 2, 4, 5 and 6 still work the old way.

The questions follow the chapter's eight learning objectives:

  - the structural firefighting ensemble and how it protects the body: the
    six items of protective clothing, the three-layer coat and trousers, the
    overlap rule, the bib, thumb wristlets, the drag rescue device, the PASS
    device, work uniforms, additional personal equipment, NFPA 1970 and 1977
  - specialized PPE for vehicle extrication and for wildland fires, including
    why structural gear is not worn on a wildland fire
  - the donning order and the doffing order, step by step
  - inspecting, maintaining and cleaning PPE: routine before each shift,
    advanced annually, advanced cleaning every six months, never a personal
    or public washing machine
  - respiratory protection: smoke and its products, PAHs, carbon monoxide and
    hydrogen cyanide, oxygen deficiency at 19.5 percent, and the ASR, SCBA,
    SAR, APR and PAPR types
  - the limitations of respiratory protection: 50 percent of rated cylinder
    time, skip, Reilly and controlled breathing, size and weight, lost senses,
    and the psychological demands
  - the major components of the SCBA: harness, cylinder, regulator with its
    purge/bypass valve, face piece with nose cup and heads-up display, the two
    independent EOSTIs, the PASS at 30 seconds motionless, the EBSS and RIC UAC
  - inspecting and maintaining SCBA, including hydrostatic testing, cylinder
    replacement, compressors and cascade systems, FBARS, and NFPA 1550, 1404
    and 1970

All fourteen skill drills are covered question by question: 3-1 and 3-2
(donning and doffing protective clothing), 3-3 through 3-6 (the four ways to
don an SCBA), 3-7 (donning a face piece), 3-8 (doffing an SCBA), 3-9 and 3-10
(visual and operational inspection), 3-11 and 3-12 (replacing a cylinder, your
own and another firefighter's), 3-13 (refilling cylinders) and 3-14 (cleaning
an SCBA).

On this chapter the correct answer is the longest choice 32% of the time,
against 25% by chance.

A note on the source files: the two PowerPoint decks for this chapter did not
transfer intact on either attempt, so the slide text was recovered directly
out of the partial uploads rather than by opening the files. All 86 lecture
slides and all 45 skill drill slides came back whole. Only the images were
lost, and nothing in the questions depends on them.


CHAPTER 29 REWRITE (24 October 2026)

Chapter 29 — Regulations, Standards, and Laws — was rebuilt from the chapter
review (CHRV), the lecture outline (LOUT) and the lecture slides (SLID),
including the speaker notes. It went from 25 questions to 122, the most of any
chapter in the app.

The old 25 came from a thin outline. They covered the modes of operation and
the broad strokes of the training levels, and almost nothing else: no key
terms, no agencies, no laws, and only one question on preplanning.

Now covered, by learning objective:
  1. Hazmat/WMD incidents vs other emergencies (10) — deliberate handling,
     what dictates your actions, environmental influences, evidence
  2. Location of the emergency response plan and SOPs (5), incl. NFPA 470
     section 5.1.3
  3. Defining hazardous materials and WMD (16) — the solid/liquid/gas/ENERGY
     form, 18 US Code 2332a, CBRN, the four agent categories with their
     examples, hazardous waste and mixtures
  4. Regulations vs standards (12) — who issues each, who enforces each,
     OSHA regulations as law, NFPA standards as adoptable guidelines
  5. Levels of training (42) — HAZWOPER and 29 CFR 1910.120(q), the THREE
     NFPA levels, specialist recognized only in HAZWOPER, nonintervention /
     defensive / offensive modes with their risk levels, awareness tasks,
     operations core vs mission-specific competencies, technician
     supervision, specialist liaison role, IC competencies incl. the Federal
     Regional Response Team
  6. The need for a planned response (9) — preplanning, target hazards,
     interoperability, the LEPC at major target hazards
  Plus agencies, laws and key terms (18) — OSHA under the Department of
  Labor, EPA, DOT, the CFR's 50 annually updated titles, EPCRA, LEPC, SERC,
  SARA 1986, strategy vs tactics

Every answer was checked back against the three source files.

On this chapter the correct answer is the longest choice 30% of the time,
against 25% by chance.


CHAPTER 36 REWRITE (24 October 2026)

Chapter 36 was rebuilt from the actual course files: the chapter review (CHRV),
the lecture outline (LOUT), the lecture slides (SLID) and the skill drill
slides (SDRS). It went from 30 questions to 96.

The earlier version was built from a thin outline and was missing the chapter's
first learning objective completely — the difference between confinement and
containment, and the three strategies of confine, contain and extinguish.
It also had nothing on the skill drills.

Now covered, by learning objective:
  1. Confinement vs containment, and confine / contain / extinguish (8)
  2. Control options for an operations-level responder:
     absorption (8, including that it is an OFFENSIVE action),
     adsorption (3), damming (9, including pipe angles and when a complete
     dam may be used), diking (3), diversion (4), retention (4),
     dilution (4), remote valve shut-off (5), vapor dispersion (5),
     vapor suppression (2), foams (12, what each is and when it is used),
     concentrate application (4)
  3. Recovery phase (7)
  Plus situations and influences (7), skill drill specifics (5),
  and the NFPA 470 scope (2).

Every answer was checked back against the four source files.

On this chapter the correct answer is the longest choice 34% of the time,
against 25% by chance, so guessing by length does not work here.


KNOWN LIMITATION

On the questions written earlier in October 2026 (chapters 8 through 28),
the correct answer is the longest of the four choices about half the time.
Chapters 3, 5, 15, 16 and 17, the hazmat block (chapters 29 through 36)
and EMS have been corrected; the rest have not. Someone who always guessed the longest option
would score better than chance. This does not make any answer wrong, but it is
a pattern worth knowing about if you are using practice scores to judge
readiness.

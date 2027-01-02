/* Run from repository root: checks every active chapter and both exam pools
   through the same rendering and choice-building functions the app uses.
   This checks structural consistency and regressions, not factual certification. */
const fs = require("fs"), vm = require("vm"), assert = require("assert/strict");
const src = fs.readFileSync("app.js","utf8").replace(/\/\/ Load the independent copy before any render can save a default state\.[\s\S]*$/, "");
const ctx={window:{},document:{querySelector:()=>({}),querySelectorAll:()=>[]},localStorage:{getItem:()=>null,setItem:()=>{}},console};
vm.createContext(ctx); vm.runInContext(src,ctx);
const files=fs.readdirSync(".").filter(p=>/^data-(ch\d+|ems|exam[12])\.json$/.test(p));
assert.equal(files.length,39,"All 36 chapters, EMS, and both exam pools are required");
for(const path of files){ctx.payload=JSON.parse(fs.readFileSync(path,"utf8"));ctx.chapter=path.slice(5,-5);vm.runInContext("absorbChapter(chapter,payload)",ctx);}
const result=vm.runInContext(`quizQuestions.map(q=>({
  chapter:q.chapter,context:q.context,stem:q.q,prompt:questionPrompt(q),
  rawCorrect:questionOriginalAnswer(q),correct:questionDisplayChoice(q,questionOriginalAnswer(q)),
  explanation:questionDisplayExplanation(q),
  choices:buildExamChoices(q).map(c=>({text:questionDisplayChoice(q,c.choice),isCorrect:c.isCorrect}))
}))`,ctx);
assert(result.length>=17954);
for(const x of result){
  assert(x.prompt && x.explanation,JSON.stringify(x));
  assert(!/^For (?:other metals|special conditions|identify, immobilize, disable|gaining access, plan A|disentangling, plan B),/i.test(x.prompt),x.prompt);
  const normalize=s=>s.trim().toLowerCase().replace(/\s+/g," ");
  assert.equal(x.choices.length,4,x.prompt);
  assert(x.choices.every(c=>typeof c.text==="string"&&c.text.trim()),x.prompt);
  assert.equal(new Set(x.choices.map(c=>normalize(c.text))).size,4,x.prompt);
  assert.equal(x.choices.filter(c=>c.isCorrect).length,1,x.prompt);
  assert.equal(x.choices.find(c=>c.isCorrect).text,x.correct,x.prompt);
}
const cast=result.filter(x=>x.stem==="What is cast iron used for?"&&x.context==="Other metals");
assert.deepEqual([...new Set(cast.map(x=>x.chapter))].sort(),["ch6","exam1"]);
for(const x of cast){
  assert(/load-bearing cast-iron components.*older buildings/i.test(x.prompt),x.prompt);
  assert.equal(x.correct,"Structural columns and beams");
  assert(x.choices.some(c=>!c.isCorrect&&/Non-load-bearing.*water pipes/.test(c.text)));
  assert(/also used for pipes and ornaments/i.test(x.explanation));
}
// Source-specific regressions: corrections must reach both chapter and exam copies.
const expectedSourceCorrections = [
  ["In what size of structure is mass lumber designed to replace concrete and steel?", /Large engineered wood members can support multistory/, /Chapter 6/],
  ["What is the agent in an ordinary dry-chemical extinguisher called?", /^Sodium bicarbonate$/, /Purple K is primarily potassium bicarbonate/],
  ["By how much does water expand when converted to steam?", /^About 1,600 times$/, /At atmospheric pressure the approximate water\-to\-steam expansion is about 1,600–1,700 times; temperature and pressure affect the ratio\. Vaporization absorbs heat\./],
  ["At what temperature does steel lose half of its strength?", /^Steel properties, load, heating and fire protection affect performance$/, /Structural capacity depends on multiple factors, including steel grade, loading, temperature history and protection\. A single temperature is not a universal collapse threshold\./],
  ["What is the realistic life of an air cylinder?", /^Air consumption increases with exertion, stress and individual breathing rate$/, /USFA notes that cylinder ratings use a specified test breathing rate; actual consumption depends on workload, stress and other factors\. Monitor air and follow department air\-management procedures\./],
  ["To how many stories is Type II construction limited?", /Applicable building code/, /Table 504.4/],
];
for(const [stem,answer,why] of expectedSourceCorrections){
  const copies=result.filter(x=>x.stem===stem);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>/^ch/.test(x.chapter)),stem);
  for(const x of copies){
    assert.match(x.correct,answer,stem);
    assert.match(x.explanation,why,stem);
  }
}
const v108Corrections = [
  ["How is water pressure defined in the key terms?", /Force exerted per unit area/, /NIST/],
  ["What is a ground fault interrupter?", /imbalance between outgoing and returning current/, /OSHA/],
  ["What is another name for an OS&Y valve?", /Outside screw and yoke/, /NFPA/],
  ["In what is the fire load measured in the chapter summary?", /Potential heat energy.*per unit floor area/, /NIST/],
  ["Can a PV system be turned off with a single switch?", /PV modules can continue producing electricity/, /DOE/],
  ["After how many minutes of intense work is self-rehabilitation called for?", /20 minutes/, /USFA/]
];
for (const [stem,answer,why] of v108Corrections){
  const copies=result.filter(x=>x.stem===stem);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>/^ch/.test(x.chapter)),stem);
  for (const x of copies){ assert.match(x.correct,answer,stem); assert.match(x.explanation,why,stem); }
}
const v109Corrections = [
  [
    "When can one firefighter operate a large handline?",
    "properly anchored or secured",
    "stationary exterior"
  ],
  [
    "What must never be applied directly to composite cylinders?",
    "thermally activated pressure relief",
    "DOE cautions"
  ],
  [
    "How is a section of battery cable removed?",
    "High-voltage and low-voltage",
    "vehicle-specific emergency response guide"
  ],
  [
    "Which agents limit damage to delicate electronic equipment?",
    "Class C-rated carbon dioxide",
    "Class C water-mist"
  ],
  [
    "What does an indirect attack do without generating significant amounts of steam?",
    "Absorbing heat",
    "can vaporize"
  ],
  [
    "What do many electrical transformers contain?",
    "Polychlorinated biphenyls",
    "1979"
  ],
  [
    "What is used on a ground-mounted transformer after the power is disconnected?",
    "actual burning materials",
    "single agent"
  ],
  [
    "What should never be applied to a burning transformer?",
    "Maintain safe separation",
    "not make utility equipment safe"
  ],
  [
    "What are newer chimneys usually made from?",
    "double-wall metal",
    "factory-built chimney"
  ],
  [
    "To what should an adjustable nozzle be set before entry?",
    "ready to deliver",
    "water supply"
  ],
  [
    "How should a tire be chocked?",
    "unintended rolling",
    "approved vehicle response"
  ],
  [
    "Where are the hose lines looped when setting up a portable monitor?",
    "monitor to move",
    "manufacturer"
  ]
];
for (const [stem, answerFragment, rationaleFragment] of v109Corrections) {
  const copies=result.filter(x=>x.stem===stem);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>/^ch/.test(x.chapter)),stem);
  for (const x of copies) {
    assert(x.correct.toLowerCase().includes(answerFragment.toLowerCase()),stem+" answer: "+x.correct);
    assert(x.explanation.toLowerCase().includes(rationaleFragment.toLowerCase()),stem+" explanation: "+x.explanation);
  }
}
// Version 110: all corrections must reach both the chapter and exam copies.
const v110Corrections=[
  ["In Skill Drill 15-10, what manipulates the latch?", /A key tool/, /specific lock design/],
  ["In Skill Drill 15-1, what is done if the structure is on fire once the door is forced?", /flow path/, /ventilation action/],
  ["What is a non-load-bearing brick wall?", /separate structural wall/, /Visual appearance alone/],
  ["What is distinctive about the Securitech Trident lockset?", /Multiple locking points/, /vary by model/],
  ["How far can a Hydra-Ram spread?", /^4 inches$/, /Hydra-Ram II has a different rating/],
  ["When is a hollow metal door frame filled with concrete?", /construction and anchors/, /not universally required/],
  ["Which odor investigation calls for aggressive forcible entry?", /incident command/, /ignition hazards/],
  ["What is a padlock?", /^A padlock$/, /stand-alone/],
  ["What are the advantages of the rectangle box cut?", /large opening, but more cutting time/, /additional cutting/]
];
for(const [stem,answer,why] of v110Corrections){
  const copies=result.filter(x=>x.stem===stem);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch15"),stem);
  for(const x of copies){
    assert.match(x.correct,answer,stem);
    assert.match(x.explanation,why,stem);
  }
}
// Private review ledger is intentionally not shipped in the public repository.
if(fs.existsSync("FF1-FACT-CHECK.json")){
  const audit=JSON.parse(fs.readFileSync("FF1-FACT-CHECK.json","utf8"));
  assert.equal(audit.questions.length,2904);
  assert(audit.questions.every((x,i)=>x.index===i && (x.status==="pending" || !!x.source)));
  assert.equal(audit.questions.filter(x=>x.status==="pending").length,audit.completed_counts.pending);
  // The public repository retains the historical v107 snapshot. Only a later
  // review ledger is expected to contain the completed PPE/SCBA batch.
  if (audit.release === "107.0") {
    assert.equal(audit.completed_counts.pending,2864);
    assert.equal(audit.completed_counts.corrected,18);
    assert.equal(audit.completed_counts.checked,22);
    console.log("PASS: archived v107 public audit snapshot (not the current private review ledger).");
  } else {
    assert.equal(audit.questions.slice(540,760).filter(x=>x.status==="pending").length,0);
  }
}
for(const x of result.filter(x=>x.context==="Other metals")) assert(!/^For other metals/i.test(x.prompt),x.prompt);
for(const chapter of ["exam1","exam2"]){
  ctx.target=chapter;
  assert(vm.runInContext(`appState.chapter=target; Array.from({length:100},()=>{const round=buildExamRound();return round.length===100&&!!verifiedExamCounts(round)}).every(Boolean)`,ctx),chapter);
}
console.log(`PASS: ${result.length} entries across ${files.length} banks; unique nonempty choices, exactly one correct per question, explanation present, both cast-iron copies, heading regressions, and 100 exact draws per exam.`);

// v113: all targeted corrected search/rescue questions must remain in both pools.
const correctedSearchRescueV113 = [
  {
    "stem": "How many types of emergency drag are there?",
    "context": "Emergency drags",
    "prompt": "When might an emergency drag be appropriate instead of a carry?",
    "correct": "When immediate removal is necessary and lifting is impractical",
    "why": "Emergency movement depends on the immediate danger, victim condition and trained rescuer capability."
  },
  {
    "stem": "For whom is the cradle-in-arms carry used?",
    "context": "Simple victim carries",
    "prompt": "Which conscious victim who cannot walk may be suitable for a one-firefighter cradle-in-arms carry?",
    "correct": "A child or a small adult who can be safely supported by one firefighter",
    "why": "A single rescuer may cradle a child or small adult if the rescuer can safely support the victim. Choose assistance based on the person’s condition, size, hazards and approved procedures."
  },
  {
    "stem": "In what visibility do search teams work?",
    "context": "Primary search",
    "prompt": "During a primary search in heavy smoke, what visibility may firefighters need to work in?",
    "correct": "Zero visibility",
    "why": "Smoke can reduce visibility to zero. A primary search may take place in a range of visibility conditions, so maintain orientation, crew contact and awareness of hazards."
  },
  {
    "stem": "When does the search and rescue team enter during a transitional attack?",
    "context": "Coordination with fire suppression",
    "prompt": "During a transitional attack, when may an assigned search team enter following exterior cooling if incident command determines conditions are suitable?",
    "correct": "During the transition to interior operations",
    "why": "The example transitions from exterior cooling to interior operations. Search entry is coordinated by incident command with suppression, ventilation, available resources and tenability; there is no automatic entry rule."
  },
  {
    "stem": "What does any change in ventilation or flow path do?",
    "context": "Coordination with fire suppression",
    "prompt": "Why must search teams coordinate changes to ventilation or a fire’s flow path with incident command?",
    "correct": "Changing airflow can alter fire growth, heat and smoke movement, and crew or victim risk",
    "why": "Airflow changes can improve or worsen conditions, depending on fire behavior and openings. Coordinate ventilation, suppression and search; reassess conditions rather than assuming a change is always beneficial or always harmful."
  },
  {
    "stem": "What is the standard search method?",
    "context": "Primary search methods",
    "prompt": "Which description identifies a systematic wall-oriented primary search by a firefighter team?",
    "correct": "Two or more firefighters search together systematically, maintaining contact with the interior face of a room’s perimeter wall and following a left- or right-hand pattern",
    "why": "In a standard room search, follow the room’s boundary wall from inside the building using a consistent left- or right-hand pattern. The term perimeter wall means the wall enclosing the room, not necessarily the building’s exterior wall."
  },
  {
    "stem": "In Skill Drill 17-1, how is the search conducted?",
    "context": "Skill Drill 17-1 standard search",
    "prompt": "During a standard primary search, how should the team systematically maintain orientation as it searches rooms?",
    "correct": "Stay together and maintain contact with the interior face of the room’s perimeter wall using a consistent left- or right-hand pattern",
    "why": "A standard room search follows the room’s perimeter from the inside. Maintain crew integrity, orientation and an appropriate search pattern; an exterior building wall is not required."
  },
  {
    "stem": "How many people make up an O-VEIS search team?",
    "context": "Primary search methods",
    "prompt": "Which personnel roles make up a two-person O-VEIS search team?",
    "correct": "An officer or designated team leader and one searcher",
    "why": "The course describes an oriented-vent-enter-isolate-search team with a leader and one searcher. This asks about roles, not rank or headcount alone. Follow department procedures and command."
  },
  {
    "stem": "How many firefighters are needed for a ladder rescue?",
    "context": "Ladder rescues",
    "prompt": "In a coordinated ground-ladder window rescue requiring one firefighter inside and one receiving on the ladder, how many firefighters are required in those two roles?",
    "correct": "Two firefighters",
    "why": "The basic procedure requires at least two firefighters: one helps the person onto the ladder from inside and another assists the descent. A large or unconscious victim, ladder placement, or local procedure may require additional personnel."
  },
  {
    "stem": "In which direction are higher-level floors searched?",
    "context": "Search priorities",
    "prompt": "After the fire floor and floor immediately above it have been searched in a typical low-rise structure, how are the remaining higher floors normally prioritized when conditions permit?",
    "correct": "From the top floor down",
    "why": "The typical sequence assigns remaining upper floors from the top down. High-rise stack effect, actual victim reports, hazards and command priorities may require a different sequence."
  },
  {
    "stem": "What makes floors below the fire floor a priority?",
    "context": "Search priorities",
    "prompt": "Which hazard may increase the priority of assessing levels below the fire floor, even if occupants have not been reported there?",
    "correct": "A risk of structural collapse affecting those levels",
    "why": "Floors below the fire floor are generally a lower search priority in the course sequence, but collapse risk or actual life hazards can change assessments and assignments. Never enter an untenable area merely because of that hazard."
  },
  {
    "stem": "How many types of simple victim carry are there?",
    "context": "Simple victim carries",
    "prompt": "Which consideration is most important when choosing a simple victim-carry technique?",
    "correct": "Victim condition, rescuer capability and route",
    "why": "Select a trained technique appropriate to the victim, personnel, route and hazards."
  },
  {
    "stem": "For which victims is the two-person seat carry used?",
    "context": "Simple victim carries",
    "prompt": "Which victim is a suitable candidate for a two-person seat carry if assessment indicates the technique is appropriate?",
    "correct": "A conscious person with a mobility impairment who cannot walk and needs a two-rescuer carry",
    "why": "The seat carry is a two-rescuer option for a suitable conscious victim with limited mobility who cannot walk. Select the safest approved movement technique for the individual and situation."
  },
  {
    "stem": "What is a hazard when passing an unconscious victim onto a ladder?",
    "context": "Ladder rescues",
    "prompt": "When transferring an unconscious victim through a window onto a ground ladder, which specific hazard involves the victim’s limbs?",
    "correct": "The arms or legs can become caught in the ladder",
    "why": "The victim’s arms or legs may catch in the ladder; the trained rescue team must manage the transfer with attention to limb position, ladder security and rescuer safety."
  },
  {
    "stem": "Which other activity must be coordinated with search and rescue?",
    "context": "Coordination with fire suppression",
    "prompt": "Besides providing ladders for escape and coordinating ventilation, which listed activity can help support visibility during search and rescue?",
    "correct": "Providing portable lighting",
    "why": "Portable lighting is one of the activities that may support search operations. Its use depends on conditions, together with coordinated suppression, ventilation and safe escape routes."
  },
  {
    "stem": "What is a preincident plan?",
    "context": "Search and rescue size-up",
    "prompt": "What is the purpose of a preincident plan for a building?",
    "correct": "Record useful building, access, occupant and fire-protection information before an emergency to support incident operations",
    "why": "A preincident plan documents useful information such as access, exits, stairs, corridors, hydrants and building systems before an incident. Crews still verify evolving conditions at the scene."
  }
];
for (const expected of correctedSearchRescueV113) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch17"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
  }
}
console.log("PASS: v113 Search and Rescue targeted wording, correct choices and explanations in chapter and exam copies.");

const correctedSearchRescueV114 = [
  {
    "stem": "In Skill Drill 17-16, how many rungs does the second firefighter leave available?",
    "context": "Skill Drill 17-16 conscious victim",
    "prompt": "Before assisting a conscious victim onto a ground ladder at a window, what must the rescue crew establish?",
    "correct": "Proper ladder placement and securement",
    "why": "The course identifies appropriate placement and securement of the ladder as the first step in an assisted ladder rescue. The details depend on the ladder, victim, situation and approved procedure."
  },
  {
    "stem": "In Skill Drill 17-16, what keeps the victim from falling if they slip?",
    "context": "Skill Drill 17-16 conscious victim",
    "prompt": "When a victim must be removed from an upper floor, which alternative to a demanding ground-ladder descent should be considered if safely usable?",
    "correct": "A stairway, fire escape, or aerial platform",
    "why": "An available safe stairway, fire escape or aerial platform may provide a better evacuation route than a ground-ladder descent. The crew must assess conditions and follow the approved rescue plan."
  },
  {
    "stem": "In Skill Drill 17-7, what do the firefighters do behind the victim's back?",
    "context": "Skill Drill 17-7 seat carry",
    "prompt": "What particular route limitation should a two-firefighter seat-carry team consider before moving a suitable conscious victim?",
    "correct": "Doorways and stairs can be difficult to negotiate",
    "why": "A two-person seat carry can help a person with impaired mobility, but narrow doorways and stairs can complicate movement. The safest appropriate rescue method depends on the route and the victim."
  },
  {
    "stem": "What is sweeping?",
    "context": "Primary search",
    "prompt": "During a primary search with very limited visibility, why should searchers sweep ahead and to their sides as they advance?",
    "correct": "To feel for victims or obstacles beyond their immediate position",
    "why": "Sweeping ahead and sideways extends the searcher’s tactile coverage when sight is limited. Searchers still need to maintain orientation, crew contact and awareness of hazards."
  },
  {
    "stem": "In Skill Drill 17-9, where do the rescuer's arms go?",
    "context": "Skill Drill 17-9 cradle carry",
    "prompt": "A firefighter is using a cradle-in-arms carry for a small child. What specific part of the child needs particular protection when moving through a doorway?",
    "correct": "The head",
    "why": "A cradle carry can be used for a child or small adult. Be especially mindful of the victim’s head near doorframes or stairs, where there may be insufficient clearance."
  },
  {
    "stem": "In Skill Drill 17-14, what is tied together?",
    "context": "Skill Drill 17-14 firefighter drag",
    "prompt": "Which victim situation is a firefighter drag designed to address?",
    "correct": "An endangered victim heavier than the rescuer can lift or carry",
    "why": "The firefighter drag is an emergency movement technique useful when a victim is too heavy for the rescuer to lift or carry. Use only trained and appropriate techniques for the circumstances."
  },
  {
    "stem": "In Skill Drill 17-11, why is the material bunched that way?",
    "context": "Skill Drill 17-11 blanket drag",
    "prompt": "An unconscious victim in immediate danger has clothing too flimsy for a clothes drag. Which alternative uses material spread beneath the victim?",
    "correct": "Blanket drag",
    "why": "A blanket drag is suited to a victim whose clothing cannot provide a secure grip. The trained rescuer uses suitable material to move the victim from danger."
  },
  {
    "stem": "In Skill Drill 17-7, where do the firefighters place their free arms?",
    "context": "Skill Drill 17-7 seat carry",
    "prompt": "A conscious victim cannot walk and must be moved along a narrow corridor and down stairs. Which carry uses a sturdy chair, if appropriate for the victim’s condition?",
    "correct": "Two-person chair carry",
    "why": "A chair carry uses a sufficiently strong chair and two rescuers and is specifically described as useful for doorways, narrow corridors and stairs. The actual method must be appropriate for the victim and hazards."
  },
  {
    "stem": "In Skill Drill 17-12, where does the rescuer kneel?",
    "context": "Skill Drill 17-12 standing drag",
    "prompt": "Which victim condition may warrant a standing drag when immediate emergency movement is necessary?",
    "correct": "Unconsciousness or disorientation when emergency movement is needed",
    "why": "The chapter describes the standing drag as an option for moving a victim who is unconscious or disoriented. Choose the appropriate trained technique based on danger, condition and resources."
  },
  {
    "stem": "In Skill Drill 17-12, by how much is the victim's head and torso raised?",
    "context": "Skill Drill 17-12 standing drag",
    "prompt": "When feasible during an emergency drag, how should the direction of pull align with the victim’s body?",
    "correct": "Along the body’s long axis",
    "why": "The course directs rescuers to pull along the long axis of the body when performing an emergency drag. The situation and approved techniques govern safe movement."
  },
  {
    "stem": "In Skill Drill 17-5, how must the firefighters move?",
    "context": "Skill Drill 17-5 two-person assist",
    "prompt": "A responsive victim can bear some weight but cannot walk safely without assistance. Which description matches a two-person walking assist?",
    "correct": "Two rescuers support the victim while assisting movement",
    "why": "A walking assist requires an appropriate responsive victim who can participate; choose another approved method if the victim cannot bear weight."
  },
  {
    "stem": "In Skill Drill 17-1, which locations are communicated to other team members?",
    "context": "Skill Drill 17-1 standard search",
    "prompt": "During a primary search, what building features should the crew identify to help establish an alternative escape route?",
    "correct": "Stairways, doors and windows that may provide an exit",
    "why": "Searchers should identify alternative ways out, including possible usable stairs, doors and windows. They must reassess tenability and crew orientation as conditions change."
  },
  {
    "stem": "In Skill Drill 17-17, how are the second firefighter's legs positioned?",
    "context": "Skill Drill 17-17 unconscious victim",
    "prompt": "During an approved ground-ladder window rescue of an unconscious victim, how is the victim transferred to the receiving firefighter?",
    "correct": "One or more firefighters inside transfer the victim to the firefighter on the ladder",
    "why": "The course describes a coordinated transfer from firefighter(s) inside the building to a firefighter on the ladder. This is a demanding rescue that requires trained personnel and secure equipment."
  },
  {
    "stem": "What is a rekindle?",
    "context": "Secondary search",
    "prompt": "During a secondary search after a structure fire has been brought under control, why is respiratory protection still necessary?",
    "correct": "Toxic combustion gases such as carbon monoxide can remain even when visibility improves",
    "why": "Carbon monoxide and other toxic gases may remain; collapse and rekindling are additional hazards. Wear appropriate PPE and SCBA as directed and do not assume air is safe merely because the fire is controlled."
  },
  {
    "stem": "How does NFPA 1951 define rescue?",
    "context": "The mission of search and rescue",
    "prompt": "Which action distinguishes rescue from the act of searching for victims?",
    "correct": "Moving an endangered person out of a hazardous environment",
    "why": "Searching locates victims; rescue takes them from the hazard to a safer place, using assistance or transport appropriate for their condition. The course treats these operations as coordinated tasks."
  },
  {
    "stem": "In Skill Drill 17-8, who gives the command to lift?",
    "context": "Skill Drill 17-8 chair carry",
    "prompt": "Before using an ordinary chair in a two-person chair carry, what property of that chair is essential?",
    "correct": "It can reliably support the victim’s weight",
    "why": "The chair used for this carry must be strong enough to support the victim. The rescue crew must choose an appropriate method and equipment based on the situation."
  },
  {
    "stem": "In Skill Drill 17-10, how does the rescuer rise?",
    "context": "Skill Drill 17-10 clothes drag",
    "prompt": "During an emergency clothes drag, which part of the victim should be supported to reduce injury?",
    "correct": "The head",
    "why": "The course emphasizes supporting the victim’s head while grasping suitable clothing near the collar and shoulders. Emergency movement should use approved techniques and be appropriate to the hazard."
  },
  {
    "stem": "In Skill Drill 17-16, how can the firefighter take control of the victim at any time?",
    "context": "Skill Drill 17-16 conscious victim",
    "prompt": "A conscious victim at an upper-story window appears frightened while awaiting ladder rescue. What should the arriving crew establish promptly?",
    "correct": "Verbal contact to reassure the person that help is arriving",
    "why": "Prompt communication reassures a frightened victim and supports a coordinated rescue. Give instructions appropriate to conditions and the approved plan; do not promise absolute safety."
  },
  {
    "stem": "In Skill Drill 17-19, how do the firefighters hold on while descending?",
    "context": "Skill Drill 17-19 large adult",
    "prompt": "Why might a ground-ladder rescue of a very large or heavy conscious adult require more than the basic two-firefighter team?",
    "correct": "The victim’s size may require additional firefighters to conduct the rescue safely",
    "why": "The course notes that very tall or heavy adults may require three or four firefighters. Actual staffing depends on conditions, victim needs and department procedures."
  },
  {
    "stem": "In Skill Drill 17-15, how is the victim grasped?",
    "context": "Skill Drill 17-15 vehicle drag",
    "prompt": "What condition justifies an emergency drag to remove a victim quickly from a vehicle rather than delaying for ordinary patient removal?",
    "correct": "Immediate danger threatens the victim’s life and rapid removal is necessary",
    "why": "Emergency vehicle removal is reserved for an immediate life-threatening situation requiring rapid movement. Minimize unnecessary neck and spinal movement as much as possible and follow trained emergency procedures."
  }
];
for (const expected of correctedSearchRescueV114) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch17"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
  }
}
console.log("PASS: v114 targeted Search and Rescue wording, answers and explanations in chapter and exam copies.");

const correctedSearchRescueV115 = [
  {
    "stem": "In Skill Drill 17-5, when are the victim's arms placed around the firefighters' necks?",
    "context": "Skill Drill 17-5 two-person assist",
    "prompt": "A responsive victim can walk independently through a smoke-affected structure. Why might a firefighter still take the victim’s arm during evacuation?",
    "correct": "To reduce the risk of falling or becoming separated",
    "why": "The course recommends taking the person’s arm or using a walking assist even when the person can walk, to reduce falls and separation. Choose the appropriate assistance based on the victim and conditions."
  },
  {
    "stem": "In Skill Drill 17-16, what does the first firefighter do?",
    "context": "Skill Drill 17-16 conscious victim",
    "prompt": "During a coordinated ground-ladder window rescue of a conscious victim, what is the role of the firefighter inside the room?",
    "correct": "Helps the victim get onto the secured ladder",
    "why": "The course distinguishes the firefighter inside who assists the person onto the ladder from the firefighter who assists the descent. Secure placement and coordination are required."
  },
  {
    "stem": "What is cold smoke?",
    "context": "Primary search methods",
    "prompt": "Which primary-search method helps a crew maintain contact with the exit and one another in a building with cool smoke and severely limited visibility?",
    "correct": "Team search using a search rope",
    "why": "The team or rope search method uses an anchored rope to help the crew remain connected and oriented in severe visibility limitations. Use the method only as trained and directed."
  },
  {
    "stem": "In Skill Drill 17-13, where is the webbing placed on the victim?",
    "context": "Skill Drill 17-13 webbing sling drag",
    "prompt": "Where is a properly applied webbing sling positioned to provide a secure grip on the victim’s upper body during an emergency drag?",
    "correct": "Around the chest and under the armpits",
    "why": "The course describes positioning a suitable webbing sling around the chest and beneath the armpits, while protecting the head and neck. This is an emergency movement technique requiring training."
  },
  {
    "stem": "To which companies do many departments routinely assign search and rescue?",
    "context": "The mission of search and rescue",
    "prompt": "Which statement about assigning structure-fire search and rescue duties is correct?",
    "correct": "Any company or unit may be assigned according to incident command and department procedures",
    "why": "The course states that any company or unit can be assigned search and rescue. Assignments and safe entry are coordinated by incident command."
  },
  {
    "stem": "How does NFPA 2500 define a primary search?",
    "context": "Primary search",
    "prompt": "What is the primary objective of a primary search at a structure fire?",
    "correct": "Quickly locate endangered potential victims in accessible areas",
    "why": "A primary search is a rapid search of accessible areas to locate potential victims and remove them from danger. A secondary search is slower and more systematic."
  },
  {
    "stem": "In Skill Drill 17-15, against what is the victim's head and neck stabilized?",
    "context": "Skill Drill 17-15 vehicle drag",
    "prompt": "When immediate life-threatening danger requires emergency removal of a victim from a vehicle, what is the priority regarding the neck and spine during movement?",
    "correct": "Minimize unnecessary movement as much as possible",
    "why": "The course explains that some neck and spinal movement is unavoidable during a single-rescuer emergency vehicle drag. Minimize unnecessary movement and use trained emergency procedures."
  },
  {
    "stem": "In Skill Drill 17-6, in which direction do the firefighters walk?",
    "context": "Skill Drill 17-6 extremity carry",
    "prompt": "A responsive injured person who cannot walk needs an appropriate carry through a narrow space. Which advantage does the two-person extremity carry offer?",
    "correct": "It can be performed in tight spaces without a chair or other carrying equipment",
    "why": "The chapter lists the two-person extremity carry as requiring no equipment and being usable in narrow spaces. Assess the victim’s condition and follow approved procedures."
  },
  {
    "stem": "In Skill Drill 17-1, what is done when the search is complete?",
    "context": "Skill Drill 17-1 standard search",
    "prompt": "After completing an assigned primary search, which information should the team ensure is communicated through its officer to incident command?",
    "correct": "Search results, including any victims found and areas searched",
    "why": "Search progress and results help command coordinate rescue and determine which victims or areas remain unaccounted for. Follow departmental reporting and personnel accountability procedures."
  },
  {
    "stem": "In Skill Drill 17-11, what is done after the victim is laid back down?",
    "context": "Skill Drill 17-11 blanket drag",
    "prompt": "A blanket drag is appropriate when emergency movement is necessary and the victim’s clothing is unsuitable for a clothes drag. How is the material used?",
    "correct": "Place it on the floor, roll the victim onto it, then pull the material toward safety",
    "why": "The course describes spreading an appropriate sheet, blanket or similar material, rolling the victim onto it and pulling on the material to move the victim to safety."
  },
  {
    "stem": "In Skill Drill 17-1, how far are stairs searched?",
    "context": "Skill Drill 17-1 standard search",
    "prompt": "During a primary search, what is an important reason to identify stairways even when they are not in the crew’s assigned search area?",
    "correct": "They may provide an alternative escape route if conditions block the planned exit",
    "why": "The search team identifies potential alternative exits such as stairs, doors and windows and continually reassesses their usability. Search only the assigned area unless directed otherwise."
  },
  {
    "stem": "In Skill Drill 17-1, which movements are used based on the hazard encountered?",
    "context": "Skill Drill 17-1 standard search",
    "prompt": "How should a primary-search crew choose whether to walk or crawl while moving through its assigned area?",
    "correct": "Adapt movement to visibility, heat, hazards and the trained search method",
    "why": "The course allows walking or crawling as conditions warrant, while monitoring hazards and maintaining orientation and contact. Follow the approved search method and risk assessment."
  },
  {
    "stem": "In Skill Drill 17-11, how is the victim first laid?",
    "context": "Skill Drill 17-11 blanket drag",
    "prompt": "Which readily available material can serve as a substitute for a blanket in an emergency blanket drag if it is suitable and strong enough?",
    "correct": "A suitable large sheet or rug",
    "why": "The course lists a sheet, blanket, curtain or rug as possible material for a blanket drag. Use only material suitable for the victim and circumstances."
  },
  {
    "stem": "In Skill Drill 17-13, why may hand placement need adjusting?",
    "context": "Skill Drill 17-13 webbing sling drag",
    "prompt": "Once the upper-body grip is established during a webbing sling drag, why might the rescuer adjust their hand placement near the victim’s head?",
    "correct": "To help protect the victim’s head during the drag",
    "why": "The webbing provides a secure upper-body grip; the rescuer’s hand position may need adjustment to protect the head during movement. It does not guarantee spinal immobilization. Use the supervised, approved technique."
  },
  {
    "stem": "In Skill Drill 17-16, why should contact be made as soon as possible?",
    "context": "Skill Drill 17-16 conscious victim",
    "prompt": "A conscious victim at an upper-story window is becoming increasingly anxious while the rescue crew establishes the ladder. Why should the crew make verbal contact?",
    "correct": "To reassure the victim that help is coming and encourage cooperation",
    "why": "Prompt reassurance reduces uncertainty and helps coordinate rescue while the crew establishes the safest available route. Other observations and questions may also be needed, but immediate reassurance is the behavior-related objective tested here."
  },
  {
    "stem": "In Skill Drill 17-18, what must the firefighter's arms do during the descent?",
    "context": "Skill Drill 17-18 child or small adult",
    "prompt": "During an approved ground-ladder window rescue, how may a child or small adult of suitable size be supported by a trained firefighter?",
    "correct": "Cradled across the firefighter’s arms",
    "why": "The chapter describes cradling small adults and children across the firefighter’s arms. Ladder rescues require approved training, adequate staffing and a secured ladder."
  },
  {
    "stem": "What is the stack effect?",
    "context": "Search priorities",
    "prompt": "When planning a search in a multistory building, what is the stack effect?",
    "correct": "Vertical airflow associated with indoor-outdoor temperature and air-density differences",
    "why": "The course describes stack effect as vertical airflow produced by indoor-outdoor temperature differences. It can affect smoke movement through vertical openings, and the direction can reverse under different conditions."
  },
  {
    "stem": "In Skill Drill 17-3, which equipment is brought?",
    "context": "Skill Drill 17-3 secondary search",
    "prompt": "In addition to appropriate PPE and SCBA, which set contains typical structure-fire search tools and communication equipment?",
    "correct": "A light, portable radio, suitable forcible-entry tools, thermal imager and search rope when indicated",
    "why": "The chapter lists lighting, radios, entry and exit tools, thermal imagers and search ropes among search resources, in addition to PPE and SCBA. Select equipment for the assignment and conditions."
  },
  {
    "stem": "In Skill Drill 17-3, what is reported to the IC at the end?",
    "context": "Skill Drill 17-3 secondary search",
    "prompt": "Why must incident command receive the results of a completed secondary search?",
    "correct": "To determine whether victims remain unaccounted for and coordinate further actions",
    "why": "The secondary search is intended to locate occupants or victims who remain unaccounted for after the primary search. Report results and follow separate personnel accountability procedures."
  },
  {
    "stem": "In Skill Drill 17-1, what is reported to the IC before the search begins?",
    "context": "Skill Drill 17-1 standard search",
    "prompt": "Before a search crew begins work, why should the crew understand its assigned search area and coordinate its assignment with command?",
    "correct": "To coordinate coverage and reduce gaps or unintended duplication",
    "why": "The course calls for command coordination and standard search techniques within assigned areas. Crews track their progress, remain in contact and follow the approved reporting procedure."
  },
  {
    "stem": "Why is time critical during a ladder rescue?",
    "context": "Ladder rescues",
    "prompt": "Apart from worsening fire conditions, what victim behavior can make a window ladder rescue especially time-critical?",
    "correct": "A frightened victim may be considering jumping",
    "why": "The course highlights the possibility that a frightened victim is preparing to jump. Make prompt verbal contact and coordinate rescue; fire conditions and ladder safety remain important."
  },
  {
    "stem": "How does NFPA 1951 define search?",
    "context": "The mission of search and rescue",
    "prompt": "Which action is primarily a search task rather than a rescue or suppression task?",
    "correct": "Locating a victim in an assigned area",
    "why": "Searching locates victims; rescue removes them from hazardous environments. Medical care follows removal to a safer location as appropriate."
  },
  {
    "stem": "In Skill Drill 17-11, where is the material grabbed for the drag?",
    "context": "Skill Drill 17-11 blanket drag",
    "prompt": "Once a victim is supported on suitable material during an emergency blanket drag, what provides the pulling grip?",
    "correct": "The blanket or other suitable material beneath the victim",
    "why": "The course describes moving the victim by pulling the material beneath the body instead of unreliable clothing. Use an approved method and avoid unnecessary injury."
  },
  {
    "stem": "Why must search teams practice searching in total darkness?",
    "context": "Primary search",
    "prompt": "Why should crews train for a primary search with effectively zero visibility even when carrying hand lights?",
    "correct": "Dense smoke can severely limit useful vision, so the crew must also use touch, hearing and orientation",
    "why": "A light is useful equipment, but heavy smoke may eliminate useful visibility. The course calls for using multiple senses while maintaining contact and orientation."
  },
  {
    "stem": "In Skill Drill 17-16, at what angle is the ladder placed?",
    "context": "Skill Drill 17-16 conscious victim",
    "prompt": "What is the normal approximate angle to the ground for positioning a fire service ground ladder for climbing, when appropriate for the ladder and task?",
    "correct": "75 degrees",
    "why": "Normal climbing placement is approximately 75 degrees. Specialized rescues can require a different approved configuration; follow manufacturer and department requirements."
  },
  {
    "stem": "What does a thermal imager measure?",
    "context": "Thermal imagers",
    "prompt": "What signal does a conventional fire-service thermal imager detect to form a thermal image?",
    "correct": "Infrared radiation emitted by surfaces",
    "why": "A thermal imager detects infrared radiation and represents apparent surface temperature differences. It is not a direct air thermometer, oxygen meter, smoke-density meter or total heat-flux meter. Interpret images within device limitations."
  },
  {
    "stem": "In Skill Drill 17-15, how is the victim placed down?",
    "context": "Skill Drill 17-15 vehicle drag",
    "prompt": "After an emergency vehicle drag has removed a victim from the immediate danger, what is the rescue team's next priority for that victim?",
    "correct": "Move the victim to a safe location and provide appropriate medical care",
    "why": "The course describes moving a victim out of danger to a safe place and then providing appropriate medical treatment. The actual position and care depend on the patient and trained procedures."
  },
  {
    "stem": "What is a search rope also called?",
    "context": "Primary search methods",
    "prompt": "In the team or rope search method, what is the main function of the anchored search rope?",
    "correct": "Maintain a connection to the exit and help the team stay oriented",
    "why": "An anchored search rope supports orientation and team contact in limited visibility. Terms such as search line and tag line may vary across sources; this question tests function rather than competing names."
  }
];
for (const expected of correctedSearchRescueV115) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch17"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
  }
}
console.log("PASS: v115 targeted Search and Rescue wording, answers and explanations in chapter and exam copies.");

const correctedPPEV116 = [
  {
    "stem": "Why is a large face piece leak dangerous?",
    "context": "SCBA components",
    "prompt": "Why is a major leak around an SCBA facepiece dangerous in a hazardous atmosphere?",
    "correct": "It can compromise respiratory protection and waste the limited breathing-air supply",
    "why": "A properly fitted facepiece is essential to respiratory protection. A major leak can allow contaminants to enter and can waste breathing air. Follow your department's SCBA emergency procedures and leave the hazardous atmosphere."
  },
  {
    "stem": "What is done after the helmet is donned?",
    "context": "Donning and doffing PPE",
    "prompt": "During a structural PPE readiness check, which finding requires correction before entering a hazardous area?",
    "correct": "The neck area is exposed because the coat collar and hood are not secured correctly",
    "why": "The hood and coat collar must work together to protect the neck. Follow the approved donning sequence and check that closures and overlapping areas are properly positioned before entry."
  },
  {
    "stem": "What do boots protect the feet and ankles from?",
    "context": "The structural ensemble",
    "prompt": "Which combination describes hazards against which certified structural firefighting boots provide protection?",
    "correct": "Heat, moisture, sole punctures and toe impacts",
    "why": "Structural firefighting footwear provides limited thermal and moisture protection and incorporates protective features such as puncture-resistant soles and reinforced toe areas. It reduces injury risk rather than guaranteeing prevention."
  },
  {
    "stem": "In Skill Drill 3-1, how is the helmet placed on the head?",
    "context": "Skill Drill 3-1 and 3-2",
    "prompt": "Which helmet features must be checked during structural firefighting PPE donning?",
    "correct": "Ear protection is deployed and the chin strap is properly adjusted and secured",
    "why": "The helmet should fit correctly, with the chin strap secured and ear protection deployed according to the approved equipment and donning procedure."
  },
  {
    "stem": "Which small tools are listed as additional personal equipment?",
    "context": "The structural ensemble",
    "prompt": "Which set is made up of examples of compact personal tools that may be carried in a turnout pocket when department policy and equipment design permit?",
    "correct": "Webbing, a small multi-tool and door wedges",
    "why": "Compact equipment may be carried in approved pockets if it can be secured without interfering with PPE, movement or safety. The exact inventory follows department procedures."
  },
  {
    "stem": "Which of these produces an oxygen-deficient or toxic atmosphere besides a fire?",
    "context": "Respiratory hazards",
    "prompt": "How can decomposing organic material create a respiratory hazard in a confined space even when no fire is present?",
    "correct": "Decomposition can use up oxygen and release hazardous gases",
    "why": "Organic decay can consume oxygen and generate gases such as carbon dioxide or hydrogen sulfide. Either oxygen deficiency or gaseous contamination can make the atmosphere dangerous; atmospheric testing and appropriate protection are necessary."
  },
  {
    "stem": "Which NFPA standard covers protective ensembles for structural and proximity firefighting?",
    "context": "The structural ensemble",
    "prompt": "Which consolidated NFPA standard covers structural and proximity firefighting protective ensembles, open-circuit SCBA and PASS equipment?",
    "correct": "NFPA 1970",
    "why": "NFPA 1970 consolidates the former NFPA 1971, 1975, 1981 and 1982 standards. The initial consolidated edition is identified as the 2025 edition; it was issued in 2024. Follow the edition adopted by your authority having jurisdiction."
  },
  {
    "stem": "What does the ensemble absorb that later becomes a hazard?",
    "context": "Limitations of SCBA",
    "prompt": "Why can contaminated structural turnout gear create an inhalation hazard after a fire even when it is no longer being worn?",
    "correct": "Volatile and semivolatile chemicals retained on or in the gear may be released into the surrounding air",
    "why": "Smoke can leave hazardous chemicals on and within gear. Some of these chemicals may enter the surrounding air after the incident; particles can also transfer to skin or other surfaces. Follow approved cleaning, handling and storage procedures."
  },
  {
    "stem": "Which of these appears on the list of additional personal equipment?",
    "context": "PPE and SCBA",
    "prompt": "Which optional approved equipment is designed to help a firefighter transmit and receive voice communications while wearing a helmet?",
    "correct": "A compatible headset with microphone and speaker connected to a radio or intercom",
    "why": "A compatible communications headset can route voice audio and microphone signals; transmission controls vary by system. Use approved equipment without compromising PPE fit or function."
  },
  {
    "stem": "What is controlled breathing?",
    "context": "Limitations of SCBA",
    "prompt": "What is the purpose of practicing controlled breathing during SCBA training?",
    "correct": "To manage breathing rate and use the available air efficiently without ignoring exit and reserve requirements",
    "why": "Controlled breathing helps manage breathing rate and air consumption. Practice the approved technique during training, keep monitoring air supply and follow the department's air-management and exit procedures."
  },
  {
    "stem": "What is true of synthetic materials in a fire?",
    "context": "PPE and SCBA",
    "prompt": "Why can modern synthetic-content upholstered furnishings be a major concern during an interior residential fire?",
    "correct": "Some can contribute to rapid fire growth and sharply reduce available escape time",
    "why": "Fire research has demonstrated rapid growth in some modern furnishings. Actual burning behavior depends on the materials, construction, ignition and ventilation; never assume all synthetics behave the same or that visible smoke indicates a safe atmosphere."
  },
  {
    "stem": "Which signs and symptoms indicate carbon monoxide toxicity?",
    "context": "Respiratory hazards",
    "prompt": "A firefighter has headache, nausea and confusion after a possible smoke exposure. Which statement is most accurate about carbon monoxide?",
    "correct": "These symptoms are consistent with possible CO poisoning and require prompt medical evaluation",
    "why": "Carbon monoxide poisoning may cause headache, nausea, vomiting, dizziness and altered mental status. Symptoms alone do not confirm the diagnosis; follow emergency medical protocols and obtain appropriate evaluation."
  },
  {
    "stem": "What does the helmet protect the firefighter from?",
    "context": "The structural ensemble",
    "prompt": "What is a primary protective function of a structural firefighting helmet?",
    "correct": "Reduce the risk of head injury from impact and falling debris",
    "why": "Structural helmets reduce impact-related head injury. Use compatible eye and face protection as required; the helmet does not substitute for respiratory protection or other PPE."
  },
  {
    "stem": "Which part of the helmet must be properly adjusted?",
    "context": "PPE and SCBA",
    "prompt": "Why must the chin strap on a structural firefighting helmet be properly secured?",
    "correct": "To help keep the helmet correctly positioned during movement and impact",
    "why": "A properly adjusted chin strap helps keep the helmet securely positioned. Helmet suspension and other adjustable features must also be fitted according to manufacturer instructions."
  },
  {
    "stem": "What does the air cylinder pressure gauge show?",
    "context": "SCBA components",
    "prompt": "What does the cylinder-mounted pressure gauge on an SCBA directly indicate?",
    "correct": "The current pressure of the breathing air in the cylinder",
    "why": "The gauge indicates cylinder pressure, which helps assess the remaining air supply. Actual service time depends on workload, breathing rate and equipment characteristics; it cannot be read directly from a simple pressure gauge."
  },
  {
    "stem": "In Skill Drill 3-8, what is done with the regulator purge or bypass valve?",
    "context": "Skill Drill 3-8 doffing SCBA",
    "prompt": "During approved SCBA shutdown in a safe atmosphere, why may the purge or bypass control be operated after the cylinder valve is closed?",
    "correct": "To release pressure remaining in the SCBA system according to the manufacturer's instructions",
    "why": "Some units use a purge or bypass control to release residual system pressure after shutdown. Follow the specific manufacturer's approved doffing and shutdown sequence; do not perform shutdown in a hazardous atmosphere."
  },
  {
    "stem": "What does the definition of PPE include?",
    "context": "Agencies and key terms",
    "prompt": "Which list best represents a complete structural firefighting protective ensemble for interior operations?",
    "correct": "Turnout coat and trousers, boots, gloves, hood, helmet with suitable eye protection, SCBA and PASS",
    "why": "Structural firefighting requires coordinated body, head, eye, hand and foot protection and the appropriate respiratory and personal alert equipment. Other incident types may require a different ensemble."
  },
  {
    "stem": "What should you never do with a contaminated hood or face piece after doffing?",
    "context": "Donning the SCBA",
    "prompt": "After a fire, what is the safest way to minimize contact with contamination on removed turnout hoods and facepieces?",
    "correct": "Remove and handle them using the approved contamination-control procedure and isolate contaminated gear for cleaning",
    "why": "Fireground gear can carry hazardous residues and release chemicals. Follow the approved doffing, isolation, cleaning and equipment-specific procedures, and avoid bringing contaminated items into clean areas."
  },
  {
    "stem": "What happens to air consumption if a firefighter panics?",
    "context": "Donning the SCBA",
    "prompt": "Why can rapid breathing during a stressful or strenuous evolution reduce the available working time of an SCBA?",
    "correct": "A higher breathing-air consumption rate exhausts the finite supply more quickly",
    "why": "Air consumption generally increases with higher ventilation demand. Monitor cylinder pressure, practice approved air management and leave with the required reserve rather than relying on a rated cylinder duration."
  },
  {
    "stem": "In the over-the-head method, what do you grasp to lift the SCBA?",
    "context": "Skill Drill 3-5 over-the-head",
    "prompt": "When lifting an SCBA using an approved over-the-head donning method during training, why is correct hand placement and strap positioning important?",
    "correct": "It helps control the unit and avoids entanglement as the harness is positioned",
    "why": "Use the unit's approved lifting points and keep harness straps arranged as directed by the instructor and manufacturer. Donning methods differ by equipment; practice only the approved method."
  },
  {
    "stem": "What must you already be wearing before donning an SCBA?",
    "context": "Donning the SCBA",
    "prompt": "Before entering a structural fire with SCBA, what other protection must be in place?",
    "correct": "The appropriate complete structural firefighting protective clothing and equipment",
    "why": "SCBA protects the respiratory system; it is used with complete appropriate PPE for structural firefighting. Follow the approved local donning sequence and verify all components before entry."
  },
  {
    "stem": "What does respiratory protection provide?",
    "context": "Respiratory hazards and smoke",
    "prompt": "What distinguishes SCBA from a filtering respirator during interior structural firefighting?",
    "correct": "SCBA supplies breathing air from a source carried by the firefighter and independent of the surrounding atmosphere",
    "why": "SCBA supplies air independent of the ambient atmosphere and has a limited air supply. Filtering respirators depend on ambient air and are not a substitute for approved SCBA during interior structural firefighting."
  },
  {
    "stem": "In Skill Drill 3-12, what is checked about the O ring?",
    "context": "Skill Drill 3-12 changing for another",
    "prompt": "Before connecting a replacement SCBA cylinder using a threaded connection that requires a sealing O-ring, what should be confirmed?",
    "correct": "The specified O-ring is present and in undamaged condition",
    "why": "The specified sealing ring must be present and undamaged, and the cylinder connection must be protected from contamination. Use the manufacturer-approved inspection and cylinder-change procedure for the equipment."
  },
  {
    "stem": "In Skill Drill 3-3, how tight are the shoulder straps made while seated?",
    "context": "Skill Drill 3-3 seat mount",
    "prompt": "In a department-approved apparatus seat-mount SCBA donning drill that calls for final harness adjustment after stopping, how should the shoulder straps be positioned initially?",
    "correct": "Partially adjusted while keeping the required seat restraint secured",
    "why": "Some approved seat-mount drills use partial shoulder-strap adjustment while seated, with final fitting when the vehicle has stopped. The vehicle restraint must remain properly secured during travel; follow apparatus and SCBA manufacturer instructions."
  },
  {
    "stem": "What is another source of toxic gases besides a structure fire?",
    "context": "Respiratory hazards",
    "prompt": "Which example shows that a hazardous concentration of toxic gas can develop even when no structure fire is present?",
    "correct": "A damaged chemical container releases toxic vapor into an enclosed work area",
    "why": "Hazardous releases from damaged containers and industrial equipment can create dangerous atmospheres without a fire. Combustion-engine exhaust is another possible source; use approved scene assessment and respiratory protection."
  },
  {
    "stem": "What does off-gas mean?",
    "context": "Limitations of SCBA",
    "prompt": "What does off-gassing from smoke-contaminated firefighting gear mean?",
    "correct": "Chemicals retained by the gear are released as gases or vapors",
    "why": "Some chemicals deposited on or absorbed by gear can volatilize and enter the air after exposure. Contaminated gear should be handled, isolated and cleaned according to approved procedures."
  },
  {
    "stem": "What does the regulator purge or bypass valve do?",
    "context": "SCBA components",
    "prompt": "In an SCBA regulator equipped with a manual bypass control, what is the main purpose of the bypass?",
    "correct": "Provide a manually controlled alternate airflow when normal demand airflow is impaired",
    "why": "The manual bypass can provide alternative breathing airflow if normal demand airflow is impaired. It is not a direct unregulated path from the high-pressure cylinder; follow the specific SCBA emergency procedure and leave the hazardous atmosphere."
  },
  {
    "stem": "What are LEDs used for in an SCBA?",
    "context": "SCBA components",
    "prompt": "What information can the LEDs in an SCBA heads-up display communicate to the wearer?",
    "correct": "Cylinder-pressure ranges and equipment warning status",
    "why": "The LED indicators communicate pressure status and warnings. External buddy indicators on some SCBAs also provide status information; this question specifically asks about the wearer's display."
  },
  {
    "stem": "What do taller boots provide?",
    "context": "The structural ensemble",
    "prompt": "What protective purpose does a reinforced shin area on some structural firefighting boots serve?",
    "correct": "Reduce injury from impacts or contact to the shin area",
    "why": "Some boots include an extended or reinforced shin area as an additional protective feature. Boot height alone does not guarantee a particular protective performance; select certified footwear and coordinate it with trousers."
  },
  {
    "stem": "What does the ensemble allow firefighters to do?",
    "context": "PPE and SCBA",
    "prompt": "Why do firefighters wear a complete structural protective ensemble with SCBA when conducting an approved interior fire attack?",
    "correct": "To reduce thermal, physical and respiratory exposure within the limits of the equipment",
    "why": "The ensemble reduces specific hazards but cannot eliminate them. Use appropriate staffing, accountability, incident procedures and air management, and remain within equipment and training limitations."
  },
  {
    "stem": "What is Reilly breathing?",
    "context": "Limitations of SCBA",
    "prompt": "Which description matches the Reilly emergency breathing technique taught in some firefighter air-management training?",
    "correct": "A normal inhalation followed by a slow, steady humming exhalation",
    "why": "The Reilly technique is an emergency air-management technique using normal inhalation and a controlled humming exhalation. Practice only in approved training; emergency breathing techniques are not a substitute for a timely exit, a Mayday, or required air reserves."
  },
  {
    "stem": "What are nose cups for?",
    "context": "SCBA components",
    "prompt": "What is one purpose of a properly fitted nose cup inside an SCBA facepiece?",
    "correct": "Help reduce rebreathing of exhaled carbon dioxide and lens condensation",
    "why": "The nose cup helps direct exhaled air away from the lens and reduce retained exhaled carbon dioxide. It does not replace the facepiece seal or head harness, and it must be correctly installed for the approved model."
  },
  {
    "stem": "What are storage cases used for?",
    "context": "Donning the SCBA",
    "prompt": "What is an appropriate purpose for a manufacturer-approved SCBA storage case?",
    "correct": "Protect a complete SCBA during storage or transport while keeping it ready for emergency use as required",
    "why": "Use a suitable approved case or storage location to protect SCBA from damage and contamination while keeping emergency equipment accessible. Follow manufacturer and apparatus securement instructions; a case is not limited to spare equipment."
  },
  {
    "stem": "Which NFPA 1010 section covers how the ensemble protects the body?",
    "context": "The structural ensemble",
    "prompt": "Which firefighter job-performance objective is addressed by NFPA 1010 section 6.3.1?",
    "correct": "Using SCBA during emergency operations, including correct wear and recognition of low-air warnings",
    "why": "Section 6.3.1 addresses emergency use of SCBA, including correct donning and wear, controlled breathing, emergency procedures and exiting before air depletion. The section is not a textbook page reference."
  },
  {
    "stem": "What can a single inhalation of superheated smoke do?",
    "context": "Respiratory hazards",
    "prompt": "Why is inhalation of hot smoke in a structural fire a serious respiratory hazard, even when exposure is brief?",
    "correct": "It may injure the airway and expose the person to toxic combustion products",
    "why": "Hot smoke can injure airway tissues, and toxic combustion products can impair oxygen delivery or cellular respiration. Brief exposures can be serious; follow appropriate respiratory protection and emergency medical procedures."
  },
  {
    "stem": "What is donning?",
    "context": "Donning and doffing PPE",
    "prompt": "What does the term donning mean in the context of firefighting personal protective equipment?",
    "correct": "Putting on protective equipment using the appropriate procedure",
    "why": "Donning means putting on equipment. Complete structural PPE and SCBA donning also requires correct fit, coverage and checks according to the task and approved procedure."
  },
  {
    "stem": "What are smoke vapors?",
    "context": "Respiratory hazards and smoke",
    "prompt": "Which term describes tiny liquid droplets suspended in air, rather than a substance in its gaseous phase?",
    "correct": "Mist or liquid aerosol",
    "why": "A mist is an airborne suspension of tiny liquid droplets; vapor refers to a substance in the gaseous phase. Smoke may contain particles, droplets, gases and vapors, all of which may contribute to exposure hazards."
  },
  {
    "stem": "In Skill Drill 3-8, what is done after the SCBA harness is removed?",
    "context": "Skill Drill 3-8 doffing SCBA",
    "prompt": "After removing contaminated turnout equipment at a safe fireground rehabilitation or decontamination area, which practice helps limit secondary exposure?",
    "correct": "Follow the approved contaminated-doffing sequence and isolate removed gear for cleaning",
    "why": "Use approved contaminated-doffing practices and keep contaminated gear separate from clean items. Follow SCBA instructions and remain on required respiratory protection until removal is safe."
  },
  {
    "stem": "Where is the protective hood worn in relation to the face piece?",
    "context": "Donning the SCBA",
    "prompt": "When the SCBA facepiece and structural firefighting hood are correctly worn, how should the hood fit around the facepiece?",
    "correct": "Around its outer perimeter, beneath the helmet, without interfering with the face-to-facepiece seal",
    "why": "The protective hood covers exposed head and neck areas while leaving the facepiece unobstructed and its sealing surface in direct contact with the skin. Follow the approved donning procedure and perform the required fit and seal checks."
  },
  {
    "stem": "Which signs and symptoms indicate cyanide toxicity?",
    "context": "Respiratory hazards",
    "prompt": "A person exposed to smoke develops confusion, dizziness and rapid breathing. Which statement about hydrogen cyanide exposure is most accurate?",
    "correct": "Cyanide toxicity is a possible concern, but these nonspecific symptoms do not establish the diagnosis",
    "why": "Hydrogen cyanide from some combustion products may impair cellular oxygen use. Symptoms overlap with other serious smoke-inhalation hazards; follow emergency medical protocols and obtain prompt medical evaluation rather than diagnosing by symptoms alone."
  }
];
for (const expected of correctedPPEV116) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch3"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
  }
}
console.log("PASS: v116 PPE targeted wording, answer, explanation in chapter and exam copies.");

const correctedPPEV117 = [
  {
    "stem": "Which hose connects the face piece on some SCBA models?",
    "context": "SCBA components",
    "prompt": "On an SCBA with a pressure reducer and a face-mounted regulator, what is the function of the regulator supply hose?",
    "correct": "Carry breathing air from the pressure reducer to the regulator",
    "why": "The supply hose carries air from the pressure reducer to the regulator. The SCBA regulates pressure and delivers breathable air through the facepiece. Hose and regulator arrangements vary by model."
  },
  {
    "stem": "In Skill Drill 3-1, where is the coat collar secured?",
    "context": "Skill Drill 3-1 and 3-2",
    "prompt": "During the structural turnout-clothing donning drill, what should be done with the coat's front collar closure?",
    "correct": "Raise the collar and fasten the designated closure",
    "why": "Secure the collar closure as designed so the coat and hood cooperate in protecting the neck. Follow the approved donning sequence for your department and equipment."
  },
  {
    "stem": "Which technique can help with a tight opening?",
    "context": "Limitations of SCBA",
    "prompt": "While practicing an approved restricted-passage SCBA technique under supervision, which action maintains respiratory protection?",
    "correct": "Use the approved pack-repositioning technique while keeping the facepiece sealed and breathing air connected",
    "why": "Restricted-passage techniques must be practiced under supervision with approved equipment. Maintain respiratory protection, air monitoring and crew orientation; follow department training and emergency procedures."
  },
  {
    "stem": "What is the first item donned?",
    "context": "Donning and doffing PPE",
    "prompt": "In a donning drill that starts by staging the protective hood around the neck, why is it left down temporarily?",
    "correct": "To keep the face clear for seating and checking the SCBA facepiece",
    "why": "The hood is staged down while the facepiece is fitted and checked. It is then positioned to cover exposed head and neck areas without interfering with the seal or vision, according to the approved sequence."
  },
  {
    "stem": "In Skill Drill 3-7, which straps are tightened first?",
    "context": "Skill Drill 3-7 face piece",
    "prompt": "In the specified five-point SCBA facepiece donning drill, which pair of straps is tightened before the temple and top straps?",
    "correct": "The lower pair",
    "why": "In this drill, the lower pair is adjusted first, followed by the temple pair and any top strap. Facepiece designs differ, so use the actual manufacturer's prescribed donning and seal-check method."
  },
  {
    "stem": "What is overhaul?",
    "context": "Agencies and key terms",
    "prompt": "After the main body of a structure fire has been brought under control, what is the purpose of overhaul?",
    "correct": "Find and extinguish remaining hidden or smoldering fire",
    "why": "Overhaul targets remaining fire to prevent rekindling. Work under incident command, maintain structural stability and preserve possible origin-and-cause evidence while exposing and extinguishing hidden fire."
  },
  {
    "stem": "What is a PASS device?",
    "context": "The structural ensemble",
    "prompt": "What triggers the full distress alarm on a properly operating firefighter PASS device?",
    "correct": "Prolonged lack of motion or manual emergency activation",
    "why": "A personal alert safety system detects prolonged inactivity and can also be activated manually to signal distress. It cannot diagnose an injury or know by itself whether the firefighter is trapped. Follow your equipment and department procedures."
  },
  {
    "stem": "Which NFPA standard covers protective clothing for wildland firefighting?",
    "context": "The structural ensemble",
    "prompt": "Which former standalone NFPA standard covered wildland and urban interface firefighting protective clothing before consolidation into NFPA 1950?",
    "correct": "NFPA 1977",
    "why": "NFPA 1977 was the standalone wildland and urban interface PPE standard; its last standalone edition was 2022. Its requirements were consolidated with other standards in NFPA 1950 (2025). Check the edition specified by your course and adopted locally."
  },
  {
    "stem": "In Skill Drill 3-12, what must you tell the firefighter at the end?",
    "context": "Skill Drill 3-12 changing for another",
    "prompt": "After an SCBA cylinder is replaced in a safe area using the approved procedure, which information is important to verify and communicate before the firefighter returns to duty?",
    "correct": "The installed cylinder's pressure and that the replacement and required checks are complete",
    "why": "Verify adequate cylinder pressure and proper equipment operation after the replacement, following the specific SCBA manufacturer's procedure and department requirements. Communicate readiness and pressure to the firefighter rather than assuming the new cylinder is full."
  },
  {
    "stem": "What does the regulator do?",
    "context": "SCBA components",
    "prompt": "In an open-circuit SCBA, what do the pressure reducer and breathing regulator together accomplish?",
    "correct": "Reduce cylinder pressure in stages and deliver breathing air according to the user's breathing demand",
    "why": "In a typical open-circuit pressure-demand SCBA, the reducer lowers cylinder pressure and the breathing regulator controls delivery to the facepiece. Different SCBA designs arrange these components differently; their function is distinct from the cylinder or warning system."
  },
  {
    "stem": "From what is the protective hood made?",
    "context": "The structural ensemble",
    "prompt": "Which property is essential for the material of a structural firefighting protective hood?",
    "correct": "Flame resistance appropriate for its intended protective use",
    "why": "A structural firefighting hood uses flame-resistant material to help protect exposed head and neck interfaces. Some certified hoods use multiple layers or particulate barriers; those construction details do not replace the need for appropriate thermal protection."
  }
];
for (const expected of correctedPPEV117) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch3"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
  }
}
console.log("PASS: v117 PPE targeted wording, answer, explanation in chapter and exam copies.");

const correctedPPEV118 = [
  {
    "stem": "In the over-the-head method, how is the SCBA laid out?",
    "context": "Skill Drill 3-5 over-the-head",
    "prompt": "In the specified over-the-head SCBA donning drill, how is the pack positioned before lifting it?",
    "correct": "Cylinder resting on the floor, backplate up and valve pointing away from the firefighter",
    "why": "The over-the-head drill starts with the SCBA cylinder resting on the ground, harness/backplate uppermost, valve directed away. The coat-method layout differs. Use the method approved for your equipment and department."
  },
  {
    "stem": "What is on the front of the protective coat?",
    "context": "The structural ensemble",
    "prompt": "What is the purpose of the overlapping storm flap on a structural turnout coat equipped with one?",
    "correct": "Cover the front closure and help protect the interface from heat and debris",
    "why": "The overlapping fabric flap protects the closure area when the coat is properly fastened. It is not an airtight seal or a substitute for the closures. Follow the garment's instructions."
  },
  {
    "stem": "What is a closed-circuit SCBA?",
    "context": "Types of respiratory protection",
    "prompt": "What distinguishes a closed-circuit SCBA from a conventional open-circuit SCBA?",
    "correct": "It recycles exhaled breathing gas after removing carbon dioxide and replenishing oxygen",
    "why": "A closed-circuit SCBA recirculates breathing gas, removes carbon dioxide and replenishes oxygen from an onboard source. Designs and use limitations vary; only use a device approved for the assigned hazard."
  },
  {
    "stem": "Which two gases are called the silent killers?",
    "context": "Respiratory hazards and smoke",
    "prompt": "Which pair of common combustion-generated chemical asphyxiants can interfere with oxygen transport in the blood or oxygen use by cells?",
    "correct": "Carbon monoxide and hydrogen cyanide",
    "why": "Carbon monoxide interferes with oxygen carriage in the blood, while hydrogen cyanide interferes with cellular oxygen use. Both are serious smoke-inhalation hazards. An atmosphere can be dangerous without obvious sensory warning; do not rely on smell or appearance."
  },
  {
    "stem": "In Skill Drill 3-7, in what direction are the straps pulled?",
    "context": "Skill Drill 3-7 face piece",
    "prompt": "In the specified SCBA facepiece donning drill, in which direction are the lower adjustment straps pulled?",
    "correct": "Straight back toward the rear of the head",
    "why": "The lower straps in this drill are tightened by pulling rearward instead of outward. The exact adjustment method depends on facepiece design; follow the manufacturer's instructions and complete the required seal check."
  },
  {
    "stem": "Why must each item of protective clothing overlap the next?",
    "context": "The structural ensemble",
    "prompt": "Why should compatible structural turnout garments overlap at interfaces such as the wrist, waist and ankle?",
    "correct": "To reduce exposed skin and gaps in protection as the firefighter moves",
    "why": "Proper overlap helps maintain coverage at the junction of adjacent garments, even during normal movement. It does not make structural gear impervious to gases, heat or contaminants. Inspect fit and compatibility according to the equipment instructions."
  },
  {
    "stem": "What is the order of the last three items doffed?",
    "context": "Donning and doffing PPE",
    "prompt": "In the specified clean-gear, turnout-clothing-only doffing practice drill, what are the last three items removed after the helmet?",
    "correct": "Coat, then pants and boots, then hood",
    "why": "This is the sequence in the specified clean-gear training drill. Post-incident contaminated-gear removal may require a different sequence that reduces skin contact, including approved overhead hood removal; retain required respiratory protection until removal is safe."
  },
  {
    "stem": "Are air-purifying respirators suitable for firefighting operations?",
    "context": "Types of respiratory protection",
    "prompt": "Is an air-purifying respirator an acceptable substitute for required positive-pressure SCBA during interior structural firefighting in an IDLH atmosphere?",
    "correct": "No, an air-purifying respirator does not provide an independent breathing-air supply",
    "why": "Interior structural firefighting and unknown or otherwise IDLH conditions require appropriate atmosphere-supplying respiratory protection. A filter cannot supply missing oxygen. Follow incident command, atmospheric assessment and applicable respiratory-protection rules."
  },
  {
    "stem": "Why does climbing stairs matter to air management?",
    "context": "Limitations of SCBA",
    "prompt": "Why should a firefighter allow for greater air consumption when assessing a route that requires climbing several flights of stairs?",
    "correct": "Climbing increases physical workload and may increase both breathing rate and time required",
    "why": "Stair climbing with PPE and equipment can require substantial exertion and increase breathing-air consumption. Monitor actual pressure and plan adequate air for travel, work and safe exit in accordance with department policy."
  },
  {
    "stem": "What is required of the two EOSTIs?",
    "context": "SCBA components",
    "prompt": "What is the safety benefit of independent low-air warning channels, such as an audible alarm and a visual heads-up display, on an SCBA?",
    "correct": "The wearer can receive a warning through more than one channel, reducing reliance on a single indicator",
    "why": "Redundant warning channels help alert the user to reduced breathing-air supply and reduce dependence on a single indicator. Verify all required alarms during equipment checks and follow air-management procedures; the warnings do not add breathing air."
  },
  {
    "stem": "What are the three layers of the protective coat?",
    "context": "The structural ensemble",
    "prompt": "Which three functional layers make up a typical structural firefighting turnout coat?",
    "correct": "Flame-resistant outer shell, moisture barrier and thermal barrier",
    "why": "The shell provides exterior protection, the moisture barrier helps resist liquid penetration, and the thermal barrier helps resist heat transfer. The layers work together as a certified garment system."
  },
  {
    "stem": "What do gloves protect the hands from?",
    "context": "The structural ensemble",
    "prompt": "Which combination of hazards are structural firefighting gloves specifically designed to help protect the hands against?",
    "correct": "Cuts, punctures and heat penetration",
    "why": "Certified structural gloves provide limited protection against heat and mechanical hazards including cuts, abrasion and puncture. They are not a substitute for specialized electrical, chemical, respiratory or rescue protection."
  },
  {
    "stem": "Why should structural firefighting equipment not be worn for wildland fires?",
    "context": "Specialized protective clothing",
    "prompt": "Why is PPE designed for wildland firefighting normally preferred over heavy structural turnout gear during extended wildland suppression?",
    "correct": "Heavy insulated structural gear can trap body heat and increase heat stress during prolonged exertion",
    "why": "Wildland PPE is selected for the assignment and conditions. Its design helps balance flame protection with heat dissipation during prolonged activity. Heavy structural gear can increase internal heat strain; follow applicable equipment requirements and incident-specific procedures."
  },
  {
    "stem": "When is fit testing performed?",
    "context": "Donning the SCBA",
    "prompt": "Under OSHA respiratory protection rules, when is fit testing required for a tight-fitting SCBA facepiece?",
    "correct": "Before initial use, at least annually, and when a different facepiece or relevant physical change requires retesting",
    "why": "Fit testing is required before initial use, at least annually and when changing the facepiece's make, model, size or style. Additional testing is required when a physical change may affect fit. A routine user seal check is not a substitute for fit testing."
  }
];
for (const expected of correctedPPEV118) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch3"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
  }
}
console.log("PASS: v118 PPE targeted wording, answer, explanation in chapter and exam copies.");

const correctedPPEV119 = [
  {
    "stem": "Which four things does structural firefighting protective clothing do?",
    "context": "The structural ensemble",
    "prompt": "Which statement best describes the protection provided by structural firefighting turnout clothing itself?",
    "correct": "It helps limit heat, flame, moisture and mechanical injury while providing body coverage",
    "why": "Structural turnout clothing helps protect against thermal exposure, liquid penetration and mechanical hazards such as cuts and abrasion. It does not supply breathing air, guarantee protection from falls, or substitute for hazard-specific protective equipment."
  },
  {
    "stem": "What pressure does the regulator maintain in the face piece?",
    "context": "SCBA components",
    "prompt": "In a properly functioning pressure-demand SCBA, what is the intended relationship of facepiece pressure to the surrounding atmosphere?",
    "correct": "The facepiece is maintained at positive pressure relative to the surrounding air",
    "why": "Pressure-demand SCBA delivers breathing air when inhalation reduces the positive pressure in the facepiece. The system is designed to maintain positive pressure under normal operating conditions, reducing inward leakage risk when fitted properly."
  },
  {
    "stem": "What straps does the SCBA harness have?",
    "context": "SCBA components",
    "prompt": "What are the primary wearer-restraint straps on a typical backpack-style structural firefighting SCBA harness?",
    "correct": "Two adjustable shoulder straps and a waist belt",
    "why": "A typical carrier uses adjustable shoulder straps and a waist belt to secure and distribute the equipment load. Some models add an optional chest strap; use the manufacturer's approved fit and adjustment procedure."
  },
  {
    "stem": "In the over-the-head method, what supports the extra weight during the lift?",
    "context": "Skill Drill 3-5 over-the-head",
    "prompt": "During the specified ground-to-back over-the-head SCBA donning drill, which lifting technique helps control the pack's weight?",
    "correct": "Bend the knees and use the legs to support the lift",
    "why": "In the instructor-supervised drill, use the legs and a controlled grasp to lift the pack. Maintain balance, work within your physical ability and follow the approved donning method."
  },
  {
    "stem": "What should you NOT do while in the apparatus?",
    "context": "Donning the SCBA",
    "prompt": "While riding in the enclosed cab of a moving fire apparatus in New Jersey, which action is appropriate?",
    "correct": "Remain seated and belted, with required turnout clothing donned before the apparatus moves",
    "why": "New Jersey firefighter safety rules require turnout clothing to be donned before the vehicle moves (with the specified driver exception), and personnel must remain properly restrained. Follow the department and apparatus instructions for helmet stowage and SCBA donning; complete remaining steps safely after stopping."
  },
  {
    "stem": "While already wearing structural firefighting turnout gear, how long should it take to don and activate an SCBA?",
    "context": "Donning the SCBA",
    "prompt": "In a firefighter practical drill using the 60-second SCBA-only benchmark, which task is being timed?",
    "correct": "Correctly donning and activating the SCBA after the required turnout clothing is already on",
    "why": "A 60-second SCBA-only drill assesses donning the SCBA from an already-dressed starting condition. Time limits differ between academies and skill sheets, so use the exact limit and completion criteria specified by your own JPR. Safety and correct steps take priority."
  },
  {
    "stem": "What are cyanide concentrations directly related to?",
    "context": "Respiratory hazards and smoke",
    "prompt": "Which statement best describes the danger of hydrogen cyanide exposure in fire smoke?",
    "correct": "Higher concentrations and longer exposures can increase the severity of poisoning",
    "why": "Hydrogen cyanide can impair cellular oxygen use and can cause severe poisoning. The concentration and duration of exposure matter; smoke appearance and a reading for a different gas do not establish the extent of cyanide exposure. Follow respiratory protection and emergency medical protocols."
  }
];
for (const expected of correctedPPEV119) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch3"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
  }
}
console.log("PASS: v119 PPE targeted wording, answer, explanation in chapter and exam copies.");

const correctedPPEV120 = [
  {
    "stem": "What kind of gloves are used for wildland firefighting?",
    "context": "Specialized protective clothing",
    "prompt": "Which gloves are appropriate examples of hand protection for wildland firefighting when approved for the assignment?",
    "correct": "Wildland firefighting gloves made of leather or a leather/flame-resistant material combination",
    "why": "Wildland firefighting hand protection must be suitable for the task and meet applicable requirements. NWCG lists leather or leather/flame-resistant combination gloves; the material alone does not establish that a particular glove is approved."
  },
  {
    "stem": "Which activities should firefighters be trained and accustomed to in full PPE?",
    "context": "Limitations of SCBA",
    "prompt": "Which group of activities is most representative of supervised physical SCBA confidence and air-management training in full PPE?",
    "correct": "Walking, climbing, lifting or carrying equipment, and crawling through restricted spaces",
    "why": "Firefighters practice representative fireground movements in full equipment to develop safe movement, familiarity and realistic air-management habits. Use an approved, supervised training evolution and monitor respiratory protection and air supply."
  },
  {
    "stem": "On what does smoke production depend?",
    "context": "Respiratory hazards and smoke",
    "prompt": "Which factors directly influence the composition and generation of smoke when a material burns?",
    "correct": "The fuel's chemical composition, combustion conditions and oxygen availability",
    "why": "Smoke characteristics depend on the fuel and how it undergoes thermal decomposition and combustion. Temperature and oxygen availability affect combustion products; compartment geometry and ventilation can also influence fire development and the resulting smoke."
  },
  {
    "stem": "Why do gloves matter so much?",
    "context": "The structural ensemble",
    "prompt": "Why do structural firefighting gloves need to balance protective performance with fit and dexterity?",
    "correct": "Firefighters must handle tools and equipment while reducing hand exposure to heat and mechanical hazards",
    "why": "Properly fitted certified gloves help protect the hands while allowing necessary gripping and tool handling. Glove materials and construction affect dexterity; the correct equipment must still be worn as required for the hazard."
  },
  {
    "stem": "What should be worn by responders working on a roadway?",
    "context": "Specialized protective clothing",
    "prompt": "For responders working in a roadway temporary traffic-control zone without direct exposure to flame, fire, heat or hazardous materials, what additional visibility protection is normally required?",
    "correct": "Appropriate high-visibility safety apparel, such as an approved public safety vest",
    "why": "High-visibility apparel helps motorists see responders in roadway traffic-control zones. MUTCD allows appropriate retroreflective turnout gear instead for responders directly exposed to flame, fire, heat or hazardous materials. Follow the incident's hazard assessment and applicable traffic-control requirements."
  }
];
for (const expected of correctedPPEV120) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch3"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
  }
}
console.log("PASS: v120 PPE targeted wording, answer, explanation in chapter and exam copies.");

const correctedPPEV121 = [
  {
    "stem": "Roughly how much can protective clothing and SCBA weigh together?",
    "context": "Limitations of SCBA",
    "prompt": "Why should a firefighter account for the combined weight of structural turnout clothing and SCBA when planning work and air management?",
    "correct": "The combined equipment can exceed 50 pounds, although actual weight varies, creating additional physical workload",
    "why": "Turnout clothing and SCBA add considerable weight, often approximately 50 pounds or more depending on the configuration. The load and the task affect exertion and breathing-air consumption; actual equipment weight varies."
  },
  {
    "stem": "What is an advantage of extrication coveralls or jumpsuits?",
    "context": "Specialized protective clothing",
    "prompt": "Compared with heavy structural turnout gear, what is a potential advantage of protective coveralls specifically designed for vehicle extrication?",
    "correct": "Reduced weight and improved freedom of movement for the intended rescue task",
    "why": "Purpose-designed technical rescue garments may be lighter and more flexible than structural turnout clothing. Select certified equipment for the assigned hazards; extrication clothing is not a substitute for structural firefighting or chemical protection when those hazards require it."
  },
  {
    "stem": "Which three gases are commonly present in smoke?",
    "context": "Respiratory hazards and smoke",
    "prompt": "Which additional toxic gas can be formed during thermal decomposition of certain chlorine-containing materials, in addition to other smoke hazards?",
    "correct": "Phosgene",
    "why": "Fire smoke varies with fuel and combustion conditions. Carbon monoxide and hydrogen cyanide can be important hazards; decomposition of chlorine-containing compounds can also produce substances such as phosgene. Do not assume every fire produces the same mixture or that any smoke is safe."
  },
  {
    "stem": "What kind of screwdriver is listed as additional personal equipment?",
    "context": "PPE and SCBA",
    "prompt": "What feature of a compact multi-bit screwdriver lets the user select different screw-driving tips without carrying a separate screwdriver for each tip?",
    "correct": "Interchangeable driver bits",
    "why": "A multi-bit screwdriver accepts interchangeable bits for different screw-drive shapes. Carry only department-approved tools that can be secured without interfering with PPE."
  }
];
for (const expected of correctedPPEV121) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch3"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
  }
}
console.log("PASS: v121 PPE targeted wording, answer, explanation in chapter and exam copies.");

// V122: a sling grip and protective hand placement are different concepts.
const webbingV122 = result.filter(x => x.stem === "What does the webbing sling support?" && x.context === "Emergency drags");
assert.deepEqual([...new Set(webbingV122.map(x=>x.chapter))].sort(), ["ch17","exam1"]);
for (const x of webbingV122) {
  assert.equal(x.prompt, "During a head-first webbing sling drag, which statement correctly distinguishes the sling’s grip from the rescuer’s protective hand placement?");
  assert.equal(x.correct, "The sling secures the upper body; the rescuer adjusts hand placement as needed to protect the victim’s head.");
  assert.equal(x.explanation, "The sling provides a secure hold on the upper body, including around the arms in this technique. The rescuer adjusts hand placement when needed to protect the victim’s head during movement. A secure sling grip does not by itself guarantee head, neck or spinal protection. Follow the approved rescue technique.");
  assert.equal(x.choices.filter(c=>c.isCorrect).length, 1);
  assert(x.choices.some(c=>!c.isCorrect && c.text === "The sling grips the shoulders and arms, so no additional head protection is needed."));
}
console.log("PASS: v122 webbing sling grip and head protection in chapter and FF1 exam copies.");


// V123: incident rehab questions must identify the context and have one defensible answer.
const rehabV123 = [
  {
    "stem": "What has the introduction of structured rehabilitation procedures done?",
    "context": "Purpose of rehabilitation",
    "copies": [
      "ch20",
      "exam1"
    ],
    "prompt": "What is a primary health and safety benefit of structured firefighter rehabilitation (rehab) during an emergency incident?",
    "answers": [
      "Helps reduce the risk of heat stress, exhaustion and related injuries",
      "Shortens the duration of every major incident",
      "Reduces the number of firefighters required at an incident",
      "Reduces the PPE required for hazardous operations"
    ],
    "why": "Incident rehab provides rest, recovery, hydration, temperature relief and appropriate medical evaluation to reduce the risk of exertion-related illness and injury. It does not automatically shorten incidents, reduce staffing or change required PPE."
  },
  {
    "stem": "What is the goal of rehabilitation?",
    "context": "Purpose of rehabilitation",
    "copies": [
      "ch20"
    ],
    "prompt": "What is the main purpose of providing recovery and evaluation before a firefighter is cleared to return to an operational assignment?",
    "answers": [
      "Allow the firefighter to recover and determine whether they can safely return to duty",
      "Automatically return the firefighter to duty after a fixed rest period",
      "Perform medical screening on everyone present regardless of their duties or condition",
      "Record each person's time on scene without assessing recovery"
    ],
    "why": "Rehab supports recovery and evaluation based on exertion, environmental conditions and medical needs. Responders are cleared for reassignment or released according to the applicable rehab procedures, not solely because a fixed time has elapsed."
  },
  {
    "stem": "What is rehabilitation a critical factor in?",
    "context": "Purpose of rehabilitation",
    "copies": [
      "ch20"
    ],
    "prompt": "During a prolonged fire incident, which responsibility does an established rehabilitation group directly support?",
    "answers": [
      "Monitoring and protecting the health and well-being of responders",
      "Selecting the fire attack strategy",
      "Setting the minimum staffing level for apparatus",
      "Setting a target time for incident termination"
    ],
    "why": "Rehabilitation is a responder health and safety function. Its role includes assessing, supporting and monitoring personnel during demanding operations. Incident tactics, staffing and incident duration are separate command responsibilities."
  },
  {
    "stem": "What does regular rehabilitation enable firefighters to do?",
    "context": "Purpose of rehabilitation",
    "copies": [
      "ch20"
    ],
    "prompt": "How does regular rehabilitation help sustain safe operations during a lengthy, physically demanding incident?",
    "answers": [
      "It supports safe crew rotation and recovery so personnel can work effectively when cleared",
      "It eliminates the need to rotate crews",
      "It increases the breathing-air capacity of SCBA cylinders",
      "It eliminates medical monitoring for fatigued firefighters"
    ],
    "why": "Regular rest and appropriate rehabilitation help manage fatigue during prolonged operations. Rotate or relieve crews through the command structure and return personnel to assignments only when appropriately cleared."
  },
  {
    "stem": "Which eight things does emergency incident rehabilitation include?",
    "context": "Purpose of rehabilitation",
    "copies": [
      "ch20"
    ],
    "prompt": "Which group of services represents the core functions of an emergency incident rehabilitation operation under New Jersey's firefighter rehabilitation guidance?",
    "answers": [
      "Rest, recovery, nourishment and hydration, medical evaluation or treatment, and personnel accountability",
      "Equipment repair, apparatus refueling, tactical planning and fire investigation",
      "Incident communications, ventilation, forcible entry and hose deployment",
      "Replacement of turnout gear and dispatch of additional suppression crews alone"
    ],
    "why": "New Jersey's incident rehabilitation guidance identifies recovery, rest, fluids and nourishment, medical evaluation and care, and tracking personnel as core functions. Other support tasks do not replace these health and safety functions."
  },
  {
    "stem": "Which seven things do firefighters require relief from or receive under risk-based rehabilitation?",
    "context": "Purpose of rehabilitation",
    "copies": [
      "ch20"
    ],
    "prompt": "How should a rehabilitation group respond to a crew that has completed strenuous work in cold weather?",
    "answers": [
      "Provide rest, rewarming as needed, hydration, nourishment and appropriate assessment or treatment",
      "Use active cooling for all crew members regardless of their condition",
      "Document the work period and release the crew without considering their condition",
      "Replace equipment and return the crew to duty without allowing recovery"
    ],
    "why": "Risk-based rehab considers physical exertion, weather exposure and individual condition. Rewarm or cool as appropriate and provide rest, hydration, nourishment and medical services when indicated."
  },
  {
    "stem": "What should be utilized when needed?",
    "context": "Rehabilitation",
    "copies": [
      "ch2",
      "exam1"
    ],
    "prompt": "During fireground operations, what should a firefighter do if fatigue or exertion makes a recovery break necessary?",
    "answers": [
      "Notify their supervisor and use the designated recycling or rehabilitation process as appropriate",
      "Stay on the hazardous assignment until the entire incident ends",
      "Return to an assignment without reporting their condition",
      "Use the canteen as a substitute for required rehabilitation"
    ],
    "why": "Firefighters should communicate fatigue or other conditions affecting safe performance and use the department's recovery or rehab process as directed. Supervisors arrange relief through the command structure; medical problems require appropriate assessment and care."
  }
];
for (const expected of rehabV123) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert.deepEqual([...new Set(copies.map(x=>x.chapter))].sort(),expected.copies.slice().sort(),expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt, expected.prompt);
    assert.equal(x.correct, expected.answers[0]);
    assert.equal(x.explanation, expected.why);
    assert.deepEqual(x.choices.map(c=>c.text).slice().sort().join("\n"),expected.answers.slice().sort().join("\n"));
    assert.equal(x.choices.filter(c=>c.isCorrect).length,1);
  }
}
console.log("PASS: v123 rehabilitation wording and answers in Chapter 2, Chapter 20 and FF1 exam copies.");

const correctedPPEV124 = [
  {
    "stem": "What is smoke?",
    "context": "Respiratory hazards and smoke",
    "prompt": "Which description best identifies fire smoke?",
    "correct": "An airborne mixture of gases, suspended solid particles and liquid droplets generated by burning or thermal decomposition",
    "choices": [
      "An airborne mixture of gases, suspended solid particles and liquid droplets generated by burning or thermal decomposition",
      "Only gases released before a material ignites",
      "Only soot that has already settled onto surfaces",
      "Heated air containing no products of burning or decomposition"
    ],
    "why": "Smoke can include gases, solid particles and suspended liquid droplets from combustion or thermal decomposition, mixed with surrounding air. A vapor is a gas, not a liquid droplet. The composition changes with the fuel and burning conditions."
  },
  {
    "stem": "What causes more fire deaths than burns?",
    "context": "Respiratory hazards and smoke",
    "prompt": "Why must firefighters treat smoke exposure as a serious life hazard even when a victim has no visible thermal burns?",
    "correct": "Inhaled toxic gases and particles can cause fatal injury without external burns",
    "choices": [
      "Inhaled toxic gases and particles can cause fatal injury without external burns",
      "Smoke is hazardous only when flames burn the skin",
      "Visible soot on clothing is required before inhalation can injure a person",
      "The absence of skin burns establishes that the atmosphere is safe"
    ],
    "why": "Smoke inhalation can kill without skin burns. USFA residential fire fatality studies distinguish smoke-only fatalities from thermal burns and combined injuries; toxic gases and particles can cause severe injury. Wear appropriate respiratory protection and follow medical response protocols."
  },
  {
    "stem": "What does the air saver or donning switch do?",
    "context": "SCBA components",
    "prompt": "What is the purpose of an SCBA regulator's air-saver or donning control, when equipped?",
    "correct": "To stop unnecessary airflow before the wearer begins breathing from the regulator",
    "choices": [
      "To stop unnecessary airflow before the wearer begins breathing from the regulator",
      "To automatically shut off breathing air at the low-air warning threshold",
      "To send unregulated high-pressure air directly to the facepiece",
      "To permanently reduce air delivery below the wearer's breathing demand"
    ],
    "why": "The control stops free airflow when the regulator is not being used for breathing. On a 3M Scott Air-Pak X3 Pro, inhalation initiates airflow and engaging the air-saver stops it. Activation differs across designs; follow the manual for the actual regulator."
  },
  {
    "stem": "According to the NFPA 1550 glossary definition used in this course, what is a rapid intervention crew or company?",
    "context": "SCBA components",
    "prompt": "What is the primary assignment of a rapid intervention crew or team (RIC/RIT) at a structural fire?",
    "correct": "Remain ready to assist or rescue firefighters who become lost, trapped, injured or otherwise in distress",
    "choices": [
      "Remain ready to assist or rescue firefighters who become lost, trapped, injured or otherwise in distress",
      "Initiate the routine interior fire attack as the first attack crew",
      "Conduct the routine primary civilian search as its assigned mission",
      "Operate the apparatus pump as its primary assignment"
    ],
    "why": "The RIC/RIT is assigned firefighter rescue and readiness, not ordinary suppression or civilian search. OSHA's two-in/two-out minimum for initial interior structural firefighting is distinct from the staffing and organization of a dedicated rapid intervention team. Follow applicable standards and department incident procedures."
  },
  {
    "stem": "What should you be aware of during an extrication?",
    "context": "Specialized protective clothing",
    "prompt": "During vehicle extrication involving an injured occupant, which hazard specifically calls for bloodborne-pathogen precautions and appropriate barrier PPE?",
    "correct": "Contact with blood or potentially infectious body fluids",
    "choices": [
      "Contact with blood or potentially infectious body fluids",
      "Ignition of spilled fuel",
      "Electrical contact with an energized vehicle component",
      "Failure of vehicle stabilization equipment"
    ],
    "why": "All four hazards can be relevant at a crash. Blood or potentially infectious fluids are the specific exposure addressed by infection-control precautions. Use suitable protective barriers in addition to PPE required for other scene hazards."
  },
  {
    "stem": "What else is checked before donning an SCBA?",
    "context": "Donning the SCBA",
    "prompt": "Which items should be included in a pre-use SCBA safety inspection to verify the emergency alarm, restraints and airflow controls?",
    "correct": "PASS alarm operation, harness and facepiece straps, and applicable valves",
    "choices": [
      "PASS alarm operation, harness and facepiece straps, and applicable valves",
      "Only the cylinder hydrostatic test date",
      "Only the helmet chin strap and hood position",
      "Only the battery indicator on the heads-up display"
    ],
    "why": "A complete inspection includes checking restraint straps for condition and function, pertinent valves and airflow, and the PASS alarm. Cylinder condition and pressure, other indicators, and the facepiece also require checks according to the manufacturer's procedure. Never use a unit that fails inspection."
  },
  {
    "stem": "How many EOSTIs is an SCBA required to have?",
    "context": "SCBA components",
    "prompt": "Under NFPA 1970 (2025), what is the minimum number of independent end-of-service-time indicators (EOSTIs) required for an open-circuit emergency-services SCBA?",
    "correct": "Two",
    "choices": [
      "Two",
      "One",
      "Three",
      "Four"
    ],
    "why": "NFPA 1970 (2025) section 17.2.1 calls for at least two independent EOSTIs. They warn of diminished air supply. Follow air-management procedures and do not plan to remain in the hazard area until the warning sounds."
  },
  {
    "stem": "Where is the drag rescue device located?",
    "context": "The structural ensemble",
    "prompt": "On a conventional structural turnout coat equipped with a drag rescue device (DRD), where would a rescuer normally locate its external access handle?",
    "correct": "At the upper back near or just below the collar",
    "choices": [
      "At the upper back near or just below the collar",
      "On the waist belt of the SCBA harness",
      "On the remote pressure gauge",
      "Inside the front chest pocket"
    ],
    "why": "A conventional coat DRD has a pull handle in the rear collar or upper back area. The webbing assembly is integrated into the coat; access placement varies by design. Know and inspect the DRD on your own department-issued coat."
  },
  {
    "stem": "With what is carbon monoxide toxicity consistent?",
    "context": "Respiratory hazards",
    "prompt": "Which physiological problem is central to carbon monoxide poisoning following smoke exposure?",
    "correct": "Impaired delivery and use of oxygen by body tissues (hypoxia)",
    "choices": [
      "Impaired delivery and use of oxygen by body tissues (hypoxia)",
      "Excess body temperature as the defining effect",
      "Loss of body water as the defining effect",
      "Low body temperature as the defining effect"
    ],
    "why": "Carbon monoxide impairs oxygen transport and cellular oxygen use. It may cause headache, dizziness, nausea, confusion and severe neurological or cardiac effects. Symptoms alone cannot establish the diagnosis; seek qualified medical assessment."
  },
  {
    "stem": "Why are smoke particles so dangerous?",
    "context": "Respiratory hazards and smoke",
    "prompt": "Why can very fine particles in fire smoke injure the respiratory system?",
    "correct": "They can penetrate deep into the lungs, where they may damage tissue",
    "choices": [
      "They can penetrate deep into the lungs, where they may damage tissue",
      "All smoke particles are electrically charged and disrupt nerve signals",
      "All smoke particles injure only by burning the skin",
      "They remove every molecule of oxygen from the airway"
    ],
    "why": "Fine smoke particles can enter the lower respiratory tract and some may reach the bloodstream. Particle size, chemical composition and exposure affect harm. Combustion gases may also be hazardous."
  },
  {
    "stem": "What makes smoke visible?",
    "context": "Respiratory hazards and smoke",
    "prompt": "What commonly makes a smoke plume visible to the eye?",
    "correct": "Suspended soot and other solid particles or liquid droplets that absorb or scatter light",
    "choices": [
      "Suspended soot and other solid particles or liquid droplets that absorb or scatter light",
      "Colorless oxygen molecules alone",
      "A pressure reading inside an SCBA cylinder",
      "Pure, invisible water vapor with no condensed droplets or particles"
    ],
    "why": "Fine particles and droplets may scatter or absorb light, making smoke visible. Soot is a common example. Some hazardous gases are invisible, so clear air is not automatically safe."
  },
  {
    "stem": "What are smoke particles made of?",
    "context": "Respiratory hazards and smoke",
    "prompt": "Which mixture describes the particulate component of fire smoke?",
    "correct": "Solid particles and suspended liquid droplets produced during heating or burning of materials",
    "choices": [
      "Solid particles and suspended liquid droplets produced during heating or burning of materials",
      "Only completely unburned fuel in large pieces",
      "Only carbon formed by complete combustion",
      "Only invisible gases with no particles or droplets"
    ],
    "why": "Smoke particulate matter can include soot, ash and liquid aerosol generated by combustion or thermal decomposition. Its makeup depends on the material and fire conditions. The gaseous portion is distinct from the particulate portion."
  },
  {
    "stem": "What provides eye protection on the helmet?",
    "context": "The structural ensemble",
    "prompt": "On a structural firefighting helmet equipped with a flip-down face shield, what is the shield's primary role?",
    "correct": "Provide additional face and eye protection against hazards such as debris and heat",
    "choices": [
      "Provide additional face and eye protection against hazards such as debris and heat",
      "Absorb the main impact energy inside the helmet shell",
      "Adjust the fit of the internal suspension",
      "Secure the helmet to the wearer's head"
    ],
    "why": "A helmet face shield provides supplemental protection to the face and eyes. It is not a substitute for appropriate primary eye protection when needed or an approved SCBA facepiece in hazardous breathing atmospheres."
  },
  {
    "stem": "What does practice improve besides skill?",
    "context": "Limitations of SCBA",
    "prompt": "What can repeated SCBA air-management practice under controlled conditions help a firefighter learn?",
    "correct": "Their personal air-consumption rate under different workloads",
    "choices": [
      "Their personal air-consumption rate under different workloads",
      "How to increase a cylinder's rated air capacity by training",
      "How to bypass the regulator during routine work",
      "How to disable the low-air warning to extend a work period"
    ],
    "why": "Practice helps firefighters understand personal air-use patterns and improve efficiency. Workload, fitness, training and stress affect actual air consumption. Track remaining air and exit according to department air-management procedures."
  },
  {
    "stem": "In Skill Drill 3-7, which straps are tightened last?",
    "context": "Skill Drill 3-7 face piece",
    "prompt": "If the facepiece manufacturer specifies tightening bottom straps first and temple straps next, which remaining straps are tightened last?",
    "correct": "The additional top straps",
    "choices": [
      "The additional top straps",
      "The lowest pair",
      "The temple straps",
      "The helmet chin strap"
    ],
    "why": "In Skill Drill 3-7, the lowest pair is tightened first, then temple straps when present, then additional top straps when present. Follow the actual facepiece manufacturer's fitting and seal-check procedure."
  },
  {
    "stem": "In Skill Drill 3-2, how is the helmet removed?",
    "context": "Skill Drill 3-1 and 3-2",
    "prompt": "After reaching a safe doffing area, how should a structural firefighting helmet be removed?",
    "correct": "Release the chin strap, then lift off the helmet",
    "choices": [
      "Release the chin strap, then lift off the helmet",
      "Lift off the helmet while its chin strap remains fastened",
      "Remove the internal suspension before lifting the helmet",
      "Ask another member to pull the helmet off while it is fastened"
    ],
    "why": "Skill Drill 3-2 specifies releasing the chin strap before removing the helmet. Doff in a safe environment following contamination-control and department procedures."
  },
  {
    "stem": "Which of these causes a face piece leak?",
    "context": "SCBA components",
    "prompt": "Which condition directly interferes with the sealing surface of a tight-fitting SCBA facepiece?",
    "correct": "Facial hair crossing the facepiece seal",
    "choices": [
      "Facial hair crossing the facepiece seal",
      "A compatible regulator designed to be mounted away from the facepiece",
      "A correctly installed nose cup",
      "An intact approved facepiece lens"
    ],
    "why": "Hair between the face and sealing surface, or hair that interferes with a valve, can prevent a reliable seal. OSHA also requires a user seal check each time a tight-fitting respirator is donned; follow the manufacturer's approved procedure."
  },
  {
    "stem": "What is the benefit of better physical conditioning?",
    "context": "Limitations of SCBA",
    "prompt": "For a comparable physical task, how may improved physical conditioning affect a firefighter's SCBA air use?",
    "correct": "It can help perform work more efficiently and manage air consumption",
    "choices": [
      "It can help perform work more efficiently and manage air consumption",
      "It increases the cylinder's rated air capacity",
      "It changes the SCBA into an unlimited external air supply",
      "It eliminates the need to monitor cylinder pressure"
    ],
    "why": "Fitness may influence exertion and breathing-air consumption along with workload, stress and training. It does not guarantee a particular cylinder duration. Continue monitoring pressure and follow air-management and exit procedures."
  },
  {
    "stem": "What kind of helmet is used for wildland firefighting?",
    "context": "Specialized protective clothing",
    "prompt": "Which helmet is an example of appropriate head protection specifically designed for wildland firefighting?",
    "correct": "A certified wildland helmet with a high-heat-resistant thermoplastic shell",
    "choices": [
      "A certified wildland helmet with a high-heat-resistant thermoplastic shell",
      "A construction hard hat without wildland firefighting certification",
      "A structural helmet altered by removing required protective components",
      "A lightweight climbing helmet not evaluated for wildland fire hazards"
    ],
    "why": "Certified wildland helmets may use heat-resistant engineered thermoplastic designed for the intended hazards, such as the Bullard Wildfire series. This is not ordinary plastic; other certified materials and designs also exist. Use the department-approved helmet for the assignment."
  },
  {
    "stem": "How closely should the remote pressure gauge and the cylinder gauge agree?",
    "context": "Donning the SCBA",
    "prompt": "During a pre-use inspection of a 3M Scott Air-Pak X3 Pro SCBA, what is the maximum permitted percentage difference between the remote gauge reading and the cylinder gauge reading?",
    "correct": "10 percent",
    "choices": [
      "10 percent",
      "25 percent",
      "0 percent (the readings must match exactly)",
      "50 percent"
    ],
    "why": "The 3M Scott Air-Pak X3 Pro pre-use inspection specifies a 10 percent tolerance. Follow the required tolerance and inspection criteria for the department's actual SCBA; remove equipment that fails prescribed checks from service."
  },
  {
    "stem": "Through what does air pass as it leaves the cylinder in an open-circuit SCBA?",
    "context": "SCBA components",
    "prompt": "In a typical two-stage open-circuit SCBA, which path supplies reduced-pressure breathing air to the wearer?",
    "correct": "Cylinder valve to pressure reducer, then demand regulator and facepiece",
    "choices": [
      "Cylinder valve to pressure reducer, then demand regulator and facepiece",
      "Demand regulator to cylinder valve, then directly to ambient air",
      "Exhalation valve to high-pressure cylinder, then the facepiece",
      "Purge control directly to the facepiece at full cylinder pressure"
    ],
    "why": "Compressed air leaves the cylinder through its valve, is reduced by the first-stage pressure reducer, and is delivered through the demand regulator to the facepiece. Exact placement of hoses and connections varies by design. Exhaled air is discharged to the atmosphere."
  },
  {
    "stem": "What is used in the treatment of smoke inhalation?",
    "context": "Respiratory hazards",
    "prompt": "After enclosed-space fire smoke exposure, which suspected toxic exposure may lead qualified medical personnel to administer hydroxocobalamin under medical protocols?",
    "correct": "Cyanide poisoning",
    "choices": [
      "Cyanide poisoning",
      "Carbon monoxide poisoning alone",
      "Simple dehydration without toxic exposure",
      "Minor isolated thermal skin injury"
    ],
    "why": "Hydroxocobalamin is indicated for known or suspected cyanide poisoning. Not every smoke-exposed patient has cyanide poisoning. Emergency medical evaluation and appropriate airway, oxygen and supportive care are important; medication decisions belong to authorized clinicians following protocol."
  }
];
for (const expected of correctedPPEV124) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch3"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
    assert.equal(x.choices.map(c=>c.text).slice().sort().join("\n"),expected.choices.slice().sort().join("\n"));
    assert.equal(x.choices.filter(c=>c.isCorrect).length,1);
  }
}
console.log("PASS: v124 PPE, SCBA, respiratory hazards: 22 distinct corrections and chapter/exam parity.");

const correctedPPEV125 = [
  {
    "stem": "Which six items of protective clothing make up the ensemble?",
    "context": "The structural ensemble",
    "prompt": "Which group lists the six basic structural firefighting protective clothing items, apart from respiratory protection?",
    "correct": "Helmet, hood, coat, pants, boots and gloves",
    "choices": [
      "Helmet, hood, coat, pants, boots and gloves",
      "Helmet, hood, coat, pants, boots and goggles",
      "Helmet, facepiece, coat, pants, boots and SCBA harness",
      "Helmet, hood, high-visibility vest, pants, boots and gloves"
    ],
    "why": "The basic protective clothing includes head, hood, torso, leg, foot and hand protection. SCBA and its facepiece provide separate respiratory protection; use the complete required ensemble for the hazard."
  },
  {
    "stem": "Why can face pieces fail?",
    "context": "Limitations of SCBA",
    "prompt": "Which exposure can directly cause thermal damage to an SCBA facepiece lens during interior firefighting?",
    "correct": "Intense heat exposure",
    "choices": [
      "Intense heat exposure",
      "Routine rinsing with clean water",
      "Normal supported cylinder weight",
      "A gradual decrease in cylinder air pressure during use"
    ],
    "why": "SCBA facepiece lenses can deform or fail after sufficiently severe heat exposure. The equipment has limits even when it is functioning normally; follow training, monitor conditions and leave hazardous conditions as directed."
  },
  {
    "stem": "What is a drag rescue device?",
    "context": "The structural ensemble",
    "prompt": "What is the purpose of the drag rescue device (DRD) built into structural turnout coats that include one?",
    "correct": "To provide a rescuer a webbing grip designed to drag an incapacitated firefighter",
    "choices": [
      "To provide a rescuer a webbing grip designed to drag an incapacitated firefighter",
      "To attach a firefighter to a ladder for work positioning",
      "To store a rope for emergency self-escape",
      "To connect the SCBA to a breathing air supply"
    ],
    "why": "The DRD is an integrated rescue webbing system, commonly accessed near the upper back of the coat. Its hand loop is used as specified in training to assist a horizontal drag. It is not a generic lifting or anchoring system."
  },
  {
    "stem": "Which senses does wearing an SCBA limit?",
    "context": "Limitations of SCBA",
    "prompt": "Why must a firefighter use approved atmospheric monitoring rather than smell to determine whether the air is safe to breathe?",
    "correct": "Dangerous contaminants such as carbon monoxide may be present without a detectable odor",
    "choices": [
      "Dangerous contaminants such as carbon monoxide may be present without a detectable odor",
      "Every hazardous gas produces a reliable odor before it reaches a dangerous concentration",
      "A firefighter can identify the oxygen concentration by smelling the atmosphere",
      "A clear view of the room confirms the absence of respiratory hazards"
    ],
    "why": "Human senses cannot establish a safe breathing atmosphere. Carbon monoxide has no odor or color, and other atmospheric hazards may not be obvious. Keep required respiratory protection until clearance using approved monitoring and department procedures."
  },
  {
    "stem": "In Skill Drill 3-12, what is the first step?",
    "context": "Skill Drill 3-12 changing for another",
    "prompt": "Before removing an SCBA facepiece to exchange the apparatus for another unit, what condition must be established?",
    "correct": "The firefighter is in a confirmed safe breathing atmosphere and follows the approved changeover procedure",
    "choices": [
      "The firefighter is in a confirmed safe breathing atmosphere and follows the approved changeover procedure",
      "The original cylinder has reached its low-air alarm while the firefighter remains in the hazard area",
      "The replacement cylinder is nearby, regardless of surrounding air conditions",
      "The firefighter has a partner present but the breathing atmosphere is unknown"
    ],
    "why": "Routine equipment exchange and removal of respiratory protection must take place in a safe breathing atmosphere in accordance with department and equipment procedures. Do not interrupt respiratory protection while in an IDLH environment."
  },
  {
    "stem": "What PPE should be worn when performing a vehicle extrication?",
    "context": "Specialized protective clothing",
    "prompt": "A vehicle crash presents a credible fire hazard and command assigns a crew to standby fire suppression. Which PPE is appropriate for the fire-protection assignment?",
    "correct": "Structural firefighting PPE and SCBA as required by the hazards and command",
    "choices": [
      "Structural firefighting PPE and SCBA as required by the hazards and command",
      "Wildland PPE only, because vehicle fires occur outdoors",
      "Medical gloves and safety glasses only",
      "A work uniform with no additional protective clothing"
    ],
    "why": "Select PPE for the hazards and assignment. A fire-protection crew may be assigned structural turnout gear and SCBA, while technical extrication PPE and additional eye, hand and infection protection depend on the incident and department procedures."
  },
  {
    "stem": "What should you take with you when exiting the apparatus?",
    "context": "Donning the SCBA",
    "prompt": "After exiting apparatus wearing a seat-mounted SCBA, which detached component must be available for completing respiratory protection before entry?",
    "correct": "The SCBA facepiece",
    "choices": [
      "The SCBA facepiece",
      "A spare cylinder from the compartment",
      "The apparatus SCBA mounting bracket",
      "The SCBA storage case"
    ],
    "why": "A compatible facepiece is essential for the SCBA to protect the wearer. Complete donning, confirm seal, supply and required protective equipment according to the manufacturer's and department's procedures before entering a hazardous atmosphere."
  },
  {
    "stem": "How many polycyclic aromatic hydrocarbons are there?",
    "context": "Respiratory hazards and smoke",
    "prompt": "Which description correctly explains what polycyclic aromatic hydrocarbons (PAHs) are in fireground contamination?",
    "correct": "A family of carbon-and-hydrogen compounds that can be produced by incomplete burning of organic materials",
    "choices": [
      "A family of carbon-and-hydrogen compounds that can be produced by incomplete burning of organic materials",
      "A family of compressed breathing gases stored in SCBA cylinders",
      "A group of inorganic salts used only as extinguishing agents",
      "A single pure gas produced only by complete combustion"
    ],
    "why": "PAHs are a large family of compounds that can occur as mixtures in soot and other combustion products. They can be generated when organic materials burn incompletely. The exact number of possible compounds is not a useful exposure criterion."
  },
  {
    "stem": "What valve does the face piece have?",
    "context": "SCBA components",
    "prompt": "On open-circuit SCBA, which valve function permits exhaled air to leave the breathing system?",
    "correct": "The exhalation valve",
    "choices": [
      "The exhalation valve",
      "The cylinder shutoff valve",
      "The regulator bypass control",
      "The high-pressure cylinder relief device"
    ],
    "why": "An open-circuit SCBA releases exhaled air from the breathing system. The exhalation valve may be located in the facepiece or regulator assembly depending on model; it must function as designed. Follow the manufacturer's inspection instructions."
  },
  {
    "stem": "Which NFPA 1010 sections cover the types of respiratory protection?",
    "context": "Types of respiratory protection",
    "prompt": "For interior structural firefighting in an IDLH atmosphere, which respiratory protection is appropriate for a firefighter assigned to enter?",
    "correct": "A NIOSH-approved full-facepiece pressure-demand SCBA suitable for the operation",
    "choices": [
      "A NIOSH-approved full-facepiece pressure-demand SCBA suitable for the operation",
      "An ordinary dust mask",
      "An air-purifying half-mask with an organic vapor cartridge",
      "A standard powered air-purifying respirator"
    ],
    "why": "Interior structural firefighting requires the approved SCBA specified by the respiratory-protection program; particulate or vapor filters do not supply breathing air and cannot substitute for SCBA in IDLH conditions. Follow applicable state and department requirements."
  },
  {
    "stem": "What might a crew member be instructed to do at an extrication?",
    "context": "Specialized protective clothing",
    "prompt": "During a vehicle entrapment incident with a potential fire hazard, command assigns a dedicated fire-protection member. What readiness is consistent with that specific assignment?",
    "correct": "Be equipped with required turnout PPE and SCBA and be ready to operate a charged hoseline as directed",
    "choices": [
      "Be equipped with required turnout PPE and SCBA and be ready to operate a charged hoseline as directed",
      "Begin cutting without coordinating with the rescue crew",
      "Take over patient care without coordinating with command",
      "Leave the assigned fire-protection position to retrieve unrelated tools"
    ],
    "why": "Command may assign fire-suppression protection, including a hoseline and firefighters equipped for the anticipated hazard. That assignment supports the rescue team; other personnel manage stabilization, access, patient care and other tasks."
  },
  {
    "stem": "What does an emergency breathing safety system allow?",
    "context": "SCBA components",
    "prompt": "What is the purpose of an approved emergency breathing safety system (EBSS) on compatible SCBA?",
    "correct": "To provide emergency breathing-air support through compatible, approved connections",
    "choices": [
      "To provide emergency breathing-air support through compatible, approved connections",
      "To refill a cylinder from an ordinary building compressed-air outlet",
      "To replace a facepiece by passing one mask back and forth",
      "To attach the SCBA to a rope for hauling a firefighter"
    ],
    "why": "An EBSS supports emergency air sharing between compatible SCBA using manufacturer-approved equipment and trained procedures. It is intended for emergency situations, not routine extension of work time or sharing a single facepiece. Equipment limitations and emergency procedures must be followed."
  },
  {
    "stem": "What must you confirm before entering a hazardous environment?",
    "context": "Donning the SCBA",
    "prompt": "Which set of checks must be completed before entering a hazardous atmosphere with a donned SCBA?",
    "correct": "Adequate breathing air, proper facepiece seal and operation of the PASS device",
    "choices": [
      "Adequate breathing air, proper facepiece seal and operation of the PASS device",
      "Only the availability of a spare cylinder outside",
      "Only the annual fit-test record, without checking the seal after donning",
      "Only the cylinder's manufacture date, without checking available air"
    ],
    "why": "Before entry, verify usable breathing air, a properly sealed facepiece, and required functional and safety checks including active PASS. The user seal check does not replace formal fit testing, and these checks do not replace the complete equipment inspection."
  },
  {
    "stem": "How many major parts does an SCBA have?",
    "context": "SCBA components",
    "prompt": "Which group identifies four basic functional assemblies of an open-circuit SCBA?",
    "correct": "Carrying harness, air cylinder, regulator assembly and facepiece assembly",
    "choices": [
      "Carrying harness, air cylinder, regulator assembly and facepiece assembly",
      "Turnout coat, air cylinder, gloves and helmet",
      "Facepiece, radio, thermal imager and hose nozzle",
      "Air cylinder, ladder, lifeline and helmet"
    ],
    "why": "The carrying assembly supports the cylinder; the cylinder stores breathing air, the regulator system delivers air, and the facepiece provides the sealed breathing interface. Specific models also include alarms, sensors, valves, hoses and other equipment."
  },
  {
    "stem": "What is a closed-circuit SCBA also called?",
    "context": "Types of respiratory protection",
    "prompt": "Which name describes closed-circuit SCBA that removes carbon dioxide and replenishes oxygen in exhaled gas?",
    "correct": "A rebreather",
    "choices": [
      "A rebreather",
      "An open-circuit SCBA",
      "An air-purifying respirator",
      "An airline-only respirator"
    ],
    "why": "Closed-circuit SCBA recycles exhaled gas by removing carbon dioxide and restoring consumed oxygen. Open-circuit SCBA releases exhaled gas to the atmosphere. Both are atmosphere-supplying respirators, so that broader category is not a distinct alternative."
  },
  {
    "stem": "Which breathing technique involves a short breath, holding it, another short breath, then a long exhale?",
    "context": "Limitations of SCBA",
    "prompt": "Which statement about SCBA breathing-air management is most appropriate for normal firefighting work?",
    "correct": "Monitor consumption and plan to leave the hazardous atmosphere before emergency reserve air is needed",
    "choices": [
      "Monitor consumption and plan to leave the hazardous atmosphere before emergency reserve air is needed",
      "Use the low-air alarm as the normal signal to begin leaving",
      "Assume the rated cylinder duration is always the time available for work",
      "Make breath-holding a substitute for monitoring air and planning egress"
    ],
    "why": "Air consumption varies with workload, stress, fitness and other factors. Plan egress with an emergency reserve, monitor air and coordinate with the crew. Breathing techniques taught for emergency survival are not a substitute for routine air management or trained emergency procedures."
  },
  {
    "stem": "How many layers does the protective coat have?",
    "context": "The structural ensemble",
    "prompt": "What are the three basic protective layers in a conventional structural turnout coat?",
    "correct": "Outer shell, moisture barrier and thermal barrier",
    "choices": [
      "Outer shell, moisture barrier and thermal barrier",
      "Outer shell, helmet liner and reflective trim",
      "Moisture barrier, SCBA harness and radio pocket",
      "Thermal barrier, boot sole and glove liner"
    ],
    "why": "The outer shell provides the external protective layer; the moisture and thermal barriers form the inner protective system. Design, materials and construction vary, and all required components must be assembled and used as specified."
  },
  {
    "stem": "What should wildland boots provide?",
    "context": "Specialized protective clothing",
    "prompt": "Which characteristics are important in wildland firefighting footwear for moving across rough ground and hot surfaces?",
    "correct": "Secure fit, ankle support, suitable heat-resistant traction soles and protection from ground hazards",
    "choices": [
      "Secure fit, ankle support, suitable heat-resistant traction soles and protection from ground hazards",
      "A smooth sole with minimal grip",
      "A lightweight open-sided shoe to maximize ventilation",
      "A soft sole that melts easily when exposed to heat"
    ],
    "why": "Wildland firefighting footwear must meet the agency's applicable requirements and provide appropriate traction, support and protection from ground hazards. NWCG training specifies melt-resistant lug soles for applicable boots; use footwear approved for the assignment."
  },
  {
    "stem": "How tight should the SCBA harness be?",
    "context": "SCBA components",
    "prompt": "How should the shoulder straps and waist belt be adjusted when fitting an SCBA carrying harness?",
    "correct": "Secure the waist belt and adjust the shoulder straps to a snug, stable fit according to the equipment instructions",
    "choices": [
      "Secure the waist belt and adjust the shoulder straps to a snug, stable fit according to the equipment instructions",
      "Pull every strap as tight as physically possible",
      "Leave the waist belt unfastened so that the unit can be removed without release",
      "Leave enough slack for the cylinder and frame to shift freely"
    ],
    "why": "A properly adjusted harness is secure and stable without unnecessary restriction. Follow the specific donning sequence and adjustment instructions for the model; check fit and all connections before entry."
  }
];
for (const expected of correctedPPEV125) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch3"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
    assert.equal(x.choices.map(c=>c.text).slice().sort().join("\n"),expected.choices.slice().sort().join("\n"));
    assert.equal(x.choices.filter(c=>c.isCorrect).length,1);
  }
}
console.log("PASS: v125 PPE, SCBA, respiratory hazards: 19 distinct corrections and chapter/exam parity.");

const correctedPPEV126 = [
  {
    "stem": "In the coat method, what must you be mindful of while swinging the SCBA?",
    "context": "Skill Drill 3-6 coat method",
    "prompt": "When lifting and positioning an SCBA using the coat-method drill, what should you check before swinging the unit onto your shoulder?",
    "correct": "Clearance from nearby people and objects",
    "choices": [
      "Clearance from nearby people and objects",
      "Whether the waist belt has already been fully tightened around the body",
      "Whether the facepiece lens has been covered with a cloth",
      "Whether the cylinder has been released from its retention system"
    ],
    "why": "The SCBA is a substantial load. Ensure adequate clearance so the pack does not strike people or nearby objects during the movement. Follow the approved donning technique and maintain control of the pack."
  },
  {
    "stem": "What is not permitted in the face piece seal area?",
    "context": "Donning the SCBA",
    "prompt": "Which condition involving facial hair is prohibited when using a tight-fitting SCBA facepiece?",
    "correct": "Hair that lies between the sealing surface and the face or interferes with valve operation",
    "choices": [
      "Hair that lies between the sealing surface and the face or interferes with valve operation",
      "Hair elsewhere on the head that does not interfere with the seal or valve",
      "A correctly installed manufacturer-approved nose cup",
      "An intact exhalation valve that operates correctly"
    ],
    "why": "Facial hair must not interfere with the facepiece seal or valves. Other items, including a hood or eyewear, also must not interfere with the seal. Perform the required user seal check every time the respirator is donned."
  },
  {
    "stem": "In Skill Drill 3-10, how is the air cylinder valve closed?",
    "context": "Skill Drill 3-10 operational inspection",
    "prompt": "During a routine operational SCBA inspection, how do you shut off the cylinder supply on an SCBA equipped with a rotary cylinder valve?",
    "correct": "Close the cylinder valve using its handwheel as specified by the manufacturer",
    "choices": [
      "Close the cylinder valve using its handwheel as specified by the manufacturer",
      "Press the regulator air-saver switch instead of closing the cylinder valve",
      "Release the cylinder retention latch while the unit remains pressurized",
      "Use the purge control as a substitute for closing the cylinder valve"
    ],
    "why": "The cylinder valve controls the cylinder's supply. Close it according to the unit's instructions and follow the approved depressurization procedure before disconnecting components. The air-saver switch and purge control have different functions."
  },
  {
    "stem": "In Skill Drill 3-10, which two displays are checked for proper operation?",
    "context": "Skill Drill 3-10 operational inspection",
    "prompt": "During SCBA operational inspection, which pair checks the wearer-facing air-status display and the warning for inadequate electronic battery power?",
    "correct": "Heads-up display and low-battery indicator",
    "choices": [
      "Heads-up display and low-battery indicator",
      "Cylinder gauge and remote pressure gauge",
      "Low-air alarm and cylinder retention latch",
      "Purge control and facepiece straps"
    ],
    "why": "On equipment with these features, verify the heads-up display and battery warning operation during the manufacturer's functional check. Also check pressure gauges, low-air alarm, PASS and other required functions; they are not excluded."
  },
  {
    "stem": "Why is proper training important when refilling cylinders?",
    "context": "SCBA inspection and maintenance",
    "prompt": "Why must an SCBA fill station be operated only by personnel trained on that system?",
    "correct": "Incorrect handling of high-pressure breathing-air cylinders can cause serious injury if equipment fails",
    "choices": [
      "Incorrect handling of high-pressure breathing-air cylinders can cause serious injury if equipment fails",
      "A successful annual facepiece fit test qualifies the wearer to operate any fill station",
      "The automatic fill controls eliminate the need for operator inspection or training",
      "Matching the connector and cylinder color establishes that a cylinder is safe to refill"
    ],
    "why": "The stored energy in a high-pressure cylinder makes cylinder failure dangerous. Training includes prefill inspection, approved breathing-air quality, safe fill-station operation, manufacturer instructions and recordkeeping. Do not fill damaged, out-of-test or otherwise unsuitable cylinders."
  },
  {
    "stem": "In Skill Drill 3-13, what three items go on the fill record form?",
    "context": "Skill Drill 3-13 refilling",
    "prompt": "Why is completing required fill-station records important when an SCBA cylinder is refilled?",
    "correct": "It documents cylinder/fill activity for accountability and helps verify the department's required checks",
    "choices": [
      "It documents cylinder/fill activity for accountability and helps verify the department's required checks",
      "It makes inspection of the cylinder unnecessary",
      "It allows the operator to ignore the cylinder's required test interval",
      "It replaces fill-station training and manufacturer instructions"
    ],
    "why": "The NJ model respiratory protection program includes recordkeeping in fill-station training. Complete the department's required records accurately; specific form fields may vary. The records do not replace cylinder inspection or safe filling procedures."
  },
  {
    "stem": "What must a firefighter working alone do to replace an air cylinder?",
    "context": "SCBA inspection and maintenance",
    "prompt": "For the routine cylinder-replacement drill performed by one firefighter on a confirmed safe work surface, how should the SCBA be positioned before the cylinder is changed?",
    "correct": "Remove the carrying harness from the body and set it securely on a suitable floor or bench",
    "choices": [
      "Remove the carrying harness from the body and set it securely on a suitable floor or bench",
      "Keep the SCBA on the body and remove the pressurized cylinder",
      "Suspend the SCBA from a loose shoulder strap",
      "Use the emergency air-sharing system as a routine cylinder-change method"
    ],
    "why": "This drill places the SCBA on a stable work surface before the approved cylinder replacement. Perform routine cylinder changes outside hazardous atmospheres, using the manufacturer and department procedures."
  },
  {
    "stem": "Which items are easy to forget when cleaning PPE?",
    "context": "Inspecting and cleaning PPE",
    "prompt": "After structural firefighting, which additional protective items should be included in contamination-control and manufacturer-approved cleaning, not just the turnout coat and pants?",
    "correct": "Helmet, hood, gloves and boots",
    "choices": [
      "Helmet, hood, gloves and boots",
      "Helmet and hood only, because gloves and boots do not collect contaminants",
      "Gloves and boots only, because the helmet and hood are shielded from smoke",
      "Only visibly soiled accessories, because contamination is always visible"
    ],
    "why": "Contaminants can be present on the protective helmet, hood, gloves and boots as well as turnout clothing and SCBA. Address the entire affected ensemble using approved contamination reduction, cleaning and inspection methods."
  },
  {
    "stem": "In Skill Drill 3-14, what is done while rinsing the unit?",
    "context": "Skill Drill 3-14 cleaning",
    "prompt": "While performing the initial rinse in the specified SCBA cleaning drill, what additional inspection should be performed before further cleaning?",
    "correct": "Look for signs of damage to the apparatus from previous use",
    "choices": [
      "Look for signs of damage to the apparatus from previous use",
      "Test the unit by intentionally allowing water into its air passages",
      "Remove a pressurized high-pressure connection",
      "Assume that a clean-looking unit has no damage"
    ],
    "why": "The described drill includes inspecting for damage during initial cleaning. Use the manufacturer's approved cleaning method, avoid water intrusion, and remove damaged or malfunctioning equipment from service for appropriate evaluation."
  },
  {
    "stem": "Which NFPA standard sets the requirements for an SCBA training program?",
    "context": "SCBA inspection and maintenance",
    "prompt": "Which legacy NFPA standard, titled Standard for Fire Service Respiratory Protection Training, was used before its consolidation into NFPA 1400?",
    "correct": "NFPA 1404",
    "choices": [
      "NFPA 1404",
      "NFPA 1550",
      "NFPA 1970",
      "NFPA 1010"
    ],
    "why": "NFPA 1404 was the standalone respiratory protection training standard. NFPA consolidated it into NFPA 1400, Standard on Fire Service Training. The appropriate exam edition and jurisdictional adoption matter; follow the applicable training program."
  },
  {
    "stem": "In Skill Drill 3-9, what is checked on the face piece?",
    "context": "Skill Drill 3-9 visual inspection",
    "prompt": "During a visual inspection of an SCBA facepiece equipped with a nose cup, what should you inspect before use?",
    "correct": "Condition of the lens, worn or damaged components, and the presence and condition of the nose cup",
    "choices": [
      "Condition of the lens, worn or damaged components, and the presence and condition of the nose cup",
      "Only the date of the last formal fit test",
      "Only the cylinder gauge reading",
      "Only the head harness strap length without checking the lens or other parts"
    ],
    "why": "Inspect the facepiece lens and all necessary parts for wear or damage, including the nose cup on models that require it, according to manufacturer instructions. Check the head harness and other components too, and perform the prescribed fit and seal checks."
  },
  {
    "stem": "How is the face piece cleaned after a fire?",
    "context": "SCBA inspection and maintenance",
    "prompt": "Which approach is appropriate for cleaning and disinfecting an SCBA facepiece after a fire?",
    "correct": "Use the manufacturer-approved cleaning/disinfection process and compatible solutions while protecting the lens and valves",
    "choices": [
      "Use the manufacturer-approved cleaning/disinfection process and compatible solutions while protecting the lens and valves",
      "Use an abrasive pad to remove soot from the lens",
      "Clean only the outside with a dry cloth and skip disinfection when required",
      "Immerse the entire SCBA including the regulator regardless of manufacturer instructions"
    ],
    "why": "Clean and disinfect according to the respirator manufacturer's instructions and the department program. Mild compatible detergent, rinsing and appropriate disinfectant may be specified; protect the lens and components, and do not submerge equipment not approved for immersion. Inspect before returning to service."
  }
];
for (const expected of correctedPPEV126) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch3"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
    assert.equal(x.choices.map(c=>c.text).slice().sort().join("\n"),expected.choices.slice().sort().join("\n"));
    assert.equal(x.choices.filter(c=>c.isCorrect).length,1);
  }
}
console.log("PASS: v126 PPE, SCBA, respiratory hazards: 12 distinct corrections and chapter/exam parity.");

const correctedPPEV127 = [
  {
    "stem": "How many NFPA standards are directly related to SCBA?",
    "context": "SCBA inspection and maintenance",
    "prompt": "Which consolidated NFPA standard now includes the formerly standalone NFPA 1981 requirements for open-circuit SCBA equipment performance?",
    "correct": "NFPA 1970",
    "choices": [
      "NFPA 1970",
      "NFPA 1400",
      "NFPA 1010",
      "NFPA 1550"
    ],
    "why": "The earlier standalone NFPA 1981 addressed open-circuit SCBA performance. It is now incorporated into NFPA 1970. NFPA 1400 concerns fire service training, NFPA 1010 professional qualifications and NFPA 1550 emergency responder health and safety. Know the edition referenced by the training program."
  },
  {
    "stem": "What are the two types of system used to refill SCBA cylinders?",
    "context": "SCBA inspection and maintenance",
    "prompt": "Which pair identifies two common systems used to replenish breathing-air cylinders at an approved fill station?",
    "correct": "A breathing-air compressor system and a high-pressure air cascade system",
    "choices": [
      "A breathing-air compressor system and a high-pressure air cascade system",
      "A breathing-air compressor and a hydrostatic test machine",
      "A cascade system and an ordinary shop-air compressor",
      "A low-pressure regulator and a building standpipe"
    ],
    "why": "Approved fill stations may use a breathing-air compressor or a cascade of stored breathing air; some combine them. System operation requires trained personnel, appropriate safeguards and breathing-air quality. Hydrostatic test equipment is for cylinder requalification, not routine refilling."
  },
  {
    "stem": "Which three things must be done to an SCBA after use?",
    "context": "SCBA inspection and maintenance",
    "prompt": "After using SCBA, which set of actions best prepares a serviceable unit for its next assignment?",
    "correct": "Restore cylinder air supply, clean and disinfect as required, inspect and function-check the unit",
    "choices": [
      "Restore cylinder air supply, clean and disinfect as required, inspect and function-check the unit",
      "Replace all harness straps and facepiece parts regardless of condition",
      "Hydrostatically retest every cylinder after each use instead of completing functional checks",
      "Return the used unit to storage without checking its cleanliness, supply or operation"
    ],
    "why": "Return only serviceable SCBA to ready condition after approved cleaning and disinfection, inspection, functional checks and replenishment of the cylinder. Document checks and remove defective units from service."
  },
  {
    "stem": "What should a routine inspection look for?",
    "context": "Inspecting and cleaning PPE",
    "prompt": "During a routine visual inspection of structural turnout clothing after use, which finding indicates a possible need for cleaning, further evaluation or repair?",
    "correct": "Excessive wear, visible contamination, dirt or damage",
    "choices": [
      "Excessive wear, visible contamination, dirt or damage",
      "A readable manufacturer identification label by itself",
      "A secure, undamaged garment closure",
      "Clean, intact reflective trim with no signs of degradation"
    ],
    "why": "Routine inspection checks for contamination, soil, wear, damage and other defects in the complete garment. Inspect at the required intervals and after exposure; follow the manufacturer and department's procedures for cleaning, repair and removal from service."
  },
  {
    "stem": "In Skill Drill 3-9, which harness parts are inspected?",
    "context": "Skill Drill 3-9 visual inspection",
    "prompt": "During visual inspection of an SCBA carrying assembly, which group includes the components that secure the pack to the wearer and retain the air cylinder?",
    "correct": "Harness webbing, buckles, fasteners and cylinder retention system",
    "choices": [
      "Harness webbing, buckles, fasteners and cylinder retention system",
      "Facepiece lens, nose cup and exhalation valve",
      "Cylinder pressure gauge, remote pressure gauge and heads-up display",
      "Purge valve, regulator diaphragm and breathing hose"
    ],
    "why": "Inspect the carrying harness and webbing, buckles, fasteners and cylinder retention hardware for wear or damage. Facepiece, airflow and pressure-indication parts also require checks, but serve different functions."
  },
  {
    "stem": "In Skill Drill 3-11, what is checked before the high-pressure hose is connected?",
    "context": "Skill Drill 3-11 cylinder change",
    "prompt": "In a threaded-connection SCBA cylinder-change drill that uses an O-ring at the high-pressure hose connection, what should be confirmed about the seal before coupling the hose?",
    "correct": "The specified O-ring is present, correctly located and undamaged",
    "choices": [
      "The specified O-ring is present, correctly located and undamaged",
      "The O-ring has been deliberately removed so the connection fits loosely",
      "The sealing surface is coated with an unapproved lubricant",
      "A damaged seal will become acceptable when the cylinder is pressurized"
    ],
    "why": "This drill requires checking the correct O-ring before connecting the high-pressure hose. Actual sealing components and connections vary by model; inspect and use approved parts according to the manufacturer. Do not use damaged components."
  },
  {
    "stem": "How often should SCBA be checked in a career department?",
    "context": "SCBA inspection and maintenance",
    "prompt": "Under New Jersey firefighter SCBA maintenance guidance, how often must full operational inspections be performed, apart from any more frequent department checks?",
    "correct": "At least monthly and before each use, with inspection after use and required documentation",
    "choices": [
      "At least monthly and before each use, with inspection after use and required documentation",
      "Only once a year if the SCBA was not used",
      "Only when a low-air alarm fails during an incident",
      "Only after a damaged cylinder has been refilled"
    ],
    "why": "New Jersey health and safety guidance calls for documented full operational inspections at least monthly and before each use; inspect SCBA and spare cylinders after use. Departments can require shift-start, weekly or other more frequent checks. Follow the applicable program and manufacturer instructions."
  }
];
for (const expected of correctedPPEV127) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch3"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
    assert.equal(x.choices.map(c=>c.text).slice().sort().join("\n"),expected.choices.slice().sort().join("\n"));
    assert.equal(x.choices.filter(c=>c.isCorrect).length,1);
  }
}
console.log("PASS: v127 PPE, SCBA, respiratory hazards: 7 distinct corrections and chapter/exam parity.");

const correctedPPEV128 = [
  {
    "stem": "In Skill Drill 3-13, what is done after the dates have been checked?",
    "context": "Skill Drill 3-13 refilling",
    "prompt": "Before filling a SCBA cylinder whose required dates are current, what additional condition must the authorized fill operator verify?",
    "correct": "The cylinder has been inspected for damage and is suitable for filling",
    "choices": [
      "The cylinder has been inspected for damage and is suitable for filling",
      "The cylinder may be filled regardless of damage if its test date is current",
      "Its marked service pressure can be exceeded temporarily",
      "The exterior is clean enough to conceal any signs of damage"
    ],
    "why": "The required test and service-life dates are only part of a prefill inspection. A trained operator must also check the cylinder for damage and suitability and follow the approved fill-station procedures."
  },
  {
    "stem": "In Skill Drill 3-13, what is the last step?",
    "context": "Skill Drill 3-13 refilling",
    "prompt": "After using an authorized SCBA cylinder fill station, what should the operator do to leave the filling equipment safe and ready for the next authorized use?",
    "correct": "Secure the fill system using its prescribed shutdown or standby procedure",
    "choices": [
      "Secure the fill system using its prescribed shutdown or standby procedure",
      "Leave the fill station pressurized and unattended contrary to the operating procedure",
      "Leave the fill enclosure unsecured and the connections unprotected",
      "Disconnect hoses without following the prescribed depressurization procedure"
    ],
    "why": "Follow the fill-station manufacturer's and department's post-use procedures, including securing the equipment and completing required records. Safe shutdown or standby details vary by system."
  },
  {
    "stem": "In Skill Drill 3-14, what is done before the SCBA is placed back in service?",
    "context": "Skill Drill 3-14 cleaning",
    "prompt": "After the SCBA's components have been cleaned and dried, what must be done before returning the unit to service?",
    "correct": "Reassemble it correctly and inspect and function-check it according to the approved procedure",
    "choices": [
      "Reassemble it correctly and inspect and function-check it according to the approved procedure",
      "Put the components into storage separately without testing them",
      "Assume the unit functions because its facepiece looks clean",
      "Skip the inspection if the air cylinder was recently filled"
    ],
    "why": "Reassemble cleaned components correctly, inspect and verify function as prescribed, and complete the required readiness procedures before returning the SCBA to service. Remove defective equipment from service."
  },
  {
    "stem": "What can two firefighters working together do?",
    "context": "SCBA inspection and maintenance",
    "prompt": "During a routine team-assisted SCBA cylinder replacement outside an IDLH atmosphere, what should the firefighters verify before the unit is returned to use?",
    "correct": "The replacement cylinder is compatible, secured, correctly connected, and its air supply and operation are checked",
    "choices": [
      "The replacement cylinder is compatible, secured, correctly connected, and its air supply and operation are checked",
      "The cylinder is installed without checking the connection because a second firefighter assisted",
      "The depleted cylinder has been refilled through an emergency breathing-air connection",
      "The facepiece has been removed while the team remains in hazardous air"
    ],
    "why": "A second firefighter may assist with safe handling under approved, model-specific procedures. Verify the compatible replacement cylinder, retention, connections and adequate air and function before returning the unit to service. Routine exchange occurs outside hazardous air."
  },
  {
    "stem": "Which NFPA 1010 section covers inspecting and maintaining SCBA?",
    "context": "SCBA inspection and maintenance",
    "prompt": "In the NFPA 1010 (2024) Firefighter I training framework, which JPR is associated with cleaning and checking SCBA and other assigned equipment?",
    "correct": "6.5.1",
    "choices": [
      "6.5.1",
      "6.3.1",
      "6.1.2",
      "6.3.10"
    ],
    "why": "The 2024 Basic Operations Firefighter task book maps SCBA inspection and equipment maintenance to JPR 6.5.1. This differs from donning and operating PPE; check the applicable edition in your course."
  },
  {
    "stem": "In Skill Drill 3-10, which two warning devices are confirmed working?",
    "context": "Skill Drill 3-10 operational inspection",
    "prompt": "Which two warning systems on an SCBA are intended to alert to a low breathing-air supply and to firefighter distress or lack of movement?",
    "correct": "Low-air alarm and PASS device",
    "choices": [
      "Low-air alarm and PASS device",
      "Remote and cylinder pressure gauges",
      "Purge valve and air-saver switch",
      "Cylinder retention latch and waist buckle"
    ],
    "why": "The low-air alarm warns that the supply has reached the model's reserve warning level. PASS can signal distress or lack of movement. Both must be checked according to the SCBA manufacturer's operational inspection procedure."
  },
  {
    "stem": "What can be used to clean the SCBA harness assembly and air cylinder?",
    "context": "SCBA inspection and maintenance",
    "prompt": "Which cleaning agent is generally suitable for routine cleaning of an SCBA harness and cylinder when the manufacturer approves it?",
    "correct": "A mild compatible detergent or soap-and-water solution",
    "choices": [
      "A mild compatible detergent or soap-and-water solution",
      "A strong solvent chosen only for speed of soot removal",
      "An abrasive cleaner used to remove cylinder markings",
      "An unapproved bleach mixture applied to all components"
    ],
    "why": "Use compatible manufacturer-approved cleaning agents and methods for the harness and cylinder, keeping air connections protected. Disinfection has separate compatible products, contact times and procedures; do not use arbitrary solvents or chemicals."
  },
  {
    "stem": "In Skill Drill 3-10, what is watched as the air pressure is exhausted?",
    "context": "Skill Drill 3-10 operational inspection",
    "prompt": "In the specified SCBA operational inspection, which wearer-facing electronic air-status display is observed while residual system pressure is vented?",
    "correct": "The heads-up display (HUD)",
    "choices": [
      "The heads-up display (HUD)",
      "The cylinder's mechanical pressure gauge",
      "The cylinder label",
      "The shoulder harness adjustment buckle"
    ],
    "why": "On SCBA with a HUD, the described inspection verifies display operation as the system is depressurized. Other gauges and alarms also require appropriate checks under the manufacturer's procedure."
  },
  {
    "stem": "In Skill Drill 3-11, what must be done with the ends of the high-pressure supply hose?",
    "context": "Skill Drill 3-11 cylinder change",
    "prompt": "During a routine SCBA cylinder change, what is the key contamination-control goal for disconnected high-pressure air connections?",
    "correct": "Keep the connections free of dirt, moisture and other contaminants using the approved protection method",
    "choices": [
      "Keep the connections free of dirt, moisture and other contaminants using the approved protection method",
      "Lubricate them with any available oil before reconnecting",
      "Rest exposed openings on a contaminated surface",
      "Use dirty cloth to wipe the inside of the air connection"
    ],
    "why": "Keep disconnected breathing-air connections clean and protected according to the equipment manufacturer's procedures. Use the approved dust protection when applicable, and avoid contamination or unapproved lubricants."
  },
  {
    "stem": "In Skill Drill 3-14, what size bucket is used for the cleaning solution?",
    "context": "Skill Drill 3-14 cleaning",
    "prompt": "When preparing a cleaning or disinfecting solution for an SCBA facepiece, what determines the correct solution and concentration?",
    "correct": "The SCBA manufacturer's compatible product instructions and the disinfectant label",
    "choices": [
      "The SCBA manufacturer's compatible product instructions and the disinfectant label",
      "A fixed bucket volume that is the same for every facepiece and detergent",
      "Adding enough bleach to create a strong smell",
      "Using the hottest water available regardless of the equipment instructions"
    ],
    "why": "Follow the specified compatible agent, dilution, water temperature and contact time for the facepiece. Container size is not the safety requirement; correct preparation and approved cleaning/disinfection are."
  },
  {
    "stem": "What should you avoid after replacing a cylinder?",
    "context": "SCBA inspection and maintenance",
    "prompt": "During an extended incident, why should a firefighter not treat replacing an empty SCBA cylinder as proof that the firefighter is ready to resume strenuous work?",
    "correct": "A fresh air supply does not restore the firefighter's hydration, temperature control or recovery from exertion",
    "choices": [
      "A fresh air supply does not restore the firefighter's hydration, temperature control or recovery from exertion",
      "A fresh cylinder removes the need to report fatigue to a supervisor",
      "A fresh cylinder eliminates heat stress",
      "A fresh cylinder guarantees the firefighter can safely continue for its entire rated duration"
    ],
    "why": "Replacing the cylinder restores air supply but not physiological recovery. Follow the incident's rehabilitation and recycling procedures, communicate fatigue to the supervisor and return only as appropriate."
  },
  {
    "stem": "Who may carry out an advanced inspection?",
    "context": "Inspecting and cleaning PPE",
    "prompt": "Who is qualified to perform an advanced inspection of structural firefighting garments?",
    "correct": "A trained, qualified department inspector or appropriate manufacturer/verified independent service provider",
    "choices": [
      "A trained, qualified department inspector or appropriate manufacturer/verified independent service provider",
      "Any firefighter regardless of inspection training",
      "Any commercial laundry service regardless of qualification",
      "Any person who can identify the garment's color"
    ],
    "why": "Advanced inspection requires trained, qualified personnel and approved methods, such as a department inspector trained through the manufacturer or a verified independent service provider. Routine wearer inspection is not a substitute."
  },
  {
    "stem": "When is a more detailed inspection required?",
    "context": "SCBA inspection and maintenance",
    "prompt": "An SCBA cylinder shows signs of severe heat exposure or physical impact. What is the appropriate action before further use or filling?",
    "correct": "Remove it from service for evaluation according to manufacturer and cylinder requirements",
    "choices": [
      "Remove it from service for evaluation according to manufacturer and cylinder requirements",
      "Refill it as long as the pressure gauge still operates",
      "Use it until the next scheduled shift inspection",
      "Clean off the visible evidence and return it directly to service"
    ],
    "why": "Abnormal exposure or damage may affect cylinder integrity. Remove the suspect cylinder from service and arrange appropriate qualified evaluation; do not refill or use it based only on pressure or appearance."
  },
  {
    "stem": "When should a routine inspection of PPE be done?",
    "context": "Inspecting and cleaning PPE",
    "prompt": "When should structural firefighting clothing receive a routine inspection under typical manufacturer guidance, in addition to any more frequent department checks?",
    "correct": "After each use and at the prescribed periodic interval, with additional inspections after significant exposure",
    "choices": [
      "After each use and at the prescribed periodic interval, with additional inspections after significant exposure",
      "Only once per year",
      "Only after another firefighter reports visible damage",
      "Only when the garment is scheduled for replacement"
    ],
    "why": "Inspect after use and at the applicable regular interval, and after significant contamination or exposure. Follow the specific manufacturer's instructions, applicable care standard and department procedures; some departments require pre-shift checks."
  },
  {
    "stem": "In Skill Drill 3-9, what are you looking for on the air cylinder and valve assembly?",
    "context": "Skill Drill 3-9 visual inspection",
    "prompt": "During visual cylinder inspection, which physical defects on the cylinder body can indicate external mechanical damage and require evaluation?",
    "correct": "Dents and gouges",
    "choices": [
      "Dents and gouges",
      "An intact identification marking",
      "An undamaged protective valve handwheel",
      "A legible hydrostatic test marking"
    ],
    "why": "Look for dents, gouges, cracks, bulges or other physical damage, and evidence of heat exposure. Also check the valve and connections. Remove suspect or damaged cylinders from service for evaluation under the manufacturer's and cylinder requirements."
  },
  {
    "stem": "Which NFPA 1010 sections cover inspecting, maintaining, and cleaning PPE?",
    "context": "Inspecting and cleaning PPE",
    "prompt": "What is the objective of a Firefighter I PPE cleaning and maintenance assignment?",
    "correct": "Use approved methods to inspect and clean the equipment, identify defects and return only serviceable equipment to readiness",
    "choices": [
      "Use approved methods to inspect and clean the equipment, identify defects and return only serviceable equipment to readiness",
      "Remove all labels before cleaning",
      "Repair damaged protective components without required training",
      "Return visibly clean PPE to service without inspecting it"
    ],
    "why": "PPE maintenance includes approved cleaning, inspection, recordkeeping and appropriate disposition of damaged items. Follow the department program and manufacturer; advanced inspection and repair may require trained personnel."
  },
  {
    "stem": "In Skill Drill 3-11, how tight is the high-pressure hose connection made?",
    "context": "Skill Drill 3-11 cylinder change",
    "prompt": "In the specified SCBA cylinder-change drill using a threaded connection that the manufacturer requires to be tightened by hand, how should the connection be secured?",
    "correct": "Hand-tighten according to the manufacturer instructions without tools",
    "choices": [
      "Hand-tighten according to the manufacturer instructions without tools",
      "Use a wrench to add extra torque regardless of instructions",
      "Tighten until the seal is visibly deformed",
      "Apply an extra quarter turn with pliers"
    ],
    "why": "The specified connection is hand-tightened only. Other SCBA may use different approved connectors; follow the applicable manufacturer instructions and verify the connection and functional readiness."
  },
  {
    "stem": "In Skill Drill 3-10, what is done after the face piece is donned and sealed?",
    "context": "Skill Drill 3-10 operational inspection",
    "prompt": "In an SCBA operational inspection on a model with a first-breath-activated regulator, what action is checked after the facepiece is sealed?",
    "correct": "Start the regulator using the prescribed first breath and verify normal breathing airflow",
    "choices": [
      "Start the regulator using the prescribed first breath and verify normal breathing airflow",
      "Close the cylinder valve before attempting the airflow check",
      "Use only the emergency bypass for routine breathing",
      "Disable the supply before checking the facepiece"
    ],
    "why": "On a first-breath-activated model, the wearer performs the approved activation and normal breathing check, then completes all functional checks. Other models can activate differently; follow the specific instructions in a safe atmosphere."
  },
  {
    "stem": "In Skill Drill 3-14, what is done for heavier cleaning of the face piece?",
    "context": "Skill Drill 3-14 cleaning",
    "prompt": "If an SCBA facepiece requires heavier cleaning, how should any soaking or disinfection be performed?",
    "correct": "Use the manufacturer-approved compatible solution, prescribed contact time and immersion limits",
    "choices": [
      "Use the manufacturer-approved compatible solution, prescribed contact time and immersion limits",
      "Scrub the lens using a stiff abrasive brush",
      "Soak all connected SCBA regulators for an arbitrary extended period",
      "Raise the water temperature above the manufacturer's limit to speed cleaning"
    ],
    "why": "The manufacturer may permit soaking the facepiece in specified compatible cleaning or disinfecting solution for the correct contact time. Protect the lens and valves, rinse and dry as instructed. Do not immerse the regulator unless permitted."
  },
  {
    "stem": "Who should perform the annual SCBA inspection?",
    "context": "SCBA inspection and maintenance",
    "prompt": "When SCBA requires specialized testing or repair involving its breathing-air delivery components, who should perform the work?",
    "correct": "A qualified technician authorized and trained for that SCBA according to the manufacturer requirements",
    "choices": [
      "A qualified technician authorized and trained for that SCBA according to the manufacturer requirements",
      "Any firefighter familiar with wearing the SCBA",
      "A cylinder fill operator with no equipment repair training",
      "The wearer regardless of whether the manufacturer permits the repair"
    ],
    "why": "Routine inspections by trained users are different from specialized testing and repair. NJ's model respiratory program restricts repair or replacement to personnel trained and certified by the manufacturer or the manufacturer's service facility. Follow the applicable service schedule."
  },
  {
    "stem": "In Skill Drill 3-9, which parts are inspected for damage or deterioration?",
    "context": "Skill Drill 3-9 visual inspection",
    "prompt": "During SCBA visual inspection, which flexible breathing-air components must be examined for cracking, wear or deterioration?",
    "correct": "Hoses and associated rubber components",
    "choices": [
      "Hoses and associated rubber components",
      "The cylinder's rigid label and manufacture marking",
      "The metal backplate and mounting latch",
      "The external pressure gauge dial"
    ],
    "why": "Inspect the breathing-air hoses and flexible rubber components for damage and deterioration. Other parts also require inspection, but the question asks about the flexible breathing-system components."
  },
  {
    "stem": "Why must an SCBA be cleaned as soon as possible after use?",
    "context": "SCBA inspection and maintenance",
    "prompt": "Why is prompt approved cleaning of SCBA exposed to combustion products important for firefighter health?",
    "correct": "Contaminated equipment can carry harmful substances, including carcinogenic combustion residues, and transfer them to firefighters",
    "choices": [
      "Contaminated equipment can carry harmful substances, including carcinogenic combustion residues, and transfer them to firefighters",
      "Clean-looking equipment is guaranteed free of contaminants",
      "A clean cylinder eliminates the need for respiratory protection on the next incident",
      "A facepiece that smells clean automatically passes its fit and function checks"
    ],
    "why": "Fireground contaminants can remain on respiratory equipment and contribute to exposure during handling or storage. Follow approved cleaning and contamination-control procedures, and inspect the unit before returning it to service."
  }
];
for (const expected of correctedPPEV128) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch3"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
    assert.equal(x.choices.map(c=>c.text).slice().sort().join("\n"),expected.choices.slice().sort().join("\n"));
    assert.equal(x.choices.filter(c=>c.isCorrect).length,1);
  }
}
console.log("PASS: v128 PPE, SCBA, respiratory hazards: 22 distinct corrections and chapter/exam parity.");

const correctedLadderV129 = [
  {
    "stem": "What is a Fresno ladder?",
    "context": "Fresno ladders",
    "prompt": "Which ground ladder is commonly called a Fresno ladder?",
    "correct": "A narrow extension ladder designed for restricted indoor spaces",
    "choices": [
      "A narrow extension ladder designed for restricted indoor spaces",
      "A single roof ladder equipped with hooks",
      "A self-supporting A-frame ladder",
      "A long extension ladder equipped with staypoles"
    ],
    "why": "A Fresno or attic extension ladder is narrow enough for confined access such as an attic opening. Its operating details depend on the model."
  },
  {
    "stem": "What is the rescue angle?",
    "context": "Vertical reach and angles",
    "prompt": "In the specified ground-ladder rescue placement drill, which angle from the ground is taught for rescue rather than the normal climbing angle?",
    "correct": "60 degrees",
    "choices": [
      "60 degrees",
      "75 degrees",
      "45 degrees",
      "90 degrees"
    ],
    "why": "The referenced training drill uses 60 degrees for rescue and about 75 degrees for normal climbing. Actual rescue placement follows the department's procedure and conditions."
  },
  {
    "stem": "What must a firefighter constantly do while working on a ladder?",
    "context": "Working from a ladder",
    "prompt": "While working from a ground ladder, which body position helps maintain stability?",
    "correct": "Keep the body centered and avoid overreaching",
    "choices": [
      "Keep the body centered and avoid overreaching",
      "Lean outside the beams to increase reach",
      "Stay on one side of the ladder throughout the task",
      "Move both feet off the rungs when reaching"
    ],
    "why": "Keep your weight centered and maintain secure contact; reposition the ladder rather than overreaching."
  },
  {
    "stem": "Where does the other hand go while climbing with a tool?",
    "context": "Skill Drill 12-13: climbing with a tool",
    "prompt": "What is the safest principle when a firefighter needs to take a tool up a ground ladder?",
    "correct": "Maintain secure climbing contact; use an approved carry or hoist the tool if needed",
    "choices": [
      "Maintain secure climbing contact; use an approved carry or hoist the tool if needed",
      "Grip the tool with both hands throughout the climb",
      "Hang the tool from an unsecured rung",
      "Climb quickly to reduce the time on the ladder"
    ],
    "why": "Use the trained tool-carrying technique only when safe climbing contact can be maintained. Hoist equipment when it cannot be carried safely."
  },
  {
    "stem": "What must be used to secure yourself to the ladder?",
    "context": "Ladder safety",
    "prompt": "Before performing a task that requires releasing hand contact while working on a ladder, what should the firefighter do?",
    "correct": "Use the approved ladder work-positioning technique for the task",
    "choices": [
      "Use the approved ladder work-positioning technique for the task",
      "Use the halyard as a personal safety restraint",
      "Balance on one foot to keep both hands available",
      "Rely only on someone holding the ladder at ground level"
    ],
    "why": "Use a trained and approved method, such as a suitable ladder leg lock where authorized, or appropriate positioning equipment as required. Heeling alone does not secure the firefighter."
  },
  {
    "stem": "What might a trapped person do to a firefighter on a ladder?",
    "context": "Rescue from a ladder",
    "prompt": "While assisting a victim onto a ground ladder, which safety concern must the firefighter manage?",
    "correct": "Unexpected victim movement that could compromise balance",
    "choices": [
      "Unexpected victim movement that could compromise balance",
      "The victim changing the service-test date",
      "The victim shortening the ladder's beams",
      "The victim changing the ladder's rated capacity label"
    ],
    "why": "Unexpected movement or grabbing can affect balance during a rescue. Maintain control and secure positioning using the trained rescue procedure."
  },
  {
    "stem": "What can a 24- or 28-foot ladder reach?",
    "context": "Ground ladder requirements",
    "prompt": "When deciding whether a 24-foot or 28-foot extension ladder can reach a second-story roof or window, what should the crew verify?",
    "correct": "The actual target height and usable ladder reach at a safe setup angle",
    "choices": [
      "The actual target height and usable ladder reach at a safe setup angle",
      "Only the nominal number of feet printed on the ladder",
      "Only the number of stories in the building",
      "Only the amount of extension beyond the bed section"
    ],
    "why": "Nominal ladder length is not its guaranteed vertical reach. Building height, setup angle, overlap and required extension at the access point affect selection."
  },
  {
    "stem": "What is another name for a stop?",
    "context": "Extension ladder parts",
    "prompt": "On an extension ladder, what is the function of the pawls or rung locks?",
    "correct": "Secure the fly section at the selected extension",
    "choices": [
      "Secure the fly section at the selected extension",
      "Guide the halyard around the pulley",
      "Prevent the beams from twisting while stored",
      "Protect the butt end from impact"
    ],
    "why": "Pawls or rung locks engage the rungs to support the extended fly section. Verify proper engagement before climbing."
  },
  {
    "stem": "What must PPE include when operating on the fire ground?",
    "context": "Ladder safety",
    "prompt": "When a ladder assignment requires entering an IDLH or smoke-contaminated atmosphere, which additional respiratory protection is required?",
    "correct": "Approved positive-pressure SCBA",
    "choices": [
      "Approved positive-pressure SCBA",
      "A particulate dust mask",
      "A ladder belt without respiratory protection",
      "A thermal imaging camera"
    ],
    "why": "Firefighters entering an IDLH atmosphere require appropriate positive-pressure SCBA under respiratory-protection rules and department procedures. Ladder use alone does not determine the respiratory protection."
  },
  {
    "stem": "Where is the third firefighter positioned?",
    "context": "Skill Drill 12-3: two- and three-firefighter shoulder carry",
    "prompt": "In a three-firefighter shoulder carry of a ground ladder, with one firefighter at each end, where does the third firefighter stand?",
    "correct": "Near the middle of the ladder",
    "choices": [
      "Near the middle of the ladder",
      "Directly behind the butt-end firefighter",
      "Directly ahead of the tip-end firefighter",
      "Away from the ladder to signal traffic"
    ],
    "why": "In the specified three-person shoulder carry, the third firefighter supports the middle section."
  },
  {
    "stem": "Why must firefighters work together to lift long or heavy ladders?",
    "context": "Lifting ladders",
    "prompt": "Why should long or heavy ground ladders be lifted by a coordinated crew when the task requires it?",
    "correct": "To distribute the load and reduce lifting-injury risk",
    "choices": [
      "To distribute the load and reduce lifting-injury risk",
      "To avoid checking the ladder locks after placement",
      "To increase the rated capacity of the ladder",
      "To eliminate the need for safe lifting technique"
    ],
    "why": "A coordinated lift distributes the load and helps control the ladder, reducing strain and injury risk. Use the crew size and technique required for the ladder."
  },
  {
    "stem": "Of what must firefighters remain aware?",
    "context": "Ladder safety",
    "prompt": "Before raising a ground ladder, which hazard assessment is especially important?",
    "correct": "Look for overhead electrical hazards, unstable footing and people in the ladder's path",
    "choices": [
      "Look for overhead electrical hazards, unstable footing and people in the ladder's path",
      "Check only the ladder's service-test label",
      "Check only the position of the apparatus storage rack",
      "Check only how many tools the crew has"
    ],
    "why": "Assess the entire working area, including overhead hazards, footing and people nearby, before moving or raising a ladder."
  },
  {
    "stem": "On what does a firefighter's physical limit depend?",
    "context": "One-firefighter flat raise",
    "prompt": "A ground ladder is too long or heavy for a firefighter to control safely alone. What is the appropriate response?",
    "correct": "Use sufficient trained personnel and the approved team raise",
    "choices": [
      "Use sufficient trained personnel and the approved team raise",
      "Use the one-person raise regardless of the ladder's size",
      "Rely on the building wall to compensate for lack of control",
      "Raise the ladder faster to reduce the load"
    ],
    "why": "Choose a lift and raise method appropriate to the ladder and crew capabilities. Do not attempt a single-person raise beyond safe handling limits."
  },
  {
    "stem": "Where is the butt of the ladder placed to begin this raise?",
    "context": "Skill Drill 12-8: one-firefighter flat raise",
    "prompt": "In the specified one-firefighter flat-raise drill for a ladder shorter than 14 feet, where are both spurs placed at the beginning of the raise?",
    "correct": "At the ground against the base of the structure",
    "choices": [
      "At the ground against the base of the structure",
      "At the final climbing position away from the structure",
      "At the midpoint of the ladder's length from the structure",
      "At the firefighter's initial standing position regardless of the structure"
    ],
    "why": "In this drill, start with the butt at the base of the structure. The final butt position is adjusted for the required angle and stable setup before use."
  },
  {
    "stem": "Where are the two firefighters positioned as the raise starts?",
    "context": "Two-firefighter flat raise",
    "prompt": "In the two-firefighter flat-raise drill, how are the firefighters positioned at the beginning of the raise?",
    "correct": "One heels the butt and the other raises from the tip",
    "choices": [
      "One heels the butt and the other raises from the tip",
      "Both stand at the butt",
      "Both stand at the tip",
      "Both stand at the middle"
    ],
    "why": "The firefighter at the butt controls the base while the firefighter at the tip initiates the raise in this coordinated flat-raise technique."
  },
  {
    "stem": "What might a person in extreme danger do before a ladder can be raised?",
    "context": "Rescue from a ladder",
    "prompt": "When positioning a ground ladder for a window rescue, what should be prioritized before the victim transfers onto it?",
    "correct": "A stable ladder correctly positioned for the rescue opening",
    "choices": [
      "A stable ladder correctly positioned for the rescue opening",
      "A ladder that extends as far above the window as possible in every case",
      "The fastest possible transfer regardless of ladder stability",
      "A ladder located away from the victim's intended exit"
    ],
    "why": "Correct placement, secure footing and stability are essential for the planned window rescue. The crew follows its approved rescue placement and transfer procedure."
  },
  {
    "stem": "What is done after the butt end of the roof ladder is placed on the ground?",
    "context": "Skill Drill 12-15: deploying a roof ladder",
    "prompt": "Before using a roof ladder on a suitable pitched roof, how must its roof hooks be prepared?",
    "correct": "Open them and verify they engage securely at the ridge",
    "choices": [
      "Open them and verify they engage securely at the ridge",
      "Keep them folded against the beams",
      "Open only one hook to allow the ladder to pivot",
      "Let the hooks rest against the roof surface without engagement"
    ],
    "why": "Deploy the roof hooks according to the ladder design and confirm secure engagement at the ridge before relying on the ladder."
  }
];
for (const expected of correctedLadderV129) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch12"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
    assert.equal(x.choices.map(c=>c.text).slice().sort().join("\n"),expected.choices.slice().sort().join("\n"));
    assert.equal(x.choices.filter(c=>c.isCorrect).length,1);
  }
}
console.log("PASS: v129 ground ladders: 17 distinct corrections and chapter/exam parity.");

const correctedLadderV130 = [
  {
    "stem": "By how much is vertical reach shortened at the climbing angle?",
    "context": "Vertical reach and angles",
    "prompt": "At the normal climbing angle, how does the vertical height reached by a ground ladder compare with its actual working length?",
    "correct": "It is less than the working length because the ladder is inclined",
    "choices": [
      "It is less than the working length because the ladder is inclined",
      "It is always equal to the working length",
      "It is greater than the working length",
      "It is exactly half the working length"
    ],
    "why": "The inclined ladder forms the hypotenuse of a right triangle, so its height is less than its length. Use the actual access height and the manufacturer's safe placement guidance rather than a fixed loss-per-foot rule."
  },
  {
    "stem": "To what height does the firefighter climb while carrying the roof ladder?",
    "context": "Skill Drill 12-15: deploying a roof ladder",
    "prompt": "During a roof-ladder carry up a climbing ladder, what must be confirmed before transferring the roof ladder onto the roof?",
    "correct": "A stable working position and control of the roof ladder",
    "choices": [
      "A stable working position and control of the roof ladder",
      "That the climber's waist is always exactly level with the roof edge",
      "That both hands can be released from the roof ladder",
      "That the roof ladder can be dropped onto the roof"
    ],
    "why": "Follow the trained roof-ladder placement method and maintain control while working at the roof edge; the exact height varies with the setup and ladder."
  },
  {
    "stem": "What two checks are made after extending an extension ladder?",
    "context": "Ladder safety",
    "prompt": "After extending a ground ladder equipped with a rope halyard, what two equipment checks are necessary before climbing?",
    "correct": "The rung locks are engaged and the halyard is properly secured",
    "choices": [
      "The rung locks are engaged and the halyard is properly secured",
      "The fly is unlocked and the rope is slack",
      "The pulley has been removed and the fly is free",
      "The heat label is covered and the rope is untied"
    ],
    "why": "Verify that both pawls or rung locks are engaged correctly and secure the halyard per the approved procedure. Also verify stable setup and angle."
  },
  {
    "stem": "Where does each butt firefighter place their feet?",
    "context": "Skill Drill 12-12: four-firefighter flat raise",
    "prompt": "In the four-firefighter flat-raise drill that uses two footers, what is the footers' main responsibility as the other firefighters raise the ladder?",
    "correct": "Maintain control of the base using their trained footing technique",
    "choices": [
      "Maintain control of the base using their trained footing technique",
      "Lift the top from its midpoint",
      "Extend the fly while the ladder is still horizontal",
      "Release the base before the ladder is vertical"
    ],
    "why": "The footers control the base and provide counterbalance while the raising firefighters lift at the other end. Crew assignments and exact foot placements vary by academy."
  },
  {
    "stem": "On which ladders are protection plates found?",
    "context": "Protection plates",
    "prompt": "Why may manufacturer-approved wear sleeves be installed on ground-ladder rungs at points where nested ladders rub?",
    "correct": "To reduce abrasion and wear during storage and handling",
    "choices": [
      "To reduce abrasion and wear during storage and handling",
      "To lock the fly in its extended position",
      "To increase the maximum ladder angle",
      "To replace the ladder's service-test label"
    ],
    "why": "Wear sleeves protect vulnerable rung contact points from abrasion. Use only parts and installation methods approved for the specific ladder."
  },
  {
    "stem": "What has happened to firefighters when persons jumped before rescue?",
    "context": "Rescue from a ladder",
    "prompt": "A conscious victim appears panicked as a crew prepares a ladder rescue. What communication approach supports a controlled transfer?",
    "correct": "Calm, clear instructions coordinated with the rescue crew",
    "choices": [
      "Calm, clear instructions coordinated with the rescue crew",
      "Tell the victim to jump before the ladder is positioned",
      "Allow the victim to begin climbing without guidance",
      "Stop communicating once the ladder reaches the window"
    ],
    "why": "Clear communication helps the victim cooperate with the trained rescue method. The crew maintains control and manages unexpected movement."
  },
  {
    "stem": "How do all four firefighters heel the ladder after the pivot?",
    "context": "Skill Drill 12-12: four-firefighter flat raise",
    "prompt": "After a multi-firefighter team pivots an upright ground ladder into position, why must the crew maintain control of the base?",
    "correct": "To prevent unintended movement or loss of stability during placement",
    "choices": [
      "To prevent unintended movement or loss of stability during placement",
      "To preserve the ladder's original transport orientation",
      "To keep the fly unlocked until the first climber ascends",
      "To avoid the need to check for obstructions"
    ],
    "why": "Maintain continuous ladder control and trained footing throughout the pivot and placement. Exact positions depend on the approved drill and crew size."
  },
  {
    "stem": "What should a rescued person be made to realize?",
    "context": "Rescue from a ladder",
    "prompt": "When guiding a conscious victim down a ground ladder, what should the firefighter emphasize?",
    "correct": "Follow instructions and make controlled movements",
    "choices": [
      "Follow instructions and make controlled movements",
      "Move independently regardless of the rescuer's instructions",
      "Lean away from the ladder to see the ground",
      "Skip rungs to descend as rapidly as possible"
    ],
    "why": "The rescuer communicates with and assists the victim to maintain a controlled descent; sudden movements can destabilize the rescue."
  },
  {
    "stem": "What is a butt plate?",
    "context": "Parts of a ladder",
    "prompt": "On ground ladders equipped with manufacturer-approved rubber safety shoes, what is their purpose?",
    "correct": "Improve traction at the butt on suitable hard surfaces",
    "choices": [
      "Improve traction at the butt on suitable hard surfaces",
      "Connect the fly to the halyard",
      "Reinforce the middle of the ladder against heat",
      "Secure roof hooks around a roof ridge"
    ],
    "why": "Rubber safety shoes are an alternative footing option on compatible ladders for appropriate hard surfaces. Select the footing equipment and placement specified by the manufacturer."
  },
  {
    "stem": "Where should the foot be positioned on each rung during descent?",
    "context": "Descending a ladder",
    "prompt": "While descending a ground ladder, which foot-placement principle should a firefighter follow?",
    "correct": "Establish secure footing on each rung before shifting weight",
    "choices": [
      "Establish secure footing on each rung before shifting weight",
      "Keep both feet on the outside of the beams",
      "Descend using only the tips of the toes on wet rungs",
      "Step past as many rungs as possible without checking footing"
    ],
    "why": "Use firm rung contact and a controlled descent with three points of contact. Foot position can vary with footing conditions and the approved climbing technique."
  },
  {
    "stem": "What can a ladder A-frame be used as?",
    "context": "A-frame ladders",
    "prompt": "Before a ground ladder is used as part of a specialized lifting or technical rescue system, what must be established?",
    "correct": "The ladder and method are specifically approved for that purpose and the team is trained",
    "choices": [
      "The ladder and method are specifically approved for that purpose and the team is trained",
      "A folding ladder may be used as a lifting anchor regardless of its rating",
      "Any straight ladder can support a suspended victim if it looks sturdy",
      "The ladder's nominal length alone determines its lifting capacity"
    ],
    "why": "Specialized rescue uses require equipment rated and approved for the method, trained personnel, and compliance with department procedures. Do not improvise a lifting system using an ordinary ground ladder."
  },
  {
    "stem": "How do the two firefighters anchor the butt in a four-firefighter raise?",
    "context": "Three- and four-firefighter raises",
    "prompt": "During a four-firefighter flat raise using two footers and two raising firefighters, what role do the two footers perform?",
    "correct": "Anchor and control the butt as the other two lift the tip",
    "choices": [
      "Anchor and control the butt as the other two lift the tip",
      "Raise the fly before the ladder is upright",
      "Carry both roof hooks to the tip",
      "Stand at the tip to direct the two footers"
    ],
    "why": "In this specified drill, the footers stabilize the butt and assist with counterbalance as the raising firefighters lift. Follow the local academy's trained assignments."
  },
  {
    "stem": "How does the flat shoulder carry differ from the flat carry?",
    "context": "Carrying ladders",
    "prompt": "What distinguishes a shoulder carry from a flat-arm carry of a ground ladder?",
    "correct": "The ladder is supported on the firefighters' shoulders in the shoulder carry",
    "choices": [
      "The ladder is supported on the firefighters' shoulders in the shoulder carry",
      "The ladder must have exactly three sections in a shoulder carry",
      "The flat-arm carry always requires only one firefighter",
      "The shoulder carry is only for roof ladders"
    ],
    "why": "A shoulder carry supports the ladder at shoulder height; a flat-arm carry supports it by hand at a lower carrying position. Select the approved technique for the ladder and crew."
  },
  {
    "stem": "Which stream delivery task can a ladder be used for?",
    "context": "Uses of ladders",
    "prompt": "Which ladder-related apparatus can deliver an elevated master stream when equipped with a rated waterway and monitor?",
    "correct": "An aerial ladder truck",
    "choices": [
      "An aerial ladder truck",
      "An ordinary portable ground ladder",
      "A folding attic ladder",
      "A roof ladder with hooks"
    ],
    "why": "An appropriately equipped aerial ladder or platform can deliver a high-flow elevated stream through its rated waterway. A portable ground ladder is not itself a master-stream appliance."
  },
  {
    "stem": "What below-grade location is named as an access and escape point for ladders?",
    "context": "Non-firefighting uses",
    "prompt": "Which example of a below-grade opening may require specially planned ladder access and confined-space rescue precautions?",
    "correct": "A maintenance manhole",
    "choices": [
      "A maintenance manhole",
      "An attic access hatch",
      "An upper-story balcony",
      "A roof ventilation opening"
    ],
    "why": "A maintenance manhole may involve vertical access and confined-space hazards. Ladder access alone does not authorize entry; use the appropriate trained rescue resources and applicable entry procedure."
  },
  {
    "stem": "Which way are the firefighters facing when the pivot is complete?",
    "context": "Skill Drill 12-6: three- and four-firefighter flat shoulder carry",
    "prompt": "During a coordinated multi-firefighter ladder carry, what should the crew do before pivoting to change direction?",
    "correct": "Follow the designated leader's command and confirm clearance",
    "choices": [
      "Follow the designated leader's command and confirm clearance",
      "Pivot independently whenever each member is ready",
      "Change direction without checking overhead or nearby obstructions",
      "Release the ladder until the other firefighters reposition"
    ],
    "why": "Coordinated commands, clearance checks and continuous control reduce the risk of struck-by injuries and ladder instability. Carry direction is determined by the approved technique and route."
  }
];
for (const expected of correctedLadderV130) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch12"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
    assert.equal(x.choices.map(c=>c.text).slice().sort().join("\n"),expected.choices.slice().sort().join("\n"));
    assert.equal(x.choices.filter(c=>c.isCorrect).length,1);
  }
}
console.log("PASS: v130 ground ladders: 16 distinct corrections and chapter/exam parity.");

const correctedLadderV131 = [
  {
    "stem": "How is the 75-degree climbing angle achieved?",
    "context": "Vertical reach and angles",
    "prompt": "For a normal climbing angle of approximately 75 degrees, how far from the vertical support should the base of a conventional leaning ground ladder be placed?",
    "correct": "About one-quarter of its working length",
    "choices": [
      "About one-quarter of its working length",
      "About one-half of its working length",
      "Directly against the wall",
      "About three-quarters of its working length"
    ],
    "why": "The standard placement guideline is about one-quarter of the working length (the distance along the ladder from its feet to the support). Verify the actual angle and stability."
  },
  {
    "stem": "Where does the ladder rest once lifted?",
    "context": "Skill Drill 12-2: one-firefighter shoulder carry",
    "prompt": "During the specified ground-ladder shoulder carry, which part of the firefighter supports the ladder after a safe lift?",
    "correct": "The shoulder",
    "choices": [
      "The shoulder",
      "The forearm held at waist height",
      "The top of the helmet",
      "The hip with no hand control"
    ],
    "why": "The shoulder supports the ladder during a shoulder carry, with hands maintaining control. A suitcase carry uses a different support position."
  },
  {
    "stem": "What is essential when using any ladder?",
    "context": "Ladder construction",
    "prompt": "Whose equipment-specific instructions should a firefighter follow when selecting and operating a particular ground ladder?",
    "correct": "The ladder manufacturer's instructions and the department's approved procedures",
    "choices": [
      "The ladder manufacturer's instructions and the department's approved procedures",
      "The operator of any other ladder model regardless of design",
      "Only the apparatus driver even if unfamiliar with the ladder",
      "Only the ladder's last service-test label"
    ],
    "why": "Manufacturer guidance and department procedures determine safe use of a specific model. A service-test label is not a substitute for operating instructions."
  },
  {
    "stem": "What risk does raising the ladder to shoulder height increase?",
    "context": "Carrying ladders",
    "prompt": "Which lifting technique helps reduce back strain when moving a ground ladder to shoulder height?",
    "correct": "Lift with the legs and keep the load close to the body",
    "choices": [
      "Lift with the legs and keep the load close to the body",
      "Lift with the back bent and legs straight",
      "Hold the ladder as far from the body as possible",
      "Twist at the waist while lifting the load"
    ],
    "why": "Use an approved coordinated lift with sound body mechanics, leg muscles and the load close to the body. Obtain help when the ladder exceeds safe handling ability."
  },
  {
    "stem": "What is the three-point contact for a firefighter stepping onto a roof?",
    "context": "Dismounting the ladder",
    "prompt": "During a controlled transition from a climbing ladder onto a roof, which contact arrangement allows one foot to test the roof while the firefighter remains securely supported on the ladder?",
    "correct": "Two hands and one foot on the ladder",
    "choices": [
      "Two hands and one foot on the ladder",
      "Both feet and one hand placed on the ladder",
      "One hand and one foot on the ladder",
      "Both feet off the ladder and one hand holding it"
    ],
    "why": "While checking the roof with one foot, retaining two hands and the other foot on the ladder provides three points of contact. Make a controlled transition only when the roof and conditions are suitable."
  },
  {
    "stem": "How does the four-firefighter flat raise begin?",
    "context": "Skill Drill 12-12: four-firefighter flat raise",
    "prompt": "In a four-firefighter flat-raise drill using two footers and two raising firefighters, how should the ladder be positioned at the start of the raise?",
    "correct": "Flat with the butt ends contacting the ground",
    "choices": [
      "Flat with the butt ends contacting the ground",
      "Balanced on a single beam for the whole raise",
      "Vertical with the fly extended",
      "With its tip supported on the building before the crew begins"
    ],
    "why": "In the specified flat-raise method, the ladder begins flat on the ground with the footers controlling the base and the other firefighters lifting at the tip."
  },
  {
    "stem": "How are ladders often mounted on the side of an engine?",
    "context": "Removing the ladder",
    "prompt": "What is essential when ground ladders are stored on the side of a fire apparatus?",
    "correct": "They are retained in designed brackets or another secure mounting arrangement",
    "choices": [
      "They are retained in designed brackets or another secure mounting arrangement",
      "They are held in place only by their own weight",
      "All ladders must be hung vertically regardless of apparatus design",
      "They must be stored against the exhaust system"
    ],
    "why": "Secure ladder storage prevents movement or falling during apparatus travel. Mounting and nesting arrangements vary; use the apparatus's approved retention system."
  },
  {
    "stem": "Why is achieving the proper ladder angle critical?",
    "context": "Vertical reach and angles",
    "prompt": "Why is the correct placement angle important for an occupied ground ladder?",
    "correct": "It helps maintain stability and reduces the risk of the butt sliding or the ladder tipping",
    "choices": [
      "It helps maintain stability and reduces the risk of the butt sliding or the ladder tipping",
      "It guarantees the building wall can support any load",
      "It eliminates the need to check the rung locks",
      "It increases the ladder's rated load above its manufacturer rating"
    ],
    "why": "A suitable angle and secure footing allow the ladder to bear its rated load safely. An improper angle can compromise stability; a good angle does not eliminate other safety checks."
  },
  {
    "stem": "How do the butt firefighters grip the ladder in this drill?",
    "context": "Skill Drill 12-12: four-firefighter flat raise",
    "prompt": "In the four-firefighter flat-raise drill that uses two footers, why must the footers maintain a secure grip and control of the base while the tip is lifted?",
    "correct": "To provide counterbalance and prevent unwanted movement of the butt",
    "choices": [
      "To provide counterbalance and prevent unwanted movement of the butt",
      "To raise the fly while the ladder is still horizontal",
      "To change the number of sections in the ladder",
      "To eliminate the need for overhead hazard checks"
    ],
    "why": "In this specified drill the footers grip the ladder, maintain their balance and help control the base. Exact hand placement follows the local academy's approved procedure."
  },
  {
    "stem": "Which ladder does the first variation of the one-firefighter flat raise apply to?",
    "context": "One-firefighter flat raise",
    "prompt": "In the referenced one-firefighter flat-raise drill intended for a short ground ladder, which ladder is within the drill's stated size limit?",
    "correct": "A small ladder shorter than 14 feet",
    "choices": [
      "A small ladder shorter than 14 feet",
      "A 35-foot extension ladder",
      "A 40-foot ladder with staypoles",
      "A 45-foot three-section extension ladder"
    ],
    "why": "The referenced drill is for a ground ladder shorter than 14 feet. Crew size and permitted raises depend on the ladder, department procedures and safe handling capability."
  },
  {
    "stem": "What does the tip extending above the roofline provide?",
    "context": "Ladder placement for roof access",
    "prompt": "Why does a climbing ladder placed for roof access normally extend above the roof edge?",
    "correct": "To provide a handhold for a controlled transition on and off the roof",
    "choices": [
      "To provide a handhold for a controlled transition on and off the roof",
      "To allow the ladder to be climbed without heeling or other stabilization",
      "To increase the maximum number of people allowed on the ladder",
      "To provide a location for suspending a master-stream appliance"
    ],
    "why": "The extension above the roof gives a firefighter a useful handhold when moving between the ladder and roof. Follow the department's required extension and secure placement."
  },
  {
    "stem": "How do the firefighters at the tip rotate the ladder in this drill?",
    "context": "Skill Drill 12-11: three-firefighter flat raise",
    "prompt": "Before climbing an extension ladder after a team raise, what should the crew confirm about the fly section?",
    "correct": "It is correctly oriented for that ladder and procedure and locked in position",
    "choices": [
      "It is correctly oriented for that ladder and procedure and locked in position",
      "It is always on the bottom during every raising technique",
      "It is always facing the building regardless of model",
      "It is free to retract when weight is applied"
    ],
    "why": "Fly orientation and raising technique depend on the ladder and department procedure. The crew must verify the approved orientation, locked fly, correct angle and stable setup before climbing."
  },
  {
    "stem": "How are most ladders carried?",
    "context": "Carrying ladders",
    "prompt": "In the specified shoulder-carry procedure for a 24-foot extension ladder, which end is carried forward?",
    "correct": "The butt end",
    "choices": [
      "The butt end",
      "The fly tip",
      "The middle of the ladder",
      "The halyard pulley"
    ],
    "why": "In the referenced shoulder-carry drill, the butt leads while the firefighter balances the ladder and checks for obstructions. Other carries may use different orientations."
  },
  {
    "stem": "Across which rung is the rope pulled tight?",
    "context": "Skill Drill 12-7: tying the halyard",
    "prompt": "Besides keeping the extension ladder's halyard secured after extension, why should excess rope be managed rather than left loose near the base?",
    "correct": "To reduce the tripping or entanglement hazard",
    "choices": [
      "To reduce the tripping or entanglement hazard",
      "To allow the rope to serve as a substitute for locked pawls",
      "To increase the ladder's load rating",
      "To change the ladder's working length"
    ],
    "why": "Secure the halyard and excess rope in accordance with the approved method so it does not present a trip hazard. Proper pawl engagement remains essential."
  },
  {
    "stem": "How does the four-firefighter flat shoulder carry differ from the three-firefighter version?",
    "context": "Carrying ladders",
    "prompt": "In the specified three-firefighter flat-arm carry, two firefighters are at the tip and butt on one side. Where is the third positioned?",
    "correct": "Near the middle on the opposite side",
    "choices": [
      "Near the middle on the opposite side",
      "At the tip next to the first firefighter on the same side",
      "At the butt on the same side",
      "Walking behind without supporting the ladder"
    ],
    "why": "This three-person flat-arm drill distributes support with two members on one side and one centered on the other. A four-person carry can pair members at both ends."
  },
  {
    "stem": "How many methods are there to position a roof ladder on a sloping roof?",
    "context": "Placing a roof ladder",
    "prompt": "When choosing a method to position a roof ladder on a sloping roof, what is the deciding safety requirement?",
    "correct": "Use an approved method that keeps the ladder controlled and allows secure hook engagement",
    "choices": [
      "Use an approved method that keeps the ladder controlled and allows secure hook engagement",
      "Use one method for all roofs even if the roof design is unsuitable",
      "Choose whichever method requires the fewest checks",
      "Position the hooks anywhere on the roof surface"
    ],
    "why": "More than one approved roof-ladder placement technique exists. The selected technique must suit the roof and ladder, maintain control, and achieve secure hook engagement."
  },
  {
    "stem": "What must be ensured about the ladder before descending?",
    "context": "Descending a ladder",
    "prompt": "Before beginning descent on a previously placed extension access ladder, what should a firefighter recheck?",
    "correct": "That the ladder still has secure support and the correct climbing angle",
    "choices": [
      "That the ladder still has secure support and the correct climbing angle",
      "That the fly has been completely retracted",
      "That the ladder has been turned sideways",
      "That the bottom has moved directly against the wall"
    ],
    "why": "Conditions can change during an incident. Verify that the access ladder remains stable, properly positioned, and safe to descend before transferring onto it."
  },
  {
    "stem": "In what lengths are folding ladders commonly available?",
    "context": "Folding ladders",
    "prompt": "Which range of nominal lengths is offered for the specified Duo-Safety 585-A folding attic ladder?",
    "correct": "8 to 14 feet",
    "choices": [
      "8 to 14 feet",
      "16 to 22 feet",
      "24 to 35 feet",
      "40 to 45 feet"
    ],
    "why": "The 585-A folding attic ladder is offered in several nominal lengths from 8 to 14 feet. Other folding ladder designs and manufacturers can offer different sizes."
  },
  {
    "stem": "Who ties the halyard at the end of this drill?",
    "context": "Skill Drill 12-9: two-firefighter flat raise",
    "prompt": "In the specified two-firefighter flat-raise drill, who ties the halyard after the extension ladder is positioned?",
    "correct": "The firefighter on the inside, between the ladder and the structure",
    "choices": [
      "The firefighter on the inside, between the ladder and the structure",
      "The firefighter outside the ladder on the side away from the structure",
      "Both team members must tie it simultaneously",
      "The first firefighter who climbs the ladder"
    ],
    "why": "In this referenced two-person drill, the inside firefighter secures the halyard. Other procedures may assign the task differently; confirm the crew's training and locked fly."
  },
  {
    "stem": "What does the firefighter locate first?",
    "context": "Skill Drill 12-2: one-firefighter shoulder carry",
    "prompt": "When preparing a one-firefighter shoulder carry of a ground ladder, which part of the ladder should the firefighter identify first for controlled handling?",
    "correct": "Its balance point near the middle",
    "choices": [
      "Its balance point near the middle",
      "The sharp butt spur as the main lifting point",
      "The top rung regardless of ladder length",
      "The halyard as the main lifting handle"
    ],
    "why": "Find the balance point, generally near the center, before the trained lift and carry. Actual balance can vary with ladder design and section configuration."
  }
];
for (const expected of correctedLadderV131) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch12"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
    assert.equal(x.choices.map(c=>c.text).slice().sort().join("\n"),expected.choices.slice().sort().join("\n"));
    assert.equal(x.choices.filter(c=>c.isCorrect).length,1);
  }
}
console.log("PASS: v131 ground ladders: 20 distinct corrections and chapter/exam parity.");

const correctedLadderV132 = [
  {
    "stem": "What is a maintenance hole?",
    "context": "Non-firefighting uses",
    "prompt": "What is a maintenance hole, also called a utility manhole?",
    "correct": "A ground-level opening providing access to underground utility systems",
    "choices": [
      "A ground-level opening providing access to underground utility systems",
      "A roof opening cut specifically for ventilation",
      "An attic opening in a building's ceiling",
      "A window opening used for ladder rescue"
    ],
    "why": "A maintenance hole provides access to underground utility infrastructure for inspection or maintenance. Confined-space entry precautions may apply."
  },
  {
    "stem": "How are the hooks released from the peak during removal?",
    "context": "Skill Drill 12-15: deploying a roof ladder",
    "prompt": "When retrieving a roof ladder that is secured by hooks at a pitched roof's ridge, what must happen before the ladder is brought back down?",
    "correct": "Disengage the hooks using the approved removal method while controlling the ladder",
    "choices": [
      "Disengage the hooks using the approved removal method while controlling the ladder",
      "Pull the ladder down the slope with its hooks still engaged",
      "Release the ladder so it slides down without control",
      "Stand on the roof ladder while its hooks are disengaged"
    ],
    "why": "Reverse the approved roof-ladder placement operation, keeping control and disengaging the ridge hooks before removing the ladder. Use the designated crew and safe working position."
  },
  {
    "stem": "Which ladders must a truck company's 115 feet include?",
    "context": "Ground ladder requirements",
    "prompt": "Under the older NFPA 1901 aerial-apparatus 115-foot ground-ladder complement, which types were included?",
    "correct": "Two roof ladders, two extension ladders and one folding ladder",
    "choices": [
      "Two roof ladders, two extension ladders and one folding ladder",
      "One roof ladder, one extension ladder and one folding ladder",
      "Two folding ladders and one roof ladder only",
      "One combination ladder of 12 feet or longer"
    ],
    "why": "The legacy NFPA 1901 aerial-apparatus complement specified 115 feet with at least two roof ladders, two extension ladders and one folding ladder. NFPA 1900 consolidated NFPA 1901; current requirements and recommendations must be checked against the applicable edition and local specifications."
  },
  {
    "stem": "What do engine and truck company apparatus usually carry?",
    "context": "Selecting the ladder",
    "prompt": "Why are several types and lengths of ground ladders commonly carried on engine and truck company apparatus?",
    "correct": "Different assignments and access heights require different ladder selections",
    "choices": [
      "Different assignments and access heights require different ladder selections",
      "A single ladder length is required for every building",
      "Every ground ladder is intended only for roof work",
      "All ladders have identical reach at the same nominal length"
    ],
    "why": "Apparatus commonly carry a selection of roof, extension, straight or folding ladders suited to local needs. Select the ladder appropriate to the assignment."
  },
  {
    "stem": "How should the back be held during descent?",
    "context": "Descending a ladder",
    "prompt": "What body position is generally recommended during controlled ascent or descent of a ground ladder?",
    "correct": "Remain nearly upright, centered and facing the ladder",
    "choices": [
      "Remain nearly upright, centered and facing the ladder",
      "Lean far back away from the ladder",
      "Press the face against the rungs",
      "Turn the body sideways to the beams throughout the climb"
    ],
    "why": "A nearly upright, centered position and controlled contact help keep the ladder stable. Maintain three points of contact and adjust to conditions and trained technique."
  },
  {
    "stem": "What should firefighters practice?",
    "context": "PPE and ladders",
    "prompt": "How should firefighters practice ladder evolutions intended for fireground use?",
    "correct": "Wear the PPE required for the exercise and expected assignment",
    "choices": [
      "Wear the PPE required for the exercise and expected assignment",
      "Remove gloves whenever the ladder is heavy",
      "Practice only without turnout gear so there is no added weight",
      "Skip eye protection when lifting the ladder"
    ],
    "why": "Practice with the required protective equipment so the crew is familiar with handling ladders while equipped. Follow the training site's and department's PPE requirements."
  },
  {
    "stem": "What does the third firefighter do in a three-firefighter flat raise?",
    "context": "Three- and four-firefighter raises",
    "prompt": "In the Monmouth County Fire Academy three-firefighter flat-raise procedure, what is the role of the two firefighters at the tip?",
    "correct": "Work together to raise the ladder while a third firefighter controls the base",
    "choices": [
      "Work together to raise the ladder while a third firefighter controls the base",
      "Both hold the butt while the third lifts the tip alone",
      "Extend the fly while the ladder is on the ground",
      "Stand clear while only the footer lifts the ladder"
    ],
    "why": "The referenced New Jersey academy procedure assigns the base to the foot firefighter and the two tip firefighters coordinate the raise using the beams. Other approved drills may differ."
  },
  {
    "stem": "Around how many rungs is the excess halyard rope wrapped?",
    "context": "Skill Drill 12-7: tying the halyard",
    "prompt": "In the North Carolina Office of State Fire Marshal's specified halyard-securing drill, which knot is used on the ladder rung?",
    "correct": "Clove hitch",
    "choices": [
      "Clove hitch",
      "Bowline",
      "Sheet bend",
      "Figure-eight on a bight"
    ],
    "why": "The referenced approved drill uses a clove hitch on the rung to secure the halyard. Other approved halyard-securing methods vary; always verify the pawls independently."
  },
  {
    "stem": "How should weight be arranged on a ladder?",
    "context": "Climbing the ladder",
    "prompt": "When more than one firefighter is permitted on a ground ladder, what load-management principle applies?",
    "correct": "Follow the rated total load, spacing and occupancy limits for that ladder and setup",
    "choices": [
      "Follow the rated total load, spacing and occupancy limits for that ladder and setup",
      "Concentrate all personnel at the same rung",
      "Count firefighters but ignore the weight of their equipment",
      "Assume every ladder supports an unlimited number of firefighters if heeled"
    ],
    "why": "Personnel, equipment and other loads must remain within the ladder's rating and approved occupancy limits. Follow manufacturer and department guidance on spacing, angle and placement."
  },
  {
    "stem": "Which ladder material is less frequently used in the fire service?",
    "context": "Ladder construction",
    "prompt": "Which fire-service ground-ladder side-rail material has nonconductive properties when clean and dry, although electrical hazards still require precautions?",
    "correct": "Fiberglass",
    "choices": [
      "Fiberglass",
      "Aluminum",
      "Steel",
      "Copper"
    ],
    "why": "Fiberglass side rails offer reduced conductivity compared with metal rails, but contamination, moisture and conductive ladder components can introduce electrical hazards. Always follow electrical clearance and department safety procedures."
  },
  {
    "stem": "What do ladders provide during roof operations?",
    "context": "Uses of ladders",
    "prompt": "What is a key purpose of a correctly secured roof ladder on a suitable pitched roof?",
    "correct": "Provide supported footing and distribute the firefighter's weight over the roof surface",
    "choices": [
      "Provide supported footing and distribute the firefighter's weight over the roof surface",
      "Create the ventilation opening without tools",
      "Guarantee a weakened roof cannot collapse",
      "Replace the climbing ladder for access from the ground"
    ],
    "why": "A properly placed roof ladder provides footing along the slope and helps distribute weight. It does not make an unstable roof safe or replace the need for roof assessment."
  },
  {
    "stem": "Which other apparatus also carry ladders?",
    "context": "Selecting the ladder",
    "prompt": "When a rescue unit or mobile water supply apparatus arrives at an incident, how should personnel determine what ground ladders are available?",
    "correct": "Check the apparatus inventory rather than assume all apparatus have the same ladders",
    "choices": [
      "Check the apparatus inventory rather than assume all apparatus have the same ladders",
      "Assume all rescue units and water tankers carry the aerial-truck ladder complement",
      "Assume no support apparatus can carry a ground ladder",
      "Assume ladder length is determined by water-tank capacity"
    ],
    "why": "Support apparatus equipment is selected for its role and local needs; some may carry ground ladders but their selection is not universal. Verify actual inventory and request the needed resource."
  },
  {
    "stem": "What might make the rungs slippery?",
    "context": "Descending a ladder",
    "prompt": "Which weather-related condition should a firefighter check for when preparing to descend a ground ladder?",
    "correct": "Wet or icy rungs that reduce traction",
    "choices": [
      "Wet or icy rungs that reduce traction",
      "A change in the ladder's rated load label",
      "A new color on the apparatus mounting rack",
      "The number of sections used in a clear, dry ladder"
    ],
    "why": "Rain, freezing conditions and other contaminants can make rungs slippery. Check footing and use controlled contact with the ladder."
  },
  {
    "stem": "What is the first step in using a ladder?",
    "context": "Using ground ladders",
    "prompt": "Before taking a ground ladder off the apparatus, what should the crew determine for the assignment?",
    "correct": "The appropriate ladder type and usable reach",
    "choices": [
      "The appropriate ladder type and usable reach",
      "Only the easiest ladder to remove from the rack",
      "Only the color of the ladder's identification marking",
      "Which halyard to tie before selecting the ladder"
    ],
    "why": "Select the appropriate ladder using task, target height, access, and safe setup requirements, then remove, carry and raise it using the trained method."
  },
  {
    "stem": "What does a ladder belt have attached to it?",
    "context": "Working from a ladder",
    "prompt": "What type of attachment may an approved firefighter ladder-positioning belt use to connect to the ladder?",
    "correct": "A compatible locking carabiner or positioning hook",
    "choices": [
      "A compatible locking carabiner or positioning hook",
      "A roof hook permanently attached to the ladder's tip",
      "An unsecured piece of halyard rope",
      "A swiveling butt plate"
    ],
    "why": "Some ladder-positioning belts are equipped with a locking carabiner or purpose-designed positioning hook. They must be used as rated and approved; a positioning belt is not automatically a fall-arrest or life-safety harness."
  },
  {
    "stem": "What are the top and bottom surfaces of an I-beam ladder also called?",
    "context": "I-beam ladders",
    "prompt": "In a trussed ground-ladder beam, what are the two lengthwise members joined by truss blocks called?",
    "correct": "Rails",
    "choices": [
      "Rails",
      "Pawls",
      "Halyards",
      "Spurs"
    ],
    "why": "The upper and lower rails of a trussed beam are connected by blocks or other structural supports. In an I-shaped cross-section, the two outer portions are called flanges and the connecting center portion is the web."
  }
];
for (const expected of correctedLadderV132) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch12"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
    assert.equal(x.choices.map(c=>c.text).slice().sort().join("\n"),expected.choices.slice().sort().join("\n"));
    assert.equal(x.choices.filter(c=>c.isCorrect).length,1);
  }
}
console.log("PASS: v132 ground ladders: 16 distinct corrections and chapter/exam parity.");

const correctedLadderV133 = [
  {
    "stem": "What can be done if a ladder must be placed in a hazardous location anyway?",
    "context": "Placing a ladder",
    "prompt": "What should a crew do if its intended ladder location presents a hazard that cannot yet be controlled?",
    "correct": "Do not use that placement until the hazard is controlled or a safe alternative is selected",
    "choices": [
      "Do not use that placement until the hazard is controlled or a safe alternative is selected",
      "Continue the raise because the assignment is urgent",
      "Shorten the ladder without reassessing the hazard",
      "Assign a heeling firefighter and ignore the hazard"
    ],
    "why": "Assess and control hazards before raising the ladder. If an unacceptable hazard remains, select a safe alternative and notify the appropriate personnel. Do not approach energized electrical hazards."
  },
  {
    "stem": "What is another name for a flat raise?",
    "context": "Raising a ladder",
    "prompt": "What is the distinguishing feature of a flat raise compared with a beam raise of a ground ladder?",
    "correct": "The ladder begins in a flat orientation rather than resting on one beam",
    "choices": [
      "The ladder begins in a flat orientation rather than resting on one beam",
      "The fly must be fully extended before raising",
      "It can only be performed by a single firefighter",
      "The ladder is lifted using the halyard instead of its structural members"
    ],
    "why": "The flat raise begins with the ladder flat; a beam raise starts with the ladder on one beam. Crew size and steps depend on the approved drill."
  },
  {
    "stem": "Which rung do the firefighters at the tip take hold of?",
    "context": "Skill Drill 12-11: three-firefighter flat raise",
    "prompt": "In Monmouth County Fire Academy's three-firefighter flat-raise procedure, which ladder members do the two tip firefighters use as they lift the ladder toward vertical?",
    "correct": "The beams",
    "choices": [
      "The beams",
      "The halyard",
      "The roof hooks",
      "The butt spurs"
    ],
    "why": "The New Jersey academy's specified three-firefighter flat raise uses the beams for the raising firefighters after the initial grip and pivot, with the footer controlling the base."
  },
  {
    "stem": "Whom does a person jumping before rescue endanger?",
    "context": "Rescue from a ladder",
    "prompt": "Why should a crew communicate clearly with an endangered conscious occupant and coordinate a ladder rescue rather than encourage an uncontrolled jump?",
    "correct": "An uncontrolled jump can injure the occupant and endanger rescuers",
    "choices": [
      "An uncontrolled jump can injure the occupant and endanger rescuers",
      "A jump always makes it easier to complete the rescue",
      "A ladder cannot be used if the occupant can communicate",
      "Rescuers have no role in controlling a conscious victim's descent"
    ],
    "why": "Clear instructions and a controlled rescue help manage movement and reduce hazards to both the occupant and rescuers. Follow the incident commander's rescue plan."
  },
  {
    "stem": "How is the roof ladder pushed up toward the peak?",
    "context": "Skill Drill 12-15: deploying a roof ladder",
    "prompt": "When moving a roof ladder up a suitable pitched roof toward the ridge, what is the key handling requirement?",
    "correct": "Maintain control of the ladder as it is moved toward the ridge",
    "choices": [
      "Maintain control of the ladder as it is moved toward the ridge",
      "Throw the ladder up the slope to set the hooks quickly",
      "Release the ladder when its tip reaches the ridge",
      "Slide the ladder sideways without maintaining a handhold"
    ],
    "why": "Use the approved roof-ladder placement technique and maintain control so the ladder cannot slide sideways or fall. Check secure hook engagement at the ridge."
  },
  {
    "stem": "What is a Fresno ladder specifically designed for?",
    "context": "Fresno ladders",
    "prompt": "What is the principal intended application of a narrow Fresno-style attic extension ladder?",
    "correct": "Access through restricted indoor spaces such as attic openings",
    "choices": [
      "Access through restricted indoor spaces such as attic openings",
      "Placement as a roof ladder using ridge hooks",
      "Operation as an elevated master-stream appliance",
      "Replacement for a long aerial ladder"
    ],
    "why": "A Fresno-style extension ladder is designed for restricted access where a narrow ladder is useful. Use it only where its rated reach, clearance and safe placement are suitable."
  },
  {
    "stem": "To what point does the firefighter climb before shouldering the roof ladder?",
    "context": "Skill Drill 12-15: deploying a roof ladder",
    "prompt": "In the specified Fresno Fire Department roof-ladder carry-up drill, what must the climber establish before lifting the roof ladder onto the shoulder?",
    "correct": "A position where the trained arm-through-rungs grip and secure support can be maintained",
    "choices": [
      "A position where the trained arm-through-rungs grip and secure support can be maintained",
      "A position above the roof peak before lifting",
      "A position with both hands released from the climbing ladder",
      "A position where the roof ladder is unsupported"
    ],
    "why": "The referenced drill positions the firefighter to reach through the roof-ladder rungs while maintaining a grip on the climbing ladder. Exact positioning varies with technique and equipment."
  },
  {
    "stem": "How does the flat carry start?",
    "context": "Skill Drill 12-5: three- and four-firefighter flat carry",
    "prompt": "In the specified flat-arm carry of a large ground ladder, what is the ladder's general initial orientation?",
    "correct": "Flat on the ground before the coordinated lift",
    "choices": [
      "Flat on the ground before the coordinated lift",
      "Vertical with the fly fully extended",
      "Balanced on one beam for the entire carry",
      "Already resting on the firefighters' shoulders"
    ],
    "why": "For a flat-arm carry, the crew begins with the ladder flat and performs a coordinated lift. Large pole-ladder handling follows the department's procedure."
  },
  {
    "stem": "What is done once the hooks have passed the peak?",
    "context": "Skill Drill 12-15: deploying a roof ladder",
    "prompt": "Once a roof ladder's deployed hooks have passed the ridge and are oriented to engage it, what must the crew do before relying on the ladder?",
    "correct": "Draw the ladder back to engage both hooks securely and verify that it holds",
    "choices": [
      "Draw the ladder back to engage both hooks securely and verify that it holds",
      "Push the ladder farther beyond the ridge and immediately climb",
      "Close both hooks while the ladder remains on the roof",
      "Rely solely on the ladder's weight without checking the hooks"
    ],
    "why": "After the hooks are oriented for engagement, set them securely against the ridge and verify the ladder is properly secured before use. Some placement methods require rotating the ladder first."
  },
  {
    "stem": "Which rung position is another method of heeling?",
    "context": "Heeling",
    "prompt": "In an approved outside-heeling method for a placed ground ladder, which action helps prevent the butt from moving?",
    "correct": "Chock the butt with a foot at the spur or bottom rung while controlling the beams",
    "choices": [
      "Chock the butt with a foot at the spur or bottom rung while controlling the beams",
      "Stand on the second rung without controlling the beams",
      "Stand clear of the ladder and observe only",
      "Pull the halyard to stabilize the entire ladder"
    ],
    "why": "An approved outside-heeling technique uses a foot to help control the base while the firefighter grips the beams and stabilizes the ladder. Follow the department's precise positioning method."
  },
  {
    "stem": "Who determines the exact site at which to position the ladder?",
    "context": "Placing a ladder",
    "prompt": "In the Monmouth County Fire Academy flat-raise guidelines, which firefighter issues the crew's ladder-handling commands?",
    "correct": "The firefighter assigned to the foot or butt of the ladder",
    "choices": [
      "The firefighter assigned to the foot or butt of the ladder",
      "The firefighter at the tip regardless of assigned leader",
      "The apparatus driver regardless of crew role",
      "The newest firefighter regardless of assigned position"
    ],
    "why": "Monmouth County's specified guideline assigns ladder-handling commands to the foot firefighter; this does not override incident command's assignment or another department's procedures."
  },
  {
    "stem": "What happens after the ladder has been raised and secured?",
    "context": "Using ground ladders",
    "prompt": "What must be confirmed before a firefighter climbs a newly raised ground ladder?",
    "correct": "Correct placement angle, secure footing and support, and engaged locks if it is an extension ladder",
    "choices": [
      "Correct placement angle, secure footing and support, and engaged locks if it is an extension ladder",
      "Only that the ladder is above the ground",
      "Only that another firefighter has carried it",
      "Only that the ladder was service tested sometime in the past"
    ],
    "why": "The final setup check verifies stability, a suitable angle, secure support and fly locks where applicable before climbing. Use the ladder only when the approved setup is complete."
  },
  {
    "stem": "What is the minimum number of firefighters for the flat shoulder carry?",
    "context": "Carrying ladders",
    "prompt": "In the specified North Carolina OSFM flat-shoulder carry drill for extension ladders up to 35 feet, how many firefighters participate?",
    "correct": "Three",
    "choices": [
      "Three",
      "One",
      "Two",
      "Five"
    ],
    "why": "This particular training drill is a three-firefighter flat-shoulder carry. Other ladder lengths, weights and carry techniques require crew sizes specified by the department."
  },
  {
    "stem": "How are the sections of an aerial device arranged?",
    "context": "Aerial devices",
    "prompt": "How do the sections of a telescoping aerial ladder extend to increase its reach?",
    "correct": "They slide outward from one another",
    "choices": [
      "They slide outward from one another",
      "They unfold only around a single fixed hinge",
      "They detach and are tied together",
      "They extend by swinging a roof hook out"
    ],
    "why": "A telescoping aerial ladder extends by sliding nested sections outward. Other aerial devices may have articulating boom designs, so telescoping does not describe every aerial device."
  },
  {
    "stem": "What are the three types of ladder beam construction?",
    "context": "Ladder construction",
    "prompt": "Which broad construction categories are used for fire-service ground-ladder beams, with an I-shaped beam being one example of a solid-beam design?",
    "correct": "Trussed beam and solid beam",
    "choices": [
      "Trussed beam and solid beam",
      "Roof hook and halyard beam",
      "Bed and fly beam only",
      "Folding and aerial beam"
    ],
    "why": "Ground-ladder construction is commonly grouped into trussed and solid beam designs; a solid I-beam is one of the possible solid cross-sections."
  }
];
for (const expected of correctedLadderV133) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter==="ch12"), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
    assert.equal(x.choices.map(c=>c.text).slice().sort().join("\n"),expected.choices.slice().sort().join("\n"));
    assert.equal(x.choices.filter(c=>c.isCorrect).length,1);
  }
}
console.log("PASS: v133 ground ladders: 15 distinct corrections and chapter/exam parity.");

const correctedLadderV134 = [
  {
    "stem": "Which conditions would require moving quickly out of danger?",
    "context": "Working from a ladder",
    "prompt": "While a firefighter is working from a ground ladder, which change presents an immediate fire-exposure hazard?",
    "correct": "Flames suddenly emerging from a nearby window and threatening the ladder position",
    "choices": [
      "Flames suddenly emerging from a nearby window and threatening the ladder position",
      "The firefighter receives a routine radio update",
      "The incident commander changes the radio channel",
      "A correctly secured ladder remains at its assigned location"
    ],
    "why": "Rapid fire extension near the ladder can threaten the climber and the escape route. Notify command and withdraw to a safe position using the trained procedure. Loose equipment or shifting footing also require prompt attention.",
    "chapter": "ch12"
  },
  {
    "stem": "What is a guide?",
    "context": "Extension ladder parts",
    "prompt": "What is the purpose of the guide on a fire-service extension ladder?",
    "correct": "Keep the moving fly section aligned as it extends and retracts",
    "choices": [
      "Keep the moving fly section aligned as it extends and retracts",
      "Lock the fly section at the chosen height",
      "Stop the fly at its maximum extension",
      "Provide the rope used to raise the fly"
    ],
    "why": "The guide maintains the fly's alignment as it moves relative to the bed or lower section. Locks, stops and the halyard have different functions.",
    "chapter": "ch12"
  },
  {
    "stem": "What is an aerial ladder?",
    "context": "Categories of ladders",
    "prompt": "Which ladder is a powered, permanently apparatus-mounted device rather than a portable ground ladder?",
    "correct": "A telescoping aerial ladder",
    "choices": [
      "A telescoping aerial ladder",
      "A single-wall ground ladder",
      "A portable extension ladder",
      "An attic ladder"
    ],
    "why": "A telescoping aerial ladder is a mechanically operated ladder mounted on fire apparatus. A portable extension ladder, by contrast, is carried and placed separately.",
    "chapter": "ch12"
  },
  {
    "stem": "What is a flange on an I-beam ladder?",
    "context": "I-beam ladders",
    "prompt": "On a ground ladder with an I-shaped beam cross-section, what are the two outer portions joined by the central web called?",
    "correct": "Flanges",
    "choices": [
      "Flanges",
      "Rungs",
      "Guides",
      "Spurs"
    ],
    "why": "The flanges form the outer portions of the I-shaped cross-section; the web joins them. The orientation of the ladder does not change their names.",
    "chapter": "ch12"
  },
  {
    "stem": "What structure can a ladder be used to create?",
    "context": "Uses of ladders",
    "prompt": "Before using any ladder as a horizontal bridge during a technical rescue, what must be verified?",
    "correct": "The equipment is designed and approved for that use, with a trained team following its limits",
    "choices": [
      "The equipment is designed and approved for that use, with a trained team following its limits",
      "Any ordinary ground ladder can be loaded horizontally without restriction",
      "A ladder's vertical climbing rating automatically permits horizontal bridging",
      "A ladder is safe as a bridge if its roof hooks are open"
    ],
    "why": "A normal ground ladder must not be used horizontally as a bridge unless it is specifically designed and approved for that application. Follow the manufacturer and trained rescue procedure.",
    "chapter": "ch12"
  },
  {
    "stem": "What is the fly section?",
    "context": "Extension ladder parts",
    "prompt": "Which parts of a multisection portable extension ladder are called fly sections?",
    "correct": "The movable sections that extend relative to the bed or lower sections",
    "choices": [
      "The movable sections that extend relative to the bed or lower sections",
      "Only the fixed bed section",
      "The strips that keep the sections aligned",
      "The rope that operates the extension"
    ],
    "why": "The fly is a movable ladder section; a multisection extension ladder may have more than one fly. The bed is its base section.",
    "chapter": "ch12"
  },
  {
    "stem": "What does the firefighter do before placing the roof ladder on the roof?",
    "context": "Skill Drill 12-15: deploying a roof ladder",
    "prompt": "When placing a roof ladder from a climbing ladder using a trained method that requires releasing a handhold, what must the firefighter establish first?",
    "correct": "Secure support on the climbing ladder using the approved positioning technique",
    "choices": [
      "Secure support on the climbing ladder using the approved positioning technique",
      "Both hands off the climbing ladder before establishing support",
      "A loose climbing-ladder halyard",
      "A roof ladder with its hooks deliberately disengaged"
    ],
    "why": "Establish secure support before changing grips or moving the roof ladder, using the academy's approved positioning technique. Verify the climbing ladder and roof-ladder placement and coordinate the roof operation.",
    "chapter": "ch12"
  },
  {
    "stem": "What can one firefighter do if enough firefighters are present?",
    "context": "Rescue from a ladder",
    "prompt": "When enough firefighters are available during a ladder rescue of a conscious occupant, what communication assignment can be given to a firefighter while the others raise the ladder?",
    "correct": "Maintain contact with the occupant and give clear instructions",
    "choices": [
      "Maintain contact with the occupant and give clear instructions",
      "Tell the occupant to jump before the ladder arrives",
      "End communication until the ladder is climbed",
      "Direct the occupant to move onto an unsecured ladder"
    ],
    "why": "A designated firefighter can communicate with a conscious occupant while the ladder crew prepares a controlled rescue. Keep command informed and follow the rescue plan.",
    "chapter": "ch12"
  },
  {
    "stem": "Where are the staypoles planted when the ladder is positioned correctly?",
    "context": "Bangor ladders",
    "prompt": "When selecting an operating location for a large pole ladder equipped with staypoles, what additional space must be considered?",
    "correct": "Clear working space for the staypoles and their assigned firefighters",
    "choices": [
      "Clear working space for the staypoles and their assigned firefighters",
      "Space only for the two main ladder beams",
      "Space beneath the apparatus for roof hooks",
      "Space only for the climbing firefighter's feet"
    ],
    "why": "A pole-ladder crew needs room for the ladder and its staypoles so the assigned personnel can control and stabilize the assembly using the approved technique.",
    "chapter": "ch12"
  },
  {
    "stem": "With what must firefighters be familiar when selecting a ladder?",
    "context": "Selecting the ladder",
    "prompt": "What should a firefighter know about the ground ladders normally carried on the assigned apparatus when selecting one for a task?",
    "correct": "Their types, available lengths, rated limitations and storage locations",
    "choices": [
      "Their types, available lengths, rated limitations and storage locations",
      "Only the warranty expiration dates",
      "Only the dates of the fleet's latest annual tests",
      "Only the color of each ladder"
    ],
    "why": "Know the capabilities and location of the assigned apparatus ladders so the crew can select a suitable ladder within its limits.",
    "chapter": "ch12"
  },
  {
    "stem": "Which firefighter extends the fly section?",
    "context": "Skill Drill 12-9: two-firefighter flat raise",
    "prompt": "Under the Monmouth County Fire Academy (New Jersey) two-firefighter ground-ladder procedure, which firefighter operates the halyard after the ladder reaches vertical?",
    "correct": "The inside firefighter, positioned between the ladder and the building",
    "choices": [
      "The inside firefighter, positioned between the ladder and the building",
      "The outside firefighter, positioned away from the building",
      "Both firefighters pull the halyard simultaneously",
      "The apparatus driver, regardless of assignment"
    ],
    "why": "Monmouth County assigns extension and retraction to the inside or halyard firefighter. Other academies may assign the outside firefighter; follow the specified local drill rather than treating one method as universal.",
    "chapter": "ch12"
  },
  {
    "stem": "Where does the middle firefighter move at the start of the three-firefighter flat raise?",
    "context": "Skill Drill 12-11: three-firefighter flat raise",
    "prompt": "In Monmouth County Fire Academy's three-firefighter flat raise, a footer and one tip firefighter are already assigned. Where is the third firefighter assigned?",
    "correct": "At the tip to assist the other raising firefighter",
    "choices": [
      "At the tip to assist the other raising firefighter",
      "At the butt as a second footer",
      "At the wall as the sole raising firefighter",
      "Away from the ladder as the only safety observer"
    ],
    "why": "The Monmouth County three-person flat raise assigns two firefighters to the raising end and one to control the foot. A fourth firefighter, if available, can monitor hazards.",
    "chapter": "ch12"
  },
  {
    "stem": "How is a roof ladder removed from the roof?",
    "context": "Skill Drill 12-15: deploying a roof ladder",
    "prompt": "After using the specified controlled carry-up method to place a roof ladder, how is it ordinarily removed when the crew is using that same method in reverse?",
    "correct": "Reverse the placement steps while maintaining positive control",
    "choices": [
      "Reverse the placement steps while maintaining positive control",
      "Release the ladder and slide it unattended down the roof",
      "Drop it from the edge after clearing the area",
      "Fold its hooks while personnel are still relying on it"
    ],
    "why": "Reverse the approved carry-up placement method while controlling the ladder and maintaining secure support. Other trained retrieval techniques may be used as appropriate.",
    "chapter": "ch12"
  },
  {
    "stem": "How easily are ladders damaged?",
    "context": "Inspection and maintenance",
    "prompt": "Why should firefighters inspect a fire-service ground ladder before use and again after use as required by department procedures?",
    "correct": "Damage or defects can develop during handling and operations",
    "choices": [
      "Damage or defects can develop during handling and operations",
      "Damage occurs only after years of storage",
      "A ladder is immune to damage during emergency operations",
      "Service testing makes all routine inspections unnecessary"
    ],
    "why": "Operational handling and exposure can damage a ladder or its components. Inspect it at required intervals and after use; remove it from service if unsafe and arrange assessment.",
    "chapter": "ch12"
  },
  {
    "stem": "What must be done with all inspections?",
    "context": "Inspection and maintenance",
    "prompt": "What should firefighters do with the results of a completed ground-ladder inspection under their department's documentation procedure?",
    "correct": "Enter the findings and any defects in the required inspection record",
    "choices": [
      "Enter the findings and any defects in the required inspection record",
      "Rely only on the inspector's memory",
      "Record only the color of the ladder",
      "Discard all inspection results once the ladder is stored"
    ],
    "why": "Document inspection results using the department's required record and report any unsafe findings. Records support maintenance and service-test history.",
    "chapter": "ch12"
  },
  {
    "stem": "What do control valves allow?",
    "context": "Control and shut-off valves",
    "prompt": "In a municipal water distribution system that supplies fire hydrants, what is the primary purpose of sectional isolation (shut-off) valves?",
    "correct": "To shut off specific sections of the water main for repair or maintenance",
    "choices": [
      "To shut off specific sections of the water main for repair or maintenance",
      "To increase water pressure by adding energy to the water",
      "To draw water from a pond or other static source",
      "To operate each nozzle outlet on a wet-barrel hydrant"
    ],
    "why": "Sectional isolation valves close off a portion of the distribution piping. Other types of control valves may regulate pressure, and a pump adds energy to increase water pressure. A hydrant outlet valve serves a different purpose. This question refers specifically to isolation valves in water mains.",
    "chapter": "ch10"
  },
  {
    "stem": "Where are control valves installed?",
    "context": "Control and shut-off valves",
    "prompt": "Where are sectional isolation (shut-off) valves typically installed in a municipal water distribution system?",
    "correct": "At intervals along the piping and at appropriate branch locations",
    "choices": [
      "At intervals along the piping and at appropriate branch locations",
      "Only inside the water treatment facility",
      "Only at the base of each hydrant",
      "Only inside fire apparatus pumps"
    ],
    "why": "Isolation valves are distributed throughout water main networks so operators can interrupt a limited area for repairs rather than shutting down the whole system.",
    "chapter": "ch10"
  },
  {
    "stem": "How is a gate valve defined in this chapter?",
    "context": "Dry barrel hydrants",
    "prompt": "What is the function of a separate hose gate (gate valve) fitted to an outlet of a municipal dry-barrel fire hydrant?",
    "correct": "To control water flow through that particular outlet independently of the other outfitted outlets",
    "choices": [
      "To control water flow through that particular outlet independently of the other outfitted outlets",
      "To operate the hydrant's main underground shut-off valve",
      "To isolate an entire section of the municipal water main",
      "To increase the supply pressure by acting as a pump"
    ],
    "why": "An outlet hose gate controls flow at the particular connection; it is distinct from the valve at the base of a dry-barrel hydrant and from sectional distribution valves. Do not confuse a pressurized dry-barrel hydrant with a dry hydrant used for drafting.",
    "chapter": "ch10"
  }
];
for (const expected of correctedLadderV134) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter===expected.chapter), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
    assert.equal(x.choices.map(c=>c.text).slice().sort().join("\n"),expected.choices.slice().sort().join("\n"));
    assert.equal(x.choices.filter(c=>c.isCorrect).length,1);
  }
}
console.log("PASS: v134 ground ladders and water supply: 18 distinct corrections and chapter/exam parity.");

const correctedLadderV135 = [
  {
    "stem": "What is the final step of Skill Drill 12-1?",
    "context": "Skill Drill 12-1: clean, inspect, maintain, store",
    "prompt": "After completing routine cleaning and inspection of a fire department ground ladder, what record should firefighters update?",
    "correct": "The ladder maintenance and inspection record",
    "choices": [
      "The ladder maintenance and inspection record",
      "The apparatus fuel-purchase record",
      "The personnel training attendance roster",
      "The fire incident dispatch log"
    ],
    "why": "Record the inspection, maintenance performed and any deficiencies or out-of-service status in the ladder record, following department procedures.",
    "chapter": "ch12"
  },
  {
    "stem": "What are roof hooks checked for first?",
    "context": "Roof ladder inspection",
    "prompt": "When inspecting the pointed roof hooks on a fire service roof ladder, what condition of the hook tips helps them grip the roof?",
    "correct": "The tips are sharp and undamaged",
    "choices": [
      "The tips are sharp and undamaged",
      "The tips have been rounded smooth",
      "The tips are coated with a thick layer of grease",
      "The tips have the same gloss as the ladder beams"
    ],
    "why": "Inspect roof hook tips for sharpness and damage. Also verify that the hooks deploy and operate correctly, and check for rust, contamination and appropriate lubrication.",
    "chapter": "ch12"
  },
  {
    "stem": "What could bring a ladder into direct contact with flames?",
    "context": "Inspection and maintenance",
    "prompt": "A change in fire conditions exposes a ground ladder to direct flame contact. What must happen before the ladder is returned to service?",
    "correct": "Remove it from service and arrange inspection and required service testing",
    "choices": [
      "Remove it from service and arrange inspection and required service testing",
      "Return it to service after the surface feels cool",
      "Keep it available if the heat labels still look unchanged",
      "Wipe the ladder down and return it without testing"
    ],
    "why": "Direct or suspected direct flame exposure is a service-testing trigger, even when damage or a heat-label change is not obvious. Remove the ladder from service and have qualified personnel evaluate and test it.",
    "chapter": "ch12"
  },
  {
    "stem": "Which defects are beams checked for?",
    "context": "Inspecting components",
    "prompt": "When examining the main beams of a fire service ground ladder, which finding indicates possible structural damage?",
    "correct": "A crack, deep gouge or permanent deformation of a beam",
    "choices": [
      "A crack, deep gouge or permanent deformation of a beam",
      "A readable manufacturer identification label",
      "A clean beam surface with an intact finish",
      "An undamaged protective plate secured to the beam"
    ],
    "why": "The beams carry structural loads. Look for cracks, splits, gouges, distortion and other damage; remove a ladder with a suspected safety defect from service for evaluation.",
    "chapter": "ch12"
  },
  {
    "stem": "What are fiberglass surfaces inspected for?",
    "context": "Inspecting components",
    "prompt": "Which change to the surface finish of a fiberglass fire service ladder should be noted during inspection?",
    "correct": "A loss of its usual gloss",
    "choices": [
      "A loss of its usual gloss",
      "A legible heat indicator label",
      "A securely attached identification tag",
      "An intact, undamaged finish"
    ],
    "why": "Deterioration of the fiberglass finish can appear as loss of gloss. Also inspect the ladder for cracks, exposed fibers and other damage according to its manufacturer.",
    "chapter": "ch12"
  },
  {
    "stem": "What is done with a ladder that passes inspection or is repaired at the station?",
    "context": "Skill Drill 12-1: clean, inspect, maintain, store",
    "prompt": "Where should a cleaned ground ladder that has passed all required inspections and any necessary service tests be placed?",
    "correct": "In its designated apparatus mounting or protected storage location",
    "choices": [
      "In its designated apparatus mounting or protected storage location",
      "In the out-of-service equipment holding area",
      "Unsecured in the station driveway",
      "At a repair facility awaiting evaluation"
    ],
    "why": "Return a ladder to its designated secure mounting or protected storage only after it is cleared for use. If a repair or incident requires service testing, it must pass that testing before return.",
    "chapter": "ch12"
  },
  {
    "stem": "When must ladders be cleaned?",
    "context": "Cleaning ladders",
    "prompt": "When should fire service ground ladders be cleaned to maintain readiness and aid inspection?",
    "correct": "Routinely, after each use and before inspection",
    "choices": [
      "Routinely, after each use and before inspection",
      "Only before the annual service test",
      "Only after use at a structure fire",
      "Only when the ladder will be removed from the apparatus permanently"
    ],
    "why": "Routine cleaning, including after use and before inspection, helps expose defects and maintain readiness. Follow the manufacturer’s approved cleaning instructions.",
    "chapter": "ch12"
  },
  {
    "stem": "If inspection of a fire service ground ladder reveals a deficiency that affects safe use, what must happen to the ladder?",
    "context": "Inspection and maintenance",
    "prompt": "What must firefighters do when a fire service ground ladder inspection reveals damage that could compromise safe use?",
    "correct": "Tag and remove the ladder from service until properly repaired and cleared, including any required service testing",
    "choices": [
      "Tag and remove the ladder from service until properly repaired and cleared, including any required service testing",
      "Allow continued emergency use with a warning tag",
      "Discard it immediately without any qualified evaluation",
      "Keep it available for training until repairs can be scheduled"
    ],
    "why": "Remove the affected ladder from all use. Arrange qualified evaluation and repair, if repairable, and complete any required service testing before clearing it for use; otherwise retire it.",
    "chapter": "ch12"
  },
  {
    "stem": "According to what is lubricant selected and applied?",
    "context": "Skill Drill 12-1: clean, inspect, maintain, store",
    "prompt": "What determines the lubricant and method used on the moving components of a fire service ground ladder?",
    "correct": "The ladder manufacturer’s approved lubricant and maintenance instructions",
    "choices": [
      "The ladder manufacturer’s approved lubricant and maintenance instructions",
      "The lubricant used for any engine or pump in the station",
      "The type of paint on the apparatus body",
      "The schedule of the next annual service test alone"
    ],
    "why": "Use only products and application methods allowed by the manufacturer and department maintenance procedures. Keep lubricant off climbing surfaces.",
    "chapter": "ch12"
  },
  {
    "stem": "What are metal surfaces inspected for?",
    "context": "Inspecting components",
    "prompt": "During visual inspection of an aluminum fire service ground ladder, which surface condition should firefighters look for?",
    "correct": "Pitting or other evidence of corrosion",
    "choices": [
      "Pitting or other evidence of corrosion",
      "A clear, intact safety label",
      "An intact manufacturer-approved finish",
      "A clean, undamaged surface"
    ],
    "why": "Check metal parts for corrosion and deterioration, as well as other structural or hardware defects. Evaluate any suspected unsafe condition before returning the ladder to use.",
    "chapter": "ch12"
  },
  {
    "stem": "Why are ladders cleaned before each inspection?",
    "context": "Cleaning ladders",
    "prompt": "Why should fire service ground ladders be cleaned before a visual condition inspection?",
    "correct": "Dirt can conceal defects that need to be identified",
    "choices": [
      "Dirt can conceal defects that need to be identified",
      "Washing resets heat exposure indicators",
      "Cleaning replaces the need to examine each component",
      "Soap restores the rated strength of damaged beams"
    ],
    "why": "Removing dirt makes cracks, deformation, corrosion and similar defects easier to identify. Cleaning does not repair structural damage or substitute for testing.",
    "chapter": "ch12"
  },
  {
    "stem": "Which three parts of an extension ladder are lubricated?",
    "context": "Skill Drill 12-1: clean, inspect, maintain, store",
    "prompt": "Which group of extension ladder mechanisms may require approved lubrication during routine maintenance, depending on the manufacturer’s instructions?",
    "correct": "Pawl assemblies, guides and pulleys",
    "choices": [
      "Pawl assemblies, guides and pulleys",
      "Climbing rungs, butt spurs and rung walking surfaces",
      "Heat indicator labels, identification plates and electrical warning decals",
      "Halyard rope, rung stepping surfaces and butt plate traction surfaces"
    ],
    "why": "Follow the manufacturer’s directions for lubricating moving mechanisms such as pawls, guides and pulleys. Keep climbing and traction surfaces free of lubricant.",
    "chapter": "ch12"
  },
  {
    "stem": "What are wire-rope halyard extensions checked for?",
    "context": "Extension ladder inspection",
    "prompt": "On a multisection extension ladder with wire-rope halyard extensions, what cable condition helps the fly sections move together correctly when operated?",
    "correct": "The wire rope has the manufacturer-specified snugness with the ladder bedded",
    "choices": [
      "The wire rope has the manufacturer-specified snugness with the ladder bedded",
      "The wire rope has been polished to a high gloss",
      "The wire rope has been deliberately left loose in the bedded position",
      "The wire rope is coated with paint to match the ladder"
    ],
    "why": "Follow the manufacturer’s cable-tension check with the ladder bedded (fully retracted). Proper snugness helps synchronize the sections; also inspect for cable wear, corrosion and other defects.",
    "chapter": "ch12"
  },
  {
    "stem": "What follows the lubrication step?",
    "context": "Skill Drill 12-1: clean, inspect, maintain, store",
    "prompt": "After routine maintenance of the moving mechanisms on a ground ladder, what check helps confirm that the ladder operates as intended?",
    "correct": "Perform a functional check of the applicable moving components",
    "choices": [
      "Perform a functional check of the applicable moving components",
      "Return it to service without checking its movement",
      "Replace every heat exposure indicator regardless of condition",
      "Record the work without checking the ladder’s operation"
    ],
    "why": "Verify smooth movement and correct operation of the applicable mechanisms after maintenance. Record the work; any independent service-testing requirement still applies.",
    "chapter": "ch12"
  },
  {
    "stem": "Where does road grime and dirt build up on a ladder?",
    "context": "Cleaning ladders",
    "prompt": "A fire service ground ladder has been stored on a fire apparatus since its last use. Why may it still need routine cleaning?",
    "correct": "Road grime and dirt can accumulate while it is mounted on the apparatus",
    "choices": [
      "Road grime and dirt can accumulate while it is mounted on the apparatus",
      "The ladder loses its rated strength every time the apparatus moves",
      "A ladder must be repainted each time it is stored",
      "Apparatus storage automatically activates the heat indicator labels"
    ],
    "why": "Apparatus-mounted ladders may collect road dirt and other contamination even between uses. Clean, inspect and maintain them using the manufacturer’s instructions.",
    "chapter": "ch12"
  }
];
for (const expected of correctedLadderV135) {
  const copies = result.filter(x=>x.stem===expected.stem && x.context===expected.context);
  assert(copies.some(x=>x.chapter==="exam1") && copies.some(x=>x.chapter===expected.chapter), expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
    assert.equal(x.choices.map(c=>c.text).slice().sort().join("\n"),expected.choices.slice().sort().join("\n"));
    assert.equal(x.choices.filter(c=>c.isCorrect).length,1);
  }
}
console.log("PASS: v135 ground ladder maintenance: 15 distinct corrections and chapter/exam parity.");

// v136: all textbook-dependent stems independently phrased, with exact display parity.
const standaloneV136 = [
  {
    "stem": "What is the difference between an SOP and an SOG?",
    "context": "SOPs and SOGs",
    "rawCorrect": "An SOG can be varied due to operational need, while an SOP is followed routinely",
    "prompt": "What generally distinguishes a standard operating guideline (SOG) from a standard operating procedure (SOP)?",
    "correct": "An SOG can be varied due to operational need, while an SOP is followed routinely",
    "choices": [
      "An SOG can be varied due to operational need, while an SOP is followed routinely",
      "An SOP can be varied due to operational need, while an SOG is followed routinely",
      "An SOP is written and an SOG is understood by custom",
      "An SOG applies on the fire ground and an SOP applies in the station"
    ],
    "why": "The course distinguishes a guideline as allowing variation based on operational need. Actual authority to deviate depends on departmental rules, applicable law and incident command. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 1, SOPs and SOGs; Chapter 1 organizational directives, p. 14.",
    "copies": [
      "ch1",
      "exam1"
    ]
  },
  {
    "stem": "In which chapter of NFPA 1010 is Firefighter I defined?",
    "context": "Qualifications",
    "rawCorrect": "Chapter 5",
    "prompt": "Which NFPA standard consolidates professional qualifications for firefighters, including Firefighter I and II?",
    "correct": "NFPA 1010",
    "choices": [
      "NFPA 1010",
      "NFPA 10",
      "NFPA 72",
      "NFPA 13"
    ],
    "why": "NFPA 1010 (2024) consolidates several firefighter professional-qualification standards, including NFPA 1001. The other standards cover extinguishers, fire alarms and sprinkler systems.",
    "copies": [
      "ch1"
    ]
  },
  {
    "stem": "In which chapter of NFPA 1010 is Firefighter II defined?",
    "context": "Qualifications",
    "rawCorrect": "Chapter 6",
    "prompt": "Which qualification level builds on Firefighter I competencies with additional job performance requirements?",
    "correct": "Firefighter II",
    "choices": [
      "Firefighter II",
      "Firefighter I",
      "Fire Inspector I",
      "Fire Apparatus Driver/Operator only"
    ],
    "why": "Firefighter II builds on Firefighter I competencies. Refer to the applicable adopted professional-qualification standard and certification requirements.",
    "copies": [
      "ch1"
    ]
  },
  {
    "stem": "Where are the source, treatment facility, and storage located in a gravity-feed system?",
    "context": "Gravity-feed systems",
    "rawCorrect": "On high ground",
    "prompt": "In a purely gravity-fed water distribution system, where must the water storage be located relative to the users to provide pressure?",
    "correct": "On high ground",
    "choices": [
      "On high ground",
      "At the same elevation with no pump",
      "Below all users with no pump",
      "Elevation has no effect"
    ],
    "why": "Elevated storage creates static pressure from the difference in elevation. Treatment and source locations can vary.",
    "copies": [
      "ch10",
      "exam1"
    ]
  },
  {
    "stem": "How should outlet threads be left after inspection?",
    "context": "Inspecting hydrants",
    "rawCorrect": "Lightly greased",
    "prompt": "When a hydrant’s manufacturer and water utility authorize lubrication, how should its inspected outlet threads be maintained?",
    "correct": "Lightly greased",
    "choices": [
      "Lightly greased",
      "Painted",
      "Dry and bare",
      "Wrapped so that debris cannot reach them"
    ],
    "why": "The course describes lightly lubricated outlet threads. Use only utility-approved products and procedures appropriate to the hydrant and water system. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 10, Inspecting hydrants; Chapter 10 lecture outline, Inspecting Fire Hydrants.",
    "copies": [
      "ch10",
      "exam1"
    ]
  },
  {
    "stem": "What three things does a hydrant flow test require?",
    "context": "Testing hydrants",
    "rawCorrect": "Two adjacent hydrants on the same main and elevation, a flow meter, and a cap gauge",
    "prompt": "Which arrangement is suitable for a two-hydrant flow test on a level portion of the same water main?",
    "correct": "Two adjacent hydrants on the same main and elevation, a flow meter, and a cap gauge",
    "choices": [
      "Two adjacent hydrants on the same main and elevation, a flow meter, and a cap gauge",
      "One hydrant, a Pitot gauge, and a stopwatch",
      "Three hydrants on the same main and a flow meter",
      "Two hydrants at different elevations and a pressure gauge at the pump"
    ],
    "why": "Testing requires two adjacent hydrants on the same water main and elevation, a flow meter, and a cap gauge.",
    "copies": [
      "ch10",
      "exam1"
    ]
  },
  {
    "stem": "How many total feet of ground ladders must truck companies carry?",
    "context": "Ground ladder requirements",
    "rawCorrect": "115 feet",
    "prompt": "What determines whether the ground-ladder complement carried on an aerial apparatus is adequate for its intended service?",
    "correct": "Applicable apparatus requirements, ladder types and total length needed",
    "choices": [
      "Applicable apparatus requirements, ladder types and total length needed",
      "The aerial ladder length alone",
      "The number of seats in the cab",
      "The color of the ground ladders"
    ],
    "why": "Ground-ladder complements depend on apparatus classification, applicable standards and operational needs. Do not treat a single length as universal.",
    "copies": [
      "ch12",
      "exam1"
    ]
  },
  {
    "stem": "When must ladders be cleaned?",
    "context": "Cleaning ladders",
    "rawCorrect": "Regularly, after each use, and before each inspection",
    "prompt": "When should fire service ground ladders be cleaned to maintain readiness and aid inspection?",
    "correct": "Routinely, after each use and before inspection",
    "choices": [
      "Routinely, after each use and before inspection",
      "Only before the annual service test",
      "Only after use at a structure fire",
      "Only when the ladder will be removed from the apparatus permanently"
    ],
    "why": "Routine cleaning, including after use and before inspection, helps expose defects and maintain readiness. Follow the manufacturer’s approved cleaning instructions.",
    "copies": [
      "ch12",
      "exam1"
    ]
  },
  {
    "stem": "By how much is vertical reach shortened at the rescue angle?",
    "context": "Vertical reach and angles",
    "rawCorrect": "One foot for every 10 feet of vertical rise",
    "prompt": "For a ladder positioned at a 60-degree angle to the ground, what happens to its vertical reach compared with its extended length?",
    "correct": "Vertical reach is less than the ladder length",
    "choices": [
      "Vertical reach is less than the ladder length",
      "Vertical reach equals the ladder length",
      "Vertical reach exceeds the ladder length",
      "The angle has no effect on vertical reach"
    ],
    "why": "A ladder forms the hypotenuse of a right triangle. At 60 degrees, vertical reach is the length times sin(60°), approximately 87% of the ladder length before placement allowances. Use appropriate ladder selection and department procedures. The course’s one-foot-per-ten-foot guidance is approximate. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 12, Vertical reach and angles.",
    "copies": [
      "ch12",
      "exam1"
    ]
  },
  {
    "stem": "Which angle is safer for bringing a victim down?",
    "context": "Vertical reach and angles",
    "rawCorrect": "The 60-degree angle, because of its shallower slope",
    "prompt": "Compared with a normal climbing angle of about 75 degrees, how does an approved shallower-angle ladder rescue configuration affect ladder slope?",
    "correct": "It reduces the slope",
    "choices": [
      "It reduces the slope",
      "It increases the slope",
      "It makes the ladder vertical",
      "It does not change the slope"
    ],
    "why": "A smaller angle to the ground gives a shallower slope. Rescue placement must follow the approved method, manufacturer limitations and department procedures.",
    "copies": [
      "ch12",
      "exam1"
    ]
  },
  {
    "stem": "With which ladders is the two-firefighter flat raise commonly used?",
    "context": "Two-firefighter flat raise",
    "rawCorrect": "Midsized extension ladders up to 35 feet long",
    "prompt": "Which factor determines whether a two-firefighter raise is appropriate for an extension ladder?",
    "correct": "Ladder length and weight, crew capability and approved procedures",
    "choices": [
      "Ladder length and weight, crew capability and approved procedures",
      "The color of the ladder",
      "Whether the ladder was previously used indoors",
      "The presence of a single rung label"
    ],
    "why": "A two-firefighter raise may be appropriate for a midsized extension ladder; staffing and method depend on the ladder and conditions.",
    "copies": [
      "ch12",
      "exam1"
    ]
  },
  {
    "stem": "Which chapter is referenced for tying a clove hitch?",
    "context": "Skill Drill 12-7: tying the halyard",
    "rawCorrect": "Chapter 8, Ropes and Knots",
    "prompt": "Which hitch may be used as part of an approved method of securing an extension ladder halyard?",
    "correct": "Clove hitch",
    "choices": [
      "Clove hitch",
      "Sheet bend",
      "Water knot",
      "Figure-eight bend"
    ],
    "why": "A clove hitch may be included in an approved halyard-securing method. Follow the ladder manufacturer and department procedure.",
    "copies": [
      "ch12"
    ]
  },
  {
    "stem": "When assembling the textbook two-part Minuteman load, where does the nozzle sit before the shoulder-carried portion is stacked?",
    "context": "Minuteman hose load",
    "rawCorrect": "On the previously loaded hose, beneath the portion to be shoulder-carried",
    "prompt": "When assembling a two-part Minuteman hose load, where is the nozzle placed before the shoulder-carried portion is stacked?",
    "correct": "On the previously loaded hose, beneath the portion to be shoulder-carried",
    "choices": [
      "On the previously loaded hose, beneath the portion to be shoulder-carried",
      "At the front of the hose bed, away from the deployment end",
      "Under the first section at the very bottom of the bed",
      "In the side tray of the apparatus"
    ],
    "why": "The nozzle rests on the first two previously loaded lengths; the remaining hose is then stacked above it. In the completed shoulder-carried bundle, the nozzle is at the bottom of that bundle near the accessible deployment end, not on top of the completed stack. The nozzle and grab loops should remain accessible. Follow your department or academy loading configuration.",
    "copies": [
      "ch13",
      "exam1"
    ]
  },
  {
    "stem": "In the textbook flat-stacked triple-layer hose load, how is the folded bundle placed in the apparatus hose bed?",
    "context": "Triple-layer hose load",
    "rawCorrect": "Flat-stacked with the nozzle on top",
    "prompt": "How is the folded bundle placed in a flat-stacked triple-layer apparatus hose load?",
    "correct": "Flat-stacked with the nozzle on top",
    "choices": [
      "Flat-stacked with the nozzle on top",
      "On its edge in a U-shape",
      "Side to side on edge",
      "In loops protruding from the entire load"
    ],
    "why": "This question refers to the textbook flat-stacked triple-layer configuration in the apparatus bed, not the position of a nozzle during other hose-folding evolutions. The nozzle remains accessible at the deployment end. Apparatus configurations and department procedures can vary.",
    "copies": [
      "ch13",
      "exam1"
    ]
  },
  {
    "stem": "In the textbook rear-deploying flat-stacked triple-layer hose load, where is the nozzle positioned once the load is in the apparatus bed?",
    "context": "Triple-layer hose load",
    "rawCorrect": "On top near the rear deployment end, within reach",
    "prompt": "Where is the nozzle positioned in a completed rear-deploying, flat-stacked triple-layer hose load?",
    "correct": "On top near the rear deployment end, within reach",
    "choices": [
      "On top near the rear deployment end, within reach",
      "At the far front of the bed",
      "Trapped beneath the bottom layer",
      "Alongside the discharge outlet coupling"
    ],
    "why": "In this specific flat-stacked rear-deploying load, the nozzle is on top and reachable at the rear of the apparatus. This is not a universal rule for all hose loads; follow your department or academy configuration.",
    "copies": [
      "ch13"
    ]
  },
  {
    "stem": "How often should additional firefighters pick up the hose on a ladder?",
    "context": "Advancing up a ladder",
    "rawCorrect": "About every 25 ft",
    "prompt": "When an authorized hose advancement uses several firefighters to support the hose, what determines their support positions?",
    "correct": "Hose weight, route, safe ladder loading and approved crew procedure",
    "choices": [
      "Hose weight, route, safe ladder loading and approved crew procedure",
      "A fixed spacing regardless of conditions",
      "Only the locations of hose couplings",
      "No support is necessary once the nozzle is on the ladder"
    ],
    "why": "Support placement depends on route, hose load, crew requirements and ladder limitations; a fixed distance is not universal.",
    "copies": [
      "ch13",
      "exam1"
    ]
  },
  {
    "stem": "Which four types of attack can the incident commander choose from for an offensive operation?",
    "context": "Types of fire attack",
    "rawCorrect": "Direct, indirect, combination, and transitional",
    "prompt": "Which group consists of four fire-attack methods rather than equipment types or operational locations?",
    "correct": "Direct, indirect, combination and transitional",
    "choices": [
      "Direct, indirect, combination and transitional",
      "Interior, exterior, elevated and portable",
      "Deck gun, portable monitor, aerial and handline",
      "Size-up, locate, cool and salvage"
    ],
    "why": "These are the four methods grouped in the course; strategy, location and equipment categories are separate concepts.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "Where is the hose placed on the body in correct posture?",
    "context": "Handline body posture",
    "rawCorrect": "Under an armpit and pinned against a hip",
    "prompt": "In a low-kneeling nozzle-control posture, which body contact points can help support the handline?",
    "correct": "Under an armpit and against a hip",
    "choices": [
      "Under an armpit and against a hip",
      "Across both shoulders behind the neck",
      "Around the waist tied in place",
      "Under a boot without hand control"
    ],
    "why": "The described posture supports the hose against the body and transfers reaction forces through stable contact points. Follow the applicable training evolution and staffing requirements.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "Which part of the body is one of the three grounding points?",
    "context": "Handline body posture",
    "rawCorrect": "The kneeling outside leg",
    "prompt": "In a low-kneeling nozzle-control posture, which contact point helps transmit nozzle reaction to the ground?",
    "correct": "The kneeling outside leg",
    "choices": [
      "The kneeling outside leg",
      "The chin strap of the helmet",
      "The forward shoulder pressed against a wall",
      "The heel of an unsupported trailing boot"
    ],
    "why": "The illustrated posture directs force through the kneeling outside leg, the inner-leg elbow contact and hose. It is one taught technique, not a universal stance.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "How far away should the nozzle be positioned?",
    "context": "Managing the nozzle",
    "rawCorrect": "An arm's length away",
    "prompt": "What is the purpose of positioning the nozzle within the operator’s controlled reach in a low-kneeling handline posture?",
    "correct": "Maintain control of the bale and stream direction",
    "choices": [
      "Maintain control of the bale and stream direction",
      "Eliminate all nozzle reaction",
      "Allow the operator to release the hose completely",
      "Keep the nozzle behind the backup firefighter"
    ],
    "why": "The nozzle must remain under positive control; position depends on equipment and approved technique.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "How many firefighters does it take to advance a large handline?",
    "context": "Large handlines",
    "rawCorrect": "At least two",
    "prompt": "What should determine crew staffing when advancing a 2½-inch attack handline indoors?",
    "correct": "Nozzle reaction, hose movement, flow, crew capability and department procedure",
    "choices": [
      "Nozzle reaction, hose movement, flow, crew capability and department procedure",
      "One firefighter regardless of conditions",
      "Exactly four firefighters in every situation",
      "One firefighter at every hose coupling"
    ],
    "why": "A large handline requires sufficient trained personnel; the number may vary with the operation.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "When can one firefighter operate a large handline?",
    "context": "Large handlines",
    "rawCorrect": "When it is firmly anchored",
    "prompt": "What makes a properly trained single operator's stationary exterior large-handline setup different from advancing the line indoors?",
    "correct": "The hose is properly anchored or secured in the prescribed stationary setup",
    "choices": [
      "The hose is properly anchored or secured in the prescribed stationary setup",
      "The nozzle is set to wide fog regardless of reaction force",
      "The fire has already been knocked down, regardless of nozzle reaction",
      "The line is left unsupported"
    ],
    "why": "The example is a stationary exterior technique. Advancing and maneuvering a large line require suitable staffing and adherence to department procedure and equipment limits.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "How many firefighters are needed to advance and maneuver a 2 1/2-in. handline inside a building?",
    "context": "Large handlines",
    "rawCorrect": "Two",
    "prompt": "Which of these hose diameters is commonly classified as a large attack handline rather than a large-diameter supply line?",
    "correct": "2½ inches",
    "choices": [
      "2½ inches",
      "5 inches",
      "6 inches",
      "½ inch"
    ],
    "why": "The course discusses a two-firefighter method for a 2½-inch line. Actual safe staffing depends on flow, nozzle reaction, hose movement, crew capability and department procedures; more firefighters may be necessary. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 14, Large handlines; Chapter 14 lecture outline, Operating Large Handlines.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "What is made with the hose in the one-firefighter method?",
    "context": "One-firefighter method",
    "rawCorrect": "A large loop",
    "prompt": "In an approved stationary exterior large-handline setup using an anchored crossover, which arrangement forms the crossover?",
    "correct": "A large loop",
    "choices": [
      "A large loop",
      "A tight coil behind the nozzle with no secure crossover",
      "A series of doorway attack folds",
      "A hose wrapped around an apparatus wheel"
    ],
    "why": "The described stationary pressure loop controls reaction at a secured crossover. It is not a technique for solo interior hose advancement.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "What is the minimum rate at which master streams deliver water?",
    "context": "Master stream appliances",
    "rawCorrect": "350 gpm",
    "prompt": "Which characteristic distinguishes a master stream appliance from an ordinary attack handline?",
    "correct": "It is designed to deliver a comparatively high-volume stream with an appropriately rated appliance",
    "choices": [
      "It is designed to deliver a comparatively high-volume stream with an appropriately rated appliance",
      "It must always operate at exactly 150 gpm",
      "It is only used for fog streams",
      "It is designed to be carried and moved like a small handline while flowing"
    ],
    "why": "Master streams use rated appliances to deliver high-volume flows. Actual flow depends on appliance and nozzle ratings and water supply.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "Where is the gas shut-off valve located?",
    "context": "Shutting off gas service",
    "rawCorrect": "Outside of the structure",
    "prompt": "On a typical residential exterior gas-meter installation, where is the service shutoff valve located?",
    "correct": "On the exterior meter service piping outside the structure",
    "choices": [
      "On the exterior meter service piping outside the structure",
      "Inside the main electrical panel",
      "At the domestic water valve",
      "At the fire department connection"
    ],
    "why": "The example shows an exterior meter service valve, but actual locations vary. Identify the correct authorized control and coordinate with utility personnel.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "How many firefighters are needed to advance a hose up stairs?",
    "context": "Fires above ground level",
    "rawCorrect": "Two or more",
    "prompt": "For an upper-floor fire, which staffing approach is appropriate when moving an attack line up stairs?",
    "correct": "Two or more firefighters",
    "choices": [
      "Two or more firefighters",
      "One firefighter regardless of hose size or conditions",
      "Exactly four for every stairwell",
      "Exactly six for every stairwell"
    ],
    "why": "The course describes two or more; actual staffing depends on hose size, route, workload and conditions. Crew safety, protected access and backup are important.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "How do most gas stations label blended liquid fuel?",
    "context": "Blended liquid fuel vehicles",
    "rawCorrect": "E85",
    "prompt": "Which designation identifies a gasoline blend containing a high proportion of ethanol?",
    "correct": "E85",
    "choices": [
      "E85",
      "CNG",
      "LNG",
      "LPG"
    ],
    "why": "E85 identifies a high-ethanol gasoline blend; CNG and LNG identify forms of natural gas and LPG commonly denotes propane.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "What size of hose line should be used on a vehicle fire?",
    "context": "Attacking vehicle fires",
    "rawCorrect": "At least 1 1/2 in.",
    "prompt": "Which factor should guide selection of an attack line for a conventional passenger-vehicle fire?",
    "correct": "Required flow, fire conditions and department procedure",
    "choices": [
      "Required flow, fire conditions and department procedure",
      "Always choose a line no larger than one inch",
      "Always use a large-diameter supply hose as the attack line",
      "Always use a master stream"
    ],
    "why": "Select a sufficient attack flow and hose/nozzle configuration for fire conditions and approved procedures.",
    "copies": [
      "ch14"
    ]
  },
  {
    "stem": "What is used to break out windows if none are already open?",
    "context": "Fire in the passenger area",
    "rawCorrect": "A striking tool",
    "prompt": "If window access is required and authorized during a conventional passenger-vehicle fire, which tool category may be appropriate for glass removal?",
    "correct": "A striking tool",
    "choices": [
      "A striking tool",
      "The pick of a Halligan tool only",
      "A pry bar inserted along the hood",
      "A set of wire cutters from the apparatus"
    ],
    "why": "If not, use a striking tool to break out one or more windows.",
    "copies": [
      "ch14"
    ]
  },
  {
    "stem": "What is knocked out to gain access to the trunk?",
    "context": "Fire in the cargo area",
    "rawCorrect": "The taillight assembly on the side",
    "prompt": "When assessing a closed vehicle trunk during a fire, what should firefighters consider before attempting access?",
    "correct": "Vehicle construction, fire conditions and an approved safe access method",
    "choices": [
      "Vehicle construction, fire conditions and an approved safe access method",
      "Assume every vehicle has identical trunk construction",
      "Ignore potential energized components",
      "Assume every trunk is already open"
    ],
    "why": "Vehicle designs and hazards differ. Use incident command, assessment and the applicable manufacturer guidance.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "How far should a proximity key be moved from the vehicle?",
    "context": "Disabling a vehicle",
    "rawCorrect": "At least 16 feet",
    "prompt": "Why should proximity keys be secured at the distance specified by a vehicle’s emergency response guidance?",
    "correct": "Reduce the risk of accidental vehicle restart",
    "choices": [
      "Reduce the risk of accidental vehicle restart",
      "Increase the vehicle’s electrical charge",
      "Allow unrestricted operation of powered components",
      "Guarantee the vehicle battery is disconnected"
    ],
    "why": "The required isolation distance varies by vehicle; comply with model-specific emergency guidance.",
    "copies": [
      "ch14"
    ]
  },
  {
    "stem": "Where is the hose line advanced to?",
    "context": "Skill Drill 14-1: preparing for an interior attack",
    "rawCorrect": "The entry point of the structure",
    "prompt": "Where should an assigned attack line be staged before an authorized interior advance?",
    "correct": "To the designated entry point, ready for the assigned advance",
    "choices": [
      "To the designated entry point, ready for the assigned advance",
      "To the seat of the fire before the entry has been authorized",
      "To the roof even when the incident is on the ground floor",
      "To the far side of the fire compartment before assessing conditions"
    ],
    "why": "The setup phase places the line at the designated entry. Once the entry and advance are authorized, the line is advanced according to the incident plan and conditions.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "What is done to the windows, seats, doors, and trunk before shutting the motor off?",
    "context": "Skill Drill 14-15: immobilize and disable a vehicle",
    "rawCorrect": "Lower all automatic windows, move seats, unlock the doors, and open the trunk",
    "prompt": "If safe and consistent with the vehicle manufacturer’s emergency response guidance, which powered features may be positioned for access before electrical isolation of a conventional vehicle?",
    "correct": "Lower all automatic windows, move seats, unlock the doors, and open the trunk",
    "choices": [
      "Lower all automatic windows, move seats, unlock the doors, and open the trunk",
      "Close all windows and lock the doors for safety",
      "Break the windows and force the trunk lock open",
      "Leave them exactly as they were found"
    ],
    "why": "The drill describes positioning powered windows, seats, doors and trunk for access if it is safe and possible. Do not delay isolation or expose personnel to hazards to perform these steps; vehicle design and emergency response guides vary. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 14, Skill Drill 14-15: immobilize and disable a vehicle.",
    "copies": [
      "ch14",
      "exam1"
    ]
  },
  {
    "stem": "What are the two most common mortise locksets firefighters encounter?",
    "context": "Locksets",
    "rawCorrect": "Standard mortise locksets and Adams Rite mortise locksets",
    "prompt": "Which feature identifies a mortise lock, including conventional and narrow-stile designs?",
    "correct": "The lock body fits into a recessed pocket in the door edge",
    "choices": [
      "The lock body fits into a recessed pocket in the door edge",
      "A detachable shackle secures an external hasp",
      "The mechanism is attached entirely to the door surface",
      "The lock is a cylindrical assembly fitted only through a round cross-bore"
    ],
    "why": "A mortise lock has its body recessed into the door. Conventional mortise locks and narrow-stile Adams Rite mortise designs are examples; they differ from bored, surface-mounted and freestanding locks.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "From what are high-security padlock shackles made?",
    "context": "Locksets",
    "rawCorrect": "Case-hardened steel",
    "prompt": "Which shackle material is used in some high-security padlocks to improve resistance to cutting?",
    "correct": "Case-hardened steel",
    "choices": [
      "Case-hardened steel",
      "Soft unhardened aluminum",
      "Unreinforced plastic",
      "Untreated soft brass"
    ],
    "why": "The course describes case-hardened steel; actual high-security padlocks can use different alloys and protective designs.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "Which tools are the multiple-function tools?",
    "context": "Forcible entry tools",
    "rawCorrect": "THE PIG and the Fire Maul",
    "prompt": "Which pair consists of purpose-designed combination striking and forcible-entry hand tools?",
    "correct": "THE PIG and the Fire Maul",
    "choices": [
      "THE PIG and the Fire Maul",
      "A pair of ordinary needle-nose pliers and a wrench",
      "A K tool and a bent-end key tool",
      "A hose clamp and a nozzle spanner"
    ],
    "why": "The course groups these combination hand tools separately from primarily rotating and lock-pulling tools. Other tools can also serve multiple functions.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "Where is the door struck in the sledgehammer method?",
    "context": "Conventional forcible entry",
    "rawCorrect": "On or just above the tubular deadbolt",
    "prompt": "Which of these door configurations may be encountered during authorized inward-swinging wood-frame door forcible entry?",
    "correct": "A door fitted with a tubular deadbolt",
    "choices": [
      "A door fitted with a tubular deadbolt",
      "A door that slides vertically on tracks",
      "A glass revolving door with no conventional lock",
      "A rolling-steel overhead door"
    ],
    "why": "The described striking method is for a specific wood-frame configuration; assess other door and lock types separately.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "At what angle does the Halligan firefighter approach an inward-swinging door with the fork?",
    "context": "Conventional forcible entry",
    "rawCorrect": "45 degrees",
    "prompt": "What determines the initial positioning of a Halligan during authorized forcible entry?",
    "correct": "Door swing, frame, tool design and the approved technique",
    "choices": [
      "Door swing, frame, tool design and the approved technique",
      "One exact angle for every door",
      "The color of the door",
      "The size of the fire apparatus"
    ],
    "why": "Tool placement depends on door and frame construction and the approved technique; an exact angle is not universal.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "What is the easiest method of forcing a bored lockset?",
    "context": "Through-the-lock entry",
    "rawCorrect": "Use the large jaws on the S&D or Rex tool",
    "prompt": "During authorized forcible entry, which specialized tool category is designed for certain conventional key-in-knob bored locksets?",
    "correct": "A compatible lock-pulling tool",
    "choices": [
      "A compatible lock-pulling tool",
      "A window-breaking center punch",
      "A hydraulic ram for overhead doors",
      "A circular saw for cutting reinforced concrete"
    ],
    "why": "S&D and Rex tools are listed examples for suitable bored locksets. The least destructive effective method depends on urgency and the actual hardware.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "What is exposed when a bored lockset knob is removed?",
    "context": "Through-the-lock entry",
    "rawCorrect": "The operating spindle that connects the latch mechanism",
    "prompt": "Which part of a conventional bored lockset connects the handle to the latch?",
    "correct": "The spindle linking the handle and latch mechanism",
    "choices": [
      "The spindle linking the handle and latch mechanism",
      "The door hinge pin connecting its leaves",
      "The wall anchor securing a window bar",
      "The bottom rail of the overhead door"
    ],
    "why": "In this common bored-lock design the spindle transfers motion to the latch. Other configurations may differ.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "How many firefighters does cutting a padlock with a rotary saw require?",
    "context": "Rotary saw entry",
    "rawCorrect": "Two",
    "prompt": "When an approved rotary-saw operation requires a saw operator and a separate safety/support firefighter, how is the crew arranged?",
    "correct": "Two firefighters work together",
    "choices": [
      "Two firefighters work together",
      "One firefighter works independently with no assistance",
      "Four firefighters operate the same saw simultaneously",
      "A separate crew is required to raise the door before any assessment"
    ],
    "why": "The course specifies a two-person team for this evolution. Use equipment-specific guidance and departmental procedures.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "What wall should be avoided when breaching?",
    "context": "Breaching walls",
    "rawCorrect": "A poured concrete wall",
    "prompt": "Which wall construction is particularly difficult to breach and should be avoided if a safer access route is available?",
    "correct": "Reinforced poured concrete",
    "choices": [
      "Reinforced poured concrete",
      "A thin nonstructural gypsum partition",
      "An open doorway with no barrier",
      "A lightweight removable window screen"
    ],
    "why": "Poured concrete can be very difficult to breach. Assess structural loads, utilities, stability and incident command approval before any wall operation.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 15-2, which tools may be grasped with both hands?",
    "context": "Skill Drill 15-2 stutter-step",
    "rawCorrect": "An axe, a sledgehammer, or a Halligan",
    "prompt": "Which group consists of impact tools that may be used in approved wood-frame door forcible-entry operations?",
    "correct": "An axe, sledgehammer or Halligan",
    "choices": [
      "An axe, sledgehammer or Halligan",
      "A key tool, scraper bar or shove knife",
      "A window crank, nozzle and hose clamp",
      "A door closer, sash lock and strike plate"
    ],
    "why": "The technique uses an appropriate striking tool or Halligan as a battering ram when swing space is limited.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 15-6, how is the gap created?",
    "context": "Skill Drill 15-6 adze inward",
    "rawCorrect": "By rolling the tool vertically, up or down",
    "prompt": "Why is working clearance between a door and its frame useful during an authorized forcible-entry operation?",
    "correct": "It provides space for appropriate tool placement",
    "choices": [
      "It provides space for appropriate tool placement",
      "It guarantees the door is unlocked",
      "It eliminates all hazards behind the door",
      "It makes door swing irrelevant"
    ],
    "why": "Appropriate clearance can permit tool placement. Assess the door, hazards and authorized technique.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 15-7, where are the tips of the tool placed?",
    "context": "Skill Drill 15-7 hydraulic",
    "rawCorrect": "Into the seam between the door and the door stop, just above or below the lockset",
    "prompt": "Which door configuration is a common design application for compatible hydraulic door-spreading tools?",
    "correct": "An inward-swinging door in a metal frame",
    "choices": [
      "An inward-swinging door in a metal frame",
      "A revolving glass door with a central pivot",
      "A rolling overhead door that must be cut across its slats",
      "A fixed masonry glass-block wall"
    ],
    "why": "The course identifies inward-swinging metal-framed doors as a typical application. Tool suitability and placement vary by model and construction.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 15-8, where is the large head of the tool placed?",
    "context": "Skill Drill 15-8 bored lockset",
    "rawCorrect": "Behind the knob or lever",
    "prompt": "Which pair consists of specialized lock-pulling tools used by trained firefighters on compatible bored locksets?",
    "correct": "S&D tool or Rex tool",
    "choices": [
      "S&D tool or Rex tool",
      "J tool or duckbill padlock breaker",
      "A roof hook or hydraulic cutter",
      "An overhead-door cutting saw or piercing nozzle"
    ],
    "why": "The course identifies appropriate lock-pulling implements, with selection dependent on the particular hardware.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 15-8, how is the knob loosened?",
    "context": "Skill Drill 15-8 bored lockset",
    "rawCorrect": "Rock the tool slowly from side to side",
    "prompt": "Before selecting a specialized tool for authorized through-the-lock entry on a bored lockset, what must firefighters identify?",
    "correct": "The handle and cylinder configuration and which tool fits it",
    "choices": [
      "The handle and cylinder configuration and which tool fits it",
      "The window sash lock on the other side of the building",
      "The door color with no hardware inspection",
      "The assumption that every door has the same lockset"
    ],
    "why": "Tool selection depends on the lock design. Exact removal movements must be practiced on the training prop.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 15-8, what retracts the latch?",
    "context": "Skill Drill 15-8 bored lockset",
    "rawCorrect": "A flat-head screwdriver or needle-nose pliers turning the latch mechanism",
    "prompt": "Which component of a bored lockset transmits movement from the handle or knob to the latch?",
    "correct": "The operating spindle",
    "choices": [
      "The operating spindle",
      "The door closer arm",
      "The hinge pin",
      "The window sash"
    ],
    "why": "The operating spindle transfers movement of the handle or knob to the latch mechanism. The exact method of access varies with the hardware.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 15-14, where is the front of the J tool inserted?",
    "context": "Skill Drill 15-14 J tool",
    "rawCorrect": "Into the gap just above the panic hardware",
    "prompt": "Which hardware is a J tool designed for during authorized forcible-entry operations?",
    "correct": "Compatible panic hardware on an outward-swinging door set",
    "choices": [
      "Compatible panic hardware on an outward-swinging door set",
      "A window crank on a casement sash",
      "A threaded screw holding a hinge leaf",
      "The hidden shackle of a padlock"
    ],
    "why": "A J tool is intended for certain exit-hardware configurations. Use only as trained for an authorized emergency assignment.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 15-20, what is the fourth and final cut?",
    "context": "Skill Drill 15-20 hinged cut",
    "rawCorrect": "A horizontal cut at shoulder height from the opposite side back to the first cut",
    "prompt": "When sizing up an overhead metal door before authorized access, what feature is important to identify?",
    "correct": "Door construction and whether the panels are solid or interlocking",
    "choices": [
      "Door construction and whether the panels are solid or interlocking",
      "The paint color alone",
      "The address number on the building",
      "The number of nearby parked vehicles"
    ],
    "why": "Door construction affects selection of an approved access method. Assess hazards, layout and department procedures.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 15-21, what is used to grab the cut slats?",
    "context": "Skill Drill 15-21 slice and pull",
    "rawCorrect": "Locking pliers",
    "prompt": "Which overhead door construction is the slice-and-pull technique designed for when appropriate and authorized?",
    "correct": "A rolling steel door composed of interlocking slats",
    "choices": [
      "A rolling steel door composed of interlocking slats",
      "A single solid masonry wall",
      "A hinged pedestrian glass door",
      "A sectional wood door with no steel slats"
    ],
    "why": "The technique is designed for the slatted construction of rolling steel doors. Exact tool handling requires supervised practice.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 15-23, which tools are inserted between the sashes?",
    "context": "Skill Drill 15-23 vinyl windows",
    "rawCorrect": "The small head of an S&D tool, the adze of a Halligan, or an A tool",
    "prompt": "Which of these multipurpose forcible-entry hand tools also provides prying capability?",
    "correct": "Halligan",
    "choices": [
      "Halligan",
      "Hose pinch clamp",
      "Hydrant flow cap",
      "Sprinkler wrench"
    ],
    "why": "The Halligan is a multipurpose forcible-entry hand tool with prying and other functions. Tool selection depends on construction and the authorized operation.",
    "copies": [
      "ch15",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 16-13, what is checked about the throttle trigger?",
    "context": "Skill Drill 16-13 readiness check",
    "rawCorrect": "That it operates smoothly",
    "prompt": "What condition indicates proper operation of a powered ventilation unit’s throttle trigger?",
    "correct": "It moves smoothly without sticking or binding",
    "choices": [
      "It moves smoothly without sticking or binding",
      "It binds partway through its travel",
      "It is locked permanently in the open position",
      "It is disconnected from the throttle mechanism"
    ],
    "why": "The trigger should operate smoothly and return as specified by the manufacturer. The original choices described more than one potentially desirable property. Follow the equipment manual. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 16, Skill Drill 16-13 readiness check; Chapter 16, Skill Drill 16-13.",
    "copies": [
      "ch16",
      "exam1"
    ]
  },
  {
    "stem": "How does NFPA 1951 define search?",
    "context": "The mission of search and rescue",
    "rawCorrect": "Land-based efforts to find victims or recover bodies",
    "prompt": "Which action is primarily a search task rather than a rescue or suppression task?",
    "correct": "Locating a victim in an assigned area",
    "choices": [
      "Locating a victim in an assigned area",
      "Physically moving a located victim to safety",
      "Providing medical care in a safe area",
      "Transporting a rescued patient to hospital"
    ],
    "why": "Searching locates victims; rescue removes them from hazardous environments. Medical care follows removal to a safer location as appropriate.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "When does the search and rescue team enter during a transitional attack?",
    "context": "Coordination with fire suppression",
    "rawCorrect": "When the attack transitions to the interior for final suppression",
    "prompt": "During a transitional attack, when may an assigned search team enter following exterior cooling if incident command determines conditions are suitable?",
    "correct": "During the transition to interior operations",
    "choices": [
      "During the transition to interior operations",
      "Before the exterior cooling phase begins in this example",
      "Only after every fire has been completely extinguished",
      "Automatically when the exterior stream first opens"
    ],
    "why": "The example transitions from exterior cooling to interior operations. Search entry is coordinated by incident command with suppression, ventilation, available resources and tenability; there is no automatic entry rule.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "In which direction are higher-level floors searched?",
    "context": "Search priorities",
    "rawCorrect": "From the top floor down",
    "prompt": "After the fire floor and floor immediately above it have been searched in a typical low-rise structure, how are the remaining higher floors normally prioritized when conditions permit?",
    "correct": "From the top floor down",
    "choices": [
      "From the top floor down",
      "From the fire floor upward only",
      "In random floor order",
      "From the middle of the building outward"
    ],
    "why": "The typical sequence assigns remaining upper floors from the top down. High-rise stack effect, actual victim reports, hazards and command priorities may require a different sequence.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "What makes floors below the fire floor a priority?",
    "context": "Search priorities",
    "rawCorrect": "A risk of collapse",
    "prompt": "Which hazard may increase the priority of assessing levels below the fire floor, even if occupants have not been reported there?",
    "correct": "A risk of structural collapse affecting those levels",
    "choices": [
      "A risk of structural collapse affecting those levels",
      "The mere existence of utility equipment there",
      "A preference to start at the lowest floor regardless of conditions",
      "The absence of an assigned company on the upper floors"
    ],
    "why": "Floors below the fire floor are generally a lower search priority in the course sequence, but collapse risk or actual life hazards can change assessments and assignments. Never enter an untenable area merely because of that hazard.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "What is the standard search method?",
    "context": "Primary search methods",
    "rawCorrect": "A search by a team of at least two firefighters using a left- or right-handed pattern along the outside wall of rooms",
    "prompt": "Which description identifies a systematic wall-oriented primary search by a firefighter team?",
    "correct": "Two or more firefighters search together systematically, maintaining contact with the interior face of a room’s perimeter wall and following a left- or right-hand pattern",
    "choices": [
      "Two or more firefighters search together systematically, maintaining contact with the interior face of a room’s perimeter wall and following a left- or right-hand pattern",
      "An officer remains outside the room while directing one to three searchers inside (oriented search)",
      "A team enters through a window and isolates the room (O-VEIS)",
      "An anchor manages a rope connecting the search team (team search)"
    ],
    "why": "In a standard room search, follow the room’s boundary wall from inside the building using a consistent left- or right-hand pattern. The term perimeter wall means the wall enclosing the room, not necessarily the building’s exterior wall.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "How many people make up an O-VEIS search team?",
    "context": "Primary search methods",
    "rawCorrect": "An officer or team leader and one searcher",
    "prompt": "Which personnel roles make up a two-person O-VEIS search team?",
    "correct": "An officer or designated team leader and one searcher",
    "choices": [
      "An officer or designated team leader and one searcher",
      "An anchor person and at least two rope searchers",
      "One officer acting alone",
      "One searcher operating without a leader"
    ],
    "why": "The course describes an oriented-vent-enter-isolate-search team with a leader and one searcher. This asks about roles, not rank or headcount alone. Follow department procedures and command.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "How many types of simple victim carry are there?",
    "context": "Simple victim carries",
    "rawCorrect": "Four",
    "prompt": "Which consideration is most important when choosing a simple victim-carry technique?",
    "correct": "Victim condition, rescuer capability and route",
    "choices": [
      "Victim condition, rescuer capability and route",
      "The number of techniques listed in a manual",
      "Always use the same carry for every victim",
      "The color of the rescue equipment"
    ],
    "why": "Select a trained technique appropriate to the victim, personnel, route and hazards.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "For which victims is the two-person seat carry used?",
    "context": "Simple victim carries",
    "rawCorrect": "Victims who are disabled or paralyzed",
    "prompt": "Which victim is a suitable candidate for a two-person seat carry if assessment indicates the technique is appropriate?",
    "correct": "A conscious person with a mobility impairment who cannot walk and needs a two-rescuer carry",
    "choices": [
      "A conscious person with a mobility impairment who cannot walk and needs a two-rescuer carry",
      "A person who can walk independently and needs no physical assistance",
      "An unresponsive person needing an emergency drag from immediate danger",
      "A person who can safely leave on their own with verbal directions"
    ],
    "why": "The seat carry is a two-rescuer option for a suitable conscious victim with limited mobility who cannot walk. Select the safest approved movement technique for the individual and situation.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "How many types of emergency drag are there?",
    "context": "Emergency drags",
    "rawCorrect": "Six",
    "prompt": "When might an emergency drag be appropriate instead of a carry?",
    "correct": "When immediate removal is necessary and lifting is impractical",
    "choices": [
      "When immediate removal is necessary and lifting is impractical",
      "Whenever the victim can walk unassisted",
      "Only when there is no hazard at all",
      "Whenever a stretcher is available and time is not critical"
    ],
    "why": "Emergency movement depends on the immediate danger, victim condition and trained rescuer capability.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "How many firefighters are needed for a ladder rescue?",
    "context": "Ladder rescues",
    "rawCorrect": "At least two",
    "prompt": "In a coordinated ground-ladder window rescue requiring one firefighter inside and one receiving on the ladder, how many firefighters are required in those two roles?",
    "correct": "Two firefighters",
    "choices": [
      "Two firefighters",
      "One firefighter",
      "Three firefighters in every case",
      "Four firefighters in every case"
    ],
    "why": "The basic procedure requires at least two firefighters: one helps the person onto the ladder from inside and another assists the descent. A large or unconscious victim, ladder placement, or local procedure may require additional personnel.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 17-1, what may be used to gain access to the site?",
    "context": "Skill Drill 17-1 standard search",
    "rawCorrect": "Hand tools or ground ladders",
    "prompt": "Which combination identifies common basic equipment used to gain access during a primary search?",
    "correct": "Hand tools or ground ladders",
    "choices": [
      "Hand tools or ground ladders",
      "An aerial ladder or a platform",
      "A rotary saw with a masonry blade",
      "A hydraulic spreader with door tips"
    ],
    "why": "Hand tools and ground ladders are the examples in the drill; other tools or aerial devices can be appropriate depending on the building and assignment. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 17, Skill Drill 17-1 standard search.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 17-2, how many side crawls do searchers perform as necessary?",
    "context": "Skill Drill 17-2 oriented search",
    "rawCorrect": "Two to three",
    "prompt": "During an oriented room search, what determines the number of side crawls needed?",
    "correct": "Room size, layout and search coverage",
    "choices": [
      "Room size, layout and search coverage",
      "Exactly two regardless of room size",
      "Exactly three regardless of obstacles",
      "The number printed on the firefighter’s helmet"
    ],
    "why": "The crew must search the assigned area systematically and maintain orientation and accountability.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 17-5, how must the firefighters move?",
    "context": "Skill Drill 17-5 two-person assist",
    "rawCorrect": "They must coordinate their movements and move slowly",
    "prompt": "A responsive victim can bear some weight but cannot walk safely without assistance. Which description matches a two-person walking assist?",
    "correct": "Two rescuers support the victim while assisting movement",
    "choices": [
      "Two rescuers support the victim while assisting movement",
      "The victim bears all weight without support",
      "Only one rescuer is present",
      "The technique is intended for an unresponsive victim"
    ],
    "why": "A walking assist requires an appropriate responsive victim who can participate; choose another approved method if the victim cannot bear weight.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 17-7, where do the firefighters place their free arms?",
    "context": "Skill Drill 17-7 seat carry",
    "rawCorrect": "Under the victim's knees",
    "prompt": "A conscious victim cannot walk and must be moved along a narrow corridor and down stairs. Which carry uses a sturdy chair, if appropriate for the victim’s condition?",
    "correct": "Two-person chair carry",
    "choices": [
      "Two-person chair carry",
      "Two-person seat carry",
      "Two-person extremity carry",
      "Cradle-in-arms carry"
    ],
    "why": "A chair carry uses a sufficiently strong chair and two rescuers and is specifically described as useful for doorways, narrow corridors and stairs. The actual method must be appropriate for the victim and hazards.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 17-10, how does the rescuer rise?",
    "context": "Skill Drill 17-10 clothes drag",
    "rawCorrect": "Lift with your legs until you are fully upright",
    "prompt": "During an emergency clothes drag, which part of the victim should be supported to reduce injury?",
    "correct": "The head",
    "choices": [
      "The head",
      "Only the feet",
      "Only the wrists",
      "Only the fingers"
    ],
    "why": "The course emphasizes supporting the victim’s head while grasping suitable clothing near the collar and shoulders. Emergency movement should use approved techniques and be appropriate to the hazard.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 17-11, how is the victim first laid?",
    "context": "Skill Drill 17-11 blanket drag",
    "rawCorrect": "Supine, or face up, on the ground",
    "prompt": "Which readily available material can serve as a substitute for a blanket in an emergency blanket drag if it is suitable and strong enough?",
    "correct": "A suitable large sheet or rug",
    "choices": [
      "A suitable large sheet or rug",
      "A small strip of adhesive tape",
      "A rigid door hinge",
      "A narrow electrical cord"
    ],
    "why": "The course lists a sheet, blanket, curtain or rug as possible material for a blanket drag. Use only material suitable for the victim and circumstances.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 17-12, where does the rescuer kneel?",
    "context": "Skill Drill 17-12 standing drag",
    "rawCorrect": "At the head of the supine victim",
    "prompt": "Which victim condition may warrant a standing drag when immediate emergency movement is necessary?",
    "correct": "Unconsciousness or disorientation when emergency movement is needed",
    "choices": [
      "Unconsciousness or disorientation when emergency movement is needed",
      "Ability to evacuate independently without assistance",
      "A conscious victim able to walk with verbal guidance alone",
      "A small child adequately supported in a nonemergency carry"
    ],
    "why": "The chapter describes the standing drag as an option for moving a victim who is unconscious or disoriented. Choose the appropriate trained technique based on danger, condition and resources.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 17-13, where is the webbing placed on the victim?",
    "context": "Skill Drill 17-13 webbing sling drag",
    "rawCorrect": "Behind the victim's back, just below the armpits",
    "prompt": "Where is a properly applied webbing sling positioned to provide a secure grip on the victim’s upper body during an emergency drag?",
    "correct": "Around the chest and under the armpits",
    "choices": [
      "Around the chest and under the armpits",
      "Around the waist above the hips",
      "Around the neck",
      "Around the knees and thighs"
    ],
    "why": "The course describes positioning a suitable webbing sling around the chest and beneath the armpits, while protecting the head and neck. This is an emergency movement technique requiring training.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 17-14, what is tied together?",
    "context": "Skill Drill 17-14 firefighter drag",
    "rawCorrect": "The victim's wrists",
    "prompt": "Which victim situation is a firefighter drag designed to address?",
    "correct": "An endangered victim heavier than the rescuer can lift or carry",
    "choices": [
      "An endangered victim heavier than the rescuer can lift or carry",
      "A responsive victim who can walk independently",
      "A small child safely supported by one rescuer in a carry",
      "A victim leaving safely through verbal directions alone"
    ],
    "why": "The firefighter drag is an emergency movement technique useful when a victim is too heavy for the rescuer to lift or carry. Use only trained and appropriate techniques for the circumstances.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 17-16, at what angle is the ladder placed?",
    "context": "Skill Drill 17-16 conscious victim",
    "rawCorrect": "The 60-degree rescue angle",
    "prompt": "What is the normal approximate angle to the ground for positioning a fire service ground ladder for climbing, when appropriate for the ladder and task?",
    "correct": "75 degrees",
    "choices": [
      "75 degrees",
      "60 degrees",
      "45 degrees",
      "90 degrees"
    ],
    "why": "Normal climbing placement is approximately 75 degrees. Specialized rescues can require a different approved configuration; follow manufacturer and department requirements.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 17-16, what does the first firefighter do?",
    "context": "Skill Drill 17-16 conscious victim",
    "rawCorrect": "Climbs the ladder, makes contact with the victim, and climbs inside the window to assist",
    "prompt": "During a coordinated ground-ladder window rescue of a conscious victim, what is the role of the firefighter inside the room?",
    "correct": "Helps the victim get onto the secured ladder",
    "choices": [
      "Helps the victim get onto the secured ladder",
      "Descends before assisting the victim onto the ladder",
      "Remains inside to conduct a secondary search while the victim climbs out alone",
      "Moves the ladder away from the window during transfer"
    ],
    "why": "The course distinguishes the firefighter inside who assists the person onto the ladder from the firefighter who assists the descent. Secure placement and coordination are required.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 17-17, how are the second firefighter's legs positioned?",
    "context": "Skill Drill 17-17 unconscious victim",
    "rawCorrect": "One leg straight and the other horizontal to the ground with the knee at 90 degrees",
    "prompt": "During an approved ground-ladder window rescue of an unconscious victim, how is the victim transferred to the receiving firefighter?",
    "correct": "One or more firefighters inside transfer the victim to the firefighter on the ladder",
    "choices": [
      "One or more firefighters inside transfer the victim to the firefighter on the ladder",
      "The victim is expected to climb out unaided",
      "The receiving firefighter leaves the ladder so the victim can descend alone",
      "The victim is dropped to waiting personnel below"
    ],
    "why": "The course describes a coordinated transfer from firefighter(s) inside the building to a firefighter on the ladder. This is a demanding rescue that requires trained personnel and secure equipment.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 17-18, what must the firefighter's arms do during the descent?",
    "context": "Skill Drill 17-18 child or small adult",
    "rawCorrect": "Stay level",
    "prompt": "During an approved ground-ladder window rescue, how may a child or small adult of suitable size be supported by a trained firefighter?",
    "correct": "Cradled across the firefighter’s arms",
    "choices": [
      "Cradled across the firefighter’s arms",
      "Suspended by the wrists alone",
      "Allowed to descend alone regardless of consciousness",
      "Supported by an unsecured rope around the neck"
    ],
    "why": "The chapter describes cradling small adults and children across the firefighter’s arms. Ladder rescues require approved training, adequate staffing and a secured ladder.",
    "copies": [
      "ch17",
      "exam1"
    ]
  },
  {
    "stem": "Who does a firefighter take care of second?",
    "context": "Personal responsibility",
    "rawCorrect": "Their crew",
    "prompt": "After monitoring their own condition during operations, whom should a firefighter also routinely monitor for signs of fatigue or distress?",
    "correct": "Their crew",
    "choices": [
      "Their crew",
      "Only themselves",
      "Only members of the public",
      "No one until the incident ends"
    ],
    "why": "Crew members support one another by reporting fatigue, distress and rehabilitation needs.",
    "copies": [
      "ch20",
      "exam1"
    ]
  },
  {
    "stem": "What is a parallel attack?",
    "context": "Indirect attack tactics",
    "rawCorrect": "A method in which the control line is located parallel to the fire edge, at a distance of about 5 to 50 ft",
    "prompt": "Which control-line placement describes a parallel attack on a wildland fire?",
    "correct": "A line roughly parallel to and a suitable distance from the active edge",
    "choices": [
      "A line roughly parallel to and a suitable distance from the active edge",
      "A line always directly on the active edge",
      "A line built only perpendicular to the fire edge",
      "A line selected solely by compass direction"
    ],
    "why": "The NWCG definition places the line roughly parallel to the edge at a distance that permits effective work; separation depends on conditions.",
    "copies": [
      "ch21"
    ]
  },
  {
    "stem": "At what distance from the fire edge is the parallel attack control line built?",
    "context": "Indirect attack tactics",
    "rawCorrect": "5 to 50 ft",
    "prompt": "What determines the offset of the fireline during a parallel wildland attack?",
    "correct": "Fire behavior, terrain, fuels and safe effective work distance",
    "choices": [
      "Fire behavior, terrain, fuels and safe effective work distance",
      "A fixed 5-foot separation in every situation",
      "A fixed 50-foot separation in every situation",
      "The width of the nearest fire apparatus"
    ],
    "why": "NWCG describes an offset that permits effective work; there is no universal fixed distance.",
    "copies": [
      "ch21"
    ]
  },
  {
    "stem": "What does the S in S-FACTS stand for?",
    "context": "Structure triage",
    "rawCorrect": "Safety or survival",
    "prompt": "In the S-FACTS wildland-urban interface structure-triage mnemonic, what does S represent?",
    "correct": "Safety or survival",
    "choices": [
      "Safety or survival",
      "Structure",
      "Slope",
      "Staffing"
    ],
    "why": "The S in S-FACTS stands for safety or survival.",
    "copies": [
      "ch21",
      "exam1"
    ]
  },
  {
    "stem": "What does the C in S-FACTS stand for?",
    "context": "Structure triage",
    "rawCorrect": "Construction or clearance",
    "prompt": "In the S-FACTS wildland-urban interface structure-triage mnemonic, what does C represent?",
    "correct": "Construction or clearance",
    "choices": [
      "Construction or clearance",
      "Communications",
      "Contingency",
      "Command"
    ],
    "why": "The C in S-FACTS stands for construction or clearance.",
    "copies": [
      "ch21",
      "exam1"
    ]
  },
  {
    "stem": "What are the last three steps after exiting the hazard area?",
    "context": "Skill drill 23-2 coordinating an interior attack",
    "rawCorrect": "Account for all members of the team and report to the IC",
    "prompt": "After a crew exits a hazard area, which accountability actions should it complete?",
    "correct": "Account for all members of the team and report to the IC",
    "choices": [
      "Account for all members of the team and report to the IC",
      "Shut down the water supply and drain the hose",
      "File the incident report and decontaminate the equipment",
      "Place the apparatus back in service and return to the station"
    ],
    "why": "After exiting, account for each team member and report to incident command. Exiting itself is a separate step. Follow the incident accountability system. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 23, Skill drill 23-2 coordinating an interior attack.",
    "copies": [
      "ch23",
      "exam1",
      "exam2"
    ]
  },
  {
    "stem": "What PPE item is specified in nearly every skill drill?",
    "context": "Skill drill detail",
    "rawCorrect": "Eye protection",
    "prompt": "Which PPE protects a firefighter’s eyes from flying debris during vehicle extrication?",
    "correct": "Eye protection",
    "choices": [
      "Eye protection",
      "Hearing protection",
      "A high-visibility vest",
      "Respiratory protection"
    ],
    "why": "Wearing PPE, including eye protection, is specified in the skill drills.",
    "copies": [
      "ch26",
      "exam2"
    ]
  },
  {
    "stem": "Which example of a WMD does the chapter give?",
    "context": "Defining hazardous materials and WMD",
    "rawCorrect": "An explosive or incendiary bomb, rocket, or grenade delivering a toxic or dangerous chemical, biological agent, or toxin",
    "prompt": "Which general category describes a chemical, biological, radiological or nuclear weapon threat?",
    "correct": "A weapon of mass destruction threat",
    "choices": [
      "A weapon of mass destruction threat",
      "A routine municipal water-supply problem",
      "A standard fire alarm maintenance issue",
      "An ordinary nonhazardous utility outage"
    ],
    "why": "CBRN weapon threats require appropriate recognition, isolation, notification and specialized response under incident command.",
    "copies": [
      "ch29"
    ]
  },
  {
    "stem": "What is the realistic life of an air cylinder?",
    "context": "Limitations of SCBA",
    "rawCorrect": "No more than 50 percent of the rated time",
    "prompt": "Why can a rated SCBA cylinder provide substantially less working time than its labeled duration?",
    "correct": "Air consumption increases with exertion, stress and individual breathing rate",
    "choices": [
      "Air consumption increases with exertion, stress and individual breathing rate",
      "The full labeled duration is guaranteed",
      "The label guarantees at least 90 percent under all conditions",
      "Cylinder duration doubles during strenuous activity"
    ],
    "why": "USFA notes that cylinder ratings use a specified test breathing rate; actual consumption depends on workload, stress and other factors. Monitor air and follow department air-management procedures.",
    "copies": [
      "ch3",
      "exam1"
    ]
  },
  {
    "stem": "Which technique can help with a tight opening?",
    "context": "Limitations of SCBA",
    "rawCorrect": "Loosening one shoulder strap and changing the SCBA location",
    "prompt": "While practicing an approved restricted-passage SCBA technique under supervision, which action maintains respiratory protection?",
    "correct": "Use the approved pack-repositioning technique while keeping the facepiece sealed and breathing air connected",
    "choices": [
      "Use the approved pack-repositioning technique while keeping the facepiece sealed and breathing air connected",
      "Depend on the helmet to seal the face against smoke",
      "Treat an obstacle as a reason to stop monitoring the air supply",
      "Use an unapproved modification to the SCBA harness"
    ],
    "why": "Restricted-passage techniques must be practiced under supervision with approved equipment. Maintain respiratory protection, air monitoring and crew orientation; follow department training and emergency procedures.",
    "copies": [
      "ch3",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 3-14, what happens to the face piece and regulator after cleaning?",
    "context": "Skill Drill 3-14 cleaning",
    "rawCorrect": "They are completely rinsed with clean water, set aside, and allowed to dry",
    "prompt": "After cleaning SCBA components, what should be done if the manufacturer specifies rinsing and air drying?",
    "correct": "They are completely rinsed with clean water, set aside, and allowed to dry",
    "choices": [
      "They are completely rinsed with clean water, set aside, and allowed to dry",
      "They are wiped dry at once and reassembled immediately",
      "They are soaked a second time in fresh solution",
      "They are rinsed and then submerged together"
    ],
    "why": "The course specifies thorough rinsing and drying, without submerging the regulator in that drill. Follow the exact equipment manufacturer’s approved cleaning process; OSHA permits equally effective manufacturer procedures. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 3, Skill Drill 3-14 cleaning; OSHA 29 CFR 1910.134 Appendix B-2.",
    "copies": [
      "ch3",
      "exam1"
    ]
  },
  {
    "stem": "In the dilution skill drill, how is the water added?",
    "context": "Dilution",
    "rawCorrect": "In small amounts from a distance",
    "prompt": "Before considering dilution of a hazardous-materials spill, what must authorized personnel establish?",
    "correct": "Product compatibility with water, runoff control and authorization",
    "choices": [
      "Product compatibility with water, runoff control and authorization",
      "That water can safely be applied to every substance",
      "That the spill can be flushed into any drain",
      "That no specialist assessment is needed"
    ],
    "why": "Dilution is product- and incident-specific. Consult chemical data, trained specialists and incident command; do not apply water to an unknown substance.",
    "copies": [
      "ch36"
    ]
  },
  {
    "stem": "In the vapor dispersion skill drill, what must be done about ignition sources?",
    "context": "Vapor dispersion",
    "rawCorrect": "They must be removed or controlled before water is applied",
    "prompt": "Why must potential ignition sources be identified and controlled when assessing a flammable vapor release?",
    "correct": "They can ignite the released vapors",
    "choices": [
      "They can ignite the released vapors",
      "They make vapor concentration irrelevant",
      "They guarantee the vapor is nonflammable",
      "They eliminate the need for hazard assessment"
    ],
    "why": "Flammable vapor releases can ignite. Follow incident command, monitoring, isolation and specialist guidance; water application is not universally appropriate.",
    "copies": [
      "ch36"
    ]
  },
  {
    "stem": "In the absorption and adsorption skill drill, what comes first?",
    "context": "Skill drills",
    "rawCorrect": "Decide whether absorption or adsorption suits the product, and assess the spill from a clear distance",
    "prompt": "What should authorized responders establish before choosing sorbent material for a hazardous-materials spill?",
    "correct": "Compatibility with the spilled product and the assessed hazards",
    "choices": [
      "Compatibility with the spilled product and the assessed hazards",
      "The color of the sorbent only",
      "That all products use the same material",
      "That airborne hazards can be ignored"
    ],
    "why": "Assess the spill from a safe position, use appropriate monitoring and consult product information and specialist guidance.",
    "copies": [
      "ch36"
    ]
  },
  {
    "stem": "What kind of speaker does a mobile radio have?",
    "context": "Mobile radios",
    "rawCorrect": "A fixed speaker",
    "prompt": "In a traditional permanently mounted apparatus radio with a hardwired audio system, what speaker arrangement is typical?",
    "correct": "A fixed speaker",
    "choices": [
      "A fixed speaker",
      "A detachable speaker",
      "A speaker in the microphone",
      "A speaker on the exterior of the vehicle"
    ],
    "why": "A fixed speaker is typical of the traditional apparatus-mounted mobile radio. Modern configurations and accessories can differ. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 4, Mobile radios.",
    "copies": [
      "ch4",
      "exam1"
    ]
  },
  {
    "stem": "What kind of microphone does a mobile radio have?",
    "context": "Mobile radios",
    "rawCorrect": "A hand-held, corded microphone",
    "prompt": "In a traditional apparatus-mounted mobile radio, which microphone configuration is typical?",
    "correct": "A hand-held, corded microphone",
    "choices": [
      "A hand-held, corded microphone",
      "A fixed microphone in the dashboard",
      "A wireless lapel microphone",
      "A headset microphone"
    ],
    "why": "The course describes a hand-held corded microphone. Other mobile radio models and hands-free configurations may differ. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 4, Mobile radios.",
    "copies": [
      "ch4",
      "exam1"
    ]
  },
  {
    "stem": "At what temperature can steel begin to lose strength?",
    "context": "Steel",
    "rawCorrect": "As low as 400 degrees Fahrenheit",
    "prompt": "What happens to the structural capacity of steel as it is exposed to sufficiently elevated temperatures during a fire?",
    "correct": "Strength and stiffness can decrease",
    "choices": [
      "Strength and stiffness can decrease",
      "It becomes stronger at all temperatures",
      "It remains completely unaffected until melting",
      "It always fails after exactly two hours"
    ],
    "why": "Steel loses mechanical properties as temperature rises; performance depends on member loading, heating and protection. Temperature alone cannot establish collapse safety.",
    "copies": [
      "ch6",
      "exam1"
    ]
  },
  {
    "stem": "At what temperature does steel lose half of its strength?",
    "context": "Steel",
    "rawCorrect": "650 degrees Fahrenheit",
    "prompt": "Why should firefighters avoid relying on a single temperature to predict structural steel failure?",
    "correct": "Steel properties, load, heating and fire protection affect performance",
    "choices": [
      "Steel properties, load, heating and fire protection affect performance",
      "All steel loses half its strength at one universal temperature",
      "All steel members fail only upon melting",
      "Steel never loses strength during a fire"
    ],
    "why": "Structural capacity depends on multiple factors, including steel grade, loading, temperature history and protection. A single temperature is not a universal collapse threshold.",
    "copies": [
      "ch6",
      "exam1"
    ]
  },
  {
    "stem": "Which glazing materials are used in fire windows?",
    "context": "Fire doors and windows",
    "rawCorrect": "Wired glass and glass blocks",
    "prompt": "Which pair includes glazing products that may be used in listed fire-protective window assemblies?",
    "correct": "Wired glass and glass blocks",
    "choices": [
      "Wired glass and glass blocks",
      "Ordinary window glass set into a wooden sash and frame",
      "Laminated glass, which may crack when it is exposed to fire",
      "Thermoplastic sheet, which softens and drips at 500 degrees"
    ],
    "why": "Wired glass and some glass blocks are examples discussed in Chapter 6. The actual glazing, frame and assembly must have the required listing and rating; ordinary or laminated glass is not automatically fire rated.",
    "copies": [
      "ch6",
      "exam1"
    ]
  },
  {
    "stem": "Where are the majority of fires?",
    "context": "Single-family dwelling types",
    "rawCorrect": "In residential structures and single-family dwellings",
    "prompt": "Which occupancy would be identified as a single-family dwelling during residential preincident planning?",
    "correct": "A detached house occupied by one household",
    "choices": [
      "A detached house occupied by one household",
      "A high-rise office tower",
      "An industrial warehouse",
      "A multistory hotel"
    ],
    "why": "Occupancy and layout affect preincident planning; a single-family dwelling houses one household.",
    "copies": [
      "ch6",
      "exam1"
    ]
  },
  {
    "stem": "Where is the front door of a Cape Cod home?",
    "context": "Cape Cod homes",
    "rawCorrect": "Centered at the front, flanked by windows",
    "prompt": "Where is the front entrance typically located in a traditional symmetrical Cape Cod house?",
    "correct": "Centered at the front, flanked by windows",
    "choices": [
      "Centered at the front, flanked by windows",
      "At grade between two floors",
      "Off to one side of the front",
      "Behind an attached garage"
    ],
    "why": "A centered front door flanked by windows is characteristic of this traditional layout; alterations and individual designs can differ. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 6, Cape Cod homes; Chapter 6 lecture outline, Cape Cod Homes.",
    "copies": [
      "ch6",
      "exam1"
    ]
  },
  {
    "stem": "Where is the staircase in a Colonial home?",
    "context": "Colonial homes",
    "rawCorrect": "In the center of the hallway, aligned near the front door",
    "prompt": "Where is the staircase typically located in a traditional center-hall Colonial home?",
    "correct": "In the center of the hallway, aligned near the front door",
    "choices": [
      "In the center of the hallway, aligned near the front door",
      "Off to one side of the facade",
      "In a variety of locations",
      "At the entry landing"
    ],
    "why": "A central staircase near the front entrance is a characteristic of a center-hall Colonial design, but individual floor plans vary. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 6, Colonial homes; Chapter 6 lecture outline, Colonial Homes.",
    "copies": [
      "ch6",
      "exam1"
    ]
  },
  {
    "stem": "How many days without use call for the fuel to be drained?",
    "context": "Cleaning power tools",
    "rawCorrect": "More than 15",
    "prompt": "Before storing a gasoline-powered fire service tool for an extended period, which guidance should determine fuel treatment or draining?",
    "correct": "The manufacturer’s storage instructions and department maintenance policy",
    "choices": [
      "The manufacturer’s storage instructions and department maintenance policy",
      "Always drain it after exactly seven days",
      "Always drain it after exactly 15 days",
      "Always leave untreated fuel indefinitely"
    ],
    "why": "Fuel and engine designs vary; manufacturer-approved storage and maintenance requirements determine the appropriate procedure.",
    "copies": [
      "ch7",
      "exam1",
      "exam2"
    ]
  },
  {
    "stem": "What makes the throw bag float?",
    "context": "Throwline",
    "rawCorrect": "A layer of sponge foam",
    "prompt": "Which material can provide buoyancy in a floating water-rescue throw bag that uses a flotation lining?",
    "correct": "A layer of sponge foam",
    "choices": [
      "A layer of sponge foam",
      "The air trapped inside the bag",
      "A sealed air chamber in the base",
      "The buoyancy of the rope itself"
    ],
    "why": "The example uses a foam layer. Actual throw-bag and rope designs can use different flotation arrangements. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 8, Throwline; Chapter 8 lecture outline, Throwline for Water Rescue.",
    "copies": [
      "ch8",
      "exam1"
    ]
  },
  {
    "stem": "What is the running end also called?",
    "context": "Parts of the rope",
    "rawCorrect": "The standing end",
    "prompt": "In common knot terminology, what is the end of a rope opposite the working end called?",
    "correct": "Standing end",
    "choices": [
      "Standing end",
      "Working end",
      "Standing part",
      "Bight"
    ],
    "why": "The standing end is opposite the working end; the standing part is the rope between the ends. Terminology may vary by discipline.",
    "copies": [
      "ch8",
      "exam1"
    ]
  },
  {
    "stem": "When is a tag line attached?",
    "context": "Hoisting",
    "rawCorrect": "When hoisting large equipment",
    "prompt": "Why is a tag line attached to a large object being hoisted?",
    "correct": "To allow ground personnel to guide the object and reduce unwanted spinning",
    "choices": [
      "To allow ground personnel to guide the object and reduce unwanted spinning",
      "To carry the entire object weight instead of the hoisting rope",
      "To replace the rated lifting attachment",
      "To allow someone to stand directly beneath the suspended object"
    ],
    "why": "A tag line guides and controls a suspended object from a safe position. The course recommends one for large items; other loads may also need a tag line according to the lift plan. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 8, Hoisting; Chapter 8 lecture outline, Hoisting Large Objects.",
    "copies": [
      "ch8",
      "exam1"
    ]
  },
  {
    "stem": "When a utility rope passes through a closed equipment handle for hoisting, which two loop-knot options can secure the rope?",
    "context": "Hoisting",
    "rawCorrect": "A figure eight follow-through, or a bowline with a safety knot",
    "prompt": "If an approved utility rope must be threaded through a closed handle before tying a loop, which two knot methods can be used when appropriate for the load and department procedure?",
    "correct": "A figure-eight follow-through or a bowline with the prescribed safety knot",
    "choices": [
      "A figure-eight follow-through or a bowline with the prescribed safety knot",
      "A figure-eight on a bight slipped over the entire object or a sheet bend",
      "An overhand bend joining ropes or a water knot",
      "A clove hitch on an inaccessible post or an unknotted rope"
    ],
    "why": "Threading a rope through a closed handle and tying the loop is different from slipping a preformed loop over an object. Use approved utility-hoisting knots and inspect them. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 8, Hoisting; Chapter 8, Hoisting.",
    "copies": [
      "ch8",
      "exam1"
    ]
  },
  {
    "stem": "Which warehouse commodities fall in the ordinary hazard class?",
    "context": "Ordinary hazard areas",
    "rawCorrect": "Class I and Class II commodities",
    "prompt": "Which storage example may qualify as ordinary (moderate) extinguisher hazard when fuel quantity, arrangement and anticipated fire conditions meet that classification?",
    "correct": "Storage of Class I and Class II commodities",
    "choices": [
      "Storage of Class I and Class II commodities",
      "High-piled combustible plastics in every configuration",
      "Bulk flammable-liquid process storage",
      "Combustible-metal powder manufacturing"
    ],
    "why": "The outline provides Class I and II commodity storage as an ordinary-hazard example. Classification depends on actual combustible quantity, arrangement and anticipated intensity, not the commodity label alone. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 9, Ordinary hazard areas; Chapter 9 lecture outline, Ordinary Hazard.",
    "copies": [
      "ch9",
      "exam1"
    ]
  },
  {
    "stem": "By how much does water expand when converted to steam?",
    "context": "Water-type fire extinguishers",
    "rawCorrect": "1600 times",
    "prompt": "At approximately atmospheric pressure, about how much does liquid water expand in volume when converted to steam?",
    "correct": "About 1,600 times",
    "choices": [
      "About 1,600 times",
      "About 160 times",
      "About 16 times",
      "About 16,000 times"
    ],
    "why": "At atmospheric pressure the approximate water-to-steam expansion is about 1,600–1,700 times; temperature and pressure affect the ratio. Vaporization absorbs heat.",
    "copies": [
      "ch9",
      "exam1"
    ]
  },
  {
    "stem": "Through what is Class B foam discharged?",
    "context": "Class B foam extinguishers",
    "rawCorrect": "An air-aspirating nozzle",
    "prompt": "Which nozzle type draws air into a traditional air-aspirated Class B foam extinguisher discharge?",
    "correct": "An air-aspirating nozzle",
    "choices": [
      "An air-aspirating nozzle",
      "A misting nozzle",
      "A siphon tube",
      "A fixed horn on the valve"
    ],
    "why": "The example uses an air-aspirating nozzle to produce foam. Other listed extinguishers and foam delivery equipment can differ. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 9, Class B foam extinguishers; Chapter 9 lecture outline, Class B Foam Fire Extinguishers.",
    "copies": [
      "ch9",
      "exam1"
    ]
  },
  {
    "stem": "Which extinguisher can firefighters recharge themselves?",
    "context": "Recharging",
    "rawCorrect": "A typical 2.5-gal stored-pressure water-type",
    "prompt": "Which extinguisher is an example of a rechargeable stored-pressure water unit that qualified and authorized personnel may service according to its manufacturer’s instructions?",
    "correct": "A typical 2.5-gal stored-pressure water-type",
    "choices": [
      "A typical 2.5-gal stored-pressure water-type",
      "A typical 2.5-gal dry-chemical unit",
      "A typical 5-gal backpack unit",
      "A typical CO2 unit"
    ],
    "why": "The example is a 2.5-gallon stored-pressure water extinguisher. Recharging requires qualification, correct equipment and manufacturer instructions; do not assume any extinguisher can be refilled by any firefighter. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 9, Recharging; Chapter 9 lecture outline, Recharging.",
    "copies": [
      "ch9",
      "exam1"
    ]
  },
  {
    "stem": "What is the first step of Skill Drill B-5, wound packing?",
    "context": "Bleeding control",
    "rawCorrect": "With one gloved finger, maintain direct pressure inside the wound and gauge its depth",
    "prompt": "When a trained responder treats life-threatening external bleeding, which action is fundamental while arranging emergency care?",
    "correct": "Apply firm direct pressure when appropriate, using suitable protection",
    "choices": [
      "Apply firm direct pressure when appropriate, using suitable protection",
      "Wait until bleeding stops on its own",
      "Remove dressings repeatedly to inspect the wound",
      "Delay emergency care until equipment is cleaned"
    ],
    "why": "Direct pressure is a basic bleeding-control measure. Use appropriate training and emergency protocols, including a tourniquet or wound packing when indicated.",
    "copies": [
      "ems"
    ]
  },
  {
    "stem": "How is the wound packed in Skill Drill B-5?",
    "context": "Bleeding control",
    "rawCorrect": "With the fingers of your other hand, with clean, dry material until the wound is filled",
    "prompt": "After appropriate wound packing by a trained responder, which action helps maintain bleeding control?",
    "correct": "Maintain firm direct pressure on the packing according to training",
    "choices": [
      "Maintain firm direct pressure on the packing according to training",
      "Remove the packing immediately to inspect the wound",
      "Leave the wound uncovered without pressure",
      "Stop monitoring the patient"
    ],
    "why": "Maintain pressure and follow emergency medical protocols; arrange emergency care immediately.",
    "copies": [
      "ems"
    ]
  },
  {
    "stem": "How is the pump tested?",
    "context": "Skill Drill 18-15: multi-gas meter",
    "rawCorrect": "By occluding the inlet and ensuring the appropriate alarm sounds",
    "prompt": "For a multi-gas meter whose manufacturer specifies an inlet blockage test, how is the sampling-pump blockage alarm checked?",
    "correct": "By occluding the inlet and ensuring the appropriate alarm sounds",
    "choices": [
      "By occluding the inlet and ensuring the appropriate alarm sounds",
      "By running the unit for a full five minutes",
      "By exposing it to a known test gas sample",
      "By checking the flow rate against the manual"
    ],
    "why": "The drill checks the pump blockage alarm by briefly occluding the inlet as prescribed by the manufacturer. This is distinct from a bump test using known gas, calibration, and other pre-use checks. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 18, Skill Drill 18-15: multi-gas meter.",
    "copies": [
      "ch18",
      "exam1"
    ]
  },
  {
    "stem": "At what level should the air-cylinder gauge register when checking an SCBA before donning?",
    "context": "Donning the SCBA",
    "rawCorrect": "At least 90 percent",
    "prompt": "At what percentage of the manufacturer’s recommended pressure does OSHA require an SCBA cylinder to be recharged?",
    "correct": "90%",
    "choices": [
      "90%",
      "50%",
      "75%",
      "25%"
    ],
    "why": "This course check specifies at least 90% of rated pressure. OSHA 29 CFR 1910.134(h)(3)(iii) requires cylinders to be maintained fully charged and recharged when pressure reaches 90% of the manufacturer’s recommended level. Follow department and manufacturer requirements; 90% is not a universal authorization to enter an IDLH environment.",
    "copies": [
      "ch3"
    ]
  },
  {
    "stem": "In Skill Drill 3-2, how is the helmet removed?",
    "context": "Skill Drill 3-1 and 3-2",
    "rawCorrect": "Release the helmet chin strap, then remove the helmet",
    "prompt": "After reaching a safe doffing area, how should a structural firefighting helmet be removed?",
    "correct": "Release the chin strap, then lift off the helmet",
    "choices": [
      "Release the chin strap, then lift off the helmet",
      "Lift off the helmet while its chin strap remains fastened",
      "Remove the internal suspension before lifting the helmet",
      "Ask another member to pull the helmet off while it is fastened"
    ],
    "why": "Skill Drill 3-2 specifies releasing the chin strap before removing the helmet. Doff in a safe environment following contamination-control and department procedures.",
    "copies": [
      "ch3",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 3-4, what pressure must be available in the cylinder?",
    "context": "Skill Drill 3-4 compartment mount",
    "rawCorrect": "At least 90 percent of the rated pressure",
    "prompt": "During an SCBA inspection, at what percentage of the manufacturer’s recommended cylinder pressure does OSHA require recharging?",
    "correct": "90% of its rated pressure",
    "choices": [
      "90% of its rated pressure",
      "75% of its rated pressure",
      "50% of its rated pressure",
      "25% of its rated pressure"
    ],
    "why": "The course drill specifies at least 90% of the rated cylinder pressure. OSHA requires cylinders to be maintained fully charged and recharged at 90% of the manufacturer’s recommended pressure. Follow your department and equipment requirements for entry.",
    "copies": [
      "ch3",
      "exam1"
    ]
  },
  {
    "stem": "In Skill Drill 3-7, which straps are tightened last?",
    "context": "Skill Drill 3-7 face piece",
    "rawCorrect": "The additional top straps, if the model has them",
    "prompt": "If the facepiece manufacturer specifies tightening bottom straps first and temple straps next, which remaining straps are tightened last?",
    "correct": "The additional top straps",
    "choices": [
      "The additional top straps",
      "The lowest pair",
      "The temple straps",
      "The helmet chin strap"
    ],
    "why": "In Skill Drill 3-7, the lowest pair is tightened first, then temple straps when present, then additional top straps when present. Follow the actual facepiece manufacturer's fitting and seal-check procedure.",
    "copies": [
      "ch3",
      "exam1"
    ]
  }
];
for (const expected of standaloneV136) {
  const copies=result.filter(x=>x.stem===expected.stem && x.context===expected.context && x.rawCorrect===expected.rawCorrect);
  assert.deepEqual([...new Set(copies.map(x=>x.chapter))].sort(),[...new Set(expected.copies)].sort(),expected.stem);
  for (const x of copies) {
    assert.equal(x.prompt,expected.prompt);
    assert.equal(x.correct,expected.correct);
    assert.equal(x.explanation,expected.why);
    assert.equal(x.choices.map(c=>c.text).slice().sort().join("\n"),expected.choices.slice().sort().join("\n"));
  }
}
for(const x of result) {
  if (/\b(?:course of action|wear course|instructor)\b/i.test(x.prompt)) continue;
  assert(!/\b(?:course|chapter|textbook|skill drill|lecture|lesson|study guide|as taught|as shown|as illustrated|figure \d)\b/i.test(x.prompt),x.prompt);
}
console.log("PASS: v136 standalone wording and chapter/exam parity.");

const reviewedHoseV136 = {"stem": "How is excess hose arranged after an uncharged line is advanced up the stairs?", "context": "Advancing up a stairway", "rawCorrect": "So it is available to firefighters entering the fire floor", "prompt": "What is the primary purpose of arranging excess attack hose near the fire floor before charging the line?", "correct": "To provide firefighters with sufficient hose to advance onto the fire floor", "choices": ["To provide firefighters with sufficient hose to advance onto the fire floor", "To store the excess hose at the bottom of the stairs", "To keep the excess hose outside the building", "To keep every coupling on a stairway landing"], "why": "Extra hose is positioned to be readily available for the advance onto the fire floor while minimizing kinks and obstructions. A stairwell configuration depends on conditions, building layout and department procedures; every coupling need not be placed on a landing. Source: Rogers Fire Department, Standardized Skill: Advancing Hoselines Up and Down Stairs, section 9."};
const hoseV136Copies = result.filter(q=>q.stem===reviewedHoseV136.stem && q.context===reviewedHoseV136.context && q.rawCorrect===reviewedHoseV136.rawCorrect);
assert.deepEqual(Array.from(hoseV136Copies,q=>q.chapter).sort(),["ch13","exam1"]);
for(const q of hoseV136Copies) {assert.equal(q.prompt,reviewedHoseV136.prompt);assert.equal(q.correct,reviewedHoseV136.correct);assert.equal(q.explanation,reviewedHoseV136.why);assert.equal(q.choices.map(c=>c.text).sort().join("\n"),reviewedHoseV136.choices.slice().sort().join("\n"));}
console.log("PASS: v136 hose arrangement objective in Chapter 13 and FF Exam 1.");

// v137: sprinkler/standpipe FDC purpose is conditional on an existing supply.
const fdcV137 = result.filter(q => q.stem === "What can the fire department do for a standpipe or sprinkler system?" && q.context === "Standpipes" && q.rawCorrect === "Supplement the normal water supply");
assert.deepEqual(Array.from(fdcV137,q=>q.chapter).sort(),["ch13","exam1"]);
for (const q of fdcV137) {
  assert.equal(q.prompt, "During active fire suppression, what is the purpose of pumping water through the fire department connection (FDC) of a sprinkler or standpipe system that already has a water supply?");
  assert.equal(q.correct, "Supplement the normal water supply");
  assert.equal(q.explanation, "An FDC allows a fire apparatus to supply additional water to the fire protection system. It does not increase pressure in the municipal water main or shut off the building water supply. Some manual standpipes rely on the fire department for their required water supply, and New Jersey exempts certain smaller sprinkler systems from FDC requirements. Follow incident command, the building preplan and department procedures. Sources: N.J.A.C. 5:23-3.14, Sections 912.1 and 912.1A; FEMA National Fire Academy, Fire Protection Systems for Emergency Operations, Unit 6.");
  assert.equal(q.choices.filter(c=>c.isCorrect).length,1);
}
console.log("PASS: v137 FDC purpose and chapter/exam parity.");

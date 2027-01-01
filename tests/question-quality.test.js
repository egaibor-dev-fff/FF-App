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
  ["By how much does water expand when converted to steam?", /About 1,600 times/, /actual expansion ratio varies/],
  ["At what temperature does steel lose half of its strength?", /^650°F$/, /1,100°F/],
  ["What is the realistic life of an air cylinder?", /Around half/, /not capped at 50%/],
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
  assert.equal(audit.questions.slice(540,760).filter(x=>x.status==="pending").length,0);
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
    "prompt": "In Chapter 17, how many emergency-drag techniques are listed?",
    "correct": "Six",
    "why": "Chapter 17 groups emergency drags into six categories: clothing, blanket, standing, webbing sling, firefighter, and emergency removal from a vehicle. This is the course classification, not a claim that only six rescue techniques exist."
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
    "prompt": "In the course’s transitional-attack example, after exterior water application cools the interior, when may an assigned search team make its coordinated entry if command determines conditions permit?",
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
    "prompt": "Which description matches the standard primary-search method used in the course?",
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
    "prompt": "Which personnel roles make up the O-VEIS search team described in Chapter 17?",
    "correct": "An officer or designated team leader and one searcher",
    "why": "The course describes an oriented-vent-enter-isolate-search team with a leader and one searcher. This asks about roles, not rank or headcount alone. Follow department procedures and command."
  },
  {
    "stem": "How many firefighters are needed for a ladder rescue?",
    "context": "Ladder rescues",
    "prompt": "In the course’s basic assisted ground-ladder descent, what is the minimum number of firefighters specified to help a victim onto and down the ladder?",
    "correct": "Two firefighters",
    "why": "The basic procedure requires at least two firefighters: one helps the person onto the ladder from inside and another assists the descent. A large or unconscious victim, ladder placement, or local procedure may require additional personnel."
  },
  {
    "stem": "In which direction are higher-level floors searched?",
    "context": "Search priorities",
    "prompt": "In the course’s typical search-priority sequence, after the fire floor and the floor immediately above have been searched, how are the remaining higher floors normally searched when conditions permit, excluding high-rise exceptions?",
    "correct": "From the top floor down",
    "why": "The typical sequence assigns remaining upper floors from the top down. High-rise stack effect, actual victim reports, hazards and command priorities may require a different sequence."
  },
  {
    "stem": "What makes floors below the fire floor a priority?",
    "context": "Search priorities",
    "prompt": "Under the course’s typical search sequence, absent an immediate report of occupants below the fire floor, which hazard can raise the priority of assessing those lower levels?",
    "correct": "A risk of structural collapse affecting those levels",
    "why": "Floors below the fire floor are generally a lower search priority in the course sequence, but collapse risk or actual life hazards can change assessments and assignments. Never enter an untenable area merely because of that hazard."
  },
  {
    "stem": "How many types of simple victim carry are there?",
    "context": "Simple victim carries",
    "prompt": "How many simple victim-carry categories does Chapter 17 list, excluding walking assists and emergency drags?",
    "correct": "Four",
    "why": "The four listed carries are extremity, seat, chair and cradle-in-arms. Walking assists and emergency drags are treated separately in this course taxonomy."
  },
  {
    "stem": "For which victims is the two-person seat carry used?",
    "context": "Simple victim carries",
    "prompt": "Which victim situation is associated with the course’s two-person seat carry, assuming the carry is suitable for the victim’s condition?",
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

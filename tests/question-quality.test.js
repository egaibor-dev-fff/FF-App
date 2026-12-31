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

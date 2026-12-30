/* Run from repository root: checks every active chapter and both exam pools
   through the same rendering and choice-building functions the app uses.
   This checks structural consistency and regressions, not factual certification. */
const fs = require("fs"), vm = require("vm"), assert = require("assert/strict");
const src = fs.readFileSync("app.js","utf8").replace(/\ninit\(\);\s*setupIosShell\(\);\s*$/, "");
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
for(const x of result.filter(x=>x.context==="Other metals")) assert(!/^For other metals/i.test(x.prompt),x.prompt);
for(const chapter of ["exam1","exam2"]){
  ctx.target=chapter;
  assert(vm.runInContext(`appState.chapter=target; Array.from({length:100},()=>{const round=buildExamRound();return round.length===100&&!!verifiedExamCounts(round)}).every(Boolean)`,ctx),chapter);
}
console.log(`PASS: ${result.length} entries across ${files.length} banks; unique nonempty choices, exactly one correct per question, explanation present, both cast-iron copies, heading regressions, and 100 exact draws per exam.`);

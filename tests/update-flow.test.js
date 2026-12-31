const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const source=fs.readFileSync('app.js','utf8').replace(/\/\/ Load the independent copy before any render can save a default state\.[\s\S]*$/,'');
const storage=new Map();
const baseVersion=Number(source.match(/const APP_VERSION = "(\d+)\.0";/)[1]);
const nextVersion=offset=>String(baseVersion+offset)+".0";
function env(src=source) {
  class E {
    constructor(){this.style={};this.children=[];this.classes=new Set();this.classList={add:(...x)=>x.forEach(k=>this.classes.add(k)),remove:(...x)=>x.forEach(k=>this.classes.delete(k)),contains:k=>this.classes.has(k),toggle:(k,v)=>v?this.classes.add(k):this.classes.delete(k)};this.disabled=false;this.hidden=false;this.open=false;}
    set innerHTML(x){this._html=x;this.children=[]}
    get innerHTML(){return this._html}
    append(...x){this.children.push(...x)}
    replaceChildren(...x){this.children=x}
    setAttribute(){}
    querySelector(){return null}
    scrollIntoView(){}
    addEventListener(){}
    showModal(){this.open=true}
    close(){this.open=false}
  }
  const es=new Map();
  const sel=s=>{if(!es.has(s))es.set(s,new E());return es.get(s)};
  const ctx={console,window:{location:{reload(){ctx.reloads++}}},document:{querySelector:sel,querySelectorAll:s=>s==='.answer'?sel('#answers').children:[],createElement:()=>new E()},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},setTimeout,clearTimeout,MessageChannel, navigator:{},reloads:0};
  ctx.window.document=ctx.document;
  vm.createContext(ctx);
  vm.runInContext(src,ctx);
  ctx.run=(code)=>vm.runInContext(code,ctx);
  ctx.load=(ch)=>{ctx.payload=JSON.parse(fs.readFileSync(`data-${ch}.json`));ctx.run(`absorbChapter("${ch}", payload); appState.chapter="${ch}";`)};
  return ctx;
}
(async()=>{
 const a=env();
 a.load("exam1");
 const exam1=a.run('Array.from({length:50},()=>{ const r=buildExamRound(); return r.length===100 && !!verifiedExamCounts(r); }).every(Boolean)');
 assert(exam1);
 a.load("exam2");
 assert(a.run('Array.from({length:50},()=>{ const r=buildExamRound(); return r.length===100 && !!verifiedExamCounts(r); }).every(Boolean)'));
 a.load("ch14");
 assert(a.run('quizQuestions.filter(q=>q.q==="What is done with the nozzle after it is purged?").length')===2);
 assert(a.run('quizQuestions.filter(q=>q.q==="What is done with the nozzle after it is purged?").every(q=>questionPrompt(q).includes("if water application is not yet needed") && questionDisplayChoice(q,q.choices[0]).includes("keeping the hose line charged"))'));
 a.run('appState.chapter="exam1"; $("#quizView").classList.add("is-active"); appState.view="quiz"; startQuiz();');
 a.run('let i=currentChoiceMap.findIndex(x=>x.isCorrect); selectQuizAnswer(currentChoiceMap[i],$$(".answer")[i]); goNextQuestion();');
 assert.equal(a.run('quizScore'),1);
 const before=a.run('JSON.stringify([appState.quizSession.keys,quizScore,quizIndex,currentChoiceMap,appState.quizSession.selectedIndex,answeredCurrent,elements.questionText.textContent])');
 a.run(`pendingRelease={version:"${nextVersion(1)}",worker:null}; showUpdateDialog();`);
 assert.equal(a.run('$("#updateDialog").open'),true);
 a.run('deferUpdate();');
 assert.equal(a.run('$("#updateDialog").open'),false);
 assert.equal(a.run('deferredUntilRoundEnd'),true);
 assert.equal(a.reloads,0);
 // Real applyUpdate code with mocked already-active worker.
 a.run(`updateRegistration={waiting:null,active:{}}; workerVersion=async()=> "${nextVersion(1)}"; showUpdateDialog();`);
 await a.run('applyUpdate()');
 assert.equal(a.reloads,1);
 assert(a.run('!!appState.quizSession.snapshot && !!snapshotExamCounts(roundSnapshot)'));
 // Simulate application reload on a newer bank version.
 const b=env(source.replace('const BANK_VERSION = 91;','const BANK_VERSION = 92;').replace(/const APP_VERSION = "\d+\.0";/, `const APP_VERSION = "${nextVersion(1)}";`));
 b.load("exam1");
 b.run('restoreQuizSession(); $("#quizView").classList.add("is-active");');
 const after=b.run('JSON.stringify([appState.quizSession.keys,quizScore,quizIndex,currentChoiceMap,appState.quizSession.selectedIndex,answeredCurrent,elements.questionText.textContent])');
 assert.equal(after,before);
 b.run('goNextQuestion();');
 assert.equal(b.run('quizIndex'),1);
 assert.equal(b.run('quizScore'),1);
 b.run('selectQuizAnswer(currentChoiceMap[2],$$(".answer")[2]);');
 const beforeSelection=b.run('JSON.stringify([quizIndex,quizScore,appState.quizSession.selectedIndex,currentChoiceMap])');
 const c=env(source.replace('const BANK_VERSION = 91;','const BANK_VERSION = 92;'));
 c.load("exam1");
 c.run('restoreQuizSession(); $("#quizView").classList.add("is-active");');
 assert.equal(c.run('JSON.stringify([quizIndex,quizScore,appState.quizSession.selectedIndex,currentChoiceMap])'),beforeSelection);
 c.run(`pendingRelease={version:"${nextVersion(2)}",worker:null}; showUpdateDialog(); deferUpdate();`);
 c.run('while(appState.quizSession) {if(!answeredCurrent){let i=currentChoiceMap.findIndex(x=>x.isCorrect);selectQuizAnswer(currentChoiceMap[i],$$(".answer")[i]);goNextQuestion();}goNextQuestion();}');
 assert.equal(c.run('$("#updateDialog").open'),true);
 assert.equal(c.run('appState.completedRound.score'),100);
 assert.equal(c.run('appState.bestScore'),100);
 c.run(`updateRegistration={waiting:null,active:{}}; workerVersion=async()=> "${nextVersion(2)}";`);
 await c.run('applyUpdate()');
 assert.equal(c.reloads,1);
 const d=env(source.replace('const BANK_VERSION = 91;','const BANK_VERSION = 93;'));
 d.load("exam1");
 d.run('restoreQuizSession()');
 assert.equal(d.run('elements.quizCounter.textContent'),'Round complete');
 assert.equal(d.run('elements.questionText.textContent'),'100 of 100 correct');
 // A storage failure must prevent reload.
 d.run(`startQuiz(); $("#quizView").classList.add("is-active"); pendingRelease={version:"${nextVersion(3)}",worker:null}; showUpdateDialog(); localStorage.setItem=()=>{throw new Error("quota")};`);
 await d.run('applyUpdate()');
 assert.equal(d.reloads,0);
 assert(d.run('$("#updateError").textContent.includes("could not be saved")'));
 console.log('PASS: 50 FF1 + 50 FF2 exact 100-question allocations; question correction matches both banks; simulated update deferral, explicit reload, exact question/choice/score restoration across BANK_VERSION change, selected answer recovery, no double scoring, completion reminder, retained final score, storage failure protection.');
})().catch(e=>{console.error(e);process.exitCode=1});

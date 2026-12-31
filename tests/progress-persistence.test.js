/* Regression coverage using the actual application functions, both current
   exam data files, a mocked DOM and simulated localStorage/IndexedDB. */
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const current=fs.readFileSync('app.js','utf8').replace(/\/\/ Load the independent copy before any render can save a default state\.[\s\S]*$/,'');

const storage=new Map();
const nextVersion=String(Number(current.match(/const APP_VERSION = "(\d+)\.0";/)[1])+1)+".0";
let disk=null, exported=null;
function env(src=current, {failLocal=false,failDb=false}={}) {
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
    click(){}
    remove(){}
  }
  const es=new Map(),sel=s=>{if(!es.has(s))es.set(s,new E());return es.get(s)};
  let db={transaction(name,mode){const tx={objectStore(){return {get(){const req={};queueMicrotask(()=>{req.result=disk;req.onsuccess?.()});return req;},put(obj){queueMicrotask(()=>{disk=JSON.parse(JSON.stringify(obj));tx.oncomplete?.()})}}},abort(){tx.onabort?.()}};return tx;}};
  const ctx={console,window:{location:{reload(){ctx.reloads++}},confirm:()=>true,alert(msg){ctx.alerts.push(msg)}},document:{querySelector:sel,querySelectorAll:s=>s==='.answer'?sel('#answers').children:[],createElement:()=>new E(),body:new E()},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>{if(failLocal)throw Error("quota");storage.set(k,v)},removeItem:k=>storage.delete(k)},indexedDB:{open(){if(failDb)throw Error("disabled");const request={};queueMicrotask(()=>{request.result=db;request.onsuccess?.()});return request;}},Blob,URL:{createObjectURL(blob){exported=blob;return "blob:test"},revokeObjectURL(){}},setTimeout:(fn,ms)=>{const id=setTimeout(fn,ms);id.unref();return id;},clearTimeout,MessageChannel,navigator:{},reloads:0,alerts:[]};
  ctx.window.document=ctx.document;
  vm.createContext(ctx);vm.runInContext(src,ctx);
  ctx.run=code=>vm.runInContext(code,ctx);
  ctx.load=ch=>{ctx.payload=JSON.parse(fs.readFileSync('data-'+ch+'.json'));ctx.run(`absorbChapter("${ch}",payload);appState.chapter="${ch}";`)};
  return ctx;
}
const storageKey='ff-study-coach-v8';
const fingerprint=ctx=>ctx.run('JSON.stringify([appState.quizSession.keys,quizIndex,quizScore,answeredCurrent,appState.quizSession.selectedIndex,currentChoiceMap,elements.questionText.textContent])');
const select=(ctx,good)=>ctx.run(`{const i=currentChoiceMap.findIndex(x=>x.isCorrect===${good});selectQuizAnswer(currentChoiceMap[i],$$(".answer")[i]);goNextQuestion();}`);
(async()=>{
 let a=env();a.load("exam1");a.run('appState.view="quiz"; $("#quizView").classList.add("is-active");startQuiz();');select(a,true);a.run('goNextQuestion()');select(a,false);
 const initial=fingerprint(a);assert.equal(a.run('quizIndex'),1);assert.equal(a.run('quizScore'),1);await a.run('progressWrite');disk=null;const legacy=JSON.parse(storage.get(storageKey));delete legacy.quizSession.snapshot;delete legacy.savedAt;storage.set(storageKey,JSON.stringify(legacy));
 // Direct open of v111, without relying on v110's Upgrade Now button.
 let b=env();await b.run('restoreProgressCopy()');b.load("exam1");b.run('restoreQuizSession()');
 assert.equal(fingerprint(b),initial);assert(b.run('!!roundSnapshot && !!snapshotExamCounts(roundSnapshot)'));
 await b.run('progressWrite');
 let c=env();await c.run('restoreProgressCopy()');c.load("exam1");c.run('restoreQuizSession()');assert.equal(fingerprint(c),initial);
 // Redundant copy when localStorage alone is removed.
 await c.run('progressWrite');storage.clear();
 let d=env();await d.run('restoreProgressCopy()');d.load("exam1");d.run('restoreQuizSession()');assert.equal(fingerprint(d),initial);
 // Before upgrading, preserve even an unchecked selection.
 d.run('goNextQuestion();selectQuizAnswer(currentChoiceMap[2],$$(".answer")[2]);');const chosen=fingerprint(d);
 d.run(`pendingRelease={version:"${nextVersion}",worker:null};showUpdateDialog();deferUpdate()`);
 assert(d.run('deferredUntilRoundEnd'));assert.equal(d.reloads,0);
 d.run(`updateRegistration={waiting:null,active:{}};workerVersion=async()=>"${nextVersion}";showUpdateDialog()`);await d.run('applyUpdate()');assert.equal(d.reloads,1);
 // Simulate future modified bank and prompt code.
 const future=current.replace(/const BANK_VERSION = (\d+);/,(_,n)=>'const BANK_VERSION = '+(Number(n)+1)+';').replace(/const APP_VERSION = "(\d+)\.0";/,(_,n)=>'const APP_VERSION = "'+(Number(n)+1)+'.0";').replace('if (typeof item.savedPrompt === "string") return item.savedPrompt;','if (typeof item.savedPrompt === "string") return item.savedPrompt; return "UPDATED: "+item.q;');
 let e=env(future);await e.run('restoreProgressCopy()');e.load("exam1");e.run('restoreQuizSession()');assert.equal(fingerprint(e),chosen);
 e.run('exportProgress()');const file=exported;assert(file);await e.run('progressWrite');
 // Both stores lost, then restore from external backup.
 storage.clear();disk=null;let f=env(future);f.file=file;await f.run('importProgress(file)');assert.equal(f.reloads,1);assert.equal(f.alerts.length,0);
 let g=env(future);await g.run('restoreProgressCopy()');g.load("exam1");g.run('restoreQuizSession()');assert.equal(fingerprint(g),chosen);
 // Invalid backup cannot replace the session.
 g.file=new Blob(['{"format":"wrong"}']);await g.run('importProgress(file)');assert.equal(g.alerts.length,1);assert.equal(fingerprint(g),chosen);
 // Verify both actual exam plans and question counts through 50 draws each.
 assert(g.run('Array.from({length:50},()=>{const r=buildExamRound(); return r.length===100 && !!verifiedExamCounts(r)}).every(Boolean)'));
 g.load("exam2");assert(g.run('Array.from({length:50},()=>{const r=buildExamRound(); return r.length===100 && !!verifiedExamCounts(r)}).every(Boolean)'));
 g.run('startQuiz()');select(g,true);g.run('goNextQuestion()');const second=fingerprint(g);await g.run('progressWrite');
 let h=env(future);await h.run('restoreProgressCopy()');h.load("exam2");h.run('restoreQuizSession()');assert.equal(second,fingerprint(h));assert(h.run('!!snapshotExamCounts(roundSnapshot)'));
 // Completed results survive another reload without a new draw.
 h.run('while(appState.quizSession){if(!answeredCurrent){let i=currentChoiceMap.findIndex(x=>x.isCorrect);selectQuizAnswer(currentChoiceMap[i],$$(".answer")[i]);goNextQuestion();}goNextQuestion()}');
 await h.run('progressWrite');assert.equal(h.run('appState.completedRound.score'),100);
 let i=env(future);await i.run('restoreProgressCopy()');i.load("exam2");i.run('restoreQuizSession()');assert.equal(i.run('elements.questionText.textContent'),'100 of 100 correct');
 // Legacy missing keys pause rather than overwriting the saved round.
 let j=env();j.load("exam1");j.run('startQuiz();delete appState.quizSession.snapshot;appState.quizSession.keys[0]="missing";saveState()');await j.run("progressWrite");
 disk=null;let k=env();k.load("exam1");k.run('restoreQuizSession()');assert(k.run('roundRestoreBlocked'));assert.equal(k.run('appState.quizSession.keys[0]'),'missing');
 // Storage entirely unavailable: do not reload for update.
 storage.clear();disk=null;let l=env(current,{failLocal:true,failDb:true});l.load("exam1");l.run(`startQuiz();pendingRelease={version:"${nextVersion}",worker:null};showUpdateDialog();updateRegistration={waiting:null,active:{}};workerVersion=async()=>"${nextVersion}"`);await l.run('applyUpdate()');assert.equal(l.reloads,0);assert(l.run('$("#updateError").textContent.includes("could not be saved")'));
 console.log('PASS: v110 direct migration, normal refresh, IDB recovery, selected/graded response, score/order/prompt across future bank update, explicit update deferral, export/import after full loss, invalid backup, 50 randomized draws each FF1/FF2, FF2 restoration and results, failed legacy restore protection, blocked storage update guard.');
})().catch(e=>{console.error(e);process.exitCode=1});

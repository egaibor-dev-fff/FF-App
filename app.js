/* ---------- chapter data loader ----------
   The study material is split one file per chapter and fetched the first time
   that chapter is opened, so a phone downloads the chapter being studied
   instead of all thirty-seven. Everything below this block is the original
   app, which still reads the three arrays synchronously. */
const sections = [];
const quizQuestions = [];
const flashcards = [];

const DATA_VERSION_FALLBACK = "1";
let chapterManifest = null;
const loadedChapters = new Set();
const inFlight = new Map();

// Chapter files sit beside index.html, named data-<chapter>.json, so the
// whole site is one flat folder and can be uploaded without creating any
// subdirectory.
function dataUrl(name) {
  return new URL(`data-${name}.json`, document.baseURI).href;
}

async function getManifest() {
  if (chapterManifest) return chapterManifest;
  if (window.__INLINE_DATA) {
    chapterManifest = window.__INLINE_DATA.manifest;
    return chapterManifest;
  }
  try {
    const response = await fetch(dataUrl("manifest"), { cache: "no-cache" });
    chapterManifest = await response.json();
  } catch {
    chapterManifest = {};
  }
  return chapterManifest;
}

function absorbChapter(chapter, payload) {
  if (loadedChapters.has(chapter)) return;
  loadedChapters.add(chapter);
  const tags = payload.t || [];

  // An exam ships its allocation plan alongside its question pool.
  if (payload.x) {
    window.__examPlans = window.__examPlans || {};
    window.__examPlans[chapter] = payload.x;
  }

  (payload.s || []).forEach((row) => {
    sections.push({
      chapter,
      focus: row[0],
      title: row[1],
      listen: row[2],
      mustKnow: row[3],
      examTip: row[4]
    });
  });

  (payload.q || []).forEach((row) => {
    const question = {
      chapter,
      tag: tags[row[3]],
      q: row[0],
      choices: row[1],
      answer: 0,
      why: row[2]
    };
    if (row.length > 4) question.context = row[4];
    quizQuestions.push(question);
  });

  (payload.c || []).forEach((row) => flashcards.push([row[0], row[1], chapter]));
}

async function loadChapter(chapter) {
  if (loadedChapters.has(chapter)) return;
  if (inFlight.has(chapter)) return inFlight.get(chapter);

  const task = (async () => {
    if (window.__INLINE_DATA) {
      absorbChapter(chapter, window.__INLINE_DATA.chapters[chapter] || {});
      return;
    }
    const manifest = await getManifest();
    const version = (manifest[chapter] && manifest[chapter].v) || DATA_VERSION_FALLBACK;
    try {
      const response = await fetch(`${dataUrl(chapter)}?v=${version}`);
      if (!response.ok) throw new Error(String(response.status));
      absorbChapter(chapter, await response.json());
    } catch {
      // A chapter that will not load leaves the rest of the app usable.
      loadedChapters.add(chapter);
    }
  })();

  inFlight.set(chapter, task);
  try {
    await task;
  } finally {
    inFlight.delete(chapter);
  }
}

function allChapterIds() {
  return [...Array.from({ length: 36 }, (_, index) => `ch${index + 1}`), "ems"];
}

// Called before anything renders. "all" needs every chapter; a single chapter
// needs only its own file.
async function ensureChapter(chapter) {
  if (!chapter) return;
  const wanted = chapter === "all" ? allChapterIds() : [chapter];
  const pending = wanted.filter((id) => !loadedChapters.has(id));
  if (!pending.length) return;
  document.documentElement.classList.add("is-loading-chapter");
  try {
    await Promise.all(pending.map(loadChapter));
    sections.sort(compareChapters);
    quizQuestions.sort(compareChapters);
    flashcards.sort(compareChaptersCard);
  } finally {
    document.documentElement.classList.remove("is-loading-chapter");
  }
}

// Retrying missed questions can span chapters the viewer has not opened yet.
async function ensureChaptersFor(items) {
  const wanted = [...new Set((items || []).map((item) => item && item.chapter).filter(Boolean))];
  const pending = wanted.filter((id) => !loadedChapters.has(id));
  if (!pending.length) return;
  document.documentElement.classList.add("is-loading-chapter");
  try {
    await Promise.all(pending.map(loadChapter));
    sections.sort(compareChapters);
    quizQuestions.sort(compareChapters);
    flashcards.sort(compareChaptersCard);
  } finally {
    document.documentElement.classList.remove("is-loading-chapter");
  }
}

// Carried over from the build-time half, which the browser no longer loads.
const CHAPTER_LABELS = { "": "Select a chapter", all: "All Chapters", ems: "EMS",
  exam1: "FF Exam 1", exam2: "FF Exam 2" };
for (let n = 1; n <= 36; n += 1) CHAPTER_LABELS[`ch${n}`] = `Chapter ${n}`;

// Only reached for the old generated-recall questions, none of which survive
// into the built data. Kept so the guarded call site still resolves.
function cleanQuestionTopic() {
  return "";
}

// The exams are selectable but are deliberately NOT part of allChapterIds(),
// so "All chapters" does not load an exam pool and count its questions twice.
const EXAM_IDS = ["exam1", "exam2"];
const CHAPTER_SEQUENCE = [...allChapterIds(), ...EXAM_IDS];
const CHAPTER_POSITION = new Map(CHAPTER_SEQUENCE.map((id, index) => [id, index]));
const chapterRank = (id) => CHAPTER_POSITION.get(id) ?? 999;
const compareChapters = (left, right) => chapterRank(left.chapter) - chapterRank(right.chapter);
const compareChaptersCard = (left, right) => chapterRank(left[2]) - chapterRank(right[2]);

window.__ffData = { sections, quizQuestions, flashcards, loadedChapters, getManifest };

const STORAGE_KEY = "ff-study-coach-v8";
// The bank version describes the current pool, never the lifetime of a saved round.
// Every round is captured before study begins; future rounds use the latest pool.
const BANK_VERSION = 91;
// The lengths the picker offers. Anything larger than the chapter's own pool is
// disabled rather than silently truncated, so a chapter with fewer than 25
// questions left offers only All until it has been rewritten.
const ROUND_LENGTHS = [0, 25, 50];
const APP_VERSION = "115.0";
const VOICE_TUNING_VERSION = 2;
const synth = window.speechSynthesis;

let progressDbPromise = null;
let progressWrite = Promise.resolve(false);
let progressSavedLocally = false;
let roundRestoreBlocked = false;
let appState = loadState();
let voices = [];
let speakingMode = null;
let speechRunId = 0;
let speechQueue = [];
let speechQueueIndex = 0;
let speechQueueTimer = null;
let speechOnEnd = null;
let speechPaused = false;
let quizSet = [];
let quizOrder = [];
let quizIndex = 0;
let quizScore = 0;
let answeredCurrent = false;
let currentChoiceMap = [];
let selectedChoice = null;
let selectedChoiceButton = null;
let cardFlipped = false;
let roundSnapshot = null;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const elements = {
  themeToggle: $("#themeToggle"),
  chapterSelect: $("#chapterSelect"),
  driveCounter: $("#driveCounter"),
  driveFocus: $("#driveFocus"),
  driveSectionTitle: $("#driveSectionTitle"),
  driveScript: $("#driveScript"),
  voiceSelect: $("#voiceSelect"),
  rateControl: $("#rateControl"),
  rateLabel: $("#rateLabel"),
  previewVoice: $("#previewVoice"),
  playSection: $("#playSection"),
  pauseSection: $("#pauseSection"),
  previousSection: $("#previousSection"),
  nextSection: $("#nextSection"),
  autoAdvance: $("#autoAdvance"),
  studyGrid: $("#studyGrid"),
  readStudyGuide: $("#readStudyGuide"),
  quizCounter: $("#quizCounter"),
  quizScore: $("#quizScore"),
  bestScore: $("#bestScore"),
  quizProgress: $("#quizProgress"),
  quizTag: $("#quizTag"),
  quizReference: $("#quizReference"),
  quizTitle: $("#quizTitle"),
  questionText: $("#questionText"),
  answers: $("#answers"),
  feedback: $("#feedback"),
  readQuestion: $("#readQuestion"),
  restartQuiz: $("#restartQuiz"),
  nextQuestion: $("#nextQuestion"),
  cardCounter: $("#cardCounter"),
  flashcard: $("#flashcard"),
  cardKicker: $("#cardKicker"),
  cardFront: $("#cardFront"),
  cardHint: $("#cardHint"),
  prevCard: $("#prevCard"),
  readCard: $("#readCard"),
  needWork: $("#needWork"),
  knowCard: $("#knowCard"),
  missedList: $("#missedList"),
  clearMissed: $("#clearMissed"),
  plateNumber: $("#plateNumber"),
  plateKicker: $("#plateKicker"),
  plateTitle: $("#plateTitle"),
  quizContext: $("#quizContext"),
  quizLength: $("#quizLength"),
  resultActions: $("#resultActions"),
  newRound: $("#newRound"),
  retryMissedRound: $("#retryMissedRound"),
  practiceMissed: $("#practiceMissed"),
  missedBadge: $("#missedBadge")
};

let quizMode = "chapter";
let roundMissed = [];

function loadState(source) {
  try {
    const saved = source === undefined ? JSON.parse(localStorage.getItem(STORAGE_KEY)) || {} : source || {};
    const upgradeVoice = saved.voiceTuningVersion !== VOICE_TUNING_VERSION;
    return {
      theme: saved.themeChosen && saved.theme ? saved.theme : "dark",
      themeChosen: Boolean(saved.themeChosen),
      chapter: saved.chapter || "",
      driveIndex: Number.isInteger(saved.driveIndex) ? saved.driveIndex : 0,
      cardIndex: Number.isInteger(saved.cardIndex) ? saved.cardIndex : 0,
      rate: typeof saved.rate === "number" && !upgradeVoice ? saved.rate : 0.88,
      voiceName: saved.voiceName && !upgradeVoice ? saved.voiceName : "",
      voiceTuningVersion: VOICE_TUNING_VERSION,
      bestScore: typeof saved.bestScore === "number" ? saved.bestScore : 0,
      missed: Array.isArray(saved.missed) ? saved.missed.map((item) => {
        if (item && item.q === "In what time should you be able to don and activate an SCBA?" && item.answer === "1 minute") {
          return { ...item, q: "While already wearing structural firefighting turnout gear, how long should it take to don and activate an SCBA?", why: "The 1-minute (60-second) target is for donning and activating the SCBA when turnout gear is already on. A 1-minute turnout-gear-only drill and a 2-minute combined PPE-and-SCBA drill are separate practical benchmarks, not the same SCBA-only task. Follow your academy's JPR time limit and ensure correct, safe donning." };
        }
        if (item && item.q === "Which two types of respirator are atmosphere-supplying respirators?" && item.answer === "SCBA and supplied-air respirators") {
          return { ...item, q: "Which two basic types of respirators provide breathing air from a source independent of the surrounding atmosphere?", answer: "SCBA and supplied-air respirators (SAR)", why: "SCBA (self-contained breathing apparatus) carries its own breathing air supply. SAR (supplied-air respirator) receives breathing air from an external source through a hose. Both are atmosphere-supplying respirators. APR and PAPR filter the surrounding air instead of supplying independent breathing air. NIOSH also recognizes combination SAR/SCBA units. Remember: atmosphere-supplying brings you air; air-purifying filters existing air." };
        }
        if (item && item.q === "How much hose is folded back on itself before hoisting an uncharged line?" && item.answer === "About 3 ft") {
          return { ...item, q: "During ground preparation for rope hoisting an uncharged hose line, approximately how much hose is folded back on itself?", answer: "About 3 ft (1 m)", why: "Skill Drill 8-20 describes doubling back approximately 3 ft of dry hose and resting the nozzle on the folded hose during preparation; the nozzle points down when the line is hoisted." };
        }
        if (item && item.q === "Where is the nozzle placed after the hose is folded?" && item.answer === "On top of the hose") {
          return { ...item, q: "When preparing an uncharged hose line on the ground for hoisting with a rope, where should the nozzle rest after folding the hose back on itself?", answer: "On top of the folded hose", why: "For Skill Drill 8-20, prepare the uncharged line on the ground with the nozzle resting on the folded hose. When the line is lifted vertically, the fold is uppermost and the nozzle points downward. This is a rope-hoisting setup, not a Minuteman attack hose load." };
        }
        if (item && item.q === "In what orientation is the hose hoisted?" && item.answer === "With the fold at the top and the nozzle pointing down") {
          return { ...item, q: "After preparing an uncharged hose line for rope hoisting, what is its orientation while suspended vertically?", answer: "Fold at the top, nozzle pointing downward", why: "The folded end is uppermost when the uncharged line is lifted; the nozzle points downward. This is different from its position on the folded hose while being prepared on the ground." };
        }
        if (item && item.q === "Where is the connected nozzle placed in a minuteman load?" && item.answer === "On top of the second section previously loaded") {
          return { ...item, q: "When assembling the textbook two-part Minuteman load, where does the nozzle sit before the shoulder-carried portion is stacked?", answer: "On the previously loaded hose, beneath the portion to be shoulder-carried", why: "The nozzle rests on the first two previously loaded lengths; the remaining hose is then stacked above it. In the completed shoulder-carried bundle, the nozzle is at the bottom of that bundle near the accessible deployment end, not on top of the completed stack. The nozzle and grab loops should remain accessible. Follow your department or academy loading configuration." };
        }
        if (item && item.q === "How is the triple-folded hose laid in the bed?" && item.answer === "Just like a flat load, with the nozzle on top") {
          return { ...item, q: "In the textbook flat-stacked triple-layer hose load, how is the folded bundle placed in the apparatus hose bed?", answer: "Flat-stacked with the nozzle on top", why: "This question refers to the textbook flat-stacked triple-layer configuration in the apparatus bed, not the position of a nozzle during other hose-folding evolutions. The nozzle remains accessible at the deployment end. Apparatus configurations and department procedures can vary." };
        }
        if (item && item.q === "Where is the nozzle placed in a finished triple-layer load?" && item.answer === "On top, as close as possible to the rear of the bed") {
          return { ...item, q: "In the textbook rear-deploying flat-stacked triple-layer hose load, where is the nozzle positioned once the load is in the apparatus bed?", answer: "On top near the rear deployment end, within reach", why: "In this specific flat-stacked rear-deploying load, the nozzle is on top and reachable at the rear of the apparatus. This is not a universal rule for all hose loads; follow your department or academy configuration." };
        }
        if (item && item.q === "What is overhaul?" && item.answer === "The process of final extinguishment after the main body of fire has been knocked down" && /all traces of fire/i.test(item.why || "")) {
          return { ...item, q: "What is overhaul?", answer: "The process of final extinguishment after the main body of fire has been knocked down", why: "Overhaul locates and extinguishes remaining burning or smoldering material, including concealed fire, to prevent rekindle. Protect structural integrity and preserve evidence of the origin and cause; do not mistake fire damage or evidence for active fire. Coordinate with incident command and the fire investigator." };
        }
        if (item && item.q === "What is overhaul?" && item.answer === "The process of final extinguishment after the main body of the fire has been knocked down" && /all traces of fire/i.test(item.why || "")) {
          return { ...item, q: "What is overhaul?", answer: "The process of final extinguishment after the main body of the fire has been knocked down", why: "Overhaul locates and extinguishes remaining burning or smoldering material, including concealed fire, to prevent rekindle. Protect structural integrity and preserve evidence of the origin and cause; do not mistake fire damage or evidence for active fire. Coordinate with incident command and the fire investigator." };
        }
        if (item && item.q === "What must be done during overhaul?" && item.answer === "All traces of fire must be extinguished") {
          return { ...item, q: "Which action achieves the final extinguishment objective of overhaul?", answer: "Locate and extinguish concealed or remaining fire", why: "Overhaul locates and extinguishes remaining burning or smoldering material, including concealed fire, to prevent rekindle. Protect structural integrity and preserve evidence of the origin and cause; do not mistake fire damage or evidence for active fire. Coordinate with incident command and the fire investigator." };
        }
        if (item && item.q === "What must happen to all traces of fire during overhaul?" && item.answer === "They must be extinguished" && (item.context === "Salvage and overhaul" || item.tag === "Salvage and overhaul")) {
          return { ...item, q: "During overhaul, what must firefighters do with remaining hidden fire and smoldering material?", answer: "Locate and extinguish it while preserving fire-cause evidence", why: "Overhaul locates and extinguishes remaining burning or smoldering material, including concealed fire, to prevent rekindle. Protect structural integrity and preserve evidence of the origin and cause; do not mistake fire damage or evidence for active fire. Coordinate with incident command and the fire investigator." };
        }
        if (item && item.q === "What must happen to all traces of fire during overhaul?" && item.answer === "They must be extinguished" && (item.context === "Fire attack strategies" || item.tag === "Fire attack strategies")) {
          return { ...item, q: "After the main body of fire is knocked down, how does overhaul help prevent rekindle?", answer: "Find and extinguish remaining burning or smoldering material", why: "Overhaul locates and extinguishes remaining burning or smoldering material, including concealed fire, to prevent rekindle. Protect structural integrity and preserve evidence of the origin and cause; do not mistake fire damage or evidence for active fire. Coordinate with incident command and the fire investigator." };
        }
        if (item && item.q === "What must be extinguished during overhaul?" && item.answer === "All traces of fire") {
          return { ...item, q: "Which remaining fire must be extinguished during overhaul?", answer: "All remaining burning or smoldering material, including hidden fire", why: "Overhaul locates and extinguishes remaining burning or smoldering material, including concealed fire, to prevent rekindle. Protect structural integrity and preserve evidence of the origin and cause; do not mistake fire damage or evidence for active fire. Coordinate with incident command and the fire investigator." };
        }
        if (item && item.q === "What must happen to all traces of fire during overhaul?" && item.answer === "They must be extinguished") {
          return { ...item, q: "During overhaul, what must firefighters do with remaining hidden fire and smoldering material?", answer: "Locate and extinguish it while preserving fire-cause evidence", why: "Overhaul locates and extinguishes remaining burning or smoldering material, including concealed fire, to prevent rekindle. Protect structural integrity and preserve evidence of the origin and cause; do not mistake fire damage or evidence for active fire. Coordinate with incident command and the fire investigator." };
        }
        return item;
      }) : [],
      knownCards: Array.isArray(saved.knownCards) ? saved.knownCards : [],
      needsWorkCards: Array.isArray(saved.needsWorkCards) ? saved.needsWorkCards : [],
      quizLength: ROUND_LENGTHS.includes(saved.quizLength) ? saved.quizLength : 25,
      bankVersion: BANK_VERSION,
      savedAt: Number.isFinite(saved.savedAt) ? saved.savedAt : 0,
      completedRound: saved.completedRound && typeof saved.completedRound === "object" ? saved.completedRound : null,
      view: ["drive", "study", "quiz", "cards", "missed"].includes(saved.view) ? saved.view : "drive",
      quizSession: saved.quizSession && typeof saved.quizSession === "object" ? saved.quizSession : null,
      missedScope: saved.missedScope === "all" ? "all" : "chapter"
    };
  } catch {
    return {
      theme: "dark",
      themeChosen: false,
      chapter: "",
      driveIndex: 0,
      cardIndex: 0,
      rate: 0.88,
      voiceName: "",
      voiceTuningVersion: VOICE_TUNING_VERSION,
      bestScore: 0,
      missed: [],
      knownCards: [],
      needsWorkCards: [],
      quizLength: 25,
      bankVersion: BANK_VERSION,
      savedAt: 0,
      quizSession: null,
      completedRound: null,
      view: "drive",
      missedScope: "chapter"
    };
  }
}

// Progress is separate from the service worker/HTTP caches. localStorage is the
// synchronous primary store; IndexedDB is a second copy and supports large rounds.
function progressDb() {
  if (!progressDbPromise) progressDbPromise = new Promise(resolve => {
    let request;
    try { request = indexedDB.open("ff-study-coach-progress", 1); }
    catch { resolve(null); return; }
    const timer = setTimeout(() => resolve(null), 2500);
    request.onupgradeneeded = () => request.result.createObjectStore("state");
    request.onsuccess = () => { clearTimeout(timer); resolve(request.result); };
    request.onerror = request.onblocked = () => { clearTimeout(timer); resolve(null); };
  });
  return progressDbPromise;
}

async function readProgressCopy() {
  const db = await progressDb();
  if (!db) return null;
  return new Promise(resolve => {
    try {
      const request = db.transaction("state", "readonly").objectStore("state").get(STORAGE_KEY);
      const timer = setTimeout(() => resolve(null), 3000);
      request.onsuccess = () => { clearTimeout(timer); resolve(request.result || null); };
      request.onerror = () => { clearTimeout(timer); resolve(null); };
    } catch { resolve(null); }
  });
}

async function writeProgressCopy(state) {
  const db = await progressDb();
  if (!db) return false;
  return new Promise(resolve => {
    try {
      const tx = db.transaction("state", "readwrite");
      tx.objectStore("state").put(state, STORAGE_KEY);
      const timer = setTimeout(() => { try { tx.abort(); } catch {} resolve(false); }, 5000);
      tx.oncomplete = () => { clearTimeout(timer); resolve(true); };
      tx.onerror = tx.onabort = () => { clearTimeout(timer); resolve(false); };
    } catch { resolve(false); }
  });
}

function progressNotice(message) {
  document.querySelectorAll("[data-progress-status]").forEach(el => { el.textContent = message; });
}

function saveState() {
  appState.savedAt = Math.max(Date.now(), (appState.savedAt || 0) + 1);
  const serialized = JSON.stringify(appState);
  const revision = appState.savedAt;
  try {
    localStorage.setItem(STORAGE_KEY, serialized);
    progressSavedLocally = localStorage.getItem(STORAGE_KEY) === serialized;
  } catch { progressSavedLocally = false; }
  const localOK = progressSavedLocally;
  // Coalesce obsolete writes (large All Chapters rounds can have large snapshots).
  progressWrite = progressWrite.catch(() => false).then(async () => {
    if (revision !== appState.savedAt) return false;
    const stored = await writeProgressCopy(JSON.parse(serialized));
    if (revision === appState.savedAt)
      progressNotice(localOK || stored ? "Progress auto-saved on this device." : "Progress not saved — save a backup before closing.");
    return stored;
  });
  if (localOK) progressNotice("Progress auto-saved on this device.");
  else progressNotice("Saving progress…");
  return localOK;
}

async function confirmProgressSaved() {
  const localOK = saveState();
  return localOK || await progressWrite;
}

async function restoreProgressCopy() {
  const backup = await readProgressCopy();
  if (backup && Number.isFinite(backup.savedAt) && backup.savedAt > appState.savedAt)
    appState = loadState(backup);
}

function exportProgress() {
  const file = new Blob([JSON.stringify({ format: "ff-study-coach-progress", version: 1, state: appState })], { type: "application/json" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = `FF-study-progress-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

async function importProgress(file) {
  if (!file) return;
  try {
    if (file.size > 64 * 1024 * 1024) throw new Error("Backup too large");
    const backup = JSON.parse(await file.text());
    const state = backup.state;
    if (backup.format !== "ff-study-coach-progress" || backup.version !== 1 ||
        !state || typeof state !== "object" || !Object.hasOwn(CHAPTER_LABELS, state.chapter)) throw new Error("Invalid backup");
    const session = state.quizSession;
    if (session && (session.chapter !== state.chapter || !Array.isArray(session.keys) || !session.keys.length ||
        !Number.isInteger(session.index) || session.index < 0 || session.index >= session.keys.length ||
        !Number.isInteger(session.score) || session.score < 0 || session.score > session.index + 1 ||
        (session.snapshot && !validateRoundSnapshot(session, isExamChapter(session.chapter) && session.mode === "chapter"))))
      throw new Error("Invalid round");
    const description = session ? `question ${session.index + 1} of ${session.keys.length}` : "saved study history";
    if (!window.confirm(`Restore ${description} from this backup? This replaces your current progress.`)) return;
    // Do not allow a malformed file to replace a working session.
    const prior = appState;
    const incoming = loadState(state);
    incoming.savedAt = Math.max(prior.savedAt, Date.now());
    appState = incoming;
    if (!await confirmProgressSaved()) {
      appState = prior;
      saveState();
      throw new Error("Browser storage unavailable");
    }
    window.location.reload();
  } catch {
    progressNotice("Could not restore this file. Current progress was not replaced.");
    window.alert("Unable to restore this backup. Check that it is a Firefighter Study Coach progress file and that Safari permits website storage.");
  }
}

function clampIndex(value, length) {
  if (!length) return 0;
  return ((value % length) + length) % length;
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function choiceProfile(value) {
  const text = String(value).trim();
  return {
    words: text.split(/\s+/).length,
    hasNumber: /\d/.test(text),
    isSentence: /[.!?]$/.test(text) || text.split(/\s+/).length > 10,
    isList: /,|;|\band\b/i.test(text),
    startsWithAction: /^(apply|avoid|begin|check|close|control|cool|cover|direct|establish|evacuate|inspect|isolate|maintain|move|notify|open|protect|remove|report|rescue|secure|select|shut|stop|use|ventilate|wear)\b/i.test(text)
  };
}

function isGiveawayDistractor(value) {
  return /\b(always|never|only|punish|random|unrelated|ignore|eliminates?|replaces?)\b|station assignments|traffic laws|checking hydrants|no training/i.test(value);
}

function preserveInitialCase(source, replacement) {
  return /^[A-Z]/.test(source)
    ? replacement.charAt(0).toUpperCase() + replacement.slice(1)
    : replacement;
}

function buildNearMisses(correctChoice) {
  const text = String(correctChoice);
  const swaps = [
    ["general use", "technical use"],
    ["life safety", "utility"],
    ["static", "dynamic"],
    ["positive", "negative"],
    ["upwind", "downwind"],
    ["uphill", "downhill"],
    ["clockwise", "counterclockwise"],
    ["horizontal", "vertical"],
    ["parallel", "perpendicular"],
    ["interior", "exterior"],
    ["inside", "outside"],
    ["inward", "outward"],
    ["before", "after"],
    ["first", "last"],
    ["higher", "lower"],
    ["high", "low"],
    ["stronger", "weaker"],
    ["strongest", "weakest"],
    ["increase", "decrease"],
    ["increases", "decreases"],
    ["more", "less"],
    ["most", "least"],
    ["open", "closed"],
    ["wet", "dry"],
    ["hot", "cold"],
    ["full", "empty"],
    ["single", "multiple"],
    ["top", "bottom"]
  ];
  const results = [];
  const add = (value) => {
    if (value && value !== text && !results.includes(value)) results.push(value);
  };

  swaps.forEach(([left, right]) => {
    const leftPattern = new RegExp(`\\b${left}\\b`, "i");
    const rightPattern = new RegExp(`\\b${right}\\b`, "i");
    if (leftPattern.test(text)) {
      add(text.replace(leftPattern, (match) => preserveInitialCase(match, right)));
    } else if (rightPattern.test(text)) {
      add(text.replace(rightPattern, (match) => preserveInitialCase(match, left)));
    }
  });

  const numberMatch = text.match(/\b\d+(?:\.\d+)?\b/);
  if (numberMatch) {
    const value = Number(numberMatch[0]);
    const variants = value >= 100
      ? [Math.round(value * 0.75), Math.round(value * 1.25), Math.round(value * 1.5)]
      : [Math.max(1, Math.round(value * 0.5)), Math.max(1, Math.round(value * 1.5)), Math.max(2, Math.round(value * 2))];
    variants.forEach((variant) => add(text.replace(numberMatch[0], String(variant))));
  }

  if (/\bmust\b/i.test(text)) add(text.replace(/\bmust\b/i, "may"));
  if (/\bshould\b/i.test(text)) add(text.replace(/\bshould\b/i, "may"));
  if (/\bcan\b/i.test(text)) add(text.replace(/\bcan\b/i, "cannot"));
  if (/\bis\b/i.test(text) && !/\bis not\b/i.test(text)) add(text.replace(/\bis\b/i, "is not"));
  if (/\bare\b/i.test(text) && !/\bare not\b/i.test(text)) add(text.replace(/\bare\b/i, "are not"));

  return results;
}

function scoreDistractor(candidate, question, correctChoice) {
  const correct = choiceProfile(correctChoice);
  const profile = choiceProfile(candidate.choice);
  const lengthDifference = Math.abs(profile.words - correct.words);
  let score = Math.max(0, 28 - lengthDifference * 3);

  if (candidate.sameTag) score += 42;
  if (candidate.isNearMiss) score += 58;
  if (candidate.fromOriginal) score += question.isGeneratedRecall ? -35 : 18;
  if (profile.hasNumber === correct.hasNumber) score += 18;
  if (profile.isSentence === correct.isSentence) score += 14;
  if (profile.isList === correct.isList) score += 9;
  if (profile.startsWithAction === correct.startsWithAction) score += 8;
  if (isGiveawayDistractor(candidate.choice)) score -= 45;

  return score;
}

function buildExamChoices(question) {
  const correctChoice = question.choices[question.answer];

  if (question.isOverviewQuestion) {
    return shuffle(
      question.choices.map((choice, index) => ({
        choice,
        isCorrect: index === question.answer
      }))
    );
  }

  if (!question.isGeneratedRecall && !question.isCuratedDefinition && question.choices.length >= 4) {
    return shuffle(
      question.choices.map((choice, index) => ({
        choice,
        isCorrect: index === question.answer
      }))
    );
  }

  const candidateMap = new Map();
  const addCandidate = (choice, metadata = {}) => {
    if (!choice || choice === correctChoice || candidateMap.has(choice)) return;
    candidateMap.set(choice, { choice, ...metadata });
  };

  question.choices.forEach((choice, index) => {
    if (index !== question.answer) addCandidate(choice, { fromOriginal: true, sameTag: false });
  });

  buildNearMisses(correctChoice).forEach((choice) => {
    addCandidate(choice, { fromOriginal: false, sameTag: false, isNearMiss: true });
  });

  quizQuestions.forEach((candidateQuestion) => {
    if (candidateQuestion === question || candidateQuestion.chapter !== question.chapter) return;
    if (
      question.isGeneratedRecall
      && candidateQuestion.isGeneratedRecall
      && cleanQuestionTopic(candidateQuestion).toLowerCase() === cleanQuestionTopic(question).toLowerCase()
    ) return;
    addCandidate(candidateQuestion.choices[candidateQuestion.answer], {
      fromOriginal: false,
      sameTag: candidateQuestion.tag === question.tag
    });
  });

  const distractors = shuffle([...candidateMap.values()])
    .map((candidate) => ({
      ...candidate,
      score: scoreDistractor(candidate, question, correctChoice)
    }))
    .sort((left, right) => right.score - left.score)
    .slice(0, 3)
    .map((candidate) => candidate.choice);

  return shuffle([
    { choice: correctChoice, isCorrect: true },
    ...distractors.slice(0, 3).map((choice) => ({ choice, isCorrect: false }))
  ]);
}

function setTheme(theme) {
  appState.theme = theme;
  document.documentElement.dataset.theme = theme;
  elements.themeToggle.setAttribute("aria-checked", String(theme === "dark"));
  const toggleLabel = elements.themeToggle.querySelector(".toggle-label");
  if (toggleLabel) toggleLabel.textContent = theme === "dark" ? "Dark" : "Light";
  const themeColor = document.querySelector('meta[name="theme-color"]');
  $$('meta[name="theme-color"]').forEach((meta) => meta.setAttribute("content", theme === "dark" ? "#000000" : "#f2f2f7"));
  elements.themeToggle.setAttribute("aria-label", theme === "dark" ? "Dark mode on" : "Dark mode off");
  saveState();
}

function switchView(viewName) {
  cancelSpeech();
  $$(".tab").forEach((tab) => tab.classList.toggle("is-active", tab.dataset.view === viewName));
  $$(".view").forEach((view) => view.classList.remove("is-active"));
  $(`#${viewName}View`).classList.add("is-active");
  if (viewName === "missed") renderMissed();
  if (typeof window.onViewChange === "function") window.onViewChange(viewName);
  appState.view = viewName;
  saveState();
}

function activeSections() {
  return sections.filter((section) => appState.chapter === "all" || section.chapter === appState.chapter);
}

function activeQuestions() {
  return quizQuestions.filter((question) => appState.chapter === "all" || question.chapter === appState.chapter);
}

function activeCards() {
  return flashcards.filter((card) => appState.chapter === "all" || card[2] === appState.chapter);
}

function activeMissed() {
  if (!appState.chapter || appState.missedScope === "all") return appState.missed;
  return appState.missed.filter((item) => appState.chapter === "all" || item.chapter === appState.chapter);
}

function hasChapterSelected() {
  return Boolean(appState.chapter);
}

function renderPlate() {
  const option = elements.chapterSelect.selectedOptions[0];
  const chapter = appState.chapter;
  const set = (icon, title, sub) => {
    elements.plateNumber.textContent = icon;
    elements.plateTitle.textContent = title;
    elements.plateKicker.textContent = sub;
  };
  if (!chapter || !option) {
    set("", "Choose a chapter", "Tap to pick what you are studying");
    return;
  }
  const text = option.textContent.trim();
  const match = text.match(/^Chapter (\d+):\s*(.+)$/);
  const examMatch = text.match(/^(FF Exam \d+):\s*(.+)$/i);
  if (chapter === "all") set("All", "All chapters", "Chapters 1–36 and EMS");
  else if (isExamChapter(chapter) && examMatch) set("FF", examMatch[1], examMatch[2]);
  else if (chapter === "ems") set("EMS", "Emergency Medical Care", "EMS module");
  else if (match) set(match[1], match[2], `Chapter ${match[1]}`);
  else set("", text, "Studying");
}

async function changeChapter(chapter) {
  if (chapter === appState.chapter) return;
  if (activeRound() && !window.confirm("Switch chapters and end the current round? Save a backup first if you want to return to it.")) {
    elements.chapterSelect.value = appState.chapter;
    return;
  }
  cancelSpeech();
  await ensureChapter(chapter);
  appState.chapter = chapter;
  renderPlate();
  renderLengthControl();
  appState.driveIndex = 0;
  appState.cardIndex = 0;
  cardFlipped = false;
  saveState();
  renderDrive();
  renderStudy();
  startQuiz();
  renderCard();
  renderMissed();
}

function voiceScore(voice) {
  const name = `${voice.name || ""} ${voice.voiceURI || ""}`.toLowerCase();
  const lang = (voice.lang || "").toLowerCase();
  let score = 0;
  if (lang.startsWith("en-us")) score += 4;
  if (lang.startsWith("en")) score += 2;
  if (/enhanced|premium|neural|natural|siri/.test(name)) score += 10;
  if (/samantha|ava|alex|allison|joelle|nicky|jenny|aria|davis|nancy|guy|tom/.test(name)) score += 6;
  if (voice.localService) score += 1;
  return score;
}

function loadVoices() {
  voices = synth ? synth.getVoices() : [];
  const voiceSelect = elements.voiceSelect;
  voiceSelect.innerHTML = "";

  if (!synth) {
    const option = document.createElement("option");
    option.textContent = "Speech not supported";
    voiceSelect.append(option);
    voiceSelect.disabled = true;
    return;
  }

  const englishVoices = voices.filter((voice) => voice.lang && voice.lang.toLowerCase().startsWith("en"));
  const displayVoices = [...(englishVoices.length ? englishVoices : voices)].sort((a, b) => {
    const scoreDelta = voiceScore(b) - voiceScore(a);
    return scoreDelta || a.name.localeCompare(b.name);
  });

  displayVoices.forEach((voice) => {
    const option = document.createElement("option");
    option.value = voice.name;
    const naturalLabel = voiceScore(voice) >= 12 ? " - natural pick" : "";
    option.textContent = `${voice.name} (${voice.lang})${naturalLabel}`;
    voiceSelect.append(option);
  });

  if (!appState.voiceName) {
    const preferred = pickVoice();
    appState.voiceName = preferred?.name || displayVoices[0]?.name || "";
    saveState();
  }

  voiceSelect.value = appState.voiceName;
}

function pickVoice() {
  if (!voices.length) return null;
  const selected = voices.find((voice) => voice.name === appState.voiceName);
  if (selected) return selected;

  return [...voices].sort((a, b) => voiceScore(b) - voiceScore(a))[0] || voices[0];
}

function speak(text, mode, onEnd) {
  if (!synth) return;
  cancelSpeech();
  speechRunId += 1;
  speechQueue = buildSpeechQueue(text);
  speechQueueIndex = 0;
  speechOnEnd = onEnd;
  speechPaused = false;
  speakingMode = mode;
  updatePlayButton();
  playNextSpeechChunk(speechRunId);
}

function playNextSpeechChunk(runId) {
  if (!synth || runId !== speechRunId || speechPaused) return;
  if (speechQueueIndex >= speechQueue.length) {
    const onEnd = speechOnEnd;
    speakingMode = null;
    speechOnEnd = null;
    updatePlayButton();
    if (typeof onEnd === "function") onEnd();
    return;
  }

  const chunk = speechQueue[speechQueueIndex];
  speechQueueIndex += 1;
  const utterance = new SpeechSynthesisUtterance(chunk);
  const selectedVoice = pickVoice();
  if (selectedVoice) utterance.voice = selectedVoice;
  utterance.rate = appState.rate;
  utterance.pitch = 0.98;
  utterance.volume = 1;
  utterance.onend = () => {
    if (runId !== speechRunId || speechPaused) return;
    speechQueueTimer = setTimeout(() => playNextSpeechChunk(runId), getChunkPause(chunk));
  };
  utterance.onerror = () => {
    if (runId !== speechRunId) return;
    speechQueueTimer = setTimeout(() => playNextSpeechChunk(runId), 180);
  };
  synth.speak(utterance);
}

function buildSpeechQueue(text) {
  const normalized = normalizeSpeechText(text);
  const sentences = normalized.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [normalized];
  const chunks = [];
  let current = "";

  sentences.forEach((sentence) => {
    const clean = sentence.trim();
    if (!clean) return;
    if ((current + " " + clean).trim().length > 190 && current) {
      chunks.push(current.trim());
      current = clean;
    } else {
      current = `${current} ${clean}`.trim();
    }
  });

  if (current) chunks.push(current.trim());
  return chunks.length ? chunks : [normalized];
}

function normalizeSpeechText(text) {
  return String(text)
    .replace(/\bSCBA\b/g, "S C B A")
    .replace(/\bNFPA\b/g, "N F P A")
    .replace(/\bIFSAC\b/g, "I F sack")
    .replace(/\bICC\b/g, "I C C")
    .replace(/\bAHJ\b/g, "A H J")
    .replace(/\bCRR\b/g, "C R R")
    .replace(/\bSOPs\b/g, "S O P's")
    .replace(/\bSOGs\b/g, "S O G's")
    .replace(/\bSOP\b/g, "S O P")
    .replace(/\bSOG\b/g, "S O G")
    .replace(/\bPPE\b/g, "P P E")
    .replace(/\bBTUs\b/g, "B T U's")
    .replace(/\bBTU\b/g, "B T U")
    .replace(/\bHRR\b/g, "H R R")
    .replace(/\bH2O\b/g, "H 2 O")
    .replace(/\bCO2\b/g, "C O 2")
    .replace(/\bO2\b/g, "O 2")
    .replace(/\bHCl\b/g, "H C L")
    .replace(/\bLEL\b/g, "L E L")
    .replace(/\bLFL\b/g, "L F L")
    .replace(/\bUEL\b/g, "U E L")
    .replace(/\bUFL\b/g, "U F L")
    .replace(/\bBLEVE\b/g, "blevy")
    .replace(/\bEVs\b/g, "E V's")
    .replace(/\bEV\b/g, "E V")
    .replace(/\bPSAP\b/g, "P S A P")
    .replace(/\bTTY\/TDD\b/g, "T T Y T D D")
    .replace(/\bTYY\/TDD\b/g, "T T Y T D D")
    .replace(/\bGIS\b/g, "G I S")
    .replace(/\bCAD\b/g, "C A D")
    .replace(/\bMDTs\b/g, "M D T's")
    .replace(/\bMDT\b/g, "M D T")
    .replace(/\bEMDs\b/g, "E M D's")
    .replace(/\bEMD\b/g, "E M D")
    .replace(/\bFCC\b/g, "F C C")
    .replace(/\bANI\b/g, "A N I")
    .replace(/\bALI\b/g, "A L I")
    .replace(/\bVoIP\b/g, "voice over I P")
    .replace(/\bNG911\b/g, "Next Generation 9 1 1")
    .replace(/\bE911\b/g, "Enhanced 9 1 1")
    .replace(/\bVHF\b/g, "V H F")
    .replace(/\bUHF\b/g, "U H F")
    .replace(/\bLUNAR\b/g, "LUNAR: Location, Unit, Name, Air or Assignment, Resources")
    .replace(/\bIDLH\b/g, "I D L H")
    .replace(/\bPAHs\b/g, "P A H's")
    .replace(/\bPAH\b/g, "P A H")
    .replace(/\bHCN\b/g, "H C N")
    .replace(/\bCO\b/g, "C O")
    .replace(/\bASRs\b/g, "A S R's")
    .replace(/\bASR\b/g, "A S R")
    .replace(/\bSAR\b/g, "S A R")
    .replace(/\bAPRs\b/g, "A P R's")
    .replace(/\bAPR\b/g, "A P R")
    .replace(/\bPAPRs\b/g, "P A P R's")
    .replace(/\bPAPR\b/g, "P A P R")
    .replace(/\bDRD\b/g, "D R D")
    .replace(/\bEOSTIs\b/g, "E O S T I's")
    .replace(/\bEOSTI\b/g, "E O S T I")
    .replace(/\bEBSS\b/g, "E B S S")
    .replace(/\bFBARs\b/g, "F B A R's")
    .replace(/\bFBAR\b/g, "F B A R")
    .replace(/\bRIC UAC\b/g, "R I C U A C")
    .replace(/\bRIC\b/g, "R I C")
    .replace(/\bOSHA\b/g, "Osha")
    .replace(/\bCFR\b/g, "C F R")
    .replace(/\bICS\b/g, "I C S")
    .replace(/\bIC\b/g, "I C")
    .replace(/\bPAR\b/g, "par")
    .replace(/\bCISM\b/g, "C I S M")
    .replace(/\bCISD\b/g, "C I S D")
    .replace(/\bPTSD\b/g, "P T S D")
    .replace(/\bEAPs\b/g, "E A P's")
    .replace(/\bEAP\b/g, "E A P")
    .replace(/\bLPG\b/g, "L P G")
    .replace(/\bLODD\b/g, "line of duty death")
    .replace(/\bCPAT\b/g, "C pat")
    .replace(/\bAEMT\b/g, "A E M T")
    .replace(/\bEMT\b/g, "E M T")
    .replace(/\bEMR\b/g, "E M R")
    .replace(/\bEMS\b/g, "E M S")
    .replace(/\bPIO\b/g, "P I O")
    .replace(/\bISO\b/g, "I S O")
    .replace(/\bEVT\b/g, "E V T")
    .replace(/\bPASS\b/g, "pass")
    .replace(/\b5 Es\b/g, "five E's")
    .replace(/\b50-pound\b/g, "fifty pound")
    .replace(/\b35 percent\b/g, "thirty-five percent")
    .replace(/\b65 percent\b/g, "sixty-five percent")
    .replace(/\s+/g, " ")
    .trim();
}

function getChunkPause(chunk) {
  if (/next section|exam tip|must know/i.test(chunk)) return 520;
  if (chunk.length < 90) return 260;
  return 380;
}

function updatePlayButton() {
  const button = elements.playSection;
  if (!button) return;
  const driving = speakingMode === "drive";
  const playing = driving && !speechPaused;
  button.classList.toggle("is-playing", playing);
  button.setAttribute("aria-label", playing ? "Pause" : driving ? "Resume" : "Play");
  button.setAttribute("aria-pressed", String(playing));
  const status = document.getElementById("playStatus");
  if (status) status.textContent = playing ? "Playing" : driving ? "Paused" : "Tap play to listen";
  const nowPlaying = document.querySelector(".now-playing");
  if (nowPlaying) nowPlaying.classList.toggle("is-playing", playing);
}

let drivePendingNext = false;

function toggleDrivePlayback() {
  if (drivePendingNext) {
    cancelSpeech(); // tapped during the gap between sections: stop cleanly
    return;
  }
  if (speakingMode === "drive") {
    pauseSpeech();
  } else {
    playDriveSection();
  }
}

function cancelSpeech() {
  drivePendingNext = false;
  speechRunId += 1;
  if (speechQueueTimer) {
    clearTimeout(speechQueueTimer);
    speechQueueTimer = null;
  }
  speechQueue = [];
  speechQueueIndex = 0;
  speechOnEnd = null;
  speechPaused = false;
  if (synth) synth.cancel();
  speakingMode = null;
  elements.pauseSection.textContent = "Pause";
  updatePlayButton();
}

function pauseSpeech() {
  if (!synth || !speakingMode) return;
  if (!speechPaused) {
    speechPaused = true;
    if (speechQueueTimer) {
      clearTimeout(speechQueueTimer);
      speechQueueTimer = null;
    }
    synth.pause();
    elements.pauseSection.textContent = "Resume";
  } else {
    speechPaused = false;
    if (synth.paused) {
      synth.resume();
    } else {
      playNextSpeechChunk(speechRunId);
    }
    elements.pauseSection.textContent = "Pause";
  }
  updatePlayButton();
}

function getDriveText(section) {
  return `${section.title}. ${section.listen} Here is the must-know list. ${section.mustKnow.join(". ")}. Exam tip. ${section.examTip}`;
}

function renderDrive() {
  const currentSections = activeSections();
  if (!currentSections.length) {
    appState.driveIndex = 0;
    const exam = isExamMode();
    elements.driveCounter.textContent = exam ? "Exam" : "Pick a chapter";
    elements.driveFocus.textContent = exam ? examTitle() : "Chapter";
    elements.driveSectionTitle.textContent = exam
      ? "No audio for the exam"
      : "Select a chapter to begin";
    elements.driveScript.textContent = exam
      ? `${examTitle()} is a graded practice exam, so it has no listening guide of its own. Open the Quiz tab to sit the exam, or pick a chapter here to study its material.`
      : "Choose a chapter from the chapter list above, then press Play to hear the driving study guide.";
    elements.playSection.disabled = true;
    elements.previousSection.disabled = true;
    elements.nextSection.disabled = true;
    saveState();
    return;
  }
  const index = clampIndex(appState.driveIndex, currentSections.length);
  const section = currentSections[index];
  appState.driveIndex = index;
  elements.driveCounter.textContent = `${index + 1} of ${currentSections.length}`;
  elements.driveFocus.textContent = section.focus;
  elements.driveSectionTitle.textContent = section.title;
  elements.driveScript.textContent = section.listen;
  elements.playSection.disabled = false;
  elements.previousSection.disabled = false;
  elements.nextSection.disabled = false;
  saveState();
}

function playDriveSection() {
  const currentSections = activeSections();
  if (!currentSections.length) return;
  const section = currentSections[appState.driveIndex];
  elements.pauseSection.textContent = "Pause";
  speak(getDriveText(section), "drive", () => {
    if (elements.autoAdvance.checked) {
      appState.driveIndex = clampIndex(appState.driveIndex + 1, currentSections.length);
      renderDrive();
      // Keep the pause icon showing during the short gap between sections.
      speakingMode = "drive";
      drivePendingNext = true;
      updatePlayButton();
      speechQueueTimer = setTimeout(() => {
        speechQueueTimer = null;
        drivePendingNext = false;
        speakingMode = null;
        playDriveSection();
      }, 650);
    }
  });
}

function renderStudy() {
  elements.studyGrid.innerHTML = "";
  if (!hasChapterSelected() || !activeSections().length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = isExamMode()
      ? `${examTitle()} has no notes of its own. Its questions come from the chapters, so study the notes there and use the Quiz tab to sit the exam.`
      : "Select a chapter above to show the high-yield study notes.";
    elements.studyGrid.append(empty);
    return;
  }
  activeSections().forEach((section) => {
    const card = document.createElement("article");
    card.className = "study-card";
    const list = section.mustKnow.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    card.innerHTML = `
      <p class="topic-label">${escapeHtml(section.focus)}</p>
      <h3>${escapeHtml(section.title)}</h3>
      <p>${escapeHtml(section.listen)}</p>
      <ul>${list}</ul>
      <p class="exam-tip">${escapeHtml(section.examTip)}</p>
    `;
    elements.studyGrid.append(card);
  });
}

function readFullGuide() {
  if (!hasChapterSelected()) return;
  const text = activeSections().map((section) => getDriveText(section)).join(" Take a breath. Next section. ");
  speak(text, "study");
}

/* ---------- FF Exam 1 and FF Exam 2 ----------
   Fixed-length practice exams rather than chapters. FF Exam 1 follows the
   Firefighter I exam question allocations and FF Exam 2 the Firefighter II
   allocations; each assigns a quota to every NFPA 1010 job performance
   requirement section it covers, and each totals 100 questions. The plan and
   the pool each section draws from ship in data-exam1.json and
   data-exam2.json; the draw happens here, fresh on every attempt, so no two
   sittings are the same exam. */

function isExamChapter(chapter) {
  return /^exam\d+$/.test(String(chapter || ""));
}

function isExamMode() {
  return isExamChapter(appState.chapter);
}

function examPlan() {
  const plan = (window.__examPlans || {})[appState.chapter];
  return plan && Array.isArray(plan.sections) && plan.sections.length ? plan : null;
}

function examTitle() {
  const plan = examPlan();
  return (plan && plan.title) || CHAPTER_LABELS[appState.chapter] || "Exam";
}

function examTotal() {
  const plan = examPlan();
  return plan ? plan.total || plan.sections.reduce((n, s) => n + s.count, 0) : 0;
}

// Independent copy of the supplied February 2026 FF I exam allocation.
// These are exam sections, not chapter numbers; several sections span chapters.
const FF1_REQUIRED_COUNTS = Object.freeze({
  "6.1.1": 2, "6.2.1": 2, "6.2.2": 2, "6.3.1": 6,
  "6.3.2": 4, "6.3.3": 2, "6.3.4": 8, "6.3.5": 2,
  "6.3.6": 6, "6.3.7": 4, "6.3.8": 5, "6.3.9": 7,
  "6.3.10": 8, "6.3.11": 6, "6.3.12": 5, "6.3.13": 3,
  "6.3.14": 3, "6.3.15": 5, "6.3.16": 3, "6.3.17": 2,
  "6.3.18": 4, "6.3.19": 2, "6.3.20": 3, "6.5.1": 1, "6.5.2": 5
});

function validExamPlan(plan, pool, chapter = appState.chapter) {
  if (!plan || plan.key !== chapter || plan.total !== 100 ||
      !Array.isArray(plan.sections) || !plan.sections.length) return false;
  const seen = new Set();
  let total = 0;
  for (const section of plan.sections) {
    if (!section || typeof section.id !== "string" || seen.has(section.id) ||
        !Number.isInteger(section.count) || section.count < 1 ||
        !Array.isArray(section.qi) || new Set(section.qi).size !== section.qi.length ||
        section.qi.length < section.count ||
        section.qi.some(i => !Number.isInteger(i) || i < 0 || i >= pool.length)) return false;
    if (chapter === "exam1" && FF1_REQUIRED_COUNTS[section.id] !== section.count) return false;
    seen.add(section.id);
    total += section.count;
  }
  return total === plan.total &&
    (chapter !== "exam1" || seen.size === Object.keys(FF1_REQUIRED_COUNTS).length);
}

function examQuestion(question, section, poolIndex) {
  return { ...question, examSection: `${section.id} ${section.label}`,
    examSectionId: section.id, examPoolIndex: poolIndex };
}

// Verify the actual 100 questions, their pool membership, and every quota.
function verifiedExamCounts(round, plan = examPlan(), pool = activeQuestions()) {
  if (!validExamPlan(plan, pool) || !Array.isArray(round) || round.length !== plan.total) return null;
  const sectionsById = new Map(plan.sections.map(s => [s.id, s]));
  const counts = new Map(plan.sections.map(s => [s.id, 0]));
  const usedIndices = new Set();
  const usedStems = new Set();
  for (const q of round) {
    const section = q && sectionsById.get(q.examSectionId);
    const index = q && q.examPoolIndex;
    if (!section || !Number.isInteger(index) || !pool[index] || !section.qi.includes(index) ||
        usedIndices.has(index) || usedStems.has(q.q) || missedKey(pool[index]) !== missedKey(q)) return null;
    counts.set(section.id, counts.get(section.id) + 1);
    usedIndices.add(index);
    usedStems.add(q.q);
  }
  return plan.sections.every(s => counts.get(s.id) === s.count) ? counts : null;
}

// Draw exactly each section's quota. If duplicate stems ever block a quota,
// redraw; never pass a partial test or borrow questions from another section.
function buildExamRound() {
  const plan = examPlan();
  const pool = activeQuestions();
  if (!validExamPlan(plan, pool)) return [];
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const usedIndices = new Set();
    const usedStems = new Set();
    const picked = [];
    for (const section of plan.sections) {
      let taken = 0;
      for (const index of shuffle(section.qi)) {
        if (taken === section.count) break;
        const question = pool[index];
        if (usedIndices.has(index) || usedStems.has(question.q)) continue;
        usedIndices.add(index);
        usedStems.add(question.q);
        picked.push(examQuestion(question, section, index));
        taken += 1;
      }
    }
    if (verifiedExamCounts(picked, plan, pool)) return shuffle(picked);
  }
  return [];
}

function restoreExamRound(session) {
  const plan = examPlan();
  const pool = activeQuestions();
  if (!validExamPlan(plan, pool) || !Array.isArray(session.examRows) ||
      !Array.isArray(session.keys) || session.examRows.length !== plan.total ||
      session.keys.length !== plan.total) return null;
  const sectionsById = new Map(plan.sections.map(s => [s.id, s]));
  const round = session.examRows.map((row, position) => {
    if (!Array.isArray(row) || row.length !== 2) return null;
    const [index, sectionId] = row;
    const section = sectionsById.get(sectionId);
    const question = pool[index];
    return section && question && missedKey(question) === session.keys[position]
      ? examQuestion(question, section, index) : null;
  });
  return verifiedExamCounts(round, plan, pool) ? round : null;
}

function renderExamAllocation(round) {
  const details = $("#examAllocation");
  if (!details) return;
  const plan = roundSnapshot?.plan || examPlan();
  const counts = quizMode === "chapter" && isExamMode()
    ? (roundSnapshot ? snapshotExamCounts(roundSnapshot) : verifiedExamCounts(round)) : null;
  details.hidden = !counts;
  if (!counts) {
    details.open = false;
    return;
  }
  $("#examAllocationSummary").textContent = `Allocation verified: ${round.length}/${plan.total} questions · ${plan.sections.length} sections`;
  const rows = $("#examAllocationRows");
  rows.replaceChildren();
  // Largest quotas first, so the most heavily tested topics are easy to find.
  [...plan.sections].sort((a, b) => b.count - a.count).forEach(section => {
    const item = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = `${section.id} · ${section.label}`;
    const tally = document.createElement("strong");
    tally.textContent = `${counts.get(section.id)}/${section.count}`;
    item.append(label, tally);
    rows.append(item);
  });
  $("#examAllocationPriority").textContent = appState.chapter === "exam1"
    ? "The 10 sections with 5+ questions account for 61 of 100 questions. Allocations follow the February 2026 Firefighter I training sheet; chapter totals can vary where sections span chapters."
    : "Each exam section receives its full planned allocation.";
}

// Exposed so the build's smoke test can draw exams and check the allocation.
window.__buildExamRound = buildExamRound;

function renderLengthControl() {
  const note = $("#poolNote");
  const lengths = $("#quizLength");
  const details = $("#examAllocation");
  if (details) { details.hidden = true; details.open = false; }
  // The exam has one fixed length, so the round-length picker has nothing to
  // offer and is hidden rather than shown greyed out.
  if (lengths) lengths.hidden = isExamMode();
  if (elements.restartQuiz) {
    elements.restartQuiz.textContent = isExamMode() ? "New exam" : "Restart round";
  }
  if (isExamMode()) {
    const total = examTotal();
    const pool = activeQuestions().length;
    if (note) {
      note.textContent = total
        ? `${examTitle()} draws ${total} questions by exact exam-section quotas from a pool of ${pool}. Every attempt is a new draw.`
        : "";
    }
    return;
  }
  const available = activeQuestions().length;
  $$("#quizLength button").forEach((button) => {
    const length = Number(button.dataset.length);
    const tooBig = length > 0 && length > available;
    button.disabled = tooBig;
    button.setAttribute("aria-checked", String(length === appState.quizLength && !tooBig));
  });
  if (note) {
    note.textContent = available
      ? `${CHAPTER_LABELS[appState.chapter] || "This chapter"} has ${available} questions.`
      : "";
  }
}

// Asking for more questions than the chapter holds gives the whole chapter.
function effectiveRoundLength() {
  const available = activeQuestions().length;
  if (!appState.quizLength || appState.quizLength > available) return 0;
  return appState.quizLength;
}

function startQuiz(pool, mode = "chapter") {
  roundSnapshot = null;
  roundRestoreBlocked = false;
  appState.completedRound = null;
  quizMode = mode;
  roundMissed = [];
  elements.resultActions.hidden = true;
  const examRound = !pool && mode === "chapter" && isExamMode();
  const source = pool || (examRound ? buildExamRound() : activeQuestions());
  const limit = mode === "chapter" && !examRound ? effectiveRoundLength() : 0;
  quizSet = limit ? shuffle(source).slice(0, limit) : source;
  elements.quizTitle.textContent = mode === "missed"
    ? "Missed questions"
    : examRound ? examTitle() : "Quiz";
  $("#quizSetup").hidden = mode === "missed";
  renderExamAllocation(quizSet);
  if (!quizSet.length) {
    quizOrder = [];
    quizIndex = 0;
    quizScore = 0;
    answeredCurrent = false;
    currentChoiceMap = [];
    selectedChoice = null;
    selectedChoiceButton = null;
    renderQuizEmpty();
    if (examRound) {
      elements.quizCounter.textContent = "Exam not started";
      elements.quizTag.textContent = "Allocation check";
      elements.questionText.textContent = "A complete 100-question exam could not be verified.";
      elements.feedback.textContent = "Check for update, then try New exam again. No partial exam will be presented.";
      elements.feedback.className = "feedback bad";
    }
    clearQuizSession();
    return;
  }
  quizOrder = shuffle([...quizSet.keys()]);
  quizIndex = 0;
  quizScore = 0;
  answeredCurrent = false;
  renderQuizQuestion();
  saveQuizSession();
}

/* Save and restore an in-progress round so closing the app does not lose it. */
function saveQuizSession() {
  if (!quizSet.length || !quizOrder.length) {
    appState.quizSession = null;
  } else {
    // Freeze the original questions and allocation immediately, not only on
    // the Upgrade button. Every subsequent save preserves the same snapshot.
    if (!roundSnapshot) roundSnapshot = makeRoundSnapshot();
    appState.quizSession = {
      chapter: appState.chapter,
      mode: quizMode,
      index: quizIndex,
      score: quizScore,
      keys: quizOrder.map((position) => missedKey(quizSet[position])),
      examRows: quizMode === "chapter" && isExamMode()
        ? quizOrder.map(position => [quizSet[position].examPoolIndex, quizSet[position].examSectionId])
        : undefined,
      missedKeys: roundMissed.map(missedKey),
      choiceMap: currentChoiceMap,
      selectedIndex: selectedChoice ? currentChoiceMap.indexOf(selectedChoice) : -1,
      answered: answeredCurrent,
      snapshot: roundSnapshot || undefined
    };
  }
  saveState();
}

function clearQuizSession() {
  roundSnapshot = null;
  appState.quizSession = null;
  saveState();
}

let questionsByKey = null;
function findQuestion(key) {
  if (!questionsByKey) {
    questionsByKey = new Map();
    quizQuestions.forEach((question) => {
      if (!questionsByKey.has(missedKey(question))) questionsByKey.set(missedKey(question), question);
    });
  }
  return questionsByKey.get(key) || null;
}

function restoreQuizSession() {
  const session = appState.quizSession;
  if (!session || session.chapter !== appState.chapter || !Array.isArray(session.keys) || !session.keys.length) {
    const completed = appState.completedRound;
    if (completed && completed.chapter === appState.chapter && Number.isInteger(completed.total) &&
        completed.total > 0 && Number.isInteger(completed.score) && completed.score >= 0 && completed.score <= completed.total) {
      quizMode = completed.mode === "missed" ? "missed" : "chapter";
      roundMissed = (completed.missedKeys || []).map(findQuestion).filter(Boolean);
      elements.quizTitle.textContent = quizMode === "missed" ? "Missed questions" : isExamMode() ? examTitle() : "Quiz";
      $("#quizSetup").hidden = quizMode === "missed";
      renderQuizResult(completed.score, completed.total, quizMode, completed.total - completed.score);
      return;
    }
    startQuiz();
    return;
  }
  const standardExam = isExamMode() && session.mode === "chapter";
  const snapshot = validateRoundSnapshot(session, standardExam);
  const restored = snapshot ? snapshot.questions : standardExam ? restoreExamRound(session) : session.keys.map(findQuestion);
  if (!restored || restored.some((question) => !question)) {
    // A transient data-load error or a legacy key mismatch must never overwrite
    // the only saved attempt with a randomly generated new exam.
    roundRestoreBlocked = true;
    renderQuizEmpty();
    elements.quizCounter.textContent = "Saved round paused";
    elements.questionText.textContent = "Your saved round could not be loaded.";
    elements.feedback.textContent = "Your progress is still saved. Check for update or reconnect and reload. Save a backup before troubleshooting. Use New exam only if you want to discard this round.";
    elements.feedback.className = "feedback bad";
    return;
  }
  roundSnapshot = snapshot;
  quizMode = session.mode === "missed" ? "missed" : "chapter";
  quizSet = restored;
  quizOrder = [...quizSet.keys()];
  quizIndex = Math.min(Math.max(0, Number(session.index) || 0), quizSet.length - 1);
  quizScore = Math.min(Math.max(0, Number(session.score) || 0), quizSet.length);
  const restoredByKey = new Map(restored.map(question => [missedKey(question), question]));
  roundMissed = (session.missedKeys || []).map(key => restoredByKey.get(key) || (!standardExam && findQuestion(key))).filter(Boolean);
  elements.quizTitle.textContent = quizMode === "missed"
    ? "Missed questions"
    : isExamMode() ? examTitle() : "Quiz";
  $("#quizSetup").hidden = quizMode === "missed";
  elements.resultActions.hidden = true;
  renderExamAllocation(quizSet);
  renderQuizQuestion(session.choiceMap);
  if (Number.isInteger(session.selectedIndex) && currentChoiceMap[session.selectedIndex]) {
    const button = $$(".answer")[session.selectedIndex];
    if (button) {
      selectQuizAnswer(currentChoiceMap[session.selectedIndex], button, false);
      if (session.answered) {
        answeredCurrent = true;
        paintAnsweredQuestion(selectedChoice, selectedChoiceButton, false);
      }
    }
  }
  if (!answeredCurrent && quizIndex > 0) {
    elements.feedback.className = "feedback";
    elements.feedback.innerHTML = `<strong>Picked up where you left off</strong>Question ${quizIndex + 1} of ${quizSet.length}, ${quizScore} correct so far.`;
  }
  saveQuizSession();
}

// A round is frozen when it begins. Its content, order and verified exam
// allocations remain identical through refreshes, closing Safari and upgrades.
function makeRoundSnapshot() {
  if (roundSnapshot) return roundSnapshot;
  const questions = quizOrder.map(position => {
    const q = quizSet[position];
    return { ...q, savedPrompt: questionPrompt(q), savedExplanation: questionDisplayExplanation(q) || "",
      savedChoices: Object.fromEntries(q.choices.map(choice => [choice, questionDisplayChoice(q, choice)])) };
  });
  const plan = quizMode === "chapter" && isExamMode() ? examPlan() : null;
  if (plan && !verifiedExamCounts(quizSet, plan)) throw new Error("Cannot verify current exam");
  return { questions, plan: plan ? { total: plan.total, sections: plan.sections.map(({ id, label, count }) => ({ id, label, count })) } : null };
}

function validateRoundSnapshot(session, standardExam) {
  const snap = session.snapshot;
  if (!snap || !Array.isArray(snap.questions) || snap.questions.length !== session.keys.length) return null;
  if (!snap.questions.every((q, i) => q && typeof q.q === "string" &&
      Array.isArray(q.choices) && q.choices.length >= 2 && q.choices.every(c => typeof c === "string") &&
      Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length &&
      typeof q.savedPrompt === "string" && typeof q.savedExplanation === "string" &&
      missedKey(q) === session.keys[i])) return null;
  if (standardExam && !snapshotExamCounts(snap, session.chapter)) return null;
  return snap;
}
function snapshotExamCounts(snap, chapter = appState.chapter) {
  const plan = snap?.plan;
  if (!plan || plan.total !== 100 || snap.questions.length !== 100 || !Array.isArray(plan.sections)) return null;
  if (plan.sections.some(s => !s || typeof s.id !== "string" ||
      typeof s.label !== "string" || !Number.isInteger(s.count) || s.count < 1) ||
      (chapter === "exam1" && (plan.sections.length !== Object.keys(FF1_REQUIRED_COUNTS).length ||
       plan.sections.some(s => FF1_REQUIRED_COUNTS[s.id] !== s.count)))) return null;
  const counts = new Map(plan.sections.map(s => [s.id, 0]));
  const used = new Set();
  const stems = new Set();
  for (const q of snap.questions) {
    if (!counts.has(q.examSectionId) || !Number.isInteger(q.examPoolIndex) ||
        used.has(q.examPoolIndex) || stems.has(q.q)) return null;
    counts.set(q.examSectionId, counts.get(q.examSectionId) + 1);
    used.add(q.examPoolIndex);
    stems.add(q.q);
  }
  return counts.size === plan.sections.length && plan.sections.every(s => counts.get(s.id) === s.count) ? counts : null;
}

function missedKey(item) {
  return `${item.q}||${item.choices ? item.choices[item.answer] : item.answer}`;
}

/* Standalone prompts. Keep the original stem/answer as the stable review and
   session key; this presentation-only wording applies to every bank and to
   old saved missed questions. No answer or exam pool is changed. */
// Targeted clarity and technical corrections keyed by original stem, topic and answer.
// Stable underlying identity keeps saved attempts and Review compatible.
const QUESTION_EDITS = {
  "[\"What is copper used for primarily in building construction?\",\"Other metals\",\"Electrical wiring and piping\"]": {"prompt": "In building construction, which common applications use copper?"},
  "[\"Besides wiring and piping, where is copper sometimes used?\",\"Other metals\",\"Decorative roofs, gutters, and downspouts\"]": {"prompt": "Besides wiring and plumbing, in which exterior building components is copper sometimes used?"},
  "[\"What is zinc used for primarily?\",\"Other metals\",\"As a coating to protect metal from rust and corrosion\"]": {"prompt": "In building construction, why is zinc commonly applied to steel surfaces?"},
  "[\"What is wrought iron?\",\"Other metals\",\"Iron that has been shaped\"]": {"prompt": "In traditional building construction, what distinguishes wrought iron from cast iron?", "choices": {"Iron that has been shaped": "Low-carbon iron worked or forged into shape", "Iron that has been poured into a mold and then allowed to cool and harden": "Iron-carbon alloy poured into a mold and allowed to solidify", "Iron combined with carbon and sometimes with other metals to form an alloy": "Steel produced with a high chromium content", "Iron coated with zinc so that it resists rust and corrosion in service": "Iron coated with zinc"}, "why": "Wrought iron is traditional low-carbon iron worked into shape. Cast iron is formed by casting molten iron alloy in a mold."},
  "[\"What is wrought iron used for?\",\"Other metals\",\"Water pipes and decorative work\"]": {"prompt": "Which of these is an example of traditional non-load-bearing wrought-iron architectural work?", "choices": {"Water pipes and decorative work": "Ornamental railings and gates", "The columns and beams that carry the structural loads of a building": "Reinforcing bars embedded in modern concrete", "The coating that protects other metal parts from rust and corrosion": "Zinc coatings used to galvanize steel", "The reinforcing bars embedded in a concrete floor or wall assembly": "Glass panes in windows"}, "why": "Wrought iron was historically used in decorative architectural features such as railings and gates, as well as some structural components. The question specifically asks about decorative rather than load-bearing use."},
  "[\"What is cast iron?\",\"Other metals\",\"Iron that has been poured into a mold\"]": {"prompt": "In building construction, how is cast iron manufactured?", "choices": {"Iron that has been poured into a mold": "An iron-carbon alloy is melted and poured into a mold", "Iron that has been shaped and used for water pipes and decorative work": "Low-carbon iron is repeatedly forged without casting", "Iron alloyed with carbon to produce the strongest material in widespread use": "Copper is rolled into sheet metal", "Iron coated with a layer of zinc to protect it against rust and corrosion": "Steel is coated with zinc"}, "why": "Cast iron is an iron-carbon alloy formed by pouring molten alloy into a mold. It has been used for structural components, pipes and decorative work."},
  "[\"What is cast iron used for?\",\"Other metals\",\"Columns and beams\"]": {"prompt": "Which of the following are examples of load-bearing cast-iron components found in some older buildings?", "choices": {"Columns and beams": "Structural columns and beams", "Water pipes and the decorative work applied to the exterior of a building": "Non-load-bearing ornamental facade trim and water pipes", "The protective coating applied to metal parts to keep them from rusting": "Zinc coatings that protect steel from corrosion", "The electrical wiring and the piping distributed throughout a structure": "Electrical wiring conductors and cable insulation"}, "why": "Cast iron was historically used for load-bearing columns and some beams, including in the U.S. Capitol. It was also used for pipes and ornaments; those are not the load-bearing components asked for here."},
  "[\"How does aluminum compare with steel in cost and strength?\",\"Other metals\",\"It is more expensive and not as strong\"]": {"prompt": "When comparing aluminum with ordinary structural steel for building construction, which statement best describes the usual trade-off?", "choices": {"It is more expensive and not as strong": "Aluminum is lighter and less stiff; strength and cost depend on alloy and market conditions", "It is cheaper and considerably stronger in both tension and compression": "Aluminum is always cheaper and stronger in both tension and compression", "It costs the same and performs identically under all fire conditions": "Both materials have identical properties and performance in fires", "It is cheaper but expands far less than steel does when it is heated": "Aluminum is always cheaper and expands far less when heated"}, "why": "Aluminum has lower density and stiffness than steel. Strength depends on the alloy, and cost depends on the product and market. Neither material is universally stronger or cheaper."},
  "[\"How does aluminum's thermal expansion compare with that of steel?\",\"Other metals\",\"Aluminum expands more\"]": {"prompt": "In building construction, which metal generally expands more per unit length for the same temperature rise: aluminum or steel?"},
  "[\"How does aluminum's melting point compare with that of steel?\",\"Other metals\",\"It is lower\"]": {"prompt": "In building construction, how does the melting point of aluminum compare with that of steel?"},
  "[\"What is aluminum typically used for in building construction?\",\"Other metals\",\"Light-duty applications such as awnings, siding, and window and door frames\"]": {"prompt": "Which applications are common uses of aluminum in conventional building construction?"},
  "[\"What do the eight points represent?\",\"The Firefighter's Cross\",\"Eight key attributes of a good first responder\"]": {"prompt": "What do the eight points of the firefighter’s cross represent?"},
  "[\"For what purpose does an ARFF firefighter take those actions?\",\"Specialized roles\",\"To maintain maximum escape routes for occupants using normal and emergency routes for egress\"]": {"prompt": "During an aircraft fire, what is a primary life-safety objective of aircraft rescue and firefighting (ARFF) personnel?"},
  "[\"What do residents in these areas depend on for water?\",\"Rural water supplies\",\"Individual wells or cisterns\"]": {"prompt": "In rural areas without a municipal water distribution system, what do residents typically rely on for water?"},
  "[\"When are control valves used?\",\"Control and shut-off valves\",\"When a water main breaks, or when work must be performed on a section of the system\"]": {"prompt": "In a municipal water distribution system, when are control valves used?"},
  "[\"Where are shut-off valves located?\",\"Control and shut-off valves\",\"At connection points where the underground mains meet the distributor pipes\"]": {"prompt": "Why are sectional shutoff valves installed at different locations in municipal water distribution piping?", "choices": {"At connection points where the underground mains meet the distributor pipes": "To isolate sections for repair or maintenance while preserving service where possible", "At intervals along the primary feeders": "To close every hydrant whenever one outlet is used", "Inside the barrel of each hydrant": "To replace the need for fire pumps", "At the treatment facility, where water enters the distribution system": "To measure the water level in a portable tank"}, "why": "Control valves allow individual portions of the distribution network to be isolated. Exact locations and arrangements vary by utility design. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 10, Control and shut-off valves; Chapter 10 lecture outline, Control and Shutoff Valves."},
  "[\"What is draft, as defined by NFPA 1910?\",\"Dry hydrants\",\"The use of suction to move a liquid from a vessel or source that is below the intake of a pump\"]": {"prompt": "In fire service water supply, what does drafting mean?"},
  "[\"What does the dump valve enable?\",\"Portable tanks\",\"Fast offloading\"]": {"prompt": "What does the dump valve on a mobile water supply apparatus allow?"},
  "[\"On what are nozzles used?\",\"Nozzles\",\"All sizes of hose and master stream appliances\"]": {"prompt": "In fire hose operations, on which types of equipment are nozzles used?"},
  "[\"Where are ball valves used?\",\"Valves\",\"On nozzles, gated wyes, and engine discharge gates\"]": {"prompt": "In fire hose and pump operations, where are ball valves commonly used?"},
  "[\"Where are gate valves used?\",\"Valves\",\"In fire hydrant outlets and sprinkler systems\"]": {"prompt": "In fire protection water systems, where are gate valves commonly used?"},
  "[\"Where are rungs located?\",\"Ladder construction\",\"Between the two beams\"]": {"prompt": "Where are the rungs of a fire service ground ladder located?"},
  "[\"What does the climbing angle provide?\",\"Vertical reach and angles\",\"The best combination of strength, stability, and vertical reach for accessing the roof or for venting operations\"]": {"prompt": "What is the purpose of the standard climbing angle for a ground ladder?"},
  "[\"How is it often helpful to arrange two firefighters during a ladder rescue?\",\"Rescue from a ladder\",\"One assists the person while a second acts as a guide and backup\"]": {"prompt": "During an assisted ground-ladder rescue involving two firefighters, how can the rescuers divide their roles?"},
  "[\"Where are chafing blocks placed?\",\"Connecting to a hydrant\",\"Under the hose where it contacts the ground\"]": {"prompt": "When connecting fire hose to a hydrant, where are chafing blocks placed?"},
  "[\"When are wyed lines used?\",\"Wyed lines\",\"To reach a fire that is a distance from the engine\"]": {"prompt": "In fire hose deployment, when can a wyed supply line be useful?"},
  "[\"What do the four rules ensure?\",\"Rules of forcible entry\",\"That the quickest possible entry is made and unnecessary building damage is not incurred\"]": {"prompt": "What are the objectives of following the rules of forcible entry?"},
  "[\"In Skill Drill 15-5, where is the fork placed?\",\"Skill Drill 15-5 fork inward\",\"Into the seam between the door and the door stop\"]": {"prompt": "During conventional forcible entry on an inward-opening door using the fork end of a Halligan tool, where is the fork placed?"},
  "[\"In Skill Drill 15-10, where is the lock-puller placed?\",\"Skill Drill 15-10 mortise lock\",\"Above, below, or to the side of the cylinder\"]": {"prompt": "When using a lock-pulling tool on a mortise lock, where is the puller placed relative to the cylinder?"},
  "[\"In Skill Drill 15-15, what is the order of the final steps?\",\"Skill Drill 15-15 cutting a latch\",\"Remove the blade from the seam, shut off and set down the saw, remove the wedge, then open the door\"]": {"prompt": "After cutting the latch of a door with a rotary saw in the training procedure, what sequence completes the operation?"},
  "[\"In Skill Drill 15-24, how is the stud space located?\",\"Skill Drill 15-24 breaching a stud wall\",\"By sounding the wall with a tool\"]": {"prompt": "When breaching a stud wall, how is the space between studs located?"},
  "[\"Which three warning signs of flashover are listed in the lecture outline?\",\"Backdrafts and flashovers\",\"Off-gassing or smoke from furnishings, a sudden increase in heat, and zero visibility\"]": {"prompt": "Which combination of conditions may warn firefighters of impending flashover in a compartment?"},
  "[\"Why is it important to communicate before breaking glass?\",\"Breaking glass\",\"Because of how the building may be reacting\"]": {"prompt": "Why should firefighters coordinate and communicate with incident command before breaking glass during fireground ventilation?"},
  "[\"In Skill Drill 16-4, where is the fan placed?\",\"Skill Drill 16-4 positive pressure\",\"Outside the structure, in front of the opening to be used for the fire attack\"]": {"prompt": "When setting up a fan for positive-pressure ventilation at the attack entrance, where is the fan positioned?"},
  "[\"Where is the thermal imager especially valuable?\",\"Thermal imagers\",\"Conducting a search in a smoke-filled building\"]": {"prompt": "During a primary search, in what conditions is a thermal imaging camera especially valuable?"},
  "[\"When is the firefighter drag used?\",\"Emergency drags\",\"If the victim is heavier than the rescuer\"]": {"prompt": "In victim rescue, when is the firefighter drag particularly useful?"},
  "[\"How is a water catch-all described in the lecture?\",\"Removing water\",\"As a temporary pond that holds dripping water in one location\"]": {"prompt": "In salvage operations, what is the purpose of a water catch-all?"},
  "[\"How should these methods be practiced?\",\"Unconventional use of tools\",\"With strict safety measures in place\"]": {"prompt": "When practicing firefighter self-rescue techniques that use tools in unconventional ways, what precautions are required?"},
  "[\"How are these methods described?\",\"Unconventional use of tools\",\"Controversial\"]": {"prompt": "How are unconventional uses of firefighter tools for self-rescue regarded when they depart from the tools’ intended design?"},
  "[\"What is unusual about these methods?\",\"Unconventional use of tools\",\"They involve using tools and equipment in ways in which they were not designed\"]": {"prompt": "What distinguishes unconventional tool use during firefighter self-rescue from normal tool use?"},
  "[\"Through what are these connected to the downed firefighter's SCBA?\",\"Supplying air to a downed firefighter\",\"The rapid intervention crew/company universal air connection\"]": {"prompt": "When supplying emergency air to a downed firefighter from a compatible rescue air supply, which SCBA connection is used?"},
  "[\"Until when should SCBA be used?\",\"Cancer\",\"Through the completion of overhaul\"]": {"prompt": "To reduce exposure to combustion products, through what stage of structural firefighting should SCBA continue to be used while respiratory hazards remain?"},
  "[\"When should PPE be checked?\",\"Preparing to respond\",\"At the beginning of each shift\"]": {"prompt": "In preparing for a firefighter shift, when should personnel check their PPE?"},
  "[\"How should PPE be placed?\",\"Preparing to respond\",\"So it can be donned quickly\"]": {"prompt": "When preparing for an emergency response, how should firefighters arrange their PPE?"},
  "[\"Where are the greatest risks located?\",\"Collision prevention\",\"Intersections and high speeds\"]": {"prompt": "Which locations and driving conditions present especially high collision risks during emergency vehicle response?"},
  "[\"How is an island described on the lecture slides?\",\"Anatomy of a wildland fire\",\"An area of land untouched by fire but surrounded by burned land\"]": {"prompt": "In wildland firefighting, what is an island within a burned area?"},
  "[\"How do the lecture notes describe slope reversal?\",\"Topography\",\"A fire starts at the top of a hill, moves down, and begins to burn uphill again\"]": {"prompt": "In wildland firefighting, what is slope reversal?"},
  "[\"When is smothering used?\",\"Methods of extinguishment\",\"When firefighters are overhauling the last remnants of a wildland fire\"]": {"prompt": "During wildland firefighting, when is smothering used as an extinguishment method?"},
  "[\"Why is it called the windshield size-up?\",\"Size-up\",\"It is generally given by the engine officer before they get out of the engine\"]": {"prompt": "Why is the initial size-up by an arriving engine officer often called a windshield size-up?"},
  "[\"When are foam apparatus used?\",\"Creating foam\",\"When large quantities of foam are needed\"]": {"prompt": "In fire suppression operations, when are specialized foam apparatus used?"},
  "[\"When setting up the annual fire hose service test described in Skill Drill 23-8, what is the hose connected to at the pumper or hose tester?\",\"Skill drill 23-8 annual hose service test\",\"A hose test gate valve on the discharge valve of a pumper or hose tester\"]": {"prompt": "When setting up an annual fire hose service test, what connection is used at the pumper or hose tester?"},
  "[\"In the annual hose service test setup described in Skill Drill 23-8, which discharge device is attached at the end of each test hose?\",\"Skill drill 23-8 annual hose service test\",\"A nozzle\"]": {"prompt": "In the annual fire hose service test setup, which device is attached at the end of each test hose?"},
  "[\"Where are heat detectors used?\",\"Heat detectors\",\"Where smoke detectors or alarms should not be used, such as dusty or extreme temperature areas\"]": {"prompt": "In a building fire detection system, where are heat detectors typically used instead of smoke detectors?"},
  "[\"Where are preaction systems used?\",\"Types of sprinkler system\",\"Where accidental water discharge would be especially damaging\"]": {"prompt": "In building fire protection, where are preaction sprinkler systems particularly useful?"},
  "[\"What does the chapter name as examples of what preaction systems protect?\",\"Types of sprinkler system\",\"Expensive equipment, archived documents, or artifacts\"]": {"prompt": "Which types of contents are commonly protected by preaction sprinkler systems because accidental water discharge could be especially damaging?"},
  "[\"What is the firefighter role in public education about these systems?\",\"Inspection and testing\",\"Explaining how the systems protect lives and property\"]": {"prompt": "What is the firefighter’s role in educating the public about building fire protection systems?"},
  "[\"Which safety message does the chapter say is better to focus on?\",\"Fire and life safety education\",\"Escape planning and exit drills in the home\"]": {"prompt": "When teaching home fire safety, what safety message emphasizes how occupants can get out safely?"},
  "[\"What is a code, in the simplest terms the chapter gives?\",\"Codes\",\"A set of legally adopted rules\"]": {"prompt": "In fire prevention and building safety, what is a code?"},
  "[\"When is it particularly important to explain what happens on an alarm?\",\"Fire station tours\",\"If the tour guide might have to leave in response to a call\"]": {"prompt": "During a fire station tour, when is it particularly important to explain the procedures that will occur if an alarm sounds?"},
  "[\"Why is it important to identify the type of glass?\",\"Safety glass\",\"Because it determines which tool to use\"]": {"prompt": "During vehicle extrication, why must rescuers identify the type of vehicle safety glass?"},
  "[\"When must stabilization be done?\",\"Vehicle stabilization\",\"Before disentanglement and extrication can begin\"]": {"prompt": "In vehicle extrication, when must vehicle stabilization be completed relative to disentanglement and extrication?"},
  "[\"Where is the removed windshield placed?\",\"Disentangling, plan B\",\"In a designated area or debris pile\"]": {"prompt": "During vehicle disentanglement, where should a removed windshield be placed?"},
  "[\"What do rope rescues require, and what are they described as?\",\"Assisting rescue crews\",\"A cohesive team effort, and labor-intensive operations\"]": {"prompt": "What are the staffing and teamwork characteristics of rope rescue operations?"},
  "[\"When are low-angle operations used?\",\"Rope and tower rescue\",\"When the scene only requires ropes to assist in pulling or hauling up a victim or rescuer\"]": {"prompt": "During rope rescue, when are low-angle operations used?"},
  "[\"What is a confined space, as the lecture describes it?\",\"Confined-space rescue\",\"An enclosed area not designed for people to occupy for extended periods\"]": {"prompt": "In technical rescue, what is a confined space?"},
  "[\"What is important to implement quickly at these incidents?\",\"How you can assist\",\"The ICS\"]": {"prompt": "Which incident management system should be established promptly at technical rescue incidents?"},
  "[\"What are the six types of evidence named in the lecture?\",\"Evidence\",\"Physical, demonstrative, documentary, testimonial, direct, and circumstantial\"]": {"prompt": "In fire investigation, what are six recognized categories of evidence?"},
  "[\"What change of perspective does the chapter ask of a responder at a hazmat incident?\",\"Hazmat incidents vs other emergencies\",\"Slow down, think about the problem and available resources, and take well-considered actions\"]": {"prompt": "How should responders adjust their approach when they recognize that an incident involves hazardous materials?"},
  "[\"Which two governmental bodies does the chapter name as examples of regulatory agencies?\",\"Regulations and standards\",\"OSHA and the EPA\"]": {"prompt": "Which two U.S. governmental agencies regulate aspects of hazardous materials safety and environmental protection?"},
  "[\"What does the chapter say interoperability before the incident will do?\",\"Preplanning\",\"Help make the response run more smoothly\"]": {"prompt": "In hazardous materials preincident planning, what is the benefit of establishing interoperability among responding agencies before an incident?"},
  "[\"How does the chapter describe the procedures, standards, regulations, and agencies that surround you at a hazmat incident?\",\"Preplanning\",\"Like ripples on a pond that inform, guide, and direct your actions\"]": {"prompt": "What is the role of applicable procedures, standards, regulations and responding agencies during a hazardous materials incident?", "choices": {"Like ripples on a pond that inform, guide, and direct your actions": "They inform and guide safe, coordinated response actions", "Like a chain of command that must be followed in strict order": "They replace the incident command system", "Like a checklist that is completed one item at a time": "They eliminate the need for scene size-up", "Like a set of hurdles that slow down the response": "They exist only to delay the response"}, "why": "Applicable procedures, standards, regulations and agency coordination guide responder actions without replacing incident command or scene size-up."},
  "[\"According to the NFPA 1550 glossary definition used in this course, what is a rapid intervention crew or company?\",\"SCBA components\",\"A minimum of two fully equipped personnel in a ready state for immediate rescue of rescue personnel\"]": {"prompt": "Under the NFPA 1550 glossary definition used for this question, what is a rapid intervention crew or company?"},
  "[\"When is fit testing performed?\",\"Donning the SCBA\",\"Before firefighters are permitted to use SCBA, and repeated yearly\"]": {"prompt": "For firefighters who will wear tight-fitting SCBA facepieces, when is fit testing performed?"},
  "[\"What does the acronym SIN stand for in the chapter's size-up guidance?\",\"Scene size-up\",\"Safety, isolate, notify\"]": {"prompt": "In hazardous materials scene size-up, what does the acronym SIN stand for?"},
  "[\"What skill does the chapter call critical at a hazardous materials incident?\",\"Scene size-up\",\"The ability to read the scene\"]": {"prompt": "What scene-size-up skill is critical when a responder arrives at a potential hazardous materials incident?"},
  "[\"What is the chapter's advice about information sources?\",\"Markings and information sources\",\"Consult as many sources as possible, and review common go-to sources regularly\"]": {"prompt": "When gathering information about a hazardous material, how should responders use available reference sources?"},
  "[\"What does the chapter call an open wound?\",\"Routes of entry\",\"A direct portal to the bloodstream\"]": {"prompt": "In hazardous materials exposure, why is an open wound a route of entry into the body?"},
  "[\"What does the chapter say about incidents involving corrosives?\",\"Flammable liquid characteristics\",\"They may not be as straightforward as other types of chemical emergencies\"]": {"prompt": "What challenge may distinguish incidents involving corrosive materials from other chemical emergencies?"},
  "[\"Where are EMS teams located?\",\"Scene control and safety\",\"In the cold zone\"]": {"prompt": "At a hazardous materials incident, in which control zone are EMS support personnel normally staged?"},
  "[\"What ratio does the chapter give as typical for span of control?\",\"Incident command system\",\"Five responders to one supervisor\"]": {"prompt": "In the Incident Command System, what is the recommended typical span of control?"},
  "[\"When is Level A used?\",\"OSHA and EPA levels\",\"When the highest level of protection for skin, eyes, and lungs is needed\"]": {"prompt": "In the OSHA/EPA hazardous materials PPE classification, when is Level A protection selected?"},
  "[\"When is Level B used?\",\"OSHA and EPA levels\",\"When a high level of respiratory protection but a moderate level of skin protection is needed\"]": {"prompt": "In the OSHA/EPA hazardous materials PPE classification, when is Level B protection selected?"},
  "[\"When is damming used?\",\"Damming\",\"When a liquid is flowing in a natural channel or depression\"]": {"prompt": "During hazardous materials spill control, in what situation is damming used?"},
  "[\"Under whose guidance does an operations-level responder perform product control?\",\"Scope of the chapter\",\"A hazardous materials technician, an allied professional, or standard operating procedures\"]": {"prompt": "Under whose guidance or established procedures may an operations-level hazardous materials responder perform mission-specific product control?"},
  "[\"Which NFPA standard covers the mission-specific competencies for product control?\",\"Scope of the chapter\",\"NFPA 470\"]": {"prompt": "Which NFPA standard covers mission-specific hazardous materials product-control competencies?"},
  "[\"What are these recordings and logs?\",\"Voice records and activity logs\",\"Legal records\"]": {"prompt": "What is the legal status of emergency communications voice recordings and activity logs?"},
  "[\"Which step does the chapter summary add after dispatch?\",\"Processing an emergency\",\"Operational support and coordination\"]": {"prompt": "After dispatching emergency units, which communications-center function provides ongoing assistance to responding units?"},
  "[\"How is size-up described in the lecture?\",\"Size-up and progress reports\",\"A rapid evaluation and analysis of an incident by an officer or the IC\"]": {"prompt": "In incident management, what does size-up mean?"},
  "[\"How is oxidation described in the lecture outline?\",\"Energy\",\"Oxygen combines chemically with another substance to create a new compound\"]": {"prompt": "In fire science, what happens during oxidation involving oxygen?"},
  "[\"How does the lecture outline describe rollover?\",\"Types of fire conditions\",\"Spontaneous ignition of hot gases in the upper levels of a room or compartment\"]": {"prompt": "In compartment fire behavior, what is rollover?"},
  "[\"How is the boiling point described in the lecture outline?\",\"Liquid-fuel fires\",\"The temperature at which a liquid continually vaporizes in sustained amounts\"]": {"prompt": "In fire science, what is the boiling point of a liquid?"},
  "[\"What three things does the final step of reading smoke determine?\",\"Reading smoke\",\"The location of the area of origin, the size of the fire, and the potential for a hostile event\"]": {"prompt": "When firefighters finish evaluating smoke conditions, what three aspects of the fire are they trying to assess?"},
  "[\"Why does it matter how loads are placed on structural components?\",\"How loads are placed\",\"It lets firefighters better predict a component's ability to sustain damage\"]": {"prompt": "Why does understanding how loads are applied to building structural components help firefighters assess structural damage?"},
  "[\"Which of these does the chapter list as engineered wood?\",\"Engineered wood\",\"Particle board\"]": {"prompt": "Which of these is an example of an engineered wood product used in building construction?"},
  "[\"How is plaster applied?\",\"Plaster and lath\",\"Over wood laths or wire mesh\"]": {"prompt": "In traditional building construction, over what material is plaster applied in a plaster-and-lath wall?"},
  "[\"Why is it useful to understand typical building construction from the ground up?\",\"Building components\",\"It lets firefighters visualize how a structure is built and how its parts interrelate\"]": {"prompt": "Why is understanding how a building is constructed useful for firefighters assessing its structural components?"},
  "[\"What is it important that firefighters do about collapse?\",\"Indicators of potential collapse\",\"Everything possible to anticipate it\"]": {"prompt": "What is the firefighter’s objective when evaluating the likelihood of structural collapse?"},
  "[\"How are knots described in the lecture?\",\"Knots\",\"Prescribed ways of fastening lengths of rope or webbing to objects or to each other\"]": {"prompt": "In fire service rope work, what are knots?"},
  "[\"How are hitches described in the lecture?\",\"Hitches\",\"Knots that can be slipped over or tied around an object to secure the rope to the object\"]": {"prompt": "In fire service rope work, what is a hitch?"},
  "[\"What do these tools have in common?\",\"Hoisting\",\"A strong, closed handle\"]": {"prompt": "When preparing equipment for rope hoisting, what handle feature allows tools to be secured using the same handle-based method?"},
  "[\"Where is the loop finally placed?\",\"Skill Drill 8-18 Hoisting a Ladder\",\"Over the top tip of the ladder, over the outside of both beams\"]": {"prompt": "When preparing a ground ladder for rope hoisting using the loop-around-both-beams method, where is the final loop positioned?"},
  "[\"How is fire load described on the lecture slides?\",\"Fire load\",\"The total quantity of combustible materials present\"]": {"prompt": "In a building or compartment, what does the term fire load refer to?"},
  "[\"How does CO2 extinguish a fire according to the agent summary?\",\"Carbon dioxide extinguishers\",\"It displaces oxygen\"]": {"prompt": "How does carbon dioxide suppress a fire when discharged into the combustion area?"},
  "[\"How does Class B foam extinguish a fire according to the agent summary?\",\"Class B foam extinguishers\",\"It separates the fuel from oxygen\"]": {"prompt": "How does Class B firefighting foam help suppress a flammable-liquid fire?"},
  "[\"How does wet chemical extinguish a fire according to the agent summary?\",\"Wet-chemical extinguishers\",\"It creates a soapy foam\"]": {"prompt": "How does wet chemical extinguishing agent help suppress a cooking-oil fire?"},
  "[\"What is the first step of Skill Drill B-1, proper removal of medical gloves?\",\"Glove removal and cleaning\",\"Partially remove one glove by pinching it at the wrist and rolling it back inside out\"]": {"prompt": "When safely removing contaminated disposable medical gloves using the peel-off method, how is the first glove initially removed?"},
  "[\"What is the first step in providing any level of medical care?\",\"Initial assessment\",\"Finding out what kind of care the victim needs\"]": {"prompt": "At the beginning of a medical response, what is the purpose of assessing the patient?"},
  "[\"What is the first step always aimed at identifying?\",\"Initial assessment\",\"Immediate threats to the victim's life, so you can begin to correct them\"]": {"prompt": "During an initial emergency medical assessment, what is the immediate priority?"},
  "[\"What is done with the nozzle after it is purged?\",\"Skill Drill 14-1: preparing for an interior attack\",\"It is shut down until the crew is in a position to apply water\"]": {
    "prompt": "Before an interior fire attack, after charging the attack hose line, purging trapped air and verifying water flow, what should the nozzle firefighter do if water application is not yet needed?",
    "choices": {
      "It is shut down until the crew is in a position to apply water": "Close the nozzle while keeping the hose line charged",
      "It is left flowing so the line stays charged and firm": "Leave the nozzle flowing to maintain hose pressure",
      "It is set to a wide fog and left partly open": "Leave the nozzle partly open on a wide fog pattern",
      "It is handed off to the backup firefighter": "Hand the nozzle to the backup firefighter"
    },
    "why": "A supplied hose line remains charged and pressurized when the nozzle is closed. After air has been purged and flow verified, close the nozzle when water application is not yet needed. Open it as fire conditions and coordinated tactics require; follow your department procedures."
  },
  "[\"What is fire?\",\"What fire is\",\"The visible result of combustion\"]": {
    "prompt": "Which statement best describes fire as a chemical and physical phenomenon?",
    "choices": {
      "The visible result of combustion": "Rapid oxidation that releases heat and can produce light",
      "A rapid chemical chain reaction between a substance and oxygen that produces heat": "Slow oxidation such as rusting without significant heat release",
      "The process by which a solid fuel is decomposed into simpler compounds by heat": "Thermal decomposition of a material without burning",
      "The exchange of heat energy between two materials at different temperatures": "Transfer of heat between materials at different temperatures"
    },
    "why": "Fire is a rapid heat-releasing oxidation reaction, often accompanied by light or flame. Combustion is the chemical process of burning. Fire is not limited to visible flames; smoldering combustion can also release heat. The NIST and NFPA 921 definitions overlap, so these must not be offered as competing correct answers."
  },
  "[\"What is combustion?\",\"What fire is\",\"A chemical process of oxidation fast enough to produce heat and usually light, as a glow or a flame\"]": {
    "prompt": "Which term describes the chemical oxidation process during burning that releases heat and usually light?",
    "choices": {
      "A chemical process of oxidation fast enough to produce heat and usually light, as a glow or a flame": "Combustion",
      "The visible result of a fuel being consumed in the presence of sufficient oxygen": "Pyrolysis",
      "The decomposition of a material into simpler molecular compounds by the effects of heat alone": "Conduction",
      "The reaction of oxygen with another substance to create an entirely new compound": "Evaporation"
    },
    "why": "Combustion is heat-releasing oxidation that usually produces light as a glow or flame. Pyrolysis is decomposition by heat; conduction is heat transfer through matter; evaporation is a change of state."
  },
  "[\"How is combustion described in the lecture outline?\",\"What fire is\",\"A rapid chemical chain reaction between a material or substance and oxygen that produces heat and light\"]": {
    "prompt": "What happens to energy during combustion of a fuel with an oxidizer?",
    "choices": {
      "A rapid chemical chain reaction between a material or substance and oxygen that produces heat and light": "Chemical energy is released as heat and often light",
      "A slow chemical reaction between a fuel and an oxidizer that releases its heat over a very long period": "Thermal energy is absorbed without an oxidation reaction",
      "The physical change of a solid fuel into a flammable vapor without any chemical change": "Only a physical change of state occurs without chemical reaction",
      "The transfer of thermal energy from a hotter material to a cooler one nearby": "Heat moves between materials without any chemical reaction"
    },
    "why": "Combustion converts chemical energy into heat and often light. The oxidizer is commonly oxygen, but other oxidizing agents are possible."
  },
  "[\"What does combustible mean?\",\"What fire is\",\"Capable of undergoing combustion\"]": {
    "prompt": "Which property is meant when a material is described as combustible?",
    "choices": {
      "Capable of undergoing combustion": "It is capable of burning",
      "Capable of producing a flammable vapor when heated sufficiently": "It must supply oxygen to another burning material",
      "Capable of supporting combustion by supplying oxygen to a fire": "It cannot undergo chemical change",
      "Capable of being decomposed into simpler compounds by heat": "It is incapable of releasing heat"
    },
    "why": "A combustible material can undergo combustion. It is not necessarily an oxidizer."
  },
  "[\"What is the area of origin?\",\"What fire is\",\"The room or general area where a fire started\"]": {
    "prompt": "In fire investigation, what is the area of origin?",
    "choices": {
      "The room or general area where a fire started": "The general location in which the fire is believed to have started",
      "The point at which a fire breaks through to the exterior of a building": "The location where the fire broke through to the exterior",
      "The part of a compartment where the temperature is highest during a fire": "The hottest spot found during suppression",
      "The location at which the first attack line is placed into operation": "The location where the first attack line was placed"
    },
    "why": "The area of origin is the general location believed to contain the specific point of origin. Investigators determine it from evidence, not simply the hottest or most damaged spot."
  },
  "[\"What are the other names for the area of origin?\",\"What fire is\",\"Fire compartment, fire seat, or seat of the fire\"]": {
    "prompt": "How does the area of origin differ from the point of origin in a fire investigation?",
    "choices": {
      "Fire compartment, fire seat, or seat of the fire": "The area is a broader location that contains the specific point where the fire began",
      "Fire plume, thermal column, or convection column": "The area is the specific ignition point and the point is the wider room",
      "Flow path, neutral plane, or exhaust vent": "They both refer only to the location where smoke left the building",
      "Incipient zone, growth zone, or decay zone": "They are determined solely by the highest temperature"
    },
    "why": "An area of origin can be a room, part of a structure or other general location. The point of origin is the more specific location where ignition occurred."
  },
  "[\"What is a fire compartment?\",\"What fire is\",\"The area of origin when the fire is in a structure\"]": {
    "prompt": "When discussing structural fire behavior, what is a fire compartment?",
    "choices": {
      "The area of origin when the fire is in a structure": "A room or enclosed space within a building where a fire can develop",
      "Any room in a building that has been closed off to limit fire spread": "The exterior surface of an apparatus",
      "The space between the ceiling and the roof assembly above it": "The specific ignition point regardless of its surroundings",
      "A room that has been rated to resist fire for a specified period": "The gap between the ceiling and roof in every building"
    },
    "why": "A compartment is an enclosed space, such as a room. A compartment can contain a fire or its area of origin, but the terms are not interchangeable."
  },
  "[\"What else do engines carry besides pump, hose, and water?\",\"Fire apparatus\",\"Ladders and hand tools\"]": {
    "prompt": "Besides its pump, water tank and fire hose, which additional equipment is typically carried on a fire engine?"
  },
  "[\"What else do fire service communications encompass?\",\"Fire service communications\",\"Post-incident reporting\"]": {
    "prompt": "Which communication activity documents the incident after emergency response operations have ended?"
  },
  "[\"What must the dispatcher confirm about the location information?\",\"Location validation\",\"That it is adequate and there is no confusion about the address\"]": {
    "prompt": "What must a dispatcher verify about the address before sending emergency responders?"
  },
  "[\"How does the unit contact the communications center in a flag down?\",\"Radio calls from units\",\"Via radio\"]": {
    "prompt": "A fire apparatus crew is flagged down by a person reporting a new incident. How does the crew normally notify dispatch?"
  },
  "[\"What must be true for codes to be effective?\",\"Ten-codes\",\"They must be understood by all parties and mean the same thing to all users\"]": {
    "prompt": "For radio ten-codes to communicate reliably during an emergency, what must be true of their meanings?"
  },
  "[\"Of what is the First Responder Network Authority a part?\",\"FirstNet\",\"The Department of Commerce\"]": {
    "prompt": "The First Responder Network Authority (FirstNet) is part of which federal department?"
  },
  "[\"What else may prompt a radio call from a unit?\",\"Radio calls from units\",\"The status of a situation changes and additional or specialty units are needed\"]": {
    "prompt": "While assigned to an incident, what change in conditions should a unit report to the communications center to obtain additional resources?"
  },
  "[\"Why is it important to understand the protections and design of different PPE?\",\"PPE and SCBA\",\"So you can select the appropriate PPE for the situation\"]": {
    "prompt": "Why must firefighters understand what different types of PPE are designed to protect against?"
  },
  "[\"Which of these is a component of the helmet?\",\"The structural ensemble\",\"An adjustable inner suspension system\"]": {
    "prompt": "Which part of a structural firefighting helmet helps support the shell and maintain its fit on the firefighter’s head?"
  },
  "[\"How is the hood positioned when it is first donned?\",\"Donning and doffing PPE\",\"Pulled around the neck, not covering the head\"]": {
    "prompt": "When beginning the turnout-gear donning sequence taught in the structural PPE drill, how is the protective hood initially positioned before the SCBA facepiece is put on?"
  },
  "[\"Which of these produces an oxygen-deficient or toxic atmosphere besides a fire?\",\"Respiratory hazards\",\"The normal decay of organic materials\"]": {
    "prompt": "In addition to combustion, which natural process can create an oxygen-deficient or toxic atmosphere in a confined or poorly ventilated space?"
  },
  "[\"Which of these appears on the list of additional personal equipment?\",\"PPE and SCBA\",\"A headset with a boom mic and an intercom system\"]": {
    "prompt": "Which optional firefighter PPE accessory supports hands-free voice communication with other crew members?"
  },
  "[\"What is the first item donned?\",\"Donning and doffing PPE\",\"The hood, pulled around the neck and not covering the head\"]": {
    "prompt": "In the structural PPE donning sequence that begins by preparing the protective hood, how is that hood worn before the rest of the gear and SCBA facepiece are donned?"
  },
  "[\"What else is checked before donning an SCBA?\",\"Donning the SCBA\",\"The PASS device, all harness and face piece straps, and all valves\"]": {
    "prompt": "Before donning an SCBA, which group of emergency-alert, restraint and valve components should be checked?"
  },
  "[\"Which of these causes a face piece leak?\",\"SCBA components\",\"Facial hair around the edge of the seal\"]": {
    "prompt": "Which condition around the facepiece sealing surface can cause a tight-fitting SCBA facepiece to leak?"
  },
  "[\"What should be explained to occupants about their alarms?\",\"Carbon monoxide alarms\",\"The function of the alarms\"]": {
    "prompt": "During a residential fire safety survey, what should firefighters explain to occupants about carbon monoxide alarms?"
  },
  "[\"What are the three levels education is divided into?\",\"The 5 Es: education\",\"Public relations, public information, and public education\"]": {
    "prompt": "Which three outreach categories make up the education component of the fire service’s community risk reduction program?"
  },
  "[\"What is the second phase of an emergency incident?\",\"Three phases\",\"The size-up\"]": {
    "prompt": "In the three-phase incident sequence of response, initial assessment and operations, what is the initial assessment phase called?"
  },
  "[\"What is easy for firefighters to do at a major structure fire?\",\"Structure fires\",\"Work beyond their limits\"]": {
    "prompt": "At a prolonged structure fire, what does rehabilitation help prevent firefighters from doing?"
  },
  "[\"What is fatigue described as, in relation to work-related injuries?\",\"Fatigue\",\"A critical factor\"]": {
    "prompt": "How significant is fatigue as a contributing factor to firefighter work-related injuries?"
  },
  "[\"What do high-rise fires do to crew members' energy resources?\",\"High-rise fires\",\"They drain them\"]": {
    "prompt": "Why is rehabilitation especially important for crews working in high-rise buildings?"
  },
  "[\"Why can it be difficult to apply lock-pullers to a mortise lockset?\",\"Through-the-lock entry\",\"The cylinder is protected by a large metal collar or by a pull-handle on the door\"]": {
    "prompt": "What feature of a mortise lockset can make it difficult for a firefighter to grip its cylinder with a lock-pulling tool?"
  },
  "[\"What is the third rule of forcible entry?\",\"Rules of forcible entry\",\"Consider the ventilation flow path and how it will be affected\"]": {
    "prompt": "Before forcing a door at a structure fire, what must firefighters consider about the movement of air and smoke through the opening?"
  },
  "[\"What else must be determined about the downed firefighter?\",\"Rescuing a downed firefighter\",\"Whether they are trapped or injured\"]": {
    "prompt": "When assessing a downed firefighter for rescue, what additional information helps determine how to remove and treat them?"
  },
  "[\"How is teamwork described in firefighting?\",\"Team integrity\",\"An essential requirement\"]": {
    "prompt": "How important is working together as a crew during structural firefighting operations?"
  },
  "[\"How is using tools and equipment in unconventional ways described?\",\"Unconventional use of tools\",\"A last resort\"]": {
    "prompt": "If standard firefighter self-rescue and escape options are unavailable, how should improvised uses of tools be regarded?"
  },
  "[\"How is rescuing another firefighter described?\",\"Rescuing a downed firefighter\",\"One of the most critical and demanding situations in the fire service\"]": {
    "prompt": "How should firefighters regard the task of rescuing a fellow firefighter who is trapped or incapacitated?"
  },
  "[\"What else must be considered when placing a ladder for venting?\",\"Ladder placement for venting\",\"Wind direction\"]": {
    "prompt": "When positioning a ground ladder for ventilation, which weather condition may affect the firefighter’s location relative to smoke and heat?"
  },
  "[\"What does it mean to raise a ladder fly out?\",\"Raising extension ladders\",\"The fly section faces away from the building\"]": {
    "prompt": "When firefighters raise an extension ladder in the fly-out configuration, which direction does the fly section face relative to the building?"
  },
  "[\"How are hose rolls stored until they are reloaded?\",\"Unloading the hose bed\",\"Off the floor on a rack in a cool dry area\"]": {
    "prompt": "How should rolled fire hose be stored before it is reloaded onto an apparatus?"
  },
  "[\"In which pattern is the attack line laid so it can be advanced easily?\",\"Exterior and interior attack\",\"A serpentine pattern\"]": {
    "prompt": "When staging an attack hose line on the ground for advancement, which back-and-forth layout is commonly used in the hose deployment drill?"
  },
  "[\"Why is hose rolled before it is loaded?\",\"Loading supply hose\",\"To release air\"]": {
    "prompt": "Why is drained supply hose rolled before it is loaded into the apparatus hose bed?"
  },
  "[\"A supply line or an attack line is best described as which of these?\",\"Fire hose purposes\",\"The system with all of the included appliances\"]": {
    "prompt": "When firefighters refer to a complete supply line or attack line, what does the term include beyond a single hose section?"
  },
  "[\"Which of these is a reason to unload the hose bed?\",\"Unloading the hose bed\",\"To transfer hose to another apparatus\"]": {
    "prompt": "Which task would require firefighters to unload hose from the existing apparatus hose bed?"
  },
  "[\"To what height is one end of the hose lifted when draining it?\",\"Draining hose\",\"Shoulder level\"]": {
    "prompt": "During the shoulder-draining method for fire hose laid straight on the ground, to what height is the hose initially raised?",
    "choices": {
      "Shoulder level": "Shoulder level",
      "Waist level": "Waist level",
      "Head level": "Head level",
      "High enough that the water runs out of the opposite coupling": "Knee level"
    },
    "why": "In the shoulder-draining drill, the firefighter begins by raising one end of the hose to shoulder height. This question asks for the specific training method, not simply any height that allows water to flow."
  },
  "[\"What happens in a building with a heated interior when it is colder outside?\",\"Search priorities\",\"Smoke rises quickly through stairways, elevator shafts, and other vertical openings\"]": {
    "prompt": "During a fire in a heated building when the outside air is colder, how can the stack effect move smoke through vertical openings?"
  },
  "[\"How is the secondary search described in terms of organization?\",\"Secondary search\",\"Orderly and systematic\"]": {
    "prompt": "How should a secondary search of a fire building be organized to check systematically for missed occupants?"
  },
  "[\"What is the second search priority?\",\"Search priorities\",\"The area directly above the fire and the rest of that floor\"]": {
    "prompt": "If conditions permit and immediate rescue information does not change the search order, which area receives priority after the fire floor has been searched?"
  },
  "[\"What is the first incident priority?\",\"Search priorities\",\"Life safety\"]": {
    "prompt": "Which primary incident-management priority comes before stabilizing the incident or conserving property?"
  },
  "[\"What is the third incident priority?\",\"Search priorities\",\"Property conservation\"]": {
    "prompt": "After life safety and incident stabilization, what is the third primary incident priority?"
  },
  "[\"What else may the water in an indirect attack hit and cool?\",\"Indirect attack\",\"Some solid fuel\"]": {
    "prompt": "During an indirect compartment-fire attack, what material may also be cooled in addition to hot gases and interior surfaces?"
  },
  "[\"What happens to the boiling point of propane when it is stored under pressure?\",\"Propane\",\"It is raised\"]": {
    "prompt": "As the pressure over liquid propane increases in a closed container, what happens to its boiling temperature?"
  },
  "[\"What does natural gas do because it is lighter than air?\",\"Natural gas\",\"It rises and dissipates\"]": {
    "prompt": "In open air, how does released natural gas generally move because it is less dense than air?"
  },
  "[\"What else must the crew leader or IC plan for?\",\"Water supply plan\",\"A secondary water supply\"]": {
    "prompt": "When incident command establishes the primary water supply for a fire attack, what backup supply arrangement should also be planned?"
  },
  "[\"How is fuel described in the lecture outline?\",\"Fuel and the fire triangle\",\"Matter in any state that stores energy and is combustible\"]": {
    "prompt": "Which definition best describes the fuel component of the fire triangle?"
  },
  "[\"What is sometimes the most effective act in ventilation?\",\"Factors influencing ventilation\",\"To limit it until a coordinated attack can be made\"]": {
    "prompt": "When an interior fire attack is not yet coordinated with ventilation, what is the safest approach to creating additional openings?"
  },
  "[\"What is it important to know about a structure?\",\"Modern structures\",\"Whether it is built with new or legacy materials\"]": {
    "prompt": "During structure-fire size-up, which characteristic of the building materials helps firefighters anticipate fire behavior and potential structural failure?"
  },
  "[\"Besides protecting from weather, what else can a roof provide?\",\"Roofs\",\"Stability\"]": {
    "prompt": "Besides protecting the interior from weather, what structural function can a roof assembly provide?"
  },
  "[\"Which of these is one of the engineered wood products given?\",\"Engineered wood\",\"Fiberboard\"]": {
    "prompt": "Which material is manufactured from wood fibers and is an example of an engineered wood product?"
  },
  "[\"Which of these affects the rate at which wood combusts?\",\"Wood\",\"Its moisture content\"]": {
    "prompt": "Which physical property of a piece of wood affects how readily it ignites and burns?"
  },
  "[\"Which of these is another of the six most common home types?\",\"Single-family dwelling types\",\"Colonial\"]": {
    "prompt": "Which of the following is a common architectural style of single-family home, rather than a building construction classification?"
  },
  "[\"Which of these is also listed as a connection point?\",\"Connection points\",\"A nut and bolt\"]": {
    "prompt": "Which of the following is a mechanical fastener used to join structural building components at a connection point?"
  },
  "[\"Which of these is a use of plastics in a building?\",\"Plastics\",\"Vinyl siding\"]": {
    "prompt": "Which building exterior material is a common example of a plastic-based product?"
  },
  "[\"What else determines how quickly a piece of wood will combust?\",\"Wood\",\"Its surface-to-mass ratio\"]": {
    "prompt": "Besides moisture content, what geometric property of a piece of wood affects how quickly it burns?"
  },
  "[\"Which of these do electrochemical sensors test for?\",\"Gas detection\",\"Hydrogen cyanide\"]": {
    "prompt": "Which toxic combustion product can be detected by a dedicated electrochemical sensor in a suitably configured post-fire gas monitor?",
    "choices": {
      "Hydrogen cyanide": "Hydrogen cyanide (HCN)",
      "Methane": "Methane (CH₄)",
      "Propane": "Propane (C₃H₈)",
      "Acetylene": "Acetylene (C₂H₂)"
    },
    "why": "Hydrogen cyanide is a toxic combustion product that can be monitored with a suitable dedicated HCN sensor. Methane, propane and acetylene are fuel gases typically assessed by combustible-gas detection technology. Not every multi-gas monitor includes an HCN sensor."
  },
  "[\"With what else should sprinkler control valves be equipped?\",\"Sprinkler valves\",\"A tamper alarm\"]": {
    "prompt": "Which monitoring device can alert personnel when a supervised sprinkler control valve is moved out of its normal position?"
  },
  "[\"How many people does it take to store a salvage cover in a roll?\",\"Salvage covers\",\"Two\"]": {
    "prompt": "In the two-firefighter salvage-cover rolling technique taught for storage, how many firefighters work together?"
  },
  "[\"What is done with a metal-frame tank before it is filled?\",\"Portable tanks\",\"It is set up\"]": {
    "prompt": "Before filling a collapsible, metal-frame portable water tank at a fireground water-supply site, what must be done to the tank?"
  },
  "[\"What is the last step in shutting down a wet barrel hydrant?\",\"Skill drill 10-4 shutting down a wet barrel hydrant\",\"Replace the hydrant cap\"]": {
    "prompt": "After an individually valved wet-barrel fire hydrant outlet has been shut off, the hose removed and the outlet checked, what final action restores the outlet to its normal condition?"
  },
  "[\"What does water enter after it has been treated?\",\"Water distribution\",\"The distribution system\"]": {
    "prompt": "After drinking water has been treated at a water treatment facility, into what municipal system does it flow for delivery to users and hydrants?"
  },
  "[\"What else can supply power at a scene?\",\"Generators and lighting\",\"The building's electrical system, if power is not interrupted\"]": {
    "prompt": "Besides portable or apparatus-mounted generators, which existing power source may be available for incident lighting if the incident commander confirms that using it is safe?"
  },
  "[\"What do large commercial and residential structures often have?\",\"Electrical service in large structures\",\"High-voltage electrical service connections and interior rooms containing transformers and distribution equipment\"]": {
    "prompt": "Which electrical distribution equipment may be located in designated electrical rooms inside large commercial or residential buildings?"
  },
  "[\"Why should electrical service be turned off quickly after arrival?\",\"Shutting off electrical service\",\"Electricity can cause injury or death to firefighters even if electrical equipment is not involved in the fire\"]": {
    "prompt": "Why is electrical energy an important hazard for incident command to assess and control during structural fire suppression, even if electrical equipment is not burning?"
  },
  "[\"What is the second method of controlling and extinguishing wildland and ground cover fires?\",\"Methods of extinguishment\",\"Removing the fuel from the fire\"]": {
    "prompt": "Which extinguishment method involves building a control line by removing vegetation instead of cooling the burning fuel?"
  },
  "[\"How is the fire control line constructed in step 2?\",\"Skill Drill 21-1 Suppressing a Wildland Fire\",\"By removing fuel with hand tools\"]": {
    "prompt": "In a supervised wildland fire suppression drill using hand tools, how do firefighters form a control line through combustible vegetation?"
  },
  "[\"What is 5 to 50 ft in meters?\",\"Indirect attack tactics\",\"1.5 to 15 m\"]": {
    "prompt": "In a training illustration of a wildland parallel attack, the control line is shown 5–50 ft from the fire edge. What is that distance approximately in meters?"
  },
  "[\"Through which device might a rope pass?\",\"Figure eight knot\",\"A pulley\"]": {
    "prompt": "Which device has a grooved rotating wheel that guides a rope and changes the direction of a pull?"
  },
  "[\"For what should life safety rope only be used?\",\"Life safety rope\",\"Life-saving purposes\"]": {
    "prompt": "For which type of task is fire-service life safety rope specifically intended, rather than utility rope?"
  },
  "[\"In Skill Drill 3-13, what is the last step?\",\"Skill Drill 3-13 refilling\",\"Secure the system after use according to system procedures\"]": {
    "prompt": "After an authorized SCBA cylinder filling operation is complete, what is the final responsibility for the filling equipment?"
  },
  "[\"Which starting component is checked during maintenance?\",\"Equipment maintenance\",\"The starter cord, to ensure it retracts properly\"]": {
    "prompt": "When inspecting a portable gasoline-powered tool with a recoil starter, which part should be checked to ensure it retracts properly?"
  },
  "[\"How is the hose positioned to clean it?\",\"Skill drill 11-13 cleaning and drying hose\",\"Laid out flat\"]": {
    "prompt": "Before cleaning a section of fire hose by hand, how should it be positioned to expose its surface?"
  },
  "[\"What is true of the procedures for testing hose?\",\"Hose care and inspection\",\"They are complicated and require special equipment\"]": {
    "prompt": "Why is formal fire hose service testing carried out using designated procedures and appropriate test equipment?"
  },
  "[\"What else is checked on a roof ladder?\",\"Roof ladder inspection\",\"Sufficient lubrication\"]": {
    "prompt": "In addition to checking the hooks, rungs and beams of a roof ladder, what maintenance condition should be checked according to its manufacturer?"
  },
  "[\"Which four qualities should be shown on any call?\",\"Taking calls at the fire station\",\"Prompt, polite, professional, and concise\"]": {
    "prompt": "When answering a non-emergency call at a fire station, which four communication qualities should a firefighter demonstrate?",
    "choices": {
      "Prompt, polite, professional, and concise": "Prompt, polite, professional and concise",
      "Prompt, polite, patient, and concise": "Hurried, dismissive, informal and vague",
      "Polite, professional, concise, and accurate": "Delayed, argumentative, informal and lengthy",
      "Prompt, professional, concise, and thorough": "Abrupt, impatient, informal and unclear"
    },
    "why": "Fire station callers deserve timely, respectful, professional communication that gets the necessary information across clearly."
  },
  "[\"What should be used after the mayday is called?\",\"Mayday\",\"LUNAR\"]": {
    "prompt": "After transmitting a Mayday, which radio report format uses Location, Unit, Name, Assignment and Resources needed?",
    "choices": {
      "LUNAR": "LUNAR",
      "LIP": "LCES",
      "LCES": "PASS",
      "PASSAR": "PAR"
    },
    "why": "LUNAR is one commonly taught Mayday report format. Other departments may use LIP or another approved format; follow your department’s Mayday procedure."
  },
  "[\"How is effective communication described within the ICS?\",\"ICS and communications\",\"Essential\"]": {
    "prompt": "Why is effective radio communication important within the Incident Command System (ICS)?",
    "choices": {
      "Essential": "It is essential for coordinating assignments and maintaining safety",
      "Desirable": "It is optional if everyone arrives on the same apparatus",
      "A departmental requirement": "It is only needed for administrative matters",
      "The responsibility of the IC alone": "Only the incident commander needs to communicate"
    },
    "why": "Clear, coordinated communication supports command, accountability and scene safety."
  },
  "[\"What is the last item donned?\",\"Donning and doffing PPE\",\"The gloves\"]": {
    "prompt": "In the structural turnout-gear-only donning drill (before the separate SCBA task), which item is put on last in the taught sequence?",
    "why": "The taught turnout-gear sequence finishes with gloves. Your academy or department’s practical skill sheet specifies the exact order, and SCBA is a separate task when evaluated separately."
  },
  "[\"When should full PPE be donned?\",\"Respiratory hazards and smoke\",\"Upon arrival at a fire, and worn through overhaul\"]": {
    "prompt": "At a working structure fire, when should firefighters use the required structural PPE and respiratory protection?",
    "choices": {
      "Upon arrival at a fire, and worn through overhaul": "Before entering the hazard area and during overhaul while hazards remain",
      "Once the interior attack has been ordered": "Only once an interior attack is ordered",
      "Only when entering a structure that is still burning": "Only while visible flames are present",
      "Once smoke has been seen coming from the structure": "Only after smoke becomes visible"
    },
    "why": "Required PPE and SCBA are selected according to hazards, assignment and department procedures; overhaul can still involve respiratory and other hazards."
  },
  "[\"Which donning method is the fastest and most efficient?\",\"Donning the SCBA\",\"From an apparatus seat mount\"]": {
    "prompt": "Which SCBA mounting arrangement allows the firefighter to don the harness from a designated apparatus seat, rather than retrieving a pack from the ground or a compartment?",
    "why": "A seat mount allows the firefighter to don the harness while seated as permitted by the apparatus, SCBA and department procedures. Maintain required seat-belt use while the apparatus is moving."
  },
  "[\"Why open the valve only two or three turns at first?\",\"Donning the SCBA\",\"To listen for the low-air alarm\"]": {
    "prompt": "In an SCBA operational check that includes briefly opening the cylinder valve to verify alarm operation, what is the purpose of that alarm check?",
    "choices": {
      "To listen for the low-air alarm": "To verify that the low-air warning functions as specified",
      "To avoid damaging the regulator with a surge of pressure": "To reduce the full-cylinder pressure for entry",
      "To let the cylinder pressure equalize gradually": "To bypass the regulator",
      "To keep the PASS device from activating too early": "To disable the PASS device"
    },
    "why": "Alarm checks and cylinder-valve operation vary by SCBA model. Use the specific manufacturer’s inspection and donning procedure; do not rely on a universal number of turns."
  },
  "[\"What is the first item doffed?\",\"Donning and doffing PPE\",\"The gloves\"]": {
    "prompt": "During the academy’s structural turnout-gear doffing sequence, after leaving the hazard area and completing required contamination-control steps, which listed item is removed first?",
    "why": "The drill calls for removing gloves first in its particular sequence. Follow decontamination and doffing procedures for the actual ensemble and conditions; avoid contaminating skin or respiratory protection."
  },
  "[\"What is the last item doffed?\",\"Donning and doffing PPE\",\"The hood\"]": {
    "prompt": "In the structural turnout-gear doffing sequence taught in this drill, after other protective clothing is removed, which protective item is removed last?",
    "why": "The taught sequence ends with removal of the protective hood. Actual contamination-control and doffing order depends on departmental procedure and the equipment used."
  },
  "[\"What is the second leading cause of firefighter death?\",\"Causes of death and injury\",\"Vehicle crashes\"]": {
    "prompt": "Which preventable travel-related hazard is a significant contributor to firefighter line-of-duty deaths and injuries?",
    "choices": {
      "Vehicle crashes": "Vehicle crashes",
      "Burns": "Failure of a smoke alarm inside a building",
      "Smoke inhalation": "Loss of a nozzle fog pattern",
      "Falls": "Incorrect storage of a salvage cover"
    },
    "why": "Vehicle crashes are a serious firefighter safety concern. Annual cause-of-death rankings vary, so focus on safe apparatus operation, restraint use and department procedures."
  },
  "[\"What else is recommended against heart disease?\",\"Heart disease\",\"Regular physical exams\"]": {
    "prompt": "In addition to fitness and other prevention measures, which routine health practice helps identify cardiovascular risk factors early?",
    "choices": {
      "Regular physical exams": "Regular medical examinations",
      "Annual fitness testing": "Waiting until chest pain occurs",
      "Cardiac screening after age 40": "Ignoring changes in blood pressure",
      "A reduced-sodium diet": "Relying only on annual equipment checks"
    },
    "why": "Regular medical evaluations can identify risk factors. Individual screening and prevention should follow medical guidance."
  },
  "[\"Which EMS call allows for less aggressive forcible entry?\",\"Size-up and priority of entry\",\"One with a minor complaint, or a lift-assist only\"]": {
    "prompt": "During an EMS response requiring forcible entry, which situation may permit a less destructive entry method after scene assessment?",
    "choices": {
      "One with a minor complaint, or a lift-assist only": "A confirmed stable patient requesting only lift assistance",
      "One where the patient is not answering the door": "An unresponsive patient behind a locked door",
      "One where the patient has fallen and is injured": "An immediate life-threatening medical emergency",
      "One where the patient needs immediate attention": "A patient in imminent danger from a fire"
    },
    "why": "Urgency, patient condition and access hazards guide the choice of forcible entry. Use the least destructive effective method when doing so does not delay necessary care."
  },
  "[\"How can you tell a load-bearing brick wall?\",\"Walls\",\"It has at least two layers of brick with a header row\"]": {
    "prompt": "Which visible construction feature may suggest an older, multi-wythe load-bearing brick wall rather than brick veneer?",
    "why": "Header bricks can indicate bonded multiple brick wythes, but visual appearance alone cannot establish load-bearing capacity. Verify construction through preplans and size-up."
  },
  "[\"How is entry forced through a revolving door if it must be done?\",\"Door systems\",\"Through the locking mechanism, or by breaking the glass\"]": {
    "prompt": "When assessing a locked revolving door for emergency access, which option describes possible access points rather than dismantling the central structure?",
    "why": "Depending on construction and conditions, an authorized through-the-lock method or appropriate glass-entry method may be considered. Use department procedures and protect occupants and crews from glass and other hazards."
  },
  "[\"How many firefighters does it take to advance a large handline?\",\"Large handlines\",\"At least two\"]": {
    "prompt": "For advancing a large-diameter attack handline, which staffing statement best reflects the minimum crew in the taught two-firefighter evolution?",
    "why": "The evolution uses at least two firefighters. Actual staffing depends on hose size, flow, nozzle reaction, movement, conditions and department procedures; a supervised stationary exterior pressure-loop drill is different."
  },
  "[\"Where must master streams never be directed?\",\"Master stream appliances\",\"Toward a structure occupied by firefighters\"]": {
    "prompt": "Why must crews coordinate master-stream use with incident command before directing it into a fire building?",
    "choices": {
      "Toward a structure occupied by firefighters": "To prevent interior firefighters from being exposed to high-flow streams or rapidly changing conditions",
      "Toward an exposure building across the street": "To keep every master stream aimed exclusively at the roof",
      "Toward the roof of the building that is on fire": "To ensure streams are never used for exposure protection",
      "Toward the ground in front of the apparatus": "To avoid notifying the interior attack crew"
    },
    "why": "Coordinate high-flow exterior operations with command and interior crews. Do not direct streams where they would endanger firefighters; use department procedures."
  },
  "[\"What must not be done to a foam blanket once it is applied?\",\"Foam fundamentals\",\"Disturb it, because the fuel can reignite\"]": {
    "prompt": "After applying a foam blanket to a flammable-liquid fire, what action can break the blanket and allow vapors to escape?",
    "choices": {
      "Disturb it, because the fuel can reignite": "Disrupting the foam blanket",
      "Cool it with a water stream": "Maintaining an intact foam blanket",
      "Add a second layer on top of it": "Monitoring the foam blanket from a safe location",
      "Allow it to drain back into the fuel": "Following the manufacturer’s application instructions"
    },
    "why": "An intact foam blanket can help suppress vapors. Avoid disturbing it in a way that compromises coverage."
  },
  "[\"What is the most important part of an attic ventilation system?\",\"Vertical ventilation\",\"The intake\"]": {
    "prompt": "In a passive attic ventilation system, which opening admits replacement air to support airflow toward the exhaust opening?",
    "choices": {
      "The intake": "The intake",
      "The exhaust": "The exhaust outlet",
      "The ridge vent": "A sealed attic hatch",
      "The soffit": "An impermeable roof membrane"
    },
    "why": "Intake and exhaust both matter to ventilation. This question concerns the normal attic ventilation intake, not a rule that the intake is always more important for fireground ventilation."
  },
  "[\"Who should always be present during overhaul?\",\"Overhaul safety\",\"A safety officer\"]": {
    "prompt": "During overhaul, which incident-management role is responsible for monitoring hazards and advising command on firefighter safety?",
    "choices": {
      "A safety officer": "The incident safety officer",
      "The fire investigator": "The building owner",
      "The building owner": "The insurance adjuster",
      "The utility company": "The utility billing representative"
    },
    "why": "Safety oversight is essential during overhaul. Incident command assigns safety functions according to incident needs and department procedures."
  },
  "[\"How should sprinkler control valves always be secured?\",\"Sprinkler valves\",\"Locked in the open position with a chain and padlock\"]": {
    "prompt": "If a sprinkler system’s manual water-supply control valve is secured with a chain and padlock during normal service, in which position should it be secured?",
    "choices": {
      "Locked in the open position with a chain and padlock": "Open",
      "Locked in the closed position until needed": "Closed",
      "Left unlocked for fire department access": "Half open",
      "Sealed with a tamper-evident plastic tie fitted at the stem": "Alternating between open and closed"
    },
    "why": "A normally open control valve must be maintained in its proper operating position; approved locking or supervision methods depend on the system and applicable requirements."
  },
  "[\"What tactics are used once electrical service has been disconnected?\",\"Electrical fire suppression\",\"The same tactics as a Class A fire\"]": {
    "prompt": "Once qualified personnel confirm electrical equipment is de-energized and the remaining burning material is ordinary solid Class A fuel, which extinguishment approach applies?",
    "choices": {
      "The same tactics as a Class A fire": "Class A fire suppression tactics",
      "The same tactics as a compressed gas fire": "Class D combustible-metal tactics",
      "The same tactics as a confined space fire": "Class K cooking-oil tactics",
      "The same tactics as a transformer fire": "Electrical isolation alone, without addressing remaining fire"
    },
    "why": "Select extinguishment tactics according to the actual remaining fuel and hazards. A disconnected switch alone does not establish that every source is de-energized."
  },
  "[\"When should firefighters enter a marked electrical equipment room?\",\"Electrical service in large structures\",\"Only if there is a rescue to be made\"]": {
    "prompt": "A marked room in a large building contains potentially energized high-voltage equipment. What should firefighters recognize before any entry, including for a rescue?",
    "choices": {
      "Only if there is a rescue to be made": "Serious electrical hazards require incident-command risk assessment and coordination with qualified personnel",
      "Whenever the fire has extended into that area": "A charged hose line makes entry electrically safe",
      "Whenever the building has been ventilated first": "Ventilating the building eliminates the electrical hazard",
      "Whenever a charged line is available at the door": "A rescue automatically makes energized electrical equipment safe"
    },
    "why": "A rescue need does not remove the high-voltage hazard. Treat equipment as energized until qualified personnel verify otherwise and follow department procedures."
  },
  "[\"What should never be applied to a burning transformer?\",\"Transformer fires\",\"Water\"]": {
    "prompt": "At a transformer fire where the utility has not confirmed electrical isolation, which commonly used extinguishing agent creates a serious electrical-contact concern if applied directly to energized equipment?",
    "choices": {
      "Water": "Water",
      "A dry-chemical extinguishing agent": "A dry-chemical agent",
      "A carbon dioxide extinguishing agent": "A carbon dioxide agent",
      "A halogenated extinguishing agent": "A suitable nonconductive extinguishing agent"
    },
    "why": "Do not approach or direct streams at potentially energized utility equipment. Incident command coordinates with the utility; use tactics approved for the actual hazards and verified electrical status."
  },
  "[\"What is an active crown fire?\",\"Crown fires\",\"A crown fire that starts on the ground and then progresses to aerial fuels\"]": {
    "prompt": "Which description distinguishes an active crown fire from isolated torching or an independent crown fire?",
    "choices": {
      "A crown fire that starts on the ground and then progresses to aerial fuels": "Continuous burning in the tree crowns with the surface fire and crown fire spreading together",
      "A crown fire that runs up a single tree like a torch without spreading": "A single tree or small group briefly torching above a surface fire",
      "A crown fire that moves from tree to tree independent of the ground fire": "A crown fire spreading independently of the surface fire",
      "A crown fire that drops burning embers to the ground, igniting a ground fire": "A new spot fire starting on the ground outside the main perimeter"
    },
    "why": "NWCG distinguishes active crowning, where the surface fire and burning canopy advance together, from passive torching and independent crown fire."
  },
  "[\"How is fire behavior in a wildland setting described compared with structures?\",\"Fire behavior\",\"Simple\"]": {
    "prompt": "Which three environmental factors are used together to assess expected wildland fire behavior?",
    "choices": {
      "Simple": "Fuel, weather and topography",
      "More complex": "Building occupancy, ceiling height and floor plan",
      "Equally complex": "Nozzle size, hose length and hydrant color",
      "Less predictable": "Apparatus paint, road surface and station location"
    },
    "why": "Wildland fire behavior depends on fuel, weather and topography. It is not inherently simple or predictable; monitor changing conditions."
  },
  "[\"Into how many fuel models are live surface fuels divided?\",\"Fuel groups\",\"13\"]": {
    "prompt": "How many original Anderson (1982) surface-fire fuel models are commonly taught in introductory wildland fire behavior?",
    "why": "There are 13 original Anderson fuel models. A later set of 40 standard models also exists; 13 is not the total number of modern fuel models."
  },
  "[\"What limits smoke inhalation protection for wildland firefighters?\",\"Wildland PPE\",\"SCBA limitations\"]": {
    "prompt": "Why should firefighters not assume that ordinary wildland protective clothing provides the same breathing protection as structural SCBA?",
    "choices": {
      "SCBA limitations": "Wildland protective clothing does not supply breathable air; SCBA use has operational and duration limitations",
      "The design of the filter mask": "Wildland clothing filters all toxic gases",
      "The weight of the PPE": "A protective shroud makes any smoke atmosphere safe",
      "The absence of a protective shroud": "A helmet provides the same breathing protection as SCBA"
    },
    "why": "Wildland PPE is designed for its intended hazards but is not an atmosphere-supplying respirator. Follow respiratory-protection and incident safety requirements."
  },
  "[\"Who established the tactical guidelines for fire attacks at given flame lengths?\",\"Direct attack tactics\",\"The federal fire labs\"]": {
    "prompt": "Why are published flame-length guidelines useful when evaluating a wildland fire attack?",
    "choices": {
      "The federal fire labs": "They help assess whether direct attack may be feasible or conditions require another tactic",
      "The National Wildfire Coordinating Group": "They specify a guaranteed safe attack regardless of wind and fuel",
      "The Bureau of Land Management": "They replace size-up and changing-condition monitoring",
      "The state forestry agencies": "They eliminate the need for escape routes and safety zones"
    },
    "why": "Flame-length guides help anticipate suppression difficulty. Evaluate rate of spread, fuel, weather, terrain, staffing and escape routes rather than relying on a single threshold."
  },
  "[\"How are structural and wildland firefighters organized in local communities?\",\"History of wildland fire management\",\"They are separate and independent\"]": {
    "prompt": "Which statement about structural and wildland firefighting organizations is appropriate when developing mutual-aid plans?",
    "choices": {
      "They are separate and independent": "They may be separate organizations with different training and capabilities",
      "They are combined into one division": "Every community uses one combined division",
      "They are cross-staffed from the same roster": "They always use the same staffing roster",
      "They are coordinated by the state forestry agency": "A single state agency commands every local incident"
    },
    "why": "Organization varies by community. Coordinate roles, qualifications and mutual aid rather than assuming structural and wildland resources are interchangeable."
  },
  "[\"What should the change in fire behavior be considered in determining?\",\"Fuel groups\",\"Strategy, tactics, and safety zone\"]": {
    "prompt": "When a crew observes a change in wildland fire behavior caused by changing fuels or conditions, which operational decisions should be reassessed?",
    "choices": {
      "Strategy, tactics, and safety zone": "Attack strategy, tactics and adequate safety zones",
      "Strategy, tactics, and apparatus": "Only the color of the apparatus and equipment labels",
      "Tactics, safety zone, and escape routes": "Only the crew roster after the incident",
      "Strategy, staffing, and water supply": "Only the initial dispatch information"
    },
    "why": "Changing fire behavior may require reevaluation of the strategy, tactics, lookouts, communications, escape routes and safety zones."
  },
  "[\"How is the anchor, flank, tandem, and pincer attack described?\",\"Direct attack tactics\",\"Safest, most reliable, and most widely used\"]": {
    "prompt": "When conditions permit a direct wildland pincer attack, what resource arrangement distinguishes it from a single-flank attack?",
    "choices": {
      "Safest, most reliable, and most widely used": "Two or more coordinated resources working opposite sides from secure anchor points",
      "Safest but least widely used": "A single crew working one flank without coordination",
      "Most reliable but the most personnel-intensive": "Resources positioned ahead of the fire with no anchor point",
      "Fastest but the least reliable": "An unstaffed line with no monitoring or escape route"
    },
    "why": "A pincer attack involves coordinated units working from secure anchor points around opposite sides of the fire. No attack tactic is universally safest; use current conditions and incident command direction."
  },
  "[\"What flame length do crown fires often have?\",\"Crown fires\",\"80 to 100 ft\"]": {
    "prompt": "Why must firefighters assess actual flame length and fire behavior when evaluating conditions near an intense crown fire?",
    "choices": {
      "80 to 100 ft": "Crown fires may produce extremely long flames, making control and safety-zone selection difficult",
      "40 to 60 ft": "Crown fires always have the same flame length",
      "60 to 80 ft": "Crown fires have no radiant heat hazard",
      "100 to 120 ft": "Crown fires always spread more slowly than surface fires"
    },
    "why": "Crown-fire flame lengths vary widely. Estimate actual fire behavior and choose safety measures based on incident conditions, not a single memorized value."
  },
  "[\"What is the anchor, flank, tandem, and pincer attack?\",\"Direct attack tactics\",\"A direct method in which two teams establish anchor points on each side of the fire and work toward the head until the fire is pinched between them\"]": {
    "prompt": "In wildland firefighting, which description best distinguishes a two-sided pincer attack from a single-flank direct attack?",
    "choices": {
      "A direct method in which two teams establish anchor points on each side of the fire and work toward the head until the fire is pinched between them": "Two or more coordinated crews attack opposite flanks from secure anchor points, working toward the head when conditions permit",
      "A direct method in which one team works along a single flank of the fire": "One crew attacks along only one flank",
      "An indirect method in which two control lines are built ahead of the fire": "Crews construct an indirect control line away from the active fire edge",
      "A method in which the head of the fire is attacked from the front": "Crews approach the head of the fire from the front"
    },
    "why": "A pincer attack is a coordinated direct attack around opposite sides of a wildland fire, typically from the rear toward the head. A single-flank attack works one side. Conditions, qualified supervision and safety procedures determine whether a direct attack is appropriate."
  },
  "[\"Under which two conditions should knots be practiced?\",\"Knots\",\"With gloves on, or in darkness\"]": {
    "prompt": "Which two training conditions help firefighters practice tying knots when visibility or dexterity is reduced?",
    "choices": {
      "With gloves on, or in darkness": "Wearing gloves or practicing in darkness",
      "With gloves on, or while wearing SCBA": "Working at height without fall protection",
      "In darkness, or in the rain": "Practice only with bare hands in full daylight",
      "With gloves on, or at height": "Tying knots while operating a moving apparatus"
    },
    "why": "Controlled practice with gloves or reduced visibility helps develop knot proficiency. Use safe training conditions and verify every life-safety knot."
  },
  "[\"Which three hitches are among the ten common knots?\",\"The ten common knots\",\"The half hitch and the clove hitch\"]": {
    "prompt": "Which pair consists of the two hitches in the basic ten-knot set taught in this firefighter course?",
    "choices": {
      "The half hitch and the clove hitch": "Half hitch and clove hitch",
      "The half hitch, the clove hitch, and the round turn": "Figure eight and bowline",
      "The clove hitch and the timber hitch": "Water knot and sheet bend",
      "The half hitch and the girth hitch": "Figure-eight bend and figure-eight follow-through"
    },
    "why": "The keyed pair is the half hitch and clove hitch. The original question incorrectly asked for three."
  },
  "[\"In Skill Drill 3-10, what is the first thing checked?\",\"Skill Drill 3-10 operational inspection\",\"That the regulator purge/bypass valve is closed\"]": {
    "prompt": "At the beginning of the specified SCBA operational inspection, before charging the breathing system, which regulator valve position is checked?",
    "why": "The described training sequence starts with checking that the purge/bypass valve is closed. Follow your SCBA manufacturer’s model-specific inspection checklist."
  },
  "[\"What must NOT be submerged when cleaning an SCBA?\",\"SCBA inspection and maintenance\",\"The regulator\"]": {
    "prompt": "When cleaning an SCBA, which assembly that controls breathing-air delivery must be protected from immersion unless the manufacturer explicitly permits it?",
    "why": "Cleaning and immersion procedures depend on the SCBA model. Follow the manufacturer’s approved cleaning and disinfection instructions to prevent damage."
  },
  "[\"What is the purpose of hydrostatic testing an SCBA cylinder?\",\"SCBA inspection and maintenance\",\"To identify any defects or damage\"]": {
    "prompt": "What is the purpose of periodically hydrostatically testing an SCBA cylinder?",
    "choices": {
      "To identify any defects or damage": "To evaluate pressure-vessel integrity and detect defects or permanent deformation",
      "To increase the cylinder's rated capacity": "To increase the cylinder's rated capacity",
      "To remove moisture from inside the cylinder": "To remove moisture from inside the cylinder",
      "To reset the cylinder's service life clock": "To reset the cylinder's service life clock"
    },
    "why": "Hydrostatic testing assesses pressure-vessel integrity using prescribed testing methods. Follow the cylinder markings and applicable requalification requirements."
  },
  "[\"When should fuel be drained from a power tool?\",\"Cleaning power tools\",\"If the tool will not be used for more than 15 days\"]": {
    "prompt": "If the manufacturer’s storage directions require gasoline to be drained before a portable power tool is stored for more than 15 days, when should that storage preparation be performed?",
    "why": "The course gives 15 days for the example storage procedure. Manufacturer-specific storage instructions, fuel type and equipment design determine actual practice."
  },
  "[\"What is the anchor, flank, tandem, and pincer attack also called?\",\"Direct attack tactics\",\"A pincer attack\"]": {
    "prompt": "In wildland firefighting, what is the common name for the coordinated direct tactic in which crews work around opposite sides of the fire toward each other?",
    "choices": {
      "A pincer attack": "Pincer attack",
      "A tandem attack": "Single-flank attack",
      "A flanking attack": "Indirect attack",
      "A two-pronged attack": "Frontal attack"
    },
    "why": "Pincer action involves two or more units attacking in opposite directions around the perimeter when conditions permit."
  },
  "[\"What does the anchor, flank, tandem, and pincer attack require?\",\"Direct attack tactics\",\"Sufficient personnel for a two-pronged attack\"]": {
    "prompt": "What staffing arrangement is needed to conduct a coordinated two-sided pincer attack on a wildland fire?",
    "why": "A pincer attack requires adequate qualified personnel and coordinated resources on both sides; actual staffing depends on incident conditions."
  },
  "[\"What is a flanking attack?\",\"Direct attack tactics\",\"A direct method that involves placing a suppression crew on one flank of a fire\"]": {
    "prompt": "Which description identifies a single-flank direct attack on a wildland fire?",
    "choices": {
      "A direct method that involves placing a suppression crew on one flank of a fire": "One suppression crew works along a single flank from a secure anchor point",
      "A direct method that involves two crews working both flanks at once": "Two or more coordinated crews work opposite flanks",
      "An indirect method in which the line is built parallel to one flank": "A control line is established well away from the active edge",
      "A method in which the flanks are burned out ahead of the fire": "Crews directly approach the head without an anchor point"
    },
    "why": "A single-flank attack works one side of the fire; a pincer attack coordinates resources on opposite sides. Conditions and incident command determine the tactic."
  },
  "[\"How many teams does a flanking attack require?\",\"Direct attack tactics\",\"One\"]": {
    "prompt": "In the single-flank direct attack illustrated in the wildland training drill, how many suppression teams work that one flank?",
    "why": "The illustration uses one team on one flank. Actual staffing and resources depend on conditions and incident command."
  },
  "[\"Where does a flanking attack start?\",\"Direct attack tactics\",\"At the anchor point\"]": {
    "prompt": "From what secure starting location does the single-flank wildland direct-attack training example begin?",
    "why": "A secure anchor point reduces the possibility of the fire burning around the starting end of the control line."
  },
  "[\"What is a direct attack?\",\"Strategy for wildland fires\",\"A method in which firefighters focus on containing and extinguishing the fire at its burning edge\"]": {
    "prompt": "Which statement describes direct attack on a wildland fire?",
    "why": "Direct attack works at or close to the active burning edge where conditions permit; it differs from an indirect control line located away from the edge."
  },
  "[\"Where does a direct attack start?\",\"Strategy for wildland fires\",\"At an anchor point\"]": {
    "prompt": "At which type of secure starting location does construction of a wildland direct-attack control line begin?",
    "why": "A secure anchor point helps prevent fire from burning around the starting end of the line."
  },
  "[\"What is an indirect attack?\",\"Strategy for wildland fires\",\"A method in which the control line is located along natural fuel breaks, at favorable breaks in topography, or at a considerable distance from the fire\"]": {
    "prompt": "Which control-line location distinguishes indirect attack from direct attack in wildland firefighting?",
    "why": "Indirect attack uses a line set away from the active edge, often taking advantage of natural or constructed fuel breaks and terrain. Conditions determine how intervening fuel is managed."
  },
  "[\"What happens to the intervening fuel in an indirect attack?\",\"Strategy for wildland fires\",\"It is burned out\"]": {
    "prompt": "In a planned indirect wildland attack that calls for burning out the fuel between the control line and the fire, what happens to that intervening fuel?",
    "why": "Qualified and authorized personnel may burn intervening fuel under the incident plan. In other circumstances, the main fire may be allowed to reach the line."
  },
  "[\"For which fires is direct attack less effective?\",\"Strategy for wildland fires\",\"High-intensity fires\"]": {
    "prompt": "Which type of wildland fire may make direct attack at the active burning edge ineffective or unsafe?",
    "why": "High-intensity fire may make direct attack unsafe. Assess current fire behavior, resources and safety conditions."
  },
  "[\"When is indirect attack used?\",\"Strategy for wildland fires\",\"When direct attack is ineffective or unsafe\"]": {
    "prompt": "When might incident command consider an indirect wildland fire attack instead of direct suppression at the active edge?",
    "why": "Indirect attack is an option when direct attack is unsafe or ineffective; fire behavior, fuel breaks, terrain and incident plans govern tactical selection."
  },
  "[\"What is a parallel attack?\",\"Indirect attack tactics\",\"A method in which the control line is located parallel to the fire edge, at a distance of about 5 to 50 ft\"]": {
    "prompt": "Which control-line placement describes a parallel attack on a wildland fire in the course illustration?",
    "why": "The course illustrates a line roughly 5–50 feet from and parallel to the edge. Actual distance is chosen for conditions, not as a universal rule."
  },
  "[\"At what distance from the fire edge is the parallel attack control line built?\",\"Indirect attack tactics\",\"5 to 50 ft\"]": {
    "prompt": "What approximate offset does the course’s parallel wildland attack illustration show between the control line and active edge?",
    "why": "The training example uses 5–50 feet; actual distance varies with fire behavior, terrain and available resources."
  },
  "[\"When is a parallel attack used?\",\"Indirect attack tactics\",\"When the fire edge is too hot to approach\"]": {
    "prompt": "Which condition may lead incident command to select a parallel wildland attack rather than direct attack at the burning edge?",
    "why": "If the edge is too hot to approach, a parallel attack may be considered where conditions permit."
  },
  "[\"What happens to the fuel between the line and the fire in a parallel attack?\",\"Indirect attack tactics\",\"It usually burns out as the fire control line moves alongside the fire\"]": {
    "prompt": "In a planned parallel wildland attack, how may the fuel between the line and the fire be consumed?",
    "why": "Intervening fuel may be burned under an authorized coordinated firing plan or consumed by the advancing fire as conditions warrant."
  },
  "[\"What do escape routes provide?\",\"LCES\",\"A path from a dangerous location to an area away from it\"]": {
    "prompt": "In the wildland LCES safety system (lookouts, communications, escape routes and safety zones), what is the purpose of an escape route?",
    "choices": {
      "A path from a dangerous location to an area away from it": "A planned path to a safer location or safety zone",
      "A route for apparatus to leave the fire area": "A route used only to bring more tools to the fire",
      "A path back to the anchor point": "The path of the active fire front",
      "A way to reach the temporary refuge area": "An unplanned shortcut through unburned fuel"
    },
    "why": "Escape routes must be planned and communicated as part of LCES; continually reassess their availability as conditions change."
  },
  "[\"What are surface fuels?\",\"Fuel\",\"Fuels that are close to the surface of the ground, such as grass, leaves, twigs, needles, small trees, logging slash, and low brush\"]": {
    "prompt": "In wildland firefighting, which description identifies surface fuels rather than subsurface or aerial fuels?",
    "choices": {
      "Fuels that are close to the surface of the ground, such as grass, leaves, twigs, needles, small trees, logging slash, and low brush": "Combustible vegetation and litter on or just above the ground, such as grass, leaves and low brush",
      "Fuels lying beneath the surface of the ground in a partially decomposed state": "Partially decomposed organic fuel beneath the ground surface",
      "Fuels attached to standing trees above the ground": "Fuel in the crowns of standing trees",
      "Fuels that have fallen from trees onto the forest floor": "Noncombustible soil and rock"
    },
    "why": "Surface fuels are on or near the ground. Fallen twigs and leaves can be surface fuels; the original choices overlapped."
  },
  "[\"When are electrical wires difficult to see?\",\"Hazards of wildland firefighting\",\"At night and in smoky conditions\"]": {
    "prompt": "At a wildland or ground-cover fire, which combination of poor visibility conditions makes overhead or fallen electrical wires particularly difficult to see?",
    "why": "Darkness and smoke can conceal electric utility hazards. Treat wires as energized and maintain safe clearance."
  },
  "[\"What is a fire line?\",\"Anatomy of a wildland fire\",\"The crew of firefighters conducting a fire attack\"]": {
    "prompt": "In standard wildland fire terminology, what is a fireline constructed as part of the control line?",
    "choices": {
      "The crew of firefighters conducting a fire attack": "A strip cleared of combustible material, often down to mineral soil",
      "The constructed or natural barrier used to control the fire": "A team of firefighters standing shoulder to shoulder",
      "The active burning perimeter of the fire": "The active flame front",
      "The boundary between the black and green areas": "A line of unburned vegetation"
    },
    "why": "NWCG defines a fireline as a portion of a containment or control line cleared to mineral soil. The original question incorrectly identified it as a crew; a fireline is not a team."
  },
  "[\"What causes conduction as a hazard at a wildland fire?\",\"Hazards of wildland firefighting\",\"Smoke and heat\"]": {
    "prompt": "At a wildland fire, which example illustrates heat transfer by conduction?",
    "choices": {
      "Smoke and heat": "A firefighter touches a hot metal tool and heat transfers through direct contact",
      "Direct flame contact": "Hot smoke rises and carries heat upward",
      "Radiant energy from the flame front": "Heat reaches a firefighter from a flame without contact",
      "Contact with hot tools": "Embers are carried downwind and ignite vegetation"
    },
    "why": "Conduction transfers thermal energy through direct contact or a material. Hot moving smoke and air transfer heat primarily by convection, while radiant energy travels without contact."
  },
  "[\"To what is the design of specialized wildland apparatus suited?\",\"Wildland fire apparatus\",\"Local topography\"]": {
    "prompt": "Which site characteristic should the design and mobility of a specialized wildland fire apparatus suit?",
    "why": "The local terrain or topography affects vehicle suitability. Apparatus selection also depends on access, vegetation and other incident conditions."
  },
  "[\"In what position does the firefighter lie?\",\"Fire shelters\",\"Face down on the shelter\"]": {
    "prompt": "In the NWCG fire-shelter deployment procedure, what body position is used once the firefighter is inside the shelter?",
    "choices": {
      "Face down on the shelter": "Face down inside the shelter",
      "Face up under the shelter": "Face up inside the shelter",
      "On their side under the shelter": "Standing inside the shelter",
      "Curled on their knees under the shelter": "Kneeling upright with the shelter raised"
    },
    "why": "NWCG teaches remaining face down under the shelter, with feet toward approaching flames. A shelter is an emergency last resort; maintain escape routes and safety zones."
  },
  "[\"What is fine fuel?\",\"Fuel\",\"Fuel that ignites and burns easily, such as dried twigs, leaves, needles, grass, moss, and light brush\"]": {
    "prompt": "Which description distinguishes fine wildland fuels from larger, heavier fuels?",
    "choices": {
      "Fuel that ignites and burns easily, such as dried twigs, leaves, needles, grass, moss, and light brush": "Small-diameter fuels that respond rapidly to moisture changes and can ignite readily",
      "Fuel of a large diameter that ignites and is consumed slowly": "Large logs that heat and dry slowly",
      "Fuel that lies close to the surface of the ground": "Only underground roots and duff",
      "Fuel that has fallen from trees onto the ground": "All fuel located above the forest canopy"
    },
    "why": "Fine fuels such as dry grass, needles and small twigs respond rapidly to weather and moisture. Surface location alone does not define fine fuel."
  },
  "[\"What are specialized wildland fire apparatus designed for?\",\"Wildland fire apparatus\",\"Wildland firefighting conditions\"]": {
    "prompt": "Why is a specialized wildland fire apparatus designed differently from a typical structural engine?",
    "choices": {
      "Wildland firefighting conditions": "To operate on terrain and access routes common to wildland fires",
      "Transporting water over long distances": "Only to transport water along paved highways",
      "Carrying wildland crews to the fire line": "To replace all wildland crews on foot",
      "Building fire control lines": "Only to perform aerial ladder rescues"
    },
    "why": "Wildland apparatus designs support access and firefighting in local terrain and vegetation; capabilities vary by vehicle."
  },
  "[\"For which three things is PACE used?\",\"The PACE model\",\"Considering attack strategies, determining priorities, and allocating resources\"]": {
    "prompt": "In wildland structure protection, what does developing Primary, Alternate, Contingency and Emergency (PACE) plans help crews do?",
    "choices": {
      "Considering attack strategies, determining priorities, and allocating resources": "Evaluate tactics, establish priorities and plan resource use and alternatives",
      "Considering attack strategies, assigning crews, and tracking accountability": "Eliminate the need for contingency planning",
      "Determining priorities, allocating resources, and documenting the incident": "Assign the same tactic regardless of changing conditions",
      "Considering attack strategies, determining priorities, and establishing safety zones": "Replace communications with a single predetermined route"
    },
    "why": "PACE planning develops options for changing conditions and supports resource and priority decisions."
  },
  "[\"Which of the three major influences on wildland fire behavior is the most powerful and dangerous?\",\"Weather\",\"Weather\"]": {
    "prompt": "Which major environmental influence on wildland fire behavior includes wind and relative humidity and can change rapidly during an incident?",
    "why": "Weather can change rapidly and alter wildfire behavior; fuel and topography are also critical. No one factor is universally dominant in every situation."
  },
  "[\"Which standard does wildland PPE meet?\",\"Wildland PPE\",\"NFPA 1977\"]": {
    "prompt": "Which former stand-alone NFPA standard covered protective clothing for wildland and urban-interface firefighting before consolidation into NFPA 1950?",
    "why": "NFPA 1977 (2022) was the stand-alone standard. Its requirements were consolidated into NFPA 1950 (2025). The question asks about the former designation used in the course."
  },
  "[\"What is a slow rate of spread?\",\"Fire behavior\",\"Slower than a person walks\"]": {
    "prompt": "In introductory wildland fire-behavior terminology, which example best represents a slow rate of spread?",
    "choices": {
      "Slower than a person walks": "The fire advances more slowly than a person walking at an ordinary pace",
      "Slower than a person walking with a purpose": "The fire advances faster than a running person",
      "About as fast as a person walks": "The fire overtakes moving vehicles",
      "Slower than a crew can build line": "The fire spreads rapidly through continuous crowns"
    },
    "why": "The walking-pace example is a descriptive training comparison, not a safe operational threshold. Actual rate of spread is measured and assessed for conditions."
  },
  "[\"When is the crew intended to discuss the four PACE plans?\",\"The PACE model\",\"When staying and defending infrastructure\"]": {
    "prompt": "When crews are assigned to stay and defend structures during a wildland-urban interface incident, when should they discuss their Primary, Alternate, Contingency and Emergency plans?",
    "choices": {
      "When staying and defending infrastructure": "Before committing to the assignment, and again as conditions change",
      "When arriving at the staging area": "Only after the fire has passed the structure",
      "After the fire has passed the structure": "Only after an escape route becomes unusable",
      "During the post-incident analysis meeting afterward": "Only during the post-incident review"
    },
    "why": "Discuss PACE options before committing and reassess them as conditions change. Never wait until a contingency is needed to plan it."
  },
  "[\"What does aspect affect?\",\"Topography\",\"Fuel moisture and flammability\"]": {
    "prompt": "The aspect of a slope is the direction it faces. How can differences in sun exposure from aspect directly affect wildland fuels?",
    "choices": {
      "Fuel moisture and flammability": "By changing fuel moisture and how readily fuels ignite",
      "Flame length and rate of spread": "By changing the chemical class of every fuel",
      "Wind direction and speed": "By eliminating the influence of wind",
      "The size of the safety zone needed": "By keeping all slopes at the same temperature"
    },
    "why": "Aspect influences solar exposure and drying, which can affect fuel moisture and ignition potential."
  },
  "[\"What is the heel of the fire also called?\",\"Anatomy of a wildland fire\",\"The rear of the fire\"]": {
    "prompt": "What is the rear portion of a wildland fire, opposite its advancing head, commonly called?",
    "choices": {
      "The rear of the fire": "The heel",
      "The tail of the fire": "The flank",
      "The base of the fire": "The head",
      "The origin of the fire": "A spot fire"
    },
    "why": "The heel is the rear (also called the tail in some fire-service references); these are synonyms, not separate possible answers."
  },
  "[\"Which way should your feet point in the shelter?\",\"Skill Drill 21-2 Using a Fire Shelter\",\"Toward the oncoming fire\"]": {
    "prompt": "Under NWCG fire-shelter deployment guidance, which direction should the firefighter’s feet face while lying face down inside the shelter?",
    "why": "Feet face the oncoming flames to keep the head and airway farther from the hottest end of the shelter. Follow formal shelter training; deployment is a last resort."
  },
  "[\"What does the S in S-FACTS stand for?\",\"Structure triage\",\"Safety or survival\"]": {
    "prompt": "In the S-FACTS wildland-urban interface structure-triage mnemonic taught in the course, what does S represent?"
  },
  "[\"Which four-part order concerns the firefighter's state of mind?\",\"The 10 Standard Firefighting Orders\",\"Be alert, keep calm, think clearly, act decisively\"]": {
    "prompt": "Which wording is the Standard Firefighting Order about maintaining a firefighter’s state of mind during wildland operations?"
  },
  "[\"What does the C in S-FACTS stand for?\",\"Structure triage\",\"Construction or clearance\"]": {
    "prompt": "In the S-FACTS wildland-urban interface structure-triage mnemonic taught in the course, what does C represent?"
  },
  "[\"Which fuel type has the fastest rate of spread?\",\"Fuel groups\",\"Grass\"]": {
    "prompt": "With comparable dry conditions, which of these fine, continuous fuel types often supports particularly rapid surface fire spread?",
    "why": "Dry grass is a fine fuel that can support rapid spread when continuous. Actual spread depends on wind, slope, fuel moisture and arrangement."
  },
  "[\"What do some buildings have on their exterior?\",\"Shutting off electrical service\",\"A main disconnect switch\"]": {
    "prompt": "Which device, when installed on the exterior of a building, is designed to disconnect the building’s normal electrical service?",
    "choices": {
      "A main disconnect switch": "An exterior main electrical disconnect switch",
      "A quarter-turn valve for the electrical service": "A natural gas shutoff valve",
      "A lockout tag issued by the utility company": "A utility lockout/tagout warning tag",
      "An underground vault for the main breaker box": "An underground electrical vault"
    },
    "why": "A main electrical disconnect switch is designed to interrupt the normal electrical supply downstream of the disconnect. A lockout/tagout warning tag identifies equipment that must not be operated; the tag itself does not interrupt power. Utility-side equipment or alternate power sources may still be energized. Follow department procedures and treat electrical equipment as energized until a qualified person verifies otherwise."
  },
  "[\"What should be attached to the main circuit breaker box?\",\"Shutting off electrical service\",\"A lockout tag\"]": {
    "prompt": "After electrical service has been safely isolated at the main breaker, what is used to warn others not to re-energize the equipment?",
    "choices": {
      "A lockout tag": "A lockout/tagout warning tag",
      "A pressure gauge to record the residual voltage": "A pressure gauge",
      "A length of rope so it can be reached from outside": "A length of rope",
      "A shut-off valve to prevent the service returning": "A utility shutoff valve"
    },
    "why": "A lockout/tagout warning tag communicates that equipment must not be operated. A tag does not isolate electricity or physically prevent operation; follow the applicable lockout/tagout and department procedures."
  },
  "[\"Where should the electrical shut-off take place?\",\"Shutting off electrical service\",\"At the main circuit breaker box\"]": {
    "prompt": "When incident command determines that a building’s normal electrical service must be isolated, which electrical equipment typically contains the main breaker?",
    "choices": {
      "At the main circuit breaker box": "The main electrical circuit breaker panel",
      "At the gas meter on the exterior of the structure": "The exterior natural gas meter",
      "At the underground vault beneath the street": "An underground utility vault",
      "At the fire department connection of the building": "The fire department connection (FDC)"
    },
    "why": "The main electrical breaker panel typically contains a main breaker for normal electrical service. Some buildings instead have a separate exterior disconnect. If electrical service cannot be safely isolated by authorized personnel under department procedures, incident command should request the electrical utility."
  },
  "[\"Where must the nozzle be in relation to the hose coming from the apparatus?\",\"Skill Drill 14-6: one-firefighter large handline\",\"Under it\"]": {
    "prompt": "In the one-firefighter exterior pressure-loop drill, where does the nozzle end of the hose pass relative to the incoming hose at the crossover?",
    "choices": {
      "Under it": "Under the hose coming from the apparatus",
      "Over it, so it can be reached easily": "Over the incoming hose",
      "Beside it, running parallel to it": "Parallel to the incoming hose without crossing it",
      "Behind it, away from the crossing": "Behind the crossover without passing beneath the hose"
    },
    "why": "The skill sheet calls for the nozzle end to pass beneath the incoming hose at the crossover of the pressure loop. This question is about that particular stationary drill, not every large-handline technique."
  },
  "[\"What is made with the hose in Skill Drill 14-6?\",\"Skill Drill 14-6: one-firefighter large handline\",\"A loop\"]": {
    "prompt": "During a supervised one-firefighter drill for a stationary exterior attack, what shape is formed in the large handline to help stabilize it against nozzle reaction?",
    "choices": {
      "A loop": "A pressure loop"
    },
    "why": "The drill uses a pressure loop formed in a single hose line to help stabilize the stationary handline. This is a specific supervised training technique; actual operations require appropriate staffing and department procedures."
  },
  "[\"What can be used with pump tank extinguishers?\",\"Pump tank extinguishers\",\"Antifreeze agents\"]": {
    "prompt": "Which manufacturer-approved additive can be used in a pump-tank water extinguisher to prevent the water from freezing?",
    "choices": {
      "Antifreeze agents": "Antifreeze agent",
      "Class A foam concentrate": "Class A foam concentrate",
      "Wetting agents only": "Wetting agent",
      "Alkali metal salts only": "Dry chemical powder"
    },
    "why": "Use only an antifreeze solution recommended by the extinguisher manufacturer for freeze protection. Some unapproved additives can corrode the tank or damage the pump. Class A foam and wetting agents are intended to aid fire suppression, not to serve as a substitute for manufacturer-approved antifreeze."
  },
  "[\"What runs around the ankles of the protective trousers?\",\"The structural ensemble\",\"Fluorescent or reflective stripes\"]": {
    "prompt": "Why are fluorescent or reflective bands placed near the cuffs of structural firefighting turnout pants?",
    "choices": {
      "Fluorescent or reflective stripes": "To improve firefighter visibility",
      "A set of thumb wristlets": "To hold the trouser cuffs in place",
      "A set of overlapping moisture flaps": "To form a moisture seal around the boots",
      "A row of metal fasteners": "To reinforce the trouser hems against abrasion"
    },
    "why": "The bands are high-visibility trim on the exterior of the turnout pants. They help other people see the firefighter, including when light shines on reflective material in low-light conditions. Their purpose is visibility, not moisture sealing, cuff fastening, or abrasion protection."
  },
  "[\"When is thermal radiation felt?\",\"Heat transfer\",\"Not until it strikes an object and heats the surface of the object\"]": {
    "prompt": "When does a person near a fire feel the warming effect of thermal radiation?",
    "choices": {
      "Not until it strikes an object and heats the surface of the object": "When radiant energy is absorbed by the skin and warms it",
      "Immediately as it leaves the surface of the burning fuel package": "As soon as the fire emits radiation, before it reaches the person",
      "Only once the surrounding air has been heated by it": "Only after the surrounding air becomes hot",
      "Only when the object it strikes begins to burn": "Only after the exposed material starts to burn"
    },
    "why": "A fire emits electromagnetic radiation that can travel through air or empty space. A person feels warmth when the skin absorbs radiant energy. Radiation does not require hot air or contact with the flame. PPE can absorb energy and transfer heat toward the skin."
  },
  "[\"What is thermal radiation?\",\"Heat transfer\",\"The transfer of heat through the emission of energy in the form of invisible electromagnetic waves\"]": {
    "prompt": "What is thermal radiation as a mechanism of heat transfer?",
    "choices": {
      "The transfer of heat through the emission of energy in the form of invisible electromagnetic waves": "Transfer of energy by electromagnetic waves, often infrared radiation"
    },
    "why": "Hot objects emit electromagnetic radiation. Absorbed radiation transfers energy to a receiving surface without direct contact or moving air. Much of the radiant heat from fire is infrared; thermal radiation is not exclusively invisible."
  },
  "[\"What can thermal radiation do to a firefighter?\",\"Heat transfer\",\"Overwhelm PPE and transfer to the firefighter's body\"]": {
    "prompt": "How can intense radiant heat from a fire injure a firefighter wearing structural PPE?",
    "choices": {
      "Overwhelm PPE and transfer to the firefighter's body": "Radiant heat can exceed the protection provided by the PPE and heat the firefighter’s body"
    },
    "why": "Protective clothing reduces the rate of heat transfer, but it does not eliminate it. Absorbed radiant energy can heat the clothing and eventually the skin. PPE does not make firefighters immune to intense or prolonged heat exposure."
  },
  "[\"How much water should be flowing when the static pressure is recorded?\",\"Skill drill 10-5 flow test with a Pitot gauge\",\"None\"]": {
    "prompt": "During a two-hydrant fire-flow test, what is the test discharge when the initial static pressure is measured at the residual (test) hydrant?",
    "choices": {
      "None": "No water is discharged from the test flow hydrant",
      "A steady stream from one outlet": "A steady stream from one hydrant outlet",
      "Enough to run clear": "Enough water to flush the flow hydrant clear",
      "Whatever flow the flow hydrant is discharging at the time": "The full test flow from the flow hydrant"
    },
    "why": "Static pressure is the pressure before intentional test flow begins. The capped gauge at the residual hydrant measures the initial static pressure; the residual reading is taken at that gauge while the separate flow hydrant discharges. The Pitot gauge measures pressure in the flowing stream, not the initial static pressure."
  },
  "[\"What does a flow test line plotted from the two readings show?\",\"Chapter summary\",\"The gallons per minute available at residual pressure\"]": {
    "prompt": "What does a fire-hydrant flow-test graph indicate about the available water supply?",
    "why": "Plotting the static and flowing measurements helps estimate available fire flow in gallons per minute at a specified residual pressure, commonly 20 psi in fire-flow calculations."
  },
  "[\"Where does a Pitot gauge measure the water pressure?\",\"Flow meters and Pitot gauges\",\"At the center of the water stream as it passes through an orifice\"]": {
    "prompt": "Where in the discharge stream from a fire hydrant or nozzle does a Pitot gauge measure pressure?"
  },
  "[\"What generally creates static pressure?\",\"Types of pressure\",\"Elevation pressure, pump pressure, or both\"]": {
    "prompt": "What creates static pressure in a fire-service water distribution system?"
  },
  "[\"Why is the hydrant valve opened again at the residual hydrant?\",\"Skill drill 10-5 flow test with a Pitot gauge\",\"To fill the hydrant barrel\"]": {
    "prompt": "During the two-hydrant flow test, why is the valve at the residual hydrant opened after the cap gauge is attached?"
  },
  "[\"What extra step does a Pitot gauge require?\",\"Testing hydrants\",\"The internal diameter is needed\"]": {
    "prompt": "What additional outlet measurement is required to calculate flow using a Pitot gauge during a fire-hydrant flow test?",
    "choices": {
      "The internal diameter is needed": "The inside diameter of the discharge opening"
    },
    "why": "Pitot pressure alone does not determine volume flow. The discharge opening diameter and appropriate discharge coefficient are needed for the calculation."
  },
  "[\"What is residual pressure?\",\"Types of pressure\",\"The amount of pressure that remains in a system when water is flowing out of it\"]": {
    "prompt": "In a water distribution system, what does residual pressure mean during a fire-hydrant flow test?"
  },
  "[\"What is the last step of a hydrant flow test?\",\"Skill drill 10-5 flow test with a Pitot gauge\",\"Document your findings\"]": {
    "prompt": "After taking the required pressure and flow measurements during a fire-hydrant flow test, what is the final reporting step?"
  },
  "[\"What do firefighters at the residual hydrant record while the Pitot reading is taken?\",\"Skill drill 10-5 flow test with a Pitot gauge\",\"A second pressure reading, recorded as the residual pressure\"]": {
    "prompt": "In a two-hydrant fire-flow test, what pressure is recorded at the residual hydrant while the separate flow hydrant discharges and its Pitot pressure is measured?",
    "choices": {
      "A second pressure reading, recorded as the residual pressure": "Residual pressure"
    },
    "why": "Static pressure is measured before intentional test discharge. The pressure at the test hydrant while the flow hydrant is discharging is residual pressure. Pitot pressure is measured in the discharge stream."
  },
  "[\"What is done at the flow hydrant before it is opened?\",\"Skill drill 10-5 flow test with a Pitot gauge\",\"A discharge cap is removed and the inside diameter of the orifice is measured\"]": {
    "prompt": "In the specified two-hydrant flow-test procedure, what outlet preparation is performed at the flow hydrant before it is opened?"
  },
  "[\"What are the recorded pressure readings used for?\",\"Skill drill 10-5 flow test with a Pitot gauge\",\"To calculate or look up the flow rates at 20 psi residual pressure\"]": {
    "prompt": "During a fire-hydrant flow test, what is the purpose of recording static, residual and Pitot pressure readings?"
  },
  "[\"What is a Pitot gauge used to determine?\",\"Flow meters and Pitot gauges\",\"The flow of water from a hydrant or nozzle\"]": {
    "prompt": "When measuring water discharged from a fire hydrant or nozzle, what is the purpose of a Pitot gauge?"
  },
  "[\"How does NFPA 24 define residual pressure?\",\"Types of pressure\",\"The pressure in the distribution system measured at the residual hydrant while flow readings are taken at the flow hydrants\"]": {
    "prompt": "During a two-hydrant flow test, which measurement represents residual pressure?"
  },
  "[\"What three things does a hydrant flow test require?\",\"Testing hydrants\",\"Two adjacent hydrants on the same main and elevation, a flow meter, and a cap gauge\"]": {
    "prompt": "For the textbook two-hydrant water-supply flow-test setup, which hydrants and measuring devices are used?"
  },
  "[\"Which four activity areas does this chapter cover for safety and health measures?\",\"Firefighter health and safety\",\"Training, response, fire ground operations, and fire station duties\"]": {
    "prompt": "Which four areas of firefighter activity require health and safety measures?"
  },
  "[\"What should be asked about gates that require keys or codes?\",\"Three phases\",\"Whether any gates require keys or a code to gain entry\"]": {
    "prompt": "When gathering information for an emergency response, what should a telecommunicator establish about gates at the incident location?"
  },
  "[\"What percentage loss in body weight does that water loss represent?\",\"Dehydration\",\"2 percent\"]": {
    "prompt": "A 200-pound firefighter loses approximately two US liquid quarts of water. Approximately what percentage of starting body weight is lost?",
    "why": "Two US liquid quarts of water weigh approximately 4.2 lb. For a 200 lb starting weight, 4.2 divided by 200 is about 2%. The percentage is different for firefighters of different starting weights."
  },
  "[\"In Skill Drill 15-6, what shape is the gap that is exposed?\",\"Skill Drill 15-6 adze inward\",\"Triangular\"]": {
    "prompt": "When using a Halligan tool with the adze inward to force a door, what shape is the exposed gap?"
  },
  "[\"By whom should these methods be taught?\",\"Unconventional use of tools\",\"Experienced and qualified instructors\"]": {
    "prompt": "Who should teach unconventional firefighter tool-use methods?"
  },
  "[\"Where are the four firefighters positioned on each side in that carry?\",\"Carrying ladders\",\"One at the tip and the other at the butt end\"]": {
    "prompt": "In a four-firefighter ground-ladder carry with two firefighters on each side, where are the two firefighters on each side positioned?"
  },
  "[\"Where is the butt of the ladder placed to begin this raise?\",\"Skill Drill 12-8: one-firefighter flat raise\",\"On the ground directly against the structure so both spurs contact the ground and the structure\"]": {
    "prompt": "At the start of the one-firefighter flat raise of a ground ladder, where is the ladder butt placed?"
  },
  "[\"How do the butt firefighters grip the ladder in this drill?\",\"Skill Drill 12-12: four-firefighter flat raise\",\"The same higher rung with the inside hand, and the beam with the outside hand\"]": {
    "prompt": "During a four-firefighter flat raise of an extension ladder, how do the firefighters at the butt grip the ladder?"
  },
  "[\"How do the firefighters at the tip rotate the ladder in this drill?\",\"Skill Drill 12-11: three-firefighter flat raise\",\"So the fly section is on the bottom and the butts of both beams contact the ground\"]": {
    "prompt": "During a three-firefighter flat raise of an extension ladder, how do the firefighters at the tip rotate the ladder before raising it?"
  },
  "[\"Who ties the halyard at the end of this drill?\",\"Skill Drill 12-9: two-firefighter flat raise\",\"The firefighter on the inside of the ladder\"]": {
    "prompt": "During the specified two-firefighter flat raise of an extension ladder, which firefighter ties the halyard?"
  },
  "[\"How do the firefighters pivot the ladder once it is vertical?\",\"Skill Drill 12-9: two-firefighter flat raise\",\"So the fly side is out and the firefighter on the fly side faces the structure\"]": {
    "prompt": "After the extension ladder is raised vertically during a two-firefighter flat raise, how is the ladder pivoted?"
  },
  "[\"What does a ladder belt have attached to it?\",\"Working from a ladder\",\"A carabiner clip\"]": {
    "prompt": "What attachment is found on a firefighter’s ladder belt?"
  },
  "[\"Which of these is another reason the hose bed is unloaded?\",\"Unloading the hose bed\",\"Annual testing\"]": {
    "prompt": "Why might a fire department unload hose from an apparatus hose bed for scheduled maintenance?"
  },
  "[\"What are the two options for the hose as it is drained along its length?\",\"Draining hose\",\"Laying it on the ground, or folding it back and forth over the shoulder\"]": {
    "prompt": "When draining fire hose along its length, what are two ways the drained hose can be positioned?"
  },
  "[\"Why should firefighters stay clear of the front of an entry point as it is opened?\",\"Charging the hose line\",\"Fire and superheated gases can exit violently\"]": {
    "prompt": "Before opening an entry point to a fire compartment while preparing an attack line, why should firefighters avoid standing directly in front of it?"
  },
  "[\"How high is the ladder climbed when a line will be operated from it?\",\"Operating a line from a ladder\",\"To the height at which the line will be operated\"]": {
    "prompt": "When an attack hose line will be operated from a ground ladder, how high should the firefighter climb?"
  },
  "[\"Which of these describes the ideal hose load?\",\"Loading supply hose\",\"Easy to load\"]": {
    "prompt": "Which characteristic makes a fire hose load practical to assemble?"
  },
  "[\"What is difficult about advancing charged hose lines in a building that is involved in fire?\",\"Advancing from the entry point\",\"It is difficult to advance them at all\"]": {
    "prompt": "What is a common physical challenge when advancing an already charged attack hose line through a fire-involved building?",
    "choices": {
      "It is difficult to advance them at all": "The charged line can be heavy and difficult to advance around obstacles"
    },
    "why": "A charged hose contains water, adding weight and making it less maneuverable. Corners, stairs and obstacles can complicate advancement. The original question and answer merely repeated that advancement was difficult."
  },
  "[\"Where is the hose that feeds a fire department connection connected on the engine?\",\"Standpipes\",\"To the discharge side of the pump\"]": {
    "prompt": "To which side of the fire engine pump is the hose feeding a fire department connection attached?"
  },
  "[\"What is done to the hose bed itself while it is empty?\",\"Unloading the hose bed\",\"It is cleaned\"]": {
    "prompt": "What maintenance should be performed on an apparatus hose bed while the hose has been removed?"
  },
  "[\"In Skill Drill 17-16, what keeps the victim from falling if they slip?\",\"Skill Drill 17-16 conscious victim\",\"The firefighter's legs\"]": {
    "prompt": "During a ladder rescue of a conscious victim using the specified firefighter-assisted descent technique, what part of the firefighter’s body helps support the victim if the victim slips?"
  },
  "[\"In Skill Drill 17-11, why is the material bunched that way?\",\"Skill Drill 17-11 blanket drag\",\"So the victim will lie approximately in the middle of the material\"]": {
    "prompt": "When preparing a blanket drag, why is a portion of the blanket bunched against the victim before rolling them onto it?"
  },
  "[\"What should firefighters do if, while assigned another task, they encounter a victim?\",\"Search priorities\",\"Notify the IC immediately\"]": {
    "prompt": "What should a firefighter do if they discover a victim while assigned to another fireground task?"
  },
  "[\"Which of these is a common sign of arson?\",\"Signs of arson\",\"Significant damage\"]": {
    "prompt": "Which observation may warrant further investigation for possible intentional fire-setting?",
    "why": "Significant damage alone does not establish arson. It may warrant closer examination alongside other observations; origin and cause require a qualified investigation."
  },
  "[\"What does the TIC go through when it is turned on?\",\"Skill drill 23-1 using a TIC\",\"A warm-up cycle\"]": {
    "prompt": "What does a thermal imaging camera typically perform after being switched on?"
  },
  "[\"What is kinetic energy?\",\"Energy\",\"Energy possessed by an object because of its motion\"]": {
    "prompt": "What is kinetic energy in physical science?"
  },
  "[\"What is pyrolysis?\",\"Heat transfer\",\"A process in which material is decomposed into simpler molecular compounds by the effects of heat alone\"]": {
    "prompt": "What does pyrolysis mean in fire science?"
  },
  "[\"What is a ceiling jet?\",\"Heat transfer\",\"A strong, turbulent convection current that rose to the ceiling and traveled along it\"]": {
    "prompt": "What is a ceiling jet in a compartment fire?"
  },
  "[\"What does smoke give that flames do not?\",\"Reading smoke\",\"A more complete picture of the fire characteristics and where it is going\"]": {
    "prompt": "Why is smoke observation useful when assessing a structure fire?"
  },
  "[\"What is conduction?\",\"Heat transfer\",\"Heat transfer to another body or within a body by direct contact\"]": {
    "prompt": "How is heat transferred by conduction?"
  },
  "[\"What is convection?\",\"Heat transfer\",\"Heat transfer by circulation within a medium such as a gas or a liquid\"]": {
    "prompt": "How is heat transferred by convection?"
  },
  "[\"How do smoke and gas produced by a fire move?\",\"Heat transfer\",\"By convection\"]": {
    "prompt": "What heat-transfer mechanism moves hot smoke and gases in a fire?"
  },
  "[\"What is the relationship between resistance and heat produced?\",\"Energy\",\"The greater the resistance of the material, the greater the amount of heat produced\"]": {
    "prompt": "With electric current and time held constant, what happens to resistive heating when a conductor’s resistance increases?",
    "why": "Joule heating is proportional to current squared times resistance for a fixed duration (Q = I²Rt). This conclusion assumes current is held constant; at fixed voltage the relationship differs."
  },
  "[\"What can happen to vehicles and structures next to a house fire?\",\"Heat transfer\",\"They can become exposed and ignite if not protected\"]": {
    "prompt": "How can radiant heat from a house fire affect nearby vehicles or buildings?"
  },
  "[\"In Skill Drill 16-10, what is the advantage of cutting from that location?\",\"Skill Drill 16-10 triangular cut\",\"It allows firefighters the full support of the member directly below them\"]": {
    "prompt": "During the specified triangular roof-ventilation cut, what is the structural advantage of the firefighter’s cutting position?"
  },
  "[\"What does water that quickly evaporates indicate?\",\"Using your senses\",\"A persistent hot spot\"]": {
    "prompt": "When checking for hidden heat during overhaul, what can water that evaporates rapidly indicate?"
  },
  "[\"What is pulled out from behind the wall once it is opened?\",\"Skill Drill 18-17: opening an interior wall\",\"Any insulation, such as fiberglass\"]": {
    "prompt": "During overhaul, what material may need to be removed from an opened interior wall cavity to check it for remaining fire?"
  },
  "[\"Which direction is the PIV valve stem turned to close it?\",\"Skill Drill 18-6: main post indicator valve\",\"The direction indicated on top of the valve\"]": {
    "prompt": "When closing a main post indicator valve (PIV), how is the correct direction of rotation identified?"
  },
  "[\"Which treatment methods are named in this chapter?\",\"Water treatment\",\"Chemicals and ultraviolet light\"]": {
    "prompt": "What methods may be used by a municipal water treatment system to disinfect water?"
  },
  "[\"Which three sizes of water main does the distribution system have?\",\"Chapter summary\",\"Primary feeders, secondary feeders, and distributor pipes\"]": {
    "prompt": "What three categories of water mains make up a municipal water distribution system?"
  },
  "[\"Which hydrant type has its control valve below the frost line?\",\"Chapter summary\",\"The dry barrel hydrant\"]": {
    "prompt": "Which type of fire hydrant has its main control valve below the frost line?"
  },
  "[\"Which half of water's journey does this chapter cover?\",\"Securing a water supply\",\"From the water source to the fire pumper or fire engine\"]": {
    "prompt": "What part of the water delivery path is covered by securing a fire-service water supply?"
  },
  "[\"Which security product is named in this chapter?\",\"New hydrant developments\",\"The Hydra Shield Security Cap\"]": {
    "prompt": "Which listed product is a security cap designed for fire hydrants?"
  },
  "[\"Which static sources are listed in this chapter?\",\"Rural water supplies\",\"Rivers, streams, lakes, ponds, oceans, canals, reservoirs, swimming tanks, and cisterns\"]": {
    "prompt": "Which of the following lists identifies static water sources that may be used for rural firefighting?"
  },
  "[\"How is a coupling defined in this chapter?\",\"Fire hydrants\",\"A connection device that connects lengths of hose, or a hose to a hydrant, pump, nozzle, or appliance\"]": {
    "prompt": "What is a fire hose coupling?"
  },
  "[\"How is a gate valve defined in this chapter?\",\"Dry barrel hydrants\",\"A valve firefighters attach to an outlet on a dry hydrant that can turn off the flow at that outlet\"]": {
    "prompt": "What is the function of a gate valve fitted to a fire hydrant outlet?"
  },
  "[\"On which chapter does the selection of the proper fire extinguisher build?\",\"Purpose of a fire extinguisher\",\"Chapter 5, Fire Behavior\"]": {
    "prompt": "Which area of firefighting knowledge helps a firefighter identify the appropriate class of portable extinguisher for the burning fuel?",
    "choices": {
      "Chapter 5, Fire Behavior": "Fire behavior and fuel classification",
      "Chapter 4, Building Construction": "Building construction",
      "Chapter 8, Fire Suppression": "Rope and knot selection",
      "Chapter 10, Fire Hose": "Fire hose loading"
    },
    "why": "Extinguisher selection depends on the fuel and hazards involved, not on remembering a textbook chapter number."
  },
  "[\"What does smoke consist of that lighting cannot penetrate?\",\"Portable lighting\",\"Particulates\"]": {
    "prompt": "Why can smoke limit the visibility provided by portable fireground lighting?"
  },
  "[\"Where is the single valve that controls natural gas?\",\"Gas service\",\"Outside or in the basement\"]": {
    "prompt": "Where might a building’s main natural gas shutoff valve be located?"
  },
  "[\"What becomes the working end of the rope in this knot?\",\"Skill Drill 8-10 Figure Eight on a Bight\",\"The closed end of the bight\"]": {
    "prompt": "When tying a figure-eight on a bight, which portion of the rope serves as the working end?"
  },
  "[\"What is the final step before hoisting?\",\"Skill Drill 8-21 Hoisting an Exhaust Fan or Power Tool\",\"Communicate with the firefighter above that the fan is ready to hoist\"]": {
    "prompt": "When preparing to hoist an exhaust fan or power tool by rope, what should the firefighter do immediately before the equipment is lifted?"
  },
  "[\"What must happen to an SCBA that needs repair?\",\"SCBA inspection and maintenance\",\"It must be removed from service\"]": {
    "prompt": "What should be done with an SCBA that is found to require repair during inspection?"
  },
  "[\"What must happen to a repaired ladder before it returns to service?\",\"Service testing\",\"It must undergo a service test\"]": {
    "prompt": "What is required before returning a repaired ground ladder to service?"
  },
  "[\"What should be done with hose that has not been used in 30 days?\",\"Hose care and inspection\",\"It should be unpacked, inspected, cleaned, and reloaded\"]": {
    "prompt": "Under the specified hose maintenance schedule, what should be done with fire hose that has not been used for 30 days?"
  },
  "[\"What is done with a ladder that passes inspection or is repaired at the station?\",\"Skill Drill 12-1: clean, inspect, maintain, store\",\"Return it to the apparatus or to the storage area\"]": {
    "prompt": "After a ground ladder has passed inspection or been properly repaired and cleared for service, where is it returned?"
  },
  "[\"What is done with fiberglass handles after they are cleaned?\",\"Cleaning hand tools\",\"They are inspected for damage\"]": {
    "prompt": "After cleaning a fiberglass handle on a firefighter hand tool, what should be done next?"
  },
  "[\"What is done with a defective hose after it is removed from service?\",\"Hose care and inspection\",\"It is tagged with a description of the problem and the appropriate people are notified\"]": {
    "prompt": "After defective fire hose is removed from service, how should the defect be reported and the hose identified?"
  },
  "[\"How is an anchor point described in the chapter summary?\",\"Anatomy of a wildland fire\",\"An area close to the area of origin and from which the vegetation has already burned\"]": {
    "prompt": "Which location can serve as an anchor point for constructing a wildland fireline?",
    "choices": {
      "An area close to the area of origin and from which the vegetation has already burned": "A favorable starting point with a barrier to fire spread, such as a cold burned area",
      "An area of green fuel just outside the fire perimeter": "A patch of unburned fuel with no barrier",
      "An area four times the flame length from the fire": "A fixed distance from the fire equal to four flame lengths",
      "An area along a natural fuel break": "An arbitrary point on the active fire head"
    },
    "why": "An anchor point is a favorable location, often a natural or constructed barrier or already burned cold area, where fireline construction can begin with reduced risk of being flanked. It is not limited to the point of origin."
  },
  "[\"How does the chapter review describe the fire tetrahedron?\",\"Fuel and the fire triangle\",\"The fire triangle plus combustion\"]": {
    "prompt": "What fourth component is added to the fire triangle to form the fire tetrahedron?",
    "choices": {
      "The fire triangle plus combustion": "An uninhibited chemical chain reaction",
      "The fire triangle plus pressure": "Pressure",
      "The fire triangle plus ventilation": "Ventilation",
      "The fire triangle plus smoke": "Smoke"
    },
    "why": "The fire triangle consists of heat, fuel and oxygen. Sustained flaming combustion also needs an uninhibited chemical chain reaction, the fourth element of the fire tetrahedron."
  },
  "[\"How is flash point described in the chapter review?\",\"Liquid-fuel fires\",\"The lowest temperature that a liquid or solid produces a flammable gas\"]": {
    "prompt": "For a flammable liquid, what does its flash point represent?",
    "choices": {
      "The lowest temperature that a liquid or solid produces a flammable gas": "The lowest temperature at which it gives off enough vapor to form an ignitable mixture with air"
    },
    "why": "Flash point describes the minimum liquid temperature at which sufficient vapor is present near its surface to ignite with an ignition source under the test conditions. It does not require sustained burning or autoignition."
  },
  "[\"What is flash point?\",\"Liquid-fuel fires\",\"The minimum temperature at which a liquid or solid emits vapor sufficient to form an ignitable mixture with air near its surface\"]": {
    "prompt": "What does the flash point of a flammable liquid measure?",
    "choices": {
      "The minimum temperature at which a liquid or solid emits vapor sufficient to form an ignitable mixture with air near its surface": "The minimum temperature at which a liquid gives off enough vapor to form an ignitable mixture with air near its surface"
    },
    "why": "Flash point is measured under defined test conditions. It is not the same as the fire point (sustained burning) or autoignition temperature."
  },
  "[\"How large must a safety zone be?\",\"Safety zones\",\"A minimum of four times the flame height\"]": {
    "prompt": "In a wildland-fire safety zone, what is the minimum firefighter-to-flame separation for radiant heat alone, without added effects of wind or slope?",
    "choices": {
      "A minimum of four times the flame height": "At least four times the maximum flame height"
    },
    "why": "NWCG describes this as a minimum separation from flames for radiant heat only. Wind, slope and convective heat may require much larger distances. It is not the total diameter of the zone."
  },
  "[\"How is the safety zone described in the chapter review?\",\"Safety zones\",\"An area four times the flame length from the nearest firefighter that provides refuge from the fire\"]": {
    "prompt": "For radiant heat alone in wildland firefighting, how is the minimum separation between personnel and flames described?",
    "choices": {
      "An area four times the flame length from the nearest firefighter that provides refuge from the fire": "At least four times the maximum flame height between each firefighter and the flames",
      "An area twice the flame length from the nearest firefighter": "Twice the maximum flame height between each firefighter and the flames",
      "An area four times the flame length from the fire's burning edge": "Four times the flame height as the total zone diameter",
      "An area of any size that lies within the black": "Any size if the area is already burned"
    },
    "why": "NWCG uses four times the maximum flame height for minimum radiant-heat separation; additional distance may be required due to wind, terrain or convective heat. If fire can burn around the zone, separation is needed in every direction."
  },
  "[\"In the example, how large must the safety zone in front of the fire be?\",\"Fuel groups\",\"48 ft all the way around\"]": {
    "prompt": "For a wildland fire with a maximum flame height of 12 ft, what is the minimum firefighter-to-flame separation for radiant heat alone?",
    "choices": {
      "48 ft all the way around": "48 ft of separation from flames"
    },
    "why": "Four times 12 ft is 48 ft. This is only a minimum separation distance for radiant heat alone, not a universal safety zone size. Wind and terrain can require greater separation."
  },
  "[\"In the chapter's example, how long are the flames moving rapidly in grass?\",\"Fuel groups\",\"6 ft\"]": {
    "prompt": "Which listed flame length equals 72 inches?",
    "choices": {
      "6 ft": "6 ft"
    },
    "why": "72 inches divided by 12 inches per foot equals 6 ft. The former textbook-example question lacked the necessary scenario."
  },
  "[\"In the example, what does the flame length change to in brush?\",\"Fuel groups\",\"12 ft\"]": {
    "prompt": "A wildland fire has 6-ft flames in grass; the flame length doubles in brush. What is the new flame length?",
    "why": "Doubling a 6-ft flame length yields 12 ft. Actual flame length varies with fuel, weather and terrain."
  },
  "[\"In the example, what happens when the fire moves from grass into brush?\",\"Fuel groups\",\"The ROS slows down because grass burns faster\"]": {
    "prompt": "In a scenario where grass fuels support a faster rate of spread than adjacent brush fuels, what happens to the rate of spread when the fire enters the brush?",
    "why": "In this specified scenario the rate of spread decreases. Different fuel, moisture, wind and terrain conditions may change actual fire behavior."
  },
  "[\"What is the third use of supply hose listed in the chapter?\",\"Supply hose applications\",\"To draft water from a static water source\"]": {
    "prompt": "What is a use of suitable suction supply hose when obtaining water from a pond or other static water source?"
  },
  "[\"Which diameters does the chapter give for forestry fire hose?\",\"Forestry hose\",\"Three quarter inch, 1 inch, or 1.5 inch\"]": {
    "prompt": "Which listed hose diameters are commonly associated with lightweight forestry fire hose?"
  },
  "[\"Which diameter does the chapter review give for forestry hose?\",\"Forestry hose\",\"Three quarters of an inch\"]": {
    "prompt": "Which listed small hose diameter is an example of lightweight forestry fire hose?"
  },
  "[\"Which five checks does the chapter review list for inspection?\",\"Inspection\",\"Checking the pressure gauge, verifying the tamper seal, checking for damage or leaks, confirming agent volume or weight, and inspecting hoses and nozzles\"]": {
    "prompt": "Which five checks are part of a portable fire extinguisher inspection?"
  },
  "[\"Which five foams does the chapter list?\",\"Types of foams\",\"AFFF, alcohol-resistant, fluoroprotein, protein, and high-expansion\"]": {
    "prompt": "Which listed group consists of five types of firefighting foam?"
  },
  "[\"What does the chapter say about product control situations?\",\"Product control situations\",\"Every situation is unique and must be responded to uniquely\"]": {
    "prompt": "Why must hazardous materials product-control decisions be based on an ongoing incident size-up?"
  },
  "[\"Why does the chapter compare product control to chess?\",\"Challenge of product control\",\"Each decision and action is connected to the others\"]": {
    "prompt": "Why must responders assess how one hazardous materials product-control decision may affect subsequent actions?"
  },
  "[\"Which three light hazard examples does the chapter review give?\",\"Light hazard areas\",\"Offices, churches, and classrooms\"]": {
    "prompt": "Which list contains examples of light-hazard occupancies for portable fire extinguisher placement?"
  },
  "[\"Which three extra hazard examples does the chapter review give?\",\"Extra hazard areas\",\"Repair shops, manufacturing areas, and facilities storing or handling flammable liquids\"]": {
    "prompt": "Which list contains examples of potentially extra-hazard occupancies for portable fire extinguisher placement?"
  },
  "[\"How is fire load described in the chapter summary?\",\"Fire load\",\"The total potential combustible material in that area\"]": {
    "prompt": "In building fire safety, what is the fire load of an area?"
  },
  "[\"How should the lever be squeezed according to the chapter summary?\",\"PASS\",\"Slowly\"]": {
    "prompt": "When operating a portable fire extinguisher using the PASS technique, how is the operating lever squeezed?"
  },
  "[\"How is a portable radio described in the chapter review?\",\"Portable radios\",\"A hand-held two-way radio that a firefighter can carry\"]": {
    "prompt": "What is a portable two-way radio used by a firefighter?"
  },
  "[\"How is lay defined in this chapter?\",\"Laying supply hose\",\"To arrange hose on the ground\"]": {
    "prompt": "In fire hose operations, what does it mean to lay hose?"
  },
  "[\"According to the chapter summary, what condition calls for a split hose lay?\",\"Chapter summary\",\"The water source is too far from the fire for a single supply hose\"]": {
    "prompt": "Which water-supply situation may require a split hose lay?"
  },
  "[\"What is the chapter's example of a failure caused by thermal stress?\",\"Container breach and release\",\"A boiling liquid/expanding vapor explosion\"]": {
    "prompt": "Which listed event can result from thermal stress on a pressurized container?"
  },
  "[\"What is the chapter's example of a failure caused by chemical stress?\",\"Container breach and release\",\"Polymerization\"]": {
    "prompt": "Which listed reaction is an example of chemical stress on a hazardous materials container?"
  },
  "[\"Which four exposure thresholds does the chapter name?\",\"Estimating potential harm\",\"TLVs, PEL, REL, and IDLH\"]": {
    "prompt": "Which listed occupational exposure and immediate-danger limits help assess hazards of a chemical substance?"
  },
  "[\"Which four types of decontamination does the chapter list?\",\"Decontamination\",\"Mass, technical, gross, and emergency or field-expedient\"]": {
    "prompt": "Which list identifies four types of hazardous materials decontamination?"
  },
  "[\"Which two types of live load are identified in the chapter?\",\"Live loads\",\"Impact loads and concentrated loads\"]": {
    "prompt": "Which two categories of live load can act on a building structure?"
  },
  "[\"What are the three roof shapes identified in the chapter?\",\"Roofs\",\"Pitched, curved, or flat\"]": {
    "prompt": "Which three basic roof shapes are found in building construction?"
  },
  "[\"Which example of in-use damage is given in the chapter?\",\"Inspection and maintenance\",\"A ladder being overloaded or used at a low angle during a rescue\"]": {
    "prompt": "Which example describes how a ground ladder can be damaged during use?"
  },
  "[\"In the example report, what was Engine 4 showing from Side A?\",\"Initial radio report\",\"Smoke\"]": {
    "prompt": "An engine company arrives and reports visible combustion products but no visible flames from Side A. What condition is it reporting?",
    "why": "Smoke may be visible even if fire is not visible from that side. The previous item relied on an omitted example radio report."
  },
  "[\"How is the ladder raised in this drill?\",\"Skill Drill 12-8: one-firefighter flat raise\",\"Using a hand-over-hand motion while walking toward the structure\"]": {
    "prompt": "In the one-firefighter flat raise of a ground ladder, how does the firefighter raise the ladder toward vertical?"
  },
  "[\"How is the fly section extended in this drill?\",\"Skill Drill 12-8: one-firefighter flat raise\",\"By pulling the halyard smoothly with a hand-over-hand motion\"]": {
    "prompt": "In a one-firefighter flat raise of an extension ladder, how is the fly section extended?"
  },
  "[\"What two angles may the ladder be set to in this drill?\",\"Skill Drill 12-8: one-firefighter flat raise\",\"A 75-degree climbing angle or a 60-degree rescue angle\"]": {
    "prompt": "In the specified one-firefighter ladder raise, which two approximate angles are described for climbing or rescue, depending on the evolution?"
  },
  "[\"What are the last two steps for an extension ladder in this drill?\",\"Skill Drill 12-8: one-firefighter flat raise\",\"Tie the halyard, then check that the tip and butt are positioned securely\"]": {
    "prompt": "After extending the fly section during a one-firefighter flat raise, which final two checks or securing steps are performed?"
  },
  "[\"How does the firefighter at the butt heel the ladder in this drill?\",\"Skill Drill 12-9: two-firefighter flat raise\",\"Stands on the bottom rung, crouches, grasps a higher rung with both hands, and leans backward\"]": {
    "prompt": "During a two-firefighter flat raise of a ground ladder, how does the firefighter at the butt heel it?"
  },
  "[\"How do the two outside firefighters heel the ladder in this drill?\",\"Skill Drill 12-11: three-firefighter flat raise\",\"By placing the toe or instep of their inside leg against the closest beam\"]": {
    "prompt": "During the specified three-firefighter flat raise of a ground ladder, how do the two outside firefighters heel it?"
  },
  "[\"How do the two firefighters at the butt stand in this drill?\",\"Skill Drill 12-12: four-firefighter flat raise\",\"Side by side, facing the ladder\"]": {
    "prompt": "During a four-firefighter flat raise of a ground ladder, where do the two firefighters at the butt stand?"
  },
  "[\"Which compartment fire is extinguished first?\",\"Fire in the passenger area\",\"The passenger compartment, before the engine or cargo compartments\"]": {
    "prompt": "During a conventional passenger-vehicle fire attack, once immediate rescue needs and approach hazards have been addressed, fire is present in the cabin, engine area and trunk. Which compartment is normally extinguished first?",
    "choices": {
      "The passenger compartment, before the engine or cargo compartments": "Passenger compartment",
      "The engine compartment, before the passenger area": "Engine compartment",
      "The cargo area, before the passenger compartment": "Cargo compartment",
      "Whichever compartment is nearest the apparatus": "Whichever compartment is nearest the fire apparatus"
    },
    "why": "In the standard passenger-vehicle fire training evolution, once any approach or under-vehicle fire has been controlled, the crew normally knocks down the cabin fire before moving to the engine and trunk. This is a typical sequence when those compartments are burning, not an absolute rule for every vehicle incident. Life safety, size-up, incident command, vehicle hazards and department procedures determine the actual priorities. A battery pack fire requires vehicle-specific guidance."
  },
  "[\"What is true of a fire in the passenger compartment?\",\"Fire in the passenger area\",\"It is visible and accessible\"]": {
    "prompt": "Compared with burning areas beneath a closed hood or inside a closed trunk, what is generally true of a conventional passenger-vehicle cabin fire?",
    "choices": {
      "It is visible and accessible": "It is often easier to see and access"
    },
    "why": "A cabin fire is often more visible and accessible than a fire concealed under a closed hood or in a closed trunk, but accessibility varies with vehicle design and damage."
  },
  "[\"What is the priority if a victim is present in the vehicle?\",\"Vehicle fire size-up\",\"Immediate rescue\"]": {
    "prompt": "During size-up of a burning passenger vehicle, what is the operational priority when an occupant is trapped and can be rescued at acceptable risk?",
    "choices": {
      "Immediate rescue": "Life safety and prompt rescue"
    },
    "why": "The presence of a potentially savable occupant makes life safety the priority. Rescue and suppression are coordinated by incident command, with risk-benefit assessment and crew safety."
  },
  "[\"What are the three compartments of a vehicle?\",\"Vehicle terminology\",\"The engine compartment, the passenger compartment, and the trunk\"]": {
    "prompt": "What are the three principal areas commonly considered during a conventional passenger-vehicle fire attack?",
    "choices": {
      "The engine compartment, the passenger compartment, and the trunk": "Engine compartment, passenger compartment and cargo area (trunk)"
    },
    "why": "The standard training evolution distinguishes the power/engine area, occupant seating cabin and cargo area. Actual vehicle compartment layouts vary."
  },
  "[\"How should all vehicles be approached?\",\"Attacking vehicle fires\",\"As if they are alternative-fuel vehicles\"]": {
    "prompt": "When the fuel or powertrain type of a burning vehicle is not yet confirmed, what assumption should guide initial firefighter approach?",
    "choices": {
      "As if they are alternative-fuel vehicles": "Treat it as potentially an alternative-fuel vehicle"
    },
    "why": "Do not assume gasoline or diesel propulsion based on appearance. Identify the powertrain and hazards through size-up and applicable vehicle-specific emergency response guidance."
  },
  "[\"How common are vehicle fires?\",\"Vehicle fires\",\"They are one of the most common types of fires handled by fire departments\"]": {
    "prompt": "How frequently do fire departments encounter passenger-vehicle fires?"
  },
  "[\"How are vehicle fires often regarded?\",\"Vehicle fires\",\"As an often-overlooked part of the fire problem\"]": {
    "prompt": "How have vehicle fires often been characterized in fire-service training?"
  },
  "[\"Which pressurized hazard do vehicles contain?\",\"Vehicle fires\",\"Gas-filled, pressurized cylinders and containers that may explode\"]": {
    "prompt": "Which pressurized component hazard may be present in a burning passenger vehicle?"
  },
  "[\"What do the plastics in a vehicle produce when they burn?\",\"Vehicle fires\",\"Large quantities of heat and toxic smoke\"]": {
    "prompt": "What hazards can burning plastic components of a passenger vehicle produce?"
  },
  "[\"Which petroleum products are found in vehicles?\",\"Vehicle fires\",\"Gasoline and diesel fuel, motor oil, brake fluid, and transmission fluid\"]": {
    "prompt": "Which petroleum-based fuels and fluids may be present in a conventional passenger vehicle?"
  },
  "[\"What is important to determine about a burning vehicle?\",\"Vehicle fires\",\"Whether it is a conventional or an alternative-fuel vehicle\"]": {
    "prompt": "During the initial size-up of a burning vehicle, what should firefighters determine about its propulsion system?"
  },
  "[\"What else in a conventional vehicle is listed as a hazard?\",\"Conventional vehicles\",\"Combustible materials in the vehicle\"]": {
    "prompt": "Besides fuel, electrical and battery hazards, which other materials may contribute to a conventional vehicle fire?"
  },
  "[\"In what may toxic, flammable gases be carried at an alternative-fuel vehicle fire?\",\"Alternative-fuel vehicles\",\"Smoke or steam\"]": {
    "prompt": "At an alternative-fuel vehicle fire, in what visible emissions may toxic or flammable gases be present?"
  },
  "[\"What is important for firefighters to stay current with?\",\"Alternative-fuel vehicles\",\"Best practices for mitigating the hazards\"]": {
    "prompt": "Why must firefighters maintain current knowledge of alternative-fuel vehicle hazards and response methods?"
  },
  "[\"What analysis must be performed at a vehicle fire?\",\"Vehicle fire size-up\",\"A risk-benefit analysis\"]": {
    "prompt": "During the size-up of a burning passenger vehicle, what analysis guides the decision about acceptable operational risk?"
  },
  "[\"Who attempts to rapidly remove a victim from a burning vehicle?\",\"Vehicle fire size-up\",\"One or more firefighters\"]": {
    "prompt": "When incident command assigns a safe, rapid rescue of a trapped occupant from a burning vehicle, who carries out that rescue?"
  },
  "[\"How high is the danger posed by traffic at a vehicle fire?\",\"Traffic hazards\",\"Very high\"]": {
    "prompt": "How serious can passing traffic be as a hazard at a roadside vehicle fire?"
  },
  "[\"What must be done with traffic before proceeding?\",\"Traffic hazards\",\"Slow, stop, or divert the flow of traffic\"]": {
    "prompt": "At a roadside vehicle fire, what should be done with passing traffic to establish a safe work area before crews operate?"
  },
  "[\"With whom should firefighters work to control traffic?\",\"Traffic hazards\",\"Law enforcement\"]": {
    "prompt": "Which agency should firefighters coordinate with to manage traffic at a roadside vehicle fire?"
  },
  "[\"What must be done about other motorists at an accident scene?\",\"Traffic hazards\",\"Ensure they are directed away from the scene\"]": {
    "prompt": "During a roadside vehicle fire or crash, how should approaching motorists be directed?"
  },
  "[\"What should firefighters look for during the vehicle fire size-up?\",\"Attacking vehicle fires\",\"People in the vehicle, to protect or remove them\"]": {
    "prompt": "During the initial size-up of a burning passenger vehicle, who must firefighters locate to protect life safety?"
  },
  "[\"What should be created around a burning vehicle?\",\"Attacking vehicle fires\",\"A safe perimeter\"]": {
    "prompt": "During a passenger-vehicle fire response, what protective boundary should be established around the incident?"
  },
  "[\"What size of hose line should be used on a vehicle fire?\",\"Attacking vehicle fires\",\"At least 1 1/2 in.\"]": {
    "prompt": "In the textbook conventional passenger-vehicle fire drill, what minimum attack hose diameter is specified?"
  },
  "[\"Which nozzle is used on a vehicle fire attack line?\",\"Attacking vehicle fires\",\"An adjustable fog-stream nozzle\"]": {
    "prompt": "In the specified conventional passenger-vehicle fire training evolution, what type of nozzle is used on the attack line?"
  },
  "[\"How is the stream changed as the crew approaches a burning vehicle?\",\"Attacking vehicle fires\",\"From a straight stream to a narrow fog stream\"]": {
    "prompt": "In the specified vehicle-fire training evolution, how does the nozzle stream change as the crew advances toward the burning conventional vehicle?"
  },
  "[\"From how far away should water be applied to a vehicle fire?\",\"Attacking vehicle fires\",\"From as far away as possible\"]": {
    "prompt": "In the conventional vehicle-fire attack drill, from what distance should the crew begin applying water, within effective stream reach?"
  },
  "[\"From what position should a burning vehicle be approached?\",\"Attacking vehicle fires\",\"From an uphill and upwind position\"]": {
    "prompt": "When terrain, wind and traffic conditions permit, from what relative position should firefighters approach a burning passenger vehicle?"
  },
  "[\"At what angle should a vehicle fire be approached?\",\"Attacking vehicle fires\",\"At a 45-degree angle\"]": {
    "prompt": "What approximate approach angle is taught for a conventional passenger-vehicle fire drill to avoid standing directly in front of or behind the vehicle?"
  },
  "[\"What is swept while advancing toward a burning vehicle?\",\"Attacking vehicle fires\",\"The ground and the bottom part of the vehicle\"]": {
    "prompt": "During the approach to a conventional passenger-vehicle fire in the specified training drill, which areas are swept with the hose stream?"
  },
  "[\"What should firefighters watch for while sweeping the ground?\",\"Attacking vehicle fires\",\"Leaking flammable liquids\"]": {
    "prompt": "During the approach to a burning conventional vehicle, what fire hazard should crews look for on the ground?"
  },
  "[\"How does the stream move after the ground has been swept?\",\"Attacking vehicle fires\",\"Upward through the undercarriage, changing to a fog pattern\"]": {
    "prompt": "During the specified conventional passenger-vehicle fire drill, how is the stream directed after the approach area on the ground has been swept?"
  },
  "[\"What may need to be opened to extinguish a vehicle fire?\",\"Attacking vehicle fires\",\"The hood, trunk, or doors\"]": {
    "prompt": "During suppression and overhaul of a conventional passenger-vehicle fire, which vehicle openings may need to be accessed?"
  },
  "[\"What is done if the windows are broken or a door is ajar?\",\"Fire in the passenger area\",\"Direct a stream of water in\"]": {
    "prompt": "During the conventional passenger-vehicle fire training evolution, what may the assigned attack crew do when a broken window or open door provides safe access to the burning cabin?"
  },
  "[\"What is used to break out windows if none are already open?\",\"Fire in the passenger area\",\"A striking tool\"]": {
    "prompt": "In the specified passenger-vehicle fire skill drill, what tool type may be used if window access to the burning cabin is necessary and appropriate?"
  },
  "[\"From which position should a firefighter break out vehicle windows?\",\"Fire in the passenger area\",\"Standing upwind\"]": {
    "prompt": "In the specified vehicle cabin-fire training drill, where should the firefighter position relative to the wind if breaking a vehicle window is necessary?"
  },
  "[\"Why is the nozzle changed to a wider pattern in the passenger compartment?\",\"Fire in the passenger area\",\"To cool a wider area and protect the firefighter from the heat\"]": {
    "prompt": "During the specified conventional passenger-compartment fire training evolution, why is a wider nozzle pattern used?"
  },
  "[\"Which areas need particular attention for cooling?\",\"Fire in the passenger area\",\"The steering column, the passenger-side dashboard, and areas with side curtain airbags\"]": {
    "prompt": "When cooling a conventional vehicle’s passenger compartment after fire involvement, which locations contain components or systems requiring particular attention?"
  },
  "[\"What is found in large numbers in the engine compartment?\",\"Fire in the engine compartment\",\"Elements that use petroleum products to power or lubricate them\"]": {
    "prompt": "What types of components and fluids are commonly found under the hood of an internal-combustion passenger vehicle?"
  },
  "[\"What does an engine compartment fire produce?\",\"Fire in the engine compartment\",\"A large amount of smoke\"]": {
    "prompt": "What visible product of combustion is commonly produced by a fire beneath the hood of a conventional vehicle?"
  },
  "[\"Which alternative-fuel vehicles pose additional engine compartment hazards?\",\"Fire in the engine compartment\",\"Hydrogen fuel cell, CNG, LNG, and LPG vehicles\"]": {
    "prompt": "Which compressed-gas or fuel-cell vehicle types can introduce additional hazards during engine-area fire suppression?"
  },
  "[\"Through which openings can water reach the engine compartment?\",\"Fire in the engine compartment\",\"The wheel well and the grille\"]": {
    "prompt": "In a conventional vehicle-fire training scenario, which existing openings may provide a path for water into the engine area before opening a closed hood?"
  },
  "[\"What is pulled to open the hood of a vehicle?\",\"Fire in the engine compartment\",\"The hood-release lever inside the passenger compartment\"]": {
    "prompt": "On a conventional vehicle with an accessible and functional manual hood release, which control releases the hood?"
  },
  "[\"What is often true of the hood-release lever at a vehicle fire?\",\"Fire in the engine compartment\",\"It is often damaged from fire\"]": {
    "prompt": "Why might the normal hood-release mechanism be unusable during a conventional passenger-vehicle fire?"
  },
  "[\"Where is a pry bar inserted to force a vehicle hood?\",\"Fire in the engine compartment\",\"Along the side of the hood, between the edge of the hood and the fender\"]": {
    "prompt": "In the specified conventional vehicle training procedure, at which hood seam may a firefighter use a pry bar when the normal release is unusable?"
  },
  "[\"What else can be broken out to reach the engine compartment?\",\"Fire in the engine compartment\",\"The plastic grille\"]": {
    "prompt": "In the specified conventional vehicle fire procedure, which front exterior component may provide access to the engine area if removed?"
  },
  "[\"What is the main problem with a fire in the cargo area?\",\"Fire in the cargo area\",\"The hazards in the trunk are unknown\"]": {
    "prompt": "Why should firefighters treat the contents of a burning passenger vehicle’s closed trunk as a potential unknown hazard?"
  },
  "[\"What might the trunk of an alternative-fuel vehicle contain?\",\"Fire in the cargo area\",\"A high-voltage battery or propane cylinders\"]": {
    "prompt": "Which energy-storage or fuel components may be located in the trunk of some alternative-fuel vehicles?"
  },
  "[\"What is knocked out to gain access to the trunk?\",\"Fire in the cargo area\",\"The taillight assembly on the side\"]": {
    "prompt": "In the textbook conventional vehicle-fire training example, which rear light component may be removed to gain limited access to the trunk?"
  },
  "[\"Which tool is used to force the trunk lock?\",\"Fire in the cargo area\",\"The pick of a Halligan tool\"]": {
    "prompt": "In the specific conventional vehicle training evolution, which part of a Halligan tool is used to force the trunk lock?"
  },
  "[\"How should the cargo area be approached?\",\"Fire in the cargo area\",\"Cautiously\"]": {
    "prompt": "When the trunk contents of a burning conventional passenger vehicle are unknown, how should firefighters approach the cargo area?"
  },
  "[\"How should vehicle fire overhaul be carried out?\",\"Overhauling vehicle fires\",\"Systematically and thoroughly\"]": {
    "prompt": "How should firefighters perform overhaul of a conventional passenger vehicle following fire suppression?"
  },
  "[\"What does stabilizing the scene involve?\",\"Overhauling vehicle fires\",\"Reducing, removing, or mitigating hazards\"]": {
    "prompt": "During overhaul of a vehicle fire, what does stabilizing the incident scene mean?"
  },
  "[\"What are the three steps after stabilizing the scene?\",\"Overhauling vehicle fires\",\"Identify, immobilize, and disable the vehicle\"]": {
    "prompt": "When required during conventional vehicle incident stabilization, which three actions address the vehicle and its powertrain?"
  },
  "[\"Why is the type of drive system identified?\",\"Overhauling vehicle fires\",\"To identify potential hazards\"]": {
    "prompt": "During vehicle fire overhaul, why should firefighters identify the vehicle’s propulsion system?"
  },
  "[\"What should firefighters not rely on alone to identify an alternative-fuel vehicle?\",\"Overhauling vehicle fires\",\"Badges, emblems, or labels\"]": {
    "prompt": "When identifying an alternative-fuel vehicle at an emergency scene, which external visual markers should not be relied on alone?"
  },
  "[\"Which cables should firefighters look for when identifying a vehicle?\",\"Overhauling vehicle fires\",\"High-voltage or medium and intermediate voltage electrical cables\"]": {
    "prompt": "When identifying a potentially electrified vehicle, which electrical cable types may indicate additional electrical hazards?"
  },
  "[\"Which vehicle feature indicates a high-voltage battery is present?\",\"Overhauling vehicle fires\",\"Battery vents\"]": {
    "prompt": "Which listed vehicle feature may be a clue to the presence of a high-voltage battery, rather than proof?"
  },
  "[\"Where else can information about the drive system be found?\",\"Overhauling vehicle fires\",\"On the instrument panel\"]": {
    "prompt": "In an emergency vehicle size-up, which interior display may provide information about propulsion type?"
  },
  "[\"What must be done to the scene when terminating a vehicle fire incident?\",\"Terminating a vehicle fire incident\",\"Secure it and leave it in a safe condition\"]": {
    "prompt": "During termination of a vehicle fire incident, what condition should the scene be left in after hazards are addressed and control is transferred?"
  },
  "[\"What may high-voltage batteries cause after an incident?\",\"Terminating a vehicle fire incident\",\"A delayed fire\"]": {
    "prompt": "After an incident involving an electric vehicle, what delayed hazard can a damaged or heated high-voltage battery create?"
  },
  "[\"What should crews stand by with after an electric vehicle fire?\",\"Terminating a vehicle fire incident\",\"A charged hose line\"]": {
    "prompt": "During post-suppression monitoring of an electric vehicle with possible battery reignition, what fire suppression equipment should the assigned crew have ready if directed?"
  },
  "[\"Which warning signs should firefighters watch for after an electric vehicle fire?\",\"Terminating a vehicle fire incident\",\"Smoke, sparks, fumes, or popping or gurgling sounds\"]": {
    "prompt": "During post-fire monitoring of a damaged EV lithium-ion battery, what warning signs may indicate continued battery activity or reignition?"
  },
  "[\"What happens after the crew returns to the station?\",\"Terminating a vehicle fire incident\",\"Equipment is inventoried, cleaned, serviced, and maintained\"]": {
    "prompt": "Following termination of a vehicle fire incident and return to the station, what should the crew do with used firefighting equipment?"
  },
  "[\"Where is the apparatus positioned at a vehicle fire?\",\"Skill Drill 14-14: extinguishing a vehicle fire\",\"Uphill and upwind of the fire, protecting the scene from traffic\"]": {
    "prompt": "In the conventional passenger-vehicle fire training evolution, where should the fire apparatus be positioned relative to wind, terrain and traffic when conditions permit?"
  },
  "[\"What should be observed under the car during the approach?\",\"Skill Drill 14-14: extinguishing a vehicle fire\",\"Any sign of leaking flammable liquids\"]": {
    "prompt": "During the approach to a burning passenger vehicle, what fuel-related warning sign should the crew look for beneath the vehicle?"
  },
  "[\"What must be extinguished during the approach to a vehicle fire?\",\"Skill Drill 14-14: extinguishing a vehicle fire\",\"Any fire under the vehicle\"]": {
    "prompt": "During the initial safe approach in the conventional passenger-vehicle fire drill, which fire is extinguished before attacking the three vehicle compartments?"
  },
  "[\"How is the nozzle adjusted as the crew gets closer to the vehicle?\",\"Skill Drill 14-14: extinguishing a vehicle fire\",\"To a narrow fog pattern, then widened on approach\"]": {
    "prompt": "During the specified conventional passenger-vehicle fire training drill, how is the nozzle pattern adjusted as the attack crew advances?"
  },
  "[\"Which areas of the vehicle must be overhauled?\",\"Skill Drill 14-14: extinguishing a vehicle fire\",\"The passenger compartment, the engine compartment, and the cargo area\"]": {
    "prompt": "During the conventional passenger-vehicle fire overhaul drill, which three vehicle compartments should be checked for remaining fire?"
  },
  "[\"What is done if the controls can be accessed?\",\"Skill Drill 14-15: immobilize and disable a vehicle\",\"Set the parking brake and place the vehicle in park\"]": {
    "prompt": "In the specified vehicle immobilization training drill, what should firefighters do if the parking controls are safely accessible?"
  },
  "[\"What must be determined before the cables are cut?\",\"Skill Drill 14-15: immobilize and disable a vehicle\",\"The location of the 12-volt, low-voltage battery\"]": {
    "prompt": "Under the vehicle-specific disabling procedure, which battery must firefighters locate before carrying out an authorized low-voltage cable disconnection?"
  },
  "[\"What happens to the high-voltage system in an electric-drive vehicle during a motor vehicle accident?\",\"Electric-drive vehicles\",\"It is automatically disabled\"]": {
    "prompt": "What may a crash-triggered electrical safety system on an EV be designed to do after a collision?",
    "choices": {
      "It is automatically disabled": "Disconnect portions of the high-voltage system automatically"
    },
    "why": "Some vehicles are designed to open high-voltage contactors after a qualifying crash. This does not mean the battery or all components are de-energized. Assume high-voltage hazards remain and use the model-specific emergency response guide (ERG)."
  },
  "[\"How long may it take for a disabled high-voltage system to discharge?\",\"Electric-drive vehicles\",\"Several minutes\"]": {
    "prompt": "After an EV’s high-voltage isolation procedure, what is a possible time for some stored electrical energy in disconnected components to dissipate?",
    "choices": {
      "Several minutes": "Several minutes, depending on the vehicle"
    },
    "why": "Residual energy in disconnected components can persist for a model-specific time. The traction battery itself remains an energy source. Follow the vehicle-specific ERG; elapsed time alone does not establish electrical safety."
  },
  "[\"What isolates the high-voltage system in most electric-drive vehicles?\",\"Electric-drive vehicles\",\"Disconnecting the 12-volt battery\"]": {
    "prompt": "In vehicles where the manufacturer’s emergency shutdown procedure specifies it, which low-voltage power action can help isolate external high-voltage circuits?",
    "choices": {
      "Disconnecting the 12-volt battery": "Disconnect the designated 12-volt supply as specified"
    },
    "why": "Some EV designs use low-voltage-controlled high-voltage contactors, but shutdown methods vary. The battery remains energized despite contactor isolation. Never equate low-voltage disconnection with complete removal of high-voltage hazards."
  },
  "[\"Where are the batteries of an electric-drive vehicle usually located?\",\"Electric-drive vehicles\",\"In the trunk or under the seats\"]": {
    "prompt": "Where may high-voltage traction batteries be located in electric-drive vehicles, depending on the vehicle design?",
    "choices": {
      "In the trunk or under the seats": "Under the floor, under seats or in the cargo area",
      "In the engine compartment beside the motor": "Always in the engine compartment",
      "Behind the front grille of the vehicle": "Always immediately behind the grille",
      "Inside the passenger-side dashboard": "Always inside the passenger-side dashboard"
    },
    "why": "Traction battery packaging is model-dependent. Many modern EVs use underfloor packs; some hybrids use packs under seats or in the cargo area. Identify the exact battery location using the manufacturer’s ERG."
  },
  "[\"What is true of the high-voltage cables and extraction procedures?\",\"Electric-drive vehicles\",\"They do not usually interfere with extraction\"]": {
    "prompt": "During extrication from an electric-drive vehicle, what precaution applies to high-voltage cables?",
    "choices": {
      "They do not usually interfere with extraction": "Identify and avoid high-voltage cables using the vehicle-specific emergency response guide",
      "They must always be cut before any extraction": "Always cut high-voltage cables before extrication",
      "They prevent extraction from the trunk entirely": "Assume all high-voltage cables are safe to touch after a collision",
      "They must be energized throughout the extraction": "Keep the vehicle energized throughout extrication"
    },
    "why": "High-voltage cables and components may present electrical hazards after a crash. Identify them using the model-specific emergency response guide. Do not cut or contact high-voltage cables."
  },
  "[\"What must be established when attacking an electric or hybrid vehicle fire?\",\"Suppressing electric vehicle fires\",\"A water supply\"]": {
    "prompt": "When incident command selects active cooling and suppression for an electric or hybrid vehicle fire involving its high-voltage battery, what resource is important to establish?",
    "why": "A reliable water supply may be required for extended battery cooling. The incident commander considers fire involvement, exposures, available resources and the model-specific ERG."
  },
  "[\"What do electric and hybrid vehicle fires require?\",\"Suppressing electric vehicle fires\",\"More water and a longer period of time to extinguish\"]": {
    "prompt": "Compared with a conventional engine-compartment fire, what additional resources can an electric vehicle fire involving the lithium-ion traction battery require?",
    "choices": {
      "More water and a longer period of time to extinguish": "More cooling water and a longer duration of operations"
    },
    "why": "Thermal runaway in an involved high-voltage lithium-ion pack may require substantial cooling and extended monitoring. Not every EV fire involves the battery; tactics depend on the incident and model-specific ERG."
  },
  "[\"When should water application stop at an electric vehicle fire?\",\"Suppressing electric vehicle fires\",\"Not when the flames are no longer visible, because water is applied even after that\"]": {
    "prompt": "During an actively cooled lithium-ion traction battery fire, is the disappearance of visible flames alone enough to end cooling operations?",
    "choices": {
      "Not when the flames are no longer visible, because water is applied even after that": "No; continued cooling and monitoring may be required"
    },
    "why": "Battery cells may remain hot and reignite after visible flame disappears. Cooling, monitoring, scene transfer and termination are determined by incident command, department procedures and model-specific ERG."
  },
  "[\"What can happen to batteries long after the flames are extinguished?\",\"Suppressing electric vehicle fires\",\"They can reheat and reignite\"]": {
    "prompt": "What can happen to a damaged or fire-involved EV lithium-ion battery after the visible fire has been extinguished?",
    "why": "A damaged or heated lithium-ion battery may experience delayed thermal runaway and reignition, even after visible fire has stopped. Post-fire assessment and monitoring are important."
  },
  "[\"How much water should be used on a damaged lithium-ion battery pack?\",\"Suppressing electric vehicle fires\",\"Large amounts, both to extinguish the fire and to continue cooling the vehicle\"]": {
    "prompt": "When active water cooling is prescribed for a fire-involved lithium-ion traction battery, what level of water supply may be needed?",
    "choices": {
      "Large amounts, both to extinguish the fire and to continue cooling the vehicle": "A substantial water supply for extinguishment and sustained cooling"
    },
    "why": "An actively involved battery pack may require a large amount of water to manage thermal runaway and heat. No single volume applies to all vehicles. Follow incident command, applicable department procedure and manufacturer ERG."
  },
  "[\"How is a vehicle disabled?\",\"Disabling a vehicle\",\"By turning the power off and disconnecting the 12-volt battery\"]": {
    "prompt": "For a conventional passenger vehicle whose manufacturer-approved disabling procedure specifies low-voltage battery isolation, what action disables the vehicle?",
    "choices": {
      "By turning the power off and disconnecting the 12-volt battery": "Turn off the vehicle and disconnect its designated 12-volt supply"
    },
    "why": "Vehicle disabling procedures vary. Low-voltage isolation must follow the appropriate guidance and is not proof that any high-voltage battery is de-energized."
  },
  "[\"What is cut to disable a vehicle?\",\"Disabling a vehicle\",\"The battery cables\"]": {
    "prompt": "In a conventional vehicle’s authorized low-voltage battery isolation drill, which cables are identified for disconnection or cutting if required?",
    "choices": {
      "The battery cables": "The designated 12-volt battery cables, not high-voltage cables"
    },
    "why": "Use the manufacturer-specific shutdown procedure and only trained, authorized personnel. High-voltage cables must not be cut; stored high-voltage energy may remain after shutdown."
  },
  "[\"How far should a proximity key be moved from the vehicle?\",\"Disabling a vehicle\",\"At least 16 feet\"]": {
    "prompt": "In the textbook proximity-key isolation procedure, what minimum distance is specified for moving the key away from the vehicle?",
    "why": "The textbook gives 16 ft (about 5 m). Model-specific emergency response guidance may specify a different distance; follow that guidance to reduce accidental restart risk."
  },
  "[\"How should electric-drive vehicles be towed?\",\"Terminating a vehicle fire incident\",\"Using a flatbed truck\"]": {
    "prompt": "What towing method is commonly specified for electric-drive vehicles when permitted by the manufacturer’s emergency response and towing guidance?",
    "choices": {
      "Using a flatbed truck": "A flatbed truck"
    },
    "why": "Towing and storage following a vehicle fire depend on the make, model, damage and battery condition. Follow the ERG and communicate potential reignition hazards to recovery personnel."
  },
  "[\"Why must vehicle fire overhaul be thorough?\",\"Overhauling vehicle fires\",\"Some vehicle fires are used to cover a crime\"]": {
    "prompt": "Why should firefighters preserve possible evidence while performing vehicle fire overhaul?",
    "choices": {
      "Some vehicle fires are used to cover a crime": "Some vehicle fires may be deliberately set to conceal a crime"
    },
    "why": "Overhaul must balance extinguishing remaining fire and preserving possible evidence. Do not assume a vehicle fire is criminal; origin and cause should be evaluated by qualified investigators."
  },
  "[\"On what does the way a fire is attacked depend?\",\"Specific fireground operations\",\"Where the fire is located\"]": {
    "prompt": "Two similar structure fires have comparable staffing, equipment and water supplies. One fire is in the basement and the other in the attic. Which factor explains why their access and suppression tactics may differ?",
    "choices": {
      "Where the fire is located": "The location of the fire within the structure"
    },
    "why": "Fire location affects access, egress, exposure to heat and smoke, and the flow path. Staffing, water supply, building construction, fire conditions and life safety also affect the attack decision; this scenario holds resources comparable and specifically tests fire location."
  },
  "[\"Who decides how the fire will be attacked?\",\"Fire attack strategies\",\"The first-arriving officer, during the size-up\"]": {
    "prompt": "Who initially selects the fire attack strategy during size-up at a structure fire?",
    "why": "The first-arriving officer establishes the initial strategy during size-up. Incident command continually reassesses that decision as conditions and resources change."
  },
  "[\"Is a new firefighter responsible for determining the type of fire attack?\",\"Fire attack strategies\",\"No, but they should understand the factors behind the decision\"]": {
    "prompt": "What is a new firefighter’s responsibility regarding the fire attack strategy selected by incident command?",
    "choices": {
      "No, but they should understand the factors behind the decision": "Understand the factors behind the strategy and follow the assigned plan"
    }
  },
  "[\"What must be done once the type of attack is determined?\",\"Fire attack strategies\",\"It must be clearly communicated to all responders on or en route to the scene\"]": {
    "prompt": "After incident command determines an offensive or defensive fire attack strategy, what must be done with that decision?"
  },
  "[\"Who continuously evaluates the attack decision throughout the incident?\",\"Fire attack strategies\",\"The incident commander\"]": {
    "prompt": "Who is responsible for continuously reassessing a structure-fire attack strategy as conditions change?"
  },
  "[\"When is a defensive operation used?\",\"Defensive operations\",\"When the structure is heavily involved in fire\"]": {
    "prompt": "Which fireground condition may favor a defensive strategy when size-up shows that interior operations would present unacceptable risk?",
    "choices": {
      "When the structure is heavily involved in fire": "Heavy fire involvement of the structure"
    },
    "why": "Defensive operations may be appropriate when fire involvement and structural or other hazards make an interior operation too dangerous. Fire involvement alone is not an automatic rule. Command evaluates life safety, hazards, structural stability, resources and risk."
  },
  "[\"Why is it hard to recognize a basement fire?\",\"Basement fires\",\"They spread through vertical void spaces\"]": {
    "prompt": "Why can a below-grade structure fire be difficult to identify from the visible fire conditions on upper floors?",
    "why": "Fire and hot gases can spread through vertical voids and openings, so visible flames on an upper floor may not reveal the actual fire location."
  },
  "[\"What may firefighters wrongly believe about a basement fire?\",\"Basement fires\",\"That the fire is not below them but is located where the flames are visible\"]": {
    "prompt": "When fire from a basement has extended to upper floors, what mistaken conclusion could firefighters draw from the visible flames?"
  },
  "[\"What can a thermal imager not be used for at a basement fire?\",\"Basement fires\",\"Assessing structural integrity\"]": {
    "prompt": "During basement-fire size-up, which safety determination cannot be made reliably using a thermal imaging camera alone?",
    "why": "A thermal imaging camera can assist in identifying heat patterns, but cannot establish the load-bearing condition of a floor or guarantee structural stability."
  },
  "[\"What is true of the access and egress points at a basement fire?\",\"Basement fires\",\"They are often limited\"]": {
    "prompt": "Compared with many above-grade floors, what is often true of means of access and egress at a basement fire?"
  },
  "[\"What is the effect of water applied via the interior stairs at a basement fire?\",\"Basement fires\",\"It does not cool the basement enough for firefighters to safely operate\"]": {
    "prompt": "Why should a crew not assume that applying water from the top of an interior stairway has made an involved basement safe to enter?",
    "choices": {
      "It does not cool the basement enough for firefighters to safely operate": "Water may not adequately cool the basement, and the stairway or floor may remain hazardous"
    },
    "why": "FSRI research highlights the limits of some stairway approaches in ventilation-limited or developed basement fires. Actual effectiveness depends on access, fire conditions, water delivery and the flow path. Reassess conditions rather than assuming safety."
  },
  "[\"What should be looked for if the only point of entry is an interior stairway?\",\"Basement fires\",\"Alternative openings to apply an exterior stream\"]": {
    "prompt": "During size-up of a basement fire with an interior stairway as the only known entry, what alternative access should be evaluated for water application?",
    "why": "An exterior opening at the fire level may permit water application without committing personnel above the fire. Incident command evaluates the safest and most effective option."
  },
  "[\"What happens to a basement fire once an exterior door or window is opened?\",\"Basement fires\",\"It becomes a fuel-limited fire instead of ventilation-limited and the flow path changes\"]": {
    "prompt": "How can opening an exterior door or window affect a ventilation-limited basement fire before suppression?",
    "choices": {
      "It becomes a fuel-limited fire instead of ventilation-limited and the flow path changes": "It may increase oxygen, intensify the fire and change the flow path",
      "It becomes a ventilation-limited fire and the flow path reverses": "It always reverses the flow path and makes the basement safe to enter",
      "It is immediately extinguished by the inrush of cool air": "It immediately extinguishes the fire with cool air",
      "It stops producing smoke at the exterior of the building": "It guarantees that no smoke escapes at the exterior"
    },
    "why": "Opening a compartment can supply additional oxygen and change the flow path. A ventilation-limited fire may increase in intensity; the outcome depends on conditions and is not automatically fuel-limited. Ventilation must be coordinated with suppression."
  },
  "[\"Which attack does current research advise for basement fires with limited access and egress?\",\"Basement fires\",\"A transitional attack\"]": {
    "prompt": "Which attack method involves initial exterior water application to a basement fire, followed by interior suppression when conditions and access permit?",
    "why": "A transitional attack begins with exterior water application and transitions to interior operations as conditions permit. Limited access, floor integrity, occupant needs, resources and ventilation affect whether the tactic is appropriate."
  },
  "[\"What is extremely important when attacking a basement fire?\",\"Basement fires\",\"Coordinating ventilation\"]": {
    "prompt": "During suppression of a basement fire, which activity must be coordinated with water application to manage the flow path?"
  },
  "[\"What can happen if ventilation is not coordinated at a basement fire?\",\"Basement fires\",\"The flow path can become very dangerous\"]": {
    "prompt": "What hazard can uncoordinated ventilation create during a basement fire?"
  },
  "[\"What kind of fire is an attic fire usually?\",\"Attic fire behavior\",\"Ventilation limited\"]": {
    "prompt": "What combustion limitation is common in a confined attic fire with restricted openings?"
  },
  "[\"Which attack should be used on an attic fire?\",\"Attic fire behavior\",\"A transitional attack in coordination with vertical ventilation\"]": {
    "prompt": "During an attic fire operation, which strategy involves initial exterior water application, coordinated ventilation as appropriate, and a transition to interior suppression if conditions permit?",
    "choices": {
      "A transitional attack in coordination with vertical ventilation": "A transitional attack with coordinated ventilation"
    },
    "why": "This describes the transitional attack concept. Attic access, construction, fire conditions, structural stability, life safety and command determine whether any vertical ventilation or interior operation is appropriate. No single tactic is mandatory for every attic fire."
  },
  "[\"What is the flow path for an attic fire in a house?\",\"Attic fire behavior\",\"From the soffit vents to the ridge vent, or from one gable vent to the other\"]": {
    "prompt": "In a conventionally vented house attic, which routes may form a flow path through the attic during a fire?",
    "choices": {
      "From the soffit vents to the ridge vent, or from one gable vent to the other": "From soffit vents toward ridge vents, or between gable vents"
    },
    "why": "These are possible airflow routes in a conventionally vented attic. Actual flow paths depend on openings, wind, fire conditions and construction."
  },
  "[\"What must happen after the initial attack on an attic fire?\",\"Attacking attic fires\",\"The attic is ventilated and the crew transitions to an interior direct attack\"]": {
    "prompt": "During a planned transitional attic-fire attack, what may follow initial exterior knockdown when incident command determines conditions permit?",
    "choices": {
      "The attic is ventilated and the crew transitions to an interior direct attack": "Coordinated ventilation as appropriate and transition to interior final suppression"
    },
    "why": "After initial exterior water application, conditions are reassessed before any interior transition. Ventilation and suppression must be coordinated; an unsafe interior or roof operation is not required."
  },
  "[\"What should be used during overhaul of a chimney fire?\",\"Chimney fires\",\"A thermal imager, to ensure there are no hot spots behind walls or in the attic\"]": {
    "prompt": "Which imaging device can assist firefighters in checking for concealed hot spots during chimney-fire overhaul?",
    "choices": {
      "A thermal imager, to ensure there are no hot spots behind walls or in the attic": "A thermal imaging camera"
    },
    "why": "Thermal imaging helps locate possible heat behind walls or in the attic. It cannot by itself guarantee that there is no concealed fire; follow thorough overhaul and assessment procedures."
  },
  "[\"What must be done before transmitting?\",\"Skill Drill 4-2 Using a Radio\",\"Listen to determine that the channel is clear of any other traffic\"]": {
    "prompt": "After selecting the assigned radio channel and before pressing push-to-talk for routine traffic, what should a firefighter do?"
  },
  "[\"What is important to learn about the radio?\",\"Modes of fire service communication\",\"How to operate the radio system and the SOPs\"]": {
    "prompt": "What training prepares a firefighter to communicate effectively using the department radio system?"
  },
  "[\"What is donned third?\",\"Donning and doffing PPE\",\"The coat, closing the front\"]": {
    "prompt": "In the depicted structural PPE donning sequence without SCBA, the hood, boots and trousers are already on. Which item is put on before securing the helmet and gloves?",
    "why": "This question describes a specified practice sequence, not the only possible donning order. Follow your academy or department procedure and ensure complete protection.",
    "choices": {
      "The coat, closing the front": "Protective coat, with the front secured",
      "The helmet, with the chin strap secured": "Helmet first",
      "The gloves, as the final layer": "Gloves first",
      "The hood, pulled over the head": "Remove the hood"
    }
  },
  "[\"How must donning be done?\",\"Donning and doffing PPE\",\"Properly and quickly, and in a specific order\"]": {
    "prompt": "What principle applies when donning structural firefighting PPE for an emergency response?",
    "why": "Use a practiced sequence that enables proper, prompt donning and complete protection. Follow approved procedures; speed never replaces a correct fit."
  },
  "[\"Which small tools are listed as additional personal equipment?\",\"The structural ensemble\",\"A multi-tool, cutters, wedges, webbing, screwdrivers, and a knife\"]": {
    "prompt": "Which group consists of compact personal tools that can be carried in approved turnout gear pockets?"
  },
  "[\"What is required of the two EOSTIs?\",\"SCBA components\",\"Each must operate independently and activate different senses\"]": {
    "prompt": "On an SCBA equipped with two redundant end-of-service-time indicators, how should the two warnings function?"
  },
  "[\"Which of these is listed as a cause of a face piece leak?\",\"SCBA components\",\"An improperly sized face piece\"]": {
    "prompt": "Which condition could prevent an SCBA facepiece from achieving a proper facial seal?"
  },
  "[\"What kind of screwdriver is listed as additional personal equipment?\",\"PPE and SCBA\",\"One with an interchangeable head\"]": {
    "prompt": "Which screwdriver design lets a firefighter carry different driver tips in one compact tool?"
  },
  "[\"Which of these is listed as additional personal equipment?\",\"The structural ensemble\",\"A hand light or hands-free light\"]": {
    "prompt": "Which small personal lighting device is commonly carried on structural PPE to help a firefighter see during an incident?"
  },
  "[\"What is donned fourth?\",\"Donning and doffing PPE\",\"The helmet, with the chin strap securely tightened\"]": {
    "prompt": "In a structural PPE donning practice sequence, the hood, trousers, boots and coat are secured. Which item protects the head and must have its chin strap secured?",
    "why": "A helmet helps protect the head and must be secured according to its design. The exact donning sequence can vary by department.",
    "choices": {
      "The helmet, with the chin strap securely tightened": "Helmet",
      "The gloves, covering the wrists": "Gloves",
      "The coat, closed at the front": "Protective coat",
      "The boots and the pants": "Boots"
    }
  },
  "[\"In Skill Drill 3-8, what is the first step?\",\"Skill Drill 3-8 doffing SCBA\",\"Remove the regulator from your face piece, or disconnect the low-pressure air supply hose\"]": {
    "prompt": "In a confirmed safe breathing atmosphere, when doffing the SCBA model described in the drill, what action disconnects the breathing-air supply from the facepiece?",
    "why": "Only disconnect or remove breathing protection after the atmosphere is confirmed safe and according to department and manufacturer procedures."
  },
  "[\"In Skill Drill 3-12, what is the first step?\",\"Skill Drill 3-12 changing for another\",\"Remove the regulator from the face piece, or the face piece, so the firefighter can breathe ambient air\"]": {
    "prompt": "In a confirmed safe breathing atmosphere, before transferring to another SCBA, how does the firefighter stop breathing through the SCBA being removed?",
    "why": "SCBA removal and exchange must occur in a confirmed safe atmosphere, following department and manufacturer procedures; never disconnect breathing air in an IDLH atmosphere."
  },
  "[\"What activates the PASS device?\",\"SCBA components\",\"Turning on the air supply in the SCBA\"]": {
    "prompt": "On an SCBA with a PASS device designed to activate automatically when the cylinder is opened, what triggers automatic activation?",
    "why": "Automatic PASS activation varies with the SCBA design. On the described unit, opening the cylinder activates it. Verify actual operation during inspection."
  },
  "[\"After how long without motion does a PASS device sound?\",\"SCBA components\",\"30 seconds\"]": {
    "prompt": "On a typical motion-sensing PASS device, approximately how long without detected motion may trigger the full alarm?",
    "why": "Many devices enter full alarm after about 30 seconds of motionlessness. Timing and pre-alarm behavior depend on the model; know and test your equipment."
  },
  "[\"What should be assessed about apparatus during the survey?\",\"Preincident surveys\",\"The apparatus access locations to the building\"]": {
    "prompt": "During a preincident building survey, which information helps determine where responding apparatus can approach and position?",
    "why": "Preincident planning records access routes, obstacles, turning space, apparatus positions and other site details.",
    "choices": {
      "The apparatus access locations to the building": "Locations of suitable access points and apparatus positioning areas",
      "The number of apparatus that could respond": "The date the apparatus was purchased",
      "The weight of the apparatus in the district": "The names of the apparatus manufacturers",
      "The turning radius required by the aerial apparatus at the site": "The color of the apparatus paint"
    }
  },
  "[\"Which four living room hazards are named?\",\"Inside hazards\",\"Careless use of smoking materials, fires in fireplaces, overloaded circuits, and portable heating appliances\"]": {
    "prompt": "Which combination describes common fire hazards that may be found in a residential living room?",
    "why": "Smoking materials, heat sources and electrical overloads are common residential hazards. Other hazards may also be present.",
    "choices": {
      "Careless use of smoking materials, fires in fireplaces, overloaded circuits, and portable heating appliances": "Careless smoking, fireplace hazards, overloaded circuits and portable heaters",
      "Smoking materials, candles, extension cords, and portable heaters": "Properly installed smoke alarms, exit signs, and clear walking paths",
      "Fireplaces, candles, overloaded circuits, and flammable furnishings": "Unobstructed exits, working smoke alarms and safe clearances",
      "Smoking materials, fireplaces, television sets, and area rugs": "Closed interior doors, tested alarms and an escape plan"
    }
  },
  "[\"Which two residential and lodging target hazards are named?\",\"Preincident plans\",\"Large apartment buildings and hotels\"]": {
    "prompt": "Which pair of occupancies typically presents sleeping-occupant concerns and may warrant detailed preincident planning?",
    "why": "Sleeping occupants, evacuation routes and building layout are important planning considerations. Other occupancies can also be target hazards.",
    "choices": {
      "Large apartment buildings and hotels": "Large apartment buildings and hotels",
      "Single-family homes and duplexes": "Open-air parking lots and vacant fields",
      "Dormitories and boarding houses": "Unoccupied utility sheds and outdoor storage yards",
      "Apartment buildings and condominiums": "Empty lots and standalone bus shelters"
    }
  },
  "[\"How many firefighters died in vehicle-related incidents in 2020?\",\"Causes of death and injury\",\"15\"]": {
    "prompt": "Why are apparatus responses and returns considered a firefighter safety concern?",
    "why": "Vehicle-related incidents are a recognized safety risk. Defensive driving and restraint use are important on both response and return.",
    "choices": {
      "10": "Emergency lighting prevents all crashes",
      "15": "Vehicle collisions can injure or kill firefighters and the public",
      "25": "Fire apparatus is exempt from collision risks",
      "35": "Return trips are always risk free"
    }
  },
  "[\"What should be done before moving a victim?\",\"Lifting and moving\",\"Discuss and evaluate options\"]": {
    "prompt": "During a non-emergency victim removal, command has been notified, the scene is safe and immediate life threats have been addressed. Before the team lifts the victim, what should the rescuers do together?",
    "why": "When conditions allow, agree on a safe lifting plan, evaluate equipment and route, and coordinate the team. Command communication remains important; immediate life hazards may require an emergency move without delay.",
    "choices": {
      "Discuss and evaluate options": "Discuss and evaluate the safest lifting method, equipment and route",
      "Notify the incident commander": "Lift immediately without coordinating roles",
      "Apply a cervical collar": "Choose a route only after lifting",
      "Check for additional victims": "Let each rescuer lift independently"
    }
  },
  "[\"What is the first step in conducting a fire station tour?\",\"Fire station tours\",\"Introduce yourself and explain the mission of the fire department\"]": {
    "prompt": "At the beginning of a public fire station tour, how should a firefighter welcome the visitors?"
  },
  "[\"What is essential for equipment?\",\"Equipment safety\",\"Proper maintenance\"]": {
    "prompt": "Which ongoing activity helps keep firefighting equipment safe and ready for service?",
    "why": "Equipment readiness requires inspection, maintenance and correction of deficiencies according to manufacturer and department procedures.",
    "choices": {
      "Proper maintenance": "Proper inspection and maintenance",
      "Annual replacement": "Waiting for a malfunction on scene",
      "Daily cleaning": "Using equipment without checking it",
      "Manufacturer certification": "Ignoring the manufacturer’s instructions"
    }
  },
  "[\"What should always be worn?\",\"Safety outside the workplace\",\"Your seat belt\"]": {
    "prompt": "When riding in a moving vehicle, including a fire apparatus, which occupant restraint should be worn?"
  },
  "[\"What should be done as a company to stay current?\",\"Staying current\",\"A walkthrough, identifying the information laid out in the preincident plan section\"]": {
    "prompt": "Which on-site activity allows a fire company to verify whether the building layout and access information in its preincident plan are still accurate?"
  },
  "[\"What should be done to the chamber inside a smoke alarm?\",\"Safety systems\",\"Vacuum it regularly\"]": {
    "prompt": "For a smoke alarm whose manufacturer recommends periodic vacuum cleaning, what maintenance helps remove accumulated dust from the alarm?",
    "why": "Clean alarms according to the manufacturer’s instructions; do not open a sealed chamber or introduce water."
  },
  "[\"What must be checked before opening the doors?\",\"Arriving at the scene\",\"Traffic\"]": {
    "prompt": "When an apparatus has stopped at a roadside emergency, what moving hazard should firefighters check before opening a cab door?"
  },
  "[\"How many firefighters were injured responding to or returning from incidents in 2020?\",\"Causes of death and injury\",\"4975\"]": {
    "prompt": "Which practice reduces the risk of firefighter injury during response and return travel?",
    "why": "Seat belts, defensive driving and safe apparatus procedures reduce travel injuries.",
    "choices": {
      "3975": "Assume other drivers will always yield",
      "4575": "Stand to don equipment while the vehicle moves",
      "4975": "Remain seated and properly restrained while the apparatus is moving",
      "5975": "Unbuckle before the apparatus stops"
    }
  },
  "[\"What should be reported?\",\"Safety at the incident\",\"Anything that does not match expectations\"]": {
    "prompt": "A firefighter discovers conditions substantially different from the incident action plan. What should be communicated to the supervisor or command?",
    "why": "Conditions that differ from expectations must be reported so incident command can reassess and manage hazards.",
    "choices": {
      "Anything that does not match expectations": "The unexpected conditions and relevant hazards",
      "Every change in fire conditions": "Only the original assignment, with no update",
      "The completion of each assignment": "Nothing until the incident ends",
      "Any equipment problem": "Only routine information unrelated to the change"
    }
  },
  "[\"Which two items of safety equipment are named for the response?\",\"Skill Drill 2-1 Mounting Apparatus\",\"Hearing protection and intercom systems\"]": {
    "prompt": "Which pair of cab safety systems helps protect hearing while allowing crew members to communicate on the apparatus?"
  },
  "[\"Which five occupancy types are given special consideration in a preincident plan?\",\"Occupancy considerations\",\"High-rise buildings, assembly occupancies, healthcare facilities, detention and correctional facilities, and multifamily residential\"]": {
    "prompt": "Which group includes occupancies that may need special preincident planning because of building height, crowding or occupants who cannot readily self-evacuate?",
    "why": "These occupancies pose distinct access, evacuation and life-safety challenges. Planning should reflect actual local hazards.",
    "choices": {
      "High-rise buildings, assembly occupancies, healthcare facilities, detention and correctional facilities, and multifamily residential": "High-rise, assembly, healthcare, detention and multifamily residential buildings",
      "High-rise buildings, warehouses, schools, hospitals, and hotels": "Vacant parking lots, empty fields and unoccupied sheds",
      "Assembly occupancies, healthcare facilities, schools, industrial plants, and garages": "Only single-family homes with one occupant each",
      "High-rise buildings, healthcare facilities, airports, subways, and tunnels": "Only unoccupied storage yards"
    }
  },
  "[\"What is the first step in teaching fire safety to the public?\",\"Teaching fire safety\",\"Plan the presentation\"]": {
    "prompt": "Before delivering a public fire-safety lesson, what broad preparation should the instructor complete?"
  },
  "[\"What should students be instructed to do when they hear a smoke alarm?\",\"EDITH\",\"Roll out of bed and crawl to the exit\"]": {
    "prompt": "A child wakes to a sounding smoke alarm and a usable exit route is smoky. What escape behavior should fire-safety education teach?",
    "why": "Use a safe exit route, stay low if smoke is present, close doors where practical, get outside and stay outside. If the route is blocked, use the alternate escape plan and call for help.",
    "choices": {
      "Roll out of bed and crawl to the exit": "Stay low under smoke and exit by a safe route",
      "Stand up and walk to the nearest exit": "Stand upright and investigate the fire",
      "Open the bedroom door and check the hallway": "Hide under the bed",
      "Go to the window and wait for the fire department": "Return for personal belongings"
    }
  },
  "[\"What should not be done alone?\",\"Lifting and moving\",\"Moving something that is too heavy\"]": {
    "prompt": "A firefighter needs to lift a load that exceeds their safe lifting capacity. What should they do?",
    "why": "Assess the load and your ability. Obtain assistance or suitable equipment instead of attempting an unsafe solo lift.",
    "choices": {
      "Moving something that is too heavy": "Get assistance or appropriate lifting equipment",
      "Entering a structure": "Attempt it alone with a sudden jerk",
      "Operating a power tool": "Twist at the waist while lifting",
      "Carrying a ladder": "Lift alone as quickly as possible"
    }
  },
  "[\"How do these laws vary?\",\"Emergency vehicle operation\",\"From state to state\"]": {
    "prompt": "Why must firefighters learn the emergency vehicle traffic laws of the jurisdiction where they operate?"
  },
  "[\"How many collisions involving fire department emergency vehicles did the NFPA estimate in 2020?\",\"Causes of death and injury\",\"15,675\"]": {
    "prompt": "When driving an emergency apparatus through traffic, why should a driver not rely solely on lights and sirens?",
    "why": "Warning devices request the right of way; they do not guarantee it. Drive according to law and department policy.",
    "choices": {
      "15,675": "Other motorists may not see, hear or yield to the apparatus",
      "14,675": "Lights and sirens guarantee every driver stops",
      "16,575": "Warning devices eliminate the need for defensive driving",
      "15,575": "Emergency vehicles cannot be involved in collisions"
    }
  },
  "[\"What do partners check?\",\"Teamwork\",\"Each other's PPE\"]": {
    "prompt": "During a firefighter buddy check before entry, what protective equipment should partners inspect on one another?"
  },
  "[\"What is essential for firefighter safety?\",\"Training for safety\",\"Adequate training\"]": {
    "prompt": "Which preparation directly develops a firefighter’s ability to perform emergency tasks safely before an incident occurs?",
    "why": "Training develops safe proficiency. Staffing, equipment and supervision are also essential, so the question specifically tests skill preparation.",
    "choices": {
      "Adequate training": "Regular, realistic, supervised training",
      "Adequate staffing": "Practicing unfamiliar skills for the first time at a fire",
      "Adequate equipment": "Skipping drills once certified",
      "Adequate supervision": "Working without demonstrated proficiency"
    }
  },
  "[\"Which two organizations are named as having developed programs to reduce line-of-duty deaths?\",\"Reducing deaths and injuries\",\"The International Association of Fire Chiefs and the National Fallen Firefighters Foundation\"]": {
    "prompt": "Which pair of fire-service organizations has developed national firefighter fatality-prevention initiatives, including the 16 Firefighter Life Safety Initiatives and safety campaigns?",
    "why": "National Fallen Firefighters Foundation and IAFC provide firefighter safety resources; other agencies also contribute to safety.",
    "choices": {
      "The International Association of Fire Chiefs and the National Fallen Firefighters Foundation": "IAFC and the National Fallen Firefighters Foundation",
      "The International Association of Fire Chiefs and the National Fire Protection Association": "The postal service and the transit authority",
      "The National Fallen Firefighters Foundation and OSHA": "The library association and the parks department",
      "The National Fire Protection Association and OSHA": "The weather service and the census bureau"
    }
  },
  "[\"What protection is named for riding?\",\"Riding the apparatus\",\"Hearing protection\"]": {
    "prompt": "When apparatus noise may damage hearing, which PPE protects a firefighter’s ears?"
  },
  "[\"Which five hazards are named when dismounting?\",\"Arriving at the scene\",\"Ice, snow, downed power lines, uneven terrain, and hazardous materials\"]": {
    "prompt": "Before stepping off an apparatus at an emergency scene, which group includes hazards to look for underfoot and nearby?",
    "why": "Dismounting requires awareness of traffic, terrain, wires, hazardous materials and other scene hazards.",
    "choices": {
      "Ice, snow, downed power lines, uneven terrain, and hazardous materials": "Ice, uneven surfaces, downed wires and hazardous material spills",
      "Ice, snow, downed power lines, traffic, and hazardous materials": "Only indoor furniture and wall coverings",
      "Ice, downed power lines, uneven terrain, debris, and hazardous materials": "Only apparatus paint colors and license plates",
      "Snow, downed power lines, uneven terrain, traffic, and bystanders": "Only the condition of station living quarters"
    }
  },
  "[\"What is the next step after ensuring a residence has working smoke alarms?\",\"Exit plans and extinguishers\",\"Discuss with the occupants what to do when they go off\"]": {
    "prompt": "After confirming that a home has working smoke alarms, what should a firefighter teach the occupants about responding when an alarm sounds?"
  },
  "[\"Which potential target hazards are named among healthcare occupancies?\",\"Preincident plans\",\"Hospitals and nursing homes\"]": {
    "prompt": "Which pair of facilities commonly houses patients who may need staff assistance during evacuation?",
    "why": "Healthcare occupancies may involve nonambulatory patients, specialized care, and evacuation or defend-in-place planning.",
    "choices": {
      "Hospitals and nursing homes": "Hospitals and nursing homes",
      "Hospitals and clinics": "Unoccupied storage sheds and vacant lots",
      "Nursing homes and pharmacies": "Outdoor playing fields and parking lots",
      "Hospitals and medical offices": "Public bus stops and empty garages"
    }
  },
  "[\"When should SCBA be donned?\",\"Riding the apparatus\",\"When the apparatus stops at the scene\"]": {
    "prompt": "If safe SCBA donning cannot be completed while seated and restrained in a moving apparatus, when should the firefighter finish donning it?",
    "why": "Remain seated and restrained while the apparatus moves. Follow department procedure and complete SCBA donning safely when stopped, before entering any hazardous atmosphere."
  },
  "[\"Which driving messages are named for teenagers?\",\"Catering messages\",\"Seat belt use, hands-free cell phone use, and the dangers of texting and drinking and driving\"]": {
    "prompt": "Which fire-service injury-prevention message addresses major driving risks for teen drivers?",
    "why": "Seat belts, distraction prevention and avoiding impaired driving are core safety messages. Hands-free phone use can still distract.",
    "choices": {
      "Seat belt use, hands-free cell phone use, and the dangers of texting and drinking and driving": "Wear seat belts, avoid distraction and never drive impaired",
      "Seat belt use, speed limits, and following distance": "Use a phone while driving if traffic is slow",
      "Hands-free cell phone use, night driving, and winter driving": "Drive without restraints for short trips",
      "Texting and driving, parking safety, and vehicle maintenance": "Ignore passengers and traffic laws"
    }
  },
  "[\"What is heat exhaustion?\",\"Heat-related conditions\",\"A mild form of shock that occurs when the circulatory system begins to fail\"]": {
    "prompt": "Which description best defines heat exhaustion?",
    "why": "Heat exhaustion may involve weakness, heavy sweating, thirst, dizziness, headache and nausea. Seek medical evaluation; altered mental status or suspected heat stroke is an emergency.",
    "choices": {
      "A mild form of shock that occurs when the circulatory system begins to fail": "A heat-related illness caused by excessive loss of water and salts, often through sweating",
      "A severe and sometimes fatal failure of the body's temperature regulation": "A localized freezing injury to skin and tissue",
      "The condition that occurs when the body cannot get rid of excess heat": "A condition caused by insufficient environmental heat",
      "A state in which the body's fluid losses are greater than its fluid intake over time": "An injury that only affects the skin"
    }
  },
  "[\"What should be done for an overheated firefighter?\",\"Cooling\",\"PPE should be removed as soon as possible\"]": {
    "prompt": "A firefighter in a safe rehabilitation area is showing signs of overheating. What initial measure helps release heat trapped by turnout gear?",
    "why": "Cool the firefighter promptly and assess for heat illness. Suspected heat stroke requires emergency medical care and rapid cooling.",
    "choices": {
      "PPE should be removed as soon as possible": "Remove unnecessary PPE and move to a cooler area while arranging assessment",
      "Cool water should be given immediately": "Add insulating layers",
      "The firefighter should be laid down and covered": "Return immediately to the hot zone",
      "A misting fan should be used before PPE is removed": "Keep all gear tightly closed to retain heat"
    }
  },
  "[\"Which seven indications of heat stroke are listed?\",\"Heat-related conditions\",\"Reduced or absent sweating, 105 degrees F or higher, rapid pulse, hot dry skin, headache, confusion, unconsciousness, and convulsions\"]": {
    "prompt": "Which signs in an overheated firefighter most strongly raise concern for heat stroke rather than uncomplicated heat exhaustion?",
    "why": "Heat stroke is a medical emergency. Mental status changes are a major warning sign; sweating may continue, and a specific temperature threshold is not required to initiate emergency care and rapid cooling.",
    "choices": {
      "Reduced or absent sweating, 105 degrees F or higher, rapid pulse, hot dry skin, headache, confusion, unconsciousness, and convulsions": "Altered mental status or seizures with severe overheating, whether the skin is dry or sweaty",
      "Reduced sweating, high temperature, slow pulse, cold clammy skin, headache, nausea, and unconsciousness": "Mild thirst alone with normal behavior",
      "Heavy sweating, high temperature, rapid pulse, headache, cramps, confusion, and convulsions": "Localized soreness in a finger",
      "Absent sweating, low temperature, rapid pulse, hot skin, dizziness, weakness, and fainting": "Brief sneezing in a cool room"
    }
  },
  "[\"Which two cold-related conditions are named?\",\"Cold-related conditions\",\"Hypothermia and frostbite\"]": {
    "prompt": "Which two conditions are injuries or illnesses associated with cold exposure?"
  },
  "[\"What indicates adequate hydration?\",\"Hydration\",\"Frequent urination\"]": {
    "prompt": "During incident rehabilitation, which statement about hydration is most accurate?",
    "why": "Hydration assessment considers fluid intake, symptoms and other findings; no single urine observation guarantees hydration.",
    "choices": {
      "Frequent urination": "Regular fluid intake and monitoring symptoms help maintain hydration; urine frequency alone is not proof",
      "The absence of thirst": "Thirst alone reliably rules out dehydration",
      "A steady body weight": "Dark urine always proves adequate hydration",
      "Clear skin": "No fluids are needed if the weather is cold"
    }
  },
  "[\"Which three active cooling methods are named?\",\"Cooling\",\"Engaging a misting fan, placing cool wet towels around the head and neck, and dipping the forearms in cool water\"]": {
    "prompt": "For routine active cooling in a safe firefighter rehabilitation area, which example helps remove body heat?",
    "why": "Active cooling complements rest and removal of excess PPE. Suspected heat stroke needs emergency care and rapid cooling, not routine rehab alone.",
    "choices": {
      "Engaging a misting fan, placing cool wet towels around the head and neck, and dipping the forearms in cool water": "Use a misting fan or cool wet towels as appropriate",
      "Engaging a misting fan, applying ice packs to the chest, and dipping the hands in cool water": "Add insulation and close all PPE",
      "Placing cool wet towels on the head, giving cool fluids, and removing all clothing": "Remain in direct sun with no airflow",
      "Using a misting fan, immersing the feet in cool water, and applying cold compresses": "Continue heavy work to accelerate sweating"
    }
  },
  "[\"What must be done when forcing windows at non-fire emergencies?\",\"Window systems\",\"Ensure any conscious occupants know that a window is being broken\"]": {
    "prompt": "When firefighters must break a window at a non-fire rescue and there is time to warn nearby conscious occupants, what should they do before breaking the glass?"
  },
  "[\"Where is it best to breach a stud wall?\",\"Breaching walls\",\"At a stud space not adjacent to an outlet or other obvious utility\"]": {
    "prompt": "If incident command authorizes breaching a non-load-bearing stud wall, which location minimizes an obvious utility hazard?",
    "why": "Avoid visible or suspected utilities; assess both sides and the structural conditions before any wall breach. Absence of an outlet does not guarantee that a cavity is clear."
  },
  "[\"What must be checked before cutting with a rotary saw?\",\"Rotary saw entry\",\"That the blade and fuel cap are tight\"]": {
    "prompt": "During the pre-use inspection of a fuel-powered rotary saw, which pair of items should be confirmed secure?",
    "why": "Check the condition, suitability and mounting of the blade, guard, fuel system and other components as specified by the manufacturer."
  },
  "[\"Which tools are listed as cutting tools?\",\"Forcible entry tools\",\"Flat-head or pick-head axe, bolt cutters, rotary saws, and reciprocating saws\"]": {
    "prompt": "Which group consists of forcible-entry tools primarily used for cutting rather than prying, striking or pulling?"
  },
  "[\"What is the best option for self-rescue if you are separated from your team?\",\"Self-rescue\",\"To take a normal route of egress to the exterior\"]": {
    "prompt": "A firefighter becomes separated during interior operations, declares a Mayday as required and identifies a safe, accessible normal exit. Which self-rescue option should be preferred if conditions permit?",
    "why": "Follow department Mayday and survival procedures, communicate location and conditions, conserve air and use a known safe egress when possible. Do not delay a Mayday while attempting self-rescue.",
    "choices": {
      "To take a normal route of egress to the exterior": "Use the known safe normal route to exit the structure",
      "To breach the nearest wall": "Ignore the exit to search randomly",
      "To remain in place and activate the PASS device": "Breach a wall even when a clear exit is available",
      "To search the structure until you find your team again": "Remove SCBA to move faster"
    }
  },
  "[\"Which three normal egress actions are named?\",\"Self-rescue\",\"Follow a hose line back to an open doorway, descend a ladder, or locate a window or door\"]": {
    "prompt": "During firefighter self-rescue, which group contains examples of ordinary egress paths if they are safe and accessible?",
    "why": "Normal exit paths are preferred when safe and accessible. Declare a Mayday when required; conditions dictate the best route.",
    "choices": {
      "Follow a hose line back to an open doorway, descend a ladder, or locate a window or door": "Follow a known hose line to an exit, use an accessible ladder or locate an exterior doorway",
      "Follow a hose line, descend a stairway, or locate a window": "Move farther into an unknown fire compartment and shut off breathing air",
      "Follow a search rope, descend a ladder, or locate a door": "Climb into an unassessed void and discard the radio",
      "Follow a wall, descend a ladder, or locate an exterior door": "Enter an elevator shaft or an unsupported roof opening"
    }
  },
  "[\"What below-grade location is named as an access and escape point for ladders?\",\"Non-firefighting uses\",\"A maintenance hole\"]": {
    "prompt": "Which below-grade structure opening may require a ladder for access and escape?"
  },
  "[\"What is essential when using any ladder?\",\"Ladder construction\",\"Following the manufacturer's instructions and cautions\"]": {
    "prompt": "When choosing and operating a particular ground ladder model, whose equipment-specific instructions and cautions should be followed?"
  },
  "[\"What must be done with a tool being carried down?\",\"Descending a ladder\",\"Establish a secure grip that allows good contact with the ladder\"]": {
    "prompt": "If department procedure allows carrying a tool while descending a ground ladder, how should the tool be held?",
    "why": "Maintain secure contact with the ladder and use the approved tool-carrying method. Hoist or lower equipment separately when this is safer or required."
  },
  "[\"What is essential for working with ladders?\",\"PPE and ladders\",\"Personal protective equipment\"]": {
    "prompt": "What personal safety protection should firefighters wear when handling and working with ground ladders?"
  },
  "[\"What is essential when working with ladders?\",\"Lifting ladders\",\"Teamwork\"]": {
    "prompt": "When several firefighters lift and raise a ground ladder together, what crew behavior helps coordinate the movement safely?"
  },
  "[\"What is the first step in using a ladder?\",\"Using ground ladders\",\"Selecting the best ladder for the job from those available\"]": {
    "prompt": "Before removing a ground ladder from the apparatus for an assignment, what should the crew determine?"
  },
  "[\"What should be done if hazards are identified at a placement site?\",\"Placing a ladder\",\"Try to find a different location\"]": {
    "prompt": "If size-up reveals an electrical or other unacceptable hazard at the intended ground-ladder placement site, what should the crew do?"
  },
  "[\"Which devices are named as presenting lithium-ion battery challenges?\",\"Lithium-ion batteries\",\"E-bikes and other lithium-ion operated devices\"]": {
    "prompt": "Which group of devices can contain rechargeable lithium-ion batteries and present battery-fire hazards?"
  },
  "[\"Which materials are given as examples of stacked or piled materials?\",\"Stacked or piled materials\",\"Plastics, tires, and packaging materials\"]": {
    "prompt": "Which group consists of solid combustible materials that may be stored in large stacked or piled quantities?"
  },
  "[\"What is essential for fires in large buildings?\",\"Fires in large buildings\",\"Well-organized preincident plans\"]": {
    "prompt": "Which planning resource provides firefighters advance information about access, hazards and building layout before a large-building fire?"
  },
  "[\"What should be done if a basement has no external windows or doors?\",\"Basement fires\",\"Cut a small opening in the floor above\"]": {
    "prompt": "A basement fire has no obvious exterior door or window at the fire level. What should incident command evaluate before committing firefighters above the fire?",
    "why": "Basement fires may weaken floors and create hazardous flow paths. Evaluate access and floor integrity; specialized openings are not automatic and require an appropriate command decision.",
    "choices": {
      "Cut a small opening in the floor above": "Alternative water-application access and the stability of the floor above the fire",
      "Advance a line down the interior stairway anyway": "Whether firefighters can assume the floor is safe because there is no visible flame",
      "Allow the fire to burn until the floor collapses": "How to cut the floor without assessing the structure",
      "Shut down the attack and go defensive at once": "Whether the basement should be entered regardless of conditions"
    }
  },
  "[\"What must be done with the trash after the fire is knocked down?\",\"Trash container fires\",\"Overhaul it to make sure it is completely extinguished\"]": {
    "prompt": "After the main fire in a trash container has been knocked down and conditions are safe, what process addresses remaining hot spots?"
  },
  "[\"What must be checked about the hose when advancing down a stairway?\",\"Advancing down a stairway\",\"That it does not get caught in a kink or on a friction point\"]": {
    "prompt": "When advancing an attack hose line down a stairway, which hose movement issue should the crew check for?"
  },
  "[\"What is the first step in Skill Drill 13-26?\",\"Replacing a defective section\",\"Shut down or clamp off the damaged hose line\"]": {
    "prompt": "Before disconnecting a defective attack-hose section for replacement, what must the crew coordinate with the pump operator and command?",
    "why": "An approved isolation and depressurization procedure is required before disconnecting hose. Coordinate to maintain crew protection and water supply.",
    "choices": {
      "Shut down or clamp off the damaged hose line": "Stop or isolate water flow and relieve trapped pressure before disconnecting",
      "Remove the damaged section of hose": "Disconnect the pressurized coupling",
      "Restore the water flow": "Restore water flow before removing the damaged section",
      "Mark the damaged hose as defective and report it to the officer": "Use more pump pressure to force the damaged section apart"
    }
  },
  "[\"What must be done often with the triple-layer hose load?\",\"Triple-layer hose load\",\"It must be practiced\"]": {
    "prompt": "What helps a crew become proficient at deploying a triple-layer hose load?"
  },
  "[\"What is the first priority when the command is given to advance the charged line?\",\"Charging the hose line\",\"Safety\"]": {
    "prompt": "When ordered to advance a charged attack line, which consideration takes priority over speed or convenience?"
  },
  "[\"Which two pieces of firefighting equipment are listed among search tools?\",\"Search and rescue tools\",\"Hose lines and ladders\"]": {
    "prompt": "Which two common firefighting tools help provide orientation or access and egress during a structural search?"
  },
  "[\"What must be done with any evidence found during a secondary search?\",\"Secondary search\",\"Protect it\"]": {
    "prompt": "During a secondary search, how should firefighters handle possible fire-investigation evidence that does not interfere with rescue or immediate safety?"
  },
  "[\"What should be done even if the victim can walk without assistance?\",\"Rescue techniques\",\"Still take the person's arm or use the one-person walking assist\"]": {
    "prompt": "A conscious ambulatory victim needs assistance walking out of a hazardous area, and it is safe to guide them. What technique may the firefighter use?",
    "why": "Choose rescue methods according to urgency, victim status and hazards; guide a victim when assistance is appropriate rather than assuming all ambulatory victims require the same technique.",
    "choices": {
      "Still take the person's arm or use the one-person walking assist": "Offer arm support or a one-person walking assist as appropriate",
      "Allow them to walk ahead of you toward the exit": "Send the victim into an unfamiliar route alone",
      "Direct them verbally to the nearest exterior door": "Require the victim to carry firefighting equipment",
      "Have them follow the hose line out of the building": "Leave the victim without communicating a safe exit"
    }
  },
  "[\"What is important for occupants who shelter in place?\",\"Shelter-in-place\",\"That they isolate in the room away from the fire and practice good door control\"]": {
    "prompt": "When occupants cannot safely escape a building fire and are instructed to shelter temporarily in a room, what helps reduce smoke exposure?",
    "why": "Close the door between occupants and the fire, communicate location and follow emergency instructions. Shelter-in-place is not a substitute for safe evacuation when available."
  },
  "[\"Which pair of observations is listed together for occupant information?\",\"Search and rescue size-up\",\"An overflowing mailbox and locked doors\"]": {
    "prompt": "During search-and-rescue size-up, firefighters notice an overflowing mailbox and locked doors at a house. What is the appropriate interpretation of these clues?",
    "why": "Physical clues may suggest that residents are away, but cannot establish whether anyone is inside. Report observations and follow command’s search and accountability plan.",
    "choices": {
      "An overflowing mailbox and locked doors": "They are possible occupancy clues, not proof the building is empty",
      "An open garage door and an unlocked gate": "They confirm that every resident has evacuated",
      "A lit porch light and an open front window": "They establish how many people are inside",
      "A parked bicycle and an unattended stroller": "They allow crews to cancel an assigned search without command approval"
    }
  },
  "[\"In Skill Drill 17-6, what is the first step?\",\"Skill Drill 17-6 extremity carry\",\"Two firefighters help the victim to sit up\"]": {
    "prompt": "For a planned two-person extremity carry of a suitable victim in a safe area, the victim is lying down and no spinal injury is suspected. What position is established before the carry?",
    "why": "The extremity carry is suitable only in appropriate circumstances. Victim condition, hazards, available equipment and EMS protocol determine the safest method."
  },
  "[\"Which master stream appliance is mentioned for use on trash container fires?\",\"Trash container fires\",\"The deck gun\"]": {
    "prompt": "Which apparatus-mounted master stream appliance is called a deck gun and may be considered for a large trash-container fire when conditions warrant?"
  },
  "[\"What happens if the flow of foam is interrupted?\",\"Backup foam resources\",\"The fire can destroy the foam that has already been applied\"]": {
    "prompt": "During a flammable-liquid fire attack using a foam blanket, what can happen if foam application stops before adequate coverage is established?"
  },
  "[\"What happens if risks outweigh the possibility of civilian rescue or fire control?\",\"Offensive or defensive\",\"Defensive exterior operations become the only safe option\"]": {
    "prompt": "When incident command determines an interior attack presents unacceptable risk and exterior suppression is appropriate, which strategy avoids committing crews inside?"
  },
  "[\"What must be done before attacking a fire involving power lines or transformers?\",\"Electrical fire suppression\",\"The power must be disconnected\"]": {
    "prompt": "Before treating electrical equipment such as a transformer as de-energized during a fire, what confirmation is needed?",
    "why": "Treat electrical equipment as energized until isolated and verified by qualified personnel. Maintain safe distances and follow utility and incident command procedures.",
    "choices": {
      "The power must be disconnected": "The appropriate utility or qualified personnel have verified electrical isolation",
      "The structure must be completely ventilated": "The visible flames have stopped",
      "The exposures must all be fully wetted down": "A nearby light is off",
      "The collapse zone must be cleared of debris": "A firefighter has sprayed water near the equipment"
    }
  },
  "[\"What happens if the internal pressure exceeds the strength of the container?\",\"BLEVE\",\"The container can rupture and produce a fireball\"]": {
    "prompt": "In a heated pressurized container holding a liquefied flammable gas, what can happen if pressure and weakening of the vessel cause it to fail catastrophically?",
    "why": "A boiling liquid expanding vapor explosion can occur when a vessel containing a pressurized liquid fails. A fireball is possible if a flammable release ignites, but is not required for a BLEVE.",
    "choices": {
      "The container can rupture and produce a fireball": "The vessel can rupture in a BLEVE, potentially producing a fireball if the released fuel ignites",
      "The relief valve opens wider": "The container always releases harmless vapor slowly",
      "The container slowly deflates": "The cylinder becomes permanently stronger",
      "The liquid inside freezes and expands": "The contents necessarily freeze"
    }
  },
  "[\"What should be done if the gas flow cannot be shut off?\",\"Natural gas\",\"Cool exposures, limit spread, and await gas company personnel\"]": {
    "prompt": "If a natural-gas fire cannot be safely isolated by authorized personnel, which defensive action may command direct while awaiting the gas utility?",
    "why": "Maintain safe distances, isolate the area, protect exposures from safe positions as appropriate, and coordinate with the utility. Extinguishing a flowing gas flame without stopping the leak can create an explosive atmosphere."
  },
  "[\"What is set according to the container label?\",\"Skill drill 23-4 in-line foam eductor\",\"The metering device on the eductor\"]": {
    "prompt": "On an in-line foam eductor, which control is adjusted to the foam concentrate percentage specified by the manufacturer?"
  },
  "[\"What is the first step in negative-pressure ventilation?\",\"Negative-pressure ventilation\",\"Locate the seat of the fire\"]": {
    "prompt": "Before selecting the placement and direction of a negative-pressure smoke ejector at a structure fire, what critical information must the ventilation team coordinate with command?",
    "why": "Locate the fire and coordinate ventilation with suppression. The exact procedure depends on conditions, equipment and command.",
    "choices": {
      "Locate the seat of the fire": "Fire location, flow path and the suppression plan",
      "Hang the smoke ejector in the opening": "Only the color of the smoke ejector",
      "Start the fan and check the cone of air": "Only the length of the electrical cord",
      "Open a window on the windward side": "The brand of the apparatus"
    }
  },
  "[\"What happens if the fuel is in a corner of the compartment?\",\"Stages of fire\",\"It can only entrain from two sides, so it will grow faster\"]": {
    "prompt": "Compared with a similar fuel package away from walls, why may fire growth be faster when the fuel is in a compartment corner?",
    "why": "Wall and corner effects may restrict entrainment and increase radiant heat feedback, influencing fire growth. The outcome depends on fuel and ventilation.",
    "choices": {
      "It can only entrain from two sides, so it will grow faster": "Walls restrict air entrainment and can increase heat feedback to the fuel",
      "It can entrain from four sides, so it will grow more slowly": "Corners eliminate heat transfer",
      "It cannot entrain any air and so it will not grow at all": "Corner fires cannot receive oxygen",
      "It entrains air at the same rate as a fuel in the center": "The fuel always burns more slowly in a corner"
    }
  },
  "[\"Which examples of mechanical energy producing heat are given?\",\"Energy\",\"A fan belt rubbing against a seized pulley, and vehicle tires spinning on pavement\"]": {
    "prompt": "Which pair of examples involves friction converting mechanical energy into heat?"
  },
  "[\"How is the LEL described in the chapter review?\",\"Gas-fuel fires\",\"The minimum percentage of gaseous fuel that must be present for the mixture to be flammable\"]": {
    "prompt": "What does the lower explosive limit (LEL), also called the lower flammable limit, describe for a fuel-air mixture?"
  },
  "[\"Which roof openings are named as vertical ventilation pathways?\",\"Vertical ventilation\",\"Skylights, scuttles, or monitors\"]": {
    "prompt": "Which group consists of existing roof openings that may be assessed as potential vertical ventilation points?",
    "why": "Existing roof openings may provide ventilation access if safe and appropriate; ventilation must be coordinated with fire suppression.",
    "choices": {
      "Skylights, scuttles, or monitors": "Skylights, roof scuttles and roof monitors",
      "Parapets, chimneys, or vent stacks": "Foundation footings, floor joists and basement slabs",
      "Bulkheads, dormers, or cupolas": "Interior partitions, studs and floor tiles",
      "Ridge vents, soffit vents, or gable vents": "Sills, baseboards and stair treads"
    }
  },
  "[\"Which examples of Class B fuels are given?\",\"Classes of fire\",\"Gasoline, kerosene, diesel fuel, grease, tar, lacquer, oil-based paints, and motor oil\"]": {
    "prompt": "Which group consists primarily of flammable or combustible liquid fuels associated with Class B fires?"
  },
  "[\"What happens if oxygen is introduced to a backdraft condition?\",\"Backdrafts and flashovers\",\"The fuel can ignite and explode\"]": {
    "prompt": "Why can introducing air into a hot, ventilation-limited compartment with accumulated unburned fire gases create a backdraft hazard?"
  },
  "[\"Which building element is given as an example of compressive force at work?\",\"Types of forces\",\"Walls in a house\"]": {
    "prompt": "Which example illustrates a building member primarily carrying a compressive load?",
    "why": "Compression squeezes material together; tension pulls it apart. Building members can experience multiple forces depending on their loading.",
    "choices": {
      "Walls in a house": "A load-bearing wall supporting the weight above it",
      "The horizontal leg of a triangle-shaped roof assembly spanning the structure below": "A suspended cable being pulled at both ends",
      "The junction between a second-story floor and the walls that the floor is framed into": "A beam twisting about its long axis",
      "A steel cable stretched under tension inside a reinforced concrete floor assembly": "A bolt being pulled apart"
    }
  },
  "[\"What should be done during reduced visibility on a roof?\",\"Vertical ventilation hazards\",\"Stay low and use caution\"]": {
    "prompt": "A roof ventilation crew experiences reduced visibility. What is the safest decision-making principle?",
    "why": "Poor visibility can conceal openings, edges and deck damage. Maintain crew integrity, reassess hazards, communicate and withdraw if conditions are unsafe.",
    "choices": {
      "Stay low and use caution": "Assess footing, roof integrity and egress; withdraw if safe operation cannot be maintained",
      "Switch to a hand tool instead of a saw": "Keep cutting regardless of changing conditions",
      "Withdraw from the roof immediately": "Move faster without checking the roof",
      "Call for a positive-pressure fan below": "Separate from the crew to find the edge"
    }
  },
  "[\"Which natural forces are given as examples of live loads?\",\"Types of loads\",\"Snow, wind, and rain\"]": {
    "prompt": "Which group may impose temporary or varying environmental loads on a building?",
    "why": "Permanent structural and fixed equipment weights are dead loads; snow, wind and rain are variable environmental loads. Building codes distinguish specific environmental load categories.",
    "choices": {
      "Snow, wind, and rain": "Accumulated snow, wind pressure and rainwater",
      "Gravity acting downward continuously on every component in the entire structure": "The permanent weight of the framing itself",
      "The compressive and tensile forces carried internally by the framing members": "The permanent weight of the concrete foundation",
      "Heat and the products of combustion generated inside the building during a fire": "The fixed weight of all built-in building components"
    }
  },
  "[\"What should be done frequently while working on a roof?\",\"Vertical ventilation hazards\",\"Sound and test the roof integrity\"]": {
    "prompt": "While operating on a roof as authorized by command, what ongoing action helps identify changes in the roof surface?",
    "why": "Sounding may identify surface changes but does not establish load-bearing capacity. Continuously reassess and withdraw when conditions become unsafe.",
    "choices": {
      "Sound and test the roof integrity": "Sound and assess the roof repeatedly while monitoring fire conditions and egress",
      "Report the progress of the cut to command": "Assume that one initial sounding guarantees stability",
      "Check the wind direction with a smoke indicator": "Ignore sagging and changes in the roof",
      "Rotate the crew members working the saw": "Use only the sound of the saw to judge roof strength"
    }
  },
  "[\"Which of these is listed among the example occupancy classifications?\",\"Occupancy\",\"A nursing home\"]": {
    "prompt": "Which choice describes an occupancy classification based on how a building is used, rather than a construction component?"
  },
  "[\"What is important to understand about a single building and construction types?\",\"Hybrid building construction\",\"A single building may contain more than one type of construction\"]": {
    "prompt": "Why should a firefighter not assume that every portion of a building is of the same construction type?"
  },
  "[\"Which two poisonous gases are named as present in unknown quantities?\",\"Overhaul health hazards\",\"Carbon monoxide and hydrogen cyanide\"]": {
    "prompt": "During overhaul of a structure fire, which two highly toxic combustion gases can remain present even after visible smoke has decreased?",
    "why": "Carbon monoxide and hydrogen cyanide are important respiratory hazards; use SCBA until monitoring and department procedures establish safe conditions."
  },
  "[\"Which two categories of gas detection device are named?\",\"Gas detection\",\"Single-gas detection devices and multi-gas meters\"]": {
    "prompt": "Based on the number of gases they are designed to monitor, what are the two general categories of portable gas detectors?",
    "choices": {
      "Single-gas detection devices and multi-gas meters": "Single-gas detectors and multi-gas meters",
      "Electrochemical sensors and colorimetric tubes": "Electrochemical sensors and colorimetric tubes",
      "Thermal imagers and photoionization detectors": "Thermal imagers and photoionization detectors",
      "Oxygen monitors and hydrogen cyanide alarms": "Oxygen monitors and hydrogen cyanide alarms"
    },
    "why": "Portable gas detectors are classified here by the number of gases they monitor: single-gas detectors measure one target gas, while multi-gas meters monitor multiple gases depending on their sensor configuration."
  },
  "[\"What should be done with hose nozzles when they are not in use?\",\"Preventing water damage\",\"Turn them off\"]": {
    "prompt": "During salvage after suppression, when an attack line is not actively being used and the crew has been directed to stop application, how can unnecessary water damage be reduced?"
  },
  "[\"What structural option is listed for removing water from a building?\",\"Removing water\",\"Cutting openings in exterior walls\"]": {
    "prompt": "During salvage, accumulated water cannot drain through existing safe routes. What option may be evaluated by command if structural assessment permits?",
    "why": "Use suitable existing drainage where possible and avoid unnecessary damage or structural hazards. Any new opening must be authorized and assessed.",
    "choices": {
      "Cutting openings in exterior walls": "Create a controlled exterior drainage opening where authorized",
      "Removing a section of the roof decking": "Cut a load-bearing wall without assessment",
      "Opening the ceiling of the floor below": "Remove roof decking to drain a lower floor",
      "Breaching an interior load-bearing wall": "Open every wall indiscriminately"
    }
  },
  "[\"Which two forms of ventilation are named for limiting smoke damage?\",\"Limiting smoke and heat damage\",\"Exhaust fans and natural ventilation\"]": {
    "prompt": "After suppression has been coordinated and the fire is controlled, which pair can help remove residual smoke to limit property damage when authorized?",
    "why": "Ventilation is coordinated with suppression and command to avoid worsening fire conditions; after control it may reduce smoke damage.",
    "choices": {
      "Exhaust fans and natural ventilation": "Mechanical exhaust fans and natural ventilation through appropriate openings",
      "Hydraulic ventilation and trench cuts": "Trench cuts made without assessing roof integrity",
      "Vertical ventilation and the roof hatch": "Increasing fire growth by opening compartments during uncontrolled burning",
      "Positive pressure and negative pressure": "Sealing occupants in smoke-filled rooms"
    }
  },
  "[\"What hazard is named involving void spaces during salvage?\",\"Salvage safety\",\"Becoming trapped in one\"]": {
    "prompt": "When a firefighter enters or accesses a restricted building void during salvage, which personal safety hazard must be considered?"
  },
  "[\"Which examples of potential energy are given?\",\"Energy\",\"A raised weight and a coiled spring\"]": {
    "prompt": "Which pair represents stored mechanical energy rather than energy of motion?"
  },
  "[\"What example of water hammer is given?\",\"Water hammer\",\"A water valve suddenly closed\"]": {
    "prompt": "Which action can create a water-hammer pressure surge in a flowing water supply system?"
  },
  "[\"What is important for water shuttle operations?\",\"Water shuttle operations\",\"Practice\"]": {
    "prompt": "Which crew preparation helps coordinate tanker/tender filling, travel and dumping during a water shuttle?"
  },
  "[\"Which location is given as an example of where hydrants are placed?\",\"Hydrant locations\",\"Every street intersection\"]": {
    "prompt": "In many municipal water systems, which location may be a common fire hydrant placement to improve access?",
    "why": "Hydrant spacing and locations vary with local design, water demand and the authority having jurisdiction. Intersections are common locations, not a universal requirement.",
    "choices": {
      "Every street intersection": "Near a street intersection where permitted by the local design",
      "Every driveway": "Inside an inaccessible locked basement",
      "Every block corner on one side of the street": "On the roof of every dwelling",
      "Every point where a secondary feeder meets a distributor pipe": "Only at the center of a traffic lane"
    }
  },
  "[\"Which of these are listed as water sources for a municipal system?\",\"Water sources\",\"Wells, rivers, streams, lakes, and human-made water storage facilities\"]": {
    "prompt": "Which group includes possible raw water sources or storage sources for a municipal water supply?"
  },
  "[\"In which direction is the sweep made according to the chapter summary?\",\"PASS\",\"Side to side\"]": {
    "prompt": "When using a portable extinguisher with the PASS technique, in which direction is the nozzle swept across the base of the fire?"
  },
  "[\"Which three ordinary hazard examples does the chapter review give?\",\"Ordinary hazard areas\",\"Retail stores, restaurant kitchens, and parking garages\"]": {
    "prompt": "Which example would commonly have more combustible material than a typical light-hazard office, assuming normal use?",
    "why": "Extinguisher hazard classification depends on actual combustibles, fuel quantities and fire severity, not just an occupancy name.",
    "choices": {
      "Retail stores, restaurant kitchens, and parking garages": "A retail sales floor with ordinary combustible stock",
      "Retail stores, restaurant kitchens, and auto showrooms": "A nearly empty low-fuel office",
      "Restaurant kitchens, parking garages, and research facilities": "A bare concrete parking slab with no vehicles or other fuel",
      "Retail stores, parking garages, and hotel laundry rooms": "An empty exterior walkway"
    }
  },
  "[\"How do dry powders extinguish a fire according to the agent summary?\",\"Dry-powder extinguishers\",\"They create a fire-smothering crust\"]": {
    "prompt": "How can an appropriate Class D dry-powder extinguishing agent control a combustible-metal fire?",
    "why": "Dry powder agents are metal-specific; some form a crust that limits air contact and heat transfer. Select the approved agent for the metal involved."
  },
  "[\"Which five light hazard occupancies are named on the lecture slides?\",\"Light hazard areas\",\"Offices, classrooms, churches, assembly halls, and hotel guest rooms\"]": {
    "prompt": "Which example commonly represents a light extinguisher-hazard area when combustible quantities and fire intensity are low?",
    "why": "The hazard classification depends on actual fuel loading and fire risk; an office is a common light-hazard example.",
    "choices": {
      "Offices, classrooms, churches, assembly halls, and hotel guest rooms": "An ordinary office with limited combustible contents",
      "Offices, classrooms, churches, retail stores, and hotel guest rooms": "A flammable-liquid processing area",
      "Offices, classrooms, churches, assembly halls, and hotel laundry rooms": "A high-piled combustible storage area",
      "Offices, classrooms, libraries, assembly halls, and hotel guest rooms": "A combustible-metal processing facility"
    }
  },
  "[\"What is the final step after shutting off the electricity?\",\"Skill Drill 14-11: shutting off electrical utilities\",\"Notify command that the electricity is shut off\"]": {
    "prompt": "After authorized electrical isolation has been completed, who should be informed so incident operations can be coordinated?"
  },
  "[\"What must be done before shutting off gas utilities?\",\"Skill Drill 14-10: shutting off gas utilities\",\"Don PPE including SCBA and enter the personnel accountability system\"]": {
    "prompt": "Before an authorized firefighter approaches a building gas shutoff at a hazardous fire scene, which protective and accountability requirements must be met?",
    "why": "Follow command, department, utility and safety procedures. Use appropriate PPE and SCBA for hazardous atmospheres, and maintain accountability. Do not approach when conditions are unsafe."
  },
  "[\"What is the final step after shutting off the gas?\",\"Skill Drill 14-10: shutting off gas utilities\",\"Notify command that the gas is shut off\"]": {
    "prompt": "After completing an authorized building gas shutoff, what should the firefighter report to incident command?"
  },
  "[\"Which safety system is named for electrical work?\",\"Electrical service\",\"A lock out tag out system\"]": {
    "prompt": "Which system helps prevent isolated electrical equipment from being unintentionally re-energized during servicing?"
  },
  "[\"What should be done with a transformer fire on a pole?\",\"Transformer fires\",\"Allow it to burn until the power is disconnected\"]": {
    "prompt": "A pole-mounted transformer is burning and the utility has not yet confirmed electrical isolation. Which approach protects firefighters from the electrical hazard?",
    "why": "Treat the equipment as energized; command coordinates with the utility and follows appropriate defensive procedures.",
    "choices": {
      "Allow it to burn until the power is disconnected": "Keep a safe distance, isolate the area and coordinate with the utility",
      "Apply a master stream from the ground below": "Approach and touch the pole to assess current",
      "Cut the pole down once the area is cleared": "Apply a handline directly to energized equipment from close range",
      "Cover the transformer with Class A foam": "Attempt to cut the pole down"
    }
  },
  "[\"What should be done if the electrical service cannot be shut off?\",\"Shutting off electrical service\",\"Notify the electrical utility\"]": {
    "prompt": "If firefighters cannot safely isolate a building’s electrical service, which organization should incident command request?"
  },
  "[\"Which three design features are named on the lecture slides?\",\"Wildland fire apparatus\",\"All-wheel drive, underside protection, and high road clearance\"]": {
    "prompt": "Which set of design features helps wildland apparatus travel on rough terrain?",
    "why": "Wildland apparatus may have specialized terrain and protection features; actual specifications vary.",
    "choices": {
      "All-wheel drive, underside protection, and high road clearance": "All-wheel drive, underbody protection and high ground clearance",
      "All-wheel drive, crew cabs, and high road clearance": "Low ground clearance and smooth racing tires",
      "Underside protection, high road clearance, and foam systems": "A low suspension and no protection underneath",
      "All-wheel drive, underside protection, and pump-and-roll capability": "An extended low street-only chassis"
    }
  },
  "[\"Which three fuels are named as burning in a ground cover fire?\",\"History of wildland fire management\",\"Grass, leaves, and branches\"]": {
    "prompt": "Which group contains common surface fuels in a ground-cover fire?",
    "why": "Surface fuel also includes brush, needles, litter and other combustible vegetation.",
    "choices": {
      "Grass, leaves, and branches": "Grass, fallen leaves and small branches",
      "Grass, brush, and timber": "Deep underground bedrock and gravel",
      "Leaves, needles, and duff": "Concrete pavement and steel guardrails",
      "Grass, leaves, and shallow tree roots": "Water, soil minerals and bare sand"
    }
  },
  "[\"Which two attacks are named as offensive strategies for wildland fires?\",\"Direct attack tactics\",\"The anchor, flank, tandem, and pincer attack and the flanking attack\"]": {
    "prompt": "Which wildland fire attack method starts at a secure anchor point and works along the fire’s flanks, where conditions allow?",
    "why": "Flanking from an anchor point is a direct attack tactic in appropriate conditions. Use approved wildland safety procedures and maintain escape routes and safety zones.",
    "choices": {
      "The anchor, flank, tandem, and pincer attack and the flanking attack": "Flanking attack",
      "The flanking attack and the parallel attack": "Unanchored frontal attack from the head",
      "The pincer attack and the frontal attack": "An interior structural attack",
      "The flanking attack and the backfiring attack": "Uncoordinated ignition of unburned fuel"
    }
  },
  "[\"Which four synthetic fibers are named?\",\"Synthetic fiber rope\",\"Nylon, polyester, polypropylene, and polyethylene\"]": {
    "prompt": "Which group consists only of synthetic fibers used in rope manufacturing?",
    "why": "Synthetic ropes use manufactured polymers; natural fiber ropes use plant or animal fibers. Life-safety rope selection depends on its rating and approved use.",
    "choices": {
      "Nylon, polyester, polypropylene, and polyethylene": "Nylon, polyester, polypropylene and polyethylene",
      "Nylon, polyester, polypropylene, and aramid": "Manila, cotton, hemp and sisal",
      "Nylon, polyester, polyethylene, and Kevlar": "Cotton, nylon, hemp and sisal",
      "Nylon, polypropylene, polyethylene, and Dacron polyester": "Manila, wool, hemp and silk"
    }
  },
  "[\"What should be done once a method of tying a knot is found?\",\"Knots\",\"Use it all the time\"]": {
    "prompt": "Why should firefighters practice approved knot-tying methods consistently?",
    "why": "Use knots approved for the task and inspect their correctness; consistent practice builds proficiency.",
    "choices": {
      "Use it all the time": "To develop reliable, correctly dressed and secured knots under varied conditions",
      "Practice it once a year": "So knots never need inspection",
      "Teach it to the rest of the crew": "To eliminate the need to learn different knots for different uses",
      "Record it in the rope record": "To justify using any knot for life safety"
    }
  },
  "[\"What must be done before a rope is put away?\",\"Cleaning rope\",\"It should be dried\"]": {
    "prompt": "Before placing a cleaned wet fire-service rope into storage, what moisture-related step should be completed?",
    "why": "Dry according to manufacturer instructions before storage; also inspect and document rope condition."
  },
  "[\"What is the first step?\",\"Skill Drill 8-9 Clove Hitch Around an Object\",\"Wrap the working end of the rope around the object\"]": {
    "prompt": "When tying a clove hitch around an object using the working end, what initial action starts the wrap?"
  },
  "[\"What must be done with a roof ladder's hooks before hoisting?\",\"Hoisting\",\"They should be in the retracted position\"]": {
    "prompt": "When hoisting a roof ladder before placement on a roof, how should its folding roof hooks be positioned according to the described hoisting procedure?"
  },
  "[\"What must be checked before an SCBA cylinder is refilled?\",\"SCBA inspection and maintenance\",\"The hydrostatic test date\"]": {
    "prompt": "Before refilling an SCBA air cylinder, which inspection date must be checked to confirm the cylinder is within its required periodic test interval?"
  },
  "[\"In Skill Drill 3-10, what should happen when the regulator or face piece is removed?\",\"Skill Drill 3-10 operational inspection\",\"Air should flow freely\"]": {
    "prompt": "For an SCBA operational inspection, how should the firefighter judge whether regulator airflow is functioning correctly?",
    "why": "Regulator operation differs by model; perform the specific approved operational check in a safe atmosphere.",
    "choices": {
      "Air should flow freely": "Perform the manufacturer-prescribed airflow and shutoff checks for that model",
      "Air should stop flowing immediately": "Assume that air must flow continuously from every disconnected regulator",
      "The low-air alarm should sound": "Skip checks if the cylinder gauge reads full",
      "The heads-up display should go blank": "Use a damaged facepiece to test leakage"
    }
  },
  "[\"In Skill Drill 3-11, what must be done with the ends of the high-pressure supply hose?\",\"Skill Drill 3-11 cylinder change\",\"Keep them clean\"]": {
    "prompt": "During an SCBA cylinder change in a safe area, how should the exposed high-pressure hose connections be protected from contamination?"
  },
  "[\"What should happen at the scene before PPE is doffed?\",\"Inspecting and cleaning PPE\",\"Another firefighter should spray down the protective clothing\"]": {
    "prompt": "After leaving the contaminated fire area, what gross-decontamination step may a firefighter perform before doffing contaminated structural PPE if circumstances and department procedure permit?",
    "why": "Use the department-approved exposure reduction process before doffing where practicable; do not compromise life safety or remove SCBA until safe.",
    "choices": {
      "Another firefighter should spray down the protective clothing": "Have a partner help remove surface contamination using the approved method",
      "Each item should be inspected for damage and wear": "Brush contaminated gear onto exposed skin",
      "The firefighter should rest for at least ten minutes": "Remove respiratory protection while still in a hazardous atmosphere",
      "The clothing should be allowed to dry completely": "Place contaminated PPE directly into a clean apparatus cab"
    }
  },
  "[\"According to what are all ladder components cleaned?\",\"Skill Drill 12-1: clean, inspect, maintain, store\",\"National standards and the manufacturer's recommendations\"]": {
    "prompt": "Which guidance governs the cleaning of a particular ground ladder and its components?"
  },
  "[\"What must be done with all inspections?\",\"Inspection and maintenance\",\"They should be recorded\"]": {
    "prompt": "How should completed ground-ladder inspections be documented?"
  },
  "[\"What is the final step of Skill Drill 12-1?\",\"Skill Drill 12-1: clean, inspect, maintain, store\",\"Complete the maintenance record for the ladder\"]": {
    "prompt": "After cleaning, inspecting and servicing a ground ladder, which documentation must be completed?"
  },
  "[\"What should be done with hand tools before putting them back into service?\",\"Cleaning hand tools\",\"They should be inspected for damage\"]": {
    "prompt": "After cleaning fire-service hand tools and before returning them to service, what condition check is needed?"
  },
  "[\"What must be done if any defects are found in a hose?\",\"Hose care and inspection\",\"The hose must be removed from service\"]": {
    "prompt": "If inspection reveals damage that may compromise fire hose safety, what should happen to the affected hose?"
  },
  "[\"Which mechanical damage is named in the chapter review?\",\"Hose care and inspection\",\"Abrasions and cuts\"]": {
    "prompt": "Which pair describes physical damage to the exterior jacket of a fire hose caused by rough contact or sharp edges?",
    "why": "Inspect for cuts, abrasions and other damage; remove unsafe hose from service according to department procedure.",
    "choices": {
      "Abrasions and cuts": "Abrasions and cuts",
      "Bulges and cracks": "Normal inspection markings and identification labels",
      "Kinks and twists": "Water droplets and harmless surface dust",
      "Loose couplings and worn gaskets": "Manufacturer labels and pressure ratings"
    }
  },
  "[\"What must be checked about gasoline engines after use?\",\"Cleaning power tools\",\"That they are refueled with the correct fuel\"]": {
    "prompt": "When refueling a gasoline-powered fire-service tool after it has cooled, what fuel requirement should be checked?"
  },
  "[\"Which marking tools are named?\",\"Skill drill 11-14 inspecting and marking hose\",\"Colored tape or paint, or other durable and visible marking devices\"]": {
    "prompt": "Which materials may be used to create durable, visible hose inspection or identification markings when approved?"
  },
  "[\"What should be done with fuel for ventilation equipment?\",\"Equipment maintenance\",\"Add a stabilizing agent and rotate it\"]": {
    "prompt": "How should stored fuel for gasoline-powered ventilation equipment be maintained to help keep the tools service-ready?",
    "why": "Follow storage, fuel compatibility and maintenance guidance for the equipment and department. Stabilizer use depends on manufacturer instructions.",
    "choices": {
      "Add a stabilizing agent and rotate it": "Rotate fuel and use approved stabilizer if specified by the manufacturer",
      "Drain it completely after each use": "Use any fuel regardless of age or equipment requirements",
      "Replace it only when the engine will not start": "Leave fuel in open containers",
      "Store it in the same compartment as the saw": "Mix unspecified additives into the fuel"
    }
  },
  "[\"What should be done with wet hose?\",\"Cleaning and storing hose\",\"It should be hung to dry\"]": {
    "prompt": "When fire hose that requires drying has been cleaned and is still wet, what should be done before long-term storage?",
    "why": "Dry hose using equipment and methods appropriate to the hose construction and manufacturer recommendations."
  },
  "[\"According to what is lubricant selected and applied?\",\"Skill Drill 12-1: clean, inspect, maintain, store\",\"The recommended material and the manufacturer's recommendations\"]": {
    "prompt": "When lubricating approved ground-ladder components, what determines the lubricant and application method?"
  },
  "[\"What is the final step in cleaning a hose?\",\"Skill drill 11-13 cleaning and drying hose\",\"A final rinse with water\"]": {
    "prompt": "Once approved detergent has been used to clean fire hose, what washing step removes remaining detergent before drying?"
  },
  "[\"What must be done to all metal parts after cleaning?\",\"Cleaning hand tools\",\"They must be dried\"]": {
    "prompt": "After washing metal fire-service hand tools, what moisture-control step helps prevent corrosion before storage?"
  },
  "[\"What must be done to a ladder before it is put away?\",\"Cleaning ladders\",\"Rinse and dry it\"]": {
    "prompt": "After approved cleaning of a ground ladder, what should be done before returning it to storage?"
  },
  "[\"In Skill Drill 17-17, which part of the feet stays on the rungs?\",\"Skill Drill 17-17 unconscious victim\",\"The balls of both feet\"]": {
    "prompt": "When a firefighter is carrying an unconscious victim down a ground ladder using the single-ladder rescue technique, which part of the firefighter’s feet should contact the rungs to make stepping between rungs easier?",
    "why": "In the described ladder-rescue technique, the rescuer supports the victim while descending one rung at a time. The balls of the firefighter’s feet contact the rungs for controlled foot movement. This is a specific trained technique, not a general rule for all ladder climbing or every rescue."
  },
  "[\"In Skill Drill 17-17, where does the second firefighter wait?\",\"Skill Drill 17-17 unconscious victim\",\"At the window opening\"]": {
    "prompt": "During a two-firefighter ground-ladder rescue of an unconscious victim from a window, where does the firefighter on the ladder position to receive the victim?"
  },
  "[\"In Skill Drill 17-17, how are the second firefighter's legs positioned?\",\"Skill Drill 17-17 unconscious victim\",\"One leg straight and the other horizontal to the ground with the knee at 90 degrees\"]": {
    "prompt": "In the specified ground-ladder rescue of an unconscious victim, how are the receiving firefighter’s legs positioned before supporting the victim?"
  },
  "[\"In Skill Drill 17-17, how is the victim passed onto the ladder?\",\"Skill Drill 17-17 unconscious victim\",\"With the victim's back toward the ladder\"]": {
    "prompt": "When transferring an unconscious adult from a window to the receiving firefighter on a ground ladder in the described rescue technique, which way does the victim face?",
    "why": "The victim’s back is toward the ladder in this particular assisted rescue technique; other rescue configurations differ."
  },
  "[\"In Skill Drill 17-17, how is the victim's weight handled during the descent?\",\"Skill Drill 17-17 unconscious victim\",\"It is transferred from one leg to the other\"]": {
    "prompt": "As the firefighter descends the ground ladder supporting an unconscious victim across a leg, how is the victim’s weight shifted between ladder steps?"
  },
  "[\"In Skill Drill 17-17, what else can be done with the victim's arms?\",\"Skill Drill 17-17 unconscious victim\",\"They can be secured around the firefighter's neck\"]": {
    "prompt": "In the described ground-ladder rescue of an unconscious victim, what optional position for the victim’s arms is described to prevent them from dangling?",
    "why": "This describes one trained technique, not a universal rule. Use the approved rescue method and avoid compromising either person’s airway, balance or safety."
  },
  "[\"In Skill Drill 17-17, where are the firefighter's arms positioned?\",\"Skill Drill 17-17 unconscious victim\",\"Under the victim's arms, holding on to the rungs\"]": {
    "prompt": "While supporting an unconscious victim during the specified single-ground-ladder rescue, how does the descending firefighter position their arms?"
  },
  "[\"In Skill Drill 17-16, how many rungs does the second firefighter leave available?\",\"Skill Drill 17-16 conscious victim\",\"At least one\"]": {
    "prompt": "When guiding a conscious victim from a window onto a ground ladder, how many rungs should the firefighter on the ladder leave available for the victim’s initial footing?"
  },
  "[\"In Skill Drill 17-16, how can the firefighter take control of the victim at any time?\",\"Skill Drill 17-16 conscious victim\",\"By leaning in toward the ladder and squeezing the victim against it\"]": {
    "prompt": "While assisting a conscious victim down a ground ladder, how can the firefighter use their position on the ladder to help control the victim if needed?"
  },
  "[\"In Skill Drill 17-16, what does the first firefighter do?\",\"Skill Drill 17-16 conscious victim\",\"Climbs the ladder, makes contact with the victim, and climbs inside the window to assist\"]": {
    "prompt": "During a two-firefighter rescue of a conscious victim from a window using a ground ladder, what is the role of the first firefighter who reaches the victim?"
  },
  "[\"In Skill Drill 17-16, how does the second firefighter position around the victim?\",\"Skill Drill 17-16 conscious victim\",\"Forms a semi-circle around the victim, with both hands on the beams\"]": {
    "prompt": "During an assisted ground-ladder descent of a conscious victim, how does the firefighter descending behind the victim position their body and hands?"
  },
  "[\"In Skill Drill 17-16, why should contact be made as soon as possible?\",\"Skill Drill 17-16 conscious victim\",\"To calm the victim and encourage them to stay at the window until the rescue can be performed\"]": {
    "prompt": "Why should firefighters establish verbal contact promptly with a conscious victim awaiting rescue at an upper-story window?"
  },
  "[\"In Skill Drill 17-16, where is the tip of the ladder placed?\",\"Skill Drill 17-16 conscious victim\",\"Just below the windowsill\"]": {
    "prompt": "When positioning a ground ladder to assist a conscious victim out through a window, where is the ladder tip placed relative to the windowsill in the specified rescue technique?"
  },
  "[\"In Skill Drill 17-16, where does the firefighter stay in relation to the victim?\",\"Skill Drill 17-16 conscious victim\",\"Always one rung below the victim\"]": {
    "prompt": "In the specified ladder-rescue technique, where does the assisting firefighter remain relative to the conscious victim while descending?"
  },
  "[\"In Skill Drill 17-16, at what angle is the ladder placed?\",\"Skill Drill 17-16 conscious victim\",\"The 60-degree rescue angle\"]": {
    "prompt": "In the academy’s specified ground-ladder window-rescue drill for a conscious victim, what rescue angle is used?",
    "why": "The referenced drill uses a 60-degree rescue angle. Other ladder operations may use a different angle; follow your academy, department and manufacturer guidance."
  },
  "[\"In Skill Drill 15-10, what manipulates the latch?\",\"Skill Drill 15-10 mortise lock\",\"A bent-end key tool\"]": {
    "prompt": "When forcing a door fitted with a mortise lock, what manipulates the latch?"
  },
  "[\"In Skill Drill 15-9, where is the tool set?\",\"Skill Drill 15-9 A tool\",\"Behind the collar of the lockset\"]": {
    "prompt": "When using an A-tool for through-the-lock forcible entry, where is the tool set?"
  },
  "[\"In Skill Drill 15-15, how far below the lock is the wedge inserted?\",\"Skill Drill 15-15 cutting a latch\",\"1 foot or more below the lock, to allow room for the saw\"]": {
    "prompt": "When using the latch-cutting method during forcible entry, how far below the lock is the wedge inserted?"
  },
  "[\"In Skill Drill 15-20, where is the fifth cut made?\",\"Skill Drill 15-20 hinged cut\",\"Vertically down the hinge area, mirroring the first cut and overlapping the horizontal cut\"]": {
    "prompt": "When making a hinged cut in an overhead metal door for forcible entry, where is the fifth cut made?"
  },
  "[\"In Skill Drill 15-3, when is the tool set?\",\"Skill Drill 15-3 fork outward\",\"When the fork tips have traveled past the door stop and through the seam completely\"]": {
    "prompt": "When using the fork of a Halligan to force an outward-opening door, when is the tool set?"
  },
  "[\"In Skill Drill 15-1, what size head should the striking tool have?\",\"Skill Drill 15-1 sledgehammer\",\"An 8- to 12-pound head\"]": {
    "prompt": "When using a sledgehammer during forcible entry, what size head should the striking tool have?"
  },
  "[\"In Skill Drill 15-7, how are the spreading tips opened?\",\"Skill Drill 15-7 hydraulic\",\"By pumping the hand-pump of the Hydra-Ram, or operating the switch on the spreaders\"]": {
    "prompt": "When using a hydraulic forcible-entry tool on a door, how are the spreading tips opened?"
  },
  "[\"In Skill Drill 15-1, what is done if the structure is on fire once the door is forced?\",\"Skill Drill 15-1 sledgehammer\",\"Reach in with the head of the tool and pull the door shut on the tool shaft\"]": {
    "prompt": "When using a sledgehammer during forcible entry, what is done if the structure is on fire once the door is forced?"
  },
  "[\"In Skill Drill 15-21, what is used to grab the cut slats?\",\"Skill Drill 15-21 slice and pull\",\"Locking pliers\"]": {
    "prompt": "When using the slice-and-pull method on a metal overhead door, what is used to grab the cut slats?"
  },
  "[\"In Skill Drill 15-20, what is the fourth and final cut?\",\"Skill Drill 15-20 hinged cut\",\"A horizontal cut at shoulder height from the opposite side back to the first cut\"]": {
    "prompt": "When making a hinged cut in an overhead metal door for forcible entry, what is the fourth and final cut?"
  },
  "[\"In Skill Drill 15-13, where is the shove knife inserted?\",\"Skill Drill 15-13 shove knife\",\"Into the seam between the door and the door frame, above or below the visible slam latch\"]": {
    "prompt": "When using a shove knife on an appropriate door latch, where is the shove knife inserted?"
  },
  "[\"In Skill Drill 15-20, what is the first cut?\",\"Skill Drill 15-20 hinged cut\",\"A long vertical cut near one side, starting at head height and ending as low as you can reach\"]": {
    "prompt": "When making a hinged cut in an overhead metal door for forcible entry, what is the first cut?"
  },
  "[\"In Skill Drill 15-15, where is the blade first laid in?\",\"Skill Drill 15-15 cutting a latch\",\"Into the seam above the latch\"]": {
    "prompt": "When using the latch-cutting method during forcible entry, where is the blade first laid in?"
  },
  "[\"In Skill Drill 15-8, what retracts the latch?\",\"Skill Drill 15-8 bored lockset\",\"A flat-head screwdriver or needle-nose pliers turning the latch mechanism\"]": {
    "prompt": "When forcing a door equipped with a bored lockset, what retracts the latch?"
  },
  "[\"In Skill Drill 15-8, how is the knob removed?\",\"Skill Drill 15-8 bored lockset\",\"Pull up sharply\"]": {
    "prompt": "When forcing a door equipped with a bored lockset, how is the knob removed?"
  },
  "[\"In Skill Drill 15-3, when is the gap set?\",\"Skill Drill 15-3 fork outward\",\"When the fork tips are resting on the door stop\"]": {
    "prompt": "When using the fork of a Halligan to force an outward-opening door, when is the gap set?"
  },
  "[\"In Skill Drill 15-6, what is done if the door is tight in its frame?\",\"Skill Drill 15-6 adze inward\",\"The axe firefighter strikes the Halligan to set the adze behind the door stop\"]": {
    "prompt": "When using the Halligan adze to force an inward-opening door, what is done if the door is tight in its frame?"
  },
  "[\"In Skill Drill 15-17, where does the first imaginary line run?\",\"Skill Drill 15-17 hockey puck\",\"From the keyway, straight across the lock body\"]": {
    "prompt": "When forcing a hockey-puck-style padlock, where does the first imaginary line run?"
  },
  "[\"In Skill Drill 15-21, at what height is a slat grabbed?\",\"Skill Drill 15-21 slice and pull\",\"About chest or head height\"]": {
    "prompt": "When using the slice-and-pull method on a metal overhead door, at what height is a slat grabbed?"
  },
  "[\"In Skill Drill 15-3, how is the door forced?\",\"Skill Drill 15-3 fork outward\",\"The Halligan firefighter pushes or pulls the tool horizontally away from the door\"]": {
    "prompt": "When using the fork of a Halligan to force an outward-opening door, how is the door forced?"
  },
  "[\"In Skill Drill 15-7, why must the tool not be struck with an axe or hammer?\",\"Skill Drill 15-7 hydraulic\",\"It may damage the unit\"]": {
    "prompt": "When using a hydraulic forcible-entry tool on a door, why must the tool not be struck with an axe or hammer?"
  },
  "[\"In Skill Drill 15-18, at what angle is the first cut made?\",\"Skill Drill 15-18 triangle cut\",\"45 degrees\"]": {
    "prompt": "When using a triangular cut on an overhead metal door, at what angle is the first cut made?"
  },
  "[\"In Skill Drill 15-5, when is the gap created?\",\"Skill Drill 15-5 fork inward\",\"When the fork tips are resting on the door frame\"]": {
    "prompt": "When using the Halligan fork to force an inward-opening door, when is the gap created?"
  },
  "[\"In Skill Drill 15-22, what must be taken care to avoid?\",\"Skill Drill 15-22 wood windows\",\"Striking the glass with the hammer\"]": {
    "prompt": "When forcing entry through a wood-frame window, what must be taken care to avoid?"
  },
  "[\"In Skill Drill 15-22, in which direction is the tool driven?\",\"Skill Drill 15-22 wood windows\",\"Upward\"]": {
    "prompt": "When forcing entry through a wood-frame window, in which direction is the tool driven?"
  },
  "[\"In Skill Drill 15-21, what happens when a slat is pulled free?\",\"Skill Drill 15-21 slice and pull\",\"All the slats below it drop from the door on that side of the cut\"]": {
    "prompt": "When using the slice-and-pull method on a metal overhead door, what happens when a slat is pulled free?"
  },
  "[\"In Skill Drill 15-12, what shape is the latch mechanism of a rim lockset?\",\"Skill Drill 15-12 rim lockset\",\"A small cross-shaped receptacle into which the tail of the cylinder fits\"]": {
    "prompt": "When using through-the-lock entry on a rim lockset, what shape is the latch mechanism of a rim lockset?"
  },
  "[\"In Skill Drill 15-17, what should fall from the attachment hardware?\",\"Skill Drill 15-17 hockey puck\",\"Both the lock body and the shackle\"]": {
    "prompt": "When forcing a hockey-puck-style padlock, what should fall from the attachment hardware?"
  },
  "[\"In Skill Drill 15-18, how is the cut portion removed?\",\"Skill Drill 15-18 triangle cut\",\"Push it inward at the top to drop it out, then kick it inward into the building\"]": {
    "prompt": "When using a triangular cut on an overhead metal door, how is the cut portion removed?"
  },
  "[\"In Skill Drill 15-4, when is the door gapped?\",\"Skill Drill 15-4 adze outward\",\"When the tip of the adze rests on the door stop\"]": {
    "prompt": "When using the Halligan adze to force an outward-opening door, when is the door gapped?"
  },
  "[\"In Skill Drill 15-13, what motion pushes the latch back?\",\"Skill Drill 15-13 shove knife\",\"A side-to-side scooping motion, while maintaining tension\"]": {
    "prompt": "When using a shove knife on an appropriate door latch, what motion pushes the latch back?"
  },
  "[\"In Skill Drill 15-23, which tools are inserted between the sashes?\",\"Skill Drill 15-23 vinyl windows\",\"The small head of an S&D tool, the adze of a Halligan, or an A tool\"]": {
    "prompt": "When forcing entry through a vinyl-frame window, which tools are inserted between the sashes?"
  },
  "[\"In Skill Drill 15-11, what size screwdriver is driven into a security collar's keyway?\",\"Skill Drill 15-11 pliers\",\"A 1/4- or 5/16-inch flat-head screwdriver\"]": {
    "prompt": "When using pliers for through-the-lock door entry, what size screwdriver is driven into a security collar's keyway?"
  },
  "[\"In Skill Drill 15-18, what is the third cut?\",\"Skill Drill 15-18 triangle cut\",\"Connecting the two cuts at the top\"]": {
    "prompt": "When using a triangular cut on an overhead metal door, what is the third cut?"
  },
  "[\"In Skill Drill 15-3, what does the axe firefighter strike?\",\"Skill Drill 15-3 fork outward\",\"The adze of the Halligan\"]": {
    "prompt": "When using the fork of a Halligan to force an outward-opening door, what does the axe firefighter strike?"
  },
  "[\"In Skill Drill 15-7, where are the tips of the tool placed?\",\"Skill Drill 15-7 hydraulic\",\"Into the seam between the door and the door stop, just above or below the lockset\"]": {
    "prompt": "When using a hydraulic forcible-entry tool on a door, where are the tips of the tool placed?"
  },
  "[\"In Skill Drill 15-8, how is the knob loosened?\",\"Skill Drill 15-8 bored lockset\",\"Rock the tool slowly from side to side\"]": {
    "prompt": "When forcing a door equipped with a bored lockset, how is the knob loosened?"
  },
  "[\"In Skill Drill 15-16, what happens after both sides are cut?\",\"Skill Drill 15-16 padlock\",\"The padlock drops from the lock body\"]": {
    "prompt": "When forcing a padlock during forcible entry, what happens after both sides are cut?"
  },
  "[\"In Skill Drill 15-14, where is the front of the J tool inserted?\",\"Skill Drill 15-14 J tool\",\"Into the gap just above the panic hardware\"]": {
    "prompt": "When using a J-tool for forcible entry, where is the front of the J tool inserted?"
  },
  "[\"In Skill Drill 15-3, how is an outward-swinging door held closed at a fire?\",\"Skill Drill 15-3 fork outward\",\"The tool is placed on the ground so part of it blocks the door from closing completely\"]": {
    "prompt": "When using the fork of a Halligan to force an outward-opening door, how is an outward-swinging door held closed at a fire?"
  },
  "[\"In Skill Drill 15-24, what is the purpose of the inspection hole?\",\"Skill Drill 15-24 breaching a stud wall\",\"To verify conditions and that a full breach can be accomplished\"]": {
    "prompt": "When breaching a stud wall in a firefighter rescue drill, what is the purpose of the inspection hole?"
  },
  "[\"In Skill Drill 15-10, where is the tool aimed if the cylinder has a collar?\",\"Skill Drill 15-10 mortise lock\",\"Behind the collar\"]": {
    "prompt": "When forcing a door fitted with a mortise lock, where is the tool aimed if the cylinder has a collar?"
  },
  "[\"In Skill Drill 15-14, through how many degrees is the J tool rotated?\",\"Skill Drill 15-14 J tool\",\"45 degrees\"]": {
    "prompt": "When using a J-tool for forcible entry, through how many degrees is the J tool rotated?"
  },
  "[\"In Skill Drill 15-5, when is the tool set?\",\"Skill Drill 15-5 fork inward\",\"When the fork tips have traveled through the seam and past the inner frame casing completely\"]": {
    "prompt": "When using the Halligan fork to force an inward-opening door, when is the tool set?"
  },
  "[\"In Skill Drill 15-16, what is the first thing done at the lock?\",\"Skill Drill 15-16 padlock\",\"Try the padlock to ensure it is locked and size up the attachment point and hardware\"]": {
    "prompt": "When forcing a padlock during forcible entry, what is the first thing done at the lock?"
  },
  "[\"In Skill Drill 15-2, which tools may be grasped with both hands?\",\"Skill Drill 15-2 stutter-step\",\"An axe, a sledgehammer, or a Halligan\"]": {
    "prompt": "When using the stutter-step Halligan and axe technique during forcible entry, which tools may be grasped with both hands?"
  },
  "[\"In Skill Drill 15-12, what retracts the latch of a rim lockset?\",\"Skill Drill 15-12 rim lockset\",\"A slotted screwdriver inserted into the hub and rotated\"]": {
    "prompt": "When using through-the-lock entry on a rim lockset, what retracts the latch of a rim lockset?"
  },
  "[\"In Skill Drill 15-10, how is the threaded cylinder removed?\",\"Skill Drill 15-10 mortise lock\",\"Rock the tool slowly from side to side to walk the cylinder out of its threads\"]": {
    "prompt": "When forcing a door fitted with a mortise lock, how is the threaded cylinder removed?"
  },
  "[\"In Skill Drill 15-6, how is the gap created?\",\"Skill Drill 15-6 adze inward\",\"By rolling the tool vertically, up or down\"]": {
    "prompt": "When using the Halligan adze to force an inward-opening door, how is the gap created?"
  },
  "[\"In Skill Drill 15-10, what is inserted into the strap when using a K tool?\",\"Skill Drill 15-10 mortise lock\",\"The adze of a Halligan\"]": {
    "prompt": "When forcing a door fitted with a mortise lock, what is inserted into the strap when using a K tool?"
  },
  "[\"In Skill Drill 15-8, where is the large head of the tool placed?\",\"Skill Drill 15-8 bored lockset\",\"Behind the knob or lever\"]": {
    "prompt": "When forcing a door equipped with a bored lockset, where is the large head of the tool placed?"
  },
  "[\"In Skill Drill 15-23, how is the tool moved?\",\"Skill Drill 15-23 vinyl windows\",\"Gently rocked back and forth from left to right in a progressively larger arc\"]": {
    "prompt": "When forcing entry through a vinyl-frame window, how is the tool moved?"
  },
  "[\"In Skill Drill 15-9, what is broken or stripped?\",\"Skill Drill 15-9 A tool\",\"The two screws holding the lockset together\"]": {
    "prompt": "When using an A-tool for through-the-lock forcible entry, what is broken or stripped?"
  },
  "[\"In Skill Drill 15-16, how is the padlock held while cutting?\",\"Skill Drill 15-16 padlock\",\"A second firefighter secures it with locking pliers on a lanyard, rope, or webbing and pulls it under tension\"]": {
    "prompt": "When forcing a padlock during forcible entry, how is the padlock held while cutting?"
  },
  "[\"In Skill Drill 15-17, how is the lock checked?\",\"Skill Drill 15-17 hockey puck\",\"Rattle it to ensure it is locked\"]": {
    "prompt": "When forcing a hockey-puck-style padlock, how is the lock checked?"
  },
  "[\"What does the second firefighter loosen?\",\"Skill Drill 19-9 Two-Person Rescue\",\"Both the waist straps and the shoulder straps of the SCBA harness\"]": {
    "prompt": "During a two-firefighter rescue of a downed firefighter, what does the second firefighter loosen?"
  },
  "[\"Which straps are located and loosened?\",\"Skill Drill 19-7 SCBA Waist Straps as a Rescue Harness\",\"The waist straps and, if needed, the shoulder straps\"]": {
    "prompt": "When converting a downed firefighter’s SCBA waist straps into a rescue harness, which straps are located and loosened?"
  },
  "[\"What search pattern is used to locate a hose line?\",\"Skill Drill 19-2 Self-Rescue Using a Hose Line\",\"An oriented search pattern\"]": {
    "prompt": "When a disoriented firefighter uses a hose line to find an exit, what search pattern is used to locate a hose line?"
  },
  "[\"How do you sit at the opening?\",\"Skill Drill 19-4 Backhanded Swim Technique\",\"With your back to the hole so your SCBA bottle fits into it\"]": {
    "prompt": "During firefighter self-rescue from wire entanglement using the backhanded swim technique, how do you sit at the opening?"
  },
  "[\"Why are the arms stretched toward the head?\",\"Skill Drill 19-5 Forward Swim Technique\",\"To reduce your profile\"]": {
    "prompt": "During firefighter self-rescue from wire entanglement using the forward swim technique, why are the arms stretched toward the head?"
  },
  "[\"What may larger firefighters need to loosen first?\",\"Skill Drill 19-4 Backhanded Swim Technique\",\"The right SCBA shoulder strap\"]": {
    "prompt": "During firefighter self-rescue from wire entanglement using the backhanded swim technique, what may larger firefighters need to loosen first?"
  },
  "[\"How large is the hole enlarged?\",\"Skill Drill 19-4 Backhanded Swim Technique\",\"Tall enough to fit a seated firefighter\"]": {
    "prompt": "During firefighter self-rescue from wire entanglement using the backhanded swim technique, how large is the hole enlarged?"
  },
  "[\"Into what does the second firefighter convert the waist straps?\",\"Skill Drill 19-9 Two-Person Rescue\",\"A rescue harness\"]": {
    "prompt": "During a two-firefighter rescue of a downed firefighter, into what does the second firefighter convert the waist straps?"
  },
  "[\"Which arm is raised up and over in a backwards swim motion?\",\"Skill Drill 19-4 Backhanded Swim Technique\",\"The right arm\"]": {
    "prompt": "During firefighter self-rescue from wire entanglement using the backhanded swim technique, which arm is raised up and over in a backwards swim motion?"
  },
  "[\"Which two things about the SCBA are confirmed?\",\"Skill Drill 19-7 SCBA Waist Straps as a Rescue Harness\",\"That it is working and that they have sufficient air supply\"]": {
    "prompt": "When converting a downed firefighter’s SCBA waist straps into a rescue harness, which two things about the SCBA are confirmed?"
  },
  "[\"Where will the hose most likely be?\",\"Skill Drill 19-2 Self-Rescue Using a Hose Line\",\"On the ground\"]": {
    "prompt": "When a disoriented firefighter uses a hose line to find an exit, where will the hose most likely be?"
  },
  "[\"What is done with the SCBA shoulder straps?\",\"Skill Drill 19-5 Forward Swim Technique\",\"Loosen them if necessary, but do not remove them\"]": {
    "prompt": "During firefighter self-rescue from wire entanglement using the forward swim technique, what is done with the SCBA shoulder straps?"
  },
  "[\"Where is the third firefighter positioned?\",\"Skill Drill 12-3: two- and three-firefighter shoulder carry\",\"At the middle of the ladder\"]": {
    "prompt": "When carrying a ground ladder on the shoulders of two or three firefighters, where is the third firefighter positioned?"
  },
  "[\"Where does each firefighter place an arm?\",\"Skill Drill 12-3: two- and three-firefighter shoulder carry\",\"Between two rungs\"]": {
    "prompt": "When carrying a ground ladder on the shoulders of two or three firefighters, where does each firefighter place an arm?"
  },
  "[\"Where does each butt firefighter place their feet?\",\"Skill Drill 12-12: four-firefighter flat raise\",\"The inside foot on the bottom rung and the other foot on the ground outside the beam\"]": {
    "prompt": "When four firefighters perform a flat raise of a ground ladder, where does each butt firefighter place their feet?"
  },
  "[\"How do all four firefighters heel the ladder after the pivot?\",\"Skill Drill 12-12: four-firefighter flat raise\",\"By placing the toe or instep of their inside leg against the closest beam\"]": {
    "prompt": "When four firefighters perform a flat raise of a ground ladder, how do all four firefighters heel the ladder after the pivot?"
  },
  "[\"How does the two-firefighter flat raise begin?\",\"Skill Drill 12-9: two-firefighter flat raise\",\"With a two-firefighter shoulder or suitcase carry\"]": {
    "prompt": "When two firefighters perform a flat raise of a ground ladder, how does the two-firefighter flat raise begin?"
  },
  "[\"Which way are the firefighters facing when the pivot is complete?\",\"Skill Drill 12-6: three- and four-firefighter flat shoulder carry\",\"Toward the butt end of the ladder\"]": {
    "prompt": "When three or four firefighters perform a flat shoulder carry of a ground ladder, which way are the firefighters facing when the pivot is complete?"
  },
  "[\"What does each firefighter grasp in the suitcase carry?\",\"Skill Drill 12-4: two- and three-firefighter suitcase carry\",\"The upper beam of the ladder\"]": {
    "prompt": "When two or three firefighters suitcase-carry a ground ladder, what does each firefighter grasp in the suitcase carry?"
  },
  "[\"How is the butt pulled out from the structure to set the angle?\",\"Skill Drill 12-8: one-firefighter flat raise\",\"By gripping a lower rung and lifting slightly while pulling outward\"]": {
    "prompt": "When one firefighter performs a flat raise of a ground ladder, how is the butt pulled out from the structure to set the angle?"
  },
  "[\"How does the four-firefighter flat raise begin?\",\"Skill Drill 12-12: four-firefighter flat raise\",\"With a four-firefighter flat carry\"]": {
    "prompt": "When four firefighters perform a flat raise of a ground ladder, how does the four-firefighter flat raise begin?"
  },
  "[\"What does the firefighter locate first?\",\"Skill Drill 12-2: one-firefighter shoulder carry\",\"The center of the ladder\"]": {
    "prompt": "When one firefighter carries a ground ladder on the shoulder, what does the firefighter locate first?"
  },
  "[\"What does the firefighter check for while standing at the tip?\",\"Skill Drill 12-8: one-firefighter flat raise\",\"Overhead hazards\"]": {
    "prompt": "When one firefighter performs a flat raise of a ground ladder, what does the firefighter check for while standing at the tip?"
  },
  "[\"How are four firefighters arranged for the flat carry?\",\"Skill Drill 12-5: three- and four-firefighter flat carry\",\"One at each corner, with two at the butt end and two at the tip end\"]": {
    "prompt": "When three or four firefighters perform a flat carry of a ground ladder, how are four firefighters arranged for the flat carry?"
  },
  "[\"Which rung do the firefighters at the tip take hold of?\",\"Skill Drill 12-11: three-firefighter flat raise\",\"The same rung near the tip\"]": {
    "prompt": "When three firefighters perform a flat raise of a ground ladder, which rung do the firefighters at the tip take hold of?"
  },
  "[\"How does the flat carry start?\",\"Skill Drill 12-5: three- and four-firefighter flat carry\",\"With the bed section of the ladder flat on the ground\"]": {
    "prompt": "When three or four firefighters perform a flat carry of a ground ladder, how does the flat carry start?"
  },
  "[\"Which firefighter extends the fly section?\",\"Skill Drill 12-9: two-firefighter flat raise\",\"The one on the outside of the ladder facing the structure\"]": {
    "prompt": "When two firefighters perform a flat raise of a ground ladder, which firefighter extends the fly section?"
  },
  "[\"Where does the middle firefighter move at the start of the three-firefighter flat raise?\",\"Skill Drill 12-11: three-firefighter flat raise\",\"To the tip\"]": {
    "prompt": "When three firefighters perform a flat raise of a ground ladder, where does the middle firefighter move at the start of the three-firefighter flat raise?"
  },
  "[\"Where are the two firefighters positioned?\",\"Skill Drill 12-3: two- and three-firefighter shoulder carry\",\"One at the butt end and one near the tip\"]": {
    "prompt": "When carrying a ground ladder on the shoulders of two or three firefighters, where are the two firefighters positioned?"
  },
  "[\"How does the nozzle firefighter hold the hose before attacking the fire?\",\"Skill Drill 14-7: two-firefighter large handline\",\"Cradled on the hip, grasping the nozzle with one hand and supporting the hose with the other\"]": {
    "prompt": "When two firefighters operate a large attack handline, how does the nozzle firefighter hold the hose before attacking the fire?"
  },
  "[\"Which tools are used to remove building material over a hidden fire?\",\"Skill Drill 14-12: concealed-space fires\",\"An axe or Halligan tool\"]": {
    "prompt": "During suppression of fire in a concealed building space, which tools are used to remove building material over a hidden fire?"
  },
  "[\"Which sign of a hidden fire should firefighters look for?\",\"Skill Drill 14-12: concealed-space fires\",\"Smoke coming from cracks or openings in walls\"]": {
    "prompt": "During suppression of fire in a concealed building space, which sign of a hidden fire should firefighters look for?"
  },
  "[\"Why is extra hose allowed to extend past the crossing point?\",\"Skill Drill 14-6: one-firefighter large handline\",\"For maneuverability\"]": {
    "prompt": "In the stationary one-firefighter exterior pressure-loop drill, why is enough hose left between the crossover and the nozzle?",
    "choices": {
      "For maneuverability": "To allow the nozzle operator to aim and maneuver the nozzle"
    },
    "why": "The extra hose permits nozzle movement without having to shift the stabilized pressure loop. It does not increase flow or substitute for adequate staffing."
  },
  "[\"Where should the apparatus be positioned at an outside Class A fire?\",\"Skill Drill 14-13: outside Class A fire\",\"Uphill and upwind of the fire, protecting the scene from traffic\"]": {
    "prompt": "During suppression of an exterior Class A fire, where should the apparatus be positioned at an outside Class A fire?"
  },
  "[\"How are the hose sections secured where they cross?\",\"Skill Drill 14-6: one-firefighter large handline\",\"Using rope or a strap, or the firefighter's body weight\"]": {
    "prompt": "In a supervised one-firefighter exterior handline drill, the hose is formed into a pressure loop so it crosses itself. How can the crossover be stabilized to help manage nozzle reaction?",
    "choices": {
      "Using rope or a strap, or the firefighter's body weight": "With a hose strap or rope, or by kneeling or sitting on the crossover",
      "Using a wheel chock placed on the crossing": "With a wheel chock placed on the crossing",
      "Using a hose clamp carried on the apparatus": "With a hose clamp that pinches off the line",
      "Using the coupling spanner from the kit": "With a coupling spanner wrench"
    },
    "why": "A pressure loop creates a crossover in one continuous hose, not two independent hoselines. In this supervised stationary exterior drill, a strap or rope can secure the crossover, or body weight can stabilize it. Follow academy and departmental procedures and use appropriate staffing; this is not a method for conducting an interior fire attack alone."
  },
  "[\"What size attack line is deployed at an outside Class A fire?\",\"Skill Drill 14-13: outside Class A fire\",\"At least 1 1/2 in. in diameter\"]": {
    "prompt": "During suppression of an exterior Class A fire, what size attack line is deployed at an outside Class A fire?"
  },
  "[\"How is a concealed fire extinguished once it is exposed?\",\"Skill Drill 14-12: concealed-space fires\",\"Using conventional firefighting methods\"]": {
    "prompt": "During suppression of fire in a concealed building space, how is a concealed fire extinguished once it is exposed?"
  },
  "[\"How are the folds laid until the required amount of hose is loaded in an accordion load?\",\"Skill drill 13-8 accordion hose load\",\"Along the hose bed\"]": {
    "prompt": "When placing fire hose in the apparatus hose bed using an accordion load, how are the folds laid until the required amount of hose is loaded in an accordion load?"
  },
  "[\"Why are the lengths of the folds alternated at each end of an accordion load?\",\"Skill drill 13-8 accordion hose load\",\"To allow more room for the folded ends\"]": {
    "prompt": "When placing fire hose in the apparatus hose bed using an accordion load, why are the lengths of the folds alternated at each end of an accordion load?"
  },
  "[\"What is done when the hose reaches the rear of the bed in a flat load?\",\"Skill drill 13-6 flat hose load\",\"It is folded back on itself at the rear of the bed\"]": {
    "prompt": "When loading fire hose into the apparatus hose bed using a flat load, what is done when the hose reaches the rear of the bed in a flat load?"
  },
  "[\"How are additional layers of a horseshoe load completed?\",\"Skill drill 13-7 horseshoe hose load\",\"Using the same pattern used for the first layer\"]": {
    "prompt": "When loading fire hose into the apparatus hose bed using a horseshoe load, how are additional layers of a horseshoe load completed?"
  },
  "[\"Why is the last coupling placed near the rear of the hose bed?\",\"Skill drill 13-6 flat hose load\",\"So it is within reach from the rear of the apparatus\"]": {
    "prompt": "When loading fire hose into the apparatus hose bed using a flat load, why is the last coupling placed near the rear of the hose bed?"
  },
  "[\"Which coupling is placed in the rear of the bed for a forward lay in a horseshoe load?\",\"Skill drill 13-7 horseshoe hose load\",\"The male coupling\"]": {
    "prompt": "When loading fire hose into the apparatus hose bed using a horseshoe load, which coupling is placed in the rear of the bed for a forward lay in a horseshoe load?"
  },
  "[\"How are additional layers of an accordion load completed?\",\"Skill drill 13-8 accordion hose load\",\"Using the same pattern as the first layer\"]": {
    "prompt": "When placing fire hose in the apparatus hose bed using an accordion load, how are additional layers of an accordion load completed?"
  },
  "[\"Where is the last coupling positioned in a flat hose load?\",\"Skill drill 13-6 flat hose load\",\"As close as possible to the rear of the bed\"]": {
    "prompt": "When loading fire hose into the apparatus hose bed using a flat load, where is the last coupling positioned in a flat hose load?"
  },
  "[\"How is a second layer begun in an accordion hose load?\",\"Skill drill 13-8 accordion hose load\",\"By angling the hose upward to begin the second tier\"]": {
    "prompt": "When placing fire hose in the apparatus hose bed using an accordion load, how is a second layer begun in an accordion hose load?"
  },
  "[\"What is done when the hose reaches the front of the bed in a horseshoe load?\",\"Skill drill 13-7 horseshoe hose load\",\"It is laid across the width of the bed and continued down the opposite side\"]": {
    "prompt": "When loading fire hose into the apparatus hose bed using a horseshoe load, what is done when the hose reaches the front of the bed in a horseshoe load?"
  },
  "[\"In Skill Drill 17-7, what do the firefighters do behind the victim's back?\",\"Skill Drill 17-7 seat carry\",\"Link arms\"]": {
    "prompt": "When two rescuers use a seat carry to move a conscious victim, what do the firefighters do behind the victim's back?"
  },
  "[\"In Skill Drill 17-9, where do the rescuer's arms go?\",\"Skill Drill 17-9 cradle carry\",\"One around the child's back and the other under the thighs\"]": {
    "prompt": "When using a cradle carry to move a suitable victim, where do the rescuer's arms go?"
  },
  "[\"In Skill Drill 17-14, what is tied together?\",\"Skill Drill 17-14 firefighter drag\",\"The victim's wrists\"]": {
    "prompt": "When performing the firefighter drag to move a downed firefighter, what is tied together?"
  },
  "[\"In Skill Drill 17-2, where does the search team take the victim?\",\"Skill Drill 17-2 oriented search\",\"Toward the exit, where care and removal is turned over to the second team\"]": {
    "prompt": "During an oriented search of a structure for victims, where does the search team take the victim?"
  },
  "[\"In Skill Drill 17-14, what is a cravat?\",\"Skill Drill 17-14 firefighter drag\",\"A folded triangular bandage\"]": {
    "prompt": "When performing the firefighter drag to move a downed firefighter, what is a cravat?"
  },
  "[\"In Skill Drill 17-7, where do the firefighters place their free arms?\",\"Skill Drill 17-7 seat carry\",\"Under the victim's knees\"]": {
    "prompt": "When two rescuers use a seat carry to move a conscious victim, where do the firefighters place their free arms?"
  },
  "[\"In Skill Drill 17-12, where does the rescuer kneel?\",\"Skill Drill 17-12 standing drag\",\"At the head of the supine victim\"]": {
    "prompt": "When using the standing drag to move a victim, where does the rescuer kneel?"
  },
  "[\"In Skill Drill 17-12, by how much is the victim's head and torso raised?\",\"Skill Drill 17-12 standing drag\",\"90 degrees\"]": {
    "prompt": "When using the standing drag to move a victim, by how much is the victim's head and torso raised?"
  },
  "[\"In Skill Drill 17-5, how must the firefighters move?\",\"Skill Drill 17-5 two-person assist\",\"They must coordinate their movements and move slowly\"]": {
    "prompt": "When assisting a conscious ambulatory victim with a two-person walking assist, how must the firefighters move?"
  },
  "[\"In Skill Drill 17-1, what may be used to gain access to the site?\",\"Skill Drill 17-1 standard search\",\"Hand tools or ground ladders\"]": {
    "prompt": "During a standard primary search of a structure for victims, what may be used to gain access to the site?"
  },
  "[\"In Skill Drill 17-1, which locations are communicated to other team members?\",\"Skill Drill 17-1 standard search\",\"Doors, windows, and inside corners\"]": {
    "prompt": "During a standard primary search of a structure for victims, which locations are communicated to other team members?"
  },
  "[\"In Skill Drill 17-8, who gives the command to lift?\",\"Skill Drill 17-8 chair carry\",\"The firefighter behind the chair\"]": {
    "prompt": "When two rescuers use a chair carry to move a suitable victim, who gives the command to lift?"
  },
  "[\"In Skill Drill 17-10, how does the rescuer rise?\",\"Skill Drill 17-10 clothes drag\",\"Lift with your legs until you are fully upright\"]": {
    "prompt": "When using a clothes drag for emergency victim removal, how does the rescuer rise?"
  },
  "[\"In Skill Drill 17-3, what is the search described as?\",\"Skill Drill 17-3 secondary search\",\"Systematic and thorough\"]": {
    "prompt": "During a secondary search of a structure after the primary search, what is the search described as?"
  },
  "[\"In Skill Drill 17-19, how do the firefighters hold on while descending?\",\"Skill Drill 17-19 large adult\",\"Using both hands to hold on to the ladder rungs\"]": {
    "prompt": "When using coordinated ground ladders to rescue a large adult from an upper-story window, how do the firefighters hold on while descending?"
  },
  "[\"In Skill Drill 17-15, how is the victim grasped?\",\"Skill Drill 17-15 vehicle drag\",\"Under the arms, with the head cradled between your arms\"]": {
    "prompt": "When performing an emergency drag to remove a victim from a vehicle, how is the victim grasped?"
  },
  "[\"In Skill Drill 17-5, when are the victim's arms placed around the firefighters' necks?\",\"Skill Drill 17-5 two-person assist\",\"Once the victim is fully upright\"]": {
    "prompt": "When assisting a conscious ambulatory victim with a two-person walking assist, when are the victim's arms placed around the firefighters' necks?"
  },
  "[\"In Skill Drill 17-5, where do the two firefighters stand?\",\"Skill Drill 17-5 two-person assist\",\"Facing the victim, one on each side\"]": {
    "prompt": "When assisting a conscious ambulatory victim with a two-person walking assist, where do the two firefighters stand?"
  },
  "[\"In Skill Drill 17-12, how do the rescuer's arms secure the victim?\",\"Skill Drill 17-12 standing drag\",\"Reach under the arms, wrap around the chest, and lock the arms\"]": {
    "prompt": "When using the standing drag to move a victim, how do the rescuer's arms secure the victim?"
  },
  "[\"In Skill Drill 17-13, where is the webbing placed on the victim?\",\"Skill Drill 17-13 webbing sling drag\",\"Behind the victim's back, just below the armpits\"]": {
    "prompt": "When using a webbing sling drag for emergency victim removal, where is the webbing placed on the victim?"
  },
  "[\"In Skill Drill 17-19, where do the two receiving firefighters position themselves?\",\"Skill Drill 17-19 large adult\",\"One on each ladder, at the window opening\"]": {
    "prompt": "When using coordinated ground ladders to rescue a large adult from an upper-story window, where do the two receiving firefighters position themselves?"
  },
  "[\"In Skill Drill 17-8, what is done with the victim's hands?\",\"Skill Drill 17-8 chair carry\",\"Tie them together, or have the victim clasp them or hold onto the chair\"]": {
    "prompt": "When two rescuers use a chair carry to move a suitable victim, what is done with the victim's hands?"
  },
  "[\"In Skill Drill 17-12, how does the rescuer stand?\",\"Skill Drill 17-12 standing drag\",\"Straight up, using the legs\"]": {
    "prompt": "When using the standing drag to move a victim, how does the rescuer stand?"
  },
  "[\"In Skill Drill 17-1, how is crew integrity maintained?\",\"Skill Drill 17-1 standard search\",\"Using visual, voice, or direct contact\"]": {
    "prompt": "During a standard primary search of a structure for victims, how is crew integrity maintained?"
  },
  "[\"In Skill Drill 17-2, how many side crawls do searchers perform as necessary?\",\"Skill Drill 17-2 oriented search\",\"Two to three\"]": {
    "prompt": "During an oriented search of a structure for victims, how many side crawls do searchers perform as necessary?"
  },
  "[\"In Skill Drill 17-15, against what is the victim's head and neck stabilized?\",\"Skill Drill 17-15 vehicle drag\",\"Your chest\"]": {
    "prompt": "When performing an emergency drag to remove a victim from a vehicle, against what is the victim's head and neck stabilized?"
  },
  "[\"In Skill Drill 17-6, in which direction do the firefighters walk?\",\"Skill Drill 17-6 extremity carry\",\"Straight ahead\"]": {
    "prompt": "When two firefighters use an extremity carry for a suitable victim, in which direction do the firefighters walk?"
  },
  "[\"In Skill Drill 17-2, what does the officer maintain and coordinate?\",\"Skill Drill 17-2 oriented search\",\"A systematic search pattern, with activities coordinated with the IC\"]": {
    "prompt": "During an oriented search of a structure for victims, what does the officer maintain and coordinate?"
  },
  "[\"In Skill Drill 17-8, how is the chair tilted?\",\"Skill Drill 17-8 chair carry\",\"Slightly backward on its rear legs\"]": {
    "prompt": "When two rescuers use a chair carry to move a suitable victim, how is the chair tilted?"
  },
  "[\"In Skill Drill 17-1, what is done when the search is complete?\",\"Skill Drill 17-1 standard search\",\"Conduct a personnel accountability report and report the results to your officer\"]": {
    "prompt": "During a standard primary search of a structure for victims, what is done when the search is complete?"
  },
  "[\"In Skill Drill 17-11, what is done after the victim is laid back down?\",\"Skill Drill 17-11 blanket drag\",\"Pull the bunched material out from underneath and wrap it around the victim\"]": {
    "prompt": "When using a blanket drag for emergency victim removal, what is done after the victim is laid back down?"
  },
  "[\"In Skill Drill 17-1, how far are stairs searched?\",\"Skill Drill 17-1 standard search\",\"Up to the landing on the next floor\"]": {
    "prompt": "During a standard primary search of a structure for victims, how far are stairs searched?"
  },
  "[\"In Skill Drill 17-1, which movements are used based on the hazard encountered?\",\"Skill Drill 17-1 standard search\",\"Duck walk, crawl, and stand only when you can see your feet and it is not hot\"]": {
    "prompt": "During a standard primary search of a structure for victims, which movements are used based on the hazard encountered?"
  },
  "[\"In Skill Drill 17-11, how is the victim first laid?\",\"Skill Drill 17-11 blanket drag\",\"Supine, or face up, on the ground\"]": {
    "prompt": "When using a blanket drag for emergency victim removal, how is the victim first laid?"
  },
  "[\"In Skill Drill 17-13, why may hand placement need adjusting?\",\"Skill Drill 17-13 webbing sling drag\",\"To protect the victim's head while dragging\"]": {
    "prompt": "When using a webbing sling drag for emergency victim removal, why may hand placement need adjusting?"
  },
  "[\"In Skill Drill 17-14, what position does the rescuer take?\",\"Skill Drill 17-14 firefighter drag\",\"On hands and knees, straddling the victim\"]": {
    "prompt": "When performing the firefighter drag to move a downed firefighter, what position does the rescuer take?"
  },
  "[\"In Skill Drill 17-10, what supports the victim's head?\",\"Skill Drill 17-10 clothes drag\",\"Your arms\"]": {
    "prompt": "When using a clothes drag for emergency victim removal, what supports the victim's head?"
  },
  "[\"In Skill Drill 17-18, what must the firefighter's arms do during the descent?\",\"Skill Drill 17-18 child or small adult\",\"Stay level\"]": {
    "prompt": "When rescuing a child or small adult from an upper-story window using a ground ladder, what must the firefighter's arms do during the descent?"
  },
  "[\"In Skill Drill 17-1, which equipment is brought?\",\"Skill Drill 17-1 standard search\",\"Forcible entry tools, a flashlight, a radio, a thermal imager, and search ropes if indicated\"]": {
    "prompt": "During a standard primary search of a structure for victims, which equipment is brought?"
  },
  "[\"In Skill Drill 17-3, which equipment is brought?\",\"Skill Drill 17-3 secondary search\",\"Hand tools, a flashlight, a radio, a thermal imaging device, and search ropes if indicated\"]": {
    "prompt": "During a secondary search of a structure after the primary search, which equipment is brought?"
  },
  "[\"In Skill Drill 17-2, where does the search team go after handing over the victim?\",\"Skill Drill 17-2 oriented search\",\"Back to the last location searched, to continue the systematic search\"]": {
    "prompt": "During an oriented search of a structure for victims, where does the search team go after handing over the victim?"
  },
  "[\"In Skill Drill 17-3, what is reported to the IC at the end?\",\"Skill Drill 17-3 secondary search\",\"The results of the search and the personnel accountability report\"]": {
    "prompt": "During a secondary search of a structure after the primary search, what is reported to the IC at the end?"
  },
  "[\"In Skill Drill 17-1, what is reported to the IC before the search begins?\",\"Skill Drill 17-1 standard search\",\"That the search is starting, the area to be searched, and the direction of the search\"]": {
    "prompt": "During a standard primary search of a structure for victims, what is reported to the IC before the search begins?"
  },
  "[\"In Skill Drill 17-19, how many ladders are placed?\",\"Skill Drill 17-19 large adult\",\"Two, side by side\"]": {
    "prompt": "When using coordinated ground ladders to rescue a large adult from an upper-story window, how many ladders are placed?"
  },
  "[\"In Skill Drill 17-9, which muscles are used to stand?\",\"Skill Drill 17-9 cradle carry\",\"The leg muscles\"]": {
    "prompt": "When using a cradle carry to move a suitable victim, which muscles are used to stand?"
  },
  "[\"In Skill Drill 17-1, how is the search conducted?\",\"Skill Drill 17-1 standard search\",\"Quickly and systematically, staying on an outside wall and searching from room to room\"]": {
    "prompt": "During a standard primary search of a structure for victims, how is the search conducted?"
  },
  "[\"In Skill Drill 17-11, where is the material grabbed for the drag?\",\"Skill Drill 17-11 blanket drag\",\"At the head\"]": {
    "prompt": "When using a blanket drag for emergency victim removal, where is the material grabbed for the drag?"
  },
  "[\"In Skill Drill 17-18, how is the victim received?\",\"Skill Drill 17-18 child or small adult\",\"Cradled across the second firefighter's arms\"]": {
    "prompt": "When rescuing a child or small adult from an upper-story window using a ground ladder, how is the victim received?"
  },
  "[\"In Skill Drill 17-15, how is the victim placed down?\",\"Skill Drill 17-15 vehicle drag\",\"Into a horizontal position in a safe place\"]": {
    "prompt": "When performing an emergency drag to remove a victim from a vehicle, how is the victim placed down?"
  },
  "[\"In Skill Drill 17-8, where should the victim's legs be?\",\"Skill Drill 17-8 chair carry\",\"Between the legs of the chair\"]": {
    "prompt": "When two rescuers use a chair carry to move a suitable victim, where should the victim's legs be?"
  },
  "[\"In Skill Drill 17-14, where are the victim's tied hands passed?\",\"Skill Drill 17-14 firefighter drag\",\"Around the rescuer's neck\"]": {
    "prompt": "When performing the firefighter drag to move a downed firefighter, where are the victim's tied hands passed?"
  },
  "[\"In Skill Drill 17-8, what does the second firefighter grasp?\",\"Skill Drill 17-8 chair carry\",\"The tips of the chair's front legs\"]": {
    "prompt": "When two rescuers use a chair carry to move a suitable victim, what does the second firefighter grasp?"
  },
  "[\"What are the last three steps after exiting the hazard area?\",\"Skill drill 23-2 coordinating an interior attack\",\"Account for all members of the team and report to the IC\"]": {
    "prompt": "When coordinating an interior attack on a structure fire, what are the last three steps after exiting the hazard area?"
  },
  "[\"How do the teams withdraw from the cylinder?\",\"Skill drill 23-3 flammable gas cylinder fire\",\"Slowly, while adjusting the nozzles back to a straight stream\"]": {
    "prompt": "During a planned fire-service response to a burning flammable-gas cylinder, how do the teams withdraw from the cylinder?"
  },
  "[\"What do both teams continue to do after the valve is closed?\",\"Skill drill 23-3 flammable gas cylinder fire\",\"Apply water to the cylinder to cool the metal\"]": {
    "prompt": "During a planned fire-service response to a burning flammable-gas cylinder, what do both teams continue to do after the valve is closed?"
  },
  "[\"From which direction must the tank not be approached?\",\"Skill drill 23-3 flammable gas cylinder fire\",\"From either end\"]": {
    "prompt": "During a planned fire-service response to a burning flammable-gas cylinder, from which direction must the tank not be approached?"
  },
  "[\"How should firefighters work at an outside Class A fire?\",\"Skill Drill 14-13: outside Class A fire\",\"As a team\"]": {
    "prompt": "During suppression of an exterior Class A fire, how should firefighters work at an outside Class A fire?"
  },
  "[\"What is done to the windows, seats, doors, and trunk before shutting the motor off?\",\"Skill Drill 14-15: immobilize and disable a vehicle\",\"Lower all automatic windows, move seats, unlock the doors, and open the trunk\"]": {
    "prompt": "When securing and disabling a vehicle involved in a fire, what is done to the windows, seats, doors, and trunk before shutting the motor off?"
  },
  "[\"What is done with the fog streams as the teams reach the tank?\",\"Skill drill 23-3 flammable gas cylinder fire\",\"They are overlapped\"]": {
    "prompt": "During a planned fire-service response to a burning flammable-gas cylinder, what is done with the fog streams as the teams reach the tank?"
  },
  "[\"Which two parts of the tank are cooled?\",\"Skill drill 23-3 flammable gas cylinder fire\",\"The part being heated and the upper part of the tank\"]": {
    "prompt": "During a planned fire-service response to a burning flammable-gas cylinder, which two parts of the tank are cooled?"
  },
  "[\"What do the two teams do with their fog streams at the cylinder?\",\"Skill drill 23-3 flammable gas cylinder fire\",\"Isolate the discharge valve from the fire\"]": {
    "prompt": "During a planned fire-service response to a burning flammable-gas cylinder, what do the two teams do with their fog streams at the cylinder?"
  },
  "[\"In Skill Drill 16-12, where do the parallel cuts start on a flat roof?\",\"Skill Drill 16-12 trench cut\",\"At a load-bearing wall\"]": {
    "prompt": "When performing a trench cut for vertical ventilation under an approved incident plan, where do the parallel cuts start on a flat roof?"
  },
  "[\"In Skill Drill 16-13, what is checked about the throttle trigger?\",\"Skill Drill 16-13 readiness check\",\"That it operates smoothly\"]": {
    "prompt": "When checking fireground ventilation equipment for readiness, what is checked about the throttle trigger?"
  },
  "[\"In Skill Drill 16-7, where should the firefighter stand for the final cut?\",\"Skill Drill 16-7 rectangular cut\",\"On the solid portion of the roof\"]": {
    "prompt": "When performing a rectangular roof ventilation cut under an approved incident plan, where should the firefighter stand for the final cut?"
  },
  "[\"In Skill Drill 16-7, how are the roof supports located?\",\"Skill Drill 16-7 rectangular cut\",\"By sounding\"]": {
    "prompt": "When performing a rectangular roof ventilation cut under an approved incident plan, how are the roof supports located?"
  },
  "[\"In Skill Drill 16-7, what is the purpose of the triangle at the corner?\",\"Skill Drill 16-7 rectangular cut\",\"To create a small starter hole when pulled out or pushed in\"]": {
    "prompt": "When performing a rectangular roof ventilation cut under an approved incident plan, what is the purpose of the triangle at the corner?"
  },
  "[\"In Skill Drill 16-8, how long is the second cut?\",\"Skill Drill 16-8 seven nine eight\",\"1 to 2 feet\"]": {
    "prompt": "When performing a seven-nine-eight roof ventilation cut under an approved incident plan, how long is the second cut?"
  },
  "[\"How should a firefighter position themselves to pull a ceiling?\",\"Skill Drill 18-16: pulling a ceiling\",\"With their back toward a door, so debris does not block the exit\"]": {
    "prompt": "When opening a ceiling to check concealed fire during overhaul, how should a firefighter position themselves to pull a ceiling?"
  },
  "[\"Which way does the hook side of the pike pole tip face?\",\"Skill Drill 18-16: pulling a ceiling\",\"Away from you\"]": {
    "prompt": "When opening a ceiling to check concealed fire during overhaul, which way does the hook side of the pike pole tip face?"
  },
  "[\"What else is pulled down once the ceiling is opened?\",\"Skill Drill 18-16: pulling a ceiling\",\"Any insulation, such as rolled fiberglass\"]": {
    "prompt": "When opening a ceiling to check concealed fire during overhaul, what else is pulled down once the ceiling is opened?"
  },
  "[\"Which area of the ceiling is typically opened first?\",\"Skill Drill 18-16: pulling a ceiling\",\"The most heavily damaged areas, followed by the surrounding areas\"]": {
    "prompt": "When opening a ceiling to check concealed fire during overhaul, which area of the ceiling is typically opened first?"
  },
  "[\"On what is the length of pike pole based?\",\"Skill Drill 18-16: pulling a ceiling\",\"The height of the ceiling\"]": {
    "prompt": "When opening a ceiling to check concealed fire during overhaul, on what is the length of pike pole based?"
  },
  "[\"What is done first if the valve is locked and the key is readily available?\",\"Skill Drill 18-4: main OS&Y valve\",\"Unlock the padlock and remove the chain\"]": {
    "prompt": "When operating an authorized main OS&Y sprinkler control valve, what is done first if the valve is locked and the key is readily available?"
  },
  "[\"At what angle is each corner folded over?\",\"Skill Drill 18-8: water catch-all\",\"90 degrees, creating triangles\"]": {
    "prompt": "When using a salvage cover to create a water catch-all, at what angle is each corner folded over?"
  },
  "[\"Where does the firefighter stand to begin the one-person salvage cover roll?\",\"Skill Drill 18-12: one-person cover roll\",\"In front of the end of the object to be covered\"]": {
    "prompt": "When rolling a salvage cover using the one-firefighter method, where does the firefighter stand to begin the one-person salvage cover roll?"
  },
  "[\"What is done after an OS&Y valve has been reopened?\",\"Skill Drill 18-4: main OS&Y valve\",\"Lock the valve in the open position\"]": {
    "prompt": "When operating an authorized main OS&Y sprinkler control valve, what is done after an OS&Y valve has been reopened?"
  },
  "[\"How is a PIV reopened?\",\"Skill Drill 18-6: main post indicator valve\",\"Turn the stem the opposite way until resistance is strong and the indicator reads OPEN\"]": {
    "prompt": "When operating an authorized main post indicator sprinkler valve, how is a PIV reopened?"
  },
  "[\"Where is the outside edge folded to in the first step?\",\"Skill Drill 18-11: folding and rolling\",\"To the middle of the cover, creating a fold at the quarter point\"]": {
    "prompt": "When folding and rolling a salvage cover for storage, where is the outside edge folded to in the first step?"
  },
  "[\"What is removed from its storage position on the PIV?\",\"Skill Drill 18-6: main post indicator valve\",\"The handle\"]": {
    "prompt": "When operating an authorized main post indicator sprinkler valve, what is removed from its storage position on the PIV?"
  },
  "[\"To what height do the firefighters bring the edge of the cover?\",\"Skill Drill 18-14: balloon toss\",\"Waist height\"]": {
    "prompt": "When spreading a salvage cover using the balloon toss, to what height do the firefighters bring the edge of the cover?"
  },
  "[\"Where is the nozzle aimed on a burning liquid?\",\"Skill Drill 9-4 Class B Fire with Dry Chemical\",\"At the near edge of the surface of the burning liquid\"]": {
    "prompt": "When extinguishing a Class B fire with a dry-chemical portable extinguisher, where is the nozzle aimed on a burning liquid?"
  },
  "[\"What is 5 to 45 ft in meters?\",\"Skill Drill 9-3 Class A Fire with Multipurpose Dry Chemical\",\"2 to 14 m\"]": {
    "prompt": "Rounded to the nearest tenth of a meter, what is the distance range of 5 to 45 feet?",
    "choices": {
      "2 to 14 m": "1.5 to 13.7 m",
      "1.5 to 14 m": "2.0 to 14.0 m",
      "2 to 12 m": "1.5 to 12.0 m",
      "3 to 15 m": "3.0 to 15.0 m"
    },
    "why": "Multiply feet by 0.3048: 5 ft is 1.524 m and 45 ft is 13.716 m. This is a unit conversion, not an extinguisher operating-distance recommendation. Source: NIST."
  },
  "[\"Within what distance must you be for a wet-chemical extinguisher to be effective?\",\"Skill Drill 9-9 Deep-Fat Fryer with Wet Chemical\",\"8 to 12 ft\"]": {
    "prompt": "When using the specified wet-chemical extinguisher on a deep-fat fryer fire, within what distance must you be for a wet-chemical extinguisher to be effective?"
  },
  "[\"Within what distance must you be for a halogenated extinguisher to be effective?\",\"Skill Drill 9-7 Halogenated Stored-Pressure Extinguisher\",\"3 to 35 ft\"]": {
    "prompt": "When using a halogenated stored-pressure portable extinguisher, within what distance must you be for a halogenated extinguisher to be effective?"
  },
  "[\"What is 8 to 12 ft in meters?\",\"Skill Drill 9-9 Deep-Fat Fryer with Wet Chemical\",\"2.5 to 4 m\"]": {
    "prompt": "Rounded to the nearest tenth of a meter, what is the distance range of 8 to 12 feet?",
    "choices": {
      "2.5 to 4 m": "2.4 to 3.7 m",
      "2 to 3.5 m": "2.0 to 3.5 m",
      "3 to 4.5 m": "3.0 to 4.5 m",
      "2.5 to 3.5 m": "2.5 to 4.0 m"
    },
    "why": "Multiply feet by 0.3048: 8 ft is 2.4384 m and 12 ft is 3.6576 m. This is a conversion, not a prescribed extinguisher operating distance. Source: NIST."
  },
  "[\"What must be ensured about your safety?\",\"Skill Drill 9-2 Class A Fire with Stored-Pressure Water\",\"That you have an exit route from the fire and do not turn your back on it\"]": {
    "prompt": "When using a stored-pressure water extinguisher on a Class A fire, what must be ensured about your safety?"
  },
  "[\"Where is the nozzle aimed for a deep-fat fryer fire?\",\"Skill Drill 9-9 Deep-Fat Fryer with Wet Chemical\",\"At the surface of the burning oil\"]": {
    "prompt": "When using the specified wet-chemical extinguisher on a deep-fat fryer fire, where is the nozzle aimed for a deep-fat fryer fire?"
  },
  "[\"What is tied first?\",\"Skill Drill 8-11 Figure Eight Follow-Through\",\"A simple figure eight knot, left loose\"]": {
    "prompt": "When tying a figure-eight follow-through knot with fire-service rope, what is tied first?"
  },
  "[\"How much rope must be left between the knot and the working end?\",\"Skill Drill 8-11 Figure Eight Follow-Through\",\"Enough to wrap around the object or pass through the opening and still tie the follow-through\"]": {
    "prompt": "When tying a figure-eight follow-through knot with fire-service rope, how much rope must be left between the knot and the working end?"
  },
  "[\"From which end does the second rope enter the knot?\",\"Skill Drill 8-14 Figure Eight Bend\",\"The opposite end\"]": {
    "prompt": "When joining two ropes with a figure-eight bend, from which end does the second rope enter the knot?"
  },
  "[\"How is the loop formed in the doubled section?\",\"Skill Drill 8-10 Figure Eight on a Bight\",\"By passing the working end behind the standing part of the rope\"]": {
    "prompt": "When forming a figure-eight on a bight using fire-service rope, how is the loop formed in the doubled section?"
  },
  "[\"What is done after threading the end of the rope through the loop from the back?\",\"Skill Drill 8-8 Clove Hitch in the Open\",\"Uncross your hands to create a loop in each hand\"]": {
    "prompt": "When tying a clove hitch in the open using fire-service rope, what is done after threading the end of the rope through the loop from the back?"
  },
  "[\"How is the clove hitch tightened?\",\"Skill Drill 8-8 Clove Hitch in the Open\",\"By pulling the ends of the rope in opposite directions perpendicular to the object\"]": {
    "prompt": "When tying a clove hitch in the open using fire-service rope, how is the clove hitch tightened?"
  },
  "[\"In which direction does the working end follow the original knot?\",\"Skill Drill 8-11 Figure Eight Follow-Through\",\"The opposite direction\"]": {
    "prompt": "When tying a figure-eight follow-through knot with fire-service rope, in which direction does the working end follow the original knot?"
  },
  "[\"When does the supply engine driver and operator charge the supply line?\",\"Reverse hose lay\",\"Upon the signal from the attack engine driver and operator\"]": {
    "prompt": "During a reverse hose lay, one engine is positioned at the fire and a second engine is at the hydrant. The supply hose is connected between both engines. When should the pump operator at the hydrant charge the supply line?",
    "why": "The supply engine at the hydrant provides water to the attack engine at the fire. Wait for confirmation from the attack engine pump operator that the receiving end is connected and ready before charging the line according to department procedure. Connecting to the hydrant alone does not establish readiness.",
    "choices": {
      "Upon the signal from the attack engine driver and operator": "When the attack engine pump operator signals they are ready to receive water",
      "As soon as the hydrant connection is made": "Immediately after the hydrant connection is made, regardless of the receiving engine",
      "After the first attack line has been bled at the nozzle": "After the location of the fire is reported, regardless of hose readiness",
      "Once the fire has been located": "When an attack nozzle is bled, regardless of the receiving engine’s signal"
    }
  },
  "[\"What does the firefighter at the hydrant wait for before charging the line?\",\"Forward hose lay\",\"A signal from the attack engine driver and operator that they are ready\"]": {
    "prompt": "During a forward hose lay from a hydrant to an attack engine at the fire, what must the firefighter at the hydrant receive before opening the hydrant to charge the supply hose?",
    "why": "The attack engine pump operator confirms the receiving end is connected and ready. Use the department’s agreed signal or radio procedure.",
    "choices": {
      "A signal from the attack engine driver and operator that they are ready": "Confirmation from the attack engine pump operator that the supply connection is ready",
      "The sound of the pump being engaged": "The sound of the apparatus pump being engaged",
      "A radio report that the fire has been located": "A radio report locating the fire",
      "Confirmation that the nozzle has been bled": "Confirmation that the attack nozzle has been bled"
    }
  },
  "[\"How far is the hydrant valve opened in a forward hose lay?\",\"Forward hose lay\",\"Fully\"]": {
    "prompt": "When charging a supply hose through a conventional fire hydrant during a forward hose lay, after receiving the readiness signal, how far should the hydrant valve be opened?",
    "why": "Conventional hydrants are opened slowly and fully in normal operation, in accordance with local procedures and hydrant design. Avoid rapid valve movement and water hammer."
  },
  "[\"What shape is the hose line formed into when it is advanced from a standpipe outlet?\",\"Standpipe outlets\",\"A U-shape\"]": {
    "prompt": "In the described standpipe deployment drill, which shape is used to arrange the attack hose when advancing it from an interior standpipe outlet?",
    "why": "This question refers to a specified standpipe hose arrangement. The layout may differ with stairwell geometry, available space, department procedure, and equipment."
  },
  "[\"Dropping an attack line at the fire and driving to the hydrant is similar to which supply evolution?\",\"Attack line evolutions\",\"A reverse hose lay\"]": {
    "prompt": "An engine drops a hose to serve the attack crew at the fire, then lays hose while driving toward a water source. Which supply-hose lay has the same direction of deployment?"
  },
  "[\"Where does the firefighter stand at the start of a shoulder carry?\",\"Supply hose carries\",\"On the ground at the tailboard of the apparatus\"]": {
    "prompt": "When beginning a shoulder carry of supply hose from the apparatus hose bed, where does the firefighter stand in the described ground-level carry?"
  },
  "[\"How does NFPA define supply line evolutions?\",\"Supply line evolutions\",\"The process of laying supply hose to deliver water from a water supply source to an attack engine\"]": {
    "prompt": "What is the purpose of a fire-service supply line evolution?"
  },
  "[\"What does a second firefighter do as the next coupling comes off the bed?\",\"Supply hose carries\",\"Grasps that coupling and places the hose over their shoulder\"]": {
    "prompt": "During a multi-firefighter shoulder carry of supply hose from an apparatus hose bed, how does the second firefighter take the next portion of hose for the carry?"
  },
  "[\"What is the working hose drag used for?\",\"Supply hose carries\",\"To deploy hose from a hose bed and advance the line over a short distance\"]": {
    "prompt": "What is the purpose of a working hose drag when a firefighter needs to move hose from the apparatus a short distance?"
  },
  "[\"What signal does the firefighter at the hydrant give once the hose is secured?\",\"Forward hose lay\",\"A signal for the engine driver and operator to proceed to the fire\"]": {
    "prompt": "At the hydrant during a forward hose lay, the firefighter has secured the dry supply hose and moved to a safe position. What signal is given to the driver before the engine lays hose toward the fire?"
  },
  "[\"Where does the second of the two flows created by a four-way valve go?\",\"Four-way hydrant valve\",\"Through the valve to the supply hose connected to the attack engine\"]": {
    "prompt": "A four-way hydrant valve is installed and a supply engine is connected to boost pressure. Which hose carries the water delivered from the valve toward the engine at the fire?",
    "why": "In this arrangement the hydrant valve permits an engine at the water source to boost pressure in the hose supplying the attack engine, using the valve according to its design.",
    "choices": {
      "Through the valve to the supply hose connected to the attack engine": "The supply hose running to the attack engine",
      "Through the valve back to the hydrant barrel": "A hose returning water to the hydrant barrel",
      "To the booster tank on the supply engine": "A hose filling the supply engine booster tank",
      "To a gated wye that divides it into two smaller attack lines": "Two attack handlines connected directly to a gated wye"
    }
  },
  "[\"Where must the firefighter avoid standing in Skill Drill 13-5?\",\"Four-way hydrant valve\",\"Between the fire hydrant and hose\"]": {
    "prompt": "When a firefighter attaches or operates a four-way hydrant valve during hose deployment, which position exposes them to being trapped by a moving or tightening hose?"
  },
  "[\"Which of these is part of supply line evolutions?\",\"Supply line evolutions\",\"Deploying and laying supply hose between a water source and an engine\"]": {
    "prompt": "Which task establishes the water supply between a source and the engine supplying attack lines?"
  },
  "[\"What happens after the rear firefighter has laid out all of their hose?\",\"Supply hose carries\",\"The next firefighter starts laying out hose from their shoulder\"]": {
    "prompt": "During a multiple-firefighter shoulder carry of supply hose, after the rear firefighter finishes laying out their portion, what happens next?"
  },
  "[\"Where must the firefighter avoid standing while the apparatus pulls away?\",\"Forward hose lay\",\"Between the hose and the fire hydrant\"]": {
    "prompt": "During a forward hose lay, which position puts the hydrant firefighter at risk of being caught between the hydrant and the supply hose as the hose tightens?",
    "choices": {
      "Between the hose and the fire hydrant": "Between the secured hose and the hydrant",
      "Behind the hydrant": "At a designated safe position clear of the hose path",
      "On the sidewalk next to the hydrant": "On a clear sidewalk well outside the hose movement area",
      "Anywhere the driver and operator cannot see them in the mirrors": "At a safe location clear of the moving apparatus and hose"
    },
    "why": "The space between the hose and the hydrant is a pinch or entanglement hazard as the apparatus deploys the line. Remain clear of the hose path and moving apparatus, maintain communication and follow department procedures."
  },
  "[\"What does the firefighter grasp after stepping off the apparatus in a forward hose lay?\",\"Forward hose lay\",\"The coupling on the hose in the hose bed\"]": {
    "prompt": "During a forward supply-hose lay, which component on the end of the supply hose connects it to the fire hydrant or a compatible hydrant adapter?",
    "choices": {
      "The coupling on the hose in the hose bed": "The hose coupling",
      "The nozzle on the crosslay": "An attack-hose nozzle",
      "The four-way hydrant valve": "A four-way hydrant valve",
      "The loop or ear that has been built into the top layer of the load": "A hose-load pulling loop (ear)"
    },
    "why": "The coupling is the fitting at the hose end that makes the connection to the hydrant or a compatible adapter. A pulling loop or strap may help deploy hose but is not a connection fitting. The exact way a firefighter pulls hose from its bed depends on the apparatus, load and department procedure; the coupling is not the only possible handhold."
  },
  "[\"Where does the first of the two flows created by a four-way valve go?\",\"Four-way hydrant valve\",\"From the hydrant through the valve to the intake side of the pump on the supply engine\"]": {
    "prompt": "A second engine is connected to a four-way hydrant valve to boost water pressure for the attack engine. Where does the water from the hydrant flow to enter the supply engine pump?",
    "why": "The pump at the hydrant takes water through its intake and boosts pressure as needed. Follow the specific valve design and approved pumping procedure.",
    "choices": {
      "From the hydrant through the valve to the intake side of the pump on the supply engine": "Through the four-way valve to the supply engine pump intake",
      "From the hydrant directly to the nozzle on the attack line": "Directly to the attack handline nozzle",
      "From the supply engine back into the water main": "Back into the municipal water main",
      "From the attack engine to the fire department connection": "To the building fire department connection"
    }
  },
  "[\"What may be needed to attach the four-way hydrant valve to the hydrant outlet?\",\"Four-way hydrant valve\",\"An adaptor\"]": {
    "prompt": "When a four-way hydrant valve inlet does not match the hydrant outlet connection, which fitting may be needed?"
  },
  "[\"When might an adaptor be needed to connect supply hose to the hydrant outlet?\",\"Forward hose lay\",\"When large-diameter hose with a Storz-type coupling is used\"]": {
    "prompt": "A hydrant has a conventional threaded outlet. Which supply-hose coupling cannot connect directly to those threads without a compatible adapter?",
    "choices": {
      "When large-diameter hose with a Storz-type coupling is used": "A Storz-type nonthreaded coupling",
      "When the hose has threaded couplings": "A threaded coupling with matching diameter, thread type and connection",
      "When the hydrant has more than one outlet": "A threaded hydrant adapter with a matching connection",
      "When the supply hose is longer than the distance from the hydrant to the engine": "A compatible threaded swivel coupling that matches the outlet"
    },
    "why": "A Storz coupling uses a nonthreaded connection and requires a compatible adapter to mate with a threaded hydrant outlet. Threaded hose couplings can also require adapters if size or thread type does not match, so compatibility must be checked."
  },
  "[\"Where does the engine stop at the start of a forward hose lay?\",\"Forward hose lay\",\"Near the fire hydrant\"]": {
    "prompt": "At the start of a forward supply-hose lay from a hydrant toward the fire, where does the engine initially stop?"
  },
  "[\"What does an attack engine sometimes do after dropping an attack line at the fire?\",\"Attack line evolutions\",\"Drives from the fire to a fire hydrant\"]": {
    "prompt": "In the described reverse-direction attack-line evolution, an engine drops an attack hose at the fire and then deploys hose in the opposite direction. Where does the engine drive?",
    "why": "This is a specific deployment evolution, not a universal action for attack engines. The actual hose lay and apparatus positioning depend on department procedure and incident command."
  },
  "[\"What is the most common way of laying hose?\",\"Forward hose lay\",\"The forward hose lay\"]": {
    "prompt": "Which type of supply hose lay begins at the water source and ends at the engine positioned at the fire?",
    "why": "In a forward lay the apparatus deploys hose from the water source toward the attack position; the reverse direction is a reverse lay.",
    "choices": {
      "The forward hose lay": "Forward hose lay",
      "The reverse hose lay": "Reverse hose lay",
      "The split hose lay": "Split hose lay",
      "A combination load pulled from both sides of a split hose bed": "Combination hose load"
    }
  },
  "[\"What is done after the cap is removed from the standpipe outlet?\",\"Standpipe outlets\",\"The standpipe valve is opened to flush the standpipe\"]": {
    "prompt": "After removing the cap from a standpipe outlet and before connecting the attack hose, what step may be specified to clear debris and verify water availability?",
    "why": "Flush or inspect the standpipe outlet as specified by the local high-rise procedure, controlling discharge safely and checking for obstructions. Exact procedures vary by department."
  },
  "[\"How does NFPA define the reverse hose lay?\",\"Reverse hose lay\",\"A supply line that starts at the attack engine and ends at the water source\"]": {
    "prompt": "During a reverse hose lay using two engines, in which direction is the supply hose deployed?",
    "why": "The supply engine lays hose from the attack engine toward the water source. Water subsequently flows in the opposite direction, from the water source toward the attack engine.",
    "choices": {
      "A supply line that starts at the attack engine and ends at the water source": "From the attack engine at the fire toward the water source",
      "A supply line that starts at the water source and ends at the attack engine": "From the water source toward the attack engine at the fire",
      "A supply line laid in two directions from an intersection": "In two directions from a meeting point",
      "A supply line stretched from the discharge side of the pump to a fire department connection": "From a pump discharge to a building fire department connection"
    }
  },
  "[\"What does a split hose lay require between the two companies?\",\"Split hose lay\",\"Communication, such as by two-way radio\"]": {
    "prompt": "Two engine companies are completing a split hose lay from opposite directions toward a connection point. What is essential to coordinate their actions?"
  },
  "[\"How many firefighters may be required for a working hose drag?\",\"Supply hose carries\",\"Several\"]": {
    "prompt": "When a long or heavy section of supply hose is being deployed using a working hose drag, what staffing may be needed to move it safely?",
    "why": "Hose length, diameter, weight, obstacles and crew ability determine staffing; there is no universal number."
  },
  "[\"What does a four-way hydrant valve allow?\",\"Four-way hydrant valve\",\"The attack engine to connect to the water supply and a second engine to connect to provide additional pressure\"]": {
    "prompt": "Why might firefighters use a four-way hydrant valve when an attack engine is supplied from a hydrant and a second engine will boost water pressure?"
  },
  "[\"Where does the firefighter who dropped the supply line go afterward?\",\"Split hose lay\",\"They walk to the fire\"]": {
    "prompt": "After a firefighter drops the supply hose at the designated meeting point during the described split hose lay, where are they directed to proceed in that specific evolution?",
    "why": "The training sequence describes proceeding to the fire; actual personnel assignments, connection responsibilities and accountability depend on the incident plan."
  },
  "[\"What are attack hose used for?\",\"Attack line evolutions\",\"To discharge water from an engine onto a fire\"]": {
    "prompt": "What is the main purpose of an attack hose, as distinct from a supply hose?"
  },
  "[\"Why is a hose line positioned before it is charged?\",\"Supply hose carries\",\"A charged hose line is much heavier and more difficult to maneuver\"]": {
    "prompt": "Why should an attack or supply hose line be arranged along the intended route and the crew be ready before it is charged, when the procedure permits?"
  },
  "[\"How is the full length of hose laid out in a shoulder carry?\",\"Supply hose carries\",\"Each firefighter lays out their supply of hose in turn\"]": {
    "prompt": "When deploying supply hose by a multi-firefighter shoulder carry, how do the firefighters lay out adjacent portions of the hose?"
  },
  "[\"What is checked after the hydrant cap is removed in a forward hose lay?\",\"Forward hose lay\",\"The operating condition of the hydrant\"]": {
    "prompt": "During a forward hose lay, after safely removing the hydrant outlet cap and before making the supply connection, what should the hydrant firefighter verify?"
  },
  "[\"Which situation could call for a split hose lay?\",\"Split hose lay\",\"The attack engine must approach along a dead-end street with no hydrant\"]": {
    "prompt": "Which water-supply scenario may favor a split hose lay, in which two engines deploy hose from a designated meeting point in different directions?"
  },
  "[\"Which way does the firefighter walk in a working hose drag?\",\"Supply hose carries\",\"In the direction they want to advance the hose\"]": {
    "prompt": "When a firefighter uses a working hose drag to move uncharged hose from the apparatus, in what direction should they walk?"
  },
  "[\"What does using a standpipe outlet eliminate the need for?\",\"Standpipe outlets\",\"Advancing hose lines from the attack engine to an upper floor\"]": {
    "prompt": "In a building equipped with a functioning standpipe system, a crew connects its attack hose to an appropriate upper-floor outlet. What labor-intensive hose deployment may this avoid?",
    "why": "A suitable standpipe provides an interior connection point; crews still need to establish a reliable water supply and deploy the attack hose from that outlet according to department procedures."
  },
  "[\"What connects the supply engine to the hydrant in a reverse hose lay?\",\"Reverse hose lay\",\"Another line, run from the intake side of the pump to the hydrant\"]": {
    "prompt": "During a two-engine reverse hose lay, the long supply hose connects the supply engine discharge to the attack engine intake. What separate hose connection supplies water from the hydrant to the supply engine pump?",
    "why": "The hydrant supplies the intake of the engine at the water source; its discharge supplies the engine at the incident.",
    "choices": {
      "Another line, run from the intake side of the pump to the hydrant": "A separate intake hose between the hydrant and the supply engine pump",
      "The same line that was laid out from the hose bed": "The long supply hose that runs to the attack engine",
      "A four-way hydrant valve in every case": "An attack handline with a nozzle",
      "A short section of attack hose taken from one of the crosslays": "A hose connecting two pump discharge outlets"
    }
  },
  "[\"In a forward hose lay, where is the supply hose anchored?\",\"Forward hose lay\",\"Near the water source, usually the hydrant\"]": {
    "prompt": "At the beginning of a forward supply hose lay, where is the hose secured before the engine moves toward the fire?"
  },
  "[\"Why is it often difficult to get accurate information from escaping occupants?\",\"Search and rescue size-up\",\"They have just escaped from a burning building, especially if they believe family, friends, or a pet may still be inside\"]": {
    "prompt": "During search-and-rescue size-up at a house fire, a resident who knows the layout has just escaped and fears that a family member is still inside. The resident is having difficulty recalling where they last saw that person. What human factor may explain this difficulty?",
    "why": "Acute stress after escaping a dangerous event can affect concentration, recall and communication. Listen calmly, obtain specific information, relay it to command and verify reports through the assigned search and accountability procedures. Do not assume that a distressed occupant is unreliable or that the building is empty.",
    "choices": {
      "They have just escaped from a burning building, especially if they believe family, friends, or a pet may still be inside": "Fear and emotional distress may interfere with the resident’s memory and communication",
      "They are usually unfamiliar with the layout of the building they have escaped from, and with the names of its rooms": "The resident’s lack of familiarity with the building layout",
      "They are normally moved away from the scene before firefighters can speak to them": "Limited visibility of the flames from outside the house",
      "They are rarely able to see the fire from the position in which they escaped": "A lack of information about which apparatus arrived first"
    }
  },
  "[\"Which three factors help determine possible occupants when information is not available?\",\"Search and rescue size-up\",\"Type of occupancy; size, construction, and arrangement of the building; and time of day and day of the week\"]": {
    "prompt": "When firefighters have no reliable reports of who is inside a burning building, which group of size-up factors can help estimate likely occupancy?",
    "why": "Use the occupancy type, layout, building characteristics and time or day to estimate likely occupants. These are clues, not confirmation of occupancy or evacuation. Search assignments depend on command and actual conditions.",
    "choices": {
      "Type of occupancy; size, construction, and arrangement of the building; and time of day and day of the week": "Building use, building layout and characteristics, and the time and day",
      "Type of occupancy; the number of vehicles present; and the condition of the exterior": "The color of the hydrants, length of supply hose, and apparatus model",
      "Size of the building; the number of exits; and the presence of a sprinkler system": "The age of the apparatus fleet, pump rating, and crew uniform",
      "Construction type; the age of the building; and the number of stories above grade": "The location of the fire department connection, nozzle type, and radio model"
    }
  },
  "[\"Who usually conducts the initial size-up?\",\"Search and rescue size-up\",\"The first-arriving company officer\"]": {
    "prompt": "At a typical structure fire, who begins the incident size-up on arrival before command is transferred to a later-arriving officer?",
    "why": "The first-arriving officer normally begins the initial size-up and establishes incident command as required by department policy. Size-up continues throughout the incident."
  },
  "[\"Which occupants need more assistance to evacuate?\",\"Search and rescue size-up\",\"Young children and elderly people\"]": {
    "prompt": "Which age groups may be more likely to need physical help during evacuation from a house fire, compared with healthy independent adults?",
    "why": "Young children and some older adults may require assistance; mobility, awareness, disability, smoke exposure and other circumstances also affect evacuation. Assess individual needs."
  },
  "[\"Which occupants are specifically noted as being at greater risk?\",\"Search and rescue size-up\",\"Individuals confined to a bed or a wheelchair\"]": {
    "prompt": "During search-and-rescue size-up, which group is especially likely to need help evacuating because of limited mobility?",
    "why": "People who are unable to walk unaided, including some people who use wheelchairs or are confined to bed, may need assistance. Individual abilities and the situation matter."
  },
  "[\"Which flame-related observations are made during size-up?\",\"Search and rescue size-up\",\"The amount of visible flames and the number of openings where flames are visible\"]": {
    "prompt": "Which observations of visible flames during the exterior size-up help firefighters estimate the extent and location of a structure fire?",
    "why": "Visible flame amount and the number/location of involved openings provide clues, but are not a substitute for assessing smoke, flow path, construction, interior fire extension and other conditions.",
    "choices": {
      "The amount of visible flames and the number of openings where flames are visible": "How much fire is visible and which openings show flames",
      "The color of the flames and the height they reach above the roof line": "The exact fire temperature measured visually from outside",
      "The temperature of the flames and the rate at which they are spreading": "The chemical composition of every burning material",
      "The distance of the flames from the nearest exposure building": "The exact time each room reached its peak temperature"
    }
  },
  "[\"Who is at greater risk than adolescents and adults?\",\"Search and rescue size-up\",\"Young children and elderly people\"]": {
    "prompt": "When comparing people with similar exposure to fire and smoke, which age groups are generally more vulnerable and may have difficulty escaping without help?",
    "why": "Young children and older adults are generally more vulnerable, but risk also depends on location, smoke exposure, mobility, sleep and other individual circumstances.",
    "choices": {
      "Young children and elderly people": "Young children and older adults",
      "Occupants who are asleep when the fire starts": "Healthy working-age adults with no mobility limitations",
      "Occupants who are unfamiliar with the building": "Adults trained to evacuate independently",
      "Occupants on the upper floors of the structure": "Healthy adults who are awake and already at a safe exit"
    }
  },
  "[\"Which resident information does a preincident plan include?\",\"Search and rescue size-up\",\"The location of handicapped residents' apartments\"]": {
    "prompt": "When available and appropriately maintained, which information in a residential preincident plan can help crews identify where occupants may need evacuation assistance?",
    "why": "A preincident plan may include locations of occupants requiring evacuation assistance, subject to privacy and local procedures. Such information is not guaranteed to be current; verify on scene.",
    "choices": {
      "The location of handicapped residents' apartments": "Locations of apartments where residents may need mobility or evacuation assistance",
      "The telephone numbers of all of the residents": "Vehicle ownership information unrelated to rescue",
      "The names of the residents on each floor level": "Decorating preferences of the occupants",
      "The vehicles owned by each of the residents": "Names of visitors who previously entered the building"
    }
  },
  "[\"What must be remembered about occupants at windows or on balconies?\",\"Search and rescue size-up\",\"They realize the danger and want to be rescued, but there may be others inside\"]": {
    "prompt": "During a building fire, occupants are visible at windows or on balconies requesting rescue. What must firefighters remember about other possible occupants?",
    "why": "Visible victims require assessment and appropriate rescue, but other people could remain inside. Follow incident command and search assignments rather than assuming that all occupants are visible."
  },
  "[\"Which of these is a size-up factor concerning the occupants?\",\"Search and rescue size-up\",\"Their ability to evacuate themselves\"]": {
    "prompt": "During a residential fire size-up, which factor directly helps determine whether occupants may need rescue assistance?"
  },
  "[\"Which smoke characteristics should be observed?\",\"Search and rescue size-up\",\"Volume, density, and velocity\"]": {
    "prompt": "During exterior fire size-up, which observable smoke characteristics help estimate changing fire conditions?",
    "why": "Smoke volume, density, velocity and color can provide clues to fire conditions. Assess them together with the structure, ventilation and fire location rather than relying on one characteristic.",
    "choices": {
      "Volume, density, and velocity": "Volume, density, velocity and color",
      "Temperature, toxicity, and flammability": "Exact toxic gas concentrations without a meter",
      "Height, weight, and direction of travel": "The molecular composition of the smoke from appearance alone",
      "Opacity, moisture content, and odor": "The exact interior air temperature from color alone"
    }
  },
  "[\"Which occupants are in greater danger?\",\"Search and rescue size-up\",\"Those close to the fire, above the fire, or in the flow path\"]": {
    "prompt": "During search-and-rescue size-up, which locations may place occupants at especially high risk from direct fire exposure or flow of hot gases and smoke?",
    "why": "Areas near the fire, above it and within a hazardous flow path may pose substantial risk. Actual priorities depend on tenability, occupant location, barriers, fire conditions, resources and incident command."
  },
  "[\"Which fire characteristics are evaluated to determine the level of risk?\",\"Search and rescue size-up\",\"The volume and intensity of the fire\"]": {
    "prompt": "Which two observable fire characteristics can help firefighters estimate the extent and severity of the fire during an initial exterior size-up?",
    "why": "Visible fire extent and intensity are useful size-up observations; risk assessment also considers construction, occupants, access, smoke and fire development.",
    "choices": {
      "The volume and intensity of the fire": "The amount of visible fire and its apparent intensity",
      "The temperature and the duration of the fire": "The exact ignition temperature of every fuel",
      "The fuel load and the compartment dimensions": "The exact duration of burning before arrival",
      "The color and the density of the flames themselves": "The precise fuel chemistry determined from a visual inspection"
    }
  },
  "[\"What is a preincident plan?\",\"Search and rescue size-up\",\"A document of general and detailed data used by responding personnel to manage emergencies effectively\"]": {
    "prompt": "Which planning document, prepared before an emergency, provides information about the building, access, hazards and systems to help responding firefighters manage an incident?"
  },
  "[\"What do more volume, darker color, and greater speed of smoke indicate?\",\"Search and rescue size-up\",\"More severe conditions\"]": {
    "prompt": "During structure-fire size-up, increasing smoke volume and velocity, together with dense or dark smoke, may warn firefighters of what possibility?",
    "why": "Increasing smoke volume, velocity and density can be warnings of deteriorating conditions or increased fire involvement; smoke color alone cannot establish intensity or predict a specific event. Consider the full set of conditions."
  },
  "[\"On what are search assignments based within a building?\",\"Search and rescue size-up\",\"Stairway locations, corridor arrangements, and the apartment or room numbering system\"]": {
    "prompt": "When assigning search areas in a large building such as an apartment complex, what layout information helps command define and communicate each crew’s search area?",
    "why": "Floor plans, stairs, corridors, and room or apartment identifiers help define assignments and avoid missed or duplicated areas. Life safety and fire conditions determine search priorities."
  },
  "[\"Which factor helps determine the level of risk?\",\"Search and rescue size-up\",\"The location of the fire within the structure\"]": {
    "prompt": "During search-and-rescue size-up, which factor directly affects where occupants may be exposed to the most heat and smoke inside the building?",
    "why": "Fire location can affect exposure, access and the flow of heat and smoke. Time, resources, building construction and other conditions also affect overall risk.",
    "choices": {
      "The location of the fire within the structure": "The location of the fire within the structure",
      "The number of companies that have been dispatched to the scene": "The manufacturer of the fire engine",
      "The distance from the nearest hydrant to the fire department connection": "The distance from the station to the incident",
      "The time that has elapsed since the alarm was first received at dispatch": "The make of the department’s portable radios"
    }
  },
  "[\"Which observation on the front lawn may indicate occupants?\",\"Search and rescue size-up\",\"Toys\"]": {
    "prompt": "During size-up of a house fire, which observation in the yard may suggest that children live at or visit the residence?",
    "why": "Children’s toys can suggest possible child occupants but cannot establish that children are present. Pass information to command and follow assigned search procedures."
  },
  "[\"What is an initial size-up?\",\"Search and rescue size-up\",\"A rapid evaluation of an incident on arrival, before the 360-degree walk-around\"]": {
    "prompt": "Which description best defines the initial size-up made by the first-arriving company officer at a structure fire?",
    "why": "Initial size-up is a rapid assessment that starts on approach and arrival; a walk-around if safe and feasible and continuing updates expand it. Do not assume the first observation is complete.",
    "choices": {
      "A rapid evaluation of an incident on arrival, before the 360-degree walk-around": "A rapid initial assessment of the incident on approach and arrival",
      "An evaluation conducted by the incident commander after the walk-around is complete": "A report prepared after all suppression operations end",
      "A detailed assessment made once all of the responding companies are on scene": "A detailed preincident survey completed months before the fire",
      "A survey of the building carried out in advance as part of preincident planning": "A final equipment inventory prepared after return to quarters"
    }
  },
  "[\"On what basis are search teams assigned?\",\"Search and rescue size-up\",\"Occupants in the most immediate danger, occupants in less danger, and the location of occupants\"]": {
    "prompt": "During a structure fire, which life-safety considerations should guide incident command when prioritizing search assignments?",
    "why": "Occupants facing the most immediate danger, their likely locations, and the feasibility and risk of rescue shape priorities. Incident command coordinates crews, suppression, ventilation and changing conditions.",
    "choices": {
      "Occupants in the most immediate danger, occupants in less danger, and the location of occupants": "The degree of danger to occupants and their known or likely locations",
      "The order in which the companies arrived and the equipment that each one carries": "The companies’ order of arrival alone",
      "The size of each crew and the amount of air remaining in their cylinders": "The number of hose sections on each engine alone",
      "The number of floors in the building and the number of rooms on each floor": "The floor number alone, without considering conditions"
    }
  },
  "[\"When is the risk greatest in a residential occupancy?\",\"Search and rescue size-up\",\"Late at night, when the occupants are probably asleep\"]": {
    "prompt": "Why may a residential fire late at night present an increased life-safety concern compared with the same fire while occupants are awake and alert?",
    "why": "Sleeping occupants may not immediately recognize smoke, heat or alarms and may need more time or assistance to escape. Risk depends on actual occupants, conditions and detection.",
    "choices": {
      "Late at night, when the occupants are probably asleep": "Occupants may be asleep and slower to recognize danger",
      "Early in the morning, as the occupants are preparing to leave": "Residential fire alarms operate only during daylight",
      "In the middle of the afternoon, when children return home": "Firefighters are unable to search residential buildings at night",
      "During the evening, when cooking is being carried out": "Smoke cannot travel through rooms while residents are awake"
    }
  },
  "[\"What is a 360-degree walk-around?\",\"Search and rescue size-up\",\"An evaluation and analysis of an incident conducted after the initial size-up is completed\"]": {
    "prompt": "During initial size-up of a structure fire, what is meant by a 360-degree walk-around when it can be conducted safely?",
    "why": "An exterior assessment of all accessible sides identifies conditions, exposures, access, possible victims and hazards. Report inaccessible sides and observations; size-up continues.",
    "choices": {
      "An evaluation and analysis of an incident conducted after the initial size-up is completed": "An exterior assessment of the accessible sides of the building and surrounding hazards",
      "A rapid evaluation of the incident made on arrival, before anything else is done": "An interior primary search of all rooms",
      "A systematic search of the exterior of the building for victims who have escaped": "A postincident inspection of damaged equipment",
      "A survey of the building and its surroundings carried out during preincident planning": "An evaluation of the building during routine preincident planning only"
    }
  },
  "[\"When is the life risk at a nightclub heightened?\",\"Search and rescue size-up\",\"On a Friday or Saturday night\"]": {
    "prompt": "When may a nightclub present particularly high life-safety risk during a fire, assuming its normal peak business hours?",
    "why": "Crowded operating hours, often weekend nights, can involve many occupants, limited or congested exits, and unfamiliarity with the building. Actual occupancy matters more than the day of the week."
  },
  "[\"What is hardware, in a door or window system?\",\"Door systems\",\"The parts that enable it to be locked or opened\"]": {
    "prompt": "During forcible-entry size-up, firefighters examine the components that allow a door or window to open, close, or be secured. Which group consists of operating and locking hardware?",
    "why": "Operating and locking hardware includes hinges, handles, latches and locks. Hinges allow movement, handles operate the opening, and latches and locks hold or secure it closed. Frame members, glazing and structural supports are different parts of the door or window assembly.",
    "choices": {
      "The parts that enable it to be locked or opened": "Hinges, handles, latches and locks",
      "The fasteners that hold the frame to the wall": "Door panels, glass panes and window glazing",
      "The hinges and pins alone, without the lockset": "Wall studs, headers and structural lintels",
      "The metal reinforcement inside a hollow frame": "Door jambs, window sills and frame members"
    }
  },
  "[\"Which elements are common to all locksets?\",\"Locksets\",\"The strike plate, latch, operating spindle, knob or lever, and cylinder\"]": {
    "prompt": "Which group contains typical components of a keyed door lockset and its associated strike, rather than parts of a door hinge or padlock?",
    "why": "A typical keyed lockset may include a latch or bolt, a cylinder, a handle or knob and an operating spindle, with a strike on the frame. Not every lockset has every component.",
    "choices": {
      "The strike plate, latch, operating spindle, knob or lever, and cylinder": "Strike plate, latch, operating spindle, knob or lever, and cylinder",
      "The strike plate, the deadbolt, the security collar, and the back plate": "Hinge leaves, hinge pin, door stop and closer arm",
      "The latch, shackle, lock body, and set screw": "Padlock shackle, padlock body and separate hasp",
      "The cylinder, hinge plate, pin, and door stop": "Door jamb, header, threshold and glazing"
    }
  },
  "[\"How does a swinging door operate?\",\"Door systems\",\"It has hinges on one side and swings from that side, opening in only one direction\"]": {
    "prompt": "Which description identifies a conventional single-action swinging pedestrian door?",
    "why": "A conventional side-hinged single-action door swings in one direction. Other doors may have double-action hinges or different pivot arrangements."
  },
  "[\"What is mounted on the inside of a door fitted with a tubular deadbolt?\",\"Locksets\",\"A thumb-turn on the back plate\"]": {
    "prompt": "On a conventional single-cylinder tubular deadbolt, which part on the interior side lets an occupant extend or retract the bolt without a key?",
    "why": "A thumbturn is common on the inside of a single-cylinder deadbolt; double-cylinder deadbolts use a key on both sides."
  },
  "[\"What kind of door stop does a glass storefront door frame have?\",\"Door systems\",\"An aluminum door stop bolted or snapped into place\"]": {
    "prompt": "Which type of door stop is common in the frame of an aluminum-framed glass storefront door?",
    "why": "Storefront frame construction varies. An aluminum stop may be attached or integrated according to the frame design."
  },
  "[\"What is the most common type of pedestrian door?\",\"Door systems\",\"The swinging door\"]": {
    "prompt": "Which common pedestrian door type opens by pivoting on hinges rather than sliding or rolling along a track?"
  },
  "[\"Where are rim locksets commonly found?\",\"Locksets\",\"On doors with panic hardware in commercial buildings that require the door to swing out\"]": {
    "prompt": "Which commercial door installation may use a surface-mounted rim exit device with panic hardware?",
    "why": "Rim exit devices can be found on outward-swinging egress doors. They are not the only type of exit hardware, and rim locks have other uses."
  },
  "[\"What are the three types of overhead door?\",\"Door systems\",\"Tilt-up, sectional, and rolling steel\"]": {
    "prompt": "Which group describes three common overhead door construction types, distinguished by how the door opens?"
  },
  "[\"How far does the dead latch of a locked tubular deadbolt extend into the strike plate?\",\"Locksets\",\"At least 1 inch\"]": {
    "prompt": "What part of a conventional extended tubular deadbolt projects into the strike in the door frame to secure the closed door?",
    "why": "The deadbolt projects into the strike. Deadbolt throw varies by listing and design; a one-inch throw is common but should not be assumed for every device.",
    "choices": {
      "At least 1 inch": "The deadbolt",
      "At least 2 inches": "The door hinge pin",
      "About half an inch": "The outside door handle",
      "About a quarter of an inch": "The door closer arm"
    }
  },
  "[\"What is a rolling steel overhead door?\",\"Door systems\",\"Interlocking steel slats that hinge and roll up into a cylindrical barrel\"]": {
    "prompt": "Which description identifies a rolling steel overhead door rather than a sectional door that travels on tracks?"
  },
  "[\"What is true of the cylinder on a rim lockset?\",\"Locksets\",\"It may or may not include a cylinder that can be opened with a key from the exterior\"]": {
    "prompt": "Can a commercial door fitted with a rim lock or rim exit device also have an exterior keyed cylinder?",
    "why": "Exterior key access depends on the hardware function and design; a rim device does not always have an outside keyed cylinder."
  },
  "[\"What kinds of latch may a mortise lockset have?\",\"Locksets\",\"A slam latch, a dead latch, or both\"]": {
    "prompt": "Which closing and locking components may be found in a typical mortise lock case?",
    "why": "Mortise locksets may contain a latchbolt, a deadbolt or both; some models incorporate an auxiliary deadlocking latch. The exact arrangement depends on lock function.",
    "choices": {
      "A slam latch, a dead latch, or both": "A latchbolt, a deadbolt, or both",
      "A slam latch only": "Only a hinge pin",
      "A dead latch only": "Only a door closer",
      "Neither, since it uses a bolt instead": "Neither a latch nor a bolt"
    }
  },
  "[\"What is a strike plate?\",\"Locksets\",\"A metal plate with a hole in it that is mounted on the door frame\"]": {
    "prompt": "On a conventional latched door, which frame-mounted metal fitting receives the latch or bolt when the door closes?",
    "why": "The strike (strike plate) accepts the latchbolt or deadbolt in the frame. Its design and mounting depend on the lock type.",
    "choices": {
      "A metal plate with a hole in it that is mounted on the door frame": "The strike plate",
      "A metal plate that is fixed to the edge of the door itself": "The hinge leaf",
      "A plate that reinforces the lockset against prying": "The lock cylinder",
      "A plate that covers the cylinder on the exterior": "The door closer"
    }
  },
  "[\"How is a rim lockset mounted?\",\"Locksets\",\"On the interior surface of the door with three to eight screws\"]": {
    "prompt": "Where is the body of a surface-mounted rim lock installed, as opposed to a recessed mortise lock?",
    "why": "Rim locks and rim exit devices are surface-mounted on the door. Fastener quantity and size vary by model.",
    "choices": {
      "On the interior surface of the door with three to eight screws": "On the surface of the door, usually on the interior side",
      "Into a rectangular cavity cut within the door": "In a rectangular pocket cut into the edge of the door",
      "Through two separate holes bored into the face of the door": "Through round bored openings in the door face and edge",
      "Onto the door frame beside the strike plate": "Inside the door frame with no lock body on the door"
    }
  },
  "[\"Which locking mechanisms are available on padlocks?\",\"Locksets\",\"Keyways, combination wheels, and combination dials\"]": {
    "prompt": "Which group lists common padlock locking mechanisms?"
  },
  "[\"How are awning and jalousie windows operated?\",\"Types of windows\",\"By a small wheel or crank\"]": {
    "prompt": "Which operating device is commonly used on crank-operated awning and jalousie windows?",
    "why": "Many awning and jalousie windows use a hand crank or similar control; operating devices vary by design."
  },
  "[\"Where are electrically activated locksets used?\",\"Locksets\",\"Where many people require access but security is a concern, and in private residences where a key is not desirable\"]": {
    "prompt": "Which situation is a typical application for an electrically controlled door lock or access-control system?",
    "why": "Electronic access control may be used in commercial or residential settings; egress and fire protection requirements still apply."
  },
  "[\"What are the two most common types of latch?\",\"Locksets\",\"The slam latch and the dead latch\"]": {
    "prompt": "Which two devices are commonly used to keep a door closed or lock it into its strike?",
    "why": "A spring latchbolt engages when a door closes; a deadbolt is extended or retracted by an authorized control. A deadlocking latch is a different device that helps prevent unintended retraction of a latchbolt.",
    "choices": {
      "The slam latch and the dead latch": "A spring latchbolt and a deadbolt",
      "The slam latch and the tubular latch": "A door closer and a threshold",
      "The dead latch and the mortise latch": "A hinge and a hinge pin",
      "The spring latch and the gravity latch": "A door stop and a glazing bead"
    }
  },
  "[\"What is the advantage of a metal-clad door?\",\"Door systems\",\"Increased fire resistance\"]": {
    "prompt": "For a metal-clad door assembly that is listed and labeled as fire rated, what performance characteristic does its rating describe?",
    "why": "Fire resistance is determined by the tested and listed assembly, not merely the presence of a metal skin. Inspect labels and construction rather than assuming every metal-clad door is fire rated.",
    "choices": {
      "Increased fire resistance": "Its tested ability to resist fire for the specified rating period",
      "A lighter weight for the same strength": "Its resistance to every type of forcible entry",
      "A lower cost than a hollow-core door": "Its ability to remain cool during a fire",
      "Easier removal of the hinge pins": "Its ability to prevent all smoke passage"
    }
  },
  "[\"What are sash frames?\",\"Window systems\",\"The part of the window system that moves to open or close the window by sliding or swinging out\"]": {
    "prompt": "On a window, what is the sash, as distinct from the outer frame attached to the building?",
    "why": "The sash is the framework that supports the glazing. An operable sash moves; a fixed sash does not.",
    "choices": {
      "The part of the window system that moves to open or close the window by sliding or swinging out": "The frame that holds the glass or glazing, which may be fixed or movable",
      "The component that attaches the whole of the window system to the structure of the building": "The rough opening in the building wall",
      "The glass or thermoplastic sheet that admits light to the interior": "The glass pane by itself",
      "The component that prevents the window being opened from outside": "The exterior wall header"
    }
  },
  "[\"What does it mean for an electric lockset to fail safe?\",\"Locksets\",\"It fails in the unlocked position\"]": {
    "prompt": "An electrically controlled door lock is specified as fail-safe. What happens to access from its secured side if electrical power to the lock is removed?",
    "why": "Fail-safe hardware unlocks the secured side when power is lost. Fail-secure hardware remains locked on that side; this distinction does not by itself determine whether free egress is available.",
    "choices": {
      "It fails in the unlocked position": "The secured side unlocks",
      "It fails in the locked position": "The secured side remains locked",
      "It sounds an alarm at the panel": "An alarm must sound without unlocking",
      "It retains its last commanded state": "The lock necessarily retains its last state"
    }
  },
  "[\"Where is wired glass often used?\",\"Types of glass\",\"In fire-rated doors with a window\"]": {
    "prompt": "Where might firefighters encounter older wire-reinforced glazing that was installed for fire-protection purposes?",
    "why": "Wired glass has historically been installed in some fire door and window openings. Fire and impact-safety ratings depend on the tested and listed product; traditional wired glass itself can present an injury hazard."
  },
  "[\"What is a privacy lockset?\",\"Locksets\",\"One operated by depressing a button or another simple action\"]": {
    "prompt": "Which lockset function is commonly installed on a bedroom or bathroom door and allows privacy from the outside without a conventional keyed exterior entry cylinder?",
    "why": "A privacy lockset typically has an interior button or turn control; designs vary."
  },
  "[\"What is wired glass?\",\"Types of glass\",\"Plate glass or tempered glass that has been reinforced with wire\"]": {
    "prompt": "Which description identifies traditional wired glass used in some building openings?",
    "why": "Traditional wired glass contains a steel mesh embedded within the glass. The wire does not make it tempered or automatically impact-safe; verify applicable fire and safety glazing ratings.",
    "choices": {
      "Plate glass or tempered glass that has been reinforced with wire": "Glass with a metal wire mesh embedded within it",
      "Annealed glass with a wire frame around its outer edge": "Ordinary clear glass with a metal border only",
      "Laminated glass with a wire mesh between the layers": "Glass with a plastic interlayer but no embedded wire",
      "Glass block with wire ties set into the mortar joints": "A glass block held in place by exterior ties"
    }
  },
  "[\"What is true of solid-core doors?\",\"Door systems\",\"They may be fire rated\"]": {
    "prompt": "What should firefighters remember about the fire rating of a solid-core door?",
    "why": "A solid-core door may be fire rated, but the core material alone does not establish the rating. Confirm the door and assembly’s listing or markings."
  },
  "[\"How do awning and jalousie windows differ?\",\"Types of windows\",\"Jalousie windows have shorter glass sections and more of them\"]": {
    "prompt": "Which description distinguishes a jalousie window from a conventional awning window?",
    "why": "A jalousie has multiple narrow overlapping glass slats that tilt. A conventional awning window has a larger sash hinged at its top.",
    "choices": {
      "Jalousie windows have shorter glass sections and more of them": "A jalousie uses multiple narrow tilting slats rather than one or more large top-hinged sashes",
      "Jalousie windows have larger sections and fewer of them": "A jalousie is always a fixed window with no moving parts",
      "Awning windows overlap when closed and jalousie windows do not": "An awning window slides horizontally while a jalousie slides vertically",
      "Awning windows are hinged at the bottom and jalousie at the top": "Both are identical in layout and operation"
    }
  },
  "[\"What is a set screw?\",\"Locksets\",\"A screw used to secure an object by pressure or friction against another object\"]": {
    "prompt": "What is the mechanical function of a set screw in a hardware assembly?"
  },
  "[\"What are the panels of a revolving door designed to do?\",\"Door systems\",\"Collapse outward onto one another with a certain amount of pressure\"]": {
    "prompt": "Some revolving doors have a listed emergency breakout feature. What happens to the door wings when that feature operates?",
    "why": "Some revolving door assemblies have a breakout or collapse feature to assist emergency movement. Do not assume every revolving door has it or works the same way."
  },
  "[\"What is a hollow-core door?\",\"Door systems\",\"A door with a sheet metal, wood, or fiberglass veneer over a light framework\"]": {
    "prompt": "Which description identifies a typical hollow-core door, as opposed to one with a solid core?",
    "why": "A hollow-core door commonly uses thin facing material over a lightweight internal framework or honeycomb core. It is not necessarily completely empty."
  },
  "[\"What is an awning window?\",\"Types of windows\",\"One with one large or multiple medium-size panels that do not overlap when closed, hinged at the top\"]": {
    "prompt": "Which window type has an operable sash hinged at the top that swings outward at the bottom?",
    "why": "An awning window is hinged at the top. Casement windows are generally side-hinged; hung windows slide vertically.",
    "choices": {
      "One with one large or multiple medium-size panels that do not overlap when closed, hinged at the top": "An awning window",
      "One made of small slats of tempered glass that overlap one another whenever the window is in the fully closed position": "A side-hinged casement window",
      "One that opens away from the building on a side hinge": "A double-hung window",
      "One with two sashes that slide vertically in the frame": "A fixed picture window"
    }
  },
  "[\"Which inert gas is used between the panes of insulated glass?\",\"Types of glass\",\"Argon\"]": {
    "prompt": "Which inert gas is commonly used to fill the space between panes in insulated glazing units?",
    "why": "Argon is a common fill gas, but other gases, such as krypton, are also used in some products."
  },
  "[\"How are single- and double-hung windows secured?\",\"Types of windows\",\"By one or two sash locks\"]": {
    "prompt": "Which hardware is commonly used to secure the moving sash of a single- or double-hung window in its closed position?"
  },
  "[\"What is a mortise lockset?\",\"Locksets\",\"A rectangular-shaped lockset that fits into a rectangular cavity within a door\"]": {
    "prompt": "Which description identifies a mortise lockset by its installation in the door?",
    "why": "A mortise lock case fits within a pocket cut into the door edge. Bored and rim locksets use different mounting arrangements."
  },
  "[\"Why should projected windows be avoided for entry?\",\"Types of windows\",\"They are not usually large enough for a person to enter through\"]": {
    "prompt": "Why may a projected or awning-style window be unsuitable as a firefighter entry opening?",
    "why": "The available opening may be too small or obstructed by the sash and its hardware. Assess the actual opening and use a safer available entry point."
  },
  "[\"How are glass blocks held together?\",\"Types of glass\",\"With a mortar similar to that used in masonry wall construction\"]": {
    "prompt": "How are conventional mortar-set glass blocks commonly joined in a wall assembly?",
    "why": "Mortar-set blocks use mortar joints. Other proprietary glass-block installation systems may use different joining materials."
  },
  "[\"What is true of the stop on a wood-rabbeted frame?\",\"Door systems\",\"It cannot be removed\"]": {
    "prompt": "What distinguishes the door stop in a wood-rabbeted frame from a separate planted wood stop?",
    "why": "The rabbet creates an integral stop as part of the frame profile. A separate planted stop is an attached component.",
    "choices": {
      "It cannot be removed": "The stop is formed as an integral part of the frame",
      "It can be unscrewed and taken off": "The stop is always nailed on as a separate strip",
      "It is held in place with adhesive only": "The stop is a removable aluminum extrusion",
      "It is a separate piece snapped into a groove": "The stop is a separate rubber weatherstrip"
    }
  },
  "[\"How does tempered glass break?\",\"Types of glass\",\"Into small, mostly dull-edged pieces\"]": {
    "prompt": "How does fully tempered safety glass typically fragment when broken?",
    "why": "Tempered glass generally breaks into many small fragments rather than large shards. Fragments can still cause injury; wear appropriate PPE.",
    "choices": {
      "Into small, mostly dull-edged pieces": "Into many relatively small pieces",
      "Into large shards with sharp edges": "Into large sharp shards typical of annealed glass",
      "Into a spider web that stays in the frame": "Into a bonded set of shards held by an interlayer",
      "Along the wire reinforcement within the pane": "Only along an embedded steel mesh"
    }
  },
  "[\"What is a dead latch?\",\"Locksets\",\"A manually operated latch bolt that is squared off and does not allow a door to be closed when slammed\"]": {
    "prompt": "Which component helps keep a closed door’s spring latchbolt from being pushed back without operating the authorized release mechanism?",
    "why": "An auxiliary deadlocking latch (deadlatch) prevents the spring latchbolt from being forced back when the door is closed. A deadbolt is a distinct bolt operated intentionally by a key or thumbturn.",
    "choices": {
      "A manually operated latch bolt that is squared off and does not allow a door to be closed when slammed": "An auxiliary deadlocking latch",
      "A spring-loaded angled latch bolt that engages the strike plate automatically whenever the door closes": "A door closer arm",
      "A bolt that retracts when the electric current to the lock is disrupted": "A hinge pin",
      "A bolt mounted on the surface of the door rather than within it": "A door stop"
    }
  },
  "[\"What are the five types of lockset?\",\"Locksets\",\"Bored, mortise, rim, smart, and padlock\"]": {
    "prompt": "Which group contains common categories of door and portable locking hardware based on mounting or lock design?",
    "why": "Bored, mortise and rim describe common mounting arrangements; smart describes electronic control, and a padlock is a portable lock. Categories can overlap and are not an exhaustive taxonomy.",
    "choices": {
      "Bored, mortise, rim, smart, and padlock": "Bored lock, mortise lock, rim lock, smart lock and padlock",
      "Bored, mortise, rim, tubular, and cylinder": "Hinge, frame, glass, sill and threshold",
      "Bored, surface, rim, electric, and shackle": "Sash, lintel, jamb, header and threshold",
      "Mortise, rim, padlock, slam, and dead": "Door closer, hinge pin, handle, glazing and wall stud"
    }
  },
  "[\"What is an entry lockset?\",\"Locksets\",\"A lockset with a keyed cylinder\"]": {
    "prompt": "Which common door lockset function allows controlled entry using a keyed cylinder?",
    "why": "An entry lockset commonly uses a keyed cylinder on the secured side; electronic access functions also exist."
  },
  "[\"What is true of most hollow-core doors?\",\"Door systems\",\"They are usually not actually hollow\"]": {
    "prompt": "Why is the term hollow-core door not an indication that the interior of the door is completely empty?",
    "why": "A hollow-core door may contain a honeycomb or lightweight framework between the skins, rather than a solid structural core."
  },
  "[\"What is a rim lockset?\",\"Locksets\",\"A lock mounted to the interior surface of a door\"]": {
    "prompt": "Which lock type has its lock body mounted on the door surface rather than recessed into its edge?",
    "why": "A rim lock is surface-mounted, often on the interior face of the door. A mortise lock fits into a pocket in the door edge.",
    "choices": {
      "A lock mounted to the interior surface of a door": "A rim lockset",
      "A lock fitted into a cavity cut into the door edge": "A mortise lockset",
      "A lock installed through two bored holes in the door": "A bored cylindrical lockset",
      "A lock attached to the door frame rather than the door": "A padlock"
    }
  },
  "[\"What is the hazard of broken annealed glass?\",\"Types of glass\",\"It creates large shards that can penetrate boots, gloves, and other PPE\"]": {
    "prompt": "What injury hazard is associated with broken ordinary annealed glass?",
    "why": "Annealed glass can form large sharp fragments capable of cutting or penetrating protective equipment. Appropriate protection and safe work practices are essential."
  },
  "[\"What is a casement window?\",\"Types of windows\",\"A window in a steel or wood frame that opens away from the building via a crank mechanism\"]": {
    "prompt": "Which window type has an operable sash hinged on one vertical side, commonly opening outward with a crank or handle?",
    "why": "A casement window is typically side-hinged. It can be crank-operated or use another opening mechanism.",
    "choices": {
      "A window in a steel or wood frame that opens away from the building via a crank mechanism": "A casement window",
      "A window that projects either inward or outward from a hinge located at the top or the bottom": "An awning window",
      "A window with two sashes that slide vertically within the frame": "A double-hung window",
      "A window of short overlapping slats operated by a hand wheel": "A jalousie window"
    }
  },
  "[\"What happens when laminated glass is broken?\",\"Types of glass\",\"It does not shatter; it cracks in a star shape or spider web pattern\"]": {
    "prompt": "What typically happens when laminated glass is struck hard enough to fracture it?",
    "why": "The glass may crack while fragments remain bonded to the interlayer. It can still be damaged or penetrated under sufficient force and can cause injury.",
    "choices": {
      "It does not shatter; it cracks in a star shape or spider web pattern": "The glass cracks, but many fragments remain attached to a bonding interlayer",
      "It breaks into small, mostly dull-edged pieces": "It always falls into loose small cubes",
      "It falls from the frame in large, sharp shards": "It necessarily falls out as large unbonded shards",
      "It holds together only until the surrounding frame is disturbed": "It breaks only along embedded steel wires"
    }
  },
  "[\"What is a padlock?\",\"Locksets\",\"A free-standing lock designed to be used with a chain or a hasp and a staple\"]": {
    "prompt": "Which lock is a separate portable device that can secure a chain or hasp rather than being built into a door?"
  },
  "[\"What is a wood-stopped door frame?\",\"Door systems\",\"One with a slender piece of lumber attached to the middle portion of the frame as a door stop\"]": {
    "prompt": "How is the stop formed on a wood door frame with a separate applied stop?",
    "why": "A strip of wood is attached to the frame so that the closed door rests against it, rather than using an integral rabbet."
  },
  "[\"How are locksets programmed to behave if power is lost?\",\"Locksets\",\"To fail either in the locked position, which is secure, or unlocked, which is safe\"]": {
    "prompt": "How can electrically controlled access hardware be specified to behave on the secured side of a door when power is lost?",
    "why": "Fail-safe unlocks the secured side; fail-secure stays locked on that side. Egress arrangements depend on the device, the installation and applicable code.",
    "choices": {
      "To fail either in the locked position, which is secure, or unlocked, which is safe": "Fail-safe unlocks; fail-secure remains locked",
      "To fail in the locked position in every installation": "Every electrically controlled door unlocks on power loss",
      "To fail in the unlocked position in every installation, whatever the occupancy": "Every electrically controlled door stays locked on power loss",
      "To hold their last state until power is restored": "All electrically controlled locks hold their last state"
    }
  },
  "[\"What is a wood-rabbeted frame?\",\"Door systems\",\"One with a thicker piece of lumber with a notch cut into the frame to act as the door stop\"]": {
    "prompt": "What shape defines a wood-rabbeted door frame, where the door rests against an integral stop?"
  },
  "[\"What is an electromagnetic lock?\",\"Locksets\",\"A thick metal plate on the door that is an electromagnet, with a corresponding plate on the frame\"]": {
    "prompt": "What is the operating principle of an electromagnetic door lock (maglock)?",
    "why": "An energized electromagnet holds an armature plate by magnetic attraction. The magnet and plate mounting locations vary by product and installation.",
    "choices": {
      "A thick metal plate on the door that is an electromagnet, with a corresponding plate on the frame": "An energized electromagnet attracts a metal armature plate to hold the door closed",
      "A lockset whose bolt is driven in and out by a small electric motor": "An electric motor moves a conventional keyed deadbolt mechanically",
      "A lock cylinder whose internal pins are aligned by an electronic signal sent from a proximity card": "A proximity reader directly moves the hinge pin",
      "A latch that is released by a current sent from a remote button": "A spring-loaded door closer holds the door locked"
    }
  },
  "[\"How is an electromagnetic lock unlocked?\",\"Locksets\",\"The current is disrupted\"]": {
    "prompt": "When electrical power is removed from a typical electromagnetic door lock, what happens to its magnetic holding force?",
    "why": "The holding force is released when the magnet is de-energized. Other locking hardware may still be present; follow incident procedures and assess the actual assembly.",
    "choices": {
      "The current is disrupted": "The magnetic holding force releases",
      "The current is increased": "The magnetic holding force increases",
      "A key is turned in the exterior cylinder": "A mechanical key must always be turned before the magnetic field releases",
      "A push bar on the interior is depressed": "The door hinges automatically disengage"
    }
  },
  "[\"What is the cylinder of a lockset?\",\"Locksets\",\"The mechanism within an entry lockset that prevents unauthorized entry\"]": {
    "prompt": "In a conventional keyed door lock, what is the function of the lock cylinder?",
    "why": "The cylinder interacts with the correct key to control authorized lock operation; the latchbolt or deadbolt secures the door.",
    "choices": {
      "The mechanism within an entry lockset that prevents unauthorized entry": "It accepts the correct key and controls the lock mechanism",
      "The housing that contains the latch bolt and its return spring": "It is the spring that closes the door",
      "The barrel into which a padlock shackle is secured": "It is the door frame member that receives the bolt",
      "The collar that protects the keyway from attack": "It is the hinge that supports the door"
    }
  },
  "[\"What is a door frame?\",\"Door systems\",\"The upright or vertical parts of a door system onto which a door is secured\"]": {
    "prompt": "Which part of a swinging door assembly surrounds its opening and supports or receives the door leaf and associated hardware?",
    "why": "A typical door frame includes side jambs and a head at the top; the hinge jamb supports the door and the strike jamb receives the latch or bolt.",
    "choices": {
      "The upright or vertical parts of a door system onto which a door is secured": "The door frame, including its jambs and head",
      "The horizontal member above the door that carries the weight of the wall": "The structural lintel by itself",
      "The metal plate mounted on the wall that receives the latch": "The strike plate alone",
      "The trim applied to the wall around the opening for appearance": "The trim around the opening alone"
    }
  },
  "[\"How far does the firefighter continue when draining a hose?\",\"Draining hose\",\"Down the length until the entire hose is drained\"]": {
    "prompt": "When draining a fire hose line made up of several sections after use, when is the draining task complete?",
    "choices": {
      "Down the length until the entire hose is drained": "When the full length of every hose section has been drained",
      "Until the first coupling is reached": "When the first section has been drained, even if the other sections still contain water",
      "Until half of the hose has been drained": "When half of the hose line has been drained",
      "Until the hose is light enough to carry": "When the hose becomes light enough to carry"
    },
    "why": "The entire hose must be drained. Reaching an intermediate coupling only marks the end of one section, not the completion of the whole line. A single section ends at its opposite coupling. Follow your department's procedure for separating, draining and inspecting the hose."
  },
  "[\"Which sulfur compound do electrochemical sensors test for?\",\"Gas detection\",\"Hydrogen sulfide\"]": {
    "prompt": "In a conventional four-gas meter that monitors oxygen, combustible gas (LEL) and carbon monoxide, which sulfur-containing toxic gas is typically the fourth measurement?",
    "choices": {
      "Hydrogen sulfide": "Hydrogen sulfide (H₂S)",
      "Nitrous oxide": "Nitrous oxide (N₂O)",
      "Sulfur dioxide": "Sulfur dioxide (SO₂)",
      "Carbon dioxide": "Carbon dioxide (CO₂)"
    },
    "why": "Hydrogen sulfide is the typical fourth gas in the common O₂/LEL/CO/H₂S configuration. Sulfur dioxide can also be detected by a dedicated electrochemical SO₂ sensor, so it is not universally incorrect. An instrument only monitors the gases for which it has suitable installed sensors; verify its configuration and follow department procedures."
  },
  "[\"Which gas do electrochemical sensors test for besides the toxic products?\",\"Gas detection\",\"Oxygen\"]": {
    "prompt": "Which atmospheric gas is routinely monitored for deficiency and enrichment by a conventional firefighting multi-gas meter?",
    "choices": {
      "Oxygen": "Oxygen",
      "Nitrogen": "Nitrogen",
      "Argon": "Argon",
      "Helium": "Helium"
    },
    "why": "A conventional four-gas meter monitors oxygen concentration to warn of oxygen-deficient or oxygen-enriched atmospheres. Verify the meter's actual sensors and alarm settings. Other gases require suitable dedicated instrumentation."
  },
  "[\"Which two further gases do electrochemical sensors test for?\",\"Gas detection\",\"Ammonia and chlorine\"]": {
    "prompt": "Which pair of hazardous gases can be monitored with appropriate dedicated electrochemical toxic-gas sensors?",
    "choices": {
      "Ammonia and chlorine": "Ammonia and chlorine",
      "Methane and butane": "Methane and butane",
      "Ozone and radon": "Ozone and radon",
      "Helium and argon": "Helium and argon"
    },
    "why": "Appropriate electrochemical sensors are available for ammonia and chlorine. Sensor technology and target gas vary with the instrument. Ozone may also be monitored by an electrochemical sensor, but radon is measured using radiation-detection methods; the pair is therefore not correct."
  },
  "[\"What should be used after the structure is cleared?\",\"Positive-pressure ventilation\",\"Natural ventilation, to prevent carbon monoxide build-up\"]": {
    "prompt": "After a controlled structure fire, visible smoke has been removed using a gasoline-powered positive-pressure ventilation (PPV) fan. Which method can continue air exchange without adding engine exhaust, when incident command determines conditions permit?",
    "choices": {
      "Natural ventilation, to prevent carbon monoxide build-up": "Natural ventilation through approved openings, with continued atmospheric monitoring",
      "A second positive-pressure fan at the exhaust opening": "Continue using a gasoline-powered PPV fan solely because visible smoke is gone",
      "Hydraulic ventilation to remove any remaining smoke": "Use a hose fog stream solely to replace the gasoline fan",
      "A smoke ejector hung in the entry doorway": "Install another gasoline-powered PPV fan regardless of atmospheric readings"
    },
    "why": "Natural ventilation can allow continued air exchange without introducing exhaust from a gasoline-powered fan, when conditions permit. This applies after fire control and visible smoke removal; it does not mean the atmosphere is safe. Coordinate ventilation with incident command, maintain appropriate respiratory protection and confirm atmospheric conditions using suitable gas monitoring. Electric or battery-powered fans may also be appropriate when ventilation is still needed."
  },
  "[\"What must be maintained at the exhaust opening?\",\"Positive-pressure ventilation\",\"Higher pressure, to retain an efficient flow\"]": {
    "prompt": "During positive-pressure ventilation (PPV), which pressure relationship drives contaminated air outward through the selected exhaust opening?",
    "choices": {
      "Higher pressure, to retain an efficient flow": "Air pressure inside the structure is higher than the outside air pressure at the exhaust",
      "Lower pressure, to draw the smoke outward": "Outside air pressure at the exhaust is higher than the interior air pressure",
      "The same pressure as at the entry opening": "Interior and exterior air pressures are equal at the exhaust",
      "A constant temperature in the exhausted gases": "Airflow depends only on maintaining a constant exhaust-gas temperature"
    },
    "why": "Positive-pressure ventilation increases interior pressure relative to outside air. The pressure difference promotes outward airflow through the selected exhaust opening. Wind and the ventilation configuration affect actual airflow; coordinate ventilation with incident command and interior crews."
  },
  "[\"Which engine is the hose pulled from in a forward hose lay?\",\"Forward hose lay\",\"The attack engine\"]": {
    "prompt": "In a single-engine forward supply-hose lay from a hydrant toward the fire, which apparatus deploys the hose from its own hose bed?",
    "choices": {
      "The attack engine": "The engine that will operate at the fire",
      "The supply engine": "A separate engine that remains at the hydrant",
      "The second-arriving engine in every case": "A second-arriving engine that has not reached the scene",
      "Whichever engine is carrying large-diameter hose in a split hose bed": "A ladder truck that is not providing the supply hose"
    },
    "why": "In the single-engine forward-lay example, the attack engine takes its supply hose from the water source toward its operating position. Multi-engine water-supply arrangements may assign roles differently."
  },
  "[\"How far past the hydrant does the driver and operator stop the apparatus in Skill Drill 13-2?\",\"Forward hose lay\",\"About 10 ft\"]": {
    "prompt": "At the start of a forward hose lay, what should guide the driver in choosing a safe stopping position near the hydrant?",
    "choices": {
      "About 10 ft": "Department procedure, safe clearance and sufficient hose reach",
      "About 6 ft": "A fixed six-foot distance for every apparatus and location",
      "About 25 ft": "A fixed 25-foot distance regardless of conditions",
      "Far enough that the hose bed is directly in line with the steamer port": "Alignment with a hydrant outlet regardless of safe clearance"
    },
    "why": "The course's example positions the apparatus about 10 ft (3 m) beyond the hydrant. Actual positioning depends on the apparatus, available hose, access, traffic and department procedures. The illustrated distance is not a universal requirement."
  },
  "[\"How far past the hydrant does the firefighter walk before turning back?\",\"Forward hose lay\",\"About 6 ft\"]": {
    "prompt": "In a forward-lay drill where the supply hose is secured by looping it around the hydrant, why does the firefighter first pull enough dry hose beyond the hydrant?",
    "choices": {
      "About 6 ft": "To provide enough slack to secure the line around the hydrant",
      "About 10 ft": "To measure a fixed 10-ft distance for every hose load",
      "About 25 ft": "To ensure an entire hose section is left unused",
      "Far enough to lay out one complete section of supply hose on the ground": "To charge the line before the apparatus departs"
    },
    "why": "The objective is to have enough hose to secure the line safely before the apparatus moves. The course illustrates pulling hose approximately 6 ft (1.8 m) past the hydrant and returning; the necessary slack varies with the layout and the department's prescribed securing method."
  },
  "[\"What is an advantage of the forward hose lay?\",\"Forward hose lay\",\"It establishes a water supply without assistance\"]": {
    "prompt": "What is a potential advantage of a single-engine forward supply-hose lay when an accessible hydrant and sufficient crew and hose are available?",
    "choices": {
      "It establishes a water supply without assistance": "The arriving engine may establish its own water supply without a second engine",
      "It needs no hydrant wrench": "The firefighter never needs tools to operate the hydrant",
      "It avoids the need to anchor the hose": "The hose never needs to be secured at the water source",
      "It allows two parallel supply lines to be laid at the same time from one hose bed": "Two engines must always lay parallel lines"
    },
    "why": "A forward lay may allow the initial engine company to establish a supply from an accessible hydrant without a second engine. This depends on the incident, crew, apparatus, hose and department procedures; it is not a guarantee that no assistance will be needed."
  },
  "[\"What does the second word of NFPA stand for?\",\"The modern fire service\",\"Fire\"]": {
    "prompt": "What does NFPA stand for?",
    "choices": {
      "Fire": "National Fire Protection Association",
      "Federal": "National Fire Prevention Agency",
      "Firefighting": "National Firefighter Professional Association",
      "Fire service": "National Federal Protection Authority"
    },
    "why": "NFPA is the National Fire Protection Association."
  },
  "[\"What is a career department?\",\"The modern fire service\",\"A department in which all members are paid, full-time firefighters\"]": {
    "prompt": "What distinguishes an all-career fire department from a combination department?",
    "choices": {
      "A department in which all members are paid, full-time firefighters": "All operational firefighters are paid career personnel",
      "A department in which most members are paid, full-time firefighters": "It is staffed by both paid career and volunteer firefighters",
      "A department in which all members are certified firefighters": "It uses only volunteer firefighters",
      "A department that employs firefighters as a primary occupation": "It has no paid operational firefighters"
    },
    "why": "An all-career department uses paid career firefighters; a combination department uses a mix of career and volunteer personnel."
  },
  "[\"What do CAD systems capture and store?\",\"Computer-aided dispatch\",\"Every radio transmission and time stamp as they occur\"]": {
    "prompt": "What is the primary purpose of computer-aided dispatch (CAD) in an emergency communications center?",
    "choices": {
      "Every radio transmission and time stamp as they occur": "To manage incident information, dispatch resources and maintain response records",
      "Every phone call received at the center": "To replace the portable radios used by firefighters",
      "Every dispatch message sent to stations": "To automatically detect every fire without a caller or alarm",
      "Every status change of every unit only": "To provide respiratory protection for telecommunicators"
    },
    "why": "CAD supports dispatch and records management. Voice recording may be integrated with CAD, but CAD is not inherently a system that records every radio transmission. Source: National 911 Program, CAD Interoperability."
  },
  "[\"What advantage do digital recording systems have?\",\"Voice records and activity logs\",\"A recording can be recalled at any time\"]": {
    "prompt": "What advantage does a digital voice-recording system provide when investigating an emergency call?",
    "choices": {
      "A recording can be recalled at any time": "Authorized personnel can retrieve a retained recording for review",
      "They require no backup power": "Recordings remain available forever regardless of retention policies",
      "They need no physical storage media": "Voice communications no longer need to be documented",
      "They transcribe recorded calls automatically": "The system eliminates the need for backup power"
    },
    "why": "Digital recording systems allow retained recordings to be retrieved subject to access and retention policies."
  },
  "[\"How does a base station compare with portable and mobile radios?\",\"Base stations\",\"It is more powerful\"]": {
    "prompt": "Which type of fire service radio is normally installed at a fixed location, such as an emergency communications center?",
    "choices": {
      "It is more powerful": "Base station",
      "It is less powerful but has a longer range": "Handheld portable radio",
      "It is equally powerful": "Apparatus-mounted mobile radio",
      "It is more powerful but limited to one channel": "Personal alert safety system (PASS)"
    },
    "why": "A base station is installed at a fixed location; actual transmit power and coverage depend on the system configuration."
  },
  "[\"Why is the PTT button released only after you finish?\",\"Skill Drill 4-2 Using a Radio\",\"So the message does not get cut off\"]": {
    "prompt": "Why should a firefighter finish speaking before releasing a radio's push-to-talk (PTT) button?",
    "choices": {
      "So the message does not get cut off": "To avoid cutting off the end of the radio message",
      "So the channel remains open for a reply": "To hold the channel indefinitely after speaking",
      "So the repeater can reset": "To change the assigned radio frequency",
      "So the recording system captures the whole message": "To activate the radio's emergency alert automatically"
    },
    "why": "Releasing the push-to-talk button too early can truncate the transmitted message."
  },
  "[\"What may the radio be for a firefighter in a dangerous situation?\",\"Modes of fire service communication\",\"The only means to call for help\"]": {
    "prompt": "A firefighter becomes trapped inside a structure and cannot communicate face-to-face with the crew. What is the primary emergency purpose of the portable radio?",
    "choices": {
      "The only means to call for help": "To transmit a Mayday and communicate the need for rescue to incident command",
      "The fastest means to call for help": "To replace the PASS device and all other distress signals",
      "The most reliable means to call for help": "To guarantee automatic rescue without communicating the emergency",
      "One of several means to call for help": "To wait until an officer requests a status report before calling for help"
    },
    "why": "A portable radio provides a critical way to transmit a Mayday and communicate rescue information. A PASS alarm and other emergency signaling methods can supplement radio communication; radio access is not guaranteed. Follow your department's Mayday procedures. Source: NJ Firefighter I emergency skills guidance and USFA Voice Radio Communications Guide."
  },
  "[\"To which radios does the repeater retransmit?\",\"Repeater systems\",\"All the radios on the designated channel\"]": {
    "prompt": "What does a radio repeater do with a received signal?",
    "choices": {
      "All the radios on the designated channel": "Retransmits it on the configured channel to extend communications coverage",
      "Only the radio that originated the signal": "Sends it only back to the radio that originated the message",
      "Only radios within line of sight": "Prevents other compatible radios from receiving it",
      "Only base stations and mobile radios": "Automatically converts every transmission into a Mayday"
    },
    "why": "A repeater receives and retransmits a signal, extending the coverage of the configured radio system. Reception still depends on range, conditions and equipment."
  },
  "[\"What is interoperability?\",\"Radio regulation\",\"The ability to communicate across different radio bands and between different agencies\"]": {
    "prompt": "What does communications interoperability mean during a multiagency incident?",
    "choices": {
      "The ability to communicate across different radio bands and between different agencies": "Responders from different agencies can communicate and exchange information when needed",
      "The ability of a radio to operate on several frequencies in one band": "Every agency must purchase the same brand of radio",
      "The ability of a repeater to serve multiple channels": "Each agency must use a different channel that nobody else can access",
      "The ability of agencies to share a single dispatch center": "Only a dispatcher can speak to personnel from other agencies"
    },
    "why": "Interoperability is the capability of agencies or systems to communicate together when needed; it does not require identical equipment."
  },
  "[\"When should normal radio traffic begin again after an evacuation?\",\"Evacuation message\",\"Not until the IC conducts roll call\"]": {
    "prompt": "After an emergency evacuation order, when should routine radio traffic resume?",
    "choices": {
      "Not until the IC conducts roll call": "When incident command has completed the required accountability process and authorizes routine traffic",
      "As soon as all units are out of the building": "As soon as any one crew exits the structure",
      "After the dispatcher clears the channel": "After an arbitrary five-minute countdown",
      "After five minutes have elapsed": "Whenever a firefighter has a routine update to send"
    },
    "why": "Keep the channel available for emergency and accountability traffic until incident command clears the restriction. Follow departmental emergency communications procedures."
  },
  "[\"What should a firefighter understand about their department?\",\"Using a radio\",\"Its terminology\"]": {
    "prompt": "Why should firefighters learn the radio terminology and communications procedures used by their department?",
    "choices": {
      "Its terminology": "To convey messages accurately and reduce misunderstandings",
      "Its radio licensing": "To make emergency calls unintelligible to other responders",
      "Its repeater locations": "To eliminate the need to listen for acknowledgements",
      "Its channel assignments only": "To avoid learning how to report a Mayday"
    },
    "why": "Familiarity with departmental procedures promotes clear communication. Use plain language especially during interagency operations."
  },
  "[\"In which two situations is a simplex system used?\",\"Simplex systems\",\"When the signal is needed to penetrate a specific building, or when operational security is critical\"]": {
    "prompt": "On a fireground, which use best describes direct (simplex) radio communication?",
    "choices": {
      "When the signal is needed to penetrate a specific building, or when operational security is critical": "Nearby crews communicate directly without relying on a repeater",
      "When the signal must reach a wide area, or when security is critical": "Crews communicate worldwide through a mandatory satellite link",
      "When a repeater has failed, or when the building is large": "Two people transmit and receive simultaneously on the same radio channel",
      "When multiple agencies respond, or when security is critical": "A dispatch computer assigns a new frequency for every conversation"
    },
    "why": "Direct/simplex communication permits compatible radios to communicate directly; range and building penetration depend on conditions. Source: USFA Voice Radio Communications Guide."
  },
  "[\"For what is a simplex system not adequate?\",\"Simplex systems\",\"Dispatching or communicating with units\"]": {
    "prompt": "Why is direct simplex radio communication often insufficient by itself for dispatching units across a large service area?",
    "choices": {
      "Dispatching or communicating with units": "Its direct radio-to-radio range can be too limited to reach all units",
      "Communicating between units on scene": "Simplex radios cannot send voice messages",
      "Operations inside a structure": "Simplex radios cannot be used by fireground crews",
      "Communications in which security is required": "Simplex communication always requires a working repeater"
    },
    "why": "Direct simplex is useful for tactical fireground communication but may lack the coverage needed for wide-area dispatch. Source: USFA Voice Radio Communications Guide."
  },
  "[\"What is emergency traffic?\",\"Emergency traffic\",\"An urgent message, such as a call for help or evacuation, transmitted over a radio that takes precedence over all normal radio traffic\"]": {
    "prompt": "Which statement defines emergency radio traffic rather than merely giving one example of it?",
    "choices": {
      "An urgent message, such as a call for help or evacuation, transmitted over a radio that takes precedence over all normal radio traffic": "Urgent safety-related traffic that takes priority over routine radio messages",
      "A routine progress report given priority by the dispatcher": "Every routine status report delivered on the assigned channel",
      "A call for help from a firefighter in imminent danger": "Any message transmitted by an officer, regardless of urgency",
      "A message sent only by the incident commander": "A recording of radio traffic for later review"
    },
    "why": "Emergency traffic has priority over routine transmissions and may include a Mayday or evacuation message; follow department procedures."
  },
  "[\"Which radio is the most powerful of the three types?\",\"Base stations\",\"The base station\"]": {
    "prompt": "Which radio category is designed for handheld use by a firefighter?",
    "choices": {
      "The base station": "Portable radio",
      "The mobile radio": "Fixed base station",
      "The portable radio": "Apparatus-mounted mobile radio",
      "They are equally powerful": "Fixed dispatch console"
    },
    "why": "A portable radio is handheld and designed for individual use. A base station is fixed, and a mobile radio is typically mounted in a vehicle."
  },
  "[\"What is one of the first observable signs of a working fire?\",\"Respiratory hazards\",\"Smoke\"]": {
    "prompt": "Which visible product of combustion can help firefighters assess a concealed fire even before they see flames?",
    "choices": {
      "Smoke": "Smoke",
      "A drop in the oxygen level at the door": "A fire alarm strobe",
      "Flame visible through a window": "An apparatus warning light",
      "Heat radiating from an exterior wall": "A reflection from a flashlight"
    },
    "why": "Smoke provides clues about fire conditions even when flames are not visible. Never infer that conditions are safe from the absence of visible smoke."
  },
  "[\"In what size teams must firefighters work in an IDLH environment?\",\"Donning the SCBA\",\"Teams of two\"]": {
    "prompt": "Under the two-in/two-out rule, what is the normal minimum number of firefighters entering an IDLH atmosphere for interior structural firefighting, excluding the outside standby personnel?",
    "choices": {
      "Teams of two": "Two",
      "Teams of three": "Three",
      "Teams of four": "Four",
      "Individually, with radio contact": "One"
    },
    "why": "The normal requirement is at least two firefighters inside, maintaining visual or voice contact, and at least two outside. Emergency life-rescue exceptions and local procedures apply. Source: OSHA 29 CFR 1910.134(g)(4)."
  },
  "[\"Of how many firefighters should a firefighting team consist?\",\"Teamwork\",\"At least two\"]": {
    "prompt": "What is the normal minimum number of firefighters in an interior structural firefighting team under the two-in/two-out rule?",
    "choices": {
      "At least two": "Two firefighters",
      "At least three": "One firefighter working alone",
      "Exactly two": "Four firefighters inside in every case",
      "At least four": "No minimum if they carry portable radios"
    },
    "why": "At least two enter together and two remain available outside under the normal two-in/two-out rule. More personnel may be required; emergency rescue exceptions and local procedures apply. Source: OSHA 29 CFR 1910.134(g)(4)."
  },
  "[\"What other condition calls for a defensive operation?\",\"Defensive operations\",\"When the level of risk to firefighters makes an interior, offensive attack unacceptable\"]": {
    "prompt": "During size-up, which condition supports choosing a defensive strategy instead of an interior offensive attack?",
    "choices": {
      "When the level of risk to firefighters makes an interior, offensive attack unacceptable": "The risks of interior operations outweigh the expected benefits",
      "When the fire has been reported by an automatic alarm rather than a caller": "The incident was initially reported by an alarm system",
      "When the department has a written preincident plan for that address": "The building address appears on a preincident plan",
      "When the first-arriving company is staffed by fewer than four members": "The apparatus arrived during daylight"
    },
    "why": "A defensive strategy may be appropriate when interior operations present unacceptable risk. Incident command evaluates conditions, life hazard, resources and risk versus benefit."
  },
  "[\"What is the ideal makeup of a hose team?\",\"Advancing from the entry point\",\"Three members at the nozzle and one at the door\"]": {
    "prompt": "In the four-person hose advancement example, three firefighters are assigned to the nozzle team. What is the fourth firefighter's assigned position?",
    "choices": {
      "Three members at the nozzle and one at the door": "At the entry door to assist hose advancement",
      "Two members at the nozzle and two at the door": "On a separate apparatus as the pump operator",
      "One member at the nozzle and one at the door": "On the roof performing ventilation alone",
      "Four members at the nozzle only": "At the hydrant leaving the nozzle team without entry support"
    },
    "why": "The example assigns three to the nozzle team and one at the entry door. Actual staffing and positions depend on the incident, available staffing and department procedures."
  },
  "[\"What else can the firefighter manning the door do?\",\"Factors influencing ventilation\",\"Assist in advancing the hose line\"]": {
    "prompt": "During a coordinated interior hose advance, how can the firefighter assigned to control the entry door support the hose team when conditions and the assignment permit?",
    "choices": {
      "Assist in advancing the hose line": "Help feed the hose line through the entry point while maintaining assigned door control",
      "Operate the positive-pressure fan outside": "Leave the entry point without notifying the crew",
      "Conduct the personnel accountability report": "Independently change the ventilation plan without coordinating",
      "Monitor the radio traffic for the attack crew": "Remove the crew's hose line from the entry point"
    },
    "why": "A firefighter assigned to the door may assist with advancing the hose while maintaining assigned door control. Coordinate with the attack crew and incident command."
  },
  "[\"Which type of ventilation is described as the most efficient?\",\"Vertical ventilation\",\"Vertical ventilation\"]": {
    "prompt": "Which ventilation method uses an opening above the fire area to allow rising hot gases and smoke to escape?",
    "choices": {
      "Vertical ventilation": "Vertical ventilation",
      "Horizontal ventilation": "Horizontal ventilation",
      "Hydraulic ventilation": "Hydraulic ventilation",
      "Negative-pressure ventilation": "Negative-pressure ventilation using an exhaust fan"
    },
    "why": "Vertical ventilation uses an elevated exhaust opening. Its effectiveness and safety depend on fire conditions, construction, flow path and coordination with suppression; it is not universally the most efficient method. Source: UL FSRI ventilation research."
  },
  "[\"What does any introduction of oxygen likely do to a fire in the decay stage?\",\"Ventilation and fire behavior\",\"Changes it from ventilation-limited to fuel-limited\"]": {
    "prompt": "What can happen when additional oxygen reaches a ventilation-limited fire that still has available fuel, before effective suppression?",
    "choices": {
      "Changes it from ventilation-limited to fuel-limited": "The fire can intensify and release more heat",
      "Changes it from fuel-limited to ventilation-limited": "The fire must extinguish immediately",
      "Returns it to the incipient stage of development": "The fire always returns safely to the incipient stage",
      "Has no effect until the compartment is fully open": "The additional air guarantees a reduction in fire intensity"
    },
    "why": "A ventilation-limited fire can grow rapidly when oxygen is supplied. Ventilation must be coordinated with suppression. Source: UL FSRI, Impact of Ventilation on Fire Behavior."
  },
  "[\"What is smoke described as in the lecture outline?\",\"Products of combustion\",\"A form of fuel\"]": {
    "prompt": "Why can smoke from an under-ventilated structure fire present a fire hazard beyond its toxicity?",
    "choices": {
      "A form of fuel": "It can contain combustible gases and particles that may ignite under suitable conditions",
      "A form of oxidizer": "It consists entirely of nonflammable water vapor",
      "A by-product with no fuel value": "It always prevents ignition of nearby fuel",
      "A mixture of water vapor and carbon": "Its presence guarantees that oxygen is absent from the entire structure"
    },
    "why": "Smoke is a mixture of combustion products; combustible gases and particles can be present. Not all components are fuel, and smoke is also toxic."
  },
  "[\"How often does lightweight construction collapse compared with other construction?\",\"Lightweight construction\",\"More frequently\"]": {
    "prompt": "Why should firefighters be cautious about structural collapse in a building with fire-exposed lightweight engineered floor or roof assemblies?",
    "choices": {
      "More frequently": "Some lightweight assemblies can lose load-bearing capacity early when exposed to fire",
      "Less frequently, because the loads are distributed more evenly": "Lightweight assemblies cannot fail until visible flames reach every component",
      "At exactly the same frequency as conventional solid framing": "Their collapse timing is identical for every building",
      "Only during the overhaul phase and never during fire attack": "Engineered assemblies never collapse during interior firefighting"
    },
    "why": "Lightweight construction can fail early under fire exposure; actual failure time depends on the assembly, protection, loading and fire conditions. There is no universal three-times-faster collapse rule. Source: USFA lightweight construction research."
  },
  "[\"Why must the user understand which gases could harm the sensors?\",\"Skill Drill 18-15: multi-gas meter\",\"So other methods can be used to check those substances are not present\"]": {
    "prompt": "Why must a firefighter know which gases or vapors can damage or interfere with the sensors in a multi-gas meter?",
    "choices": {
      "So other methods can be used to check those substances are not present": "Exposure can make readings unreliable, so a suitable verified detection method may be needed",
      "So the alarm limits can be adjusted upward to compensate": "All sensor interference automatically increases the reading to a safe conservative value",
      "So the correct sensor can be removed before sampling": "The meter can be assumed accurate whenever its display is on",
      "So the unit can be warmed up for a longer period": "Alarm limits can be raised until the reading appears normal"
    },
    "why": "Sensor poisoning and cross-sensitivity can cause inaccurate or suppressed readings. Follow the manufacturer's testing and calibration instructions and use suitable detection methods. Source: OSHA, Calibrating and Testing Direct-Reading Portable Gas Monitors."
  },
  "[\"When might partial PPE be possible during salvage?\",\"Salvage safety\",\"In a remote area\"]": {
    "prompt": "What must be evaluated before reducing protective equipment during salvage away from the immediate fire area?",
    "choices": {
      "In a remote area": "The actual hazards, atmospheric conditions, assigned task and department requirements",
      "Whenever the fire has been knocked down": "Whether the building appears smoke-free from outside",
      "Whenever the building has been ventilated": "Whether the salvage work has been underway for five minutes",
      "Whenever a safety officer is on the scene": "Whether the firefighter has finished one air cylinder"
    },
    "why": "PPE and respiratory protection requirements depend on hazards, atmospheric monitoring, assignments and department procedures. Being away from the fire does not by itself establish safe conditions."
  },
  "[\"Which class of extinguisher do most buildings require?\",\"Area hazard classifications\",\"Class A\"]": {
    "prompt": "Which extinguisher rating is appropriate for ordinary combustible materials such as paper, wood and cloth?",
    "choices": {
      "Class A": "Class A",
      "Class B": "Class B",
      "Class C": "Class C",
      "Class K": "Class K"
    },
    "why": "Class A covers ordinary combustible fuels. Extinguisher selection depends on the hazards present and the listed rating. Source: USFA, Choosing and Using Fire Extinguishers."
  },
  "[\"On which other class of fire are Class B foam extinguishers effective?\",\"Class B foam extinguishers\",\"Class A\"]": {
    "prompt": "A foam fire extinguisher is labeled with both Class A and Class B ratings. Which additional fuel class, besides flammable liquids, is it rated to extinguish?",
    "choices": {
      "Class A": "Ordinary combustibles (Class A)",
      "Class C": "Energized electrical equipment (Class C)",
      "Class D": "Combustible metals (Class D)",
      "Class K": "Cooking oils and fats in commercial appliances (Class K)"
    },
    "why": "A dual-rated A/B extinguisher is listed for ordinary combustibles and flammable liquids. Foam formulations and ratings vary; use the rating on the extinguisher. Source: USFA extinguisher guidance."
  },
  "[\"For which two kinds of fire is CO2 not suitable?\",\"Carbon dioxide extinguishers\",\"Fires involving pressurized fuel and Class K fires\"]": {
    "prompt": "Which fire is a standard Class B:C carbon dioxide extinguisher not rated to extinguish?",
    "choices": {
      "Fires involving pressurized fuel and Class K fires": "A fire involving cooking oils and fats in commercial cooking equipment (Class K)",
      "Fires involving pressurized fuel and Class A fires": "A compatible flammable-liquid fire (Class B)",
      "Class K fires and Class D fires": "A fire involving energized electrical equipment (Class C)",
      "Fires involving pressurized fuel and Class C fires": "A fire in a flammable-liquid spill within its listed Class B rating"
    },
    "why": "Standard carbon dioxide extinguishers are rated B:C, not K. They are also not rated for Class A or D; always use the equipment's listed rating and applicable procedures. Source: OSHA extinguisher guidance."
  },
  "[\"What is 5 feet in meters?\",\"Mounting heights\",\"2 m\"]": {
    "prompt": "What is 5 feet in meters, rounded to the nearest tenth?",
    "choices": {
      "2 m": "1.5 m",
      "1.5 m": "2.0 m",
      "1 m": "1.0 m",
      "2.5 m": "2.5 m"
    },
    "why": "Five feet equals exactly 1.524 meters, or 1.5 meters rounded to one decimal place. Source: NIST (1 ft = 0.3048 m)."
  },
  "[\"What other function may an inverter perform?\",\"Generators and lighting\",\"Acting as a battery charger that converts AC from another source into DC\"]": {
    "prompt": "Besides converting DC to AC, what additional function can an inverter-charger provide?",
    "choices": {
      "Acting as a battery charger that converts AC from another source into DC": "Convert external AC power to DC to charge batteries",
      "Acting as a generator when the engine is running": "Produce electrical power without any energy source",
      "Acting as a transformer to step the voltage up": "Bypass circuit protection automatically",
      "Acting as a load bank for testing the generator": "Convert fuel directly into water"
    },
    "why": "An inverter-charger combines DC-to-AC inverter operation with an AC-powered battery charger. A standard inverter does not necessarily include a charger."
  },
  "[\"Where is the other valve usually found?\",\"Water service\",\"Inside the building in the basement, where the water line enters\"]": {
    "prompt": "Where is an interior main water shutoff valve commonly located in a building with a basement?",
    "choices": {
      "Inside the building in the basement, where the water line enters": "Near the point where the water service enters the building",
      "Inside the building at the water heater": "Inside the electrical breaker panel",
      "Outside the building at the meter": "At the highest point of the roof",
      "At the street connection": "Inside the fire alarm control unit"
    },
    "why": "An interior main shutoff commonly sits near the incoming water service line, often in a basement. Layout varies by building."
  },
  "[\"What is 3 to 4 ft in meters?\",\"Skill Drill 8-18 Hoisting a Ladder\",\"1 to 1.2 m\"]": {
    "prompt": "Rounded to the nearest tenth of a meter, what distance range corresponds to 3 to 4 feet?",
    "choices": {
      "1 to 1.2 m": "0.9 to 1.2 m",
      "0.9 to 1.2 m": "1.0 to 1.5 m",
      "1 to 1.5 m": "1.2 to 1.5 m",
      "1.2 to 1.5 m": "0.5 to 1.0 m"
    },
    "why": "Three feet is 0.9144 m; four feet is 1.2192 m. Rounded to one decimal, the range is 0.9 to 1.2 m. Source: NIST."
  },
  "[\"What is a PSAP also known as?\",\"Public safety answering point\",\"A 911 call center\"]": {
    "prompt": "What does a public safety answering point (PSAP) do?",
    "choices": {
      "A 911 call center": "Receives and processes calls requesting emergency services",
      "A communications center": "Stores fire apparatus and firefighting equipment",
      "A dispatch console": "Regulates radio frequencies nationwide",
      "An alarm office": "Maintains the public water supply"
    },
    "why": "A PSAP is a 911 call center that receives emergency requests; a communications center may also perform dispatch and other functions."
  },
  "[\"What is true of the various functions filled on the fire ground?\",\"Fire service communications\",\"Many occur simultaneously or must not start until something else has been accomplished\"]": {
    "prompt": "Why must fireground assignments be coordinated through incident command?",
    "choices": {
      "Many occur simultaneously or must not start until something else has been accomplished": "Some tasks occur together while others must be coordinated with preceding actions",
      "Each must be completed before the next begins": "All tasks can safely occur independently without coordination",
      "Each is assigned to a single crew for the duration": "Every task must be completed before another begins",
      "All are coordinated through a single radio channel": "Each crew should operate without informing command"
    },
    "why": "Incident command coordinates concurrent and dependent tasks so that operations support one another and avoid conflicting actions."
  },
  "[\"What do data devices in the most advanced CAD systems confirm?\",\"Computer-aided dispatch\",\"The location of fire department units\"]": {
    "prompt": "What information can vehicle-location devices linked to CAD provide to a dispatcher?",
    "choices": {
      "The location of fire department units": "The geographic position of responding or available apparatus",
      "The location of the caller": "The oxygen level inside a burning building",
      "The status of each fire station": "The exact number of occupants in every building",
      "The availability of mutual aid departments": "The remaining air in each firefighter's SCBA"
    },
    "why": "Vehicle-location technology can supply apparatus positions to CAD for resource tracking and response decisions."
  },
  "[\"For what can recordings be reviewed and analyzed?\",\"Voice records and activity logs\",\"Information about department operations\"]": {
    "prompt": "Why are retained emergency communications recordings useful during an after-action review?",
    "choices": {
      "Information about department operations": "They allow reviewers to examine the actual communications and identify improvements",
      "Evidence of dispatcher error": "They guarantee every radio message was understood correctly",
      "Verification of caller identity": "They replace interviews and all other incident records",
      "Measurement of total call volume over time": "They eliminate the need for incident documentation"
    },
    "why": "Recordings can help review dispatch and incident communications, including performance and improvement opportunities, subject to retention and access policies."
  },
  "[\"What are time marks?\",\"Status tracking\",\"Status updates provided to the communications center every 10 to 20 minutes\"]": {
    "prompt": "In fire service incident status tracking, what is a time mark?",
    "choices": {
      "Status updates provided to the communications center every 10 to 20 minutes": "A periodic check or update regarding incident status",
      "Time stamps applied by the CAD system to each transmission": "A signal that automatically declares a Mayday",
      "The recorded en route and arrival times for each unit": "A building's original construction date",
      "Scheduled radio checks between units and the center": "A signal that the incident has been terminated"
    },
    "why": "Time marks prompt or document periodic progress/status updates; their interval is set by applicable procedures."
  },
  "[\"What skill does selecting units require?\",\"Unit selection\",\"Quick decision-making skills\"]": {
    "prompt": "When dispatching units, which action demonstrates appropriate resource-selection decision-making?",
    "choices": {
      "Quick decision-making skills": "Select available resources appropriate to the incident type and location",
      "Detailed knowledge of apparatus capability": "Send the same unit to every incident regardless of need",
      "Familiarity with every street in the jurisdiction": "Choose units solely in numerical order",
      "Certification as an emergency medical dispatcher": "Delay all dispatch decisions until the incident is over"
    },
    "why": "Resource selection considers the nature and location of the emergency, unit availability, response plans, and applicable procedures."
  },
  "[\"Among whom are good communications required?\",\"Fire service communications\",\"Fire suppression crews, officers, and members of the Incident Command System\"]": {
    "prompt": "Which communication practice helps coordinate fireground suppression crews and incident command?",
    "choices": {
      "Fire suppression crews, officers, and members of the Incident Command System": "Exchange clear, timely assignment and progress information through the incident communications plan",
      "Fire suppression crews, dispatchers, and police units": "Have each crew select a separate uncoordinated radio channel",
      "Officers, dispatchers, and municipal officials": "Transmit only after the incident has ended",
      "Fire suppression crews, officers, and the public": "Avoid notifying officers of changing conditions"
    },
    "why": "Effective communication between crews, supervisors and incident command supports coordinated operations."
  },
  "[\"What plans need to be in place?\",\"Communications facility requirements\",\"The procedure for reporting emergencies if the emergency communications center fails\"]": {
    "prompt": "Which continuity plan is specifically intended to maintain emergency call handling if the primary communications center becomes unusable?",
    "choices": {
      "The procedure for reporting emergencies if the emergency communications center fails": "A plan for transferring call receipt and dispatch functions to an available alternate center",
      "The procedure for evacuating the communications center": "A plan for ordering replacement office furniture",
      "The procedure for restoring commercial power": "A plan for routine fire apparatus inspections",
      "The procedure for recalling off-duty dispatchers": "A plan for filing completed fire investigation reports"
    },
    "why": "Continuity planning establishes alternate call handling and dispatch procedures when the primary location cannot operate."
  },
  "[\"What does a regional communications center serve?\",\"Types of communications center\",\"Several fire departments\"]": {
    "prompt": "What distinguishes a regional fire communications center from a center dedicated to one fire department?",
    "choices": {
      "Several fire departments": "It provides communication services to multiple fire departments in its service area",
      "A single specific fire department": "It is prohibited from handling fire incidents",
      "Police, fire, and EMS in one location": "It serves only a single fire company",
      "A single county government": "It is used exclusively for equipment storage"
    },
    "why": "A regional center serves multiple departments; it may also handle police and EMS depending on local arrangements."
  },
  "[\"Which two times does the dispatcher record?\",\"Operational support and coordination\",\"En route and on-scene arrival times\"]": {
    "prompt": "Which event pair allows the communications center to determine a dispatched unit's travel time?",
    "choices": {
      "En route and on-scene arrival times": "The time the unit goes en route and the time it arrives on scene",
      "Dispatch and en route times": "The time of the initial call and the time the unit is dispatched",
      "On-scene and under-control times": "The time of arrival and the time the incident is cleared",
      "En route and return-to-quarters times": "The time the incident is cleared and the time the unit returns to quarters"
    },
    "why": "Travel time is measured between the unit beginning its response and arriving on scene. Other incident timestamps are important for other measures."
  },
  "[\"What is a telecommunicator also called?\",\"Dispatchers\",\"A dispatcher\"]": {
    "prompt": "Which description identifies the work of an emergency telecommunicator?",
    "choices": {
      "A dispatcher": "Receives or processes requests for help and coordinates communication with responders as assigned",
      "An operator": "Operates the fire pump at the incident",
      "A call taker": "Inspects structural fire protection systems",
      "A communications officer": "Performs interior search and rescue as a member of the attack crew"
    },
    "why": "Telecommunicators may perform call-taking, dispatch, or both according to their assigned role. Titles vary by agency."
  },
  "[\"Which standard defines dispatch?\",\"Communications center\",\"NFPA 450\"]": {
    "prompt": "What does dispatching mean in emergency communications?",
    "choices": {
      "NFPA 450": "Assigning and notifying the appropriate response resources for an incident",
      "NFPA 1225": "Determining the origin and cause of a fire after overhaul",
      "NFPA 1410": "Conducting a fire apparatus maintenance inspection",
      "NFPA 1900": "Transferring ownership of firefighting equipment"
    },
    "why": "Dispatching is the assignment and notification of resources to respond. This tests the operational concept rather than an edition-dependent citation."
  },
  "[\"To what can NG911 issue emergency alerts?\",\"Next Generation 911\",\"Wireless devices\"]": {
    "prompt": "What capability is a key feature of Next Generation 911 (NG911)?",
    "choices": {
      "Wireless devices": "Supports digital emergency communications including voice, text and multimedia where implemented",
      "Landline phones": "Requires every emergency request to use an analog landline",
      "Mobile data terminals": "Eliminates the need to receive emergency requests",
      "Municipal fire alarm boxes": "Replaces the fireground accountability system"
    },
    "why": "NG911 is an IP-based approach supporting additional types of emergency information where available. Source: National 911 Program."
  },
  "[\"Why is sharing data about the cause of a fire important?\",\"Fire service communications\",\"For preventing fires and being able to suppress them more safely and efficiently\"]": {
    "prompt": "How can information learned from fire incidents improve future fire service operations?",
    "choices": {
      "For preventing fires and being able to suppress them more safely and efficiently": "It can inform prevention efforts and improve the safety and effectiveness of response",
      "For satisfying the requirements of the authority having jurisdiction": "It guarantees that similar incidents will never occur",
      "For supporting insurance investigations": "It makes incident documentation unnecessary",
      "For determining the total cost of the response to the taxpayers of the jurisdiction": "It eliminates the need for firefighter training"
    },
    "why": "Incident information can support prevention, training, planning, and operational improvements."
  },
  "[\"Where must a backup communications center be established?\",\"Communications facility requirements\",\"At a different location\"]": {
    "prompt": "Where should a backup emergency communications center be located relative to the primary 911 dispatch center to reduce the risk that one disaster disables both?",
    "choices": {
      "At a different location": "At a geographically separate site selected to reduce shared disaster risk",
      "In the same building, on a separate floor": "On another floor of the same primary dispatch building",
      "At the main fire station": "In the same room as the primary dispatch consoles",
      "At the emergency operations center": "Inside the same facility served by the primary center's vulnerable infrastructure"
    },
    "why": "An alternate communications center should be geographically separated from the primary site, with separation based on local hazards and continuity needs. A fire station or emergency operations center can be suitable if it meets those criteria. Source: NFPA 1225 (2022), Annex A.12.2.6.2."
  },
  "[\"What locates a cell phone caller when location services are activated?\",\"Location validation\",\"Global positioning system\"]": {
    "prompt": "Which satellite navigation technology can help a compatible mobile phone determine its geographic position for emergency location services?",
    "choices": {
      "Global positioning system": "Global Positioning System (GPS)",
      "Automatic location identification": "Computer-aided dispatch (CAD)",
      "Geographic information system": "Automatic number identification (ANI)",
      "The cell tower alone": "A voice recording system"
    },
    "why": "GPS is a satellite navigation technology. Emergency location can also use other positioning methods; dispatchers should verify the actual incident location when possible."
  },
  "[\"Which five kinds of communication pass between the IC and the communications center?\",\"Operational support and coordination\",\"Progress and status reports, requests for units or their release, requests for outside resources, notifications to officials, and requests for information such as building plans\"]": {
    "prompt": "Which communication from incident command is an example of requesting additional operational support?",
    "choices": {
      "Progress and status reports, requests for units or their release, requests for outside resources, notifications to officials, and requests for information such as building plans": "Asking the communications center to dispatch additional needed resources",
      "Progress reports, requests for units, requests for outside resources, notifications to officials, and radio channel assignments": "Sending a routine personal message unrelated to the incident",
      "Status reports, requests for units, notifications to officials, requests for building plans, and personnel accountability reports": "Asking a caller to choose the responding apparatus",
      "Progress reports, requests for units, requests for resources, hospital notifications, and weather updates": "Requesting that all incident records be deleted"
    },
    "why": "An incident commander can request additional units or special resources through the communications center; other reports and notifications are also part of operational coordination."
  },
  "[\"To what must the address or location point?\",\"Location validation\",\"A valid location within the geographic jurisdiction\"]": {
    "prompt": "A caller reports an emergency but the address is uncertain. What should the telecommunicator do?",
    "choices": {
      "A valid location within the geographic jurisdiction": "Clarify and verify the actual incident location using available location information and procedures",
      "A address listed in the CAD database": "Assume the caller is at their billing address",
      "A location with an existing preincident plan": "Reject every call originating outside the dispatch jurisdiction",
      "A location served by a municipal water supply system": "Use the nearest fire station address as the incident location"
    },
    "why": "Location validation helps determine where responders are needed and whether another jurisdiction must handle the call."
  },
  "[\"Which seven basic functions does a dispatcher perform?\",\"Dispatchers\",\"Receiving calls and dispatching units, supporting operations, coordinating among agencies, tracking unit status, monitoring coverage, notifying designated individuals, and maintaining dispatch information\"]": {
    "prompt": "Which set of duties best describes emergency dispatch operations?",
    "choices": {
      "Receiving calls and dispatching units, supporting operations, coordinating among agencies, tracking unit status, monitoring coverage, notifying designated individuals, and maintaining dispatch information": "Process calls, assign resources, track unit status and coordinate operational communications",
      "Receiving calls, dispatching units, tracking status, monitoring coverage, notifying officials, recording times, and filing reports": "Inspect building sprinkler systems and conduct fire origin investigations",
      "Receiving calls, supporting operations, coordinating agencies, tracking status, maintaining records, training responders, and testing equipment": "Operate the attack nozzle and ventilate the fire building",
      "Dispatching units, coordinating agencies, tracking status, monitoring coverage, notifying officials, maintaining records, and supervising responders": "Perform apparatus engine repairs and hose testing"
    },
    "why": "Dispatchers coordinate communications, resource assignments and records according to their agency's procedures."
  },
  "[\"What should you know before you start talking?\",\"Skill Drill 4-2 Using a Radio\",\"What you are going to say\"]": {
    "prompt": "After selecting the correct radio channel and confirming it is clear, what preparation helps make a routine radio message concise?",
    "choices": {
      "What you are going to say": "Organize what you intend to say before transmitting",
      "Who is monitoring the channel": "Start speaking before pressing push-to-talk",
      "How long the transmission will take": "Transmit an unrelated test message first",
      "Whether the repeater is working": "Hold push-to-talk while deciding what to say"
    },
    "why": "Plan a clear, concise message and follow department radio procedures before transmitting."
  },
  "[\"With what is FirstNet designed to work?\",\"FirstNet\",\"NG911\"]": {
    "prompt": "What is FirstNet designed to provide to public safety responders?",
    "choices": {
      "NG911": "A nationwide broadband communications network that can support integration with NG911",
      "Enhanced 911": "A replacement for a firefighter's PASS device",
      "Trunked radio systems": "A universal physical fire alarm pull box",
      "Computer-aided dispatch": "A mandatory replacement for every conventional fireground radio channel"
    },
    "why": "FirstNet provides public safety broadband services and can support integration with Next Generation 911. It does not eliminate the need for appropriate tactical communications. Source: First Responder Network Authority."
  },
  "[\"To what should transmissions be pertinent?\",\"Using a radio\",\"The incident\"]": {
    "prompt": "Which message is appropriate for a routine fireground radio transmission?",
    "choices": {
      "The incident": "A concise update directly relevant to the crew's incident assignment",
      "The assignment of the transmitting unit": "A personal conversation unrelated to the emergency",
      "The channel in use": "An extended discussion of an unrelated news story",
      "The chain of command": "A repeated transmission with no new information after acknowledgement"
    },
    "why": "Keep radio traffic relevant to the incident, concise, and consistent with the communications plan."
  },
  "[\"What should you do if your department uses codes?\",\"Ten-codes\",\"Learn all the codes and understand how and when they are used\"]": {
    "prompt": "If your department uses local ten-codes for some routine communications, what should you do during a multiagency incident?",
    "choices": {
      "Learn all the codes and understand how and when they are used": "Use plain language and follow the incident communications procedures",
      "Use them only with your own company": "Assume every responding agency understands every local code",
      "Use plain English instead": "Invent a new code for each unfamiliar agency",
      "Carry a code card at all times": "Avoid transmitting emergency safety information"
    },
    "why": "Know local procedures, but use plain language for interoperable incident communications. Source: FEMA NIMS guidance."
  },
  "[\"What do most departments have to warn personnel to pull back?\",\"Evacuation message\",\"A standard signal\"]": {
    "prompt": "How should firefighters recognize an order to withdraw from a hazardous area during an incident?",
    "choices": {
      "A standard signal": "Learn and respond to the department's designated evacuation signal and incident command instructions",
      "A dedicated radio channel": "Assume a routine radio click is always an evacuation order",
      "A hand signal from the IC": "Wait for a personal text message from another firefighter",
      "An audible alarm on each apparatus": "Disregard the announced evacuation until the next scheduled status report"
    },
    "why": "Departments establish evacuation signals and procedures, which may include radio and audible warnings. Follow the designated signal and command instructions."
  },
  "[\"Over what does emergency traffic take priority?\",\"Emergency traffic\",\"All other communications\"]": {
    "prompt": "When emergency radio traffic is declared, how should personnel handle ordinary radio messages?",
    "choices": {
      "All other communications": "Clear the channel of routine traffic so urgent messages can be communicated",
      "All communications except a progress report": "Continue routine messages at their normal pace",
      "Routine traffic between units only": "Give routine dispatch messages priority over the emergency",
      "All communications except dispatch messages": "Switch off every radio at the scene"
    },
    "why": "Emergency traffic takes priority over routine communications; follow incident command directions and emergency radio procedures."
  },
  "[\"Which ten-code does almost everyone know?\",\"Ten-codes\",\"10-4, meaning acknowledgement or OK\"]": {
    "prompt": "What does the commonly used ten-code 10-4 generally signify where that code is used?",
    "choices": {
      "10-4, meaning acknowledgement or OK": "Acknowledgement or message received",
      "10-20, meaning location": "A request to evacuate a building",
      "10-9, meaning repeat": "A report of a missing firefighter",
      "10-33, meaning an emergency is in progress": "A request for a medical helicopter"
    },
    "why": "10-4 commonly indicates acknowledgement, but local codes vary. Use plain language for multiagency operations."
  },
  "[\"Who must sometimes interrupt normal radio transmissions?\",\"Emergency traffic\",\"The dispatcher\"]": {
    "prompt": "Which radio practice is appropriate when a firefighter needs to communicate an immediate life-safety emergency?",
    "choices": {
      "The dispatcher": "Declare emergency traffic or Mayday as appropriate under departmental procedures",
      "The incident commander": "Wait for every routine message to finish even if the danger is immediate",
      "The company officer": "Assume only a dispatcher can declare emergency traffic",
      "The safety officer": "Use an unofficial code unknown to other responders"
    },
    "why": "An emergency can be declared by personnel who encounter or witness it, not just dispatchers. Follow department emergency communication procedures. Source: NJ firefighter skills addendum, N.J.A.C. 5:75-2.6."
  },
  "[\"In which four situations is a mayday used?\",\"Mayday\",\"When a firefighter is in imminent danger, requires immediate assistance, is lost, or has a missing crew member\"]": {
    "prompt": "A firefighter becomes lost or trapped in an IDLH atmosphere and needs rescue. What radio declaration should be made immediately?",
    "choices": {
      "When a firefighter is in imminent danger, requires immediate assistance, is lost, or has a missing crew member": "Mayday",
      "When a firefighter is in imminent danger, is injured, is lost, or is low on air": "A routine progress update without declaring the emergency",
      "When a firefighter requires assistance, is trapped, is injured, or is lost": "A request for a routine shift change",
      "When a firefighter is in danger, is lost, is out of air, or is injured": "An announcement that overhaul is complete"
    },
    "why": "A Mayday alerts command to a firefighter emergency, including being lost, trapped, seriously endangered or missing. Do not delay; follow departmental Mayday procedures. Source: NJ Division of Fire Safety Communications guidance."
  },
  "[\"Which damaging forces must the center withstand?\",\"Communications facility requirements\",\"Floods, earthquakes, snowstorms, tornadoes, and hurricanes\"]": {
    "prompt": "Why should an emergency communications center be designed with local hazard risks in mind?",
    "choices": {
      "Floods, earthquakes, snowstorms, tornadoes, and hurricanes": "To keep emergency communications available during reasonably anticipated natural and human-caused disruptions",
      "Floods, fires, snowstorms, tornadoes, and hurricanes": "To ensure it only operates in fair weather",
      "Earthquakes, snowstorms, tornadoes, hurricanes, and wildfires": "To avoid ever needing a continuity plan",
      "Floods, earthquakes, snowstorms, hurricanes, and power surges": "To allow all backup systems to share one vulnerable location"
    },
    "why": "Continuity planning considers applicable hazards and the risk of losing critical functions; the relevant threats vary by jurisdiction."
  },
  "[\"During what social condition must the center function?\",\"Communications facility requirements\",\"Civil unrest\"]": {
    "prompt": "Why should a communications center plan for civil unrest and other major disruptions?",
    "choices": {
      "Civil unrest": "Emergency call handling and dispatch must remain available as much as possible",
      "A labor action": "Emergency communications are unnecessary during a disruption",
      "A mass evacuation": "All calls should be deferred until the disruption ends",
      "A public health emergency": "The center can assume outside utilities are always available"
    },
    "why": "Communications centers need continuity plans for major disruptions, including civil unrest and other local hazards."
  },
  "[\"How many ways of transmitting a message to each agency must exist?\",\"Communications facility requirements\",\"More than one\"]": {
    "prompt": "Why should emergency dispatch have independent primary and alternate methods of reaching response agencies?",
    "choices": {
      "More than one": "So messages can still reach agencies if the normal communication path fails",
      "Exactly one, which must be reliable": "So routine dispatch messages can be ignored",
      "At least three": "So all communication paths fail together",
      "One primary way with a manual fallback": "So responders never need to acknowledge critical messages"
    },
    "why": "Redundant communication methods support continuity when one path fails. The AHJ and applicable requirements determine implementation."
  },
  "[\"When is the backup location activated?\",\"Communications facility requirements\",\"If some unanticipated situation makes it impossible to operate from the primary location\"]": {
    "prompt": "What circumstance is the alternate communications center intended to address?",
    "choices": {
      "If some unanticipated situation makes it impossible to operate from the primary location": "Loss or anticipated loss of the primary center's ability to perform its critical functions",
      "During any power outage at the primary location": "The routine replacement of a single office chair",
      "Whenever call volume exceeds capacity": "A minor issue with no impact on service and no planned transfer",
      "During scheduled maintenance only": "The need to store surplus hose"
    },
    "why": "An alternate center allows transfer of essential services when the primary site cannot operate or when a planned transfer is needed. Follow the continuity plan."
  },
  "[\"Which four things does a CAD system allow?\",\"Computer-aided dispatch\",\"Real-time tracking of responders, prioritizing and allocating resources, enhanced communication with responders, and maintaining logs and run cards\"]": {
    "prompt": "Which capability is associated with computer-aided dispatch (CAD)?",
    "choices": {
      "Real-time tracking of responders, prioritizing and allocating resources, enhanced communication with responders, and maintaining logs and run cards": "Managing incident records, resource assignments and unit status",
      "Real-time tracking, automatic call classification, enhanced communication, and maintaining logs": "Measuring the temperature of fire gases inside a building",
      "Prioritizing resources, enhanced communication, automatic dispatch, and maintaining logs": "Performing a positive-pressure ventilation operation",
      "Real-time tracking, resource allocation, automatic alerting, and preincident planning": "Testing fire hose pressure automatically"
    },
    "why": "CAD supports emergency dispatch and records management; available features and integrations vary by system."
  },
  "[\"What must the communications center have for transmitting alarms to stations?\",\"Processing an emergency\",\"Both a primary and a backup method\"]": {
    "prompt": "What is the purpose of an alternate method of transmitting dispatch messages to fire stations?",
    "choices": {
      "Both a primary and a backup method": "To maintain station notification if the normal dispatch method fails",
      "A primary method approved by the AHJ": "To replace the need for emergency reporting",
      "Three independent methods": "To prevent stations from receiving dispatch messages",
      "A hard-wired circuit as the primary method": "To guarantee that all messages use only one communication path"
    },
    "why": "An alternate notification method improves communications resilience when the normal method is unavailable."
  },
  "[\"How many ways must the communications center have to send a dispatch message?\",\"Dispatch\",\"At least two\"]": {
    "prompt": "How should the dispatch communications system address the failure of its normal message-delivery method?",
    "choices": {
      "At least two": "Provide a backup means of notifying response personnel",
      "At least three": "Stop accepting all calls permanently",
      "Exactly one, with a manual backup": "Require every dispatch message to use the same vulnerable connection",
      "At least four": "Assume responding units will learn of incidents without notification"
    },
    "why": "A primary and alternate delivery method provide continuity; use the established agency procedures."
  },
  "[\"What must the communications center do if the message is not confirmed?\",\"Dispatch\",\"Dispatch a substitute unit\"]": {
    "prompt": "When an assigned unit does not acknowledge an emergency dispatch, what should the communications center do?",
    "choices": {
      "Dispatch a substitute unit": "Follow the established no-acknowledgement procedure to ensure an appropriate response is assigned and confirmed",
      "Retransmit the message twice": "Assume the unit is responding without confirmation",
      "Telephone the station directly": "Ignore the incident until the original caller calls again",
      "Notify the on-call chief": "Automatically close the incident record"
    },
    "why": "The dispatch center must ensure an appropriate response and use its local procedures for unacknowledged dispatches, including alternate notification or reassignment as applicable."
  },
  "[\"How often are time marks provided?\",\"Status tracking\",\"Every 10 to 20 minutes\"]": {
    "prompt": "What determines the frequency of formal incident time marks or periodic status checks?",
    "choices": {
      "Every 10 to 20 minutes": "The communications and incident management procedures applicable to the incident",
      "Every 15 to 30 minutes": "A universal interval that never varies by jurisdiction",
      "Every 5 to 10 minutes": "The firefighter's personal preference alone",
      "Every 20 to 30 minutes": "The number of characters in the incident address"
    },
    "why": "Periodic incident status intervals differ by jurisdiction and incident procedure. Follow the applicable communications plan."
  },
  "[\"Which four things should a time mark include?\",\"Status tracking\",\"The type of operation, the progress of the incident, the anticipated actions, and the need for additional resources\"]": {
    "prompt": "Which information is most appropriate for a periodic incident progress report?",
    "choices": {
      "The type of operation, the progress of the incident, the anticipated actions, and the need for additional resources": "Current operations, progress, anticipated actions and resource needs",
      "The type of operation, the progress, the personnel accountability, and the need for resources": "Unrelated personal messages and off-duty plans",
      "The progress of the incident, the anticipated actions, the weather, and the need for resources": "The brand of radio and the station's mailing address only",
      "The type of operation, the units assigned, the progress, and the anticipated actions": "Speculation unrelated to observed incident conditions"
    },
    "why": "A useful progress report communicates current status and plans, including additional resource needs as appropriate."
  },
  "[\"Which two sources should be used to learn radio operation?\",\"Using a radio\",\"Training materials and SOPs\"]": {
    "prompt": "What resources should firefighters consult to learn how to use their assigned radios correctly?",
    "choices": {
      "Training materials and SOPs": "Applicable department procedures, training and equipment instructions",
      "Training materials and the manufacturer's manual": "An unrelated agency's procedures regardless of local requirements",
      "SOPs and the FCC regulations": "Unofficial code lists without training",
      "The manufacturer's manual and department policy": "A generic procedure that ignores the radio model"
    },
    "why": "Use local training, SOPs, and applicable manufacturer instructions; radio controls and configurations vary."
  },
  "[\"How many times should the evacuation warning be announced?\",\"Evacuation message\",\"At least three times\"]": {
    "prompt": "How should an evacuation warning be transmitted to personnel?",
    "choices": {
      "At least three times": "Clearly using the prescribed evacuation announcement, signal and repetition procedure",
      "At least twice": "Only as a private message to one firefighter",
      "Once, clearly": "With an unofficial signal unknown to responding crews",
      "At least four separate times": "After routine radio communications resume"
    },
    "why": "Evacuation warning repetition and signals are set by department or incident procedures. Ensure the emergency warning is communicated clearly."
  },
  "[\"What may vary from the steps listed in the drill?\",\"Skill Drill 4-1 Receiving a Call at a Fire Station\",\"The SOPs in your department\"]": {
    "prompt": "A station call-taking training drill differs from the department's established communications procedure. What should the firefighter follow during actual operations?",
    "choices": {
      "The SOPs in your department": "The applicable department and authority-having-jurisdiction procedures",
      "The order in which information is gathered": "The textbook example regardless of agency policy",
      "The greeting used to answer the phone": "A procedure chosen by the caller",
      "The record that must be kept": "An unofficial procedure created during the call"
    },
    "why": "Training drills illustrate skills; follow the applicable local communications policies in actual operations."
  },
  "[\"How long should you wait after pressing the PTT button?\",\"Skill Drill 4-2 Using a Radio\",\"At least 2 seconds\"]": {
    "prompt": "After pressing the push-to-talk button on a radio that uses a channel-ready tone, when should the firefighter begin speaking?",
    "choices": {
      "At least 2 seconds": "After the system indicates that the channel is ready",
      "At least 1 second": "Before pressing the push-to-talk button",
      "At least 3 seconds": "While a busy or denied-access tone is sounding",
      "At least 5 seconds": "Only after releasing the push-to-talk button"
    },
    "why": "Allow the radio system to establish the transmission path and observe its ready or busy indication. Timing is system-specific; follow training and device instructions."
  }
};
const QUESTION_QUALITY_EDITS = {
  "[\"What is a search rope also called?\",\"Primary search methods\",\"A search line\"]": {"prompt": "In the team or rope search method, what is the main function of the anchored search rope?", "choices": {"A search line": "Maintain a connection to the exit and help the team stay oriented", "A tether line": "Replace the team’s radio communications", "A tag line": "Determine whether air is safe to breathe", "An anchor line": "Guarantee that floors and ceilings are structurally stable"}, "why": "An anchored search rope supports orientation and team contact in limited visibility. Terms such as search line and tag line may vary across sources; this question tests function rather than competing names."},
  "[\"In Skill Drill 17-15, how is the victim placed down?\",\"Skill Drill 17-15 vehicle drag\",\"Into a horizontal position in a safe place\"]": {"prompt": "After an emergency vehicle drag has removed a victim from the immediate danger, what is the rescue team's next priority for that victim?", "choices": {"Into a horizontal position in a safe place": "Move the victim to a safe location and provide appropriate medical care", "Into a seated position against a stable object": "Place the victim back in the vehicle to complete assessment", "Onto their side in the recovery position": "Leave the victim in the hazard area until a full report is prepared", "Into the arms of a second firefighter": "Assume the victim needs no medical assessment"}, "why": "The course describes moving a victim out of danger to a safe place and then providing appropriate medical treatment. The actual position and care depend on the patient and trained procedures."},
  "[\"What does a thermal imager measure?\",\"Thermal imagers\",\"Heat flux\"]": {"prompt": "What signal does a conventional fire-service thermal imager detect to form a thermal image?", "choices": {"Heat flux": "Infrared radiation emitted by surfaces", "Air temperature": "Direct air temperature at every point", "Smoke density": "Smoke particle density", "Oxygen concentration": "Oxygen concentration"}, "why": "A thermal imager detects infrared radiation and represents apparent surface temperature differences. It is not a direct air thermometer, oxygen meter, smoke-density meter or total heat-flux meter. Interpret images within device limitations."},
  "[\"In Skill Drill 17-16, at what angle is the ladder placed?\",\"Skill Drill 17-16 conscious victim\",\"The 60-degree rescue angle\"]": {"prompt": "According to the Chapter 12 ground-ladder course material, which rescue angle is distinguished from the usual 75-degree climbing angle?", "choices": {"The 60-degree rescue angle": "60 degrees", "The 75-degree climbing angle": "75 degrees", "The 45-degree rescue angle": "45 degrees", "The 90-degree vertical position": "90 degrees"}, "why": "Chapter 12 identifies a 60-degree rescue angle as distinct from the approximately 75-degree climbing angle. Follow approved ladder rescue procedures and assess actual placement and securement."},
  "[\"Why must search teams practice searching in total darkness?\",\"Primary search\",\"The beam from a powerful hand light might be visible only a few inches inside a smoke-filled building\"]": {"prompt": "Why should crews train for a primary search with effectively zero visibility even when carrying hand lights?", "choices": {"The beam from a powerful hand light might be visible only a few inches inside a smoke-filled building": "Dense smoke can severely limit useful vision, so the crew must also use touch, hearing and orientation", "Hand lights are not carried during the primary search of a structure": "Hand lights are prohibited during a primary search", "The batteries in a hand light rarely last for the full length of a search of a large structure": "A light guarantees visibility in smoke, so training is only for equipment failure", "Using a hand light would reveal the team's position to the fire": "Searchers can separate safely if they carry lights"}, "why": "A light is useful equipment, but heavy smoke may eliminate useful visibility. The course calls for using multiple senses while maintaining contact and orientation."},
  "[\"In Skill Drill 17-11, where is the material grabbed for the drag?\",\"Skill Drill 17-11 blanket drag\",\"At the head\"]": {"prompt": "Once a victim is supported on suitable material during an emergency blanket drag, what provides the pulling grip?", "choices": {"At the head": "The blanket or other suitable material beneath the victim", "At the feet": "The victim’s flimsy clothing", "At the sides, near the hips": "The victim’s neck", "At all four corners together": "The victim’s fingers"}, "why": "The course describes moving the victim by pulling the material beneath the body instead of unreliable clothing. Use an approved method and avoid unnecessary injury."},
  "[\"How does NFPA 1951 define search?\",\"The mission of search and rescue\",\"Land-based efforts to find victims or recover bodies\"]": {"prompt": "In the chapter’s distinction between search and rescue, which action is specifically a search task?", "choices": {"Land-based efforts to find victims or recover bodies": "Locating a victim in an assigned area", "Operations directed at locating and removing endangered persons from a hazardous environment": "Physically moving a located victim to safety", "A quick search of the structures that are likely to contain survivors of the incident": "Providing medical care in a safe area", "A detailed, systematic search of an area conducted after the fire is under control": "Transporting a rescued patient to hospital"}, "why": "Searching locates victims; rescue removes them from hazardous environments. Medical care follows removal to a safer location as appropriate."},
  "[\"Why is time critical during a ladder rescue?\",\"Ladder rescues\",\"The victim may be preparing to jump\"]": {"prompt": "Apart from worsening fire conditions, what victim behavior can make a window ladder rescue especially time-critical?", "choices": {"The victim may be preparing to jump": "A frightened victim may be considering jumping", "The ladder may be weakened by the heat": "The victim can always evacuate safely without assistance", "The fire may extend to the floor above": "The victim will necessarily wait until all resources arrive", "The air supply of the crew is limited": "The victim’s anxiety makes ladder placement unnecessary"}, "why": "The course highlights the possibility that a frightened victim is preparing to jump. Make prompt verbal contact and coordinate rescue; fire conditions and ladder safety remain important."},
  "[\"In Skill Drill 17-1, what is reported to the IC before the search begins?\",\"Skill Drill 17-1 standard search\",\"That the search is starting, the area to be searched, and the direction of the search\"]": {"prompt": "Before a search crew begins work, why should the crew understand its assigned search area and coordinate its assignment with command?", "choices": {"That the search is starting, the area to be searched, and the direction of the search": "To coordinate coverage and reduce gaps or unintended duplication", "The number of firefighters entering and their air cylinder pressures": "To permit independent entry without command’s risk assessment", "The condition of the building and the construction type observed": "To avoid tracking progress after entry", "The location of the nearest hydrant and the fire department connection": "To allow each firefighter to choose a separate search area"}, "why": "The course calls for command coordination and standard search techniques within assigned areas. Crews track their progress, remain in contact and follow the approved reporting procedure."},
  "[\"In Skill Drill 17-3, what is reported to the IC at the end?\",\"Skill Drill 17-3 secondary search\",\"The results of the search and the personnel accountability report\"]": {"prompt": "Why must incident command receive the results of a completed secondary search?", "choices": {"The results of the search and the personnel accountability report": "To determine whether victims remain unaccounted for and coordinate further actions", "The number of rooms that were entered during the search": "To prove that air monitoring is no longer necessary", "The condition of the structure and any damage observed": "To establish that every firefighter has automatically been accounted for", "The time taken to complete the search of each floor": "To confirm that no further structural hazards exist"}, "why": "The secondary search is intended to locate occupants or victims who remain unaccounted for after the primary search. Report results and follow separate personnel accountability procedures."},
  "[\"In Skill Drill 17-3, which equipment is brought?\",\"Skill Drill 17-3 secondary search\",\"Hand tools, a flashlight, a radio, a thermal imaging device, and search ropes if indicated\"]": {"prompt": "In addition to appropriate PPE and SCBA, which set contains typical structure-fire search tools and communication equipment?", "choices": {"Hand tools, a flashlight, a radio, a thermal imaging device, and search ropes if indicated": "A light, portable radio, suitable forcible-entry tools, thermal imager and search rope when indicated", "Salvage covers, floor runners, a radio, and a thermal imaging device": "Only salvage covers and floor runners", "An attack line, a nozzle, a flashlight, and a set of hand tools": "Only an attack nozzle and hose wrench", "A backboard, a cervical collar, a radio, and a thermal imager": "Only patient packaging equipment"}, "why": "The chapter lists lighting, radios, entry and exit tools, thermal imagers and search ropes among search resources, in addition to PPE and SCBA. Select equipment for the assignment and conditions."},
  "[\"What is the stack effect?\",\"Search priorities\",\"The vertical air flow within buildings caused by temperature-created density differences\"]": {"prompt": "When planning a search in a multistory building, what is the stack effect?", "choices": {"The vertical air flow within buildings caused by temperature-created density differences": "Vertical airflow associated with indoor-outdoor temperature and air-density differences", "The horizontal movement of smoke along a corridor toward an opening": "Horizontal airflow caused only by opening a corridor door", "The tendency of heated gases to bank down toward the floor as they cool": "Smoke settling solely because it has cooled", "The pressure created inside a compartment by a positive-pressure fan": "Pressure generated solely by a positive-pressure fan"}, "why": "The course describes stack effect as vertical airflow produced by indoor-outdoor temperature differences. It can affect smoke movement through vertical openings, and the direction can reverse under different conditions."},
  "[\"In Skill Drill 17-18, what must the firefighter's arms do during the descent?\",\"Skill Drill 17-18 child or small adult\",\"Stay level\"]": {"prompt": "According to Chapter 17, how may a small adult or child of suitable size be supported during a trained ground-ladder window rescue?", "choices": {"Stay level": "Cradled across the firefighter’s arms", "Stay bent at the elbows": "Suspended by the wrists alone", "Stay close against the chest": "Allowed to descend alone regardless of consciousness", "Stay raised above the shoulders": "Supported by an unsecured rope around the neck"}, "why": "The chapter describes cradling small adults and children across the firefighter’s arms. Ladder rescues require approved training, adequate staffing and a secured ladder."},
  "[\"In Skill Drill 17-16, why should contact be made as soon as possible?\",\"Skill Drill 17-16 conscious victim\",\"To calm the victim and encourage them to stay at the window until the rescue can be performed\"]": {"prompt": "A conscious victim at an upper-story window is becoming increasingly anxious while the rescue crew establishes the ladder. Why should the crew make verbal contact?", "choices": {"To calm the victim and encourage them to stay at the window until the rescue can be performed": "To reassure the victim that help is coming and encourage cooperation", "To determine whether the victim has been injured by the fire": "To delay rescue until a full medical history is obtained", "To find out how many other occupants are still inside the building": "To require the victim to climb before the ladder is secured", "To confirm that the victim is able to climb down unassisted": "To guarantee that the room will remain safe"}, "why": "Prompt reassurance reduces uncertainty and helps coordinate rescue while the crew establishes the safest available route. Other observations and questions may also be needed, but immediate reassurance is the behavior-related objective tested here."},
  "[\"In Skill Drill 17-13, why may hand placement need adjusting?\",\"Skill Drill 17-13 webbing sling drag\",\"To protect the victim's head while dragging\"]": {"prompt": "Besides providing a grip around the upper body, what is the protective function of the webbing sling in the course’s emergency drag?", "choices": {"To protect the victim's head while dragging": "It helps support the victim’s head and neck", "To keep the webbing from slipping down the body": "It guarantees complete spinal immobilization", "To distribute the victim's weight more evenly": "It substitutes for respiratory protection", "To allow the rescuer to crawl beneath the smoke": "It secures the victim’s legs to the floor"}, "why": "The course explains that the sling supports the head and neck. It does not guarantee immobilization or eliminate the need for appropriate victim handling."},
  "[\"In Skill Drill 17-11, how is the victim first laid?\",\"Skill Drill 17-11 blanket drag\",\"Supine, or face up, on the ground\"]": {"prompt": "Which readily available material can serve the same function as a blanket in a course-described emergency blanket drag?", "choices": {"Supine, or face up, on the ground": "A suitable large sheet or rug", "Prone, or face down, on the ground": "A small strip of adhesive tape", "On the left side, in the recovery position": "A rigid door hinge", "Seated upright against a wall or furniture": "A narrow electrical cord"}, "why": "The course lists a sheet, blanket, curtain or rug as possible material for a blanket drag. Use only material suitable for the victim and circumstances."},
  "[\"In Skill Drill 17-1, which movements are used based on the hazard encountered?\",\"Skill Drill 17-1 standard search\",\"Duck walk, crawl, and stand only when you can see your feet and it is not hot\"]": {"prompt": "How should a primary-search crew choose whether to walk or crawl while moving through its assigned area?", "choices": {"Duck walk, crawl, and stand only when you can see your feet and it is not hot": "Adapt movement to visibility, heat, hazards and the trained search method", "Crawl at all times, regardless of the conditions in the room": "Always stand upright regardless of fire conditions", "Walk upright at all times, so that more ground is covered": "Always crawl regardless of tenability or the environment", "Side crawl at all times, to extend the reach of the search": "Choose the fastest movement without checking conditions"}, "why": "The course allows walking or crawling as conditions warrant, while monitoring hazards and maintaining orientation and contact. Follow the approved search method and risk assessment."},
  "[\"In Skill Drill 17-1, how far are stairs searched?\",\"Skill Drill 17-1 standard search\",\"Up to the landing on the next floor\"]": {"prompt": "During a primary search, what is an important reason to identify stairways even when they are not in the crew’s assigned search area?", "choices": {"Up to the landing on the next floor": "They may provide an alternative escape route if conditions block the planned exit", "Only to the halfway point of the flight": "Every stairwell must be searched to the top before any room", "To the top of the building in every case": "They guarantee a tenable escape route", "Only the treads within arm's reach of the door": "Identifying stairways eliminates the need to maintain crew orientation"}, "why": "The search team identifies potential alternative exits such as stairs, doors and windows and continually reassesses their usability. Search only the assigned area unless directed otherwise."},
  "[\"In Skill Drill 17-11, what is done after the victim is laid back down?\",\"Skill Drill 17-11 blanket drag\",\"Pull the bunched material out from underneath and wrap it around the victim\"]": {"prompt": "A blanket drag is appropriate when emergency movement is necessary and the victim’s clothing is unsuitable for a clothes drag. How is the material used?", "choices": {"Pull the bunched material out from underneath and wrap it around the victim": "Place it on the floor, roll the victim onto it, then pull the material toward safety", "Fold the material over the victim's head and secure it there": "Wrap the victim’s head in the material and pull from the head covering", "Tie the corners of the material together across the chest": "Tie the material around the victim’s neck", "Roll the victim a second time onto the opposite side": "Use the material only to cover the victim while lifting by the clothing"}, "why": "The course describes spreading an appropriate sheet, blanket or similar material, rolling the victim onto it and pulling on the material to move the victim to safety."},
  "[\"In Skill Drill 17-1, what is done when the search is complete?\",\"Skill Drill 17-1 standard search\",\"Conduct a personnel accountability report and report the results to your officer\"]": {"prompt": "After completing an assigned primary search, which information should the team ensure is communicated through its officer to incident command?", "choices": {"Conduct a personnel accountability report and report the results to your officer": "Search results, including any victims found and areas searched", "Begin the secondary search of the same area immediately": "Only the amount of time elapsed", "Remain at the entry point until relieved by another crew": "Only the condition of tools used", "Ventilate the structure to clear the remaining smoke": "Only the location of the apparatus"}, "why": "Search progress and results help command coordinate rescue and determine which victims or areas remain unaccounted for. Follow departmental reporting and personnel accountability procedures."},
  "[\"In Skill Drill 17-6, in which direction do the firefighters walk?\",\"Skill Drill 17-6 extremity carry\",\"Straight ahead\"]": {"prompt": "A responsive injured person who cannot walk needs an appropriate carry through a narrow space. Which advantage does the two-person extremity carry offer?", "choices": {"Straight ahead": "It can be performed in tight spaces without a chair or other carrying equipment", "Sideways toward the nearest exit": "It requires a large rigid chair", "Backward, with the first firefighter leading": "It requires an aerial platform", "In whichever direction the room allows": "It is only suitable for wide unobstructed rooms"}, "why": "The chapter lists the two-person extremity carry as requiring no equipment and being usable in narrow spaces. Assess the victim’s condition and follow approved procedures."},
  "[\"In Skill Drill 17-15, against what is the victim's head and neck stabilized?\",\"Skill Drill 17-15 vehicle drag\",\"Your chest\"]": {"prompt": "When immediate life-threatening danger requires emergency removal of a victim from a vehicle, what is the priority regarding the neck and spine during movement?", "choices": {"Your chest": "Minimize unnecessary movement as much as possible", "The seat of the vehicle": "Assume that emergency removal prevents all spinal movement", "A cervical collar applied first": "Deliberately rotate the neck to obtain a better grip", "The door frame of the vehicle": "Ignore neck and spine movement because speed is the only consideration"}, "why": "The course explains that some neck and spinal movement is unavoidable during a single-rescuer emergency vehicle drag. Minimize unnecessary movement and use trained emergency procedures."},
  "[\"How does NFPA 2500 define a primary search?\",\"Primary search\",\"A quick search of the structures likely to contain survivors\"]": {"prompt": "What is the primary objective of a primary search at a structure fire?", "choices": {"A quick search of the structures likely to contain survivors": "Quickly locate endangered potential victims in accessible areas", "A detailed, systematic search of an area within a structure": "Conduct a detailed room-by-room post-control search for unaccounted occupants", "Land-based efforts to find victims or to recover bodies": "Inspect property damage after suppression", "A search conducted after the fire has been fully extinguished": "Recover evidence for fire investigation before checking for victims"}, "why": "A primary search is a rapid search of accessible areas to locate potential victims and remove them from danger. A secondary search is slower and more systematic."},
  "[\"To which companies do many departments routinely assign search and rescue?\",\"The mission of search and rescue\",\"Truck companies, rescue companies, or designated engine companies\"]": {"prompt": "Which statement about assigning structure-fire search and rescue duties is correct?", "choices": {"Truck companies, rescue companies, or designated engine companies": "Any company or unit may be assigned according to incident command and department procedures", "Only the first-arriving engine company at every working structure fire": "Only truck companies may search", "Only companies staffed with a minimum of four firefighters and an officer": "Only the first-arriving engine company may search", "Only those companies that carry a thermal imager and a set of search ropes": "Only companies equipped with a particular make of thermal imager may search"}, "why": "The course states that any company or unit can be assigned search and rescue. Assignments and safe entry are coordinated by incident command."},
  "[\"In Skill Drill 17-13, where is the webbing placed on the victim?\",\"Skill Drill 17-13 webbing sling drag\",\"Behind the victim's back, just below the armpits\"]": {"prompt": "In the course’s webbing sling drag, where is the sling positioned to provide a secure grip on the victim’s upper body?", "choices": {"Behind the victim's back, just below the armpits": "Around the chest and under the armpits", "Around the victim's waist, above the hips": "Around the waist above the hips", "Around the victim's neck and shoulders": "Around the neck", "Under the victim's knees and thighs": "Around the knees and thighs"}, "why": "The course describes positioning a suitable webbing sling around the chest and beneath the armpits, while protecting the head and neck. This is an emergency movement technique requiring training."},
  "[\"What is cold smoke?\",\"Primary search methods\",\"Smoke in a room where a sprinkler system activated, so the smoke is cooled and banked down to the floor\"]": {"prompt": "Which primary-search method helps a crew maintain contact with the exit and one another in a building with cool smoke and severely limited visibility?", "choices": {"Smoke in a room where a sprinkler system activated, so the smoke is cooled and banked down to the floor": "Team search using a search rope", "Smoke that has travelled a long distance from the fire and lost all of its heat": "An unassisted individual search", "Smoke produced by a fire that is burning in an oxygen-deficient atmosphere": "A secondary search after the building has been ventilated", "Smoke that has been pushed down to floor level by a positive-pressure fan": "A visual-only search from the doorway"}, "why": "The team or rope search method uses an anchored rope to help the crew remain connected and oriented in severe visibility limitations. Use the method only as trained and directed."},
  "[\"In Skill Drill 17-16, what does the first firefighter do?\",\"Skill Drill 17-16 conscious victim\",\"Climbs the ladder, makes contact with the victim, and climbs inside the window to assist\"]": {"prompt": "In the chapter’s two-firefighter ground-ladder window rescue of a conscious victim, what does the firefighter inside the room do?", "choices": {"Climbs the ladder, makes contact with the victim, and climbs inside the window to assist": "Helps the victim get onto the secured ladder", "Climbs the ladder and waits at the windowsill for the victim": "Descends before assisting the victim onto the ladder", "Remains at the base of the ladder to foot and secure it": "Remains inside to conduct a secondary search while the victim climbs out alone", "Climbs to the window and lowers the victim out directly": "Moves the ladder away from the window during transfer"}, "why": "The course distinguishes the firefighter inside who assists the person onto the ladder from the firefighter who assists the descent. Secure placement and coordination are required."},
  "[\"In Skill Drill 17-5, when are the victim's arms placed around the firefighters' necks?\",\"Skill Drill 17-5 two-person assist\",\"Once the victim is fully upright\"]": {"prompt": "A responsive victim can walk independently through a smoke-affected structure. Why might a firefighter still take the victim’s arm during evacuation?", "choices": {"Once the victim is fully upright": "To reduce the risk of falling or becoming separated", "Before the victim is raised from the floor": "To immobilize a suspected spinal injury", "After the firefighters have taken the victim's weight": "To avoid providing directions to the victim", "Only if the victim is unable to walk at all": "To transfer the victim’s entire weight onto the firefighter"}, "why": "The course recommends taking the person’s arm or using a walking assist even when the person can walk, to reduce falls and separation. Choose the appropriate assistance based on the victim and conditions."},
  "[\"In Skill Drill 17-15, how is the victim grasped?\",\"Skill Drill 17-15 vehicle drag\",\"Under the arms, with the head cradled between your arms\"]": {"prompt": "What condition justifies an emergency drag to remove a victim quickly from a vehicle rather than delaying for ordinary patient removal?", "choices": {"Under the arms, with the head cradled between your arms": "Immediate danger threatens the victim’s life and rapid removal is necessary", "By the clothing at the collar and the shoulders": "The vehicle is safely parked and the victim has no urgent hazard", "Around the chest with the arms locked together": "The rescuer wishes to save time despite a stable situation", "Under the knees and behind the shoulders": "The victim merely prefers a different seat"}, "why": "Emergency vehicle removal is reserved for an immediate life-threatening situation requiring rapid movement. Minimize unnecessary neck and spinal movement as much as possible and follow trained emergency procedures."},
  "[\"In Skill Drill 17-19, how do the firefighters hold on while descending?\",\"Skill Drill 17-19 large adult\",\"Using both hands to hold on to the ladder rungs\"]": {"prompt": "Why might a ground-ladder rescue of a very large or heavy conscious adult require more than the basic two-firefighter team?", "choices": {"Using both hands to hold on to the ladder rungs": "The victim’s size may require additional firefighters to conduct the rescue safely", "Using one hand each on the outside beam": "Additional firefighters are never needed if a ladder is present", "Using both hands sliding down the beams": "The number of rescuers depends only on the building color", "Using one hand on a rung and one on the victim": "Victim size does not affect handling demands"}, "why": "The course notes that very tall or heavy adults may require three or four firefighters. Actual staffing depends on conditions, victim needs and department procedures."},
  "[\"In Skill Drill 17-16, how can the firefighter take control of the victim at any time?\",\"Skill Drill 17-16 conscious victim\",\"By leaning in toward the ladder and squeezing the victim against it\"]": {"prompt": "A conscious victim at an upper-story window appears frightened while awaiting ladder rescue. What should the arriving crew establish promptly?", "choices": {"By leaning in toward the ladder and squeezing the victim against it": "Verbal contact to reassure the person that help is arriving", "By gripping the victim's belt or waistband from behind": "Silence until the victim climbs down alone", "By calling for the victim to stop and hold the rungs": "Instructions to jump before the ladder is secured", "By reaching around the victim and holding the beams": "A promise that the victim faces no danger"}, "why": "Prompt communication reassures a frightened victim and supports a coordinated rescue. Give instructions appropriate to conditions and the approved plan; do not promise absolute safety."},
  "[\"In Skill Drill 17-10, how does the rescuer rise?\",\"Skill Drill 17-10 clothes drag\",\"Lift with your legs until you are fully upright\"]": {"prompt": "During a course-described clothes drag, what part of the victim’s body needs support while the rescuer pulls on suitable clothing near the shoulders?", "choices": {"Lift with your legs until you are fully upright": "The head", "Lift with your back, keeping the legs straight": "Only the feet", "Pull the victim first and then stand up slowly": "Only the wrists", "Rise to a kneeling position and drag from there": "Only the fingers"}, "why": "The course emphasizes supporting the victim’s head while grasping suitable clothing near the collar and shoulders. Emergency movement should use approved techniques and be appropriate to the hazard."},
  "[\"In Skill Drill 17-8, who gives the command to lift?\",\"Skill Drill 17-8 chair carry\",\"The firefighter behind the chair\"]": {"prompt": "Before using an ordinary chair in a two-person chair carry, what property of that chair is essential?", "choices": {"The firefighter behind the chair": "It can reliably support the victim’s weight", "The firefighter at the front of the chair": "It has wheels regardless of whether they lock", "The officer supervising the operation": "It is upholstered regardless of its structural condition", "Whichever firefighter is ready first": "It is light enough for one person regardless of strength"}, "why": "The chair used for this carry must be strong enough to support the victim. The rescue crew must choose an appropriate method and equipment based on the situation."},
  "[\"How does NFPA 1951 define rescue?\",\"The mission of search and rescue\",\"Operations directed at locating and removing endangered persons and treating the injured at an emergency incident\"]": {"prompt": "Which action distinguishes rescue from the act of searching for victims?", "choices": {"Operations directed at locating and removing endangered persons and treating the injured at an emergency incident": "Moving an endangered person out of a hazardous environment", "Land-based efforts to find victims or to recover bodies at the scene of an emergency incident": "Locating a person without yet moving them", "A quick search of those structures that are likely to contain survivors of the incident": "Conducting a building size-up without entering", "A detailed and systematic search of an area once the fire has been brought under control": "Checking a previously searched room for unaccounted occupants"}, "why": "Searching locates victims; rescue takes them from the hazard to a safer place, using assistance or transport appropriate for their condition. The course treats these operations as coordinated tasks."},
  "[\"What is a rekindle?\",\"Secondary search\",\"A return to flaming combustion after apparent but incomplete extinguishment\"]": {"prompt": "During a secondary search after a structure fire has been brought under control, why is respiratory protection still necessary?", "choices": {"A return to flaming combustion after apparent but incomplete extinguishment": "Toxic combustion gases such as carbon monoxide can remain even when visibility improves", "The spread of fire into a concealed space within the structure": "Visible smoke disappearing proves the air is safe", "The re-ignition of fuel gases above a smoldering fire bed": "The building temperature alone establishes air quality", "The sudden involvement of a compartment in flames at flashover": "An extinguished fire eliminates all respiratory hazards"}, "why": "Carbon monoxide and other toxic gases may remain; collapse and rekindling are additional hazards. Wear appropriate PPE and SCBA as directed and do not assume air is safe merely because the fire is controlled."},
  "[\"In Skill Drill 17-17, how are the second firefighter's legs positioned?\",\"Skill Drill 17-17 unconscious victim\",\"One leg straight and the other horizontal to the ground with the knee at 90 degrees\"]": {"prompt": "In the course’s ground-ladder rescue of an unconscious victim through a window, how does the victim reach the receiving firefighter on the ladder?", "choices": {"One leg straight and the other horizontal to the ground with the knee at 90 degrees": "One or more firefighters inside transfer the victim to the firefighter on the ladder", "Both legs straight, with the feet on the same rung": "The victim is expected to climb out unaided", "Both knees bent at 90 degrees on adjacent rungs": "The receiving firefighter leaves the ladder so the victim can descend alone", "One knee hooked securely over a rung with the other leg held straight": "The victim is dropped to waiting personnel below"}, "why": "The course describes a coordinated transfer from firefighter(s) inside the building to a firefighter on the ladder. This is a demanding rescue that requires trained personnel and secure equipment."},
  "[\"In Skill Drill 17-1, which locations are communicated to other team members?\",\"Skill Drill 17-1 standard search\",\"Doors, windows, and inside corners\"]": {"prompt": "During a primary search, what building features should the crew identify to help establish an alternative escape route?", "choices": {"Doors, windows, and inside corners": "Stairways, doors and windows that may provide an exit", "Furniture, appliances, and floor coverings": "Only the appliances in the room", "Light fixtures, outlets, and switches": "Only the locations of ceiling fixtures", "Stairways, elevators, and utility rooms": "Only the type of floor covering"}, "why": "Searchers should identify alternative ways out, including possible usable stairs, doors and windows. They must reassess tenability and crew orientation as conditions change."},
  "[\"In Skill Drill 17-5, how must the firefighters move?\",\"Skill Drill 17-5 two-person assist\",\"They must coordinate their movements and move slowly\"]": {"prompt": "A responsive victim cannot stand or bear weight without assistance, but an assisted exit is appropriate. Which course-described feature distinguishes a two-person walking assist?", "choices": {"They must coordinate their movements and move slowly": "Two rescuers support the victim’s weight", "They must move as quickly as the victim can manage": "The victim bears all weight without physical support", "They must move independently of one another": "Only one rescuer supports the victim while the other is absent", "They must move sideways toward the nearest exit": "The technique is intended for an unresponsive victim"}, "why": "The two-person walking assist is intended for a responsive victim who needs substantial support. Both rescuers support the victim’s weight and use trained coordination and appropriate movement."},
  "[\"In Skill Drill 17-12, by how much is the victim's head and torso raised?\",\"Skill Drill 17-12 standing drag\",\"90 degrees\"]": {"prompt": "When feasible during an emergency drag, how should the direction of pull align with the victim’s body?", "choices": {"90 degrees": "Along the body’s long axis", "45 degrees": "Sideways across the torso at a right angle", "30 degrees": "By twisting the upper body away from the legs", "60 degrees": "By pulling one limb in a different direction from the body"}, "why": "The course directs rescuers to pull along the long axis of the body when performing an emergency drag. The situation and approved techniques govern safe movement."},
  "[\"In Skill Drill 17-12, where does the rescuer kneel?\",\"Skill Drill 17-12 standing drag\",\"At the head of the supine victim\"]": {"prompt": "Which victim condition is associated with the standing drag in Chapter 17?", "choices": {"At the head of the supine victim": "Unconsciousness or disorientation when emergency movement is needed", "At the feet of the supine victim": "Ability to evacuate independently without assistance", "Beside the victim at the hips": "A conscious victim able to walk with verbal guidance alone", "Astride the victim's waist": "A small child adequately supported in a nonemergency carry"}, "why": "The chapter describes the standing drag as an option for moving a victim who is unconscious or disoriented. Choose the appropriate trained technique based on danger, condition and resources."},
  "[\"In Skill Drill 17-7, where do the firefighters place their free arms?\",\"Skill Drill 17-7 seat carry\",\"Under the victim's knees\"]": {"prompt": "A conscious victim cannot walk and must be carried along a narrow corridor and down stairs. Which course-listed carry specifically uses a sturdy chair for this route?", "choices": {"Under the victim's knees": "Two-person chair carry", "Around the victim's waist": "Two-person seat carry", "Beneath the victim's shoulders": "Two-person extremity carry", "Across the victim's chest": "Cradle-in-arms carry"}, "why": "A chair carry uses a sufficiently strong chair and two rescuers and is specifically described as useful for doorways, narrow corridors and stairs. The actual method must be appropriate for the victim and hazards."},
  "[\"In Skill Drill 17-11, why is the material bunched that way?\",\"Skill Drill 17-11 blanket drag\",\"So the victim will lie approximately in the middle of the material\"]": {"prompt": "An unconscious victim in immediate danger has clothing too flimsy for a clothes drag. Which alternative uses material spread beneath the victim?", "choices": {"So the victim will lie approximately in the middle of the material": "Blanket drag", "So the material can be gripped more easily at the head": "One-person walking assist", "So the victim's head is raised above the level of the floor": "Two-person seat carry", "So the material does not catch on obstacles while dragging": "Cradle-in-arms carry"}, "why": "A blanket drag is suited to a victim whose clothing cannot provide a secure grip. The trained rescuer uses suitable material to move the victim from danger."},
  "[\"In Skill Drill 17-14, what is tied together?\",\"Skill Drill 17-14 firefighter drag\",\"The victim's wrists\"]": {"prompt": "Which situation is the firefighter drag specifically intended to address in Chapter 17?", "choices": {"The victim's wrists": "An endangered victim heavier than the rescuer can lift or carry", "The victim's ankles": "A responsive victim who can walk independently", "The victim's arms and legs": "A small child safely supported by one rescuer in a carry", "The victim's clothing at the collar": "A victim leaving safely through verbal directions alone"}, "why": "The firefighter drag is an emergency movement technique useful when a victim is too heavy for the rescuer to lift or carry. Use only trained and appropriate techniques for the circumstances."},
  "[\"In Skill Drill 17-9, where do the rescuer's arms go?\",\"Skill Drill 17-9 cradle carry\",\"One around the child's back and the other under the thighs\"]": {"prompt": "A firefighter is using a cradle-in-arms carry for a small child. What specific part of the child needs particular protection when moving through a doorway?", "choices": {"One around the child's back and the other under the thighs": "The head", "Both under the child's back, with the head supported": "The footwear", "One under the neck and the other behind the knees": "The clothing label", "Both around the child's chest, beneath the armpits": "The hands alone"}, "why": "A cradle carry can be used for a child or small adult. Be especially mindful of the victim’s head near doorframes or stairs, where there may be insufficient clearance."},
  "[\"What is sweeping?\",\"Primary search\",\"Using your arm or a tool to swipe across areas to feel for victims or objects\"]": {"prompt": "During a primary search with very limited visibility, why should searchers sweep ahead and to their sides as they advance?", "choices": {"Using your arm or a tool to swipe across areas to feel for victims or objects": "To feel for victims or obstacles beyond their immediate position", "Moving systematically from room to room along an outside wall": "To replace crew contact with an individual search", "Clearing debris from the floor so the team can move freely": "To move fire debris before searching for victims", "Checking a room visually with a thermal imager from the doorway": "To determine whether a floor can support the crew without assessing it"}, "why": "Sweeping ahead and sideways extends the searcher’s tactile coverage when sight is limited. Searchers still need to maintain orientation, crew contact and awareness of hazards."},
  "[\"In Skill Drill 17-7, what do the firefighters do behind the victim's back?\",\"Skill Drill 17-7 seat carry\",\"Link arms\"]": {"prompt": "What particular route limitation should a two-firefighter seat-carry team consider before moving a suitable conscious victim?", "choices": {"Link arms": "Doorways and stairs can be difficult to negotiate", "Cross their hands": "The technique can only be performed outdoors", "Grasp the victim's clothing": "A chair must always be available", "Pass a length of webbing": "The victim must be able to climb stairs without assistance"}, "why": "A two-person seat carry can help a person with impaired mobility, but narrow doorways and stairs can complicate movement. The safest appropriate rescue method depends on the route and the victim."},
  "[\"In Skill Drill 17-16, what keeps the victim from falling if they slip?\",\"Skill Drill 17-16 conscious victim\",\"The firefighter's legs\"]": {"prompt": "When a victim must be removed from an upper floor, which alternative to a demanding ground-ladder descent should be considered if safely usable?", "choices": {"The firefighter's legs": "A stairway, fire escape, or aerial platform", "The firefighter's arms around the chest": "An elevator in the involved building without command assessment", "A webbing sling fitted before the descent": "An unprotected window drop", "The beams of the ladder on either side": "A rope improvised from clothing"}, "why": "An available safe stairway, fire escape or aerial platform may provide a better evacuation route than a ground-ladder descent. The crew must assess conditions and follow the approved rescue plan."},
  "[\"In Skill Drill 17-16, how many rungs does the second firefighter leave available?\",\"Skill Drill 17-16 conscious victim\",\"At least one\"]": {"prompt": "Before assisting a conscious victim onto a ground ladder at a window, what must the rescue crew establish?", "choices": {"At least one": "Proper ladder placement and securement", "At least two": "A fixed number of rungs above the window for every building", "At least three": "A one-firefighter rescue regardless of victim size", "At least four": "An interior entry route that bypasses assessment of the ladder"}, "why": "The course identifies appropriate placement and securement of the ladder as the first step in an assisted ladder rescue. The details depend on the ladder, victim, situation and approved procedure."},
  "[\"What is a preincident plan?\",\"Search and rescue size-up\",\"A document of general and detailed data used by responding personnel to manage emergencies effectively\"]": {"prompt": "What is the purpose of a preincident plan for a building?", "choices": {"A document of general and detailed data used by responding personnel to manage emergencies effectively": "Record useful building, access, occupant and fire-protection information before an emergency to support incident operations", "A written assignment given to each company by the IC at the start of an incident": "Replace incident command’s on-scene size-up with a fixed company assignment", "A record of the actions taken by each crew during an incident, completed afterward": "Record the incidents and actions of crews only after an emergency", "A survey of a building conducted immediately after a fire has been extinguished": "Survey the structure only after a fire has been extinguished"}, "why": "A preincident plan documents useful information such as access, exits, stairs, corridors, hydrants and building systems before an incident. Crews still verify evolving conditions at the scene."},
  "[\"Which other activity must be coordinated with search and rescue?\",\"Coordination with fire suppression\",\"Portable lighting\"]": {"prompt": "Besides providing ladders for escape and coordinating ventilation, which listed activity can help support visibility during search and rescue?", "choices": {"Portable lighting": "Providing portable lighting", "Fire cause determination and the protection of evidence": "Completing the fire-cause investigation first", "The rehabilitation of crews coming out of the structure": "Removing all salvage covers from apparatus", "The salvage and overhaul of the contents of the building": "Recording the postincident property inventory"}, "why": "Portable lighting is one of the activities that may support search operations. Its use depends on conditions, together with coordinated suppression, ventilation and safe escape routes."},
  "[\"What is a hazard when passing an unconscious victim onto a ladder?\",\"Ladder rescues\",\"It is easy for the victim's arms and legs to get caught in the ladder\"]": {"prompt": "When transferring an unconscious victim through a window onto a ground ladder, which specific hazard involves the victim’s limbs?", "choices": {"It is easy for the victim's arms and legs to get caught in the ladder": "The arms or legs can become caught in the ladder", "The victim's weight may cause the ladder to slide sideways": "The arms and legs automatically remain clear of the ladder", "The ladder may be pulled away from the windowsill": "The victim’s limbs cannot catch between ladder components", "The firefighter inside may lose their footing on the floor": "Limb position is irrelevant during the transfer"}, "why": "The victim’s arms or legs may catch in the ladder; the trained rescue team must manage the transfer with attention to limb position, ladder security and rescuer safety."},
  "[\"For which victims is the two-person seat carry used?\",\"Simple victim carries\",\"Victims who are disabled or paralyzed\"]": {"prompt": "Which victim situation is associated with the course’s two-person seat carry, assuming the carry is suitable for the victim’s condition?", "choices": {"Victims who are disabled or paralyzed": "A conscious person with a mobility impairment who cannot walk and needs a two-rescuer carry", "Victims who can walk but need support": "A person who can walk independently and needs no physical assistance", "Victims who are unconscious and unresponsive": "An unresponsive person needing an emergency drag from immediate danger", "Victims who are children or very small adults": "A person who can safely leave on their own with verbal directions"}, "why": "The seat carry is a two-rescuer option for a suitable conscious victim with limited mobility who cannot walk. Select the safest approved movement technique for the individual and situation."},
  "[\"How many types of simple victim carry are there?\",\"Simple victim carries\",\"Four\"]": {"prompt": "How many simple victim-carry categories does Chapter 17 list, excluding walking assists and emergency drags?", "choices": {"Four": "Four", "Three": "Three", "Five": "Five", "Six": "Six"}, "why": "The four listed carries are extremity, seat, chair and cradle-in-arms. Walking assists and emergency drags are treated separately in this course taxonomy."},
  "[\"What makes floors below the fire floor a priority?\",\"Search priorities\",\"A risk of collapse\"]": {"prompt": "Under the course’s typical search sequence, absent an immediate report of occupants below the fire floor, which hazard can raise the priority of assessing those lower levels?", "choices": {"A risk of collapse": "A risk of structural collapse affecting those levels", "A report of occupants at a basement window": "The mere existence of utility equipment there", "The presence of the building's utilities there": "A preference to start at the lowest floor regardless of conditions", "The need to reach the fire from underneath": "The absence of an assigned company on the upper floors"}, "why": "Floors below the fire floor are generally a lower search priority in the course sequence, but collapse risk or actual life hazards can change assessments and assignments. Never enter an untenable area merely because of that hazard."},
  "[\"In which direction are higher-level floors searched?\",\"Search priorities\",\"From the top floor down\"]": {"prompt": "In the course’s typical search-priority sequence, after the fire floor and the floor immediately above have been searched, how are the remaining higher floors normally searched when conditions permit, excluding high-rise exceptions?", "choices": {"From the top floor down": "From the top floor down", "From the floor above the fire upward": "From the fire floor upward only", "From the middle of the building outward": "In random floor order", "From whichever floor the stairway reaches first": "From the middle of the building outward"}, "why": "The typical sequence assigns remaining upper floors from the top down. High-rise stack effect, actual victim reports, hazards and command priorities may require a different sequence."},
  "[\"How many firefighters are needed for a ladder rescue?\",\"Ladder rescues\",\"At least two\"]": {"prompt": "In the course’s basic assisted ground-ladder descent, what is the minimum number of firefighters specified to help a victim onto and down the ladder?", "choices": {"At least two": "Two firefighters", "At least three": "One firefighter", "At least four": "Three firefighters in every case", "One is sufficient": "Four firefighters in every case"}, "why": "The basic procedure requires at least two firefighters: one helps the person onto the ladder from inside and another assists the descent. A large or unconscious victim, ladder placement, or local procedure may require additional personnel."},
  "[\"How many people make up an O-VEIS search team?\",\"Primary search methods\",\"An officer or team leader and one searcher\"]": {"prompt": "Which personnel roles make up the O-VEIS search team described in Chapter 17?", "choices": {"An officer or team leader and one searcher": "An officer or designated team leader and one searcher", "An officer or team leader and two searchers": "An anchor person and at least two rope searchers", "An officer and one to three searchers": "One officer acting alone", "Two firefighters of equal rank": "One searcher operating without a leader"}, "why": "The course describes an oriented-vent-enter-isolate-search team with a leader and one searcher. This asks about roles, not rank or headcount alone. Follow department procedures and command."},
  "[\"In Skill Drill 17-1, how is the search conducted?\",\"Skill Drill 17-1 standard search\",\"Quickly and systematically, staying on an outside wall and searching from room to room\"]": {"prompt": "During a standard primary search, how should the team systematically maintain orientation as it searches rooms?", "choices": {"Quickly and systematically, staying on an outside wall and searching from room to room": "Stay together and maintain contact with the interior face of the room’s perimeter wall using a consistent left- or right-hand pattern", "Slowly and methodically, working inward from the center of each room": "Work separately inward from each room’s center", "By dividing the team so each member searches a different room": "Divide the crew so members each search different rooms alone", "By following the hose line from the entry point to the fire": "Follow only the hose line to the fire and skip adjoining rooms"}, "why": "A standard room search follows the room’s perimeter from the inside. Maintain crew integrity, orientation and an appropriate search pattern; an exterior building wall is not required."},
  "[\"What is the standard search method?\",\"Primary search methods\",\"A search by a team of at least two firefighters using a left- or right-handed pattern along the outside wall of rooms\"]": {"prompt": "Which description matches the standard primary-search method used in the course?", "choices": {"A search by a team of at least two firefighters using a left- or right-handed pattern along the outside wall of rooms": "Two or more firefighters search together systematically, maintaining contact with the interior face of a room’s perimeter wall and following a left- or right-hand pattern", "A search in which the officer or team leader stays at the door of each room and directs one to three searchers inside": "An officer remains outside the room while directing one to three searchers inside (oriented search)", "A search in which the team enters through a window and closes the door behind them": "A team enters through a window and isolates the room (O-VEIS)", "A search in which an anchor person manages a rope connecting the search team": "An anchor manages a rope connecting the search team (team search)"}, "why": "In a standard room search, follow the room’s boundary wall from inside the building using a consistent left- or right-hand pattern. The term perimeter wall means the wall enclosing the room, not necessarily the building’s exterior wall."},
  "[\"What does any change in ventilation or flow path do?\",\"Coordination with fire suppression\",\"It increases the risks for the firefighters\"]": {"prompt": "Why must search teams coordinate changes to ventilation or a fire’s flow path with incident command?", "choices": {"It increases the risks for the firefighters": "Changing airflow can alter fire growth, heat and smoke movement, and crew or victim risk", "It improves visibility for the search team inside": "Opening any vent guarantees improved visibility for every search team", "It slows the rate at which the fire grows in the compartment": "Changing airflow always slows combustion", "It confines the products of combustion to the fire floor": "Ventilation always confines smoke to the fire floor"}, "why": "Airflow changes can improve or worsen conditions, depending on fire behavior and openings. Coordinate ventilation, suppression and search; reassess conditions rather than assuming a change is always beneficial or always harmful."},
  "[\"When does the search and rescue team enter during a transitional attack?\",\"Coordination with fire suppression\",\"When the attack transitions to the interior for final suppression\"]": {"prompt": "In the course’s transitional-attack example, after exterior water application cools the interior, when may an assigned search team make its coordinated entry if command determines conditions permit?", "choices": {"When the attack transitions to the interior for final suppression": "During the transition to interior operations", "Before any water at all has been applied from the exterior": "Before the exterior cooling phase begins in this example", "Only after the fire has been completely extinguished inside": "Only after every fire has been completely extinguished", "At the same moment the exterior stream is first put into operation": "Automatically when the exterior stream first opens"}, "why": "The example transitions from exterior cooling to interior operations. Search entry is coordinated by incident command with suppression, ventilation, available resources and tenability; there is no automatic entry rule."},
  "[\"In what visibility do search teams work?\",\"Primary search\",\"Zero visibility\"]": {"prompt": "During a primary search in heavy smoke, what visibility may firefighters need to work in?", "choices": {"Zero visibility": "Zero visibility", "Reduced visibility of a few feet in most cases": "Clear visibility guaranteed by a flashlight", "Normal visibility once a hand light is switched on": "Normal visibility because the crew is in PPE", "Good visibility once the structure has been ventilated": "Good visibility guaranteed by opening a door"}, "why": "Smoke can reduce visibility to zero. A primary search may take place in a range of visibility conditions, so maintain orientation, crew contact and awareness of hazards."},
  "[\"For whom is the cradle-in-arms carry used?\",\"Simple victim carries\",\"A child or a small adult\"]": {"prompt": "Which conscious victim who cannot walk may be suitable for a one-firefighter cradle-in-arms carry?", "choices": {"A child or a small adult": "A child or a small adult who can be safely supported by one firefighter", "A disabled or paralyzed adult": "An adult too heavy for one firefighter to support safely", "An unconscious adult of any size": "A large adult needing a two-rescuer chair carry", "A victim who can walk with support": "An ambulatory adult who only needs walking assistance"}, "why": "A single rescuer may cradle a child or small adult if the rescuer can safely support the victim. Choose assistance based on the person’s condition, size, hazards and approved procedures."},
  "[\"How many types of emergency drag are there?\",\"Emergency drags\",\"Six\"]": {"prompt": "In Chapter 17, how many emergency-drag techniques are listed?", "choices": {"Six": "Six", "Four": "Four", "Five": "Five", "Seven": "Seven"}, "why": "Chapter 17 groups emergency drags into six categories: clothing, blanket, standing, webbing sling, firefighter, and emergency removal from a vehicle. This is the course classification, not a claim that only six rescue techniques exist."},
  "[\"How may the lock on a sliding glass door be defeated?\",\"Door systems\",\"Pried with a Halligan, or removed with a lock-pulling tool\"]": {"prompt": "When evaluating a locked sliding-glass door for authorized entry, why should firefighters assess both the lock mechanism and the track?", "choices": {"Pried with a Halligan, or removed with a lock-pulling tool": "The locking hardware or an additional track obstruction may restrict movement", "Cut with bolt cutters through the exposed shackle": "The track cannot be blocked by any additional device", "Spun out with locking pliers from the exterior": "Every sliding door can be opened simply by releasing its lock", "Retracted with a shove knife through the seam": "All sliding-glass door locks are identical"}, "why": "A compatible lock approach may be possible, but an additional bar or dowel can block the track. Evaluate construction, glass hazards and urgency."},
  "[\"What is the easiest method of forcing a bored lockset?\",\"Through-the-lock entry\",\"Use the large jaws on the S&D or Rex tool\"]": {"prompt": "Which specialized tool category is often suited to accessing the mechanism in the course’s conventional key-in-knob bored-lockset example?", "choices": {"Use the large jaws on the S&D or Rex tool": "A compatible lock-pulling tool", "Use the small head of the S&D tool": "A window-breaking center punch", "Use locking pliers to spin out the cylinder": "A hydraulic ram for overhead doors", "Use a shove knife through the door seam": "A circular saw for cutting reinforced concrete"}, "why": "S&D and Rex tools are listed examples for suitable bored locksets. The least destructive effective method depends on urgency and the actual hardware."},
  "[\"In Skill Drill 15-17, how is the lock checked?\",\"Skill Drill 15-17 hockey puck\",\"Rattle it to ensure it is locked\"]": {"prompt": "Before selecting a destructive method for a hockey-puck padlock during authorized emergency access, what should the crew establish?", "choices": {"Rattle it to ensure it is locked": "Whether it is actually locked and how it is attached or shielded", "Try to turn it with a pipe wrench": "Whether the lock matches the building’s exterior paint", "Insert a key tool into the keyway": "Whether the tool operator can skip the size-up", "Pull on it with locking pliers": "Whether the lock must be cut regardless of its condition"}, "why": "Try before you pry. Inspect the actual lock and attachment and select a safe suitable approach."},
  "[\"From what are high-security padlock shackles made?\",\"Locksets\",\"Case-hardened steel\"]": {"prompt": "What material is used in the high-security padlock shackle example described in the course to improve cutting resistance?", "choices": {"Case-hardened steel": "Case-hardened steel", "Stainless steel with a brass core": "Soft unhardened aluminum", "Hardened aluminum alloy": "Unreinforced plastic", "Chrome-plated cast iron": "Untreated soft brass"}, "why": "The course describes case-hardened steel; actual high-security padlocks can use different alloys and protective designs."},
  "[\"In Skill Drill 15-16, how is the padlock held while cutting?\",\"Skill Drill 15-16 padlock\",\"A second firefighter secures it with locking pliers on a lanyard, rope, or webbing and pulls it under tension\"]": {"prompt": "During a supervised two-person rotary-saw padlock-removal evolution, why should the lock be controlled by an appropriate approved holding arrangement rather than held in a gloved hand near the blade?", "choices": {"A second firefighter secures it with locking pliers on a lanyard, rope, or webbing and pulls it under tension": "To stabilize the workpiece while keeping hands clear of the cutting area", "The operator holds it steady with a gloved hand": "To permit the assistant’s hand to contact the moving blade", "It is wedged against the hasp with a door wedge": "To substitute for eye and hearing protection", "It is left hanging completely free of any tension so that the saw blade is able to pass cleanly through the shackle": "To eliminate the need for an approved blade and guard"}, "why": "The saw and workpiece require controlled handling. Use the approved holding method and maintain clearance; do not place hands near a rotating blade."},
  "[\"In how many stages is through-the-lock entry performed?\",\"Through-the-lock entry\",\"Two\"]": {"prompt": "What distinguishes through-the-lock entry from the conventional gap-set-force approach?", "choices": {"Two": "It addresses the lock mechanism rather than primarily prying the door from its frame", "Three": "It always requires cutting a large opening in the door panel", "Four": "It is exclusively a hydraulic spreading technique", "One": "It uses a window ventilation hole as its defining step"}, "why": "Through-the-lock techniques focus on accessing and operating the locking mechanism. Conventional techniques generally apply mechanical leverage to the door."},
  "[\"Where are water damage mitigation devices increasingly found?\",\"Security bars and gates\",\"In coastal and other areas prone to flooding and heavy storms\"]": {"prompt": "At a building in a flood-prone or storm-prone area, which weather-protection device could obstruct a normal doorway?", "choices": {"In coastal and other areas prone to flooding and heavy storms": "A flood barrier or storm shutter across the opening", "In high-rise buildings with basement parking levels": "A smoke detector mounted inside the ceiling", "In commercial occupancies that store valuable stock": "A door closer fitted above an unobstructed doorway", "In buildings fitted with automatic sprinkler systems": "A portable extinguisher stored in a separate cabinet"}, "why": "Weather-protection devices can obstruct access. Size up their attachment and the availability of alternate routes."},
  "[\"In Skill Drill 15-6, what shape is the gap that is exposed?\",\"Skill Drill 15-6 adze inward\",\"Triangular\"]": {"prompt": "During a compatible inward-swinging door evolution, what is the purpose of using a wedge or axe head after creating a gap with the Halligan adze?", "choices": {"Triangular": "Retain the space so the next tool engagement can be made", "Rectangular": "Force the door to relock before the next step", "Circular": "Remove the need to assess the frame", "Oval": "Replace the blade guard of a rotary saw"}, "why": "Capturing the gap helps preserve working clearance for subsequent engagement. Use the instructed method with coordinated crew communication."},
  "[\"What are the advantages of the rectangle box cut?\",\"Rotary saw entry\",\"Its simplicity, and that almost any overhead door can be opened for almost its entire width to shoulder or head height\"]": {"prompt": "What is a common advantage and trade-off of a rectangular box cut on a compatible overhead door?", "choices": {"Its simplicity, and that almost any overhead door can be opened for almost its entire width to shoulder or head height": "A relatively large opening, but more cutting time", "Its speed, since it requires fewer cuts than any other method": "A very small opening created with the fewest possible cuts", "That the cut portion can be swung back into place afterward": "A hinged flap that is always reusable without further assessment", "That it works equally well on rolling steel doors, on sectional doors, and on tilt-up doors of almost any gauge of metal": "A non-destructive method compatible with every overhead-door design"}, "why": "The box-cut approach can create a large access opening; additional cutting can take time. Assess door construction and egress."},
  "[\"Where is single-pane annealed glass used?\",\"Types of glass\",\"In residential windows and small commercial windows\"]": {"prompt": "Where may ordinary single-pane annealed window glass still be encountered?", "choices": {"In residential windows and small commercial windows": "Some older residential and small commercial windows", "In modern storefront windows and doors": "Every modern automotive windshield", "In fire-rated doors fitted with a window": "All listed fire-rated glazing assemblies", "In automotive windshields and side windows": "Only in reinforced wired-glass fire doors"}, "why": "Annealed glass has been used in many ordinary windows. Modern codes, renovations and safety glazing requirements mean material cannot be inferred solely from occupancy."},
  "[\"What does a shielded hockey puck lock require?\",\"Locksets\",\"A rotary saw to cut\"]": {"prompt": "What is one reason specialized power tools may be considered for a shielded hockey-puck padlock?", "choices": {"A rotary saw to cut": "The shield and concealed shackle may prevent ordinary tools from reaching the securing hardware", "A pipe wrench to twist off": "The lock has an ordinary long exposed shackle with no shielding", "A pair of bolt cutters": "It always has a spring-operated sash latch", "A lock-pulling tool": "It can necessarily be removed by turning an ordinary door knob"}, "why": "Shielding and concealed hardware make tool selection more difficult. Evaluate alternative authorized entry and the actual lock configuration."},
  "[\"In Skill Drill 15-9, what is broken or stripped?\",\"Skill Drill 15-9 A tool\",\"The two screws holding the lockset together\"]": {"prompt": "When an authorized lock-pulling evolution removes the cylinder or lock component, why should the crew recheck the door before assuming entry is available?", "choices": {"The two screws holding the lockset together": "The latch and any additional locking points may still need to be released", "The threads on the cylinder barrel": "A removed cylinder always unlocks every latch on a door", "The set screw retaining the cylinder": "The lock body automatically retracts every deadbolt in the building", "The pins inside the lock cylinder": "The opening must become a ventilation opening regardless of command"}, "why": "Removing access hardware does not guarantee release of the door; confirm the remaining mechanism, other locks and access safety."},
  "[\"In Skill Drill 15-23, how is the tool moved?\",\"Skill Drill 15-23 vinyl windows\",\"Gently rocked back and forth from left to right in a progressively larger arc\"]": {"prompt": "During a less-destructive sash-lock entry drill on a compatible vinyl-frame hung window, what is the intended result of controlled prying?", "choices": {"Gently rocked back and forth from left to right in a progressively larger arc": "Release the two parts of the sash lock without unnecessarily breaking the glass", "Driven sharply upward with repeated blows from a hammer or a rubber mallet": "Break both panes of the glazing before assessing the lock", "Twisted like an axle to shear the lock screws": "Remove the entire window frame from the wall", "Pulled straight outward with steady tension": "Dislodge the building’s structural header"}, "why": "The compatible sash lock is the object of the operation, not unnecessary damage to the glazing or structure."},
  "[\"In Skill Drill 15-8, where is the large head of the tool placed?\",\"Skill Drill 15-8 bored lockset\",\"Behind the knob or lever\"]": {"prompt": "Which specialized tools are identified in the course for through-the-lock work on some key-in-knob bored locksets?", "choices": {"Behind the knob or lever": "S&D tool or Rex tool", "Above the cylinder keyway": "J tool or duckbill padlock breaker", "Beneath the collar of the deadbolt": "A roof hook or hydraulic cutter", "Over the strike plate on the frame": "An overhead-door cutting saw or piercing nozzle"}, "why": "The course identifies appropriate lock-pulling implements, with selection dependent on the particular hardware."},
  "[\"In Skill Drill 15-10, what is inserted into the strap when using a K tool?\",\"Skill Drill 15-10 mortise lock\",\"The adze of a Halligan\"]": {"prompt": "Which tool is designed to work as a lock-pulling attachment rather than as the main conventional prying bar?", "choices": {"The adze of a Halligan": "K tool", "The fork of a Halligan": "Roof hook", "The blade of a flat-head axe": "Sledgehammer", "The handle of a sledgehammer": "Hydraulic ram"}, "why": "The K tool is a specialized cylinder-pulling implement used in appropriate authorized through-the-lock training."},
  "[\"When is conventional forcible entry typically used?\",\"Conventional forcible entry\",\"Only during high-priority emergencies\"]": {"prompt": "Why is destructive conventional forcible entry commonly associated with high-priority incidents?", "choices": {"Only during high-priority emergencies": "It can provide rapid access but may significantly damage the door, lock and frame", "At every incident where a door is found locked": "It is always the least destructive option", "Only at low-priority calls where time is available": "It can only be used after a lock box is opened", "Only when through-the-lock methods have failed": "It is automatically required at every routine alarm regardless of size-up"}, "why": "Balance urgency and damage. Conventional entry may be warranted when rapid rescue or fire attack is needed; the officer selects the method."},
  "[\"What are the two stages of through-the-lock entry?\",\"Through-the-lock entry\",\"Removal of the cylinder, then direct manipulation of the latch\"]": {"prompt": "Which sequence describes the basic objective of authorized through-the-lock forcible entry?", "choices": {"Removal of the cylinder, then direct manipulation of the latch": "Gain access to the lock’s internal operating mechanism, then operate that mechanism to release the latch", "Gapping the door, then forcing it out of the frame": "Cut through the door panel, then remove the hinges", "Cutting the collar, then prying the lock housing off": "Gap the frame, then force the door using conventional leverage", "Breaking the glass, then reaching through to the latch": "Break the window, then remove the window sash"}, "why": "Through-the-lock seeks to bypass or remove the cylinder as appropriate and directly operate the lock mechanism, often limiting damage."},
  "[\"In Skill Drill 15-6, how is the gap created?\",\"Skill Drill 15-6 adze inward\",\"By rolling the tool vertically, up or down\"]": {"prompt": "In the course’s Halligan-adze inward-swinging door evolution, what is the purpose of the initial controlled tool rotation?", "choices": {"By rolling the tool vertically, up or down": "Create working clearance between the door and frame", "By pushing the tool horizontally toward the door": "Release the strike plate without engaging the seam", "By striking the fork with the flat of the axe": "Remove the door from its hinges prior to setting the tool", "By pulling the tool away from the door frame": "Immediately complete the final force stage"}, "why": "The initial motion develops clearance for the later set and force stages. Practice exact placement and movement on the specified prop."},
  "[\"How thick are the shackles on a high-security padlock?\",\"Locksets\",\"Thicker than a quarter inch in diameter\"]": {"prompt": "Which feature distinguishes many high-security exposed-shackle padlocks from ordinary models?", "choices": {"Thicker than a quarter inch in diameter": "A relatively thick hardened shackle designed to resist cutting", "Thinner than a quarter inch in diameter": "A thin unhardened shackle designed for easy cutting", "Exactly one inch in diameter": "A rubber shackle with no metallic reinforcement", "Half an inch in diameter at minimum": "A spring latchbolt within a mortise case"}, "why": "High-security models may use thicker, hardened shackles and additional protective features; the diameter and security rating vary."},
  "[\"In Skill Drill 15-10, how is the threaded cylinder removed?\",\"Skill Drill 15-10 mortise lock\",\"Rock the tool slowly from side to side to walk the cylinder out of its threads\"]": {"prompt": "Why is the design of a threaded mortise cylinder relevant to authorized through-the-lock entry?", "choices": {"Rock the tool slowly from side to side to walk the cylinder out of its threads": "Its threaded connection and retaining screw influence the appropriate tool and method", "Pull the tool straight out from the door in one motion": "It uses the same two-screw rear plate as every rim cylinder", "Spin the tool counter-clockwise through many rotations": "It is always integral to an electromagnetic lock", "Strike the lock-pulling tool downward repeatedly until the cylinder finally breaks free": "It is installed in a window sash track rather than door hardware"}, "why": "A threaded mortise cylinder differs mechanically from other lock designs. Select tools and training for the actual configuration."},
  "[\"What is a duckbill padlock breaker?\",\"Forcible entry tools\",\"A tool with a point inserted into a padlock shackle that gets larger as it is driven in\"]": {"prompt": "What is the intended firefighting use of a duckbill padlock breaker?", "choices": {"A tool with a point inserted into a padlock shackle that gets larger as it is driven in": "Breaking a compatible padlock during authorized forcible entry", "A tool fitted with a wedge that is used to pull the cylinder out of a mortise or rim lockset": "Retracting a conventional window sash with a crank", "A tool with a notched blade that trips a slam latch": "Removing a door closer from the top of its frame", "A tool with a bent rod that engages panic hardware": "Flowing water through a charged attack line"}, "why": "A duckbill tool is a specialized padlock-breaking implement. Use appropriate tools for the actual lock and approved training."},
  "[\"What is a wood-rabbeted frame?\",\"Door systems\",\"One with a thicker piece of lumber with a notch cut into the frame to act as the door stop\"]": {"prompt": "What feature distinguishes a wood-rabbeted door frame from one with a separate applied door stop?", "choices": {"One with a thicker piece of lumber with a notch cut into the frame to act as the door stop": "A shaped recess in the frame itself forms the stop", "One with a slender strip of lumber nailed to the middle portion of the frame as the door stop": "A separate thin strip is nailed onto the face of the frame", "One in which the stop is a separate aluminum extrusion": "A metal grille is suspended in front of the door", "One in which the frame is hollow and filled with concrete": "A glass sash forms the only stop"}, "why": "The rabbet is integral to the frame profile and is not a separately attached stop."},
  "[\"What wall should be avoided when breaching?\",\"Breaching walls\",\"A poured concrete wall\"]": {"prompt": "Which wall construction is described in the course as particularly difficult to breach and best avoided when a safer access route is available?", "choices": {"A poured concrete wall": "Reinforced poured concrete", "A masonry block wall": "A thin nonstructural gypsum partition", "A single-layer brick wall": "An open doorway with no barrier", "A metal stud wall": "A lightweight removable window screen"}, "why": "Poured concrete can be very difficult to breach. Assess structural loads, utilities, stability and incident command approval before any wall operation."},
  "[\"How is tempered glass best broken?\",\"Types of glass\",\"With a sharp pointed tool striking one of the corners, or a center punch in a vehicle\"]": {"prompt": "For an authorized glass-removal evolution involving confirmed fully tempered glass, which type of implement is commonly suited to initiating fracture?", "choices": {"With a sharp pointed tool striking one of the corners, or a center punch in a vehicle": "An appropriate sharp-pointed glass-breaking tool", "With a flat striking tool applied squarely to the center of the pane of glass": "A soft cloth with no rigid tool", "With a pike pole swung against the middle of the glass": "A hose wrench used as a fuel cap", "With a reciprocating saw cutting around the inner frame": "A saw blade intended only for wood framing"}, "why": "The course describes a sharp-pointed implement or suitable center punch. Confirm glazing type and use proper glass-removal procedures, PPE and coordination."},
  "[\"What is a wood-stopped door frame?\",\"Door systems\",\"One with a slender piece of lumber attached to the middle portion of the frame as a door stop\"]": {"prompt": "How is an applied wooden door stop constructed?", "choices": {"One with a slender piece of lumber attached to the middle portion of the frame as a door stop": "A separate narrow wood strip is attached to the frame", "One with a thicker piece of lumber that has a notch cut into the frame itself to act as the door stop": "It is an integral notch in the frame’s own profile", "One in which the door stop is formed by folding the frame material": "It is always a steel frame filled with grout", "One in which the stop is an aluminum piece bolted into place": "It consists of a hydraulic piston on the door face"}, "why": "An applied stop is an attached strip; a rabbeted stop is integral to the frame."},
  "[\"In Skill Drill 15-12, what retracts the latch of a rim lockset?\",\"Skill Drill 15-12 rim lockset\",\"A slotted screwdriver inserted into the hub and rotated\"]": {"prompt": "Which principle applies after successful cylinder removal during an authorized through-the-lock operation on a rim lock?", "choices": {"A slotted screwdriver inserted into the hub and rotated": "The appropriate exposed latch mechanism must still be operated to release the door", "A bent-end key tool hooked around the latch bolt": "The door always opens automatically once the cylinder is removed", "Needle-nose pliers gripping the operating spindle": "All rim locks have the identical exposed hub and tool size", "A shove knife worked into the door seam": "The cylinder’s removal guarantees that no other lock is engaged"}, "why": "Through-the-lock work involves obtaining access to the mechanism and then operating it. Actual hardware varies."},
  "[\"In Skill Drill 15-2, which tools may be grasped with both hands?\",\"Skill Drill 15-2 stutter-step\",\"An axe, a sledgehammer, or a Halligan\"]": {"prompt": "In the course’s stutter-step method for inward-swinging doors in wooden frames, which tool group consists of typical impact implements?", "choices": {"An axe, a sledgehammer, or a Halligan": "An axe, sledgehammer or Halligan", "A K tool, an S&D tool, or a Rex tool": "A key tool, scraper bar or shove knife", "A pike pole, a roof hook, or a shove knife": "A window crank, nozzle and hose clamp", "A rotary saw, bolt cutters, or a scraper bar": "A door closer, sash lock and strike plate"}, "why": "The technique uses an appropriate striking tool or Halligan as a battering ram when swing space is limited."},
  "[\"What is a padlock?\",\"Locksets\",\"A free-standing lock designed to be used with a chain or a hasp and a staple\"]": {"prompt": "What type of lock is a separate portable device commonly used with a chain or hasp?", "choices": {"A free-standing lock designed to be used with a chain or a hasp and a staple": "A padlock", "A lock fitted into a rectangular cavity cut into the edge of the door": "A recessed mortise lockset", "A lock mounted on the interior surface of a door": "A surface-mounted rim exit device", "A lock installed through two holes bored into a door": "A bored cylindrical door lockset"}, "why": "A padlock is a stand-alone locking device, unlike locksets installed in doors."},
  "[\"Where should a firefighter stand when breaking a window?\",\"Window systems\",\"On the upwind side, with hands higher than the breaking point\"]": {"prompt": "When wind conditions and the assigned glass-removal operation permit, which position helps reduce exposure to broken glass?", "choices": {"On the upwind side, with hands higher than the breaking point": "On the upwind side, keeping hands above the point of impact and clear of falling fragments", "On the downwind side, with hands below the breaking point": "Directly underneath falling glass", "Directly in front of the window, at arm's length": "Downwind with hands below the breaking point", "Beneath the window, reaching upward with the tool": "Immediately in front of the glass without PPE"}, "why": "The course identifies upwind positioning and keeping hands above the strike point. Coordinate with command and protect both crew and nearby occupants."},
  "[\"What is the easiest and quickest way to remove bars and gates?\",\"Security bars and gates\",\"Power tools\"]": {"prompt": "When a security gate is suitably accessible for a trained crew using the correct equipment, which tool category often provides an efficient way to remove the barrier?", "choices": {"Power tools": "Appropriate power tools", "Hand tools": "An ordinary hose nozzle", "A battering ram": "A non-locking door closer", "A lock-pulling tool": "A portable radio"}, "why": "Suitable power tools can reduce the time needed to remove barriers; evaluate the hardware and hazards before selecting the method."},
  "[\"In Skill Drill 15-5, when is the tool set?\",\"Skill Drill 15-5 fork inward\",\"When the fork tips have traveled through the seam and past the inner frame casing completely\"]": {"prompt": "Why must the Halligan firefighter confirm proper tool engagement before directing the final force stage on an inward-swinging metal-framed door?", "choices": {"When the fork tips have traveled through the seam and past the inner frame casing completely": "To obtain secure leverage and reduce the risk of the tool slipping", "When the fork tips of the Halligan first come to rest against the inner casing of the door frame": "To avoid using any crew communication", "When the bevel of the fork is flush with the door": "To eliminate the need for the gap stage", "When the axe firefighter stops striking the tool": "To guarantee that every metal frame will behave identically"}, "why": "Secure placement is necessary before applying leverage; the technique depends on the actual door and the assigned method."},
  "[\"What is a Rex tool?\",\"Forcible entry tools\",\"A 24-inch steel shaft with a large lock-pulling wedge welded onto one end\"]": {"prompt": "Which primary tool category includes the Rex tool?", "choices": {"A 24-inch steel shaft with a large lock-pulling wedge welded onto one end": "Lock-pulling tools", "A double-headed lock-puller whose small head pulls tubular deadbolts": "Rotary cutting saws", "A tool designed to fit between double doors equipped with panic bars": "Window glass center punches", "A small flat bar used for scraping paint and pulling wood trim": "Hydraulic rescue spreaders"}, "why": "Rex tools are used on compatible locksets as part of authorized through-the-lock entry; models and dimensions can differ."},
  "[\"In Skill Drill 15-14, through how many degrees is the J tool rotated?\",\"Skill Drill 15-14 J tool\",\"45 degrees\"]": {"prompt": "Which building hardware is the intended target of a J tool during a compatible double-door entry drill?", "choices": {"45 degrees": "A panic release mechanism", "90 degrees": "A window sash hinge", "180 degrees": "A threaded mortise-cylinder set screw", "25 degrees": "A padlock’s exposed shackle"}, "why": "The tool is used with compatible outward-swinging panic hardware. Exact motion and tool positioning are learned in supervised practice."},
  "[\"In Skill Drill 15-10, where is the tool aimed if the cylinder has a collar?\",\"Skill Drill 15-10 mortise lock\",\"Behind the collar\"]": {"prompt": "During an authorized through-the-lock operation on a mortise lock with protective hardware, why must the crew inspect the cylinder and its collar before selecting a tool?", "choices": {"Behind the collar": "Protective hardware may limit tool access and require a compatible method", "Over the top of the collar": "All collar designs have exactly the same dimensions", "Into the keyway itself": "The collar determines whether there is a nearby storm shutter", "At the edge of the door": "The cylinder’s design never affects the choice of tools"}, "why": "The specific lock construction determines whether a suitable lock-pulling tool can be engaged."},
  "[\"How is a stud wall finished?\",\"Walls\",\"By covering the studs with wood paneling, wood lath and plaster, or drywall\"]": {"prompt": "Which group contains common finishes applied over stud framing?", "choices": {"By covering the studs with wood paneling, wood lath and plaster, or drywall": "Wood paneling, lath and plaster, or drywall", "By filling the cavities between the studs with concrete and troweling the face": "Only poured concrete filling every stud space", "By laying a single layer of brick over the framing members": "Only metal overhead-door slats", "By spraying the framing with a fire-resistant coating": "Only tempered window glazing"}, "why": "Stud framing often has a covering such as drywall, plaster or paneling. Other finishes are possible."},
  "[\"Which odor investigation calls for aggressive forcible entry?\",\"Size-up and priority of entry\",\"One with an odor or monitor readings upon arrival\"]": {"prompt": "At an odor investigation with an alarming monitor reading or other confirmed hazardous condition, which action is most appropriate?", "choices": {"One with an odor or monitor readings upon arrival": "Report the finding promptly and let incident command determine urgency, protective actions and safe access", "One reported by a neighbor rather than the occupant": "Immediately force entry regardless of the nature of the hazard", "One where the building is unoccupied at the time": "Ignore the reading if nobody answers the door", "One that has been reported more than once that week": "Treat all odor investigations as routine lift assists"}, "why": "A confirmed hazard can increase urgency, but monitor results, ignition hazards, potential hazardous materials and the incident plan determine safe access."},
  "[\"How are security bars attached to masonry construction?\",\"Security bars and gates\",\"Installed directly into the masonry during construction, or added later with expandable masonry anchors\"]": {"prompt": "What are two possible attachment methods for security bars installed on a masonry wall?", "choices": {"Installed directly into the masonry during construction, or added later with expandable masonry anchors": "Embedded during construction or fastened afterward with suitable masonry anchors", "Fastened with large threaded screws or with lag bolts driven directly into the mortar joints of the wall": "Only adhesive tape and removable magnets", "Welded to steel plates that are bolted through the wall": "Only lag screws into a timber stud with no masonry connection", "Set into a channel cast into the face of the wall": "Only nails driven through window glazing"}, "why": "Masonry attachment methods vary and affect the selection of authorized tools and techniques."},
  "[\"In Skill Drill 15-24, what is the purpose of the inspection hole?\",\"Skill Drill 15-24 breaching a stud wall\",\"To verify conditions and that a full breach can be accomplished\"]": {"prompt": "Before enlarging a proposed opening in an authorized non-load-bearing stud-wall rescue breach, why should firefighters assess the cavity and the space beyond?", "choices": {"To verify conditions and that a full breach can be accomplished": "To identify concealed utilities, structural or other obstructions and whether an opening is feasible", "To let smoke vent out before the wall is opened up fully": "To assume the absence of a visible outlet means there are no hazards", "To check the spacing between the wall studs": "To remove the need for incident command coordination", "To confirm which side of the wall is load bearing": "To guarantee every stud can safely be removed"}, "why": "Assess potential utilities, stability and the conditions on both sides; the exact breach procedure requires supervised rescue training."},
  "[\"What is true of most hollow-core doors?\",\"Door systems\",\"They are usually not actually hollow\"]": {"prompt": "What may be found inside a typical hollow-core door between its exterior face panels?", "choices": {"They are usually not actually hollow": "A lightweight internal framework or filler", "They are always filled with a mineral material": "Only a solid reinforced steel plate", "They are rated to resist fire for one hour": "A solid slab of poured concrete in every case", "They are only found on exterior openings": "A fully glazed window with no core"}, "why": "Hollow-core refers to a lightweight construction; it may contain air spaces, honeycomb or other filler."},
  "[\"What are the two types of water damage mitigation device?\",\"Security bars and gates\",\"Storm shutters and flood barriers\"]": {"prompt": "Which pair of building protection devices may also obstruct access during a storm-related firefighting emergency?", "choices": {"Storm shutters and flood barriers": "Storm shutters and flood barriers", "Storm shutters and security gates": "Door closers and sprinkler deflectors", "Flood barriers and sump covers": "Smoke detectors and alarm pull stations", "Sandbag walls and flood barriers": "Hose clamps and hydrant caps"}, "why": "Shutters protect openings from weather and debris; flood barriers help reduce water entry. These are two examples, not every possible water damage mitigation device."},
  "[\"How are walls classified?\",\"Walls\",\"As load bearing or non-load bearing\"]": {"prompt": "When classifying a wall according to whether it supports building loads, which two categories are relevant?", "choices": {"As load bearing or non-load bearing": "Load bearing and non-load bearing", "As interior or fire rated": "Masonry and composite only", "As masonry or composite": "Interior and fire rated", "As structural or decorative": "Painted and unpainted"}, "why": "The classification refers to whether the wall carries structural loads. Other categories describe material or fire performance."},
  "[\"When is a hollow metal door frame filled with concrete?\",\"Door systems\",\"When it is set in an exterior or load-bearing wall\"]": {"prompt": "Why should firefighters consider whether a hollow metal door frame is grout-filled or unfilled during forcible-entry size-up?", "choices": {"When it is set in an exterior or load-bearing wall": "Its construction and anchors affect how it responds to force", "When it is set in an interior partition wall": "All exterior frames are required to be grout-filled", "When the door it carries is fire rated": "Every fire-rated frame is necessarily filled with concrete", "When the building is more than three stories tall": "Grout determines whether the lock is electronic"}, "why": "Frames can be grouted in some masonry openings, but grouting is not universally required. Inspect the construction and anticipate its strength."},
  "[\"What is an entry lockset?\",\"Locksets\",\"A lockset with a keyed cylinder\"]": {"prompt": "Which door hardware function is intended to restrict outside access using a conventional key-operated cylinder?", "choices": {"A lockset with a keyed cylinder": "Entry lockset", "A lockset operated by depressing a button": "Passage lockset", "A lockset with no mechanism to prevent opening": "Non-locking door closer", "A lockset mounted on the interior face of the door": "Ordinary window sash hinge"}, "why": "A keyed entry lockset provides authorized access. Privacy and passage functions typically differ."},
  "[\"What does a shove knife do?\",\"Forcible entry tools\",\"Trips the latch of outward-swinging doors\"]": {"prompt": "Which locking element can a shove knife be used with when the door and latch configuration are compatible?", "choices": {"Trips the latch of outward-swinging doors": "A spring slam latch", "Pulls the cylinder from a mortise lockset": "A concealed padlock shackle", "Cuts the shackle of a standard padlock": "A fixed extended deadbolt", "Pries a sash lock apart on a hung window": "A hydraulic door closer piston"}, "why": "The tool is intended for a suitable outward-swinging spring-latch door; other latch features may prevent its use."},
  "[\"Why are bored locksets relatively easy to defeat?\",\"Through-the-lock entry\",\"The cylinder is housed in the knob or lever\"]": {"prompt": "What factor makes some key-in-knob bored locksets suitable for specialized through-the-lock tools?", "choices": {"The cylinder is housed in the knob or lever": "The cylinder is integrated into the knob or lever assembly", "The cylinder is protected only by a thin collar": "Every bore is filled with reinforced masonry", "The latch can be reached directly through the seam": "The cylinder is always mounted inside the wall", "The two screws holding it are accessible outside": "They have no latch mechanism"}, "why": "Some knob and lever configurations permit access to the lock mechanism with the proper tool; security features and designs vary."},
  "[\"In Skill Drill 15-14, where is the front of the J tool inserted?\",\"Skill Drill 15-14 J tool\",\"Into the gap just above the panic hardware\"]": {"prompt": "Which door hardware is the J tool designed to operate in the course’s authorized entry evolution?", "choices": {"Into the gap just above the panic hardware": "Compatible panic hardware on an outward-swinging door set", "Into the keyway of the rim cylinder": "A window crank on a casement sash", "Between the door and the floor threshold": "A threaded screw holding a hinge leaf", "Behind the collar of the mortise cylinder": "The hidden shackle of a padlock"}, "why": "A J tool is intended for certain exit-hardware configurations. Use only as trained for an authorized emergency assignment."},
  "[\"In Skill Drill 15-16, what happens after both sides are cut?\",\"Skill Drill 15-16 padlock\",\"The padlock drops from the lock body\"]": {"prompt": "When a standard padlock is the barrier to authorized emergency access, what is the intended end result of a successful removal evolution?", "choices": {"The padlock drops from the lock body": "The securing connection is released so the gate or opening can be accessed", "The lock body must be pried off the hasp": "The door is permanently obstructed by the lock body", "The shackle must be twisted free with pliers": "The lock re-engages and prevents access", "The hasp must then be cut at its anchor": "The gate is made less stable without releasing its connection"}, "why": "Confirm the barrier is released and resulting access is safe. Padlock designs and appropriate methods differ."},
  "[\"In Skill Drill 15-8, how is the knob loosened?\",\"Skill Drill 15-8 bored lockset\",\"Rock the tool slowly from side to side\"]": {"prompt": "In the course’s through-the-lock example of a key-in-knob bored lockset, what must be identified before using a specialized puller?", "choices": {"Rock the tool slowly from side to side": "The handle and cylinder configuration and which tool fits it", "Strike the tool sharply with a flat-head axe": "The window sash lock on the other side of the building", "Twist the tool like an axle in the keyway": "The door color with no hardware inspection", "Pull the tool straight out in one motion": "The assumption that every door has the same lockset"}, "why": "Tool selection depends on the lock design. Exact removal movements must be practiced on the training prop."},
  "[\"When should forcible entry be used on laminated glass?\",\"Types of glass\",\"Only when other options are not available\"]": {"prompt": "Why might a crew choose another safe and timely entry point instead of attempting to open a laminated-glass window?", "choices": {"Only when other options are not available": "The bonded glass may remain together after cracking, making a usable opening harder to create", "As the first choice, because it fails predictably": "It always fragments immediately into loose small pellets", "Only when a reciprocating saw is on hand": "It is never used in windows", "Only at low-priority, non-fire incidents": "It has no interlayer and cannot crack"}, "why": "Laminated glazing uses an interlayer that helps retain broken pieces and may resist access. Assess urgency and alternatives."},
  "[\"In Skill Drill 15-7, where are the tips of the tool placed?\",\"Skill Drill 15-7 hydraulic\",\"Into the seam between the door and the door stop, just above or below the lockset\"]": {"prompt": "Which door configuration is specifically identified as a design application for hydraulic door-spreading tools in the course?", "choices": {"Into the seam between the door and the door stop, just above or below the lockset": "An inward-swinging door in a metal frame", "Into the seam between the door and the door frame on the hinge side of the opening": "A revolving glass door with a central pivot", "Against the face of the door directly over the deadbolt": "A rolling overhead door that must be cut across its slats", "Between the strike plate and the door frame casing": "A fixed masonry glass-block wall"}, "why": "The course identifies inward-swinging metal-framed doors as a typical application. Tool suitability and placement vary by model and construction."},
  "[\"In Skill Drill 15-3, what does the axe firefighter strike?\",\"Skill Drill 15-3 fork outward\",\"The adze of the Halligan\"]": {"prompt": "What is the striking firefighter’s role in a two-person Halligan gap-set-force evolution?", "choices": {"The adze of the Halligan": "Deliver controlled strikes to the designated tool surface when directed by the Halligan operator", "The fork of the Halligan": "Strike the tool continuously after a stop command", "The shaft of the Halligan": "Apply force to the glazing instead of coordinating with the tool operator", "The pick of the Halligan": "Stand where the Halligan operator cannot communicate with them"}, "why": "The crew coordinates tool engagement using clear commands, with both members following the approved technique."},
  "[\"In Skill Drill 15-18, what is the third cut?\",\"Skill Drill 15-18 triangle cut\",\"Connecting the two cuts at the top\"]": {"prompt": "Which priority is particularly important if a triangular overhead-door cut will be used as the route for a hoseline?", "choices": {"Connecting the two cuts at the top": "Assess whether the opening offers adequate egress and avoids obstructing hose movement", "Connecting the two cuts at the bottom": "Assume the hose cannot interfere with later door movement", "A vertical cut down the center of the triangle": "Choose the smallest opening regardless of crew access", "A horizontal cut at shoulder height": "Ignore alternative entry points once the saw has started"}, "why": "The triangle opening can be relatively small and may complicate moving the door with a line through it. Assess and coordinate access."},
  "[\"In Skill Drill 15-11, what size screwdriver is driven into a security collar's keyway?\",\"Skill Drill 15-11 pliers\",\"A 1/4- or 5/16-inch flat-head screwdriver\"]": {"prompt": "Why can protective collars on threaded mortise cylinders complicate authorized through-the-lock work?", "choices": {"A 1/4- or 5/16-inch flat-head screwdriver": "They may obstruct normal access to the cylinder and require a compatible tool or alternative method", "A 1/2- or 5/8-inch flat-head screwdriver": "They guarantee that any tool grips the cylinder securely", "A 1/8-inch flat-head screwdriver": "They remove the need to identify the lock type", "A Phillips-head screwdriver of any size": "They automatically unlock the door when touched"}, "why": "Identify the collar and lock design; select an approved approach and tool suited to the hardware."},
  "[\"At what angle does the Halligan firefighter approach an inward-swinging door with the fork?\",\"Conventional forcible entry\",\"45 degrees\"]": {"prompt": "In the course’s specific inward-swinging metal-frame Halligan-fork evolution, at what approximate initial angle is the tool presented to the doorway?", "choices": {"45 degrees": "45 degrees", "90 degrees": "Parallel to the door face", "Parallel to the door": "15 degrees", "15 degrees": "180 degrees"}, "why": "The course describes an initial 45-degree approach for this particular fork technique. Exact engagement is practiced with an instructor and may vary with hardware."},
  "[\"How are security bars attached to stud walls?\",\"Security bars and gates\",\"With threaded screws or lag bolts\"]": {"prompt": "What type of fastener may attach security bars to wood studs?", "choices": {"With threaded screws or lag bolts": "Threaded screws or lag bolts", "With expandable masonry anchors": "Only masonry mortar joints", "By welding to an embedded steel plate": "Only glazing adhesive", "By setting them into the mortar joints": "Only rivets through a glass pane"}, "why": "Threaded fasteners are common in wood framing. Other attachments may exist, so inspect the actual construction."},
  "[\"How far can a Hydra-Ram spread?\",\"Conventional forcible entry\",\"Up to 4 inches\"]": {"prompt": "What is the maximum nominal spread of the original Hydra-Ram I model described in forcible-entry training?", "choices": {"Up to 4 inches": "4 inches", "Up to 8 inches": "8 inches", "Up to 2 inches": "2 inches", "Up to 12 inches": "12 inches"}, "why": "The original Hydra-Ram I is rated for a 4-inch opening; the Hydra-Ram II has a different rating. Always check the model and its instructions."},
  "[\"In Skill Drill 15-23, which tools are inserted between the sashes?\",\"Skill Drill 15-23 vinyl windows\",\"The small head of an S&D tool, the adze of a Halligan, or an A tool\"]": {"prompt": "Which prying tool is identified in the course as one option for an authorized compatible vinyl-frame hung-window evolution?", "choices": {"The small head of an S&D tool, the adze of a Halligan, or an A tool": "A Halligan", "A flat scraper bar, or else a slender flat-head screwdriver": "A hose pinch clamp", "A shove knife or a bent-end key tool": "A hydrant wrench used as a nozzle", "A door wedge or an aluminum force wedge": "A sprinkler head wrench used without assessing the window"}, "why": "The outline identifies a Halligan for certain vinyl-frame sash-lock configurations. Other implements and exact placement vary."},
  "[\"How do windows compare with doors for forcible entry?\",\"Window systems\",\"They are easier to force, but more difficult to secure at the conclusion of an emergency\"]": {"prompt": "What is a possible trade-off when choosing a window rather than a door for emergency access?", "choices": {"They are easier to force, but more difficult to secure at the conclusion of an emergency": "It may be easier to open but harder to re-secure afterward, especially if glazing is broken", "They are considerably harder to force, but they are much easier to secure again afterward": "Every window is more secure than every door", "They are both easier to force and easier to secure": "Glass cannot cause injury when broken", "They are both harder to force and harder to secure": "Windows can never serve as an emergency entry route"}, "why": "Ease of entry depends on construction. Broken glass, flow paths and restoring building security are important considerations."},
  "[\"What is true of most electrically activated locksets?\",\"Locksets\",\"They usually fall into one of the other lockset categories and can be removed the same way\"]": {"prompt": "What is an important consideration when sizing up an electrically activated door lock?", "choices": {"They usually fall into one of the other lockset categories and can be removed the same way": "It may use familiar mechanical lock hardware, but its power and access-control behavior must also be considered", "They require a specialized electronic bypass tool to defeat, carried only by the truck company": "Cutting power always unlocks every electrically operated door", "They cannot be forced at all once power has been lost": "All electronic locks are mechanically identical", "They are always mounted on the exterior face of the door": "Every electronic lock can be opened with a single ordinary key tool"}, "why": "Electronic activation can coexist with bored, mortise or rim hardware. Electric locks differ in fail-safe or fail-secure operation; egress depends on the installation."},
  "[\"In Skill Drill 15-13, what motion pushes the latch back?\",\"Skill Drill 15-13 shove knife\",\"A side-to-side scooping motion, while maintaining tension\"]": {"prompt": "Why will a shove knife not reliably open a door with a fixed extended deadbolt?", "choices": {"A side-to-side scooping motion, while maintaining tension": "The tool is intended for compatible spring latches, not a fixed deadbolt", "A single sharp upward pull on the handle of the tool": "The tool cuts through any type of steel", "A twisting motion like turning an axle": "All deadbolts are made of glass", "A series of short taps with a rubber mallet": "The tool is a hydraulic door spreader"}, "why": "A spring latch can retract under appropriate circumstances; an extended deadbolt is a distinct mechanism. Select a compatible authorized technique."},
  "[\"How are bars attached to a wood wall attacked with hand tools?\",\"Security bars and gates\",\"Use a flat-head axe or sledgehammer to drive the pick of the Halligan into the wood\"]": {"prompt": "If security bars are mounted to a wood stud wall rather than embedded in masonry, what should the crew consider when sizing up authorized forcible entry?", "choices": {"Use a flat-head axe or sledgehammer to drive the pick of the Halligan into the wood": "The fasteners and the wood supporting the anchors", "Use a pair of bolt cutters on each of the threaded screws or lag bolts in turn": "Only the thickness of concrete mortar around the bars", "Use a pike pole to lever the bars away from the wall": "Only the glass color in the adjacent window", "Use a scraper bar to lift the trim and expose the bolts": "The assumption that all bars are welded to structural steel"}, "why": "Attachment to wood may differ from masonry methods. Identify the anchors and choose the approved tools."},
  "[\"In Skill Drill 15-4, when is the door gapped?\",\"Skill Drill 15-4 adze outward\",\"When the tip of the adze rests on the door stop\"]": {"prompt": "Why might a crew select the Halligan adze instead of its fork when gapping a compatible outward-swinging metal-framed door?", "choices": {"When the tip of the adze rests on the door stop": "A narrow seam or limited swing space can favor the slimmer adze", "When the adze has passed completely through the seam": "The adze is a hydraulic piston", "When the door has moved an inch within its frame": "The fork is designed only for window locks", "When the shaft has reached a 90-degree angle": "The adze removes the need for controlled tool engagement"}, "why": "The adze may fit where the fork cannot be engaged. Use the supervised door-specific method."},
  "[\"In Skill Drill 15-18, how is the cut portion removed?\",\"Skill Drill 15-18 triangle cut\",\"Push it inward at the top to drop it out, then kick it inward into the building\"]": {"prompt": "After a cutting evolution creates an opening in an overhead door, what must the crew verify before using it for entry or egress?", "choices": {"Push it inward at the top to drop it out, then kick it inward into the building": "The opening is usable and free of unstable or dangerous obstructions", "Pull it outward with a Halligan or roof hook": "The cut panel can fall into the access route without assessment", "Lift the cut portion clear of the opening and set it down to one side of the door": "The opening size alone makes it safe", "Let it fall outward onto the ground below": "The crew no longer needs to communicate with command"}, "why": "Check sharp edges, loose or unstable sections and changing incident conditions. The exact panel removal method depends on construction and technique."},
  "[\"What is exposed when a bored lockset knob is removed?\",\"Through-the-lock entry\",\"The operating spindle that connects the latch mechanism\"]": {"prompt": "In the course’s bored-lockset entry example, what connection is exposed after the handle assembly is removed?", "choices": {"The operating spindle that connects the latch mechanism": "The spindle linking the handle and latch mechanism", "The threaded barrel of the keyed cylinder": "The door hinge pin connecting its leaves", "The back plate mounted on the inside of the door": "The wall anchor securing a window bar", "The set screw that retains the lock housing": "The bottom rail of the overhead door"}, "why": "In this common bored-lock design the spindle transfers motion to the latch. Other configurations may differ."},
  "[\"In Skill Drill 15-17, what should fall from the attachment hardware?\",\"Skill Drill 15-17 hockey puck\",\"Both the lock body and the shackle\"]": {"prompt": "When a trained crew assesses a shielded hockey-puck lock, what feature complicates access to its shackle?", "choices": {"Both the lock body and the shackle": "The shackle sits behind or within the lock body and may be further shielded", "The shackle alone, leaving the body in place": "The shackle is always a long exposed cable", "The lock body alone, leaving the shackle": "The shackle is designed to separate without any force", "The shield surrounding the lock": "The shield guarantees that it can be opened with bare hands"}, "why": "The lock’s protective construction affects tool selection. Use approved methods and PPE for the specific barrier."},
  "[\"Which incident calls for immediate and more aggressive forcible entry?\",\"Size-up and priority of entry\",\"A working fire\"]": {"prompt": "Which of these reported and confirmed conditions generally calls for an urgent forcible-entry assignment?", "choices": {"A working fire": "An active working structure fire requiring access", "A fire alarm with no sign or odor of fire or smoke": "A routine lift assist for a stable patient", "An odor investigation with no odor on arrival": "A nonurgent access request with no signs of danger", "An EMS call for a lift-assist only": "A routine inspection of an unoccupied unlocked structure"}, "why": "Fire and immediate rescue needs may justify rapid, more destructive access. The officer directs the operation based on size-up and safety."},
  "[\"In Skill Drill 15-12, what shape is the latch mechanism of a rim lockset?\",\"Skill Drill 15-12 rim lockset\",\"A small cross-shaped receptacle into which the tail of the cylinder fits\"]": {"prompt": "Which difference is important when selecting authorized through-the-lock tools for a rim cylinder instead of a threaded mortise cylinder?", "choices": {"A small cross-shaped receptacle into which the tail of the cylinder fits": "The rim cylinder is typically retained by a back plate and screws rather than threaded directly into the lock case", "A threaded barrel that the cylinder screws into": "Rim cylinders never have an exterior keyway", "A flat cam plate that is driven around by the operating spindle of the lockset": "Mortise cylinders are always part of a padlock", "A spring-loaded hub that turns with the knob": "Every rim lock uses an electromagnet with no moving hardware"}, "why": "Cylinder attachment determines tool suitability. The shape of the exposed latch mechanism varies by lock model."},
  "[\"What must be given to others when a rotary saw is in use?\",\"Rotary saw entry\",\"Plenty of room\"]": {"prompt": "Why must other personnel stay clear of a rotary saw’s working area while it operates?", "choices": {"Plenty of room": "To reduce exposure to the moving blade, flying material and uncontrolled tool motion", "A clear view of the cut": "To permit the blade to contact other tools safely", "A second set of hearing protection": "To remove the need for hearing and eye protection", "A charged hose line at the ready": "To eliminate the need to secure the saw blade before use"}, "why": "Maintain a safe working area, wear appropriate PPE and follow equipment and department procedures."},
  "[\"In Skill Drill 15-22, in which direction is the tool driven?\",\"Skill Drill 15-22 wood windows\",\"Upward\"]": {"prompt": "During a less-destructive window entry evolution on a compatible wood-frame hung window, which hardware is the usual focus of the access attempt?", "choices": {"Upward": "The sash lock that secures the moving window", "Downward": "The overhead door track", "Sideways, toward the lock": "The door’s hydraulic closer", "Inward, toward the glass": "The revolving door’s pivot mechanism"}, "why": "The sash lock holds the window closed; specific release methods depend on its construction and training."},
  "[\"When might security bars and gates not be seen?\",\"Security bars and gates\",\"They may or may not be visible during the initial 360\"]": {"prompt": "Why should crews continue to look for security bars and gates after completing an initial exterior size-up?", "choices": {"They may or may not be visible during the initial 360": "Some barriers may be concealed or not visible from the original vantage point", "They are never visible until the door is forced": "All barriers are always apparent from the street", "They are only visible from inside the structure": "Security gates are never present on occupied buildings", "They are always concealed behind storm shutters": "A completed size-up eliminates later hazards"}, "why": "Barriers can impede both access and emergency exit. Report newly identified obstacles and reassess."},
  "[\"What is true of masonry walls?\",\"Walls\",\"They are usually load bearing, but they can be non-load bearing\"]": {"prompt": "What should firefighters determine about a masonry wall before assuming that breaching it will not affect the building’s structural stability?", "choices": {"They are usually load bearing, but they can be non-load bearing": "Whether the wall is load bearing and what it supports", "They are always load bearing without exception": "Whether the wall is painted", "They are always non-load bearing and act as a facade": "Whether the brick is a particular color", "They are load bearing only when more than two stories": "Whether the building displays a street number"}, "why": "Masonry can be structural or nonstructural. Do not infer load-bearing capacity from material alone; assess construction and follow command."},
  "[\"From what are residential garage overhead doors made?\",\"Door systems\",\"Wood, fiberglass, or light-gauge sheet metal\"]": {"prompt": "Which group contains materials commonly found in residential overhead garage doors?", "choices": {"Wood, fiberglass, or light-gauge sheet metal": "Wood, fiberglass and light-gauge sheet metal", "Heavy-gauge steel in every case": "Only reinforced masonry blocks", "Tempered glass in an aluminum frame": "Only heavy structural concrete panels", "Solid wood panels with a metal cladding": "Only the same steel used in a fire-rated stairwell frame"}, "why": "Residential overhead doors come in several materials and configurations; evaluate the actual door rather than treating every material as identical."},
  "[\"How are single- and double-hung windows secured?\",\"Types of windows\",\"By one or two sash locks\"]": {"prompt": "Which hardware usually secures the movable sash of a conventional single-hung or double-hung window when closed?", "choices": {"By one or two sash locks": "A sash lock", "By a crank mechanism at the corner": "A door hinge pin", "By a bar or dowel placed in the track": "A panic exit device", "By a keyed cylinder in the lower sash": "A tubular door deadbolt"}, "why": "These windows commonly use one or more sash locks. Other hardware varies with product design."},
  "[\"What are the two most common mortise locksets firefighters encounter?\",\"Locksets\",\"Standard mortise locksets and Adams Rite mortise locksets\"]": {"prompt": "Which pair illustrates mortise lock designs discussed in this course?", "choices": {"Standard mortise locksets and Adams Rite mortise locksets": "Conventional mortise and Adams Rite mortise styles", "Key-in-knob locksets and tubular deadbolt locksets": "Key-in-knob and tubular bored deadbolt styles", "Rim locksets and electromagnetic locksets": "Hockey-puck and standard freestanding padlocks", "Standard padlocks and hockey puck padlocks": "Window sash lock and garage door track latch"}, "why": "The course discusses standard and Adams Rite mortise styles; local prevalence is not universal."},
  "[\"What is distinctive about the Securitech Trident lockset?\",\"Locksets\",\"Three latches operated by a single push bar\"]": {"prompt": "Why may a multi-point commercial exit lock, such as the Trident system, require a different entry approach than a conventional single-point latch?", "choices": {"Three latches operated by a single push bar": "Multiple locking points secure the door and may be released together by an exit control", "Two cylinders that must both be turned at once": "The hardware cannot be attached to an outward-swinging door", "A hidden shackle within the body of the lock": "The lock never engages a door frame", "An electromagnet that holds the door closed": "It has no mechanical locking components"}, "why": "Multi-point exit hardware may use several bolts or latches with a single-action egress release. Exact bolt counts and configurations vary by model."},
  "[\"In Skill Drill 15-22, what must be taken care to avoid?\",\"Skill Drill 15-22 wood windows\",\"Striking the glass with the hammer\"]": {"prompt": "If the incident plan calls for opening a wood-frame window without breaking its glass, what should the crew avoid during the sash-lock evolution?", "choices": {"Striking the glass with the hammer": "Unintentionally striking or shattering the glazing", "Bending the sash frame out of square": "Inspecting the sash-lock design", "Scratching the paint on the window frame": "Using eye and hand protection", "Driving the tool past the sash lock": "Evaluating an alternate unlocked opening"}, "why": "Avoiding unnecessary glass breakage helps reduce laceration risk and property damage. The degree of urgency guides the operation."},
  "[\"What are the three key tools?\",\"Forcible entry tools\",\"A quarter-inch slotted screwdriver, needle-nose pliers, and a bent-end key tool\"]": {"prompt": "Which set of small implements is associated with manipulating exposed lock mechanisms during authorized through-the-lock training?", "choices": {"A quarter-inch slotted screwdriver, needle-nose pliers, and a bent-end key tool": "A slotted screwdriver, needle-nose pliers and a bent-end key tool", "A slotted screwdriver, a pair of locking pliers, and a flat scraper bar": "A roof hook, sledgehammer and hose clamp", "A bent-end key tool, a shove knife, and a J tool": "A ladder halyard, pike pole and wire brush", "Needle-nose pliers, slip-joint pliers, and a pipe wrench": "A rotary saw blade, nozzle and hydrant wrench"}, "why": "These small tools are commonly carried for appropriate lock mechanisms. Exact tool size depends on the hardware."},
  "[\"Which tools are the multiple-function tools?\",\"Forcible entry tools\",\"THE PIG and the Fire Maul\"]": {"prompt": "Which examples are classified in the course as purpose-designed combination striking and forcible-entry hand tools?", "choices": {"THE PIG and the Fire Maul": "THE PIG and the Fire Maul", "The Halligan and the Kelly tool": "A pair of ordinary needle-nose pliers and a wrench", "The K tool and the A tool": "A K tool and a bent-end key tool", "The rabbit tool and the Hydra-Ram": "A hose clamp and a nozzle spanner"}, "why": "The course groups these combination hand tools separately from primarily rotating and lock-pulling tools. Other tools can also serve multiple functions."},
  "[\"In Skill Drill 15-5, when is the gap created?\",\"Skill Drill 15-5 fork inward\",\"When the fork tips are resting on the door frame\"]": {"prompt": "Why does gap-set-force on an inward-swinging metal-framed door require adjustments compared with an outward-swinging door?", "choices": {"When the fork tips are resting on the door frame": "The position of the door stop and access to the seam differ", "When the fork tips are resting on the door stop": "The direction of door swing is irrelevant to the tool angle", "When the tool shaft reaches 90 degrees to the door": "A steel frame has no strike hardware", "When the door has cleared the strike plate": "An inward door cannot have a lockset"}, "why": "Door geometry determines how the prying tool is engaged. Practice the precise setup in supervised training."},
  "[\"How many firefighters does cutting a padlock with a rotary saw require?\",\"Rotary saw entry\",\"Two\"]": {"prompt": "In the course’s conventional two-person rotary-saw padlock-cutting evolution, how is staffing arranged?", "choices": {"Two": "Two firefighters work together", "One": "One firefighter works independently with no assistance", "Three": "Four firefighters operate the same saw simultaneously", "Four": "A separate crew is required to raise the door before any assessment"}, "why": "The course specifies a two-person team for this evolution. Use equipment-specific guidance and departmental procedures."},
  "[\"In Skill Drill 15-18, at what angle is the first cut made?\",\"Skill Drill 15-18 triangle cut\",\"45 degrees\"]": {"prompt": "Compared with a large rectangular opening, what is one disadvantage of a triangular cut in an overhead door?", "choices": {"45 degrees": "It generally leaves a smaller opening for access and hose movement", "90 degrees": "It necessarily removes the entire door from its track", "30 degrees": "It is only usable on solid wood pedestrian doors", "60 degrees": "It always requires more cutting than every rectangular cut"}, "why": "The triangle technique can be quick, but a smaller opening may make access or later door movement more difficult. Choose a method appropriate to the incident."},
  "[\"In Skill Drill 15-7, why must the tool not be struck with an axe or hammer?\",\"Skill Drill 15-7 hydraulic\",\"It may damage the unit\"]": {"prompt": "Why should a hydraulic forcible-entry tool be handled according to the manufacturer’s instructions instead of treated as an ordinary striking tool?", "choices": {"It may damage the unit": "Its hydraulic components can be damaged by misuse", "It may fire the spreading tips open": "Its hydraulic pressure eliminates all physical hazards", "It may drive the tool through the door panel": "It is intended to be struck with any heavy hammer", "It may bend the door frame out of alignment": "Its use requires no model-specific training"}, "why": "Hydraulic equipment is designed for a particular load and operating method. Follow approved procedures and inspect it after use."},
  "[\"What is the goal when forcing a window?\",\"Window systems\",\"To enter with minimal or no damage to the glass or frame\"]": {"prompt": "When a window must be forced to gain emergency access and conditions allow, which objective is appropriate?", "choices": {"To enter with minimal or no damage to the glass or frame": "Achieve usable access with as little unnecessary damage as practicable", "To create the largest possible opening for ventilation": "Always break every window on that side of the building", "To remove the entire sash from the window frame": "Make the largest possible ventilation opening regardless of the plan", "To avoid any contact between the tool and the glass": "Keep the opening obstructed after entry"}, "why": "Balance urgency, a safe usable opening, property damage and coordination with command. Glass and flow-path hazards matter."},
  "[\"Where is the door struck in the sledgehammer method?\",\"Conventional forcible entry\",\"On or just above the tubular deadbolt\"]": {"prompt": "In the course’s sledgehammer method for a wooden-frame inward-swinging door, which lock configuration is specifically discussed?", "choices": {"On or just above the tubular deadbolt": "A door fitted with a tubular deadbolt", "On or just below the doorknob": "A door that slides vertically on tracks", "At the center of the door panel": "A glass revolving door with no conventional lock", "Directly over the upper hinge": "A rolling-steel overhead door"}, "why": "The described striking method is for a specific wood-frame configuration; assess other door and lock types separately."},
  "[\"In Skill Drill 15-3, how is the door forced?\",\"Skill Drill 15-3 fork outward\",\"The Halligan firefighter pushes or pulls the tool horizontally away from the door\"]": {"prompt": "In the final force stage of a conventional gap-set-force evolution on a swinging door, what is the intended result?", "choices": {"The Halligan firefighter pushes or pulls the tool horizontally away from the door": "Move the door through its normal opening direction using controlled leverage", "The Halligan firefighter pushes the tool forcefully toward the door and into the opening": "Force the door in the direction its stop prevents", "The axe firefighter strikes the Halligan one final time": "Continue striking indefinitely without reassessing", "Both firefighters pull on the Halligan shaft together": "Bend the hinges before attempting any leverage"}, "why": "Conventional entry uses controlled force in the door’s opening direction. The crew adjusts the procedure to the specific door and tool placement."},
  "[\"Into what size hole is a rim lockset cylinder inserted?\",\"Locksets\",\"A 1-inch hole drilled through the door\"]": {"prompt": "Unlike a mortise lock whose case fits into a recess, where is a typical rim lock case positioned?", "choices": {"A 1-inch hole drilled through the door": "On the interior surface of the door", "A 2-inch hole drilled through the door": "Within a deep rectangular cavity in the door edge", "A half-inch hole drilled through the door": "Inside the exterior wall below the threshold", "A rectangular cavity cut into the door edge": "Within the door closer mechanism"}, "why": "Rim lock bodies mount on the door surface; cylinder installation dimensions depend on the model."},
  "[\"Why does the swinging door beside an overhead door matter?\",\"Door systems\",\"It is quicker to force than the overhead door\"]": {"prompt": "When both a secured commercial overhead door and a nearby pedestrian swinging door lead to the required area, why should the crew evaluate the pedestrian door first?", "choices": {"It is quicker to force than the overhead door": "It may provide faster and less destructive authorized access", "It is the only door the lock box key will open": "It must always be unlocked", "It is always left unlocked during business hours": "It automatically unlocks the overhead door", "It gives access to the overhead door's release": "It removes the need to evaluate the fire’s flow path"}, "why": "A nearby pedestrian access point may be easier to open. Verify access, urgency, hazards and the incident plan before deciding."},
  "[\"In Skill Drill 15-21, at what height is a slat grabbed?\",\"Skill Drill 15-21 slice and pull\",\"About chest or head height\"]": {"prompt": "Which characteristic of a rolling-steel overhead door makes a slat-removal technique possible on a compatible door?", "choices": {"About chest or head height": "The door is assembled from horizontal interlocking slats", "About knee height": "The door is a continuous slab of reinforced poured concrete", "At the very top of the door": "The door consists of one uninterrupted thick wooden panel", "As low to the ground as possible": "The door opens around a vertical pedestrian-door hinge"}, "why": "Slatted steel construction enables the course technique. The height and exact steps must be practiced with training equipment."},
  "[\"In Skill Drill 15-17, where does the first imaginary line run?\",\"Skill Drill 15-17 hockey puck\",\"From the keyway, straight across the lock body\"]": {"prompt": "Why is a hockey-puck-style padlock more difficult to access with tools intended for a conventional exposed shackle?", "choices": {"From the keyway, straight across the lock body": "Its shackle is concealed in the lock body", "Around the outer circumference of the lock body": "Its shackle always hangs freely below the lock", "From the shield, straight down to the hasp": "It has no locking mechanism of any kind", "Along the attachment hardware behind the lock": "It is made entirely of flexible rubber"}, "why": "The hidden shackle changes the accessible locking hardware and requires appropriate authorized tools and training."},
  "[\"In Skill Drill 15-6, what is done if the door is tight in its frame?\",\"Skill Drill 15-6 adze inward\",\"The axe firefighter strikes the Halligan to set the adze behind the door stop\"]": {"prompt": "When the Halligan adze is being engaged on an inward-swinging door in supervised training, what is the purpose of coordinated communication between the two firefighters?", "choices": {"The axe firefighter strikes the Halligan to set the adze behind the door stop": "Control striking and tool placement so the prying tool is properly engaged", "The Halligan firefighter switches over to using the fork end of the tool instead": "Continue striking regardless of the tool operator’s signal", "A hydraulic spreader is used in place of the Halligan": "Allow each firefighter to act independently without checking placement", "The crew moves to a different door or a window": "Ensure the tool is held away from the door opening throughout"}, "why": "The tool operator directs the striking partner through the engagement steps. Use the approved crew commands and procedures."},
  "[\"In Skill Drill 15-3, when is the gap set?\",\"Skill Drill 15-3 fork outward\",\"When the fork tips are resting on the door stop\"]": {"prompt": "What does the gap stage of gap-set-force accomplish before the prying tool is fully set?", "choices": {"When the fork tips are resting on the door stop": "Creates working space to engage the tool properly", "When the fork tips have passed completely through the seam": "Completes the entire forcible entry operation", "When the shaft reaches a 45-degree angle to the door": "Removes the need for crew communication", "When the door has moved a half inch in its frame": "Releases the building’s fire alarm system"}, "why": "The initial gap prepares the seam for controlled tool engagement; the set and force phases follow."},
  "[\"In Skill Drill 15-8, how is the knob removed?\",\"Skill Drill 15-8 bored lockset\",\"Pull up sharply\"]": {"prompt": "In an authorized through-the-lock evolution involving a conventional key-in-knob bored lockset, where is the keyed cylinder housed?", "choices": {"Pull up sharply": "Within the knob or lever assembly", "Push down firmly": "Inside the door’s hinge pin", "Rotate it counter-clockwise": "In the upper portion of the window sash", "Strike it with a hammer": "In the wall studs beside the door"}, "why": "Bored locksets may house the cylinder in the handle assembly. Exact removal techniques vary by model."},
  "[\"How is plate glass broken?\",\"Types of glass\",\"Easily, with a sharp object such as a Halligan, pick-head axe, or roof hook\"]": {"prompt": "What injury hazard is characteristic of broken older annealed plate glass?", "choices": {"Easily, with a sharp object such as a Halligan, pick-head axe, or roof hook": "Large sharp fragments capable of causing serious cuts", "Only with a spring-loaded center punch applied at one of the four corners": "Only harmless rounded pellets", "Only after a hole is cut with a reciprocating saw": "A guaranteed intact flexible sheet", "By striking the center of the pane with a sledgehammer": "No sharp material at all"}, "why": "Annealed plate glass can produce dangerous shards. Use required PPE, coordinate glass removal and avoid exposing people to falling glass."},
  "[\"How are awning and jalousie windows operated?\",\"Types of windows\",\"By a small wheel or crank\"]": {"prompt": "What operating control is commonly found on awning or jalousie windows with crank-operated hardware?", "choices": {"By a small wheel or crank": "A small hand crank or wheel", "By sliding the sash sideways in a track": "A vertical sliding counterweight", "By lifting the lower sash upward": "A hydraulic rescue ram", "By pushing the pane inward on a pivot": "A panic exit bar"}, "why": "These types often use a crank mechanism, although designs vary."},
  "[\"How is the cylinder of a tubular deadbolt protected?\",\"Locksets\",\"By a thick, angled collar protruding 2 inches from the door\"]": {"prompt": "On some tubular deadbolts, what external feature helps shield the cylinder against physical damage?", "choices": {"By a thick, angled collar protruding 2 inches from the door": "A protective metal collar", "By a steel escutcheon plate screwed over the keyway": "A window sash lock", "By a hardened pin set into the face of the cylinder": "A separate door hinge leaf", "By a spinning ring that turns when gripped with pliers": "A soft fabric gasket used for weather sealing"}, "why": "Some cylinders are protected by collars of different sizes and designs. Do not assume a universal protrusion dimension."},
  "[\"In Skill Drill 15-8, what retracts the latch?\",\"Skill Drill 15-8 bored lockset\",\"A flat-head screwdriver or needle-nose pliers turning the latch mechanism\"]": {"prompt": "In the course’s through-the-lock discussion of a bored lockset, which part links the handle or knob to the latch mechanism?", "choices": {"A flat-head screwdriver or needle-nose pliers turning the latch mechanism": "The operating spindle", "A bent-end key tool hooked in behind the angled latch bolt itself": "The door closer arm", "A shove knife inserted into the door seam": "The hinge pin", "Locking pliers gripping the exposed spindle": "The window sash"}, "why": "The operating spindle transfers movement of the handle or knob to the latch mechanism. The exact method of access varies with the hardware."},
  "[\"In Skill Drill 15-15, where is the blade first laid in?\",\"Skill Drill 15-15 cutting a latch\",\"Into the seam above the latch\"]": {"prompt": "What is an essential selection consideration when a rotary saw is used on compatible metal door hardware during authorized entry?", "choices": {"Into the seam above the latch": "A manufacturer-approved blade suited to the material", "Into the seam below the latch": "The same blade for every material regardless of approval", "Directly onto the face of the latch": "The smallest available blade even if incompatible", "Into the gap held open by the wedge": "A blade chosen only by the color of the door"}, "why": "Match the blade to the material and saw, and use appropriate PPE and training."},
  "[\"What must be checked before cutting with a rotary saw?\",\"Rotary saw entry\",\"That the blade and fuel cap are tight\"]": {"prompt": "Before using a fuel-powered rotary saw, which pair should be checked for secure installation?", "choices": {"That the blade and fuel cap are tight": "The saw blade and fuel cap", "That the blade is wetted to reduce dust": "The blade guard and an intentionally loose blade", "That the saw has been run for one full minute": "The carrying strap and removed fuel cap", "That the guard has been removed for clearance": "The exhaust outlet and an unapproved blade"}, "why": "Inspect the blade attachment, fuel cap, guard and other components according to manufacturer instructions; do not operate damaged equipment."},
  "[\"Why can the pins not be removed from exterior hinges?\",\"Rotary saw entry\",\"Exterior hinges are sealed\"]": {"prompt": "What feature may make a commercial outward-swinging door hinge unsuitable for simple pin removal?", "choices": {"Exterior hinges are sealed": "A sealed or non-removable pin design", "Exterior hinges are welded to the frame": "A fully removable loose pin", "Exterior hinges have no removable pin at all": "An unlocked conventional latch", "Exterior hinges are always concealed by trim": "A door closer mounted above the opening"}, "why": "Some exterior hinge designs resist pin removal. Inspect hardware rather than assuming every exterior hinge is sealed; hinge attack is not generally the first choice."},
  "[\"Which locking mechanisms are available on padlocks?\",\"Locksets\",\"Keyways, combination wheels, and combination dials\"]": {"prompt": "What visible feature is characteristic of a conventional exposed-shackle padlock, in contrast to a hockey-puck design?", "choices": {"Keyways, combination wheels, and combination dials": "A rounded U-shaped shackle extending from the lock body", "Keyways and electromagnets only": "A concealed straight bolt entirely inside a circular body", "Combination dials and electric strike mechanisms": "A door-mounted panic push bar", "Keyways, thumb-turns, and push bars": "A rectangular mortise case installed inside a door"}, "why": "A standard padlock commonly has a U-shaped external shackle; a hockey-puck style shields its shackle."},
  "[\"In Skill Drill 15-20, what is the first cut?\",\"Skill Drill 15-20 hinged cut\",\"A long vertical cut near one side, starting at head height and ending as low as you can reach\"]": {"prompt": "What distinguishes a rectangular hinged cut in an appropriate light-gauge overhead door from a simple triangle cut?", "choices": {"A long vertical cut near one side, starting at head height and ending as low as you can reach": "It creates a larger opening with a portion that can remain hinged", "A long horizontal cut made at shoulder height running straight across the full width of the door": "It is only suitable for solid poured concrete", "A 45-degree cut from knee height down toward the ground": "It produces a smaller opening than every triangle cut", "A short cut through the bottom rail of the door": "It eliminates all need to assess the door or supervise cutting"}, "why": "A hinged rectangular opening may aid egress when conditions and door construction allow. Exact sequencing is taught on a compatible drill prop."},
  "[\"In what three forms can glass blocks be used?\",\"Types of glass\",\"As windows, walls, or floors\"]": {"prompt": "Which building feature may be constructed from hollow glass blocks to admit light while providing a relatively secure barrier?", "choices": {"As windows, walls, or floors": "A basement window opening", "As windows, doors, or skylights": "A steel overhead door track", "As walls, ceilings, or partitions": "A masonry lintel designed as a solid steel beam", "As floors, stair treads, or railings": "A standard wooden roof rafter"}, "why": "Glass blocks may form window or wall assemblies and some specially designed floor systems; their construction and potential to break should be assessed."},
  "[\"What is a non-load-bearing brick wall?\",\"Walls\",\"A single layer of brick\"]": {"prompt": "Which description best distinguishes brick veneer from load-bearing structural brick masonry?", "choices": {"A single layer of brick": "The veneer is a facing supported by or attached to a separate structural wall", "Two layers of brick with a header row": "The veneer carries the entire building load regardless of construction", "Brick laid over a poured concrete core": "The veneer must consist of solid concrete poured into forms", "Brick reinforced with embedded rebar": "The veneer is always two or more structural brick wythes"}, "why": "Brick veneer is a cladding or facing rather than the primary load-bearing wall. Visual appearance alone cannot establish structural capacity."},
  "[\"In Skill Drill 15-13, where is the shove knife inserted?\",\"Skill Drill 15-13 shove knife\",\"Into the seam between the door and the door frame, above or below the visible slam latch\"]": {"prompt": "Which feature must an outward-swinging door have for a shove knife to be a potential authorized entry tool?", "choices": {"Into the seam between the door and the door frame, above or below the visible slam latch": "A compatible spring slam latch", "Into the keyway of the bored or mortise cylinder": "A fully extended deadbolt with no spring latch", "Between the two sashes in line with the sash lock": "A welded solid steel panel with no latch", "Under the bottom edge of the door, at the threshold, with the hook of the tool facing upward": "An overhead rolling curtain with no swinging door"}, "why": "A shove knife works with particular spring-latch configurations, not every lock. Compatibility and the approved entry assignment determine its use."},
  "[\"How is forcible entry usually accomplished on an overhead door?\",\"Door systems\",\"By cutting through the door\"]": {"prompt": "When an overhead door cannot be opened normally and no safer ordinary entrance is available, which equipment is commonly selected for an authorized cut-through entry?", "choices": {"By cutting through the door": "A rotary saw with a blade approved for the door material", "By prying the door out of its track": "An ordinary screwdriver used as a cutting blade", "By removing the locking mechanism with a lock-puller": "A hose clamp", "By collapsing the panels with a battering ram": "A soft rubber mallet used to cut the panel"}, "why": "Some overhead doors can be opened by appropriate cutting techniques. Evaluate alternative access, door construction, opening stability and safety before committing."},
  "[\"What is a scraper bar?\",\"Forcible entry tools\",\"A small tool, usually 9 to 10 inches long, for scraping paint and pulling wood trim and molding\"]": {"prompt": "In the fire service’s forcible-entry tool kit, what is a scraper bar commonly used for?", "choices": {"A small tool, usually 9 to 10 inches long, for scraping paint and pulling wood trim and molding": "Manipulating certain window sash locks", "A thin, flat steel blade with a notched hook cut into it, used for tripping the slam latches of doors": "Spreading a metal door frame hydraulically", "A bent metal rod used to engage panic hardware": "Cutting hardened steel with a powered blade", "A wedge used to hold a gap open at a door": "Hoisting a charged hose line"}, "why": "A scraper bar is a small flat hand tool that may be useful with some window latch designs. Specific dimensions vary."},
  "[\"What is cut when power tools are used on security bars?\",\"Security bars and gates\",\"The shackle of the padlock, or the attachment points\"]": {"prompt": "When sizing up a security gate for authorized forcible entry, which features should the crew examine to choose an appropriate power-tool approach?", "choices": {"The shackle of the padlock, or the attachment points": "The accessible locking hardware and attachment points", "The bars themselves at their midpoint": "The paint color of the bars", "The surrounding masonry around each anchor": "The height of the nearest unrelated window", "The hinges on the side of the gate": "The number of ceiling lights inside the building"}, "why": "Gate construction, accessible hardware and anchor points guide tool selection. Use appropriate PPE and equipment-specific training."},
  "[\"In Skill Drill 15-21, what is used to grab the cut slats?\",\"Skill Drill 15-21 slice and pull\",\"Locking pliers\"]": {"prompt": "In the course’s slice-and-pull technique, what type of overhead door construction is the intended target?", "choices": {"Locking pliers": "A rolling steel door composed of interlocking slats", "A Halligan fork": "A single solid masonry wall", "Slip-joint pliers": "A hinged pedestrian glass door", "A pair of bolt cutters": "A sectional wood door with no steel slats"}, "why": "The technique is designed for the slatted construction of rolling steel doors. Exact tool handling requires supervised practice."},
  "[\"What is forcible entry?\",\"Size-up and priority of entry\",\"Techniques used to gain entry into buildings, vehicles, aircraft, or other areas of confinement when normal means of entry are locked or blocked\"]": {"prompt": "What does forcible entry mean in fire service operations?", "choices": {"Techniques used to gain entry into buildings, vehicles, aircraft, or other areas of confinement when normal means of entry are locked or blocked": "Gaining authorized emergency access when the normal entry route is secured or obstructed", "The act of breaking out a window in order to ventilate a structure that is heavily charged with smoke, so that the conditions inside the building improve": "Opening windows solely to exhaust smoke", "The removal of debris from a doorway so that a hose line can be advanced inside": "Inspecting an already accessible building after an incident", "The search of a locked structure for victims once the main body of fire is out": "Removing equipment from apparatus before an assignment"}, "why": "Firefighters use access techniques appropriate to the obstruction and incident. Select tools and minimize unnecessary damage without delaying urgent rescue."},
  "[\"In Skill Drill 15-1, what is done if the structure is on fire once the door is forced?\",\"Skill Drill 15-1 sledgehammer\",\"Reach in with the head of the tool and pull the door shut on the tool shaft\"]": {"prompt": "After a door is forced at a structure fire but the attack crew is not ready to advance, why is controlling that opening important?", "choices": {"Reach in with the head of the tool and pull the door shut on the tool shaft": "It can limit unintended air entry and changes to the fire’s flow path", "Chock the door fully open so that the entry crew can get inside without any delay": "It guarantees the fire is extinguished", "Close the door completely and allow the latch to re-engage": "It eliminates the need to coordinate entry with command", "Advance immediately through the doorway without waiting": "It ensures that smoke can no longer leave any other opening"}, "why": "Opening a door is a ventilation action. Coordinate access and door control with suppression and incident command."},
  "[\"In Skill Drill 15-7, how are the spreading tips opened?\",\"Skill Drill 15-7 hydraulic\",\"By pumping the hand-pump of the Hydra-Ram, or operating the switch on the spreaders\"]": {"prompt": "What force does a hydraulic door-opening tool primarily apply in a compatible forcible-entry evolution?", "choices": {"By pumping the hand-pump of the Hydra-Ram, or operating the switch on the spreaders": "Controlled spreading force", "By striking the body of the tool repeatedly with a rubber mallet until they separate": "Rotating torque to a threaded cylinder", "By levering the tool downward against the door stop": "A high-speed cutting action", "By rolling the tool vertically within the seam": "A series of impact blows"}, "why": "Hydraulic spreading tools separate surfaces under hydraulic pressure; operate the specific model as trained."},
  "[\"In Skill Drill 15-1, what size head should the striking tool have?\",\"Skill Drill 15-1 sledgehammer\",\"An 8- to 12-pound head\"]": {"prompt": "Which tool category includes a sledgehammer used during a conventional forcible-entry training evolution?", "choices": {"An 8- to 12-pound head": "Striking tool", "A 4- to 6-pound head": "Lock-pulling tool", "A 14- to 16-pound head": "Hydraulic spreading tool", "A 2- to 3-pound head": "Rotating tool"}, "why": "A sledgehammer delivers impact force. The appropriate tool weight depends on the assigned technique and equipment."},
  "[\"In Skill Drill 15-3, when is the tool set?\",\"Skill Drill 15-3 fork outward\",\"When the fork tips have traveled past the door stop and through the seam completely\"]": {"prompt": "In the gap-set-force method for a metal-framed swinging door, what should the crew establish before applying the final prying force?", "choices": {"When the fork tips have traveled past the door stop and through the seam completely": "A stable engagement of the prying tool in the door opening", "When the fork tips of the Halligan first come to rest against the door stop": "An unrestrained saw blade resting on the door", "When the axe firefighter has struck the tool six times": "A fully detached door hinge before any tool engagement", "When the Halligan shaft is parallel with the door face": "An open window in a distant room regardless of conditions"}, "why": "The set phase establishes secure engagement before the final force phase. Practice the exact placement with an instructor on the appropriate door prop."},
  "[\"In how many ways may security bars and gates be attached to a building?\",\"Security bars and gates\",\"Three\"]": {"prompt": "Why should firefighters inspect how a security gate or window bar is attached before attempting authorized forcible entry?", "choices": {"Three": "Its attachment method affects which tool and entry technique will work", "Two": "All gates use identical mountings regardless of building type", "Four": "The frame material alone establishes the emergency priority", "Five": "An inspection eliminates the need for protective equipment"}, "why": "Attachment methods differ: some are embedded, some fastened and others movable. Size up the actual barrier to select effective tools."},
  "[\"In Skill Drill 15-15, how far below the lock is the wedge inserted?\",\"Skill Drill 15-15 cutting a latch\",\"1 foot or more below the lock, to allow room for the saw\"]": {"prompt": "During an authorized rotary-saw latch-cutting evolution, what is the main purpose of a force wedge?", "choices": {"1 foot or more below the lock, to allow room for the saw": "Maintain the necessary working gap", "Immediately beside the lock, in line with the latch": "Protect the saw blade from wear by contacting it", "About 3 feet below the lock, near the floor": "Replace the saw’s blade guard", "At the top corner of the door, clear of the lock": "Stop the saw motor automatically"}, "why": "A wedge can retain a gap. Use the appropriate protective equipment, saw, blade and supervised procedure; exact placement depends on the setup."},
  "[\"In Skill Drill 15-9, where is the tool set?\",\"Skill Drill 15-9 A tool\",\"Behind the collar of the lockset\"]": {"prompt": "What is the primary purpose of a lock-pulling A tool in fire service forcible entry?", "choices": {"Behind the collar of the lockset": "To remove a lock cylinder as part of through-the-lock entry", "Behind the strike plate on the frame": "To spread a hydraulic rescue ram", "Between the knob and the door face": "To cut a large opening in a metal overhead door", "Under the bottom edge of the door": "To secure a ladder to a window sill"}, "why": "An A tool is a specialized lock-pulling tool. Through-the-lock work requires knowledge of the lock and an appropriate tool."},
  "[\"In Skill Drill 15-10, what manipulates the latch?\",\"Skill Drill 15-10 mortise lock\",\"A bent-end key tool\"]": {"prompt": "Which type of tool is intended to manipulate the internal mechanism of a lock after its cylinder has been removed during authorized firefighting entry?", "choices": {"A bent-end key tool": "A key tool", "A flat-head screwdriver": "A door wedge", "A pair of needle-nose pliers": "A sledgehammer", "The pick of a Halligan": "A window glazing tool"}, "why": "Key tools are small implements intended to operate an exposed lock mechanism; the tool depends on the specific lock design."},
  "[\"How are most gas supplies delivered to a building?\",\"Shutting off gas service\",\"Through a gas meter\"]": {"prompt": "Which device commonly measures natural gas delivered to a building from a utility distribution network?", "choices": {"Through a gas meter": "A gas meter", "Through the main circuit breaker box inside the structure": "A main circuit breaker", "Through an underground vault beneath the public street": "A fire department connection", "Through the fire department connection on the exterior": "A domestic water meter"}, "why": "Gas meters measure delivered utility gas. Propane storage installations and other systems may have different meter and regulator arrangements."},
  "[\"What should never be applied to a burning transformer?\",\"Transformer fires\",\"Water\"]": {"prompt": "While utility electrical isolation of a burning transformer remains unverified, which general tactic is appropriate for firefighter safety?", "choices": {"Water": "Maintain safe separation, avoid direct application to energized equipment and coordinate with qualified utility personnel", "A dry-chemical extinguishing agent": "Approach the energized transformer because dry chemical does not conduct", "A carbon dioxide extinguishing agent": "Apply a water stream directly to the energized equipment", "A halogenated extinguishing agent": "Enter the transformer enclosure when visible arcing stops"}, "why": "High-voltage equipment is unsafe to approach without qualified controls; selection of a nominally nonconductive extinguisher does not make utility equipment safe to approach."},
  "[\"What is used on a pole transformer once the power has been disconnected?\",\"Transformer fires\",\"Dry-chemical extinguishers\"]": {"prompt": "At a pole-mounted transformer fire, what is required before a crew considers direct suppression?", "choices": {"Dry-chemical extinguishers": "Verified electrical isolation by qualified personnel and command approval of tactics appropriate to the actual fuel and equipment", "Straight streams from a 2 1/2-in. handline": "A visual check that the pole is no longer sparking", "Class A foam from a portable monitor": "A nearby building’s lighting being switched off", "Water fog from an adjustable nozzle": "A dry-chemical extinguisher being carried beneath the energized transformer"}, "why": "The course describes dry chemical after utility isolation. Direct attack on a transformer is not automatically appropriate; coordinate qualified isolation and select tactics under incident command."},
  "[\"What can happen if a spark ignites the gases in an underground vault?\",\"Underground power lines\",\"An explosion can lift a manhole cover from the vault and hurl it a considerable distance\"]": {"prompt": "What secondary hazard could result if a flammable gas mixture ignites inside a confined underground utility vault?", "choices": {"An explosion can lift a manhole cover from the vault and hurl it a considerable distance": "Explosion pressure and propelled access covers or debris", "The gases will burn off slowly without further effect": "Guaranteed slow burning without any pressure rise", "The vault will seal itself and starve the fire of air": "Automatic safe isolation of all electrical circuits", "The power to the district will be cut automatically": "No hazard outside the vault"}, "why": "Ignition in a confined vault can produce overpressure and projected debris. Keep persons away from potentially affected openings and coordinate with the utility."},
  "[\"Where is the gas shut-off valve located?\",\"Shutting off gas service\",\"Outside of the structure\"]": {"prompt": "In the course’s common exterior residential gas-meter example, where is the service shutoff located?", "choices": {"Outside of the structure": "On the exterior meter service piping outside the structure", "In the basement where the service line enters": "Inside the main electrical panel", "Beside the main circuit breaker box inside": "At the domestic water valve", "In an underground vault under the street": "At the fire department connection"}, "why": "The example shows an exterior meter service valve, but actual locations vary. Identify the correct authorized control and coordinate with utility personnel."},
  "[\"What will the electrical utility do when notified?\",\"Shutting off electrical service\",\"Send a representative to disconnect the service\"]": {"prompt": "If firefighters cannot safely isolate the building’s electrical supply using authorized controls, what service should incident command request from the electrical utility?", "choices": {"Send a representative to disconnect the service": "Qualified utility personnel to evaluate and perform required safe disconnection", "Advise the department to cut the service drop itself": "Instructions for unqualified responders to cut live utility conductors", "Restore the service as soon as the fire is knocked down": "Automatic restoration immediately after flames are no longer visible", "Arrange for the gas supply to be shut off at the same time": "Gas-supply shutdown instead of electrical isolation"}, "why": "Request utility assistance for safe service disconnection and verification. Response and methods depend on utility procedures and equipment."},
  "[\"How are the electrical equipment rooms in large structures marked?\",\"Electrical service in large structures\",\"With electrical hazard signs\"]": {"prompt": "Which marking may provide warning that a designated electrical room contains hazardous electrical equipment?", "choices": {"With electrical hazard signs": "Electrical hazard or high-voltage warning signs", "With lockout tags attached by the utility": "A building occupancy sign alone", "With the building's occupancy classification": "A gas-meter identification tag", "With a placard showing the form of power": "A vehicle fuel placard"}, "why": "Warning signs help identify potential electrical hazards but may be missing or obscured. Treat unknown electrical installations as potentially energized."},
  "[\"What should be attached to the gas meter after the valve is closed?\",\"Shutting off gas service\",\"A lockout or shut-off tag\"]": {"prompt": "After authorized isolation of a residential gas service, what identifies the valve as intentionally closed and warns against inadvertent operation?", "choices": {"A lockout or shut-off tag": "An appropriate shutoff or lockout/tagout warning tag", "A pressure gauge to monitor the residual supply": "A pressure gauge mounted on the house wall", "A length of webbing to hold the valve in place": "A hose strap wrapped around the meter", "A thermal imager to watch for residual heat": "A thermal imaging camera"}, "why": "A warning tag identifies the isolated control; a lock may be required by the relevant procedure. Do not restore gas service without the authority and utility procedures."},
  "[\"How is the flow of gas stopped at a residential structure?\",\"Shutting off gas service\",\"By closing the quarter-turn valve on the gas meter\"]": {"prompt": "Where an identified residential natural-gas meter is equipped with a quarter-turn service valve, which device allows authorized safe interruption of the gas supply?", "choices": {"By closing the quarter-turn valve on the gas meter": "The quarter-turn valve on the meter’s service piping", "By shutting the main breaker in the circuit box": "The main circuit breaker", "By closing the valve where the water line enters": "The domestic water isolation valve", "By cutting the cable to the 12-volt battery": "The vehicle battery disconnect"}, "why": "The course describes the exterior gas meter’s service valve. Use only the appropriate accessible authorized control; the gas utility should coordinate restoration."},
  "[\"What is used on a ground-mounted transformer after the power is disconnected?\",\"Transformer fires\",\"Dry-chemical agents\"]": {"prompt": "After qualified utility personnel verify isolation of a burning ground-mounted transformer, what should guide the choice of suppression agent?", "choices": {"Dry-chemical agents": "The actual burning materials, dielectric fluid hazards, utility guidance and approved incident tactics", "Large volumes of plain water from a deck gun": "Automatic use of a deck gun regardless of the type of fluid", "Carbon dioxide applied from a portable unit": "The assumption that every transformer has a Class A-only fire", "Class B foam applied as a blanket over it": "The assumption that power isolation eliminates contamination hazards"}, "why": "The course lists dry chemical as an example after isolation; do not treat any single agent as mandatory for every transformer design. Utility and command guidance, fuel, cooling fluid and exposures determine tactics."},
  "[\"What is located in Skill Drill 14-11?\",\"Skill Drill 14-11: shutting off electrical utilities\",\"The appropriate disconnect switch or main breaker\"]": {"prompt": "Which equipment is designed to disconnect normal building electrical service at the designated isolation point?", "choices": {"The appropriate disconnect switch or main breaker": "The appropriate electrical main disconnect switch or circuit breaker", "The quarter-turn valve on the gas meter": "The gas meter quarter-turn valve", "The water valve where the line enters": "The domestic water service valve", "The sprinkler riser control valve": "The sprinkler control valve"}, "why": "Only authorized personnel following approved procedures should attempt safe isolation; where necessary coordinate with the utility. An open breaker is not proof that all circuits or alternate energy sources are isolated."},
  "[\"What are solar panels?\",\"Solar photovoltaic systems\",\"A general term for thermal collectors or photovoltaic modules\"]": {"prompt": "Which statement distinguishes photovoltaic modules from solar thermal collectors?", "choices": {"A general term for thermal collectors or photovoltaic modules": "Photovoltaic modules generate electricity from light; thermal collectors primarily collect heat", "The inverters that convert direct current to alternating current": "Both are always batteries that store electricity", "The high-voltage cables that run from the roof to the panel": "Thermal collectors necessarily contain high-voltage traction packs", "The shut-off switches that isolate the roof array": "Photovoltaic modules only heat a building’s domestic water"}, "why": "Solar panels is a broad colloquial term. Confirm whether equipment is photovoltaic or solar thermal because the hazards and shutdown arrangements differ."},
  "[\"What do large commercial and residential structures often have?\",\"Electrical service in large structures\",\"High-voltage electrical service connections and interior rooms containing transformers and distribution equipment\"]": {"prompt": "Which equipment might be found in a designated electrical service or distribution room in a large building?", "choices": {"High-voltage electrical service connections and interior rooms containing transformers and distribution equipment": "Transformers, switchgear and electrical distribution equipment", "An underground vault beneath the public street": "A domestic plumbing fixture alone", "A quarter-turn gas valve inside the basement": "The fire apparatus pump panel", "A single interior stairwell serving every floor": "The passenger compartment of a response vehicle"}, "why": "Large buildings may have high-voltage service and dedicated equipment rooms. Identify signs and consult qualified personnel before operations near the equipment."},
  "[\"What do many electrical transformers contain?\",\"Transformer fires\",\"A cooling liquid that includes polychlorinated biphenyls, a cancer-causing material\"]": {"prompt": "Which hazardous substances may be present in older liquid-filled electrical transformers, making contamination a concern at a transformer fire?", "choices": {"A cooling liquid that includes polychlorinated biphenyls, a cancer-causing material": "Polychlorinated biphenyls (PCBs) in certain legacy insulating fluids", "A compressed gas stored in a composite cylinder": "A guaranteed safe supply of pure drinking water", "A lithium-ion battery pack for backup power": "Only compressed natural gas", "A dry-chemical charge for self-extinguishment": "Only dry-chemical extinguishing powder"}, "why": "EPA prohibited most new PCB manufacture and use in 1979. Some legacy electrical equipment may contain PCBs or contaminated oil; many modern transformers instead use mineral oil or other dielectric fluid. Avoid contact and coordinate contamination control."},
  "[\"What are the other names for a solar photovoltaic system?\",\"Solar photovoltaic systems\",\"A PV system or a solar power system\"]": {"prompt": "What does PV stand for when describing a solar electrical generation system?", "choices": {"A PV system or a solar power system": "Photovoltaic", "A thermal collector or a solar panel": "Pressure valve", "An inverter or a converter assembly": "Power ventilation", "A traction battery or a fuel cell stack": "Portable vacuum"}, "why": "Photovoltaic cells convert light energy to electrical energy. Solar thermal collectors serve a different function."},
  "[\"Which valve is located and closed in Skill Drill 14-10?\",\"Skill Drill 14-10: shutting off gas utilities\",\"The exterior gas shut-off valve\"]": {"prompt": "If incident command authorizes safe isolation of a building’s natural gas service and an accessible service shutoff is present, which control is used?", "choices": {"The exterior gas shut-off valve": "The identified gas-service shutoff valve", "The water valve in the basement": "The domestic water valve", "The sprinkler control valve inside": "The sprinkler control valve", "The main circuit breaker outside": "The main electrical breaker"}, "why": "Authorized trained personnel identify the correct accessible shutoff with utility procedures. Do not approach an unsafe meter or attempt to restore gas service."},
  "[\"On what do electrical fire suppression methods depend?\",\"Electrical fire suppression\",\"The type of equipment and the power supply\"]": {"prompt": "When selecting an extinguishing agent at an equipment fire that may involve energized circuits, which factors are directly relevant to electrical-fire classification and agent suitability?", "choices": {"The type of equipment and the power supply": "Equipment type, energization status, voltage and the fuel actually burning", "The time of day at which the alarm is received": "Alarm time alone", "The number of firefighters assigned to the scene": "The color of the apparatus", "The construction type of the involved building": "The shift schedule alone"}, "why": "Electrical status and equipment affect shock risk and agent choice. Other incident factors, such as resources and construction, affect broader tactical decisions."},
  "[\"To what is a gas meter connected?\",\"Shutting off gas service\",\"An underground utility network or a storage tank\"]": {"prompt": "What are examples of gas supply sources serving buildings that use natural gas or propane?", "choices": {"An underground utility network or a storage tank": "A natural gas utility distribution network or a propane storage tank", "The building's automatic sprinkler system riser": "The building sprinkler water riser", "The main circuit breaker box inside the building": "The main electrical breaker panel", "The water service entry valve in the basement": "The domestic water line"}, "why": "Natural gas is normally distributed by a utility pipeline; propane may be supplied from a storage tank. Meter and regulator configurations vary."},
  "[\"To what is suppression limited until the power is disconnected?\",\"Electrical service in large structures\",\"Protecting exposures\"]": {"prompt": "Before high-voltage distribution equipment in a large building has been verified isolated, which suppression objective may be carried out from safe separation?", "choices": {"Protecting exposures": "Protect threatened exposures without contacting energized equipment", "Applying water through the doorway only": "Attack the energized equipment through the doorway with a handline", "Discharging dry chemical into the room": "Enter the high-voltage room solely to apply dry chemical", "Ventilating the space above the room": "Ventilate the energized equipment room without coordinating with utility personnel"}, "why": "Approach electrical distribution equipment as energized. Limit operations to safe exposure protection until the utility or qualified personnel establish isolation and command approves further action."},
  "[\"From where are the streams directed in a defensive operation?\",\"Defensive operations\",\"From a safe distance from the exterior of the building or while moving away from the fire\"]": {"prompt": "When incident command selects a defensive strategy because interior risk is unacceptable, where should exterior suppression streams be operated?", "choices": {"From a safe distance from the exterior of the building or while moving away from the fire": "From positions that maintain safe separation from fire and potential collapse hazards", "From just inside the entry door of the fire compartment": "From directly beneath an unstable wall", "From the floor directly above the compartment on fire": "From inside the fire compartment despite the defensive decision", "From the roof, once a ventilation opening has been cut": "From a roof over the fire solely because it provides elevation"}, "why": "Defensive operations use exterior or otherwise protected positions to limit exposure to unacceptable hazards. Maintain collapse zones and command coordination."},
  "[\"What is usually the best way to protect exposures from a relatively small, contained fire?\",\"Protecting exposures\",\"Extinguish the fire\"]": {"prompt": "For a relatively small, accessible fire threatening nearby combustibles, if conditions and resources permit a safe attack, what is generally the most effective way to remove the source of heat threatening the exposures?", "choices": {"Extinguish the fire": "Control and extinguish the main fire", "Place master streams on each of the exposed buildings": "Restrict all activity to utility shutoff", "Establish a collapse zone around the fire building": "Automatically place a master stream on each nearby building", "Shut down the utilities serving the exposed buildings": "Wait for the fire to consume all available fuel"}, "why": "Controlling the main fire reduces the heat threatening exposures; separate exposure protection may still be needed based on incident conditions and available resources."},
  "[\"How are alternative-fuel vehicles usually identified?\",\"Alternative-fuel vehicles\",\"By markings on the vehicle\"]": {"prompt": "Which visible feature may provide a clue to alternative-fuel propulsion during vehicle identification, but should not be used as the sole basis for confirming the fuel system?", "choices": {"By markings on the vehicle": "Fuel-type badges, placards or charging-port markings", "By the color of the paint on the body": "Paint color alone", "By the shape of the engine compartment": "Shape of the engine compartment alone", "By the absence of a visible exhaust pipe": "Whether an exhaust pipe is visible alone"}, "why": "External markings can help, but may be absent or misleading. Verify the actual power system using multiple identification clues and manufacturer information."},
  "[\"What should firefighters wait for before attacking an electrical fire?\",\"Electrical fire suppression\",\"The power to be disconnected\"]": {"prompt": "At a fire involving high-voltage electrical equipment, what must firefighters establish before using conventional water-based suppression directly on the equipment?", "choices": {"The power to be disconnected": "The responsible utility or qualified personnel have verified isolation and command has authorized the tactic", "The arrival of the fire investigator on scene": "That smoke is no longer visible, regardless of voltage", "The building to be fully ventilated first": "That nearby lights appear to be off", "The sprinkler system to finish operating": "That the investigator has photographed the equipment"}, "why": "High-voltage equipment is treated as energized until appropriately isolated and verified. Protect exposures only from safe locations; small energized equipment fires require an appropriately rated agent and safe conditions."},
  "[\"What instrument is used to detect the presence of these gases?\",\"Lithium-ion traction batteries\",\"A multi-gas meter\"]": {"prompt": "When monitoring a damaged lithium-ion traction battery, what instrument can detect specific gases for which its sensors are designed?", "choices": {"A multi-gas meter": "A suitable calibrated multi-gas meter", "A thermal imaging camera": "A thermal imager used as a gas concentration meter", "A surface thermometer": "A surface-contact thermometer used as a gas detector", "A pressure gauge": "A water-pressure gauge"}, "why": "Multi-gas instruments detect only their installed sensor targets and have limits. Battery emissions may be toxic and flammable; a normal reading does not establish that air is safe or justify removing respiratory protection."},
  "[\"What is true of modern fires and exposures?\",\"Protecting exposures\",\"They may affect exposures earlier\"]": {"prompt": "Why may a rapidly developing structure fire threaten neighboring combustible exposures early?", "choices": {"They may affect exposures earlier": "High heat release can transfer substantial heat to exposed materials before the main fire is controlled", "They never reach the exposures until the roof has collapsed": "Exposure ignition cannot occur until the roof collapses", "They affect exposures only through conduction of heat": "Only conduction can transfer heat to exposures", "They affect exposures only once the sprinklers have failed": "Exposures are unaffected whenever a fire occurs in a sprinklered building"}, "why": "Heat may transfer by radiation, convection and conduction. The threat depends on fire growth, separation, wind, materials and suppression effectiveness."},
  "[\"Which of these is a common sign of arson?\",\"Signs of arson\",\"Significant damage\"]": {"prompt": "Which observation is a reason to preserve evidence for further fire investigation rather than conclude that a fire was deliberately set?", "choices": {"Significant damage": "An apparently damaged or tampered-with fire-protection component that may be relevant to the origin and cause", "A properly maintained automatic sprinkler system": "An undamaged and properly functioning component that proves intentional ignition", "An intact and locked exterior door on the structure": "Ordinary single-room smoke damage that establishes the exact ignition source", "A single point of origin in the room where fire began": "A locked door that by itself proves a person intentionally set the fire"}, "why": "Potential tampering is a clue, not proof. A qualified investigator evaluates possible accidental, suppression-related and intentional causes using the evidence."},
  "[\"Which petroleum products are found in vehicles?\",\"Vehicle fires\",\"Gasoline and diesel fuel, motor oil, brake fluid, and transmission fluid\"]": {"prompt": "Which group includes combustible fuels or service fluids commonly found in conventional gasoline- or diesel-powered vehicles?", "choices": {"Gasoline and diesel fuel, motor oil, brake fluid, and transmission fluid": "Gasoline or diesel fuel, motor oil and transmission fluid", "Cooling liquid containing polychlorinated biphenyls": "Hydrogen contained only in a fuel-cell tank", "Compressed hydrogen gas stored for fuel cells": "The electrolyte of a battery-electric traction pack only", "Liquid electrolyte drained from the traction pack": "Polychlorinated biphenyl transformer coolant"}, "why": "Conventional vehicles may contain fuel and combustible lubricants; service-fluid composition varies. Not every brake-fluid formulation is petroleum based."},
  "[\"What are newer chimneys usually made from?\",\"Chimney fires\",\"Double-wall or triple-wall metal\"]": {"prompt": "Which construction is an example of a factory-built chimney system that firefighters may encounter in addition to traditional masonry chimneys?", "choices": {"Double-wall or triple-wall metal": "A listed double-wall metal chimney system", "Masonry units bonded in place with mortar": "An ordinary single-wall plastic drainpipe", "Cast iron poured into a shaped mold": "An unlined cardboard ventilation tube", "Plastic that is sealed by heat in a fire": "A domestic water hose used as a flue"}, "why": "Listed factory-built chimney systems may use concentric metal walls and insulation or air spaces; examples include UL 103-listed double-wall systems. Construction varies, so assess the actual chimney rather than infer it from the age of the building."},
  "[\"Which part of the body is one of the three grounding points?\",\"Handline body posture\",\"The kneeling outside leg\"]": {"prompt": "In the course’s low-kneeling nozzle-control posture, which body position is one of the illustrated reaction-force grounding points?", "choices": {"The kneeling outside leg": "The kneeling outside leg", "The forward shoulder pressed against the wall": "The chin strap of the helmet", "The chin strap of the helmet worn by the operator": "The forward shoulder pressed against a wall", "The heel of the trailing boot braced on the floor": "The heel of an unsupported trailing boot"}, "why": "The illustrated posture directs force through the kneeling outside leg, the inner-leg elbow contact and hose. It is one taught technique, not a universal stance."},
  "[\"How are vehicle fires often regarded?\",\"Vehicle fires\",\"As an often-overlooked part of the fire problem\"]": {"prompt": "Why must firefighters conduct a careful size-up at a vehicle fire even if it appears small?", "choices": {"As an often-overlooked part of the fire problem": "Traffic, fuel, electrical systems, pressurized components and occupants may create serious hazards", "As the most thoroughly studied part of the fire problem": "Vehicle fires never create hazards beyond visible flames", "As incidents that require no size-up at all": "A vehicle fire is automatically safe once a hose line is charged", "As incidents that never involve any hazards": "Size-up applies only to building fires"}, "why": "Vehicle fire size-up establishes life hazards, traffic protection, powertrain and other incident-specific risks. This replaces an untestable subjective characterization."},
  "[\"What does an indirect attack do without generating significant amounts of steam?\",\"Indirect attack\",\"It cools everything quickly\"]": {"prompt": "What is a principal effect of applying water to hot gases and surfaces during an indirect fire attack?", "choices": {"It cools everything quickly": "Absorbing heat and lowering temperatures, with some water potentially vaporizing into steam", "It removes the fuel from the compartment entirely": "Removing all combustible fuel from the compartment", "It raises the neutral plane back toward the ceiling": "Guaranteeing that no steam forms", "It seals off the flow path through the doorway": "Sealing all ventilation openings automatically"}, "why": "Water absorbs heat as it warms and can vaporize. Cooling effectiveness and steam generation depend on temperature, application and conditions; there is no universal guarantee of negligible steam."},
  "[\"What color is the cable attached to the positive terminal?\",\"Disabling a vehicle\",\"Red\"]": {"prompt": "When identifying the positive terminal of a conventional low-voltage vehicle battery, which indicator should take priority over cable color?", "choices": {"Red": "The marked positive (+) terminal and vehicle-specific identification instructions", "Black": "The assumption that every red cable is safe to cut", "Orange": "The assumption that every black cable is the positive terminal", "Green": "The assumption that orange identifies the conventional 12-volt positive terminal"}, "why": "Red is commonly used for positive in conventional low-voltage wiring, but color is not guaranteed. Verify markings and manufacturer instructions; avoid high-voltage components."},
  "[\"How many firefighters are needed to advance a hose up stairs?\",\"Fires above ground level\",\"Two or more\"]": {"prompt": "In the fifth-edition course’s example of advancing an attack hose up stairs to an upper-floor fire, what minimum staffing is described?", "choices": {"Two or more": "Two or more firefighters", "One, provided the line has been anchored at the base": "One firefighter regardless of hose size or conditions", "Four, with one firefighter stationed on each landing": "Exactly four for every stairwell", "Six, so the line can be relayed between the floors": "Exactly six for every stairwell"}, "why": "The course describes two or more; actual staffing depends on hose size, route, workload and conditions. Crew safety, protected access and backup are important."},
  "[\"What is made with the hose in the one-firefighter method?\",\"One-firefighter method\",\"A large loop\"]": {"prompt": "In the course’s stationary, one-firefighter exterior large-handline drill, what hose arrangement is used to help create an anchored crossover?", "choices": {"A large loop": "A large loop", "A tight coil laid flat on the ground behind the nozzle": "A tight coil behind the nozzle with no secure crossover", "A series of folds flaked out in front of the doorway": "A series of doorway attack folds", "A horseshoe bend around the wheel of the apparatus": "A hose wrapped around an apparatus wheel"}, "why": "The described stationary pressure loop controls reaction at a secured crossover. It is not a technique for solo interior hose advancement."},
  "[\"What is true of fires involving gaseous fuels?\",\"Gas fire suppression\",\"They are extremely dangerous\"]": {"prompt": "Why are fires involving natural gas or propane particularly hazardous?", "choices": {"They are extremely dangerous": "Escaping fuel can migrate, collect and ignite away from the initial leak", "They are safer than fires involving solid fuels": "Gas fuel always remains at the point of leakage", "They can be extinguished with water alone": "A water stream alone permanently stops the gas supply", "They never extend beyond the room of origin": "An unignited gas leak cannot create a fire hazard"}, "why": "Gaseous fuel can migrate into other spaces and form a flammable mixture. Isolation and incident strategy must follow qualified procedures and utility coordination."},
  "[\"Which agents limit damage to delicate electronic equipment?\",\"Electrical fire suppression\",\"Mist, carbon dioxide, or halogenated extinguishing agents\"]": {"prompt": "For a small fire involving energized delicate electronic equipment, which extinguishing-agent choice can minimize residue when the device is appropriately rated and conditions permit?", "choices": {"Mist, carbon dioxide, or halogenated extinguishing agents": "A Class C-rated carbon dioxide or suitable clean-agent extinguisher", "Plain water applied from an adjustable fog nozzle": "An ordinary water extinguisher not rated for electrical hazards", "Class A foam applied through a handline nozzle": "Class A foam from an unapproved appliance", "Dry chemical discharged directly onto the circuits": "A plain water straight stream"}, "why": "Choose an extinguisher rated for energized equipment and the actual fuel. CO₂ and suitable clean agents can limit residue. Only specifically listed Class C water-mist equipment may be used for that purpose; ordinary water streams are not equivalent."},
  "[\"How do trash container fires compare with fires inside buildings?\",\"Trash container fires\",\"They generally present fewer challenges\"]": {"prompt": "Why should an exterior trash-container fire still be assessed carefully even though it may be simpler to access than an interior structure fire?", "choices": {"They generally present fewer challenges": "Its contents may be unknown and include hazardous, flammable or pressurized materials", "They present considerably greater challenges": "Outdoor containers never hold hazardous materials", "They present exactly the same challenges": "A container fire can never expose a nearby structure", "They cannot be attacked with handlines": "Exterior fire eliminates the need for scene assessment"}, "why": "Outdoor access does not guarantee low risk; assess contents, exposures, smoke, pressure hazards and safe extinguishment."},
  "[\"How does the stream discharged by a master stream appliance compare with a handline?\",\"Master stream appliances\",\"It is greater\"]": {"prompt": "What distinguishes the discharge of a typical master stream from the discharge of a handline?", "choices": {"It is greater": "A master stream delivers a substantially greater volume of water per unit time", "It is smaller but delivered at a much higher pressure": "A master stream always operates at a lower flow than a handline", "It is identical, but reaches a much greater distance": "A master stream is defined solely by nozzle pattern", "It varies with the pattern selected at the appliance": "A master stream is defined solely by hose color"}, "why": "Master stream appliances deliver high flows. The course uses a minimum of approximately 350 gpm for this category; pressure and reach vary with the appliance."},
  "[\"What is the result when the correct mix of fuel and air meets an ignition source?\",\"Gas fire suppression\",\"An explosion\"]": {"prompt": "What severe hazard may develop when leaked natural gas accumulates in a confined space, mixes with air in its flammable range and reaches an ignition source?", "choices": {"An explosion": "Rapid combustion or an explosion", "A slow, smoldering fire in the void space": "A guaranteed harmless dissipation immediately on ignition", "An immediate reduction in the fire's intensity": "Automatic suppression of the existing fire", "A change in the flow path through the structure": "An inert atmosphere regardless of mixture"}, "why": "Accumulated gas in its flammable range can ignite rapidly; confinement may cause explosive overpressure. Avoid ignition sources and follow gas-emergency procedures."},
  "[\"Which construction method lets a basement fire spread much more quickly?\",\"Basement fires\",\"Balloon-frame construction\"]": {"prompt": "Which construction method can allow rapid vertical fire extension from a basement through continuous concealed stud spaces to upper levels?", "choices": {"Balloon-frame construction": "Traditional balloon-frame construction without effective fireblocking", "Platform-frame construction used in modern dwellings": "Platform framing with each floor effectively fireblocked", "Heavy timber construction with no concealed voids": "Solid masonry with no connected cavities", "Fire-resistive construction using protected steel": "A fire-resistive steel frame with fully separated concealed spaces"}, "why": "Balloon-frame construction may have continuous wall cavities that provide a route for fire and smoke. Firestopping, modifications and actual voids affect spread."},
  "[\"What does smoke from the eaves suggest about the void spaces?\",\"Chimney fires\",\"Fire is likely into the void spaces or the attic\"]": {"prompt": "During a chimney-fire response, what should smoke emerging from nearby eaves or attic vents prompt firefighters to investigate?", "choices": {"Fire is likely into the void spaces or the attic": "Possible fire extension into attic or concealed void spaces", "The void spaces have been sealed by the heat": "Proof that all concealed spaces are sealed", "The void spaces contain no combustible material": "Proof that there are no combustible materials inside", "The void spaces are protected by sprinklers": "Proof that sprinklers have controlled every hidden fire"}, "why": "Smoke at eaves or attic vents may indicate extension or a connected smoke path. Inspect safely and verify conditions rather than inferring that fire has necessarily spread."},
  "[\"Where is the hose placed on the body in correct posture?\",\"Handline body posture\",\"Under an armpit and pinned against a hip\"]": {"prompt": "In the course’s low-kneeling handline posture, how does the firefighter support the hose against the body?", "choices": {"Under an armpit and pinned against a hip": "Under an armpit and against a hip", "Across both shoulders and behind the neck of the operator": "Across both shoulders behind the neck", "Over the forward knee and under the trailing boot": "Around the waist tied in place", "Around the waist and secured with a length of webbing": "Under a boot without hand control"}, "why": "The described posture supports the hose against the body and transfers reaction forces through stable contact points. Follow the applicable training evolution and staffing requirements."},
  "[\"How far away should the nozzle be positioned?\",\"Managing the nozzle\",\"An arm's length away\"]": {"prompt": "In the course’s specified low-kneeling handline-control technique, approximately how far in front of the firefighter is the nozzle held?", "choices": {"An arm's length away": "At arm’s length", "As close to the operator's chest as can be managed": "Pressed against the chest", "Directly beneath the operator's kneeling outside leg": "Under the kneeling outside leg", "Three feet behind the backup firefighter on the line": "Several feet behind the backup firefighter"}, "why": "The technique illustrates an arm’s-length position so the nozzle operator can manage the bale and direction. Actual position depends on approved technique, equipment and conditions."},
  "[\"Which four types of attack can the incident commander choose from for an offensive operation?\",\"Types of fire attack\",\"Direct, indirect, combination, and transitional\"]": {"prompt": "Which four fire-attack methods are distinguished in the fifth-edition course’s offensive-attack discussion?", "choices": {"Direct, indirect, combination, and transitional": "Direct, indirect, combination and transitional", "Interior, exterior, elevated, and portable attacks": "Interior, exterior, elevated and portable", "Deck gun, portable monitor, elevated stream, and handline": "Deck gun, portable monitor, aerial and handline", "Size-up, locate, cool, and extinguish operations": "Size-up, locate, cool and salvage"}, "why": "These are the four methods grouped in the course; strategy, location and equipment categories are separate concepts."},
  "[\"What else in a conventional vehicle is listed as a hazard?\",\"Conventional vehicles\",\"Combustible materials in the vehicle\"]": {"prompt": "Besides liquid motor fuels, what ordinary combustible materials inside a conventional passenger vehicle may sustain fire?", "choices": {"Combustible materials in the vehicle": "Seat upholstery, plastic trim and other combustible vehicle contents", "A high-voltage inverter and converter": "Only the steel chassis", "A hydrogen fuel cell stack under the floor": "The absence of a traction battery", "A composite cylinder behind the rear seat": "Noncombustible glass in the windshield alone"}, "why": "Vehicle interior contents include combustibles. Fuel leaks, electrical faults and electrolyte leaks are separate hazards that should also be assessed."},
  "[\"What is the prime objective at a lumberyard fire?\",\"Lumberyard fires\",\"To protect exposures\"]": {"prompt": "During a large lumberyard fire for which incident command has selected a defensive strategy, which suppression objective is especially important?", "choices": {"To protect exposures": "Prevent extension to threatened exposures", "To preserve the lumber that has not yet burned": "Enter unstable lightweight storage sheds regardless of risk", "To determine the origin and cause of the fire": "Determine the cause before controlling the fire", "To ventilate the sheds as quickly as possible": "Ventilate storage sheds without coordinating attack"}, "why": "Large stacked combustible loads can spread fire rapidly. Defensive operations emphasize exposure protection at appropriate separation while life-safety priorities and incident conditions are evaluated."},
  "[\"What is easier when two firefighters operate a large handline?\",\"Two-firefighter method\",\"Shutting down the nozzle to move the handline to a new position\"]": {"prompt": "When relocating a large handline operated by a two-firefighter crew, why might the nozzle be closed temporarily if the incident conditions allow?", "choices": {"Shutting down the nozzle to move the handline to a new position": "Reducing nozzle reaction can make controlled repositioning easier", "Keeping the nozzle set to a wide fog pattern for cooling": "It guarantees the hose becomes empty", "Working without any coordination with the ventilation crew": "It eliminates the need to coordinate fire attack", "Protecting exposures without establishing a water supply": "It makes the line safe to uncouple under pressure"}, "why": "Flowing water creates reaction force. If the tactical situation permits a temporary shutdown, repositioning may be easier; maintain crew control and coordinate with command."},
  "[\"What is the great danger at electrical fires?\",\"Electrical fire suppression\",\"Electrocution\"]": {"prompt": "Which hazard is directly associated with contacting energized conductors or equipment during fire suppression?", "choices": {"Electrocution": "Electric shock or electrocution", "Structural collapse of the building involved": "A hose coupling loosening because it is dry", "Thermal runaway in the lithium-ion batteries": "Ordinary smoke staining", "Contamination from polychlorinated biphenyls": "Loss of radio range from building size alone"}, "why": "Energized electrical components can cause serious injury or death. Treat equipment as energized until the responsible qualified personnel confirm isolation."},
  "[\"What do construction workers use that often causes these fires?\",\"Construction, renovation, and demolition\",\"Torches and other flame-producing devices\"]": {"prompt": "Which construction-site activity is an example of hot work that can ignite nearby combustible material?", "choices": {"Torches and other flame-producing devices": "Using a torch for cutting, welding or similar flame-producing work", "Portable electric heaters left running overnight": "Reviewing the building plans", "Lithium-ion batteries in their power tools": "Marking an evacuation route", "Compressed gas cylinders stored on the site": "Checking the site access map"}, "why": "Hot work introduces flames, sparks or heat. Other construction equipment can also cause fires, so the question specifies hot work rather than asking which of several possible hazards can ignite a fire."},
  "[\"Where are the hose lines looped when setting up a portable monitor?\",\"Skill Drill 14-8: operating a portable monitor\",\"In front of the monitor\"]": {"prompt": "Why must the portable monitor be properly secured before establishing high-flow water discharge?", "choices": {"In front of the monitor": "Nozzle reaction can cause an inadequately secured monitor to move dangerously", "Behind the monitor, toward the apparatus": "The monitor has no reaction force after water begins flowing", "Around the base of the monitor itself": "It guarantees that every possible nozzle angle is safe", "Over the top of the monitor's nozzle": "It permits attached supply lines to be disconnected while pressurized"}, "why": "A portable monitor can move because of nozzle reaction. Follow the manufacturer’s anchor, supply-hose configuration, operating limits and shutdown directions."},
  "[\"What methods can be used to gain control of a fire in stacked materials?\",\"Stacked or piled materials\",\"Conventional methods\"]": {"prompt": "After control of a fire in stacked combustible solids, what challenge often remains before complete extinguishment?", "choices": {"Conventional methods": "Hidden or deep-seated burning that may require safe access and penetration of water", "Only defensive master stream operations": "A requirement to use only a Class B foam blanket", "Only dry-chemical extinguishing agents": "A guarantee that no material can burn beneath the surface", "Only Class B foam applied as a blanket": "No need to assess collapse hazards once visible flame is reduced"}, "why": "Stacked solids may conceal deeper burning. Assess stability and use suitable means to expose and extinguish remaining fire."},
  "[\"How should a tire be chocked?\",\"Immobilizing a vehicle\",\"With one chock in front of the wheel and a second behind it\"]": {"prompt": "What is the main reason firefighters chock suitable wheels during vehicle immobilization when the scene permits?", "choices": {"With one chock in front of the wheel and a second behind it": "Reduce the risk of unintended rolling or vehicle movement", "With a single chock placed in front of the wheel": "Guarantee the high-voltage battery has discharged", "With a single chock placed behind the wheel": "Replace all other immobilization and stabilization measures", "With chocks placed under the center of the car": "Ensure that the transmission can never shift again"}, "why": "Wheel chocks can reduce unwanted movement alongside appropriate parking and shutdown measures. Chock placement depends on grade, stability, equipment and the approved vehicle response procedure."},
  "[\"What should firefighters be prepared to use in a large building?\",\"Fires in large buildings\",\"A search rope\"]": {"prompt": "Which piece of equipment may help a trained team maintain orientation during a large-area search under an approved search procedure?", "choices": {"A search rope": "A search rope or guideline", "A set of wheel chocks for the apparatus": "An apparatus wheel chock", "A multi-gas meter at the point of entry": "A sprinkler shutoff tag", "A lockout tag for the sprinkler control valve": "A coupling spanner alone"}, "why": "A search rope can support orientation and return to an access point in a large or complex space. It does not replace communication, accountability and other required search precautions."},
  "[\"When should the water supply to a building be shut off?\",\"Shutting off water service\",\"When a major leak occurs\"]": {"prompt": "When may incident command have the domestic water service to a building isolated, without interrupting required fire-protection water supplies?", "choices": {"When a major leak occurs": "A major plumbing leak is causing additional damage", "Whenever the attack lines are charged for the fire": "An attack line is first charged at any structure fire", "Before the electrical service is shut off on arrival": "Before confirming the building’s sprinkler water supply arrangement", "Only after the fire investigator has cleared the scene": "Any time water is needed for fire suppression"}, "why": "Domestic water may be isolated when a major leak is contributing to damage, subject to authority and identification of the correct service. Do not inadvertently isolate sprinkler, standpipe or firefighting water."},
  "[\"What else may the water in an indirect attack hit and cool?\",\"Indirect attack\",\"Some solid fuel\"]": {"prompt": "During an indirect compartment-fire attack, which additional material might water reach and cool besides hot gases and interior surfaces?", "choices": {"Some solid fuel": "Solid combustible fuel that receives some of the applied water", "The exposure buildings on the far side of the street": "A distant exposure on the other side of the street that receives no water", "The underside of the apparatus parked at the curb": "Apparatus outside the compartment that receives no water", "The soffit vents along the eaves of the structure": "An isolated soffit vent that is not within the stream’s reach"}, "why": "Indirect application targets hot gases and surfaces, but some liquid droplets may reach combustible fuel. Do not assume indirect cooling has fully extinguished the fuel."},
  "[\"How common are conventional vehicles?\",\"Conventional vehicles\",\"Most vehicles on the road today are conventional\"]": {"prompt": "What distinguishes a conventional gasoline- or diesel-powered vehicle from a battery-electric vehicle?", "choices": {"Most vehicles on the road today are conventional": "A conventional vehicle uses an internal-combustion engine burning liquid motor fuel", "They are now outnumbered by electric-drive vehicles": "A conventional vehicle always relies solely on an electric traction motor", "They are found only in commercial fleet service": "A conventional vehicle produces power only from a hydrogen fuel cell", "They are no longer manufactured for road use": "A conventional vehicle necessarily uses compressed natural gas"}, "why": "Conventional vehicles typically use a gasoline or diesel internal-combustion engine. This tests the powertrain distinction rather than a changing market-share statistic."},
  "[\"What does the application of water into an attic accomplish?\",\"Attacking attic fires\",\"It removes large quantities of fire fuel gases, cools the compartment, and wets the fuel\"]": {"prompt": "How can correctly applied water improve conditions in a burning attic?", "choices": {"It removes large quantities of fire fuel gases, cools the compartment, and wets the fuel": "Cool hot gases and surfaces and wet combustible material, reducing fire growth", "It seals the soffit vents and starves the fire of air": "Seal every soffit or gable vent", "It converts the fire from fuel-limited to ventilation-limited": "Automatically create a safe structure regardless of fire damage", "It preserves the point of origin for the fire investigator": "Guarantee ventilation is no longer necessary"}, "why": "Water application can cool the fire environment and fuel. Ventilation, structural integrity, fire extension and remaining hazards still require assessment."},
  "[\"What do large buildings typically have?\",\"Fires in large buildings\",\"Fire-resistive construction, fire detection, and automatic sprinkler systems\"]": {"prompt": "What should firefighters verify in the preincident plan or size-up of a large building rather than assume from its size?", "choices": {"Fire-resistive construction, fire detection, and automatic sprinkler systems": "Construction type, alarm and detection systems, and installed suppression systems", "Balloon-frame construction with open stud channels": "That every large building is fire-resistive and fully sprinklered", "A single interior stairwell serving the whole building": "That every large building has exactly one stairwell", "Soffit and ridge vents serving a large open attic": "That every large building has a conventional open attic"}, "why": "Large structures differ in construction, occupancy, fire load and installed protection. Preincident plans and size-up establish the actual conditions."},
  "[\"What is found in large numbers in the engine compartment?\",\"Fire in the engine compartment\",\"Elements that use petroleum products to power or lubricate them\"]": {"prompt": "In a conventional gasoline- or diesel-powered passenger vehicle, which materials commonly contribute to fire in its engine compartment?", "choices": {"Elements that use petroleum products to power or lubricate them": "Combustible fuel, lubricating fluids and plastic or rubber engine-bay components", "Composite cylinders of compressed natural gas": "Only noncombustible steel", "Side curtain airbags and their inflator units": "Only the water in the cooling system", "Lithium-ion traction battery modules": "Only the gas in a tire that is outside the engine compartment"}, "why": "Combustible liquids and components may supply fuel under the hood. Vehicle design and condition affect the hazards."},
  "[\"What is done after the monitor is aimed and water is flowing?\",\"Skill Drill 14-8: operating a portable monitor\",\"Adjust the stream as necessary\"]": {"prompt": "When a secured portable monitor is operating, what should its designated operator do if the stream is not reaching the intended exposure?", "choices": {"Adjust the stream as necessary": "Adjust aim using the approved controls within the manufacturer’s operating limits, or coordinate a shutdown before repositioning", "Leave the scene and report to command": "Move the pressurized appliance without first controlling flow", "Disconnect one of the supply lines": "Disconnect its supply hose while water is flowing", "Reposition the monitor while flowing": "Leave an uncontrolled moving appliance unattended"}, "why": "A portable monitor must be secured and operated within its ratings. Reaction forces can cause movement; adjust or reposition only in accordance with the equipment manual and command."},
  "[\"Which master stream appliance is mentioned for use on trash container fires?\",\"Trash container fires\",\"The deck gun\"]": {"prompt": "Which apparatus-mounted high-flow appliance may provide a master stream for a large exterior rubbish-container fire when incident command judges it appropriate?", "choices": {"The deck gun": "A deck gun", "The portable monitor with three inlets": "A handheld portable extinguisher", "The elevated stream appliance at the tip": "A hose coupling", "The ladder pipe mounted on an aerial": "A fire department connection on a building"}, "why": "A deck gun is an apparatus-mounted master-stream appliance; choose any high-flow operation based on incident size, hazards, available water and command."},
  "[\"To what should an adjustable nozzle be set before entry?\",\"Skill Drill 14-1: preparing for an interior attack\",\"A straight stream\"]": {"prompt": "Before entering for an interior attack, why does a crew verify the adjustable nozzle’s intended stream setting and water flow?", "choices": {"A straight stream": "To ensure the line is ready to deliver the selected stream when ordered or needed", "A wide fog pattern": "To ensure the nozzle can remain in the flush setting throughout the fire attack", "A narrow fog pattern": "To avoid checking the charged line until the crew reaches the fire room", "The flush position": "To make nozzle reaction independent of the selected flow"}, "why": "Verify effective water supply, nozzle operation and the intended stream before committing, following department procedures; a specific pre-entry pattern depends on the evolution and tactical objective."},
  "[\"What should be used to ground the nozzle at interior fires?\",\"Handline body posture\",\"The space\"]": {"prompt": "What is the purpose of correct handline body positioning during an interior operation?", "choices": {"The space": "Transfer nozzle reaction forces through a stable stance and controlled hose position", "The hose strap carried by the backup firefighter": "Increase nozzle reaction force", "The coupling nearest to the nozzle of the line": "Use the coupling alone to support the full reaction force", "The wheel chocks carried on the apparatus": "Hold the nozzle above the head to eliminate the need for stable footing"}, "why": "The taught technique uses stable body position and hose support to control reaction. Use adequate staffing and department-approved technique rather than relying on the space itself."},
  "[\"How is a push-button ignition shut off?\",\"Disabling a vehicle\",\"By pushing the start button and removing the proximity key\"]": {"prompt": "For a vehicle equipped with keyless push-button ignition, which action may be included in the manufacturer’s emergency shutdown procedure?", "choices": {"By pushing the start button and removing the proximity key": "Deactivate propulsion using the designated control and secure the proximity key away from the vehicle", "By turning the key and removing it from the barrel": "Assume the vehicle is off because its engine is quiet", "By cutting the positive battery cable first": "Cut any high-voltage cable to switch off the motor", "By chocking the wheels and setting the brake": "Rely on wheel chocks alone as proof that all electrical circuits are isolated"}, "why": "Shutdown and key handling depend on the model. A silent vehicle may still be active; follow the vehicle emergency response guide and approved procedures."},
  "[\"What is a firefighter's primary concern?\",\"Origin and cause\",\"Saving lives and property\"]": {"prompt": "During active fire suppression at a scene that may later require investigation, what is the immediate priority?", "choices": {"Saving lives and property": "Protect life and control the fire while preserving evidence when practicable", "Determining the point of origin of the fire": "Determine the exact cause before starting emergency rescue", "Preserving the evidence for the investigator": "Preserve every object even when leaving it would threaten life", "Recording the weather conditions on arrival": "Complete investigative documentation before controlling the fire"}, "why": "Life safety and incident stabilization take precedence. Preserve evidence and avoid unnecessary disturbance where compatible with safe suppression and rescue."},
  "[\"Which power sources may an alternative-fuel vehicle use?\",\"Alternative-fuel vehicles\",\"Electricity, liquid fuels, compressed gases, fuel cells, or methanol\"]": {"prompt": "Which list includes examples of alternative vehicle fuels or propulsion technologies other than conventional gasoline- or diesel-only propulsion?", "choices": {"Electricity, liquid fuels, compressed gases, fuel cells, or methanol": "Electricity, alternative liquid fuels, compressed gaseous fuels, and hydrogen fuel cells", "Gasoline or diesel fuel burned in an engine": "Only conventional gasoline and diesel engines", "Only a high-voltage lithium-ion battery pack": "Only lithium-ion battery electric vehicles", "Only compressed natural gas stored in a tank": "Only compressed natural gas vehicles"}, "why": "Alternative propulsion includes electric drive, alternative liquid and gaseous fuels, and fuel-cell systems. Identify the actual powertrain before selecting precautions."},
  "[\"What do the brightly colored cables on an electric-drive vehicle connect?\",\"Electric-drive vehicles\",\"The high-voltage battery to the inverter or converter, which connects to the electric motor\"]": {"prompt": "In a typical battery-electric vehicle, what system do its identifiable high-voltage cables serve?", "choices": {"The high-voltage battery to the inverter or converter, which connects to the electric motor": "The high-voltage traction battery and power electronics that supply the electric drive motor", "The 12-volt battery to the vehicle's starter motor": "The conventional low-voltage starter circuit only", "The fuel cell stack to the hydrogen storage tank": "The fuel storage system of a gasoline-only vehicle", "The charging port to the vehicle's instrument panel": "The mechanical parking brake cable"}, "why": "High-voltage cables connect traction-power components; routing and labels vary by model. Treat the system as energized until qualified procedures establish otherwise."},
  "[\"How is a concealed fire extinguished once it is exposed?\",\"Skill Drill 14-12: concealed-space fires\",\"Using conventional firefighting methods\"]": {"prompt": "Once an ordinary-combustible concealed fire has been safely exposed and electrical or other special hazards addressed, how is the remaining fire controlled?", "choices": {"Using conventional firefighting methods": "Apply an appropriate extinguishing stream to the exposed burning material and check for extension", "Using only dry-chemical extinguishers": "Use a master stream regardless of interior crew location", "Using a master stream appliance": "Apply Class B foam to every concealed space regardless of fuel", "Using Class B foam in the void": "Assume the fire is extinguished as soon as the void is opened"}, "why": "Expose the hidden fire when safe, choose an agent suitable for the fuel and hazards, and verify extinguishment and possible extension."},
  "[\"What size attack line is deployed at an outside Class A fire?\",\"Skill Drill 14-13: outside Class A fire\",\"At least 1 1/2 in. in diameter\"]": {"prompt": "When selecting an attack handline for an outdoor Class A fire, what factor should determine whether a small or larger diameter line is appropriate?", "choices": {"At least 1 1/2 in. in diameter": "The required flow, fire size, access, nozzle reaction, staffing and available water", "No larger than 1 inch in diameter": "A fixed minimum diameter that applies to all exterior Class A incidents regardless of fire size", "At least 2.5 inches in diameter": "Whether the hose jacket matches the apparatus color", "A master stream appliance only": "Whether the nozzle has already been attached, regardless of fire size"}, "why": "Select an adequately supplied attack line for the fire conditions and tactical objective. There is no universal hose size for all exterior Class A fires."},
  "[\"How is a section of battery cable removed?\",\"Disabling a vehicle\",\"By making two cuts with wire cutters\"]": {"prompt": "When carrying out an approved vehicle-disabling procedure, why must firefighters identify the low-voltage system before disconnecting any cable?", "choices": {"By making two cuts with wire cutters": "High-voltage and low-voltage components require different procedures; an incorrect cable may present severe hazards", "By prying the clamp off the terminal": "Any cable can be cut safely once the engine is silent", "By melting the cable with a torch": "Disconnecting an arbitrary cable guarantees the traction battery is discharged", "By pulling the cable free by hand": "Cable color alone proves that all parts are electrically safe"}, "why": "Use the vehicle-specific emergency response guide and department approved training to identify low-voltage disconnect provisions; do not cut high-voltage cables or infer the traction battery is safe."},
  "[\"What must be confirmed before operating a deck gun?\",\"Skill Drill 14-9: operating a deck gun\",\"That all firefighting personnel are out of the structure\"]": {"prompt": "What must be confirmed before directing a deck-gun master stream into a structure?", "choices": {"That all firefighting personnel are out of the structure": "Interior crews have cleared the affected area and incident command has coordinated the master stream operation", "That the hose lines have been looped in front": "The attack can proceed without notifying interior crews", "That the wheels of the apparatus are chocked": "The fire has already been extinguished", "That the fire has already been knocked down": "Interior personnel can rely on their protective clothing against the master stream"}, "why": "Master streams can expose crews to large flows, heat and structural hazards. Do not direct a master stream into an area where firefighters are operating unless specifically coordinated and safe under the incident plan."},
  "[\"How is an offensive operation conducted?\",\"Offensive operations\",\"By advancing the hose line to the seat of the fire for extinguishment\"]": {"prompt": "What is the primary fire-suppression objective of an offensive strategy?", "choices": {"By advancing the hose line to the seat of the fire for extinguishment": "Gain control of the fire by applying extinguishing agents to the fire area, with interior advancement when appropriate", "By directing streams at the fire from a safe exterior distance": "Only prevent spread to other buildings while the main fire continues burning", "By protecting the exposures while the main body of fire burns": "Never bring hose lines toward the fire area", "By leaving a master stream appliance to operate unattended": "Leave a master stream unattended regardless of personnel location"}, "why": "Offensive strategy seeks to control and extinguish fire with suitable coordinated tactics; it is typically associated with interior attack but exterior water application may support offensive objectives."},
  "[\"How many firefighters does it take to advance a large handline?\",\"Large handlines\",\"At least two\"]": {"prompt": "For advancing a 2½-inch attack handline in the course’s interior two-firefighter evolution, what is the taught minimum number of firefighters?", "choices": {"At least two": "Two", "At least four, one on the nozzle and three on the hose": "One", "One, provided that the firefighter is properly positioned": "Four in every case", "Three, with one assigned to each coupling on the line": "One for each hose coupling"}, "why": "The course teaches at least two for advancing the 2½-inch line. Actual staffing may be greater depending on flow, reaction, movement and department procedures. Large-diameter supply hose is a different equipment category."},
  "[\"Who gives permission to clear the area?\",\"Origin and cause\",\"The fire investigator\"]": {"prompt": "At a fire scene being preserved for origin-and-cause investigation, whose authorization must be coordinated through incident command before disturbing potential evidence or releasing the scene?", "choices": {"The fire investigator": "The qualified fire investigator or other authority having jurisdiction", "The pump driver or operator": "The owner alone, regardless of investigative authority", "The utility company representative": "The apparatus pump operator acting independently", "The owner of the fire building": "Any firefighter who believes suppression is complete"}, "why": "Coordinate evidence preservation and scene release with incident command and the authority responsible for the investigation. Jurisdiction and department procedures control who formally releases the scene."},
  "[\"How are basement spaces often described?\",\"Basement fires\",\"Narrow, disorganized, and cluttered\"]": {"prompt": "Why can basement storage areas make firefighting access and hose advancement more difficult?", "choices": {"Narrow, disorganized, and cluttered": "Narrow routes and clutter may obstruct movement and create additional fuel load", "Open, well lit, and easy to search quickly": "All basement storage areas are free of obstacles", "Compartmented into small rated fire areas": "Every basement has multiple unobstructed exterior exits", "Finished and furnished as living space": "Stored materials cannot contribute to fire growth"}, "why": "Basements may contain clutter and combustible storage with restricted access; actual layout varies."},
  "[\"What may firefighters do at a power line fire while waiting for the power to be cut?\",\"Electrical fire suppression\",\"Protect exposures or extinguish fire that has spread to other combustible materials\"]": {"prompt": "While the utility is responding to an energized power-line fire, what may firefighters do if it can be carried out at a safe separation?", "choices": {"Protect exposures or extinguish fire that has spread to other combustible materials": "Protect threatened exposures or suppress extension to other combustibles without contacting energized equipment", "Apply a straight stream directly onto the energized line": "Direct a water stream at the energized conductors", "Cut the line at the pole using insulated hand tools": "Cut utility conductors with ordinary firefighter hand tools", "Enter the underground vault to isolate the circuit": "Enter an energized underground utility vault"}, "why": "Keep clear of energized equipment and downed conductors. The utility controls disconnection; firefighters may protect exposures only when the operation avoids electrical hazards."},
  "[\"Is a new firefighter responsible for determining the type of fire attack?\",\"Fire attack strategies\",\"No, but they should understand the factors behind the decision\"]": {"prompt": "When assigned to a crew under incident command, what should a new firefighter do regarding the chosen fire attack strategy?", "choices": {"No, but they should understand the factors behind the decision": "Understand the assigned strategy, follow the plan and report changing hazards", "Yes, each firefighter chooses their own attack on arrival": "Select a separate strategy without informing command", "Yes, whenever the incident commander has not yet arrived": "Ignore the strategy whenever command is out of sight", "No, and they have no need to understand the decision at all": "Follow the strategy without reporting significant hazards"}, "why": "Command chooses and continually reassesses strategy. Crew members carry out assignments and communicate significant conditions and safety concerns."},
  "[\"What does the S in SLICE-RS stand for?\",\"SLICE-RS\",\"Size-up\"]": {"prompt": "What does the FIRST S represent in the SLICE-RS firefighting mnemonic?", "choices": {"Size-up": "Size-up", "Salvage, which is also the final S of the acronym": "Salvage", "Search, which is conducted along with the fire attack": "Search", "Suppression of the main body of fire in the structure": "Suppression"}, "why": "The initial S refers to size-up; the last S refers to salvage."},
  "[\"Where is the apparatus positioned at a vehicle fire?\",\"Skill Drill 14-14: extinguishing a vehicle fire\",\"Uphill and upwind of the fire, protecting the scene from traffic\"]": {"prompt": "At a roadside passenger-vehicle fire, what is an important objective when positioning the apparatus?", "choices": {"Uphill and upwind of the fire, protecting the scene from traffic": "Protect the work area from moving traffic while accounting for smoke, terrain, separation and deployment", "Downwind of the fire so the smoke carries away": "Park directly against the burning vehicle", "Directly in front of the vehicle that is burning": "Place the crew downwind solely to shorten the hose line", "On the shoulder well beyond the burning vehicle": "Use the vehicle as a traffic barrier regardless of how it affects crew safety"}, "why": "Apparatus positioning should support a safe work zone and tactical access. Consider wind, traffic direction and roadway geometry; follow incident traffic-control procedures."},
  "[\"How many wheels should be chocked if possible?\",\"Immobilizing a vehicle\",\"More than one\"]": {"prompt": "Which action helps prevent unintended vehicle movement during a vehicle-fire incident when conditions permit?", "choices": {"More than one": "Chocking suitable wheels as part of the approved immobilization procedure", "Exactly one, on the driver's side": "Assuming a silent vehicle is already shut down", "None, if the parking brake is set": "Relying on the transmission alone regardless of grade or damage", "All four, in every case without exception": "Releasing the parking brake without establishing other control"}, "why": "Apply the approved immobilization procedure, which may include chocking, setting the parking brake and selecting park. Exact wheel placement and safe approach depend on equipment, incident conditions and department procedures."},
  "[\"What must never be applied directly to composite cylinders?\",\"Compressed gas vehicles\",\"Water\"]": {"prompt": "According to DOE guidance for a fire involving a compressed natural gas (CNG) vehicle, why can direct water application to its CNG tanks be hazardous?", "choices": {"Water": "It may cool thermally activated pressure relief devices and interfere with safe venting", "A dry-chemical extinguishing agent": "It always makes the tank vent safely", "A carbon dioxide extinguishing agent": "It guarantees that pressure in an intact tank falls immediately", "A Class A foam solution": "It converts compressed natural gas to a nonflammable gas"}, "why": "DOE cautions that spraying CNG tanks can cool the thermally activated relief device and delay venting, allowing pressure to rise. Follow the particular vehicle emergency response guide, incident command, and exclusion-zone procedures."},
  "[\"What does wetting an exposure accomplish?\",\"Protecting exposures\",\"It keeps the fuel from reaching ignition temperature\"]": {"prompt": "What is the purpose of applying water to a threatened, suitable combustible exposure during a fire?", "choices": {"It keeps the fuel from reaching ignition temperature": "Cool the exposed material and reduce the likelihood it reaches ignition temperature", "It removes the oxygen available at the exposure surface": "Remove all oxygen from the surrounding air", "It establishes a flow path away from the exposed building": "Guarantee it cannot ignite later under any conditions", "It reduces the volume of water needed on the main fire": "Direct hot gases back into the building on fire"}, "why": "Water cooling helps protect suitable exposed fuels from heat and ignition; effectiveness depends on heat exposure, water application and conditions."},
  "[\"What is important for firefighters to stay current with?\",\"Alternative-fuel vehicles\",\"Best practices for mitigating the hazards\"]": {"prompt": "Why must firefighters stay current on alternative-fuel vehicle identification and response procedures?", "choices": {"Best practices for mitigating the hazards": "Vehicle fuels, battery designs and emergency procedures change, affecting safe hazard mitigation", "The resale values of the vehicles involved": "Vehicle resale values determine tactics", "The maintenance schedules of the vehicles": "Consumer fuel-economy labels establish electrical safety", "The fuel economy ratings of each model": "A vehicle’s maintenance interval determines the safest fire attack"}, "why": "Alternative power systems may present electrical, toxic-gas, pressure and movement hazards. Use current training and manufacturer emergency response guides."},
  "[\"Where is the hose line advanced to?\",\"Skill Drill 14-1: preparing for an interior attack\",\"The entry point of the structure\"]": {"prompt": "When staging the attack handline before entering a structure in the course’s interior-attack evolution, where is it brought?", "choices": {"The entry point of the structure": "To the designated entry point, ready for the assigned advance", "The seat of the fire inside the building": "To the seat of the fire before the entry has been authorized", "The far side of the fire compartment": "To the roof even when the incident is on the ground floor", "The top of the interior stairway": "To the far side of the fire compartment before assessing conditions"}, "why": "The setup phase places the line at the designated entry. Once the entry and advance are authorized, the line is advanced according to the incident plan and conditions."},
  "[\"Where should the apparatus be positioned at an outside Class A fire?\",\"Skill Drill 14-13: outside Class A fire\",\"Uphill and upwind of the fire, protecting the scene from traffic\"]": {"prompt": "When positioning apparatus for an outdoor ordinary-combustible fire beside a roadway, what considerations help protect the crew?", "choices": {"Uphill and upwind of the fire, protecting the scene from traffic": "Wind direction, terrain, safe separation from the fire, and protection from traffic", "Downhill and downwind, clear of the smoke plume": "The shortest possible distance to the burning material, regardless of traffic", "Directly beside the fire for the shortest hose lay": "A downwind position that places crews in smoke", "On the far side of the fire from the water supply": "Positioning solely according to the closest water supply"}, "why": "Position according to size-up, traffic control, wind, terrain and deployment needs. Apparatus can shield the work area where appropriate."},
  "[\"What should be on a compressed gas vehicle to identify its power source?\",\"Compressed gas vehicles\",\"Signs or placards\"]": {"prompt": "Which external marking can help identify a vehicle that uses compressed gaseous fuel?", "choices": {"Signs or placards": "A fuel-type sign or placard", "A brightly colored high-voltage cable": "A lockout tag attached by an electrical utility", "An electrical hazard sign on the door": "A conventional license plate alone", "A lockout tag attached by the utility": "A standard tire-pressure label"}, "why": "A fuel identification marking can be a clue, but absence of markings does not rule out alternative fuel; use other identification methods and vehicle-specific information."},
  "[\"What is done after water has been applied in a direct attack?\",\"Skill Drill 14-2: performing a direct attack\",\"Shut the nozzle off and reassess the fire conditions\"]": {"prompt": "During a direct attack on burning ordinary combustible material, what is the goal of applying water to the burning surfaces?", "choices": {"Shut the nozzle off and reassess the fire conditions": "Cool the fuel below its ignition temperature and achieve knockdown, then reassess for remaining fire", "Advance immediately into the next compartment": "Advance to another compartment without assessing remaining fire", "Hand the nozzle over to the backup firefighter": "Use the stream only to cool the ceiling while the fuel keeps burning", "Exit the structure and report to the commander": "Stop applying water as soon as the nozzle reaches the doorway"}, "why": "Direct application cools burning fuel; assess actual conditions and remaining fire rather than treating a rigid nozzle-shutdown sequence as universal."},
  "[\"What causes electrical shock at an electric-drive vehicle?\",\"Electric-drive vehicles\",\"Arcing\"]": {"prompt": "Why should responders treat exposed high-voltage components of a damaged electric vehicle as energized?", "choices": {"Arcing": "High voltage can remain present and cause electric shock through contact or arcing", "Battery acid leaking onto the pavement": "A collision always removes all charge from the battery", "Short circuits in the 12-volt starting system": "Disconnecting the 12-volt battery guarantees every high-voltage part is safe", "A charging cable left connected to the grid": "Orange cable insulation guarantees no electrical hazard"}, "why": "A collision or low-voltage disconnect is not proof that the high-voltage battery or components are de-energized. Follow vehicle-specific emergency response guidance."},
  "[\"How do most gas stations label blended liquid fuel?\",\"Blended liquid fuel vehicles\",\"E85\"]": {"prompt": "Which fuel designation identifies the high-ethanol gasoline blend discussed in the course?", "choices": {"E85": "E85", "CNG": "CNG", "LNG": "LNG", "LPG": "LPG"}, "why": "E85 identifies a high-ethanol gasoline blend; CNG and LNG identify forms of natural gas and LPG commonly denotes propane."},
  "[\"Which materials are given as examples of stacked or piled materials?\",\"Stacked or piled materials\",\"Plastics, tires, and packaging materials\"]": {"prompt": "Which group contains examples of combustible solid materials that could be stored in large stacks?", "choices": {"Plastics, tires, and packaging materials": "Plastics, tires, and combustible packaging", "Natural gas, propane, and liquefied petroleum gas": "Natural gas, propane, and LPG vapors", "Gypsum board, plaster, and lath": "Gypsum board, plaster, and masonry", "Cooling oil, battery acid, and brake fluid": "Liquid cooling oil, brake fluid, and battery electrolyte"}, "why": "Large stacks of combustible solids can support deep-seated fire, obstruct access and present collapse hazards."},
  "[\"What does a charged handline do?\",\"Handlines\",\"It pushes back with significant force\"]": {"prompt": "What force must a firefighter control when water flows from the nozzle of a charged handline?", "choices": {"It pushes back with significant force": "Nozzle reaction that acts opposite the discharged stream", "It becomes lighter and easier to maneuver than when dry": "A force that always moves the nozzle toward the fire", "It holds its shape and position without being supported": "A force that disappears as flow increases", "It reduces the reaction force felt at the nozzle itself": "A force that exists only while the nozzle is closed"}, "why": "Flowing water produces nozzle reaction. A charged line is also heavier and harder to maneuver."},
  "[\"What about the origin of the fire suggests arson?\",\"Signs of arson\",\"Multiple points of origin\"]": {"prompt": "Which finding can be an investigative clue when assessing possible deliberate ignition, but is not conclusive on its own?", "choices": {"Multiple points of origin": "Separate, apparently independent points of origin", "A single clearly identified point of origin": "Any single room containing electrical wiring", "An origin in a room containing electrical wiring": "The presence of a single doorway", "An origin that cannot be determined at all": "An undetermined origin by itself"}, "why": "Apparently independent origins warrant documentation and qualified investigation. Fire spread and other explanations must be evaluated; no single observation proves arson."},
  "[\"Where can attic fires start?\",\"Attic fires\",\"In several different locations\"]": {"prompt": "Why must firefighters consider multiple possible locations when investigating an attic fire?", "choices": {"In several different locations": "Fire can originate in the attic or extend into it through connected concealed spaces", "Only in the attic space itself and nowhere else": "Attic fires can start only at soffit vents", "Only in the basement, spreading up the stud channels": "All attic fires start in a basement", "Only at the soffit vents along the eaves of the roof": "Every attic fire starts at a roof ridge vent"}, "why": "The origin may be in the attic or fire may spread to it through concealed routes depending on construction and conditions."},
  "[\"Why is extra hose allowed to extend past the crossing point?\",\"Skill Drill 14-6: one-firefighter large handline\",\"For maneuverability\"]": {"prompt": "Why does the stationary exterior pressure-loop handline method require a secured crossover rather than an uncontrolled loop?", "choices": {"For maneuverability": "To help stabilize the line and manage nozzle reaction", "To increase the flow at the nozzle": "To increase available pump pressure beyond its rating", "To reduce the reaction force of the line": "To substitute for adequate staffing in an interior attack", "To reach the second firefighter behind": "To permit the operator to leave a flowing handline unattended"}, "why": "The course’s stationary exterior technique uses a controlled crossover to reduce the effort needed to manage reaction. Follow the supervised drill and equipment procedure."},
  "[\"What do buildings under construction lack?\",\"Construction, renovation, and demolition\",\"The fire-resistant features of a finished building\"]": {"prompt": "Why can a building under construction present greater fire hazards than the completed building?", "choices": {"The fire-resistant features of a finished building": "Required fire-resistive features or fire-protection systems may be incomplete", "Any combustible materials on the premises": "The site is always free of combustible materials", "Access for the responding fire apparatus": "Responding apparatus can never reach the site", "An electrical service of any kind at all": "Electrical service is absent at every construction site"}, "why": "Construction can expose combustible materials and leave compartmentation and protection systems incomplete; actual conditions must be assessed."},
  "[\"When is command notified during an outside Class A fire?\",\"Skill Drill 14-13: outside Class A fire\",\"When the fire is under control\"]": {"prompt": "What status should a crew communicate to incident command after gaining control of an outdoor Class A fire?", "choices": {"When the fire is under control": "The fire is under control, along with relevant remaining hazards or resource needs", "Before the attack line is deployed": "The crew is no longer accountable to command", "Only after the crews return to service": "The incident is automatically terminated and no overhaul is needed", "Only if additional resources are needed": "The fire’s cause has been conclusively established"}, "why": "Report operational progress and hazards to incident command; a control report does not eliminate the need for other updates, overhaul, or command authorization."},
  "[\"Through what are the low-pressure areas accessible?\",\"Flow path\",\"Doorways and window openings\"]": {"prompt": "Which building openings can form part of the flow path through which air or hot fire gases move?", "choices": {"Doorways and window openings": "Doorways and windows", "The concealed voids behind the interior wall finishes": "Only closed wall cavities with no connections to other spaces", "The underground utility vault beneath the structure": "Only sealed underground utility ducts", "The soffit vents on the uphill side of the building": "Only the building’s lowest foundation wall"}, "why": "Openings can become intake or exhaust portions of a flow path according to pressure, temperature, geometry and wind. Control openings and coordinate ventilation with suppression."},
  "[\"Which tools are used to remove building material over a hidden fire?\",\"Skill Drill 14-12: concealed-space fires\",\"An axe or Halligan tool\"]": {"prompt": "During safe overhaul of an ordinary interior ceiling with suspected concealed fire, which type of hand tool is specifically designed to extend reach and pull ceiling material?", "choices": {"An axe or Halligan tool": "A pike pole or ceiling hook", "A set of wire cutters": "A coupling spanner", "A hose strap and webbing": "A wheel chock", "A pike pole only": "A hose clamp"}, "why": "Pike poles and ceiling hooks are pushing/pulling tools used to open suitable material; another tool such as an axe or Halligan may be appropriate depending on material. Assess structural, electrical and other hazards first."},
  "[\"How does the nozzle firefighter hold the hose before attacking the fire?\",\"Skill Drill 14-7: two-firefighter large handline\",\"Cradled on the hip, grasping the nozzle with one hand and supporting the hose with the other\"]": {"prompt": "When two firefighters operate a large attack handline, what is the backup firefighter’s primary role?", "choices": {"Cradled on the hip, grasping the nozzle with one hand and supporting the hose with the other": "Help stabilize and control the hose behind the nozzle operator", "Across both shoulders with both hands on the bale": "Operate the nozzle controls instead of the designated nozzle operator", "Under both arms with the nozzle at waist height": "Leave the hose unsupported while water is flowing", "On the ground with one boot holding it in place": "Remove the coupling while the line is charged"}, "why": "The nozzle firefighter operates the nozzle while the backup firefighter assists in controlling reaction forces and maneuvering the line. Actual body position follows the training evolution and department procedures."},
  "[\"How should a firefighter stand if operating a handline from a standing position?\",\"Handline body posture\",\"Feet shoulder-width apart, leaning forward a little\"]": {"prompt": "When operating a handline from a standing position, what is the purpose of maintaining a stable, balanced stance with appropriate hose support?", "choices": {"Feet shoulder-width apart, leaning forward a little": "Control nozzle reaction and avoid being pushed off balance", "Feet together, standing fully upright and square to the fire": "Eliminate nozzle reaction regardless of water flow", "Feet crossed, with the weight carried on the trailing leg": "Allow the operator to work without any backup or crew support", "Feet wide apart, leaning back against the weight of the hose": "Increase the nozzle pressure by body position alone"}, "why": "A balanced stance and appropriate hose support help manage reaction forces; exact foot placement depends on the approved technique, position and equipment."},
  "[\"When can one firefighter operate a large handline?\",\"Large handlines\",\"When it is firmly anchored\"]": {"prompt": "In the course’s stationary exterior large-handline method, what enables a single trained operator to control the hose?", "choices": {"When it is firmly anchored": "The hose is properly anchored or secured in the prescribed stationary setup", "When the nozzle has been set to a wide fog pattern": "The nozzle is set to wide fog regardless of reaction force", "When the fire has already been knocked down": "The fire has already been knocked down, regardless of nozzle reaction", "When a backup firefighter is three feet behind": "The line is left unsupported"}, "why": "The example is a stationary exterior technique. Advancing and maneuvering a large line require suitable staffing and adherence to department procedure and equipment limits."},
  "[\"What happens when lithium-ion traction battery cells are damaged?\",\"Lithium-ion traction batteries\",\"They short circuit and start to overheat\"]": {"prompt": "What can happen inside a damaged lithium-ion traction battery cell?", "choices": {"They short circuit and start to overheat": "An internal short circuit may cause overheating and thermal runaway", "They discharge safely and become inert": "The cell necessarily discharges safely and becomes inert", "They seal themselves against further damage": "The cell always seals itself against further damage", "They transfer their charge to the 12-volt battery": "The cell transfers all its charge to the 12-volt battery"}, "why": "Damage can trigger an internal short and self-heating that may spread to other cells. Treat battery components as energized."},
  "[\"Why is the hydrant valve opened again at the residual hydrant?\",\"Skill drill 10-5 flow test with a Pitot gauge\",\"To fill the hydrant barrel\"]": {"prompt": "During a two-hydrant flow test using a dry-barrel residual hydrant, why is its valve opened after an appropriate cap gauge is attached?", "choices": {"To fill the hydrant barrel": "To fill and pressurize the hydrant barrel so the pressure gauge can measure the system", "To flush the barrel a second time": "To flush test water out of the gauge connection", "To release pressure before the cap gauge is fitted": "To empty the hydrant barrel before reading pressure", "To let water flow while the Pitot reading is taken": "To discharge water through the flow hydrant at that location"}, "why": "Opening the dry-barrel test hydrant fills and pressurizes its barrel. The cap gauge measures system pressure; the separate flow hydrant is used for the test discharge. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 10, Skill drill 10-5 flow test with a Pitot gauge; Chapter 10 lecture outline, Testing Fire Hydrants."},
  "[\"What must be removed to stop the combustion process?\",\"Fire suppression and fire attack\",\"One of the three components of the fire triangle\"]": {"prompt": "Under the fire tetrahedron model, how can combustion be interrupted?", "choices": {"One of the three components of the fire triangle": "Remove or sufficiently reduce heat, fuel or oxidizer, or interrupt the sustaining chemical reaction", "All four sides of the fire tetrahedron at the same moment": "Remove every element of the tetrahedron simultaneously", "Every trace of the products of combustion from the compartment": "Remove smoke alone regardless of combustion", "The entire fuel load before any water is applied to the fire": "Increase the fuel temperature to maintain ignition"}, "why": "The fire triangle identifies heat, fuel and oxidizer. The tetrahedron includes the sustaining chemical chain reaction; interrupting that reaction is also an extinguishment mechanism. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 14, Fire suppression and fire attack; Chapter 5 and 14 course outlines, Fire Tetrahedron and Suppression."},
  "[\"Why should fog patterns not be used on the flow path?\",\"Flow path\",\"They can change the flow path\"]": {"prompt": "When selecting an exterior stream to apply water through an opening while limiting air entrainment, why might a fog pattern be unsuitable?", "choices": {"They can change the flow path": "Fog can entrain more air and alter gas movement or block exhaust flow compared with an appropriately directed solid or straight stream", "They cannot reach far enough into the compartment": "Fog eliminates all gas movement", "They generate too little steam to cool the hot gases": "A fog nozzle is incapable of delivering water", "They require two firefighters rather than one to control": "A straight stream always increases air entrainment more than a fog pattern"}, "why": "FSRI research demonstrates that stream pattern, motion and length affect air entrainment. Choose streams based on tactical objective and incident coordination; fog patterns have legitimate other uses. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 14, Flow path; FSRI Impact of Fire Attack on Firefighter Safety, Air Entrainment."},
  "[\"Which burn evidence suggests arson?\",\"Signs of arson\",\"Unusual burn patterns\"]": {"prompt": "Why should unusual burn patterns at a fire scene be documented and preserved for qualified investigators?", "choices": {"Unusual burn patterns": "They may help reconstruct fire development but cannot by themselves establish deliberate ignition", "Charring that is heaviest at the point of origin": "Any unusual pattern alone proves arson", "Smoke staining on the ceiling of the room": "All charring patterns are conclusive proof of origin", "Spalling of the concrete floor in the room": "Firefighters should destroy unusual patterns to prevent confusion"}, "why": "Ventilation, fuel arrangement and suppression affect patterns. Investigators consider patterns with other physical evidence and validated methods; patterns alone do not prove arson. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 14, Signs of arson; NIJ Fire Investigation."},
  "[\"What about the contents of a building suggests arson?\",\"Signs of arson\",\"Valuable items moved or removed\"]": {"prompt": "Which observation about a building’s contents may be worth documenting for a fire investigator without treating it as proof of arson?", "choices": {"Valuable items moved or removed": "Apparently unusual removal or movement of valuable items before the fire", "Furniture left exactly where it normally stands": "Any item remaining in its normal position automatically proves deliberate ignition", "Contents destroyed evenly throughout the building": "Uniform damage conclusively identifies a perpetrator", "Personal effects found in the bedrooms as usual": "Personal effects found in a bedroom conclusively establish the fire cause"}, "why": "Unusual contents arrangements can be investigative clues, but cause determinations require qualified analysis of the scene and evidence. Do not infer arson from a single clue. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 14, Signs of arson; NIJ Fire Investigation."},
  "[\"What is the minimum rate at which master streams deliver water?\",\"Master stream appliances\",\"350 gpm\"]": {"prompt": "In the fifth-edition course’s definition of a master stream, what minimum flow rate is used for textbook recall?", "choices": {"350 gpm": "350 gpm", "150 gpm, which is the flow of an ordinary attack handline": "150 gpm, which is the flow of an ordinary attack handline", "1,500 gpm, which the most common appliance can deliver": "1,500 gpm, which the most common appliance can deliver", "2,000 gpm, which is the highest rate they may reach": "2,000 gpm, which is the highest rate they may reach"}, "why": "The course uses 350 gpm as its threshold. Appliance ratings, design, flow and department practices vary. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 14, Master stream appliances; Chapter 14 lecture outline, Handlines and Master Stream Appliances."},
  "[\"What agent removes the need for manual overhaul at a trash fire?\",\"Trash container fires\",\"Class A foam\"]": {"prompt": "How can Class A foam help with extinguishing ordinary combustible rubbish in a trash container?", "choices": {"Class A foam": "It can improve water penetration and wetting, reducing the amount of manual overhaul needed in some situations", "Dry chemical discharged into the container": "It removes every possible need to inspect for concealed burning", "Carbon dioxide applied from a portable unit": "It is suitable for every combustible-metal or hazardous-material fire", "A halogenated extinguishing agent": "It guarantees the fire cannot rekindle"}, "why": "Class A foam improves wetting and penetration for suitable ordinary combustibles and can reduce manual overhaul. Verify extinguishment and monitor for rekindling; assess the actual materials and hazards. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 14, Trash container fires; Chapter 14 lecture outline, Trash Container and Rubbish Fires."},
  "[\"How often should additional firefighters pick up the hose on a ladder?\",\"Advancing up a ladder\",\"About every 25 ft\"]": {"prompt": "In the particular attack-line advancement up a ladder example in the fifth-edition lecture outline, approximately how far apart do additional firefighters pick up the hose?", "choices": {"About every 25 ft": "About every 25 ft", "About every 10 ft": "About every 10 ft", "About every 50 ft": "About every 50 ft", "At each coupling along the length of the line": "At each coupling along the length of the line"}, "why": "The course example uses about 25-foot intervals. The actual technique and staffing must account for safe ladder loading, hose weight and equipment procedures. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 13, Advancing up a ladder; Chapter 13 lecture outline, Advancing an Attack Line Up a Ladder."},
  "[\"What must ground ladders be able to withstand?\",\"Cleaning ladders\",\"Extreme conditions\"]": {"prompt": "Why do fire-service ground ladders need regular cleaning, inspection and maintenance?", "choices": {"Extreme conditions": "To identify wear, damage or defects that can affect safe performance under emergency conditions", "Only the loads placed on them in training": "To guarantee they cannot fail under extreme fire exposure", "Only exposure to normal weather outdoors": "To eliminate the need for service tests", "Only the weight of a single firefighter": "To make the manufacturer’s load limits unnecessary"}, "why": "Emergency ladders are exposed to demanding conditions. Cleaning helps make defects visible; inspection and testing are required under applicable procedures. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 12, Cleaning ladders; Chapter 12 lecture outline, Cleaning, Inspection, Maintenance, Service Testing and Storing."},
  "[\"Why is a roof sounded?\",\"Dismounting the ladder\",\"To check for stability before stepping onto the surface\"]": {"prompt": "When checking a roof before dismounting a ladder, what is the purpose and limitation of sounding the roof?", "choices": {"To check for stability before stepping onto the surface": "It provides one clue about surface conditions, but cannot prove the supporting structure is safe", "To warn any firefighters working below the roof": "A solid sound guarantees the roof cannot collapse", "To locate the ridge line beneath the covering": "It replaces assessment of fire conditions and construction type", "To set the roof hooks over the peak securely": "It proves engineered roof systems are undamaged"}, "why": "Sounding is only one assessment technique. Fire-weakened floors and roofs can fail without warning, including engineered systems that may not feel weak. Evaluate construction, conditions and incident command’s risk assessment. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 12, Dismounting the ladder; NIOSH Structure Fires; USFA engineered wood guidance."},
  "[\"What deposits can develop in a hose that is stored wet?\",\"Cleaning and storing hose\",\"Hard water deposits\"]": {"prompt": "Why can storing fire hose while wet cause mineral buildup when the remaining water contains dissolved minerals?", "choices": {"Hard water deposits": "As water evaporates, dissolved minerals can remain as deposits", "Mineral scale on the jacket": "Moisture converts hose fabric into metal", "Rust from the braided reinforcement": "Water pressure increases without a pump", "Salt deposits from the municipal supply": "The hose automatically removes all dissolved minerals"}, "why": "Hard-water deposits and mineral scale describe the same general problem; wet storage also promotes mold and mildew. Clean and store hose according to manufacturer instructions. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 11, Cleaning and storing hose; Chapter 11 lecture outline, Storing Wet Hose."},
  "[\"How should outlet threads be left after inspection?\",\"Inspecting hydrants\",\"Lightly greased\"]": {"prompt": "After inspecting hydrant outlet threads, how does the course describe their condition when the water utility and manufacturer permit lubrication?", "choices": {"Lightly greased": "Lightly greased", "Painted": "Painted", "Dry and bare": "Dry and bare", "Wrapped so that debris cannot reach them": "Wrapped so that debris cannot reach them"}, "why": "The course describes lightly lubricated outlet threads. Use only utility-approved products and procedures appropriate to the hydrant and water system. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 10, Inspecting hydrants; Chapter 10 lecture outline, Inspecting Fire Hydrants."},
  "[\"What do firefighters at the residual hydrant record at the same time?\",\"Testing hydrants\",\"The residual pressure reading at that hydrant\"]": {"prompt": "During a two-hydrant flow test, while the flow-hydrant discharge measurement is being taken, what do firefighters record at the residual hydrant?", "choices": {"The residual pressure reading at that hydrant": "The residual pressure reading at that hydrant", "The static pressure reading": "The static pressure reading", "The flow rate in gallons per minute": "The flow rate in gallons per minute", "The inside diameter of the outlet orifice": "The inside diameter of the outlet orifice"}, "why": "Record the residual pressure while the test water is flowing. The initial pressure before the test is static pressure. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 10, Testing hydrants; Chapter 10 lecture outline, Testing Fire Hydrants."},
  "[\"In what pattern are water mains laid out?\",\"Water mains\",\"A grid pattern\"]": {"prompt": "Which water-main arrangement is designed to supply an interconnected distribution area from more than one direction?", "choices": {"A grid pattern": "A grid pattern", "A radial pattern": "A radial pattern", "A series of dead ends": "A series of dead ends", "Whatever pattern the streets of the municipality follow": "Whatever pattern the streets of the municipality follow"}, "why": "A gridded system provides interconnected paths, unlike a dead-end main. Municipal systems can contain different layouts, including dead ends. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 10, Water mains; Chapter 10 lecture outline, Water Mains."},
  "[\"Which hose equipment influences friction loss?\",\"Friction loss\",\"Valves or hose appliances applied to the hose\"]": {"prompt": "Which added component can create an additional pressure loss in a flowing fire hose system?", "choices": {"Valves or hose appliances applied to the hose": "A restrictive valve or hose appliance through which water flows", "The nozzle alone": "A noncontact hose-bed label", "The couplings alone": "A flashlight carried by the nozzle firefighter", "Any chafing blocks placed beneath the hose": "An empty equipment rack beside the hose"}, "why": "Friction and other flow losses depend on hose length, diameter, flow and restrictions such as valves, appliances, fittings and nozzles. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 10, Friction loss; Chapter 10 lecture outline, Fire Hydraulics."},
  "[\"Where are the source, treatment facility, and storage located in a gravity-feed system?\",\"Gravity-feed systems\",\"On high ground\"]": {"prompt": "In the course’s purely gravity-fed municipal water-supply example, where is the source, treatment facility and storage shown relative to the users?", "choices": {"On high ground": "On high ground", "In the valley with the end users": "In the valley with the end users", "At the midpoint of the distribution grid": "At the midpoint of the distribution grid", "Wherever the geographic features of the area happen to allow": "Wherever the geographic features of the area happen to allow"}, "why": "The example places them on higher ground so elevation provides pressure. Actual water systems may combine pumping and elevated storage. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 10, Gravity-feed systems; Chapter 10 lecture outline, Gravity-Feed System."},
  "[\"Which pressure is measured while water is flowing?\",\"Types of pressure\",\"Residual pressure\"]": {"prompt": "In a hydrant flow test, what is the pressure remaining in the distribution system while water is being discharged from the flow hydrant?", "choices": {"Residual pressure": "Residual pressure", "Static pressure": "Static pressure", "Normal operating pressure": "Normal operating pressure", "Head pressure, which is another name for elevation pressure": "Head pressure, which is another name for elevation pressure"}, "why": "Residual pressure is the remaining pressure while test water is flowing. Static pressure is measured before the test discharge. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 10, Types of pressure; Chapter 10 lecture outline, Pressure."},
  "[\"Through what is Class B foam discharged?\",\"Class B foam extinguishers\",\"An air-aspirating nozzle\"]": {"prompt": "In the course’s description of a traditional air-aspirated Class B foam portable extinguisher, through what type of nozzle is the solution discharged?", "choices": {"An air-aspirating nozzle": "An air-aspirating nozzle", "A misting nozzle": "A misting nozzle", "A siphon tube": "A siphon tube", "A fixed horn on the valve": "A fixed horn on the valve"}, "why": "The example uses an air-aspirating nozzle to produce foam. Other listed extinguishers and foam delivery equipment can differ. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 9, Class B foam extinguishers; Chapter 9 lecture outline, Class B Foam Fire Extinguishers."},
  "[\"What does each extinguisher's rating identify?\",\"Classification and rating\",\"The classes of fires for which it is both safe and effective\"]": {"prompt": "What do the letter classifications on a portable fire extinguisher’s rating label identify?", "choices": {"The classes of fires for which it is both safe and effective": "The classes of fire for which the extinguisher is listed and suitable", "The maximum size of fire it can extinguish": "The exact maximum fire size it can extinguish in any conditions", "The occupancy in which it must be installed": "The building occupancy in which it must be installed", "The interval at which it must be tested": "The interval before its next hydrostatic test"}, "why": "The letters identify the suitable fire classes. Numerical ratings for Classes A and B provide additional capacity information and do not guarantee success in every situation. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 9, Classification and rating; Chapter 9 lecture outline, Classification and Rating."},
  "[\"Which warehouse commodities fall in the ordinary hazard class?\",\"Ordinary hazard areas\",\"Class I and Class II commodities\"]": {"prompt": "In extinguisher hazard classification, which warehouse commodity example does the course associate with ordinary (moderate) hazard, assuming the overall fuel quantity and fire conditions are appropriate?", "choices": {"Class I and Class II commodities": "Storage of Class I and Class II commodities", "Class I and Class III commodities": "High-piled combustible plastics in every configuration", "Class II and Class III commodities": "Bulk flammable-liquid process storage", "Class III, Class IV, and Class V commodities": "Combustible-metal powder manufacturing"}, "why": "The outline provides Class I and II commodity storage as an ordinary-hazard example. Classification depends on actual combustible quantity, arrangement and anticipated intensity, not the commodity label alone. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 9, Ordinary hazard areas; Chapter 9 lecture outline, Ordinary Hazard."},
  "[\"What identification is checked during inspection?\",\"Inspection\",\"Proper identification with type and rating\"]": {"prompt": "When inspecting a portable fire extinguisher’s fire classification marking, what information should the label identify?", "choices": {"Proper identification with type and rating": "Proper identification with type and rating", "The serial number of the cylinder": "The serial number of the cylinder", "The name of the servicing company": "The name of the servicing company", "The date of manufacture": "The date of manufacture"}, "why": "Check that the type and rating are properly identified. Other inspection checks can include service tags, condition and accessibility. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 9, Inspection; Chapter 9 lecture outline, Inspection."},
  "[\"In what is the fire load measured in the chapter summary?\",\"Fire load\",\"The weight of combustibles per square foot\"]": {"prompt": "In fire-protection engineering, what does fire-load density represent?", "choices": {"The weight of combustibles per square foot": "Potential heat energy from combustible materials per unit floor area", "The energy content per square foot": "The amount of oxygen per unit volume", "The volume of combustibles per square foot": "The current rate of heat release from a fire", "The heat release rate per square foot": "The water pressure needed at a hydrant"}, "why": "Fire-load density is potential combustion energy per area, commonly MJ/m². Combustible mass per area is a simplified weight-based indicator, but materials have different heat of combustion. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 9, Fire load; NIST Technical Note 1681; NFPA Fire Protection Research Foundation, Digitized Fuel Load Survey Methodology."},
  "[\"Which extinguisher can firefighters recharge themselves?\",\"Recharging\",\"A typical 2.5-gal stored-pressure water-type\"]": {"prompt": "Which portable extinguisher does the fifth-edition course describe as an example that appropriately trained and authorized firefighters may be able to recharge using approved procedures?", "choices": {"A typical 2.5-gal stored-pressure water-type": "A typical 2.5-gal stored-pressure water-type", "A typical 2.5-gal dry-chemical unit": "A typical 2.5-gal dry-chemical unit", "A typical 5-gal backpack unit": "A typical 5-gal backpack unit", "A typical CO2 unit": "A typical CO2 unit"}, "why": "The example is a 2.5-gallon stored-pressure water extinguisher. Recharging requires qualification, correct equipment and manufacturer instructions; do not assume any extinguisher can be refilled by any firefighter. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 9, Recharging; Chapter 9 lecture outline, Recharging."},
  "[\"What makes the throw bag float?\",\"Throwline\",\"A layer of sponge foam\"]": {"prompt": "In the floating throw-bag construction described in the fifth-edition course, which material provides flotation?", "choices": {"A layer of sponge foam": "A layer of sponge foam", "The air trapped inside the bag": "The air trapped inside the bag", "A sealed air chamber in the base": "A sealed air chamber in the base", "The buoyancy of the rope itself": "The buoyancy of the rope itself"}, "why": "The example uses a foam layer. Actual throw-bag and rope designs can use different flotation arrangements. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 8, Throwline; Chapter 8 lecture outline, Throwline for Water Rescue."},
  "[\"What may be used to remove dirt, debris, and dust from tools, if appropriate?\",\"Cleaning hand tools\",\"Water streams\"]": {"prompt": "When cleaning a suitable nonpowered hand tool, what may be used to rinse away loose dirt, debris and dust if its manufacturer permits?", "choices": {"Water streams": "Water streams", "A parts washer": "A parts washer", "Compressed air only": "Compressed air only", "A wire brush drawn along the length of the handle": "A wire brush drawn along the length of the handle"}, "why": "A water stream can remove loose contamination from suitable tools. Follow manufacturer procedures, particularly for power tools and electrical or other sensitive equipment. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 7, Cleaning hand tools; Chapter 7 lecture outline, Cleaning and Inspecting Hand Tools."},
  "[\"How many days without use call for the fuel to be drained?\",\"Cleaning power tools\",\"More than 15\"]": {"prompt": "Under the fifth-edition lecture outline’s example maintenance schedule for a gasoline-powered tool, after how much anticipated nonuse does it suggest draining the fuel?", "choices": {"More than 15": "More than 15", "More than 7": "More than 7", "More than 30": "More than 30", "More than 60, counted from the last time the tool was started": "More than 60, counted from the last time the tool was started"}, "why": "The example uses more than 15 days. Actual storage procedures differ by engine, fuel type, stabilizer and manufacturer; follow equipment instructions and department policy. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 7, Cleaning power tools; Chapter 7 lecture outline, Cleaning and Inspecting Power Tools."},
  "[\"Where is the front door of a Cape Cod home?\",\"Cape Cod homes\",\"Centered at the front, flanked by windows\"]": {"prompt": "In the traditional symmetrical Cape Cod house shown in the course, where is the front entrance typically located?", "choices": {"Centered at the front, flanked by windows": "Centered at the front, flanked by windows", "At grade between two floors": "At grade between two floors", "Off to one side of the front": "Off to one side of the front", "Behind an attached garage": "Behind an attached garage"}, "why": "A centered front door flanked by windows is characteristic of this traditional layout; alterations and individual designs can differ. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 6, Cape Cod homes; Chapter 6 lecture outline, Cape Cod Homes."},
  "[\"Of what are the interior structural and nonstructural members in Type III construction made?\",\"Type III construction\",\"Wood, gypsum board, or plaster\"]": {"prompt": "Which materials may be found in the interior framing and finishes of ordinary Type III construction, despite its generally noncombustible exterior walls?", "choices": {"Wood, gypsum board, or plaster": "Wood framing and finishes such as gypsum board or plaster", "Reinforced concrete poured around embedded steel reinforcing bars": "Only structural concrete throughout", "Protected structural steel coated to insulate it from fire heat": "Only protected structural steel throughout", "Masonry units stacked in courses and bonded in place with mortar": "Only masonry units throughout"}, "why": "Type III construction generally has noncombustible exterior walls, with permitted interior materials depending on code and design. Wood framing and gypsum or plaster finishes are common examples. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 6, Type III construction; Chapter 6 lecture outline, Type III Ordinary Construction."},
  "[\"Where is the staircase in a Colonial home?\",\"Colonial homes\",\"In the center of the hallway, aligned near the front door\"]": {"prompt": "In the traditional center-hall Colonial home layout illustrated by the course, where is the staircase typically located?", "choices": {"In the center of the hallway, aligned near the front door": "In the center of the hallway, aligned near the front door", "Off to one side of the facade": "Off to one side of the facade", "In a variety of locations": "In a variety of locations", "At the entry landing": "At the entry landing"}, "why": "A central staircase near the front entrance is a characteristic of a center-hall Colonial design, but individual floor plans vary. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 6, Colonial homes; Chapter 6 lecture outline, Colonial Homes."},
  "[\"Where are the majority of fires?\",\"Single-family dwelling types\",\"In residential structures and single-family dwellings\"]": {"prompt": "Which occupancy is a major focus of residential fire-response and preincident planning in the course’s single-family dwelling section?", "choices": {"In residential structures and single-family dwellings": "Single-family residential structures", "In single-story warehouses": "Only high-rise office towers", "In high-rise office towers": "Only industrial warehouses", "In buildings under demolition": "Only buildings under demolition"}, "why": "Residential dwelling construction and layout are important for preincident planning. The question avoids treating a broad, time-dependent fire statistic as universal. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 6, Single-family dwelling types; Chapter 6 lecture outline, Single-Family Dwelling Types."},
  "[\"What do flames indicate?\",\"Reading smoke\",\"What is happening now\"]": {"prompt": "When assessing an active structure fire, which statement best describes the relationship between visible flame and smoke observations?", "choices": {"What is happening now": "Visible flame indicates current burning, while smoke characteristics and trends can help assess fire development", "Where the fire is going next": "Visible flames alone establish the precise origin and cause of every fire", "How long the fire has been burning": "Smoke color alone proves the presence of a specific fuel", "What material first ignited": "Absence of visible flames means all fire is extinguished"}, "why": "The course distinguishes what visible flames reveal about current burning from changes in smoke that can aid assessment. No single observation establishes fire conditions or cause. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 5, Reading smoke; Chapter 5 lecture outline, Reading Smoke."},
  "[\"What must be considered alongside the volume of smoke?\",\"Reading smoke\",\"The size of the building\"]": {"prompt": "When estimating fire size from observed smoke volume, why should a firefighter consider the size of the building?", "choices": {"The size of the building": "The same observed smoke volume can represent different conditions in a small building versus a much larger building", "The direction of the wind": "Building size makes smoke analysis unnecessary", "The time since the alarm was received": "All buildings produce identical smoke volumes", "The number of openings in the structure": "A larger building guarantees a larger fire"}, "why": "Smoke volume must be interpreted in context, including the size and ventilation of the building and changing conditions. Other smoke characteristics and wind also matter. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 5, Reading smoke; Chapter 5 lecture outline, Reading Smoke—Volume."},
  "[\"How does light energy travel?\",\"Energy\",\"As thermal radiation\"]": {"prompt": "By what mechanism does electromagnetic energy from a fire travel through space, including radiant heat?", "choices": {"As thermal radiation": "Radiation", "By conduction through solids": "Conduction through solids", "By convection in a gas or liquid": "Convection in a fluid", "Through molecular bonds in a compound": "Movement of solid fuel particles"}, "why": "Light and infrared energy travel as electromagnetic radiation. Thermal radiation is electromagnetic energy associated with temperature; light is not limited to thermal radiation. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 5, Energy; Chapter 5 lecture outline, Light Energy and Thermal Radiation."},
  "[\"On what are the five classes of fire based?\",\"Classes of fire\",\"The type of fuel\"]": {"prompt": "What primarily distinguishes the five U.S. letter classes of fire?", "choices": {"The type of fuel": "Type of burning fuel or, for Class C, the presence of energized electrical equipment", "The temperature of the fire": "Size of the fire compartment", "The stage of the fire's development": "Temperature of the flame alone", "The size of the compartment involved": "Age of the structure"}, "why": "Class A, B, D and K distinguish fuel types; Class C identifies energized electrical equipment, where the extinguishing agent must be suitable for that electrical hazard. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 5, Classes of fire; Chapter 5 lecture outline, Classes of Fire."},
  "[\"What are modern houses furnished with?\",\"Modern structures\",\"Furniture and accessories made of plastics and petroleum-based products\"]": {"prompt": "Compared with many traditional furnishings, what combustible materials are common in modern residential furnishings?", "choices": {"Furniture and accessories made of plastics and petroleum-based products": "Synthetic plastics and petroleum-based products", "Furniture made predominantly of solid hardwoods and natural fibers": "Only solid hardwoods and natural fibers", "Furnishings that have been treated with fire-retardant chemicals": "Only noncombustible masonry", "Contents that are lighter and therefore add less to the fuel load": "Only metals with no combustible components"}, "why": "Modern contents often include synthetic materials, which can contribute to rapid fire growth. Actual furnishing types vary. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 5, Modern structures; Chapter 5 lecture outline, Fire Behavior in Modern Structures."},
  "[\"When is a tag line attached?\",\"Hoisting\",\"When hoisting large equipment\"]": {"prompt": "Why is a tag line attached to a large object being hoisted in the course’s equipment-hoisting example?", "choices": {"When hoisting large equipment": "To allow ground personnel to guide the object and reduce unwanted spinning", "When hoisting any equipment": "To carry the entire object weight instead of the hoisting rope", "When hoisting above the second floor": "To replace the rated lifting attachment", "When hoisting a charged hose line": "To allow someone to stand directly beneath the suspended object"}, "why": "A tag line guides and controls a suspended object from a safe position. The course recommends one for large items; other loads may also need a tag line according to the lift plan. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 8, Hoisting; Chapter 8 lecture outline, Hoisting Large Objects."},
  "[\"How does NFPA 1140 define a municipal water system?\",\"Municipal water systems\",\"A system with water pipes servicing hydrants, designed to furnish a minimum of 250 gpm at 20 psi residual for 2 hours\"]": {"prompt": "Which description identifies a municipal water-supply system used for fire protection?", "choices": {"A system with water pipes servicing hydrants, designed to furnish a minimum of 250 gpm at 20 psi residual for 2 hours": "A publicly operated system that distributes water through mains and provides hydrants for fire protection", "Any water system owned by a local government": "An isolated static pond with a draft pipe but no municipal distribution mains", "A system of underground pipes that carries treated water to end users": "A privately owned system separate from public water distribution", "A privately owned system that operates apart from the public supply": "A tank carried only on a mobile water-supply apparatus"}, "why": "Municipal systems distribute water through mains and may supply hydrants. Design flows, duration and residual pressure depend on applicable requirements and system capability. The question no longer treats a specific figure as a universal definition. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 10, Municipal water systems; Chapter 10 lecture outline, Municipal Water Systems."},
  "[\"Which angle is safer for bringing a victim down?\",\"Vertical reach and angles\",\"The 60-degree angle, because of its shallower slope\"]": {"prompt": "Which ground-ladder angle does the fifth-edition course designate as the rescue angle for its specific victim-removal technique?", "choices": {"The 60-degree angle, because of its shallower slope": "The 60-degree angle, because of its shallower slope", "The 75-degree angle, because it is more stable": "The 75-degree angle, because it is more stable", "The 90-degree angle, because reach is greatest": "The 90-degree angle, because reach is greatest", "The 75-degree angle, because it gives the greatest vertical reach": "The 75-degree angle, because it gives the greatest vertical reach"}, "why": "The course contrasts the approximately 60-degree rescue angle with the 75-degree climbing angle. A shallower angle does not automatically make any ladder placement safe; follow ladder manufacturer and department requirements. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 12, Vertical reach and angles; Chapter 12 lecture outline, Vertical Reach and Angles."},
  "[\"What must be ensured about your safety?\",\"Skill Drill 9-2 Class A Fire with Stored-Pressure Water\",\"That you have an exit route from the fire and do not turn your back on it\"]": {"prompt": "When using an appropriate portable extinguisher on a small incipient Class A fire, what escape consideration is essential?", "choices": {"That you have an exit route from the fire and do not turn your back on it": "Maintain a safe exit route and do not allow fire to cut off escape", "That a charged hose line is standing by": "Move deeper into the room until the exit is behind the fire", "That you are wearing SCBA": "Continue even if smoke prevents visibility of the exit", "That a second firefighter is present": "Remain inside regardless of fire growth"}, "why": "Maintain an unobstructed escape path. Firefighter PPE, SCBA, backup and operational procedures depend on conditions and department requirements. Never use a portable extinguisher beyond safe conditions. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 9, Skill Drill 9-2 Class A Fire with Stored-Pressure Water; Chapter 9, Skill Drill 9-2."},
  "[\"For what should life safety rope only be used?\",\"Life safety rope\",\"Life-saving purposes\"]": {"prompt": "What distinguishes approved life-safety rope from utility rope in the fire service?", "choices": {"Life-saving purposes": "It is designed and rated for life-safety applications involving human loads, including approved rescue training", "Rescue and training evolutions only": "It may be used for any utility task without regard to inspection", "Operations above ground level": "It is any rope used above ground level", "Technical rescue operations": "It is defined only by its color"}, "why": "Life-safety rope is rated for intended human-load uses and maintained under applicable requirements. Utility rope must not substitute for required life-safety rope. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 8, Life safety rope; Chapter 8 lecture outline, Life Safety Rope."},
  "[\"What is the advantage of the webbing sling drag?\",\"Emergency drags\",\"It allows for faster removal from the dangerous area\"]": {"prompt": "What is a practical advantage of a properly prepared webbing sling for emergency victim drags?", "choices": {"It allows for faster removal from the dangerous area": "It provides a secure grip that can help expedite removal from immediate danger", "It requires no equipment to be carried by the rescuer": "It requires no equipment whatsoever", "It can be performed by a single firefighter crawling": "It guarantees complete spinal immobilization", "It keeps the victim's spine fully immobilized throughout": "It eliminates the need to assess the victim and hazards"}, "why": "The course identifies a secure grip and faster removal as advantages. It does not guarantee spinal immobilization; select techniques according to urgency, victim condition, training and procedure. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 17, Emergency drags; Chapter 17 lecture outline, Webbing Sling Drag."},
  "[\"What must not be done for a victim who has contacted energized electrical equipment?\",\"Utility hazards\",\"Rushing to assist them\"]": {"prompt": "A victim is in contact with potentially energized electrical equipment. What must rescuers avoid until qualified personnel establish safe conditions?", "choices": {"Rushing to assist them": "Direct contact with the victim or energized equipment", "Communicating with them": "Notifying the utility and incident command", "Calling for the utility provider": "Establishing an exclusion perimeter", "Establishing a perimeter around them": "Requesting qualified electrical-rescue assistance"}, "why": "Do not rush into contact with energized electrical equipment or a victim who may still be energized. Keep safe distance and coordinate isolation and rescue with qualified personnel. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 27, Utility hazards; Chapter 27 lecture outline, Mitigating Utility Hazards."},
  "[\"In Skill Drill 16-13, what is checked about the throttle trigger?\",\"Skill Drill 16-13 readiness check\",\"That it operates smoothly\"]": {"prompt": "During the course’s powered ventilation-equipment readiness check, which condition indicates proper throttle-trigger movement throughout its travel?", "choices": {"That it operates smoothly": "It moves smoothly without sticking or binding", "That it returns to idle on release": "It binds partway through its travel", "That it is free of fuel residue": "It is locked permanently in the open position", "That it locks in the open position": "It is disconnected from the throttle mechanism"}, "why": "The trigger should operate smoothly and return as specified by the manufacturer. The original choices described more than one potentially desirable property. Follow the equipment manual. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 16, Skill Drill 16-13 readiness check; Chapter 16, Skill Drill 16-13."},
  "[\"When a utility rope passes through a closed equipment handle for hoisting, which two loop-knot options can secure the rope?\",\"Hoisting\",\"A figure eight follow-through, or a bowline with a safety knot\"]": {"prompt": "For an equipment-hoisting task in which an approved rope must be threaded through a closed handle and a preformed loop cannot be slipped over it, which two loop-knot methods does the course describe?", "choices": {"A figure eight follow-through, or a bowline with a safety knot": "A figure-eight follow-through or a bowline with the prescribed safety knot", "A figure eight on a bight, or a bowline with a safety knot": "A figure-eight on a bight slipped over the entire object or a sheet bend", "A clove hitch, or a figure eight follow-through": "An overhand bend joining ropes or a water knot", "A figure eight follow-through, or a sheet bend with a safety knot": "A clove hitch on an inaccessible post or an unknotted rope"}, "why": "Threading a rope through a closed handle and tying the loop is different from slipping a preformed loop over an object. Use approved utility-hoisting knots and inspect them. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 8, Hoisting; Chapter 8, Hoisting."},
  "[\"Why is knowing the types of collapse particularly important?\",\"Types of building collapse\",\"Because a firefighter may have initiated a mayday\"]": {"prompt": "During rescue planning after a structural collapse, why is it useful to identify the pattern of collapse?", "choices": {"Because a firefighter may have initiated a mayday": "It helps rescuers assess where survivable voids may exist and plan a risk-controlled response", "Because the occupancy classification depends on the type": "It establishes the building’s occupancy classification", "Because the collapse type sets the fire resistance rating": "It proves any remaining structure is safe to enter", "Because the type determines the construction classification": "It determines the fire-resistance rating of the original wall assembly"}, "why": "Collapse patterns can help trained rescue personnel assess potential survivable spaces and hazards. They do not establish structural safety. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 6, Types of building collapse; Chapter 6 lecture outline, Types of Building Collapse."},
  "[\"After how many minutes of intense work is self-rehabilitation called for?\",\"When rehab is needed\",\"40 minutes\"]": {"prompt": "Under the USFA work-to-rest guidance distinguishing initial self-rehabilitation from later formal rehabilitation, when should initial self-rehabilitation begin after intense work without SCBA, if no earlier need arises?", "choices": {"40 minutes": "After about 20 minutes of intense work", "20 minutes": "Only after at least 40 minutes of intense work", "30 minutes": "Only after symptoms of heat illness occur", "60 minutes": "Only when the incident has ended"}, "why": "USFA guidance describes initial self-rehabilitation following one 30-minute cylinder or about 20 minutes of intense work without SCBA. Formal rehabilitation thresholds differ; initiate earlier as needed and follow current departmental medical and rehabilitation procedures. The course outline contains differing 40-minute wording, so the source and context are specified. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 20, When rehab is needed; USFA Emergency Services Ergonomics and Wellness, Work-to-rest ratios."},
  "[\"What is another name for an OS&Y valve?\",\"OS and Y valves\",\"An outside stem and yoke valve\"]": {"prompt": "What does the acronym OS&Y stand for on a fire sprinkler control valve?", "choices": {"An outside stem and yoke valve": "Outside screw and yoke", "An indicating butterfly valve": "Overhead supply and yard", "A post indicator valve": "Open sprinkler and yoke", "An indicating butterfly control valve": "Outside suction and yield"}, "why": "An outside screw and yoke valve is a rising-stem gate valve. The external stem position indicates the valve’s position. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 18, OS and Y valves; Chapter 18 lecture outline, Deactivating Sprinklers; NFPA 25 development material, Annex A.13.1."},
  "[\"What do whirlybird vents provide?\",\"Attic vents\",\"Mechanical ventilation with single-point or multi-point fans\"]": {"prompt": "Which attic-roof vent is characteristically equipped with a rotating turbine that may be wind-driven?", "choices": {"Mechanical ventilation with single-point or multi-point fans": "Whirlybird (turbine) vent", "A sealed barrier against air leakage into the attic": "A sealed roof membrane", "A path for firefighters to enter the attic space": "A fixed gable grille with no moving parts", "A thermal break between the attic and the roof": "A continuous ridge slot with no turbine"}, "why": "A whirlybird is a turbine-style vent. Many are powered by wind and rising air rather than an electric fan; powered versions also exist. The course identifies whirlybird vents as one type of attic vent. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 14, Attic vents; Chapter 14 lecture outline, Attic Fires."},
  "[\"In Skill Drill 15-20, what is the fourth and final cut?\",\"Skill Drill 15-20 hinged cut\",\"A horizontal cut at shoulder height from the opposite side back to the first cut\"]": {"prompt": "Which general shape does the course describe for the hinged-cut opening in many residential and light commercial overhead metal doors?", "choices": {"A horizontal cut at shoulder height from the opposite side back to the first cut": "A rectangle", "A vertical cut running straight down the hinge side of the overhead door": "A circular hole", "A 45-degree cut from the bottom rail upward": "A single diagonal slit", "A short cut through the top rail of the door": "A pair of completely separate circular holes"}, "why": "The course describes a rectangular hinged cut for a large opening in many overhead doors. This tests the concept rather than an ambiguous count of cuts. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 15, Skill Drill 15-20 hinged cut; Chapter 15 lecture outline, Cutting Overhead Doors with Rectangle Hinged Cut."},
  "[\"In Skill Drill 15-20, where is the fifth cut made?\",\"Skill Drill 15-20 hinged cut\",\"Vertically down the hinge area, mirroring the first cut and overlapping the horizontal cut\"]": {"prompt": "What is the defining feature of a hinged rectangular forcible-entry opening in an overhead metal door?", "choices": {"Vertically down the hinge area, mirroring the first cut and overlapping the horizontal cut": "A portion remains attached so it can be moved open on an intended hinge", "Horizontally across the full width of the bottom rail at the very base of the overhead door": "The cut must always divide the entire door into equal triangles", "At 45 degrees from the top corner to the center": "All of the door must be removed before access is possible", "Vertically down the center of the cut rectangle": "The door is opened exclusively by removing its lock cylinder"}, "why": "The hinged rectangle method creates an opening that can be swung or moved aside on the remaining hinge portion. Use the course drill, training and incident procedures for the actual cuts. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 15, Skill Drill 15-20 hinged cut; Chapter 15 lecture outline, Cutting Overhead Doors with Rectangle Hinged Cut."},
  "[\"What do the teeth on a fog-stream nozzle create?\",\"Nozzle maintenance\",\"A fog pattern\"]": {"prompt": "On a fog nozzle designed with teeth around its discharge opening, what is the purpose of those teeth?", "choices": {"A fog pattern": "Help break the water into droplets to form or refine a fog stream", "A solid stream": "Produce a solid-bore stream by removing all droplets", "An aerated foam": "Proportion foam concentrate into water", "A flat screen of water": "Increase hose diameter at the nozzle"}, "why": "Fog-nozzle teeth help shape or refine the droplet pattern. Nozzle designs vary; the pattern-control mechanism and nozzle geometry also affect the stream. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 11, Nozzle maintenance; Chapter 11, Nozzle maintenance."},
  "[\"In Skill Drill 17-1, what may be used to gain access to the site?\",\"Skill Drill 17-1 standard search\",\"Hand tools or ground ladders\"]": {"prompt": "In the fifth-edition standard primary-search skill drill (17-1), which combination identifies common basic equipment for gaining access?", "choices": {"Hand tools or ground ladders": "Hand tools or ground ladders", "An aerial ladder or a platform": "An aerial ladder or a platform", "A rotary saw with a masonry blade": "A rotary saw with a masonry blade", "A hydraulic spreader with door tips": "A hydraulic spreader with door tips"}, "why": "Hand tools and ground ladders are the examples in the drill; other tools or aerial devices can be appropriate depending on the building and assignment. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 17, Skill Drill 17-1 standard search."},
  "[\"What must all three application methods avoid?\",\"Foam application techniques\",\"Disrupting the blanket\"]": {"prompt": "When applying Class B foam by the roll-on, bounce-off or rain-down method, what must firefighters avoid doing to the established foam layer?", "choices": {"Disrupting the blanket": "Disrupting the blanket", "Using more than one nozzle": "Using more than one nozzle", "Applying foam to the ground": "Applying foam to the ground", "Moving the nozzle while foam is flowing": "Moving the nozzle while foam is flowing"}, "why": "Avoid disrupting the foam blanket, which can allow flammable vapors to escape and reignite. Use foam compatible with the fuel and approved procedures. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 23, Foam application techniques; Chapter 23 lecture outline, Foam Application Methods."},
  "[\"What supports the roof?\",\"Roofs\",\"Rafters\"]": {"prompt": "In a conventional stick-framed pitched roof, which inclined structural members support the roof decking?", "choices": {"Rafters": "Rafters", "The wear course, which is the layer of the roof sound enough to walk on": "The wear course, which is the layer of the roof sound enough to walk on", "The roof covering material that is exposed to the weather outside": "The roof covering material that is exposed to the weather outside", "The vapor barrier installed as the lowest layer of a built-up roof": "The vapor barrier installed as the lowest layer of a built-up roof"}, "why": "Rafters support roof decking in conventional rafter framing. Other roof systems may use trusses or different structural supports. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 6, Roofs; Chapter 6 lecture outline, Roofs."},
  "[\"Why do liquid fuels not have a single boiling point?\",\"Liquid-fuel fires\",\"Because they are mixtures of compounds\"]": {"prompt": "Why do blended liquid fuels such as gasoline generally boil over a range of temperatures rather than at one fixed boiling point?", "choices": {"Because they are mixtures of compounds": "Because they are mixtures of compounds", "Because their boiling point changes with the weather": "Because their boiling point changes with the weather", "Because the boiling point depends on the container": "Because the boiling point depends on the container", "Because they must be heated before any vapor forms": "Because they must be heated before any vapor forms"}, "why": "A blend contains compounds with different boiling points. Pure liquids at a specified pressure can have a defined boiling point. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 5, Liquid-fuel fires; Chapter 5 lecture outline, Characteristics of Liquid-Fuel Fires."},
  "[\"What is the running end also called?\",\"Parts of the rope\",\"The standing end\"]": {"prompt": "In the rope terminology used by the fifth-edition course, what other term is used for the running end (the end opposite the working end)?", "choices": {"The standing end": "The standing end", "The working end": "The working end", "The standing part": "The standing part", "The free end": "The free end"}, "why": "The course calls the opposite end the standing end, while the standing part is the rope between the ends. Terminology varies among rope disciplines. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 8, Parts of the rope; Chapter 8 lecture outline, Knots."},
  "[\"How is the pump tested?\",\"Skill Drill 18-15: multi-gas meter\",\"By occluding the inlet and ensuring the appropriate alarm sounds\"]": {"prompt": "For the multi-gas meter described in the fifth-edition inspection drill, how is its sampling-pump blockage alarm specifically checked?", "choices": {"By occluding the inlet and ensuring the appropriate alarm sounds": "By occluding the inlet and ensuring the appropriate alarm sounds", "By running the unit for a full five minutes": "By running the unit for a full five minutes", "By exposing it to a known test gas sample": "By exposing it to a known test gas sample", "By checking the flow rate against the manual": "By checking the flow rate against the manual"}, "why": "The drill checks the pump blockage alarm by briefly occluding the inlet as prescribed by the manufacturer. This is distinct from a bump test using known gas, calibration, and other pre-use checks. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 18, Skill Drill 18-15: multi-gas meter."},
  "[\"What is done if nothing else works?\",\"Breaching a wall\",\"Remove the backpack\"]": {"prompt": "During a trained emergency low-profile SCBA maneuver, what breathing-protection principle remains critical if a firefighter must reposition the SCBA backpack?", "choices": {"Remove the backpack": "Maintain respiratory protection and the breathing-air connection as required by the trained procedure", "Enlarge the opening further": "Remove the facepiece to squeeze through more easily", "Call for the RIC to widen the opening": "Disconnect the breathing-air supply to the facepiece", "Try another wall": "Shut the cylinder valve while still in an IDLH atmosphere"}, "why": "A low-profile or SCBA repositioning maneuver is a last-resort trained emergency procedure. Maintain your air supply and respiratory protection while coordinating Mayday and self-rescue procedures. Do not interpret backpack repositioning as permission to remove respiratory protection. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 19, Breaching a wall; Chapter 19, Self-Rescue; OSHA 29 CFR 1910.134."},
  "[\"Will gypsum burn in an atmosphere of pure oxygen?\",\"Gypsum board\",\"No\"]": {"prompt": "What is true about the gypsum core of ordinary gypsum board, as distinguished from its paper facing?", "choices": {"No": "The gypsum core is noncombustible, but the paper facing can burn", "Yes, but only once the temperature has passed 650 degrees Fahrenheit": "Both the gypsum core and paper facing are always noncombustible", "Yes, and it then drips in the same way that a thermoplastic material does": "The gypsum core is a thermoplastic that melts and drips", "Yes, which is why it is never used as a membrane material on interiors": "The gypsum core is a combustible metal"}, "why": "The mineral gypsum core is noncombustible, while paper facing can burn. Gypsum-board assemblies may provide fire resistance but are not indestructible. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 6, Gypsum board; Chapter 6 lecture outline, Gypsum Board."},
  "[\"As what is braided rope often used?\",\"Braided rope\",\"Utility rope\"]": {"prompt": "What is a common fire-service use of ordinary braided rope that is not certified or rated for life-safety loads?", "choices": {"Utility rope": "Utility tasks such as hoisting suitable equipment", "Life safety rope": "Supporting firefighters during a rope rescue", "Escape rope": "Serving as a certified escape rope regardless of its rating", "Throwline": "Replacing rated fall-protection equipment"}, "why": "Ordinary non-rated rope may be used for appropriate utility tasks. Rope construction alone does not establish life-safety suitability; use the required certified rope and equipment. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 8, Braided rope; Chapter 8 lecture outline, Rope Construction."},
  "[\"Who does a firefighter take care of second?\",\"Personal responsibility\",\"Their crew\"]": {"prompt": "Under the course’s firefighter rehabilitation personal-responsibility sequence, whose welfare comes immediately after your own?", "choices": {"Their crew": "Their crew", "Themselves": "Themselves", "The people involved in the incident": "The people involved in the incident", "The public outside the scene": "The public outside the scene"}, "why": "The course places personal safety first, followed by your crew and people involved in the incident. This is a self-care and team-welfare principle, not a replacement for incident priorities. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 20, Personal responsibility."},
  "[\"What is a boom?\",\"Elevated platforms\",\"A series of telescoping tubes that extend and retract\"]": {"prompt": "On an aerial apparatus equipped with a telescoping boom, what is the boom itself?", "choices": {"A series of telescoping tubes that extend and retract": "A series of telescoping tubes that extend and retract", "A passenger-carrying platform at the tip of a ladder": "A passenger-carrying platform at the tip of a ladder", "A pre-piped waterway that delivers high-capacity streams": "A pre-piped waterway that delivers high-capacity streams", "A turntable on which an aerial ladder is mounted": "A turntable on which an aerial ladder is mounted"}, "why": "The telescoping boom consists of extendable structural sections. Other designs may articulate rather than telescope. The passenger platform is a separate component. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 12, Elevated platforms."},
  "[\"When should the O-VEIS method be considered?\",\"Primary search methods\",\"Only in dire emergencies\"]": {"prompt": "In an oriented vent-enter-isolate-search (O-VEIS) operation, why is isolating the room being searched important?", "choices": {"Only in dire emergencies": "It helps restrict the flow path between the fire compartment and the search area", "Whenever a ladder can be placed at a window": "It guarantees the entire building is free of fire", "At every residential fire where victims are reported": "It eliminates the need for incident coordination", "Only once the primary search by other methods has failed": "It makes the room permanently safe regardless of changing conditions"}, "why": "Room isolation can limit flow paths connecting the fire and the search area. The technique depends on size-up, training, department SOPs, incident coordination and changing fire conditions; the fifth-edition course stresses caution. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 17, Primary search methods; Chapter 17 lecture outline, Primary Search Methods; FSRI Fire Safety Academy, Pre-Suppression Isolation of Spaces."},
  "[\"What is a ground fault interrupter?\",\"Electrical safety\",\"A device that senses a problem with an electrical ground and interrupts the current, shutting down the power source and the equipment it feeds\"]": {"prompt": "How does a ground-fault circuit interrupter (GFCI) protect against a ground-fault electrical shock hazard?", "choices": {"A device that senses a problem with an electrical ground and interrupts the current, shutting down the power source and the equipment it feeds": "It detects an imbalance between outgoing and returning current and interrupts the circuit", "A device that attaches to a cord to provide additional outlets": "It increases the voltage supplied to a damaged cord", "A rod inserted into the ground to earth a portable generator": "It provides additional electrical outlets without monitoring the circuit", "A connector that attaches to fire department lights with a twist": "It guarantees protection from every kind of electrical contact"}, "why": "A GFCI compares current in the circuit conductors and interrupts power when a qualifying imbalance is detected. It does not eliminate every electrical shock hazard. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 18, Electrical safety; OSHA Electrical Incidents—Ground-Fault Circuit Interrupters."},
  "[\"How is water pressure defined in the key terms?\",\"Water pressure\",\"The application of force by one object against another\"]": {"prompt": "In fire hydraulics, what is water pressure?", "choices": {"The application of force by one object against another": "Force exerted per unit area", "The volume of water moving through a pipe over a period of time": "Volume of water passing a point per unit time", "The energy an object has stored because of its position": "The total volume contained in a hose", "The pressure that remains in a system while water is flowing": "The length of a hose"}, "why": "Pressure is force per unit area, commonly measured in pounds per square inch (psi). Flow is volume per unit time, commonly gallons per minute. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 10, Water pressure; Chapter 10 lecture outline, Water Flow and Pressure; NIST Pressure and Vacuum Measurements."},
  "[\"In Skill Drill 3-9, what is verified about cleaning?\",\"Skill Drill 3-9 visual inspection\",\"That the SCBA has been cleaned according to the manufacturer's and department's recommendations\"]": {"prompt": "During an SCBA visual inspection, what overall cleaning criterion must be verified?", "choices": {"That the SCBA has been cleaned according to the manufacturer's and department's recommendations": "The SCBA was cleaned using approved manufacturer and department procedures", "That the SCBA was cleaned within the past six months": "Cleaning is unnecessary if the equipment looks clean", "That the face piece was submerged during the last cleaning": "A single cleaning method is appropriate for all SCBA models", "That the regulator was not submerged during cleaning": "Only the cylinder exterior needs to be cleaned"}, "why": "Inspect for proper cleaning and serviceability. Use the manufacturer’s and department’s approved procedures; cleaning requirements apply to the equipment as a whole. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 3, Skill Drill 3-9 visual inspection; OSHA 29 CFR 1910.134 Appendix B-2."},
  "[\"In Skill Drill 3-14, what happens to the face piece and regulator after cleaning?\",\"Skill Drill 3-14 cleaning\",\"They are completely rinsed with clean water, set aside, and allowed to dry\"]": {"prompt": "In the fifth-edition SCBA cleaning skill drill (3-14), what happens to the facepiece and regulator after cleaning, following applicable manufacturer instructions?", "choices": {"They are completely rinsed with clean water, set aside, and allowed to dry": "They are completely rinsed with clean water, set aside, and allowed to dry", "They are wiped dry at once and reassembled immediately": "They are wiped dry at once and reassembled immediately", "They are soaked a second time in fresh solution": "They are soaked a second time in fresh solution", "They are rinsed and then submerged together": "They are rinsed and then submerged together"}, "why": "The course specifies thorough rinsing and drying, without submerging the regulator in that drill. Follow the exact equipment manufacturer’s approved cleaning process; OSHA permits equally effective manufacturer procedures. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 3, Skill Drill 3-14 cleaning; OSHA 29 CFR 1910.134 Appendix B-2."},
  "[\"What precautions must be taken with SCBA in cold weather?\",\"SCBA inspection and maintenance\",\"Take precautions for SCBA in cold weather, including care when using the RIC UAC\"]": {"prompt": "Which condition calls for particular care when using a compatible rapid intervention crew universal air connection (RIC UAC) to replenish an SCBA cylinder?", "choices": {"Take precautions for SCBA in cold weather, including care when using the RIC UAC": "Below-freezing conditions", "Keep the cylinder valve closed until the moment of entry": "Only when the cylinder is entirely full", "Fill the cylinder only to half of its rated pressure": "Only when the SCBA is disconnected from the cylinder", "Leave the face piece connected to the regulator at all times": "Only during warm summer weather"}, "why": "The course specifically cautions about below-freezing use. Follow the SCBA and RIC UAC manufacturer instructions, department rescue procedures and equipment compatibility requirements. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 3, SCBA inspection and maintenance."},
  "[\"What should be identified in the building?\",\"Electrical service\",\"The main circuit breaker\"]": {"prompt": "When locating the main electrical service disconnect for a building equipped with a main circuit breaker, which component should firefighters identify?", "choices": {"The main circuit breaker": "The main circuit breaker", "The electrical meter": "The electrical meter", "The service entrance conductor": "The service entrance conductor", "The transformer location": "The transformer location"}, "why": "Identify the main circuit breaker when it serves as the main service disconnect. Equipment configurations differ; isolation must be performed under department procedures and verified by qualified personnel when needed. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 2, Electrical service."},
  "[\"Where is a valve found in warmer climates?\",\"Water service\",\"Aboveground\"]": {"prompt": "In a warmer climate where freezing is not a concern, where may an accessible building water-service shutoff valve be located?", "choices": {"Aboveground": "Aboveground", "In the basement": "In the basement", "At the street main": "At the street main", "Inside a utility closet": "Inside a utility closet"}, "why": "An aboveground valve is one possible arrangement in warmer climates. Actual locations vary by installation, jurisdiction and building design. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 2, Water service."},
  "[\"Can a PV system be turned off with a single switch?\",\"Solar photovoltaic systems\",\"No\"]": {"prompt": "Why does opening a building’s main electrical disconnect not necessarily remove every shock hazard from an illuminated solar photovoltaic system?", "choices": {"No": "PV modules can continue producing electricity while exposed to light, and parts of the array may remain energized", "Yes, at the main circuit breaker box inside": "All PV modules stop generating electricity immediately when the AC breaker opens", "Yes, at the quarter-turn valve outside": "Turning off the gas service de-energizes photovoltaic panels", "Yes, at the inverter beside the array": "An inverter can always remove every electrical hazard from every panel"}, "why": "Illuminated PV modules can generate electrical energy even after disconnection from the building supply. Rapid shutdown can reduce conductor hazards, but does not guarantee all equipment is de-energized. Coordinate with qualified personnel. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 14, Solar photovoltaic systems; U.S. DOE, Solar Photovoltaic Hardening for Resilience—Wildfire."},
  "[\"How many firefighters are needed to advance and maneuver a 2 1/2-in. handline inside a building?\",\"Large handlines\",\"Two\"]": {"prompt": "In the course’s two-firefighter method for advancing a large handline indoors, which hose diameter is discussed?", "choices": {"Two": "2½ inches", "One, provided the line has been anchored with webbing": "5 inches", "Four, with two on the nozzle and two behind them": "6 inches", "Three, one on the nozzle and two feeding the hose": "½ inch"}, "why": "The course discusses a two-firefighter method for a 2½-inch line. Actual safe staffing depends on flow, nozzle reaction, hose movement, crew capability and department procedures; more firefighters may be necessary. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 14, Large handlines; Chapter 14 lecture outline, Operating Large Handlines."},
  "[\"What is done to the windows, seats, doors, and trunk before shutting the motor off?\",\"Skill Drill 14-15: immobilize and disable a vehicle\",\"Lower all automatic windows, move seats, unlock the doors, and open the trunk\"]": {"prompt": "In the course’s conventional vehicle-fire overhaul drill (14-15), what actions may be taken before disabling the vehicle if conditions and manufacturer guidance permit?", "choices": {"Lower all automatic windows, move seats, unlock the doors, and open the trunk": "Lower all automatic windows, move seats, unlock the doors, and open the trunk", "Close all windows and lock the doors for safety": "Close all windows and lock the doors for safety", "Break the windows and force the trunk lock open": "Break the windows and force the trunk lock open", "Leave them exactly as they were found": "Leave them exactly as they were found"}, "why": "The drill describes positioning powered windows, seats, doors and trunk for access if it is safe and possible. Do not delay isolation or expose personnel to hazards to perform these steps; vehicle design and emergency response guides vary. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 14, Skill Drill 14-15: immobilize and disable a vehicle."},
  "[\"What is true of an attic sealed with spray foam?\",\"Attic fire behavior\",\"No vents, temperature controlled, highly flammable, and very toxic gases\"]": {"prompt": "What fire behavior concern applies to an unvented attic in which spray foam insulation seals the roofline and soffits?", "choices": {"No vents, temperature controlled, highly flammable, and very toxic gases": "Restricted ventilation and combustible insulation that can contribute to hazardous smoke and fire conditions", "Unlimited ventilation through the soffit and ridge": "Unlimited ventilation through open soffits and ridge vents", "Noncombustible and resistant to fire for two hours": "All spray foam is noncombustible and guarantees two-hour resistance", "Easily opened with a pike pole from the floor below": "Smoke production is impossible in an insulated attic"}, "why": "The course discusses sealed, conditioned attics with restricted openings. Combustible insulation and smoke present hazards, but foam formulation, protective coverings, venting and assemblies vary. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 14, Attic fire behavior; Chapter 14 lecture outline, Attic Fires."},
  "[\"What are the last three steps after exiting the hazard area?\",\"Skill drill 23-2 coordinating an interior attack\",\"Account for all members of the team and report to the IC\"]": {"prompt": "In the fifth-edition coordinated interior-attack skill drill (23-2), what two accountability actions follow the team’s exit from the hazard area?", "choices": {"Account for all members of the team and report to the IC": "Account for all members of the team and report to the IC", "Shut down the water supply and drain the hose": "Shut down the water supply and drain the hose", "File the incident report and decontaminate the equipment": "File the incident report and decontaminate the equipment", "Place the apparatus back in service and return to the station": "Place the apparatus back in service and return to the station"}, "why": "After exiting, account for each team member and report to incident command. Exiting itself is a separate step. Follow the incident accountability system. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 23, Skill drill 23-2 coordinating an interior attack."},
  "[\"What is the advantage of an aerial platform over an aerial ladder?\",\"Ladder rescues\",\"It reduces the risk of slipping and falling\"]": {"prompt": "During a rescue in which an aerial platform allows a victim to be lowered mechanically rather than climbing down an aerial ladder, what is an important advantage?", "choices": {"It reduces the risk of slipping and falling": "It reduces the risk of slipping and falling", "It can reach a greater height than an aerial ladder": "It can reach a greater height than an aerial ladder", "It can be set up more quickly at the scene": "It can be set up more quickly at the scene", "It requires fewer firefighters to operate it": "It requires fewer firefighters to operate it"}, "why": "A platform can reduce slipping and falling risk by allowing the victim to be supported while lowered mechanically. This does not mean it is always faster, taller or easier to deploy. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 17, Ladder rescues; Chapter 17 lecture outline, Removing a Victim by Aerial Ladder or Platform."},
  "[\"In Skill Drill 17-2, how many side crawls do searchers perform as necessary?\",\"Skill Drill 17-2 oriented search\",\"Two to three\"]": {"prompt": "In the fifth-edition oriented-search skill drill (17-2), how many side crawls does the described example suggest as needed?", "choices": {"Two to three": "Two to three", "One to two": "One to two", "Four to five": "Four to five", "As many as the room requires": "As many as the room requires"}, "why": "The drill describes two to three side crawls as needed to extend coverage toward the room center. This is an example, not a universal limit; the number needed depends on room layout, hazards, conditions and the search plan. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 17, Skill Drill 17-2 oriented search; Oriented Search Method, p. 758."},
  "[\"In how many ways does correct body posture ground the energy of the handline?\",\"Handline body posture\",\"Three\"]": {"prompt": "Why is a stable, correctly supported body position important while operating a charged fire handline?", "choices": {"Three": "It helps transfer nozzle reaction forces through the firefighter’s stance and hose, improving control", "Two, through the kneeling leg and through the hose line itself": "It eliminates nozzle reaction entirely", "Four, one for each limb in contact with the hose or the floor": "It allows firefighters to abandon control of the hose", "One, entirely through the hose line behind the nozzle": "It increases water pressure without pump adjustment"}, "why": "Stable posture and support help resist nozzle reaction and control the line. The course describes a specific three-point method; staffing, nozzle flow and conditions determine safe handling. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 14, Handline body posture; Chapter 14 lecture outline, Correct Body Posture to Handle Handlines."},
  "[\"To what does a firefighter attach the ladder belt carabiner?\",\"Working from a ladder\",\"A rung or a solid object\"]": {"prompt": "When using an approved ladder belt for positioning on a fire service ladder, where should its connector be attached?", "choices": {"A rung or a solid object": "To a compatible rung or other approved anchorage specified by the equipment and department", "The halyard of the ladder": "To the ladder halyard regardless of its condition", "The butt plate at the base": "To an unverified decorative fitting", "The roof hooks at the tip": "To a movable roof hook without checking its rating"}, "why": "A ladder-belt connection must be compatible and approved for the intended equipment and use. Do not treat any apparently solid object as an approved anchorage. Follow manufacturer and departmental procedures. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 12, Working from a ladder."},
  "[\"With which ladders is the two-firefighter flat raise commonly used?\",\"Two-firefighter flat raise\",\"Midsized extension ladders up to 35 feet long\"]": {"prompt": "For the particular two-firefighter flat raise described in the fifth-edition course, which ladder type is commonly used?", "choices": {"Midsized extension ladders up to 35 feet long": "Midsized extension ladders up to 35 feet long", "Straight ladders less than 14 feet long": "Straight ladders less than 14 feet long", "Folding ladders of 8 to 14 feet": "Folding ladders of 8 to 14 feet", "Bangor ladders of 40 feet or longer": "Bangor ladders of 40 feet or longer"}, "why": "The course describes this method for midsized extension ladders. Length, weight, manufacturer requirements, crew training and conditions determine the appropriate number of firefighters. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 12, Two-firefighter flat raise."},
  "[\"How many total feet of ground ladders must truck companies carry?\",\"Ground ladder requirements\",\"115 feet\"]": {"prompt": "What total ground-ladder complement does the fifth-edition course list for a conventional aerial truck company, as distinct from a quint?", "choices": {"115 feet": "115 feet", "85 feet": "85 feet", "50 feet": "50 feet", "137 feet": "137 feet"}, "why": "The course lists 115 feet of ground ladders for a conventional aerial truck. Apparatus configurations and adopted standards vary; NFPA 1900 development material distinguishes aerial apparatus from quints. This is a course-specific equipment figure, not a universal rule. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 12, Ground ladder requirements; Chapter 12 lecture outline, Ground Ladder Requirements; NFPA 1900 2022 development report, Table A.8.4(a)."},
  "[\"By how much is vertical reach shortened at the rescue angle?\",\"Vertical reach and angles\",\"One foot for every 10 feet of vertical rise\"]": {"prompt": "For a ladder positioned at the course’s 60-degree rescue angle, what happens to its vertical reach compared with its extended length?", "choices": {"One foot for every 10 feet of vertical rise": "Vertical reach is less than the ladder length", "One foot for every 15 feet of vertical rise": "Vertical reach equals the ladder length", "Two feet for every 10 feet of vertical rise": "Vertical reach exceeds the ladder length", "Five feet for every 10 feet of vertical rise": "The angle has no effect on vertical reach"}, "why": "A ladder forms the hypotenuse of a right triangle. At 60 degrees, vertical reach is the length times sin(60°), approximately 87% of the ladder length before placement allowances. Use appropriate ladder selection and department procedures. The course’s one-foot-per-ten-foot guidance is approximate. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 12, Vertical reach and angles."},
  "[\"What kind of microphone does a mobile radio have?\",\"Mobile radios\",\"A hand-held, corded microphone\"]": {"prompt": "In the traditional apparatus-mounted mobile radio described by the course, which microphone configuration is typical?", "choices": {"A hand-held, corded microphone": "A hand-held, corded microphone", "A fixed microphone in the dashboard": "A fixed microphone in the dashboard", "A wireless lapel microphone": "A wireless lapel microphone", "A headset microphone": "A headset microphone"}, "why": "The course describes a hand-held corded microphone. Other mobile radio models and hands-free configurations may differ. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 4, Mobile radios."},
  "[\"What kind of speaker does a mobile radio have?\",\"Mobile radios\",\"A fixed speaker\"]": {"prompt": "In the traditional permanently mounted vehicle radio described in the course, what type of speaker is provided?", "choices": {"A fixed speaker": "A fixed speaker", "A detachable speaker": "A detachable speaker", "A speaker in the microphone": "A speaker in the microphone", "A speaker on the exterior of the vehicle": "A speaker on the exterior of the vehicle"}, "why": "A fixed speaker is typical of the traditional apparatus-mounted mobile radio. Modern configurations and accessories can differ. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 4, Mobile radios."},
  "[\"What is the difference between an SOP and an SOG?\",\"SOPs and SOGs\",\"An SOG can be varied due to operational need, while an SOP is followed routinely\"]": {"prompt": "Under the fifth-edition course definitions, what distinguishes a standard operating guideline (SOG) from a standard operating procedure (SOP)?", "choices": {"An SOG can be varied due to operational need, while an SOP is followed routinely": "An SOG can be varied due to operational need, while an SOP is followed routinely", "An SOP can be varied due to operational need, while an SOG is followed routinely": "An SOP can be varied due to operational need, while an SOG is followed routinely", "An SOP is written and an SOG is understood by custom": "An SOP is written and an SOG is understood by custom", "An SOG applies on the fire ground and an SOP applies in the station": "An SOG applies on the fire ground and an SOP applies in the station"}, "why": "The course distinguishes a guideline as allowing variation based on operational need. Actual authority to deviate depends on departmental rules, applicable law and incident command. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 1, SOPs and SOGs; Chapter 1 organizational directives, p. 14."},
  "[\"Which two agencies are named as issuing regulations?\",\"Evolution of codes\",\"OSHA and the EPA\"]": {"prompt": "Which two U.S. government agencies issue or enforce occupational safety and environmental regulations relevant to the fire service?", "choices": {"OSHA and the EPA": "OSHA and the EPA", "OSHA and the NFPA": "OSHA and the NFPA", "The EPA and the ICC": "The EPA and the ICC", "OSHA and the ICC": "OSHA and the ICC"}, "why": "OSHA regulates occupational safety and health; EPA regulates environmental protection. NFPA and ICC develop standards or model codes that may be adopted by jurisdictions. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 1, Evolution of codes; Evolution of codes, p. 10."},
  "[\"What does an aircraft/crash rescue firefighter do?\",\"Specialized roles\",\"Takes firefighting actions to prevent, control, or extinguish fire involved or adjacent to an aircraft\"]": {"prompt": "Which description specifically identifies the fire-control role of an aircraft rescue and firefighting (ARFF) firefighter?", "choices": {"Takes firefighting actions to prevent, control, or extinguish fire involved or adjacent to an aircraft": "Prevent, control or extinguish fires involving or adjacent to aircraft", "Takes firefighting actions to extinguish fire involved in an aircraft only": "Inspect aircraft exclusively for mechanical maintenance", "Rescues occupants trapped in an aircraft after a crash": "Provide air traffic control instructions to pilots", "Responds to aircraft emergencies on and around an airport": "Investigate aviation accidents without performing fire suppression"}, "why": "ARFF firefighters are trained for aircraft emergencies, including prevention and suppression of fires involving aircraft and nearby exposures. Rescue is also an ARFF function, so it is not a competing answer to a question about the overall role. Source: Jones & Bartlett Learning, Fundamentals of Firefighter Skills and Hazardous Materials Response, 5e, Chapter 1, Specialized roles; Specialized Response Roles, p. 19."},
  "[\"In what size of structure is mass lumber designed to replace concrete and steel?\",\"Mass lumber\",\"Smaller structures such as single-family dwellings\"]": {"prompt": "Why is mass timber used as a structural alternative to concrete and steel in some modern buildings?", "choices": {"Smaller structures such as single-family dwellings": "Large engineered wood members can support multistory and other large structures", "Only high-rise buildings": "It is limited to small one-story homes", "Only large warehouses": "It is used only for decorative trim", "Only fire-resistive buildings": "It is used exclusively as a fireproof coating"}, "why": "Mass timber uses large engineered wood components for structural applications, including multistory and other large buildings. It may also be used in hybrids with steel or concrete. Source: fifth-edition Chapter 6, Mass Lumber Products, pp. 204–205; WoodWorks, Tall Mass Timber."},
  "[\"At what temperature can steel begin to lose strength?\",\"Steel\",\"As low as 400 degrees Fahrenheit\"]": {"prompt": "For textbook recall, what temperature does the fifth-edition Building Construction chapter cite as an early point of steel strength loss?", "choices": {"As low as 400 degrees Fahrenheit": "About 400°F", "Only once the temperature in the compartment has passed 1,000 degrees": "Only above 1,000°F", "Only at the point at which the member has already begun to melt outright": "Only at melting temperature", "Only after the steel has been exposed to fire for a full two hours or more": "Only after exactly two hours of heating"}, "why": "The course text (Chapter 6, p. 207) cites 400°F as an early point of strength loss. This is not a collapse threshold; steel properties, member loading and heating vary. AISC distinguishes yield strength, stiffness and other properties; never use a temperature alone to judge structural safety."},
  "[\"At what temperature does steel lose half of its strength?\",\"Steel\",\"650 degrees Fahrenheit\"]": {"prompt": "For textbook recall only, which temperature does the fifth-edition Building Construction chapter associate with approximately half of steel strength being lost?", "choices": {"650 degrees Fahrenheit": "650°F", "400 degrees Fahrenheit, which is where it first begins to lose any strength": "400°F", "500 degrees Fahrenheit, which is where thermoplastic materials begin to drip": "250°F", "2,000 degrees Fahrenheit, which is well above ordinary structure fire levels": "2,000°F"}, "why": "Chapter 6, p. 207 gives 650°F as its textbook figure. AISC technical guidance places about 50% retained yield strength for common structural steels at approximately 1,100°F. This is a source-specific recall question, not a universal engineering or firefighter safety threshold; structural failure can occur at different temperatures."},
  "[\"To how many stories is Type II construction limited?\",\"Type II construction\",\"Two\"]": {"prompt": "What determines the allowable number of stories for a building of Type II construction?", "choices": {"Two": "Applicable building code, occupancy, construction subtype, and sprinkler protection", "Four, which is also the limit that applies to Type V construction": "Every Type II building is limited to two stories", "Three, matching the three distinct levels of a split-level home": "All Type II buildings must be exactly four stories", "There is no limit, because the members are all noncombustible": "All Type II buildings have unlimited height because the construction is noncombustible"}, "why": "Type II classification describes primarily noncombustible construction, not one universal height limit. The IBC establishes allowable stories by occupancy, construction subtype and sprinkler protection (Table 504.4)."},
  "[\"What is the realistic life of an air cylinder?\",\"Limitations of SCBA\",\"No more than 50 percent of the rated time\"]": {"prompt": "What rough planning rule does the fifth-edition course give for how long an SCBA cylinder may actually last during strenuous firefighting?", "choices": {"No more than 50 percent of the rated time": "Around half the labeled duration or less", "About 90 percent of the rated time": "The full labeled duration is guaranteed", "Exactly the rated time printed on the cylinder": "At least 90% of the labeled duration is guaranteed", "About 25 percent of the rated time": "Twice the labeled duration is guaranteed"}, "why": "Chapter 3, SCBA limitations, uses roughly half the rated duration as a conservative rule of thumb. Actual duration varies widely with breathing rate, workload and stress; it is not capped at 50% or guaranteed. Monitor air and follow department air-management procedures. Source: USFA Emergency Services Ergonomics and Wellness."},
  "[\"At what level should the air-cylinder gauge register when checking an SCBA before donning?\",\"Donning the SCBA\",\"At least 90 percent\"]": {"prompt": "In the fifth-edition SCBA donning check, what minimum percentage of rated cylinder pressure is specified?", "choices": {"At least 90 percent": "90%", "At least 50 percent": "50%", "At least 75 percent": "75%", "Exactly 100 percent": "25%"}, "why": "This course check specifies at least 90% of rated pressure. OSHA 29 CFR 1910.134(h)(3)(iii) requires cylinders to be maintained fully charged and recharged when pressure reaches 90% of the manufacturer’s recommended level. Follow department and manufacturer requirements; 90% is not a universal authorization to enter an IDLH environment."},
  "[\"In Skill Drill 3-4, what pressure must be available in the cylinder?\",\"Skill Drill 3-4 compartment mount\",\"At least 90 percent of the rated pressure\"]": {"prompt": "In the fifth-edition compartment-mounted SCBA donning drill (3-4), which minimum cylinder pressure is specified during the initial check?", "choices": {"At least 90 percent of the rated pressure": "90% of its rated pressure", "At least 75 percent of the rated pressure": "75% of its rated pressure", "At least 50 percent of the rated pressure": "50% of its rated pressure", "Exactly the rated pressure, with no margin": "25% of its rated pressure"}, "why": "The course drill specifies at least 90% of the rated cylinder pressure. OSHA requires cylinders to be maintained fully charged and recharged at 90% of the manufacturer’s recommended pressure. Follow your department and equipment requirements for entry."},
  "[\"By how much does water expand when converted to steam?\",\"Water-type fire extinguishers\",\"1600 times\"]": {"prompt": "Approximately how much does the fifth-edition course say liquid water expands in volume when it becomes steam?", "choices": {"1600 times": "About 1,600 times", "1700 times": "About 160 times", "1200 times": "About 16 times", "2000 times": "About 16,000 times"}, "why": "Chapter 9 uses an approximate 1,600-fold volume expansion to illustrate vaporization. The actual expansion ratio varies with temperature and pressure; roughly 1,600–1,700 is a common atmospheric-pressure approximation. The phase change absorbs heat."},
  "[\"What does the expansion into steam do?\",\"Water-type fire extinguishers\",\"It absorbs great quantities of heat\"]": {"prompt": "How does the conversion of liquid water to steam help a water-type fire extinguisher cool burning material?", "choices": {"It absorbs great quantities of heat": "Water absorbs substantial heat as it vaporizes", "It displaces the oxygen around the fuel": "It always completely removes surrounding oxygen", "It cools the surrounding air only": "It cools the air but cannot absorb heat from fuel", "It dilutes the fuel vapors": "It causes flammable vapors to ignite"}, "why": "Vaporization absorbs energy, helping remove heat from the combustion process. Chapter 9, Water-Type Fire Extinguishers. The expansion ratio is approximate and depends on conditions."},
  "[\"What is the agent in an ordinary dry-chemical extinguisher called?\",\"Ordinary dry-chemical extinguishers\",\"Purple K\"]": {"prompt": "Which extinguishing compound is used in a traditional ordinary B:C dry-chemical extinguisher, as distinguished from Purple K?", "choices": {"Purple K": "Sodium bicarbonate", "Monoammonium phosphate": "Monoammonium phosphate", "Yellow K": "Potassium bicarbonate (the principal ingredient of Purple K)", "Blue K": "Water with a wet-chemical additive"}, "why": "The fifth-edition Chapter 9, Ordinary Dry-Chemical Fire Extinguishers, identifies traditional ordinary B:C units as sodium bicarbonate based. Purple K is primarily potassium bicarbonate, another B:C dry chemical. Check extinguisher ratings and labels; not all B:C dry chemicals have the same formulation."},
  "[\"What does Purple K not do?\",\"Ordinary dry-chemical extinguishers\",\"Mix with water\"]": {"prompt": "What does it mean when the treated Purple K dry chemical is described as hydrophobic?", "choices": {"Mix with water": "It repels water", "Conduct electricity": "It conducts electricity", "Leave a residue": "It leaves no residue", "Work below freezing": "It is a wet chemical agent"}, "why": "Purple K is treated to repel water. It is a potassium-bicarbonate-based dry chemical rated for B:C fires, not a Class K wet chemical. Source: fifth-edition Chapter 9, Ordinary Dry-Chemical Fire Extinguishers; Amerex Purple K product specification."},
  "[\"What electrical property does Purple K have?\",\"Ordinary dry-chemical extinguishers\",\"It is non-conductive\"]": {"prompt": "Why is a properly rated Purple K dry-chemical extinguisher suitable for Class C fires involving energized equipment?", "choices": {"It is non-conductive": "Its extinguishing agent is electrically nonconductive", "It is conductive": "Its agent is designed to conduct current", "It is semi-conductive": "Its agent is an aqueous electrolyte", "It becomes conductive when wet": "Its agent is intentionally semi-conductive"}, "why": "Purple K dry chemical is electrically nonconductive and is used in B:C-rated extinguishers. Follow the extinguisher label and equipment-specific procedures. Source: fifth-edition Chapter 9; Amerex Purple K specification."},
  "[\"Which glazing materials are used in fire windows?\",\"Fire doors and windows\",\"Wired glass and glass blocks\"]": {"prompt": "Which pair does the fifth-edition Building Construction chapter identify as examples of glazing used in fire-protective windows?", "choices": {"Wired glass and glass blocks": "Wired glass and glass blocks", "Ordinary window glass set into a wooden sash and frame": "Ordinary window glass set into a wooden sash and frame", "Laminated glass, which may crack when it is exposed to fire": "Laminated glass, which may crack when it is exposed to fire", "Thermoplastic sheet, which softens and drips at 500 degrees": "Thermoplastic sheet, which softens and drips at 500 degrees"}, "why": "Wired glass and some glass blocks are examples discussed in Chapter 6. The actual glazing, frame and assembly must have the required listing and rating; ordinary or laminated glass is not automatically fire rated."},
  "[\"What is another benefit of engineered wood?\",\"Engineered wood\",\"It can be fabricated in longer lengths\"]": {"prompt": "Which of the following is a manufacturing advantage of engineered wood compared with typical solid lumber?", "choices": {"It can be fabricated in longer lengths": "It can be fabricated in longer lengths", "It eliminates the need for any connections between the assemblies in a building": "It eliminates the need for any connections between the assemblies in a building", "It removes the void spaces that otherwise form inside floor and roof assemblies": "It removes the void spaces that otherwise form inside floor and roof assemblies", "It gives the structure the same fire resistance as protected steel-frame framing": "It gives the structure the same fire resistance as protected steel-frame framing"}, "why": "Benefits of engineered wood include being fabricated in longer lengths."},
  "[\"What is a further benefit of engineered wood?\",\"Engineered wood\",\"It can be shaped into curved surfaces\"]": {"prompt": "Which of these is a potential shape or fabrication advantage of engineered wood products?", "choices": {"It can be shaped into curved surfaces": "It can be shaped into curved surfaces", "It is the strongest building material in widespread use in tension and compression": "It is the strongest building material in widespread use in tension and compression", "It does not absorb moisture and is therefore never prone to warping over time": "It does not absorb moisture and is therefore never prone to warping over time", "It provides at least twenty minutes of fire resistance in any installed position": "It provides at least twenty minutes of fire resistance in any installed position"}, "why": "Benefits of engineered wood include being shaped into curved surfaces."},
  "[\"What is the result when moisture trapped in concrete turns to steam?\",\"Concrete\",\"Spalling\"]": {"prompt": "Which concrete surface damage can occur if moisture trapped in a heated concrete member becomes steam and produces internal pressure?", "choices": {"Spalling": "Spalling", "A total and immediate loss of the compressive strength of the whole member": "A total and immediate loss of the compressive strength of the whole member", "The formation of an insulating layer that protects the surface from the heat": "The formation of an insulating layer that protects the surface from the heat", "A twisting of the member about its own center line until the connection fails": "A twisting of the member about its own center line until the connection fails"}, "why": "Steam pressure within heated concrete can cause pieces of its surface to break away (spalling). It is a possible effect, not inevitable. Severe spalling may expose reinforcement. Chapter 6, Concrete, pp. 206–207."},
  "[\"In which specialized wall is gypsum board used?\",\"Gypsum board\",\"The fire barrier wall\"]": {"prompt": "Which interior wall type is designed to restrict fire spread between areas and may use a rated gypsum-board assembly?", "choices": {"The fire barrier wall": "The fire barrier wall", "The curtain wall, which separates the inside and outside without bearing load": "The curtain wall, which separates the inside and outside without bearing load", "The party wall, which is constructed on the line between two properties": "The party wall, which is constructed on the line between two properties", "The masonry fire wall, which subdivides a building to stop fire spread": "The masonry fire wall, which subdivides a building to stop fire spread"}, "why": "A fire barrier wall is intended to limit fire spread between interior areas. A tested and appropriately installed gypsum-board assembly can provide this separation. Chapter 6, Gypsum Board."},
  "[\"Which other materials are used as coverings and ceiling finishes?\",\"Membrane materials\",\"Light metals, cork, and wood products\"]": {"prompt": "Which group contains examples of nonstructural wall coverings and ceiling finish materials?", "choices": {"Light metals, cork, and wood products": "Light metals, cork, and wood products", "Reinforced concrete, structural steel, and the masonry units of a fire wall": "Reinforced concrete, structural steel, and the masonry units of a fire wall", "Rebar, tendons, and the gusset plates that connect truss components": "Rebar, tendons, and the gusset plates that connect truss components", "Mortar, stucco, and the brick veneer applied to an exterior wall": "Mortar, stucco, and the brick veneer applied to an exterior wall"}, "why": "Light metals, cork and wood-based products are examples. Their fire performance varies; they are not automatically rated fire barriers. Chapter 6, Other Membrane Materials."},
  "[\"How strong are membrane materials structurally?\",\"Membrane materials\",\"They are not strong structural materials\"]": {"prompt": "What is generally true about the load-bearing function of interior membrane materials such as gypsum board?", "choices": {"They are not strong structural materials": "They are not strong structural materials", "They are the strongest in use": "They are the strongest in use", "They carry the roof dead load": "They carry the roof dead load", "They are stronger than masonry": "They are stronger than masonry"}, "why": "Interior membrane coverings protect or finish underlying building components; they are not normally the primary load-bearing members. Chapter 6, Membrane Materials."},
  "[\"What is an intumescent coating?\",\"Steel\",\"A paint-like coating of mineral or cement-like materials used to insulate steel from heat\"]": {"prompt": "Why is an intumescent coating applied to a structural steel member?", "choices": {"A paint-like coating of mineral or cement-like materials used to insulate steel from heat": "A paint-like coating of mineral or cement-like materials used to insulate steel from heat", "An adhesive made by mixing together sand, lime, water, and cement in proportion": "An adhesive made by mixing together sand, lime, water, and cement in proportion", "A thin sheet of steel used to connect the separate components of a wood truss": "A thin sheet of steel used to connect the separate components of a wood truss", "A reinforcing bar embedded inside a concrete member to add tensile strength": "A reinforcing bar embedded inside a concrete member to add tensile strength"}, "why": "An intumescent coating provides thermal protection to the steel, delaying temperature rise and loss of load-bearing capability. Chapter 6, Steel."},
  "[\"When do these smoking prohibitions apply?\",\"Tobacco, alcohol, and drugs\",\"Both on duty and off duty\"]": {"prompt": "Some fire departments prohibit employees from using tobacco products. How broadly may such a departmental prohibition apply?"},
  "[\"Which two historic conflagrations does the chapter name?\",\"History of wildland fire management\",\"The Chicago Fire of 1871 and the Great Boston Fire of 1872\"]": {"prompt": "Which pair of major U.S. urban conflagrations occurred in successive years in the early 1870s?", "choices": {"The Chicago Fire of 1871 and the Great Boston Fire of 1872": "Chicago (1871) and Boston (1872)", "The Chicago Fire of 1871 and the San Francisco Fire of 1906": "Chicago (1871) and San Francisco (1906)", "The Great Boston Fire of 1872 and the Baltimore Fire of 1904": "Boston (1872) and Baltimore (1904)", "The Chicago Fire of 1871 and the Peshtigo Fire of 1871": "Chicago (1871) and Peshtigo (1871)"}, "why": "The Great Chicago Fire occurred in 1871 and the Great Boston Fire in 1872."},
  "[\"Who did the USFS decide was needed to suppress these fires?\",\"History of wildland fire management\",\"Federal foresters and firefighters\"]": {"prompt": "In the development of early federal wildland fire management, whom did the U.S. Forest Service determine it needed to suppress fires on federal lands?"},
  "[\"What does it mean if smoke exits through the top half of a door and clean air enters through the bottom?\",\"Reading smoke\",\"The fire is on that level\"]": {"prompt": "When assessing smoke at a doorway, smoke flows out of the upper half and cooler air flows in through the lower half. What does this pattern suggest about the fire’s location?", "choices": {"The fire is on that level": "Fire may be on that level; confirm with additional size-up", "The fire is below that level": "Fire must be below that level", "The fire is above that level": "Fire must be above that level", "The fire has already been extinguished": "The fire has already been extinguished"}, "why": "Bidirectional flow through a doorway can suggest a fire on that level, but ventilation and flow paths can move smoke; it is not definitive evidence. Confirm using size-up and other observations."},
  "[\"What does it mean if smoke rises above the level of the opening but fills the doorway?\",\"Reading smoke\",\"The fire might be below the level\"]": {"prompt": "During fireground size-up, smoke fills a doorway and rises above the opening. What possible fire location should firefighters consider?", "choices": {"The fire might be below the level": "The fire might be below that level", "The fire is on that level": "The fire must be on that level", "The fire is on the floor above": "The fire must be on the floor above", "The fire has consumed all of its fuel": "The fire has consumed all of its fuel"}, "why": "Rising smoke may indicate fire below, but smoke movement also depends on ventilation and flow paths. Do not assume a location from smoke alone."},
  "[\"What three things does the final step of reading smoke determine?\",\"Reading smoke\",\"The location of the area of origin, the size of the fire, and the potential for a hostile event\"]": {"prompt": "When reading smoke during fireground size-up, what fire conditions can firefighters use the observations to estimate?", "choices": {"The location of the area of origin, the size of the fire, and the potential for a hostile event": "Possible fire location and size, and the potential for rapid dangerous fire development", "The number of occupants inside, the exits that are available to them, and the water supply on hand": "Exact occupant count, available exits and water supply", "The construction type, the fuel load, and the collapse potential": "Construction type, fuel load and collapse potential with certainty", "The wind direction, the ventilation openings, and the flow path": "Wind direction, exact ventilation openings and the entire flow path with certainty"}, "why": "Smoke observations help estimate possible fire location and size and dangerous fire development, but cannot independently establish them."},
  "[\"How do clean agents extinguish a fire according to the agent summary?\",\"Halogenated-agent extinguishers\",\"They disrupt molecular chains\"]": {"prompt": "In portable extinguishers, how can halocarbon clean agents contribute to extinguishment?", "choices": {"They disrupt molecular chains": "By absorbing heat and, depending on the agent, interrupting combustion reactions", "They displace oxygen": "By creating a soapy foam on cooking oils", "They create a soapy foam": "By laying down a solid smothering crust", "They create a smothering crust": "By adding fuel to the combustion reaction"}, "why": "Halocarbon clean agents can suppress fire through heat absorption and, depending on the agent, chemical effects on combustion; different clean agents do not all act in the same way."},
  "[\"How does the lecture material describe the make-up of a RIC?\",\"Rapid intervention crews\",\"A crew of three firefighters and an officer\"]": {"prompt": "For a four-person rapid intervention crew (RIC), which staffing combination includes a designated officer?", "choices": {"A crew of three firefighters and an officer": "Three firefighters and an officer", "A crew of two firefighters and an officer": "Two firefighters and an officer", "A crew of four firefighters": "Four firefighters without an officer", "A crew of two fully equipped firefighters in a ready state": "Two firefighters in readiness"}, "why": "The four-person crew described here includes an officer and three firefighters. A glossary minimum and a particular crew staffing configuration are not the same."},
  "[\"Which of these appears on the chapter's list of example occupancies?\",\"Occupancy\",\"A nightclub\"]": {"prompt": "Which of these describes an assembly or entertainment occupancy, rather than a construction material or structural feature?"},
  "[\"Which of these does the chapter give as an example of an occupancy?\",\"Occupancy\",\"A daycare\"]": {"prompt": "Which of these describes a childcare occupancy, rather than a structural feature or building material?"},
  "[\"Which of these is one of the example occupancies the chapter lists?\",\"Occupancy\",\"An elementary school\"]": {"prompt": "Which of these describes an educational occupancy, rather than a structural feature or building material?"},
  "[\"What did these historic conflagrations occur alongside?\",\"History of wildland fire management\",\"Major weather events that caused high winds\"]": {"prompt": "In early U.S. fire history, which severe weather condition can intensify large conflagrations?", "choices": {"Major weather events that caused high winds": "High winds associated with major weather events", "Periods of prolonged drought": "Calm air with no wind", "Widespread use of wood-frame construction": "Persistent heavy rainfall", "The absence of any organized fire departments": "The absence of an organized fire department"}, "why": "Strong winds can spread flames and embers rapidly and intensify large fires."},
  "[\"What does the chapter review say backfiring creates?\",\"Indirect attack tactics\",\"A buffer zone\"]": {"prompt": "What is the intended result of backfiring in a wildland indirect attack?"},
  "[\"What manual means of activation do these systems provide?\",\"Special hazard systems\",\"A manual pull station\"]": {"prompt": "What manual means of activation is commonly provided by special-hazard fire suppression systems?"},
  "[\"Which seven ordinary hazard occupancies are named on the lecture slides?\",\"Ordinary hazard areas\",\"Retail stores with on-site storage, light manufacturing, auto showrooms, parking garages, research facilities, hotel laundry rooms, and restaurant kitchens\"]": {"prompt": "For portable fire extinguisher placement, which group consists of examples of ordinary-hazard occupancies, assuming typical fire loads and activities?"},
  "[\"Which extra hazard occupancies are named on the lecture slides?\",\"Extra hazard areas\",\"Woodworking shops; service and repair facilities for cars, aircraft, or boats; and kitchens with deep fryers, flammable liquids, or gases under pressure\"]": {"prompt": "For portable fire extinguisher placement, which group contains examples of extra-hazard activities or occupancies?"},
  "[\"During hydrostatic testing of a portable fire extinguisher, which components does the chapter describe as being pressure tested?\",\"Hydrostatic testing\",\"The cylinder and valve components\"]": {"prompt": "In the portable fire extinguisher hydrostatic testing procedure, which pressure-containing components are tested?"},
  "[\"According to the NFPA 1550 glossary definition used in this course, what is a rapid intervention crew or company?\",\"Rapid intervention crews\",\"A minimum of two fully equipped personnel on site, in a ready state, for immediate rescue of disoriented, injured, lost, or trapped rescue personnel\"]": {"prompt": "Under the NFPA 1550 glossary definition, what is a rapid intervention crew or company?"},
  "[\"According to the NFPA 1700 definition cited in this course, what is a rapid intervention crew?\",\"Fire attack strategies\",\"A dedicated crew of at least one officer and three members positioned outside the IDLH area for rapid deployment to rescue lost or trapped members\"]": {"prompt": "Under the NFPA 1700 crew definition, what is a rapid intervention crew?"},
  "[\"What does the increased space help reduce?\",\"Roof displacement\",\"The feeling of panic\"]": {"prompt": "When a vehicle roof is displaced during extrication, what can the additional working space help reduce?"},
  "[\"In the over-the-head method, what must happen as the pack slides down your back?\",\"Skill Drill 3-5 over-the-head\",\"Your arms must slide into the shoulder straps\"]": {"prompt": "When donning SCBA using the over-the-head method, what must happen as the pack slides down your back?"},
};

function questionOriginalAnswer(item) {
  return item.choices ? item.choices[item.answer ?? 0] : item.answer;
}
function questionEdit(item) {
  const key = JSON.stringify([String(item.q || "").trim(), String(item.context || "").trim(), questionOriginalAnswer(item)]);
  return QUESTION_QUALITY_EDITS[key] || QUESTION_EDITS[key];
}
function questionDisplayChoice(item, choice) {
  return item.savedChoices?.[choice] ?? questionEdit(item)?.choices?.[choice] ?? choice;
}
function questionDisplayExplanation(item) {
  return item.savedExplanation ?? questionEdit(item)?.why ?? item.why;
}

const QUESTION_DOMAIN = {
  1:"fire service operations",2:"firefighter safety",3:"firefighter protective equipment",4:"emergency communications",
  5:"fire behavior",6:"building construction",7:"firefighter tools",8:"fire service ropes and knots",9:"portable fire extinguishers",
  10:"fire service water supply",11:"fire hose and nozzles",12:"fire service ground ladders",13:"fire hose deployment",
  14:"fire suppression operations",15:"forcible entry",16:"fireground ventilation",17:"firefighter search and rescue",
  18:"salvage and overhaul operations",19:"firefighter survival",20:"firefighter rehabilitation",21:"wildland firefighting",
  22:"incident command",23:"fire suppression operations",24:"fire protection systems",25:"fire and life safety education",
  26:"vehicle extrication",27:"technical rescue",28:"fire investigation",29:"hazardous materials response",
  30:"hazardous materials scene size-up",31:"hazardous materials properties",32:"hazardous materials identification",
  33:"hazardous materials response planning",34:"hazardous materials incident operations",35:"hazardous materials protective equipment",
  36:"hazardous materials product control"
};
const QUESTION_CONTEXT_SCOPE = {
  "other metals": "In building construction",
  "special conditions": "During fireground ventilation",
  "scope of the chapter": "In hazardous materials product control",
  "identify, immobilize, disable": "When making a vehicle safe for extrication",
  "gaining access, plan a": "When gaining access to a vehicle during extrication",
  "disentangling, plan b": "During vehicle disentanglement",
  "flammmable liquid characteristics": "When assessing hazardous materials properties",
  "flammable liquid characteristics": "When assessing hazardous materials properties",
  "the structural ensemble": "When selecting structural firefighting PPE",
  "history of wildland fire management": "In the history of wildland firefighting",
  "anatomy of a wildland fire": "In wildland firefighting",
  "what ventilation is": "During fireground ventilation",
  "scene size-up": "When conducting incident size-up",
  "markings and information sources": "When identifying hazardous materials",
  "scene control and safety": "When controlling a hazardous materials incident",
  "container recognition": "When identifying hazardous materials containers",
  "bulk and nonbulk containers": "When identifying hazardous materials containers",
  "special hazard systems": "In special-hazard fire protection systems",
  "reading smoke": "When assessing smoke conditions at a fire",
  "ppe safety considerations": "When selecting or using hazardous materials PPE",
  "levels of training": "In hazardous materials response training",
  "tool categories": "When selecting firefighter tools",
  "osha and epa levels": "When selecting hazardous materials protective ensembles",
  "characteristics of the ics": "In the Incident Command System",
  "incident command system": "In the Incident Command System",
  "general staff and sections": "In the Incident Command System",
  "size-up and the action plan": "During hazardous materials incident size-up and planning",
  "primary search methods": "During a primary building search",
  "primary search": "During a primary building search",
  "search priorities": "When prioritizing a building search",
  "coordination with fire suppression": "During fireground search and suppression",
  "protective actions and exposures": "When planning protective actions at a hazardous materials incident",
  "calorie replacement": "During firefighter rehabilitation",
  "dehydration": "During firefighter rehabilitation",
  "cancer": "When reducing firefighter exposure to carcinogens",
  "injuries and fatalities": "During fire investigation",
  "firefighter down cpr": "During resuscitation of a downed firefighter",
  "hands-only cpr": "During hands-only CPR",
  "initial assessment": "During an initial patient assessment",
  "bleeding control": "When controlling external bleeding",
  "shock": "In emergency medical care",
  "infectious diseases": "When preventing infectious disease exposure",
  "standard precautions": "When applying standard precautions in patient care",
  "glove removal and cleaning": "When removing contaminated medical gloves",
  "specialized roles": "In specialized fire service roles",
  "vertical reach and angles": "When positioning a ground ladder",
  "related terms": "In fire service hose operations",
  "skill drill 15-5 fork inward": "When forcing an inward-opening door using the fork end of a Halligan tool",
  "skill drill 15-10 mortise lock": "When forcing entry through a mortise lock",
  "skill drill 15-15 cutting a latch": "When cutting a door latch with a rotary saw",
  "skill drill 15-24 breaching a stud wall": "When breaching a stud wall",
  "skill drill 16-4 positive pressure": "When setting up positive-pressure ventilation",
  "skill drill 18-1: illuminating a scene": "When illuminating an emergency scene",
  "skill drill 19-5 forward swim technique": "When using the forward-swim self-rescue technique",
  "skill drill 18-8: water catch-all": "When constructing a salvage water catch-all",
  "skill drill 33-1": "During emergency decontamination",
  "roof construction": "When assessing roof construction for ventilation",
  "vertical ventilation hazards": "When assessing vertical ventilation hazards",
  "vehicle components": "In vehicle extrication",
  "supplemental restraint systems": "When assessing vehicle supplemental restraint systems",
  "steering wheel and dash": "During vehicle disentanglement",
  "posts and pillars": "In vehicle body construction",
  "legal authority": "In fire investigation",
  "origin and cause": "In fire investigation",
  "safety glass": "In vehicle extrication",
  "inside hazards": "During a home fire safety survey",
  "catering messages": "When tailoring fire and life safety education to an audience",
  "how you can assist": "During technical rescue support operations",
  "states of matter and changes": "In hazardous materials chemistry",
  "radiation": "When assessing radiation hazards",
  "liquid-fuel fires": "During liquid-fuel fire assessment",
  "products of combustion": "When assessing products of combustion",
  "methods of extinguishment": "During fire suppression",
  "classes of fire": "In fire classification",
  "purpose of a fire extinguisher": "When selecting a portable fire extinguisher",
  "forcible entry tools": "When selecting forcible entry tools",
  "locksets": "When assessing a door lockset",
  "rotary saw entry": "During rotary-saw forcible entry",
  "through-the-lock entry": "During through-the-lock forcible entry",
  "conventional forcible entry": "During conventional forcible entry",
  "water distribution": "In a municipal water supply system",
  "control and shut-off valves": "In a municipal water distribution system",
  "water mains": "In a municipal water distribution system",
  "fire station tours": "During a fire station tour",
  "early america": "In the history of the American fire service",
  "fire ground operations": "During fireground operations"
};
const QUESTION_TOPIC_LEAD = {
  "skill drill 10-5 flow test with a pitot gauge":"During a fire-hydrant flow test using a Pitot gauge",
  "heat transfer":"In fire science",
  "chapter summary":"",
  "chapter review":"",
  "fire in the passenger area":"During a passenger-vehicle cabin fire",
  "fire in the engine compartment":"During a fire in a conventional vehicle’s engine compartment",
  "fire in the cargo area":"During a fire in a passenger vehicle’s cargo area",
  "fire extinguisher design":"On a portable fire extinguisher",
  "purpose of a fire extinguisher":"For portable fire extinguishers",
  "labeling":"On a portable fire extinguisher label",
  "mounting heights":"When mounting a portable fire extinguisher",
  "types of pressure":"In a fire service water supply system",
  "fire load":"In building fire safety",
  "scba components":"On an SCBA",
  "the structural ensemble":"For structural firefighting protective clothing",
  "respiratory hazards":"At a fire or emergency scene",
  "respiratory hazards and smoke":"When assessing respiratory hazards at a fire",
  "limitations of scba":"When using SCBA",
  "donning the scba":"When donning an SCBA",
  "scba inspection and maintenance":"When inspecting or maintaining an SCBA",
  "the firefighter's cross":"In the fire service",
  "unit selection":"When dispatching emergency units",
  "status tracking":"When tracking the status of responding units",
  "call receipt":"During emergency call receipt",
  "three phases":"During an emergency incident",
  "fire department roles":"Within a fire department",
  "chain of command":"Within a fire department's chain of command",
  "skill drill detail":"During vehicle extrication operations",
  "key terms":"",
  "agencies and key terms":"",
  "general considerations":"",
  "general tool safety":"When handling firefighter tools",
  "firefighter survival":"During fireground operations",
  "types of loads":"In building construction",
  "fire behavior":"During firefighting operations",
  "the modern fire service":"Within the modern fire service",
  "energy":"In fire science and water movement",
  "companies":"In fire department organization",
  "protecting exposures":"During fireground operations",
  "ladder construction":"For a fire service ladder",
  "extension ladder parts":"On an extension ladder",
  "cleaning and maintenance":"During equipment cleaning and maintenance",
  "thermal imager":"When using a thermal imaging camera",
  "participants":"During a fire investigation",
  "why fires are investigated":"During a fire investigation",
  "donning and doffing ppe":"When donning or removing firefighting PPE",
  "initial radio report":"During an initial incident radio report",
  "skill drills: donning and doffing":"When donning or removing PPE",
  "ordinary hazard areas":"When evaluating fire extinguisher requirements for ordinary-hazard areas",
  "types of glass":"In building construction",
  "fire attack strategies":"During fire suppression operations",
  "hoisting":"When hoisting equipment with a rope",
  "minuteman hose load":"When loading or deploying a Minuteman hose load",
  "triple-layer hose load":"When loading or deploying a triple-layer hose load",
  "one-firefighter method":"When a single firefighter operates an attack hose line",
  "salvage and overhaul":"During salvage and overhaul operations",
  "overhaul overview":"During overhaul operations",
  "fire suppression and fire attack":"During fire suppression operations",
  "closing a survey":"During a residential fire safety survey",
  "preincident plans":"When developing a preincident plan",
  "water sources":"For a fire service water supply",
  "fuel":"In wildland firefighting",
  "weather":"When assessing wildland fire conditions",
  "gas service":"When dealing with a building's gas service",
  "water service":"When dealing with a building's water service",
  "skill drills":"During technical rescue operations",
  "skill drill 3-1 and 3-2":"When donning structural firefighting protective clothing",
  "skill drill 33-1":"During hazardous materials response planning",
  "skill drill 12-1: clean, inspect, maintain, store":"When cleaning, inspecting, or maintaining a ground ladder",
  "skill drill 3-3 seat mount":"When donning SCBA from a seat mount",
  "skill drill 3-4 compartment mount":"When donning SCBA from a compartment mount",
  "skill drill 3-5 over-the-head":"When donning SCBA using the over-the-head method",
  "skill drill 3-6 coat method":"When donning SCBA using the coat method",
  "skill drill 3-7 face piece":"When donning or checking an SCBA facepiece",
  "skill drill 3-9 visual inspection":"During an SCBA visual inspection",
  "skill drill 3-10 operational inspection":"During an SCBA operational inspection",
  "skill drill 3-11 cylinder change":"When changing an SCBA cylinder",
  "skill drill 3-12 changing for another":"When changing an SCBA cylinder for another firefighter",
  "skill drill 3-13 refilling":"When refilling an SCBA cylinder",
  "skill drill 3-14 cleaning":"When cleaning an SCBA",
  "skill drill 8-20 hoisting an uncharged hose line":"When preparing or hoisting an uncharged hose line with a rope",
  "skill drill 8-19 hoisting a charged hose line":"When hoisting a charged hose line",
  "skill drill 12-14: using a leg lock":"When using a leg lock on a ground ladder",
  "skill drill 12-7: tying the halyard":"When tying an extension ladder halyard",
  "skill drill 16-6 power saw":"When operating a power saw for ventilation",
  "skill drill 18-15: multi-gas meter":"When using a multi-gas meter",
  "skill drill 18-10: two-firefighter fold":"When two firefighters fold a salvage cover",
  "skill drill 18-9: one-firefighter fold":"When one firefighter folds a salvage cover",
  "skill drill 23-1 using a tic":"When using a thermal imaging camera (TIC)",
  "skill drill 23-4 in-line foam eductor":"When setting up an in-line foam eductor",
  "skill drill 23-8 annual hose service test":"During the annual fire hose service test",
};
const QUESTION_OVERRIDES = {
  "What is a pressure indicator?":"What is the purpose of the pressure indicator on a pressurized portable fire extinguisher?",
  "What should you do first in Skill Drill 30-1, using the ERG?":"When using the Emergency Response Guidebook (ERG) to identify a hazardous material, what should you do first?",
  "After identifying the chemical in Skill Drill 30-1, what comes next?":"After identifying the chemical in the Emergency Response Guidebook (ERG), what comes next?",
  "What is the first step of Skill Drill 33-1, performing emergency decontamination?":"What is the first step for a responder performing emergency decontamination?",
  "Which respirator is donned in Skill Drill 35-5, the Level C ensemble?":"Which respirator is donned with a Level C hazardous materials protective ensemble?",
  "Which items are donned in Skill Drill 35-7, the Level D ensemble?":"Which protective items are donned with a Level D hazardous materials ensemble?",

  "What does the pressure indicator show?":"On a pressurized portable fire extinguisher, what does the pressure indicator show?",
  "Which three forms can the pressure indicator take?":"What three types of pressure indicators may be found on portable fire extinguishers?",
  "What is the cylinder also called?":"What is another name for the cylinder of a portable fire extinguisher?",
  "How do these laws vary?":"How do laws governing emergency vehicle operation vary in the United States?",
  "Where does that foot end up?":"When using a ladder leg lock, where does the foot pushed back through the two lower rungs end up?",
  "What do construction workers use that often causes these fires?":"Which equipment used during construction, renovation, or demolition can cause a fire?",
  "What instrument is used to detect the presence of these gases?":"When assessing gases released by a lithium-ion traction battery, which instrument is used to detect the gases?",
  "What is the first step in Skill Drill 13-26?":"What is the first step when replacing a defective section of fire hose?",
  "Where must the firefighter avoid standing in Skill Drill 13-5?":"When operating a four-way hydrant valve, where must the firefighter avoid standing?",
  "When does a second firefighter start climbing in Skill Drill 13-22?":"When advancing a hose line up an extension ladder, when should the second firefighter start climbing?",
  "What is done first in Skill Drill 23-5?":"When applying foam using the roll-on method, what should the firefighter do first?",
  "Which valve is located and closed in Skill Drill 14-10?":"When shutting off a building's gas utilities, which valve is located and closed?",
  "What is located in Skill Drill 14-11?":"When shutting off electrical utilities at a building, what control must firefighters locate?",
  "What is the final step of Skill Drill 12-1?":"After cleaning, inspecting, and maintaining a ground ladder, what is the final step?",
  "What is the first step?||Skill Drill 8-9 Clove Hitch Around an Object":"What is the first step when tying a clove hitch around an object?",
  "What is a chain?||Fire behavior":"In wildland firefighting, what is a chain as a unit of distance?",
  "What is a swivel?||Fire hydrants":"In a fire hydrant connection, what is a swivel?",
  "What is a bight?":"In fire service rope work, what is a bight?",
  "What is a loop?||Bends in the rope":"When working with fire service rope, what is a loop?",
  "What is the mantle?||Kernmantle rope":"What part of a kernmantle rope is called the mantle?",
  "What is a wetting agent?":"What is a wetting agent used in firefighting?",
  "What is a run?":"In fire department dispatching, what is a run?",
  "What is a flag down?":"In emergency response communications, what is a flag down?",
  "What is a stud?":"In building wall construction, what is a stud?",
  "What is a cascade system?":"For refilling SCBA cylinders, what is a cascade system?",
  "What are pawls described as in the chapter summary?":"What are pawls on an extension ladder?",
  "How is the LEL described in the chapter review?":"For a gas-fuel fire, what does the lower explosive limit (LEL) mean?",
  "What is done with the fog streams as the teams reach the tank?":"During the flammable-gas cylinder fire procedure, what is done with the fog streams as the teams reach the tank?",
  "What is a pressure indicator?||Fire extinguisher design":"What is the purpose of the pressure indicator on a pressurized portable fire extinguisher?",
  "What does the regulator do?||SCBA components":"What is the function of the regulator on an SCBA?",
  "What do protection plates prevent?||Protection plates":"On a fire service ground ladder, what do protection plates prevent?",
  "What is a beam?||Ladder construction":"Which part of a fire service ladder is called a beam?",
  "What is a collapse zone?":"What is a collapse zone at a fire scene?",
  "What is a flow path?":"What is a flow path in a burning structure?",
  "What is a junction box?":"In portable fireground lighting, what is a junction box?",
  "What is a spot fire?||Anatomy of a wildland fire":"In wildland firefighting, what is a spot fire?",
  "What is the operating stem?||Dry barrel hydrants":"What is the operating stem of a dry-barrel fire hydrant?",
  "What is the stem nut?||Dry barrel hydrants":"What is the stem nut on a dry-barrel fire hydrant?",
  "How are target hazards described in the chapter summary?":"In preincident planning, which properties are considered target hazards?",
  "What are preincident plans, in the chapter's own summary?":"What information does a fire department preincident plan contain?",
  "In what is the fire load measured in the chapter summary?":"How is fire load measured in a building?",
  "In which direction is the sweep made according to the chapter summary?":"When using the PASS technique with a portable fire extinguisher, in which direction should the nozzle be swept?",
  "Which three ordinary hazard examples does the chapter review give?":"Which three locations are examples of ordinary-hazard occupancies for portable extinguisher placement?",
  "Which four suppression methods does the chapter summary list?":"Which four methods can portable fire extinguishers use to suppress a fire?",
  "How is an anchor point described in the chapter summary?":"What is an anchor point when fighting a wildland fire?",
  "Which mechanical damage is named in the chapter review?":"What are examples of mechanical damage to fire hose?",
  "What is hoisted with the fold at the top?":"During rope hoisting, what equipment is lifted with the fold at the top?",
  "What is done with the nozzle?||Skill Drill 8-20 Hoisting an Uncharged Hose Line":"When preparing an uncharged hose for rope hoisting, what is done with the nozzle?"

};
const QUESTION_STOP_WORDS = new Set("a an the and or in on of for to at by from with as is are was were be being been what which when how why where who that this these those not after before during while should must can do does did will would may many much first second third last next step method process use using used fire firefighter firefighters service operations equipment system systems types type general safety".split(" "));
function promptWords(value) {
  return (String(value || "").toLowerCase().match(/[a-z0-9]+/g) || []).filter(w => !QUESTION_STOP_WORDS.has(w)).map(w => w.length > 4 ? w.replace(/s$/, "") : w);
}
function promptDomain(item) {
  const match = /chapter\s*(\d+)/i.exec(item.tag || "") || /^ch(\d+)/i.exec(item.chapter || "");
  return match ? QUESTION_DOMAIN[Number(match[1])] || "firefighter training" :
    /ems/i.test(item.chapter || item.tag || "") ? "emergency medical care" : "firefighter training";
}
function lowerFirstTopic(t) {
  return /^[A-Z]{2,}(?:\b|[-/])/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1);
}
function promptTopic(item) {
  const raw = String(item.context || "").trim();
  const key = raw.toLowerCase();
  const domain = promptDomain(item);
  if (Object.prototype.hasOwnProperty.call(QUESTION_CONTEXT_SCOPE, key)) return QUESTION_CONTEXT_SCOPE[key];
  if (Object.prototype.hasOwnProperty.call(QUESTION_TOPIC_LEAD, key)) {
    const lead = QUESTION_TOPIC_LEAD[key];
    // Context name can be reused by unrelated chapters; use the specific domain there.
    if ((key === "fuel" || key === "weather" || key === "fire behavior") && domain !== "wildland firefighting") return "In " + domain;
    if (key === "energy") return "In " + domain;
    if (key === "skill drill detail" && domain !== "vehicle extrication") return "During " + domain;
    return lead || "In " + domain;
  }
  let topic = raw.replace(/^skill\s*drills?\s*(?:\d+\s*-\s*\d+(?:\s+and\s+\d+\s*-\s*\d+)?)?\s*[:–-]?\s*/i,"").replace(/\s*\(.*?\)\s*$/,"").trim();
  if (!topic || /^(?:other|general|basic|technical|special|additional)\s+(?:considerations|equipment|hazards|incidents|information|terms|principles)$/i.test(topic)
      || /^(?:key terms|overview|introduction|summary|three phases|skill drills?)$/i.test(topic)) return "In " + domain;
  const wasDrill = /^skill\s*drill/i.test(raw);
  topic = lowerFirstTopic(topic).replace(/^j tool\b/i,"J tool").replace(/^a tool\b/i,"A tool").replace(/^co2\b/i,"CO2");
  if (/^what (?:fire|ventilation) is$/i.test(topic)) return "In " + domain;
  // These are actions rather than objects.
  if (/^(?:donning|doffing|cleaning|inspecting|maintaining|using|operating|raising|lowering|climbing|hoisting|tying|receiving|replacing|opening|closing|shutting|deploying|loading|unloading|advancing|carrying|supplying|escaping|initiating|locating|breaking|performing|constructing|preparing|transferring|establishing|setting|testing|stopping|handling|selecting|connecting|approaching|applying|working|managing|controlling|reporting|estimating|identifying|transporting|refilling|mounting|dismounting|caring|placing|suppressing|extinguishing)\b/i.test(topic)) return "When " + topic;
  if (wasDrill) {
    if (/^(?:assisting|cleaning|inspecting|opening|shutting|operating|using|tying|deploying|maintaining|illuminating|breaching|cutting|folding|rolling|extending|removing|retracting|securing|ventilating|changing|checking|pressurizing|drying|washing|draining|marking|rescuing|testing|attacking|donning|doffing)\b/i.test(topic)) return "When " + topic;
    return "During the " + topic + " procedure";
  }
  // Prefer a grammatical setting rather than reprinting a heading.
  if (/^(?:advantages|disadvantages|benefits|limitations|purpose|history|types|functions|causes|effects|factors|role|parts) of\b/i.test(topic)) return "In " + domain;
  if (/^(?:who|why|what|how|when|where)\b/i.test(topic)) return "In " + domain;
  const stem = String(item.q || "");
  const topicWords = promptWords(topic);
  const stemWords = new Set(promptWords(stem));
  const sharesTopic = topicWords.some(word => stemWords.has(word));
  // A named subject in the question itself does not need the section heading
  // echoed. When the stem depends on a topic, identify both subject area and
  // topic, rather than pasting a raw heading as an ungrammatical "For ...".
  if (sharesTopic || !topicWords.length ||
      /^(?:other|general|basic|technical|special|additional|related|miscellaneous)\b/i.test(topic)) return "In " + domain;
  return "In " + domain + ", regarding " + topic;
}
function questionPrompt(item) {
  if (typeof item.savedPrompt === "string") return item.savedPrompt;
  const original = String(item.q || "").trim();
  if (!original) return original;
  const targeted = questionEdit(item);
  if (targeted) return targeted.prompt;
  const context = String(item.context || "").trim();
  const override = QUESTION_OVERRIDES[original + "||" + context] || QUESTION_OVERRIDES[original];
  if (override) return override;
  // Preserve questions that have already been explicitly contextualized.
  if (/^(?:When preparing an uncharged hose line|After preparing an uncharged hose line|During ground preparation for rope hoisting|When assembling the textbook|In the textbook|While already wearing structural firefighting|During overhaul, what must firefighters|After the main body of fire is knocked down)/i.test(original)) return original;
  let stem = original
    .replace(/\s+(?:as defined|as listed|as described|as identified|as named|as given) (?:in|by) (?:this|the) chapter(?: review| summary)?(?=\?)/i,"")
    .replace(/\s+(?:in this chapter|in the chapter|in this drill)(?=\?)/i,"")
    .replace(/,?\s+(?:according to|in) the chapter(?:'s own)?(?: summary| review)?\s*\?/i,"?")
    .replace(/\b(?:does|did) the chapter (?:review|summary) (?:give|list|name|describe)\b/i,"are applicable")
    .replace(/^(?:In|During|According to)\s+Skill\s*Drill\s+\d+\s*-\s*\d+\s*[,;:]\s*/i,"")
    .replace(/\s+(at the (?:start|end)) of\s+Skill\s*Drill\s+\d+\s*-\s*\d+(?=\s*\?)/i," $1")
    .replace(/\s+(?:in|during|for|of|according to)\s+Skill\s*Drill\s+\d+\s*-\s*\d+(?=\s*\?)/i,"")
    .replace(/^(What|Which) is (?:listed|named) as\b/i,"$1 is")
    .trim();
  // Avoid changing case of an acronym at the beginning of a question.
  const questionTokens = new Set(promptWords(stem));
  const topicTokens = promptWords(context.replace(/^skill\s*drills?\s*[\d\s-]*:?\s*/i,""));
  const overlaps = topicTokens.filter(w=>questionTokens.has(w)).length;
  const generic = /\b(?:this|that|these|those|it|they|the (?:first|second|third|next|last) step|the procedure|the method|the system|the device|the component|the tool|the equipment|the pump|the valve|the line|the hose|the nozzle|the cylinder|the rope|the ladder|the firefighter)\b/i.test(stem);
  const changed = stem !== original;
  const short = stem.split(/\s+/).length <= 10;
  const drill = /skill\s*drill/i.test(context) || /skill\s*drill/i.test(original);
  // Already specific enough: no redundant topic prefix.
  const definition = /^(?:what is|what are|what does)\s+/i.test(stem) && stem.split(/\s+/).length <= 8;
  if (!changed && !drill && overlaps >= Math.min(2,Math.max(1,topicTokens.length)) && !generic && !definition) return stem;
  if (!changed && !drill && overlaps >= 1 && stem.split(/\s+/).length >= 9 && !/\b(?:this|that|these|those|it|they|the (?:first|second|third|next|last) step|the procedure|the method)\b/i.test(stem)) return stem;
  if (!changed && !drill && !generic && !short && (overlaps || stem.split(/\s+/).length >= 17)) return stem;
  let lead = definition && topicTokens.length && topicTokens.every(w=>questionTokens.has(w)) && !drill ? "In " + promptDomain(item) : promptTopic(item);
  // Do not use a topic that states the correct answer. Use field context
  // instead, or the original question if even the broad field gives it away.
  const answer = item.choices ? item.choices[item.answer ?? 0] : item.answer;
  const leadGivesAnswer = l => {
    const a = String(answer || "").toLowerCase().trim().replace(/^[an]+\s+|^the\s+/,"");
    const lv = l.toLowerCase();
    if (a.length > 2 && lv.includes(a)) return true;
    const aw = promptWords(a); const lw = new Set(promptWords(l));
    return aw.length > 0 && aw.length <= 3 && aw.every(w=>lw.has(w)) && !aw.every(w=>questionTokens.has(w));
  };
  if (leadGivesAnswer(lead)) lead = "In " + promptDomain(item);
  if (leadGivesAnswer(lead)) return stem;
  if (!lead || stem.toLowerCase().startsWith(lead.toLowerCase())) return stem;
  const leadWords = promptWords(lead);
  if (!changed && leadWords.length >= 2 && leadWords.every(w => questionTokens.has(w)) &&
      !/\b(?:this|that|these|those|the procedure|the method|the next step)\b/i.test(stem)) return stem;
  if (/^(?:when|while|during|in the context of|in a |in an |on a |on an |on the |for a |for an |for the )/i.test(stem) && !changed) return stem;
  if (!changed && stem.toLowerCase().startsWith("in " + promptDomain(item).toLowerCase())) return stem;
  return lead + ", " + lowerFirstTopic(stem);
}


function startMissedPractice(items) {
  const wanted = new Set(items.map(missedKey));
  const pool = quizQuestions.filter((question) => wanted.has(missedKey(question)));
  if (!pool.length) return;
  switchView("quiz");
  startQuiz(pool, "missed");
}

function confirmRestartQuiz() {
  const ok = window.confirm(isExamMode() && quizMode === "chapter"
    ? "Start a new exam? A fresh set of 100 questions will be drawn and your current score cleared."
    : "Restart this round? Your current score will be cleared.");
  if (!ok) return;
  startQuiz(quizMode === "missed" && quizSet.length ? [...quizSet] : undefined, quizMode === "missed" && quizSet.length ? "missed" : "chapter");
}

function renderQuizQuestion(savedChoiceMap) {
  if (!quizSet.length) {
    renderQuizEmpty();
    return;
  }
  answeredCurrent = false;
  selectedChoice = null;
  selectedChoiceButton = null;
  const question = quizSet[quizOrder[quizIndex]];
  currentChoiceMap = Array.isArray(savedChoiceMap) && savedChoiceMap.length >= 2 &&
    savedChoiceMap.every(item => item && typeof item.choice === "string" && typeof item.isCorrect === "boolean") &&
    savedChoiceMap.filter(item => item.isCorrect).length === 1
    ? savedChoiceMap : buildExamChoices(question).map(item => ({ ...item, choice: questionDisplayChoice(question, item.choice) }));
  elements.quizCounter.textContent = `Question ${quizIndex + 1} of ${quizSet.length}`;
  elements.quizScore.textContent = `${quizScore} / ${quizIndex}`;
  elements.bestScore.textContent = `${appState.bestScore}%`;
  elements.quizProgress.style.width = `${(quizIndex / quizSet.length) * 100}%`;
  elements.quizReference.hidden = true;
  elements.quizReference.open = false;
  elements.quizTag.textContent = question.tag;
  const contextLine = [question.context ? `Section: ${question.context}` : "", question.examSection ? `Exam section: ${question.examSection}` : ""].filter(Boolean).join(" · ");
  elements.quizContext.hidden = !contextLine;
  elements.quizContext.textContent = contextLine;
  elements.questionText.textContent = questionPrompt(question);
  elements.feedback.className = "feedback";
  elements.feedback.textContent = "";
  elements.nextQuestion.disabled = true;
  elements.nextQuestion.textContent = "Check answer";
  elements.readQuestion.disabled = false;
  elements.resultActions.hidden = true;
  elements.answers.innerHTML = "";

  currentChoiceMap.forEach((choiceItem, displayIndex) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    const letter = String.fromCharCode(65 + displayIndex);
    button.setAttribute("aria-label", `${letter}. ${choiceItem.choice}`);
    button.innerHTML = `<span class="key" aria-hidden="true">${letter}</span><span class="answer-text">${escapeHtml(choiceItem.choice)}</span><span class="mark" aria-hidden="true"></span>`;
    button.addEventListener("click", () => selectQuizAnswer(choiceItem, button));
    elements.answers.append(button);
  });
}

const MARK_RIGHT = '<svg viewBox="0 0 24 24" class="mark"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const MARK_WRONG = '<svg viewBox="0 0 24 24" class="mark"><path d="M6 6l12 12M18 6L6 18"/></svg>';

function selectQuizAnswer(choiceItem, button, persist = true) {
  if (answeredCurrent) return;
  $$(".answer").forEach((answerButton) => {
    answerButton.classList.remove("is-selected");
    answerButton.setAttribute("aria-pressed", "false");
  });
  selectedChoice = choiceItem;
  selectedChoiceButton = button;
  button.classList.add("is-selected");
  button.setAttribute("aria-pressed", "true");
  elements.nextQuestion.disabled = false;
  if (persist) saveQuizSession();
}

function renderQuizEmpty() {
  elements.quizCounter.textContent = "Pick a chapter";
  elements.quizScore.textContent = "0 / 0";
  elements.bestScore.textContent = `${appState.bestScore}%`;
  elements.quizProgress.style.width = "0%";
  elements.quizTag.textContent = "Chapter";
  elements.quizReference.hidden = true;
  elements.quizReference.open = false;
  elements.questionText.textContent = "Pick a chapter above to start a practice round.";
  elements.quizContext.hidden = true;
  elements.resultActions.hidden = true;
  elements.readQuestion.disabled = true;
  elements.answers.innerHTML = "";
  elements.feedback.className = "feedback";
  elements.feedback.textContent = "";
  elements.nextQuestion.disabled = true;
  elements.nextQuestion.textContent = "Check answer";
}

function answerQuestion(choiceItem, button) {
  if (answeredCurrent) return;
  answeredCurrent = true;
  const question = quizSet[quizOrder[quizIndex]];
  const isCorrect = choiceItem.isCorrect;
  if (isCorrect) {
    quizScore += 1;
    if (quizMode === "missed") removeMissed(question);
  } else {
    addMissed(question);
    roundMissed.push(question);
  }
  paintAnsweredQuestion(choiceItem, button, true);
  saveQuizSession();
}

function paintAnsweredQuestion(choiceItem, button, scroll) {
  const question = quizSet[quizOrder[quizIndex]];
  const isCorrect = choiceItem.isCorrect;
  elements.quizReference.hidden = false;
  elements.feedback.className = isCorrect ? "feedback good" : "feedback bad";
  elements.feedback.innerHTML = `<strong>${isCorrect ? "Correct" : "Not quite"}</strong>${escapeHtml(questionDisplayExplanation(question))}`;

  $$(".answer").forEach((answerButton, displayIndex) => {
    const mapped = currentChoiceMap[displayIndex];
    answerButton.disabled = true;
    answerButton.classList.remove("is-selected");
    const mark = answerButton.querySelector(".mark");
    if (mapped.isCorrect) {
      answerButton.classList.add("is-correct");
      if (mark) mark.outerHTML = MARK_RIGHT;
    } else if (answerButton !== button) {
      answerButton.classList.add("is-dim");
    }
  });
  if (!isCorrect) {
    button.classList.add("is-wrong");
    const mark = button.querySelector(".mark");
    if (mark) mark.outerHTML = MARK_WRONG;
  }

  elements.quizScore.textContent = `${quizScore} / ${quizIndex + 1}`;
  elements.quizProgress.style.width = `${((quizIndex + 1) / quizSet.length) * 100}%`;
  elements.nextQuestion.disabled = false;
  elements.nextQuestion.textContent = quizIndex === quizSet.length - 1 ? "See results" : "Next question";
  if (scroll) elements.feedback.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function removeMissed(question) {
  const key = missedKey(question);
  const before = appState.missed.length;
  appState.missed = appState.missed.filter((item) => missedKey(item) !== key);
  if (appState.missed.length !== before) {
    saveState();
    renderMissedBadge();
  }
}

function addMissed(question) {
  const key = missedKey(question);
  const existing = appState.missed.find((item) => missedKey(item) === key);
  if (!existing) {
    appState.missed.unshift({
      q: question.q,
      answer: question.choices[question.answer],
      why: question.why,
      tag: question.tag,
      context: question.context || "",
      chapter: question.chapter
    });
    appState.missed = appState.missed.slice(0, 60);
    saveState();
    renderMissedBadge();
  }
}

function goNextQuestion() {
  if (!answeredCurrent) {
    if (!selectedChoice || !selectedChoiceButton) return;
    answerQuestion(selectedChoice, selectedChoiceButton);
    return;
  }
  if (quizIndex === quizSet.length - 1) {
    finishQuiz();
    return;
  }
  quizIndex += 1;
  renderQuizQuestion();
  saveQuizSession();
}

function finishQuiz() {
  const total = quizSet.length;
  const percent = Math.round((quizScore / total) * 100);
  appState.bestScore = Math.max(appState.bestScore, percent);
  appState.completedRound = { chapter: appState.chapter, mode: quizMode, score: quizScore, total,
    missedKeys: roundMissed.map(missedKey) };
  clearQuizSession();
  renderQuizResult(quizScore, total, quizMode, roundMissed.length);
  remindUpdateAfterRound();
}

function renderQuizResult(score, total, mode, missedCount) {
  const percent = Math.round((score / total) * 100);
  elements.quizProgress.style.width = "100%";
  elements.quizCounter.textContent = "Round complete";
  elements.quizScore.textContent = `${score} / ${total}`;
  elements.bestScore.textContent = `${appState.bestScore}%`;
  elements.quizTag.textContent = mode === "missed" ? "Missed-question round" : "Results";
  elements.quizReference.hidden = true;
  elements.quizReference.open = false;
  elements.quizContext.hidden = true;
  elements.questionText.textContent = `${score} of ${total} correct`;
  elements.answers.innerHTML = `<p class="result-score">${percent}%</p>`;
  elements.feedback.className = percent >= 80 ? "feedback good" : "feedback bad";
  elements.feedback.innerHTML = percent >= 80
    ? "<strong>Passing pace</strong>Clear the Review tab, then try a longer round."
    : `<strong>Keep working</strong>Most exams require 70–80%. Review the ${missedCount} you missed while they are fresh.`;
  elements.resultActions.hidden = false;
  elements.retryMissedRound.hidden = !roundMissed.length;
  elements.nextQuestion.disabled = true;
  elements.readQuestion.disabled = true;
}

function readCurrentQuestion() {
  if (!quizSet.length) return;
  const question = quizSet[quizOrder[quizIndex]];
  const answerText = currentChoiceMap
    .map(({ choice }, index) => `${String.fromCharCode(65 + index)}. ${choice}.`)
    .join(" ");
  speak(`${questionPrompt(question)} Your choices are. ${answerText}`, "quiz");
}

function renderCard() {
  const currentCards = activeCards();
  if (!currentCards.length) {
    appState.cardIndex = 0;
    const exam = isExamMode();
    elements.cardCounter.textContent = exam ? "Exam" : "Pick a chapter";
    elements.cardKicker.textContent = exam ? examTitle() : "Chapter";
    elements.cardFront.textContent = exam
      ? `${examTitle()} has no flashcards. Its questions are drawn from the chapters, so review their cards instead.`
      : "Select a chapter to review flashcards.";
    elements.cardHint.textContent = exam
      ? "Open the Quiz tab to sit the exam"
      : "Use the chapter picker at the top";
    elements.flashcard.classList.remove("is-flipped");
    saveState();
    return;
  }
  const index = clampIndex(appState.cardIndex, currentCards.length);
  appState.cardIndex = index;
  const [front, back] = currentCards[index];
  elements.cardCounter.textContent = `${index + 1} of ${currentCards.length}`;
  elements.cardKicker.textContent = cardFlipped ? "Answer" : "Term";
  elements.cardFront.textContent = cardFlipped ? back : front;
  elements.cardHint.textContent = cardFlipped ? "Tap to see the term" : "Tap to flip";
  elements.flashcard.classList.toggle("is-flipped", cardFlipped);
  saveState();
}

function moveCard(offset) {
  if (!activeCards().length) return;
  cardFlipped = false;
  appState.cardIndex = clampIndex(appState.cardIndex + offset, activeCards().length);
  renderCard();
}

function markCard(kind) {
  if (!activeCards().length) return;
  const term = activeCards()[appState.cardIndex][0];
  appState.knownCards = appState.knownCards.filter((item) => item !== term);
  appState.needsWorkCards = appState.needsWorkCards.filter((item) => item !== term);
  if (kind === "known") appState.knownCards.push(term);
  if (kind === "needsWork") appState.needsWorkCards.push(term);
  saveState();
  moveCard(1);
}

function readCurrentCard() {
  if (!activeCards().length) return;
  const [front, back] = activeCards()[appState.cardIndex];
  speak(`${front}. ${back}`, "card");
}

function renderMissedBadge() {
  const count = activeMissed().length;
  elements.missedBadge.hidden = !count;
  elements.missedBadge.textContent = count > 99 ? "99+" : String(count);
}

function renderMissedScope() {
  $$("#missedScope button").forEach((button) => {
    button.setAttribute("aria-checked", String(button.dataset.scope === appState.missedScope));
  });
  const other = appState.missed.length - appState.missed.filter((item) => appState.chapter === "all" || item.chapter === appState.chapter).length;
  $("#missedScope").hidden = !appState.chapter || appState.chapter === "all" || (!other && appState.missedScope === "chapter");
}

function renderMissed() {
  elements.missedList.innerHTML = "";
  renderMissedScope();
  renderMissedBadge();
  const missedItems = activeMissed();
  elements.practiceMissed.hidden = !missedItems.length;
  elements.practiceMissed.textContent = `Quiz me on these ${missedItems.length}`;
  if (!missedItems.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = hasChapterSelected()
      ? `No missed questions saved for ${CHAPTER_LABELS[appState.chapter]}. Take a quiz and anything missed will show up here.${appState.missed.length ? " Tap All chapters to see the rest." : ""}`
      : "Select a chapter above to review missed questions, or choose All Chapters.";
    elements.missedList.append(empty);
    return;
  }

  missedItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "missed-item";
    card.innerHTML = `
      <h3>${escapeHtml(questionPrompt(item))}</h3>
      <p class="answer-line">${escapeHtml(questionDisplayChoice(item, item.answer))}</p>
      <p class="review-explanation">${escapeHtml(questionDisplayExplanation(item))}</p>
      <details class="study-reference">
        <summary>Study reference</summary>
        <p class="q-tag"><span class="reference-chapter">${escapeHtml(item.tag || "")}</span>${item.context ? ` · Section: ${escapeHtml(item.context)}` : ""}</p>
      </details>
    `;
    elements.missedList.append(card);
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* ---------- user-controlled app releases ---------- */
let updateRegistration = null;
let pendingRelease = null;
let deferredVersion = null;
let deferredUntilRoundEnd = false;
let applyingUpdate = false;
let updateCheckInFlight = null;
let updateActivationTimeout = null;
let lastReleaseProbe = 0;

function activeRound() {
  return Boolean(appState.quizSession && (roundRestoreBlocked || (quizSet.length && (quizIndex > 0 || answeredCurrent || selectedChoice || $("#quizView").classList.contains("is-active")))));
}

function workerVersion(worker) {
  if (!worker) return Promise.resolve(null);
  return new Promise(resolve => {
    const channel = new MessageChannel();
    const timeout = setTimeout(() => { channel.port1.close(); resolve(null); }, 1500);
    channel.port1.onmessage = event => {
      clearTimeout(timeout);
      channel.port1.close();
      resolve(typeof event.data?.version === "string" ? event.data.version : null);
    };
    try { worker.postMessage({ type: "GET_VERSION" }, [channel.port2]); }
    catch { clearTimeout(timeout); channel.port1.close(); resolve(null); }
  });
}

function showUpdateDialog() {
  if (!pendingRelease || applyingUpdate) return;
  const dialog = $("#updateDialog");
  if (!dialog || dialog.open) return;
  $("#updateVersion").textContent = `Version ${pendingRelease.version} is ready.`;
  $("#updateMessage").textContent = activeRound()
    ? "Your round is in progress. Upgrade now and resume the same questions, or finish this round first. Your score and progress will be kept."
    : appState.completedRound ? "Your round is complete. Upgrade when ready — your result and review history will be kept."
    : "Install the latest fixes and improvements when you are ready. Your saved progress will be kept.";
  $("#updateError").textContent = "";
  $("#updateNow").disabled = false;
  $("#updateLater").disabled = false;
  dialog.showModal();
}

function deferUpdate() {
  if (!pendingRelease || applyingUpdate) return;
  deferredVersion = pendingRelease.version;
  deferredUntilRoundEnd = activeRound();
  $("#updateDialog").close();
  $("#forceUpdate").textContent = "Update available — upgrade";
}

function remindUpdateAfterRound() {
  if (!pendingRelease || !deferredUntilRoundEnd) return;
  deferredVersion = null;
  deferredUntilRoundEnd = false;
  showUpdateDialog();
}

async function detectUpdate(registration, manual = false) {
  // A second tab may have activated the newer worker. Never reload this tab
  // until its own user approves.
  const waiting = registration.waiting;
  const worker = waiting || registration.active;
  const version = await workerVersion(worker);
  if (!version || version === APP_VERSION) return false;
  pendingRelease = { version, worker, waiting: !!waiting };
  $("#forceUpdate").textContent = "Update available — upgrade";
  if (manual || (deferredVersion !== version && !deferredUntilRoundEnd)) showUpdateDialog();
  return true;
}

async function checkForUpdate(manual = false) {
  const button = $("#forceUpdate");
  if (!updateRegistration && !("serviceWorker" in navigator)) {
    if (manual) button.textContent = "Update unavailable — reload this page";
    return;
  }
  if (updateCheckInFlight) {
    await updateCheckInFlight;
    if (manual && pendingRelease) showUpdateDialog();
    return;
  }
  if (manual) button.textContent = "Checking…";
  updateCheckInFlight = (async () => {
    try {
      if (!updateRegistration) updateRegistration = await navigator.serviceWorker.register("sw.js", { updateViaCache: "none" });
      // Safari and CDNs can retain the worker URL even on a normal refresh.
      // A cache-busted probe discovers the real release without touching progress.
      if (manual || Date.now() - lastReleaseProbe > 5 * 60 * 1000) try {
        lastReleaseProbe = Date.now();
        const response = await fetch(`sw.js?ff_check=${Date.now()}`, { cache: "no-store" });
        if (response.ok) {
          const version = (await response.text()).match(/const APP_VERSION = "([0-9.]+)";/)?.[1];
          const workerRelease = await workerVersion(updateRegistration.waiting || updateRegistration.active);
          if (version && version !== APP_VERSION && version !== workerRelease) {
            updateRegistration = await navigator.serviceWorker.register(`sw.js?ff_release=${encodeURIComponent(version)}&ff_check=${Date.now()}`, { updateViaCache: "none" });
            const installing = updateRegistration.installing;
            if (installing) installing.addEventListener("statechange", () => {
              if (installing.state === "installed" || installing.state === "activated") detectUpdate(updateRegistration, manual).catch(() => {});
            });
          }
        }
      } catch { /* The usual service-worker update is still available offline. */ }
      await updateRegistration.update();
      const found = await detectUpdate(updateRegistration, manual);
      if (manual && !found && !updateRegistration.installing && !pendingRelease)
        button.textContent = "Up to date — check again";
    } catch {
      if (manual) button.textContent = "Unable to check — try again";
    }
  })();
  try { await updateCheckInFlight; } finally { updateCheckInFlight = null; }
}

function updateFailed(message) {
  applyingUpdate = false;
  clearTimeout(updateActivationTimeout);
  $("#updateError").textContent = message;
  $("#updateNow").disabled = false;
  $("#updateLater").disabled = false;
  $("#updateNow").textContent = "Upgrade now";
}

async function applyUpdate() {
  if (!pendingRelease || applyingUpdate) return;
  // Even a round at question 1 (or temporarily unavailable) must survive.
  // Never clear the session merely because a user is on the Listen tab.
  try {
    if (appState.quizSession && quizSet.length && !roundRestoreBlocked) saveQuizSession();
    if (!await confirmProgressSaved()) throw new Error("Progress not stored");
  } catch {
    updateFailed("Your progress could not be saved. Save a backup before upgrading.");
    return;
  }
  applyingUpdate = true;
  $("#updateNow").disabled = true;
  $("#updateLater").disabled = true;
  $("#updateNow").textContent = "Upgrading…";
  $("#updateError").textContent = "";
  try {
    const waiting = updateRegistration.waiting;
    if (waiting) {
      updateActivationTimeout = setTimeout(() => updateFailed("The update did not finish. Your progress is saved; please try again."), 15000);
      waiting.postMessage({ type: "SKIP_WAITING" });
    } else {
      const version = await workerVersion(updateRegistration.active);
      if (version && version !== APP_VERSION) window.location.reload();
      else updateFailed("The update is no longer ready. Please check again.");
    }
  } catch { updateFailed("The update could not be applied. Please try again."); }
}

function registerServiceWorker() {
  $("#forceUpdate").addEventListener("click", () => checkForUpdate(true));
  $("#updateNow").addEventListener("click", applyUpdate);
  $("#updateLater").addEventListener("click", deferUpdate);
  $("#updateDialog").addEventListener("cancel", event => { event.preventDefault(); deferUpdate(); });
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (applyingUpdate) {
      clearTimeout(updateActivationTimeout);
      window.location.reload();
    } else if (updateRegistration) detectUpdate(updateRegistration).catch(() => {});
  });
  navigator.serviceWorker.getRegistration().then(existing => existing || navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })).then(registration => {
    updateRegistration = registration;
    const watchInstall = () => {
      const installing = registration.installing;
      if (!installing) return;
      installing.addEventListener("statechange", () => {
        if (installing.state === "installed" || installing.state === "activated")
          detectUpdate(registration).catch(() => {});
      });
    };
    registration.addEventListener("updatefound", watchInstall);
    watchInstall();
    detectUpdate(registration).catch(() => {});
    checkForUpdate();
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") checkForUpdate();
    });
    window.addEventListener("focus", () => checkForUpdate());
    window.addEventListener("online", () => checkForUpdate());
    window.setInterval(() => {
      if (document.visibilityState === "visible") checkForUpdate();
    }, 5 * 60 * 1000);
  }).catch(() => { $("#forceUpdate").textContent = "Update check unavailable — try again"; });
}

function bindEvents() {
  elements.themeToggle.addEventListener("click", () => {
    appState.themeChosen = true;
    setTheme(appState.theme === "dark" ? "light" : "dark");
  });

  elements.chapterSelect.addEventListener("change", () => {
    changeChapter(elements.chapterSelect.value);
  });

  $$(".tab").forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  elements.voiceSelect.addEventListener("change", () => {
    appState.voiceName = elements.voiceSelect.value;
    saveState();
  });

  elements.rateControl.addEventListener("input", () => {
    appState.rate = Number(elements.rateControl.value);
    elements.rateLabel.textContent = `${appState.rate.toFixed(2)}x`;
    saveState();
  });

  elements.playSection.addEventListener("click", toggleDrivePlayback);
  elements.pauseSection.addEventListener("click", pauseSpeech);
  elements.previewVoice.addEventListener("click", () => {
    speak("This is the natural coach voice. Chapter 5 is fire behavior. The goal is to remember combustion, the fire triangle, heat transfer, fire classes, flashover, backdraft, and how to read smoke.", "preview");
  });
  elements.previousSection.addEventListener("click", () => {
    cancelSpeech();
    appState.driveIndex = clampIndex(appState.driveIndex - 1, activeSections().length);
    renderDrive();
  });
  elements.nextSection.addEventListener("click", () => {
    cancelSpeech();
    appState.driveIndex = clampIndex(appState.driveIndex + 1, activeSections().length);
    renderDrive();
  });

  elements.readStudyGuide.addEventListener("click", readFullGuide);
  elements.readQuestion.addEventListener("click", readCurrentQuestion);
  elements.restartQuiz.addEventListener("click", confirmRestartQuiz);
  elements.nextQuestion.addEventListener("click", goNextQuestion);

  elements.flashcard.addEventListener("click", () => {
    cardFlipped = !cardFlipped;
    renderCard();
  });
  elements.prevCard.addEventListener("click", () => moveCard(-1));
  elements.readCard.addEventListener("click", readCurrentCard);
  elements.needWork.addEventListener("click", () => markCard("needsWork"));
  elements.knowCard.addEventListener("click", () => markCard("known"));

  elements.clearMissed.addEventListener("click", () => {
    const showing = activeMissed();
    if (!showing.length) return;
    const scopeLabel = appState.missedScope === "all" || !appState.chapter || appState.chapter === "all"
      ? "every saved missed question"
      : `the ${showing.length} saved for ${CHAPTER_LABELS[appState.chapter]}`;
    if (!window.confirm(`Clear ${scopeLabel}?`)) return;
    const drop = new Set(showing.map(missedKey));
    appState.missed = appState.missed.filter((item) => !drop.has(missedKey(item)));
    saveState();
    renderMissed();
  });

  $$("#quizLength button").forEach((button) => {
    button.addEventListener("click", () => {
      appState.quizLength = Number(button.dataset.length);
      saveState();
      renderLengthControl();
      startQuiz();
    });
  });
  $$("#missedScope button").forEach((button) => {
    button.addEventListener("click", () => {
      appState.missedScope = button.dataset.scope;
      saveState();
      renderMissed();
    });
  });
  elements.newRound.addEventListener("click", () => startQuiz());
  elements.retryMissedRound.addEventListener("click", () => startQuiz([...roundMissed], "missed"));
  elements.practiceMissed.addEventListener("click", () => startMissedPractice(activeMissed()));

  document.addEventListener("keydown", (event) => {
    if ($("#updateDialog")?.open || !$("#quizView").classList.contains("is-active")) return;
    if (event.target.closest("select, input, textarea") || event.metaKey || event.ctrlKey || event.altKey) return;
    const letter = event.key.toUpperCase();
    const index = /^[1-4]$/.test(event.key) ? Number(event.key) - 1 : "ABCD".indexOf(letter);
    if (index >= 0 && letter.length === 1) {
      const button = $$(".answer")[index];
      if (button && !button.disabled) {
        event.preventDefault();
        button.click();
      }
    } else if (event.key === "Enter" && !elements.nextQuestion.disabled
      && (!event.target.closest("button") || (event.target.closest(".answer") && (selectedChoice || answeredCurrent)))) {
      event.preventDefault();
      goNextQuestion();
    }
  });

  window.addEventListener("pagehide", cancelSpeech);
  document.querySelectorAll("[data-save-backup]").forEach(button => button.addEventListener("click", exportProgress));
  document.querySelectorAll("[data-restore-backup]").forEach(button => button.addEventListener("click", () => $("#progressBackupFile").click()));
  $("#progressBackupFile").addEventListener("change", event => {
    const file = event.target.files[0];
    event.target.value = "";
    importProgress(file);
  });
}

async function init() {
  setTheme(appState.theme);
  await ensureChapter(appState.chapter);
  if (appState.quizSession?.mode === "missed" && !appState.quizSession.snapshot)
    await ensureChaptersFor(appState.missed);
  elements.chapterSelect.value = appState.chapter;
  renderPlate();
  renderLengthControl();
  elements.rateControl.value = String(appState.rate);
  elements.rateLabel.textContent = `${appState.rate.toFixed(2)}x`;
  bindEvents();
  renderDrive();
  renderStudy();
  restoreQuizSession();
  switchView(appState.view || "drive");
  renderCard();
  renderMissed();
  loadVoices();
  if (synth) {
    synth.onvoiceschanged = loadVoices;
  }
  registerServiceWorker();
}


/* ---------- v29 iOS navigation shell ---------- */
function setupIosShell() {
  const navbar = $("#navbar");
  const navTitle = $("#navTitle");
  const sheet = $("#chapterSheet");
  const backdrop = $("#sheetBackdrop");
  const list = $("#chapterList");
  const search = $("#chapterSearch");
  const artworkLabel = $("#artworkLabel");
  const nowPlaying = $(".now-playing");
  let lastFocus = null;

  const onScroll = () => navbar.classList.toggle("is-scrolled", window.scrollY > 36);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const chapterRow = $("#chapterRow");
  const placeChapterRow = (viewName) => {
    const head = $(`#${viewName}View .view-head`);
    if (head) head.after(chapterRow);
  };
  placeChapterRow("drive");

  window.onViewChange = (viewName) => {
    placeChapterRow(viewName);
    const tab = $(`.tab[data-view="${viewName}"] span`);
    navTitle.textContent = tab ? tab.textContent : "";
    window.scrollTo({ top: 0 });
    onScroll();
  };
  $$(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.classList.contains("is-active")) window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  const syncArtwork = () => {
    const text = elements.plateNumber.textContent.trim();
    artworkLabel.textContent = text || "FF";
    elements.plateNumber.classList.toggle("is-long", text.length > 2);
    artworkLabel.style.fontSize = text.length > 2 ? "clamp(48px, 16vw, 72px)" : "";
  };
  new MutationObserver(syncArtwork).observe(elements.plateNumber, { childList: true, characterData: true, subtree: true });
  syncArtwork();


  const CHECK = '<svg class="sheet-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function buildList(filter = "") {
    const query = filter.trim().toLowerCase();
    const options = Array.from(elements.chapterSelect.options).filter((option) => option.value);
    const groups = [
      { name: "Firefighter chapters", items: options.filter((o) => /^ch\d+$/.test(o.value)) },
      { name: "More", items: options.filter((o) => !/^ch\d+$/.test(o.value)) }
    ];
    list.innerHTML = "";
    let shown = 0;
    groups.forEach((group) => {
      const items = group.items.filter((o) => !query || o.textContent.toLowerCase().includes(query));
      if (!items.length) return;
      const header = document.createElement("p");
      header.className = "sheet-section";
      header.textContent = group.name;
      const wrap = document.createElement("div");
      wrap.className = "sheet-group";
      items.forEach((option) => {
        const match = option.textContent.match(/^Chapter (\d+):\s*(.+)$/);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "sheet-item";
        button.setAttribute("role", "option");
        button.setAttribute("aria-selected", String(option.value === appState.chapter));
        const extra = /^exam\d+$/.test(option.value)
          ? ["FF" + option.value.replace("exam", ""), " exam", option.textContent.trim()]
          : { ems: ["+", " alt", "EMS: Emergency Medical Care"],
              all: ["∗", " all", "All chapters"] }[option.value] || ["∗", " all", "All chapters"];
        const badge = match ? match[1] : extra[0];
        const badgeClass = match ? "" : extra[1];
        const name = match ? match[2] : extra[2];
        button.innerHTML = `<span class="sheet-num${badgeClass}" aria-hidden="true">${badge}</span><span class="sheet-name">${escapeHtml(name)}</span>${CHECK}`;
        button.setAttribute("aria-label", option.textContent);
        button.addEventListener("click", () => {
          $$(".sheet-item").forEach((item) => item.setAttribute("aria-selected", "false"));
          button.setAttribute("aria-selected", "true");
          elements.chapterSelect.value = option.value;
          elements.chapterSelect.dispatchEvent(new Event("change"));
          setTimeout(closeSheet, 180);
        });
        wrap.append(button);
        shown += 1;
      });
      list.append(header, wrap);
    });
    if (!shown) {
      list.innerHTML = `<p class="sheet-empty">No chapters match “${escapeHtml(filter)}”.</p>`;
    }
  }

  function openSheet() {
    lastFocus = document.activeElement;
    search.value = "";
    buildList();
    sheet.hidden = false;
    backdrop.hidden = false;
    sheet.classList.remove("is-closing");
    backdrop.classList.remove("is-closing");
    document.body.classList.add("sheet-open");
    const selected = list.querySelector('[aria-selected="true"]');
    requestAnimationFrame(() => {
      if (selected) selected.scrollIntoView({ block: "center" });
      sheet.focus({ preventScroll: true });
    });
  }

  function closeSheet() {
    if (sheet.hidden || sheet.classList.contains("is-closing")) return;
    sheet.classList.add("is-closing");
    backdrop.classList.add("is-closing");
    setTimeout(() => {
      sheet.hidden = true;
      backdrop.hidden = true;
      sheet.style.transform = "";
      document.body.classList.remove("sheet-open");
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }, 230);
  }

  $("#openChapters").addEventListener("click", openSheet);
  $("#chapterRow").addEventListener("click", openSheet);
  $("#closeSheet").addEventListener("click", closeSheet);
  backdrop.addEventListener("click", closeSheet);
  search.addEventListener("input", () => buildList(search.value));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !sheet.hidden) closeSheet();
  });

  // Drag the sheet down by its top bar to dismiss, like a native sheet.
  let startY = null;
  const dragArea = [$(".grabber"), $(".sheet-bar")];
  dragArea.forEach((el) => {
    el.addEventListener("touchstart", (event) => { startY = event.touches[0].clientY; sheet.style.animation = "none"; }, { passive: true });
    el.addEventListener("touchmove", (event) => {
      if (startY === null) return;
      const delta = Math.max(0, event.touches[0].clientY - startY);
      sheet.style.transform = `translateY(${delta}px)`;
    }, { passive: true });
    el.addEventListener("touchend", (event) => {
      if (startY === null) return;
      const delta = event.changedTouches[0].clientY - startY;
      startY = null;
      sheet.style.animation = "";
      if (delta > 110) {
        sheet.style.transform = "";
        closeSheet();
      } else {
        sheet.style.transition = "transform 200ms ease";
        sheet.style.transform = "";
        setTimeout(() => { sheet.style.transition = ""; }, 220);
      }
    });
  });

  const versionCell = document.getElementById("appVersion");
  if (versionCell) versionCell.textContent = APP_VERSION;

  const resetButton = document.getElementById("resetProgress");
  if (resetButton) {
    resetButton.addEventListener("click", async () => {
      if (!window.confirm("Reset saved progress on this device? Your best score, missed questions and current round will be cleared.")) return;
      const previous = appState;
      appState = loadState({});
      appState.savedAt = previous.savedAt;
      const saved = await confirmProgressSaved();
      const mirror = await progressWrite;
      if (saved || mirror) window.location.reload();
      else { appState = previous; progressNotice("Reset failed — your progress is unchanged."); }
    });
  }

  // First visit: open the chapter picker so there is something to study.
  if (!appState.chapter) setTimeout(openSheet, 400);
}

// Load the independent copy before any render can save a default state.
(async () => {
  await restoreProgressCopy();
  setupIosShell();
  await init();
})();

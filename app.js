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
// Bumped whenever the question bank changes. A new value drops any round that was
// in progress, so a fresh deploy never resumes a quiz built from the old questions.
const BANK_VERSION = 79;
// The lengths the picker offers. Anything larger than the chapter's own pool is
// disabled rather than silently truncated, so a chapter with fewer than 25
// questions left offers only All until it has been rewritten.
const ROUND_LENGTHS = [0, 25, 50];
const APP_VERSION = "80.0";
const VOICE_TUNING_VERSION = 2;
const synth = window.speechSynthesis;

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

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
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
      quizSession: saved.bankVersion === BANK_VERSION && saved.quizSession && typeof saved.quizSession === "object"
        ? saved.quizSession
        : null,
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
      quizLength: 20,
      bankVersion: BANK_VERSION,
      quizSession: null,
      missedScope: "chapter"
    };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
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
  const plan = examPlan();
  const counts = quizMode === "chapter" && isExamMode() ? verifiedExamCounts(round) : null;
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
    appState.quizSession = {
      chapter: appState.chapter,
      mode: quizMode,
      index: quizIndex,
      score: quizScore,
      keys: quizOrder.map((position) => missedKey(quizSet[position])),
      examRows: quizMode === "chapter" && isExamMode()
        ? quizOrder.map(position => [quizSet[position].examPoolIndex, quizSet[position].examSectionId])
        : undefined,
      missedKeys: roundMissed.map(missedKey)
    };
  }
  saveState();
}

function clearQuizSession() {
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
    startQuiz();
    return;
  }
  const standardExam = isExamMode() && session.mode === "chapter";
  const restored = standardExam ? restoreExamRound(session) : session.keys.map(findQuestion);
  if (!restored || restored.some((question) => !question)) {
    startQuiz();
    return;
  }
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
  renderQuizQuestion();
  if (quizIndex > 0) {
    elements.feedback.className = "feedback";
    elements.feedback.innerHTML = `<strong>Picked up where you left off</strong>Question ${quizIndex + 1} of ${quizSet.length}, ${quizScore} correct so far.`;
  }
}

function missedKey(item) {
  return `${item.q}||${item.choices ? item.choices[item.answer] : item.answer}`;
}

/* Standalone prompts. Keep the original stem/answer as the stable review and
   session key; this presentation-only wording applies to every bank and to
   old saved missed questions. No answer or exam pool is changed. */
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
const QUESTION_TOPIC_LEAD = {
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
    if (/^(?:assisting|cleaning|inspecting|opening|shutting|operating|using|tying|deploying|maintaining)\b/i.test(topic)) return "When " + topic;
    return "During the " + topic + " procedure";
  }
  // Prefer a grammatical setting rather than reprinting a heading.
  if (/^(?:advantages|disadvantages|benefits|limitations|purpose|history|types|functions|causes|effects|factors|role|parts) of\b/i.test(topic)) return "In " + domain;
  if (/^(?:who|why|what|how|when|where)\b/i.test(topic)) return "In " + domain;
  return "For " + topic;
}
function questionPrompt(item) {
  const original = String(item.q || "").trim();
  if (!original) return original;
  const context = String(item.context || "").trim();
  const override = QUESTION_OVERRIDES[original + "||" + context] || QUESTION_OVERRIDES[original];
  if (override) return override;
  // Preserve questions that have already been explicitly contextualized.
  if (/^(?:When preparing an uncharged hose line|After preparing an uncharged hose line|During ground preparation for rope hoisting|When assembling the textbook|In the textbook|While already wearing structural firefighting|During overhaul, what must firefighters|After the main body of fire is knocked down)/i.test(original)) return original;
  let stem = original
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
  if (/^(?:when|while|during|in the context of|in a |in an |on a |on an |on the |for a |for an |for the )/i.test(stem) && !changed) return stem;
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
  startQuiz(quizMode === "missed" ? [...quizSet] : undefined, quizMode);
}

function renderQuizQuestion() {
  if (!quizSet.length) {
    renderQuizEmpty();
    return;
  }
  answeredCurrent = false;
  selectedChoice = null;
  selectedChoiceButton = null;
  const question = quizSet[quizOrder[quizIndex]];
  currentChoiceMap = buildExamChoices(question);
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

function selectQuizAnswer(choiceItem, button) {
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
  elements.quizReference.hidden = false;

  if (isCorrect) {
    quizScore += 1;
    elements.feedback.className = "feedback good";
    elements.feedback.innerHTML = `<strong>Correct</strong>${escapeHtml(question.why)}`;
    if (quizMode === "missed") removeMissed(question);
  } else {
    elements.feedback.className = "feedback bad";
    elements.feedback.innerHTML = `<strong>Not quite</strong>${escapeHtml(question.why)}`;
    addMissed(question);
    roundMissed.push(question);
  }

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
  elements.feedback.scrollIntoView({ block: "nearest", behavior: "smooth" });
  saveQuizSession();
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
  const percent = Math.round((quizScore / quizSet.length) * 100);
  appState.bestScore = Math.max(appState.bestScore, percent);
  clearQuizSession();
  elements.quizProgress.style.width = "100%";
  elements.quizCounter.textContent = "Round complete";
  elements.bestScore.textContent = `${appState.bestScore}%`;
  elements.quizTag.textContent = quizMode === "missed" ? "Missed-question round" : "Results";
  elements.quizReference.hidden = true;
  elements.quizReference.open = false;
  elements.quizContext.hidden = true;
  elements.questionText.textContent = `${quizScore} of ${quizSet.length} correct`;
  elements.answers.innerHTML = `<p class="result-score">${percent}%</p>`;
  elements.feedback.className = percent >= 80 ? "feedback good" : "feedback bad";
  elements.feedback.innerHTML = percent >= 80
    ? "<strong>Passing pace</strong>Clear the Review tab, then try a longer round."
    : `<strong>Keep working</strong>Most exams require 70–80%. Retry the ${roundMissed.length} you missed while they are fresh.`;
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
      <p class="answer-line">${escapeHtml(item.answer)}</p>
      <p class="review-explanation">${escapeHtml(item.why)}</p>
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

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("sw.js?v=39", { updateViaCache: "none" })
      .then((registration) => {
        registration.update().catch(() => {});

        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") {
            registration.update().catch(() => {});
          }
        });

        window.setInterval(() => {
          registration.update().catch(() => {});
        }, 60 * 60 * 1000);
      })
      .catch(() => {});
  }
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
    if (!$("#quizView").classList.contains("is-active")) return;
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
}

async function init() {
  setTheme(appState.theme);
  await ensureChapter(appState.chapter);
  elements.chapterSelect.value = appState.chapter;
  renderPlate();
  renderLengthControl();
  elements.rateControl.value = String(appState.rate);
  elements.rateLabel.textContent = `${appState.rate.toFixed(2)}x`;
  bindEvents();
  renderDrive();
  renderStudy();
  restoreQuizSession();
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
    resetButton.addEventListener("click", () => {
      if (!window.confirm("Reset saved progress on this device? Your best score, missed questions and current round will be cleared.")) return;
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
      window.location.reload();
    });
  }

  const updateButton = document.getElementById("forceUpdate");
  if (updateButton) {
    updateButton.addEventListener("click", async () => {
      updateButton.textContent = "Checking…";
      try {
        if ("caches" in window) {
          const names = await caches.keys();
          await Promise.all(names.map((name) => caches.delete(name)));
        }
        if (navigator.serviceWorker) {
          const registrations = await navigator.serviceWorker.getRegistrations();
          await Promise.all(registrations.map((registration) => registration.unregister()));
        }
      } catch {}
      window.location.reload(true);
    });
  }

  // First visit: open the chapter picker so there is something to study.
  if (!appState.chapter) setTimeout(openSheet, 400);
}

init();
setupIosShell();

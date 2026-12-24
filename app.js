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
const APP_VERSION = "81.0";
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
// Targeted clarity and technical corrections keyed by original stem, topic and answer.
// Stable underlying identity keeps saved attempts and Review compatible.
const QUESTION_EDITS = {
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
  "[\"What is done with the nozzle after it is purged?\",\"Skill Drill 14-1: preparing for an interior attack\",\"It is shut down until the crew is in a position to apply water\"]": {
    "prompt": "When preparing an attack hose line for interior firefighting, what is done with the nozzle after purging air from the line?"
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
  "[\"What is the area of origin?\",\"What fire is\",\"The room or general area where a fire started\"]": {
    "prompt": "In fire investigation, what is the area of origin?"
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
  }
};
function questionOriginalAnswer(item) {
  return item.choices ? item.choices[item.answer ?? 0] : item.answer;
}
function questionEdit(item) {
  return QUESTION_EDITS[JSON.stringify([String(item.q || "").trim(), String(item.context || "").trim(), questionOriginalAnswer(item)])];
}
function questionDisplayChoice(item, choice) {
  return questionEdit(item)?.choices?.[choice] ?? choice;
}
function questionDisplayExplanation(item) {
  return questionEdit(item)?.why ?? item.why;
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
const QUESTION_TOPIC_LEAD = {
  "skill drill 10-5 flow test with a pitot gauge":"During a fire-hydrant flow test using a Pitot gauge",
  "heat transfer":"In fire science",
  "chapter summary":"",
  "chapter review":"",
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
  currentChoiceMap = buildExamChoices(question).map(item => ({ ...item, choice: questionDisplayChoice(question, item.choice) }));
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
    elements.feedback.innerHTML = `<strong>Correct</strong>${escapeHtml(questionDisplayExplanation(question))}`;
    if (quizMode === "missed") removeMissed(question);
  } else {
    elements.feedback.className = "feedback bad";
    elements.feedback.innerHTML = `<strong>Not quite</strong>${escapeHtml(questionDisplayExplanation(question))}`;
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

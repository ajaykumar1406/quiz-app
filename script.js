/* --------------------------
   Question Banks
---------------------------*/
// Round 1: 20 Easy Questions
const round1 = [
  { question: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Machine Language", "Hyperloop Machine Language", "HyperText Markdown Language"], answer: "HyperText Markup Language" },
  { question: "Which language runs in a browser?", options: ["Python", "C++", "JavaScript", "Java"], answer: "JavaScript" },
  { question: "CSS stands for?", options: ["Cascading Style Sheets", "Colorful Style Sheets", "Computer Style Sheets", "Creative Style Sheets"], answer: "Cascading Style Sheets" },
  { question: "Which symbol is used for single-line comments in JavaScript?", options: ["//", "/* */", "#", "<!-- -->"], answer: "//" },
  { question: "Inside which HTML element do we put JavaScript?", options: ["<script>", "<js>", "<javascript>", "<code>"], answer: "<script>" },
  { question: "Which company created JavaScript?", options: ["Netscape", "Microsoft", "Sun Microsystems", "Oracle"], answer: "Netscape" },
  { question: "Which CSS property changes the font family?", options: ["font-family", "font-weight", "font-style", "text-style"], answer: "font-family" },
  { question: "How do you create a function in JavaScript?", options: ["function myFunc()", "def myFunc()", "func myFunc()", "create myFunc()"], answer: "function myFunc()" },
  { question: "Largest heading tag in HTML?", options: ["<h1>", "<heading>", "<h6>", "<head>"], answer: "<h1>" },
  { question: "Which HTML attribute defines inline styles?", options: ["style", "class", "font", "css"], answer: "style" },
  { question: "Assignment operator in JS?", options: ["=", "==", "===", "!="], answer: "=" },
  { question: "Correct HTML for a hyperlink?", options: ["<a href='url'>link</a>", "<link url=''>link</link>", "<a>link</a>", "<href>link</href>"], answer: "<a href='url'>link</a>" },
  { question: "HTML element for a paragraph?", options: ["<p>", "<para>", "<paragraph>", "<pg>"], answer: "<p>" },
  { question: "CSS property for text color?", options: ["color", "font-color", "text-color", "background-color"], answer: "color" },
  { question: "Arrays in JS can store…", options: ["Only numbers", "Only strings", "Objects and strings", "Any type"], answer: "Any type" },
  { question: "Keywords to declare variables in JS?", options: ["var", "int", "let", "Both var and let"], answer: "Both var and let" },
  { question: "HTML tag for unordered list?", options: ["<ul>", "<ol>", "<li>", "<list>"], answer: "<ul>" },
  { question: "CSS syntax to select by id?", options: ["#id", ".id", "*id", "id"], answer: "#id" },
  { question: "Multiplication operator in JS?", options: ["*", "x", "%", "/"], answer: "*" },
  { question: "HTML element for line break?", options: ["<br>", "<hr>", "<break>", "<lb>"], answer: "<br>" }
];

// Round 2: 10 Medium Questions
const round2 = [
  { question: "Which method converts JSON text to a JavaScript object?", options: ["JSON.parse()", "JSON.stringify()", "JSON.toObject()", "JSON.convert()"], answer: "JSON.parse()" },
  { question: "Center a block element horizontally in CSS:", options: ["margin: auto;", "text-align: center;", "align: center;", "padding: auto;"], answer: "margin: auto;" },
  { question: "typeof NaN in JavaScript returns:", options: ["number", "NaN", "undefined", "object"], answer: "number" },
  { question: "Keyword to declare a constant:", options: ["const", "var", "let", "static"], answer: "const" },
  { question: "Array method to add at the end:", options: ["push()", "pop()", "shift()", "unshift()"], answer: "push()" },
  { question: "HTML5 element for video:", options: ["<video>", "<media>", "<movie>", "<clip>"], answer: "<video>" },
  { question: "Arrow function syntax:", options: ["() => {}", "function(){}", "-> {}", "func(){}"], answer: "() => {}" },
  { question: "CSS property for transparency:", options: ["opacity", "visibility", "filter", "alpha"], answer: "opacity" },
  { question: "DOM method to insert before a node:", options: ["insertBefore()", "appendChild()", "replaceChild()", "insertAfter()"], answer: "insertBefore()" },
  { question: "CSS unit relative to element font-size:", options: ["em", "px", "%", "pt"], answer: "em" }
];

/* --------------------------
   DOM Elements
---------------------------*/
const quizEl = document.getElementById("quiz");
const roundInfoEl = document.getElementById("round-info");
const progressEl = document.getElementById("progress");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

const resultEl = document.getElementById("result");
const roundScoreEl = document.getElementById("roundScore");
const roundTotalEl = document.getElementById("roundTotal");
const continueBtn = document.getElementById("continueBtn");

const finalEl = document.getElementById("finalResult");
const finalScoreEl = document.getElementById("finalScore");
const r1ScoreEl = document.getElementById("r1Score");
const r2ScoreEl = document.getElementById("r2Score");
const restartBtn = document.getElementById("restartBtn");

/* --------------------------
   State
---------------------------*/
let currentRound = 1;
let qIndex = 0;
const scores = { 1: 0, 2: 0 };
let answered = false;

/* --------------------------
   Helpers
---------------------------*/
const questionsForRound = (round) => (round === 1 ? round1 : round2);
const totalForRound = (round) => questionsForRound(round).length;

// Shuffle using Fisher-Yates algorithm
function shuffleArray(array) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function setView(view) {
  quizEl.classList.toggle("hidden", view !== "quiz");
  resultEl.classList.toggle("hidden", view !== "result");
  finalEl.classList.toggle("hidden", view !== "final");
}

function loadQuestion() {
  answered = false;
  nextBtn.disabled = true;

  const qset = questionsForRound(currentRound);
  const q = qset[qIndex];

  roundInfoEl.textContent = `Round ${currentRound} • ${currentRound === 1 ? "Easy" : "Medium"}`;
  progressEl.textContent = `Question ${qIndex + 1} / ${qset.length}`;
  questionEl.textContent = q.question;

  // Shuffle options while preserving correct answer tracking
  const shuffledOptions = shuffleArray(q.options);

  optionsEl.innerHTML = "";
  shuffledOptions.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(btn, q.answer));
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(selectedBtn, correctAnswer) {
  if (answered) return;
  answered = true;

  const buttons = [...document.querySelectorAll(".option-btn")];
  buttons.forEach(b => (b.disabled = true));

  buttons.forEach(b => {
    if (b.textContent === correctAnswer) b.classList.add("correct");
  });

  if (selectedBtn.textContent === correctAnswer) {
    selectedBtn.classList.add("correct");
    scores[currentRound] += 1;
  } else {
    selectedBtn.classList.add("wrong");
  }

  nextBtn.disabled = false;
}

function endRound() {
  const total = totalForRound(currentRound);
  roundScoreEl.textContent = scores[currentRound];
  roundTotalEl.textContent = total;
  continueBtn.textContent = currentRound === 1 ? "Start Round 2" : "View Final Results";
  setView("result");
}

function nextQuestion() {
  const total = totalForRound(currentRound);
  qIndex += 1;
  if (qIndex < total) {
    loadQuestion();
  } else {
    endRound();
  }
}

function startRound(roundNumber) {
  currentRound = roundNumber;
  qIndex = 0;
  setView("quiz");
  loadQuestion();
}

function showFinal() {
  const finalScore = scores[1] + scores[2];
  finalScoreEl.textContent = finalScore;
  r1ScoreEl.textContent = scores[1];
  r2ScoreEl.textContent = scores[2];
  setView("final");
}

function restartQuiz() {
  scores[1] = 0;
  scores[2] = 0;
  startRound(1);
}

/* --------------------------
   Event Listeners
---------------------------*/
nextBtn.addEventListener("click", nextQuestion);

continueBtn.addEventListener("click", () => {
  if (currentRound === 1) {
    startRound(2);
  } else {
    showFinal();
  }
});

restartBtn.addEventListener("click", restartQuiz);

/* --------------------------
   Init
---------------------------*/
startRound(1);

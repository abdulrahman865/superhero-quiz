const questions = [
  {
    question:
      "In Marvel Comics, who was the first character to ever lift Thor’s hammer, Mjolnir, besides Thor himself?",
    answers: [
      { text: "Beta Ray Bill", correct: true },
      { text: "Odin", correct: false },
      { text: "Hulk", correct: false },
      { text: "Captain America", correct: false },
    ],
  },
  {
    question:
      "In DC Comics’ Flashpoint storyline, who becomes Batman instead of Bruce Wayne?",
    answers: [
      { text: "Dick Grayson", correct: false },
      { text: "Jason Todd", correct: false },
      { text: "Damian Wayne", correct: false },
      { text: "Thomas Wayne", correct: true },
    ],
  },
  {
    question:
      "What is the real name of Magneto, leader of the Brotherhood of Mutants?",
    answers: [
      { text: "Max Eisenhardt", correct: false },
      { text: "Erik Lehnsherr", correct: true },
      { text: "Victor Creed", correct: false },
      { text: "Kurt Wagner", correct: false },
    ],
  },
  {
    question:
      "Which Green Lantern Corps member was the first to be chosen from Earth in the comics?",
    answers: [
      { text: "Alan Scott", correct: true },
      { text: "Hal Jordan", correct: false },
      { text: "John Stewart", correct: false },
      { text: "Guy Gardner", correct: false },
    ],
  },
  {
    question:
      "In Marvel Comics, who killed Gwen Stacy in the famous ‘Night Gwen Stacy Died’ storyline?",
    answers: [
      { text: "Doctor Octopus", correct: false },
      { text: "Venom", correct: false },
      { text: "Green Goblin", correct: true },
      { text: "Lizard", correct: false },
    ],
  },
  {
    question:
      "In DC Comics, which metal gives Hawkman and Hawkgirl the power of flight?",
    answers: [
      { text: "Nth Metal", correct: true },
      { text: "Promethium", correct: false },
      { text: "Vibranium", correct: false },
      { text: "Adamantium", correct: false },
    ],
  },
  {
    question: "Which Marvel character is known as the ‘Merc with a Mouth’?",
    answers: [
      { text: "Taskmaster", correct: false },
      { text: "Deathstroke", correct: false },
      { text: "Moon Knight", correct: false },
      { text: "Deadpool", correct: true },
    ],
  },
  {
    question:
      "In DC Comics, which speedster villain is known as the ‘Reverse-Flash’?",
    answers: [
      { text: "Hunter Zolomon", correct: false },
      { text: "Eobard Thawne", correct: true },
      { text: "Godspeed", correct: false },
      { text: "Savitar", correct: false },
    ],
  },
  {
    question:
      "Which Marvel superhero was the first to join the Avengers after the original team was formed?",
    answers: [
      { text: "Spider-Man", correct: false },
      { text: "Black Panther", correct: false },
      { text: "Scarlet Witch", correct: false },
      { text: "Captain America", correct: true },
    ],
  },
  {
    question:
      "In the Watchmen comics (by Alan Moore), who says the line ‘Who watches the Watchmen?’",
    answers: [
      { text: "Rorschach", correct: false },
      { text: "Dr. Manhattan", correct: false },
      { text: "Ozymandias", correct: false },
      { text: "It’s graffiti in the background", correct: true },
    ],
  },
  {
    question:
      "In Image Comics’ Spawn series, what was Al Simmons’ profession before becoming Spawn?",
    answers: [
      { text: "Police Detective", correct: false },
      { text: "Marine Sniper", correct: false },
      { text: "CIA Operative", correct: true },
      { text: "Bounty Hunter", correct: false },
    ],
  },
  {
    question:
      "In Dark Horse Comics’ Hellboy, what is Hellboy’s true demonic name?",
    answers: [
      { text: "Azazel", correct: false },
      { text: "Anung Un Rama", correct: true },
      { text: "Belial", correct: false },
      { text: "Leviathan", correct: false },
    ],
  },
];

// ---------- DOM references ----------
const questionElement = document.getElementById("question");
const optionButtons = Array.from(document.querySelectorAll(".option")); // array of 4 buttons
const nextButton = document.getElementById("next");

// ---------- State ----------
let currentQuestionIndex = 0;
let score = 0;

// ---------- Start / Reset ----------
function startQuiz() {
  // safety: if no questions, show friendly message
  if (!questions || questions.length === 0) {
    questionElement.innerText = "No questions available.";
    optionButtons.forEach((b) => (b.style.display = "none"));
    nextButton.style.display = "none";
    return;
  }

  currentQuestionIndex = 0;
  score = 0;

  // ensure next button will go to nextQuestion by default
  nextButton.innerText = "Next";
  nextButton.onclick = nextQuestion;
  nextButton.style.display = "none";

  // show first question
  showQuestion();
}

// ---------- Fill UI with current question ----------
function showQuestion() {
  resetOptions();
  const currentQuestion = questions[currentQuestionIndex];

  // display number + question
  questionElement.innerText = `${currentQuestionIndex + 1}. ${
    currentQuestion.question
  }`;

  // map answers to the existing option buttons (4)
  optionButtons.forEach((button, i) => {
    const answer = currentQuestion.answers[i];

    if (!answer) {
      // if the question doesn't have this answer slot, hide the button
      button.style.display = "none";
      button.onclick = null;
      return;
    }

    button.style.display = "block";
    button.innerText = answer.text;
    // dataset stores strings, so explicitly set 'true' or 'false'
    button.dataset.correct = answer.correct ? "true" : "false";
    button.disabled = false;
    button.classList.remove("correct", "wrong");
    // attach click handler
    button.onclick = selectOption;
  });

  // hide next until user answers
  nextButton.style.display = "none";
}

// ---------- Clear previous styling ----------
function resetOptions() {
  optionButtons.forEach((b) => {
    b.classList.remove("correct", "wrong");
    b.disabled = false;
  });
  // hide next
  nextButton.style.display = "none";
}

// ---------- When user selects an option ----------
function selectOption(e) {
  const selectedButton = e.currentTarget || e.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  if (isCorrect) {
    selectedButton.classList.add("correct");
    score++;
  } else {
    selectedButton.classList.add("wrong");
    // reveal correct button
    const correctBtn = optionButtons.find(
      (btn) => btn.dataset.correct === "true"
    );
    if (correctBtn) correctBtn.classList.add("correct");
  }

  // disable all buttons after selection
  optionButtons.forEach((btn) => (btn.disabled = true));

  // show next to continue (or to finish)
  nextButton.style.display = "block";
}

// ---------- Next question / finish ----------
function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

// ---------- Final score / Restart ----------
function showScore() {
  questionElement.innerText = `Quiz Over! You scored ${score} out of ${questions.length}.`;
  // hide option buttons visually
  optionButtons.forEach((btn) => (btn.style.display = "none"));

  // Show Restart button
  nextButton.innerText = "Play Again";
  nextButton.style.display = "block";
  nextButton.onclick = startQuiz; // clicking restart reinitializes quiz
}

// ---------- Wire events and start ----------
startQuiz();

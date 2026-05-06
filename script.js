const questionCountry = document.getElementById("question-country");
const answersContainer = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const scoreEl = document.getElementById("score");
const questionNumberEl = document.getElementById("question-number");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

let questions = [];
let pool = [];
let currentQuestion = null;
let questionNumber = 0;
let score = 0;
let answered = false;

function shuffle(array) {
  const cloned = [...array];
  for (let i = cloned.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [cloned[i], cloned[j]] = [cloned[j], cloned[i]];
  }
  return cloned;
}

function updateStats() {
  scoreEl.textContent = String(score);
  questionNumberEl.textContent = String(questionNumber);
}

function renderQuestion(question) {
  questionCountry.textContent = `What is the capital of ${question.country}?`;
  answersContainer.innerHTML = "";
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextBtn.disabled = true;
  answered = false;

  const randomOptions = shuffle(question.options);
  randomOptions.forEach((option) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => handleAnswer(option, button));
    answersContainer.appendChild(button);
  });
}

function lockAnswers() {
  Array.from(answersContainer.children).forEach((button) => {
    button.disabled = true;
  });
}

function highlightCorrectAnswer() {
  Array.from(answersContainer.children).forEach((button) => {
    if (button.textContent === currentQuestion.capital) {
      button.classList.add("correct");
    }
  });
}

function handleAnswer(selectedOption, clickedButton) {
  if (answered) {
    return;
  }

  answered = true;
  lockAnswers();
  nextBtn.disabled = false;

  if (selectedOption === currentQuestion.capital) {
    score += 1;
    clickedButton.classList.add("correct");
    feedbackEl.textContent = "Correct!";
    feedbackEl.classList.add("correct");
  } else {
    clickedButton.classList.add("wrong");
    highlightCorrectAnswer();
    feedbackEl.textContent = `Wrong. Correct answer: ${currentQuestion.capital}`;
    feedbackEl.classList.add("wrong");
  }

  updateStats();
}

function showCompletionState() {
  questionCountry.textContent = "Quiz complete!";
  answersContainer.innerHTML = "";
  feedbackEl.textContent = `Final score: ${score} / ${questionNumber}`;
  feedbackEl.className = "feedback";
  nextBtn.disabled = true;
}

function nextQuestion() {
  if (pool.length === 0) {
    showCompletionState();
    return;
  }

  currentQuestion = pool.pop();
  questionNumber += 1;
  updateStats();
  renderQuestion(currentQuestion);
}

function resetQuiz() {
  pool = shuffle(questions);
  currentQuestion = null;
  questionNumber = 0;
  score = 0;
  updateStats();
  nextQuestion();
}

async function init() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) {
      throw new Error("Failed to load question data.");
    }

    questions = await response.json();
    resetQuiz();
  } catch (error) {
    questionCountry.textContent = "Unable to load quiz data.";
    answersContainer.innerHTML = "";
    feedbackEl.textContent = error.message;
    feedbackEl.classList.add("wrong");
    nextBtn.disabled = true;
  }
}

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", resetQuiz);

init();

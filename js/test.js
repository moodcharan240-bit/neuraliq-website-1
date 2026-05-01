// ============ TEST.JS ============

// Auth guard
const user = JSON.parse(localStorage.getItem('niq_current_user') || 'null');
if (!user) window.location.href = 'index.html';

let currentQ = 0;
let answers = []; // { questionId, selected, correct, timeTaken, skipped }
let timer = null;
let timeLeft = 0;
let testStartTime = null;
let questionStartTime = null;

function startTest() {
  document.getElementById('introScreen').classList.remove('active');
  document.getElementById('testScreen').classList.add('active');
  document.getElementById('testScreen').style.display = 'block';

  testStartTime = Date.now();
  initProgressDots();
  loadQuestion(0);
}

function initProgressDots() {
  const dotsEl = document.getElementById('progressDots');
  dotsEl.innerHTML = '';
  QUESTIONS.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'progress-dot';
    dot.id = 'dot-' + i;
    dot.style.cssText = `
      position:absolute;
      width:10px;height:10px;
      border-radius:50%;
      background:var(--bg-elevated);
      border:1px solid var(--border);
      top:50%;
      left:${(i / (QUESTIONS.length - 1)) * 100}%;
      transform:translate(-50%,-50%);
      transition:all 0.3s ease;
    `;
    dotsEl.appendChild(dot);
  });
}

function updateDot(index, status) {
  const dot = document.getElementById('dot-' + index);
  if (!dot) return;
  const colors = { correct:'var(--green)', wrong:'var(--red)', skipped:'var(--gold)', active:'var(--cyan)' };
  dot.style.background = colors[status] || 'var(--bg-elevated)';
  dot.style.border = 'none';
  dot.style.boxShadow = status === 'active' ? '0 0 8px var(--cyan)' : 'none';
}

function loadQuestion(index) {
  if (index >= QUESTIONS.length) { finishTest(); return; }

  const q = QUESTIONS[index];
  questionStartTime = Date.now();

  // Update top bar
  document.getElementById('questionCounter').textContent = `Q ${index + 1} / ${QUESTIONS.length}`;
  document.getElementById('categoryLabel').textContent = q.category;
  document.getElementById('progressFill').style.width = (index / QUESTIONS.length * 100) + '%';

  updateDot(index, 'active');

  // Update card
  document.getElementById('qNum').textContent = String(index + 1).padStart(2, '0');
  document.getElementById('qType').textContent = q.type;
  document.getElementById('qDiff').textContent = q.difficulty;

  // Animate card in
  const card = document.getElementById('questionCard');
  card.style.animation = 'none';
  card.offsetHeight;
  card.style.animation = 'cardIn 0.4s cubic-bezier(0.4, 0, 0.2, 1)';

  document.getElementById('questionText').textContent = q.question;

  // Options
  const grid = document.getElementById('optionsGrid');
  grid.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span>${opt}`;
    btn.onclick = () => selectOption(i, btn);
    // Stagger animation
    btn.style.opacity = '0';
    btn.style.transform = 'translateY(10px)';
    setTimeout(() => {
      btn.style.transition = 'opacity 0.3s ease, transform 0.3s ease, border-color 0.3s ease, background 0.3s ease, all 0.3s ease';
      btn.style.opacity = '1';
      btn.style.transform = 'translateY(0)';
    }, i * 60 + 100);
    grid.appendChild(btn);
  });

  document.getElementById('nextBtn').disabled = true;
  document.getElementById('skipBtn').style.opacity = '1';

  startTimer(q.timeLimit);
}

let selectedOption = -1;

function selectOption(index, btn) {
  if (document.getElementById('nextBtn').disabled === false && selectedOption !== -1) return;

  selectedOption = index;
  document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  document.getElementById('nextBtn').disabled = false;

  // Pulse effect on button
  btn.style.transform = 'scale(0.98)';
  setTimeout(() => btn.style.transform = '', 150);
}

function nextQuestion() {
  const q = QUESTIONS[currentQ];
  const timeTaken = Math.round((Date.now() - questionStartTime) / 1000);

  answers.push({
    questionId: q.id,
    question: q.question,
    selected: selectedOption,
    correct: q.correct,
    isCorrect: selectedOption === q.correct,
    skipped: false,
    timeTaken,
    category: q.category,
    options: q.options,
    explanation: q.explanation
  });

  updateDot(currentQ, selectedOption === q.correct ? 'correct' : 'wrong');
  selectedOption = -1;
  clearTimer();

  currentQ++;
  if (currentQ < QUESTIONS.length) {
    loadQuestion(currentQ);
  } else {
    finishTest();
  }
}

function skipQuestion() {
  const q = QUESTIONS[currentQ];
  const timeTaken = Math.round((Date.now() - questionStartTime) / 1000);

  answers.push({
    questionId: q.id,
    question: q.question,
    selected: -1,
    correct: q.correct,
    isCorrect: false,
    skipped: true,
    timeTaken,
    category: q.category,
    options: q.options,
    explanation: q.explanation
  });

  updateDot(currentQ, 'skipped');
  selectedOption = -1;
  clearTimer();

  currentQ++;
  if (currentQ < QUESTIONS.length) {
    loadQuestion(currentQ);
  } else {
    finishTest();
  }
}

// Timer
function startTimer(seconds) {
  clearTimer();
  timeLeft = seconds;
  updateTimerDisplay(seconds, seconds);

  timer = setInterval(() => {
    timeLeft--;
    updateTimerDisplay(timeLeft, seconds);

    if (timeLeft <= 0) {
      clearTimer();
      // Auto-skip when time runs out
      skipQuestion();
    }
  }, 1000);
}

function updateTimerDisplay(current, total) {
  const text = document.getElementById('timerText');
  const circle = document.getElementById('timerCircle');

  text.textContent = current;
  const circumference = 157;
  const pct = current / total;
  circle.style.strokeDashoffset = circumference - (circumference * pct);

  // Color change
  if (pct > 0.5) circle.style.stroke = 'var(--cyan)';
  else if (pct > 0.25) circle.style.stroke = 'var(--gold)';
  else circle.style.stroke = 'var(--red)';

  text.style.color = pct > 0.25 ? 'var(--cyan)' : 'var(--red)';
}

function clearTimer() {
  if (timer) { clearInterval(timer); timer = null; }
}

// Calculate IQ Score
function calculateIQ(answers) {
  const totalQ = answers.length;
  const correct = answers.filter(a => a.isCorrect).length;
  const accuracy = (correct / totalQ) * 100;

  // Weighted by difficulty and time
  let weightedScore = 0;
  const weights = { Easy: 1, Medium: 1.5, Hard: 2 };

  answers.forEach(a => {
    if (a.isCorrect) {
      const q = QUESTIONS.find(q => q.id === a.questionId);
      const w = weights[q.difficulty] || 1;
      const timeBonus = Math.max(0, 1 - (a.timeTaken / (q.timeLimit * 2)));
      weightedScore += w * (1 + timeBonus * 0.2);
    }
  });

  const maxPossible = QUESTIONS.reduce((sum, q) => sum + (weights[q.difficulty] || 1) * 1.2, 0);
  const ratio = weightedScore / maxPossible;

  // Map to IQ scale (70-160)
  const iq = Math.round(70 + ratio * 90);

  // Category scores
  const categories = {};
  const catList = ['General Knowledge', 'Math & Numbers', 'Logical Reasoning', 'Spatial Intelligence', 'Language & Vocabulary'];

  catList.forEach(cat => {
    const catAnswers = answers.filter(a => a.category === cat);
    const catCorrect = catAnswers.filter(a => a.isCorrect).length;
    categories[cat] = { correct: catCorrect, total: catAnswers.length };
  });

  return { iq, accuracy, categories };
}

function finishTest() {
  clearTimer();
  document.getElementById('progressFill').style.width = '100%';

  const result = calculateIQ(answers);
  const testData = {
    date: new Date().toISOString(),
    iq: result.iq,
    accuracy: result.accuracy,
    categoryScores: result.categories,
    answers: answers,
    totalTime: Math.round((Date.now() - testStartTime) / 1000)
  };

  // Save to localStorage
  const key = 'niq_tests_' + user.email;
  const tests = JSON.parse(localStorage.getItem(key) || '[]');
  tests.push(testData);
  localStorage.setItem(key, JSON.stringify(tests));
  localStorage.setItem('niq_last_test', JSON.stringify(testData));

  // Redirect to results
  window.location.href = 'results.html';
}

// Quit
function quitTest() {
  clearTimer();
  window.location.href = 'dashboard.html';
}

function closeQuitModal() {
  document.getElementById('quitModal').style.display = 'none';
}

// Keyboard shortcut: Escape to quit
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.getElementById('quitModal').style.display = 'flex';
  }
  if (e.key === 'Enter' && !document.getElementById('nextBtn').disabled) {
    nextQuestion();
  }
  // Option selection shortcuts
  const map = { '1': 0, '2': 1, '3': 2, '4': 3 };
  if (map[e.key] !== undefined) {
    const btns = document.querySelectorAll('.option-btn');
    if (btns[map[e.key]]) btns[map[e.key]].click();
  }
});

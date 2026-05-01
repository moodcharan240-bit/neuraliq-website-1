// ============ RESULTS.JS ============

// Auth guard
const user = JSON.parse(localStorage.getItem('niq_current_user') || 'null');
if (!user) window.location.href = 'index.html';

const testData = JSON.parse(localStorage.getItem('niq_last_test') || 'null');
if (!testData) window.location.href = 'dashboard.html';

const { iq, accuracy, categoryScores, answers } = testData;

// IQ Category
function getIQCategory(iq) {
  if (iq >= 145) return { label: 'Genius / Near Genius', desc: 'You are in the top 0.1% of the population. Exceptional cognitive abilities across all domains.' };
  if (iq >= 130) return { label: 'Gifted', desc: 'Significantly above average. You demonstrate outstanding logical, analytical, and creative thinking.' };
  if (iq >= 120) return { label: 'Superior Intelligence', desc: 'Well above average. Your cognitive abilities exceed those of 90% of the population.' };
  if (iq >= 110) return { label: 'Above Average', desc: 'Higher than average intelligence. You show strong reasoning and problem-solving skills.' };
  if (iq >= 90)  return { label: 'Average Intelligence', desc: 'Within the normal range. Most people score in this range. Room to grow with practice.' };
  if (iq >= 80)  return { label: 'Low Average', desc: 'Slightly below average. Regular practice and focus can significantly improve your scores.' };
  return { label: 'Below Average', desc: 'Consider practicing more cognitive exercises. IQ is not fixed — it can improve with effort.' };
}

function getPercentile(iq) {
  if (iq >= 145) return 0.1;
  if (iq >= 140) return 0.5;
  if (iq >= 135) return 1;
  if (iq >= 130) return 2;
  if (iq >= 125) return 5;
  if (iq >= 120) return 9;
  if (iq >= 115) return 16;
  if (iq >= 110) return 25;
  if (iq >= 105) return 37;
  if (iq >= 100) return 50;
  if (iq >= 95)  return 63;
  if (iq >= 90)  return 75;
  if (iq >= 85)  return 84;
  if (iq >= 80)  return 91;
  return 97;
}

const iqCat = getIQCategory(iq);
const percentile = getPercentile(iq);

// Animate IQ score
function animateScore(target, duration = 2500) {
  const el = document.getElementById('iqScoreBig');
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const val = Math.floor(70 + (target - 70) * ease);
    el.textContent = val;
    if (progress < 1) requestAnimationFrame(update);
    else {
      el.textContent = target;
      // Draw arc
      drawArc(target);
    }
  }
  requestAnimationFrame(update);
}

function drawArc(iq) {
  const arc = document.getElementById('arcFill');
  const circumference = 816; // 2π × 130
  const minIQ = 60, maxIQ = 160;
  const pct = Math.min(Math.max((iq - minIQ) / (maxIQ - minIQ), 0), 1);
  arc.style.strokeDashoffset = circumference - (circumference * pct);
}

// Populate results
document.getElementById('iqCategory').textContent = iqCat.label;
document.getElementById('scoreDesc').textContent = iqCat.desc;
document.getElementById('percentileNum').textContent = percentile;
document.getElementById('percentileBadge').querySelector('span').textContent = percentile;

// Animate on load
setTimeout(() => animateScore(iq), 300);

// Category breakdown
const catConfig = {
  'General Knowledge':    { icon: '🌍' },
  'Math & Numbers':       { icon: '🔢' },
  'Logical Reasoning':    { icon: '🧩' },
  'Spatial Intelligence': { icon: '🔷' },
  'Language & Vocabulary':{ icon: '📚' }
};

const grid = document.getElementById('breakdownGrid');
Object.entries(categoryScores).forEach(([cat, scores], i) => {
  const pct = Math.round((scores.correct / scores.total) * 100);
  const cfg = catConfig[cat] || { icon: '📊' };
  const div = document.createElement('div');
  div.className = 'breakdown-item';
  div.style.animationDelay = (i * 0.1) + 's';
  div.innerHTML = `
    <div class="breakdown-icon">${cfg.icon}</div>
    <div class="breakdown-name">${cat.split(' ').slice(0,2).join(' ')}</div>
    <div class="breakdown-score">${scores.correct}<span class="breakdown-max">/${scores.total}</span></div>
    <div class="breakdown-pct">${pct}% correct</div>
  `;
  grid.appendChild(div);
});

// Review list
let allReviewItems = [];

answers.forEach((a, i) => {
  const status = a.skipped ? 'skipped' : (a.isCorrect ? 'correct' : 'wrong');
  const statusIcon = { correct: '✅', wrong: '❌', skipped: '⏭' }[status];
  const correctAns = a.options[a.correct];
  const selectedAns = a.selected >= 0 ? a.options[a.selected] : 'Not answered';

  const div = document.createElement('div');
  div.className = 'review-item';
  div.dataset.status = status;
  div.innerHTML = `
    <div class="review-status">${statusIcon}</div>
    <div class="review-q">
      <div><strong>Q${i+1}.</strong> ${a.question}</div>
      <div class="review-answer ${a.isCorrect ? 'review-correct' : (a.skipped ? '' : 'review-wrong')}">
        ${a.skipped
          ? `<span>Skipped — Correct: <span style="color:var(--green)">${correctAns}</span></span>`
          : a.isCorrect
            ? `<span>Your answer: <span>${selectedAns}</span> ✓</span>`
            : `<span>Your answer: <span style="color:var(--red)">${selectedAns}</span> | Correct: <span style="color:var(--green)">${correctAns}</span></span>`
        }
      </div>
      ${a.explanation ? `<div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px">💡 ${a.explanation}</div>` : ''}
    </div>
    <div class="review-time">${a.timeTaken}s</div>
  `;
  allReviewItems.push(div);
  document.getElementById('reviewList').appendChild(div);
});

// Filter
function filterReview(type, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  allReviewItems.forEach(item => {
    if (type === 'all' || item.dataset.status === type) {
      item.style.display = 'grid';
    } else {
      item.style.display = 'none';
    }
  });
}

// IQ scale position indicator
function markYourPosition() {
  const el = document.getElementById('yourPosition');
  const minIQ = 60, maxIQ = 160;
  const pct = Math.min(Math.max((iq - minIQ) / (maxIQ - minIQ) * 100, 0), 100);
  el.innerHTML = `
    <div style="position:relative;height:20px;margin-top:8px">
      <div style="position:absolute;left:${pct}%;transform:translateX(-50%);text-align:center">
        <div style="width:2px;height:12px;background:white;margin:0 auto"></div>
        <span style="color:white;font-family:var(--font-mono);font-size:0.75rem">You: ${iq}</span>
      </div>
    </div>
  `;
}

setTimeout(markYourPosition, 500);

// Confetti
function launchConfetti() {
  if (iq < 100) return;
  const colors = ['#00f5d4','#7b2ff7','#f5c842','#ff4dab','#00e67a','#fff'];
  const container = document.getElementById('confettiContainer');

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = (Math.random() * 10 + 5) + 'px';
    piece.style.height = (Math.random() * 10 + 5) + 'px';
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.animationDuration = (Math.random() * 3 + 2) + 's';
    piece.style.animationDelay = (Math.random() * 2) + 's';
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 6000);
  }
}

setTimeout(launchConfetti, 800);

// Actions
function retakeTest() {
  localStorage.removeItem('niq_last_test');
  window.location.href = 'test.html';
}

function shareResult() {
  const text = `I scored ${iq} on the NeuralIQ Intelligence Test! I'm in the ${iqCat.label} category. Try it yourself!`;
  if (navigator.share) {
    navigator.share({ title: 'My NeuralIQ Score', text });
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text);
    alert('Result copied to clipboard!');
  }
}

// ============ DASHBOARD.JS ============

// Auth Guard
const user = JSON.parse(localStorage.getItem('niq_current_user') || 'null');
if (!user) window.location.href = 'index.html';

// Init UI
document.getElementById('userName').textContent = user.firstName + (user.lastName ? ' ' + user.lastName : '');
document.getElementById('userAvatar').textContent = user.firstName.charAt(0).toUpperCase();

// Get test history
const allTests = JSON.parse(localStorage.getItem('niq_tests_' + user.email) || '[]');
const latestTest = allTests[allTests.length - 1] || null;

// Set IQ level
function getIQLevel(iq) {
  if (iq >= 140) return { label: 'Genius', level: 'Genius' };
  if (iq >= 130) return { label: 'Gifted', level: 'Gifted' };
  if (iq >= 120) return { label: 'Superior', level: 'Superior' };
  if (iq >= 110) return { label: 'Above Average', level: 'Advanced' };
  if (iq >= 90)  return { label: 'Average', level: 'Intermediate' };
  if (iq >= 80)  return { label: 'Low Average', level: 'Novice' };
  return { label: 'Below Average', level: 'Beginner' };
}

// Populate stats
if (latestTest) {
  const iqInfo = getIQLevel(latestTest.iq);
  document.getElementById('currentIQ').textContent = latestTest.iq;
  document.getElementById('iqChange').textContent = iqInfo.label;
  document.getElementById('iqChange').classList.add('positive');
  document.getElementById('testsCount').textContent = allTests.length;
  document.getElementById('accuracyRate').textContent = Math.round(latestTest.accuracy) + '%';

  const cats = latestTest.categoryScores;
  const bestCat = Object.entries(cats).sort((a,b) => b[1] - a[1])[0];
  document.getElementById('bestCategory').textContent = bestCat ? bestCat[0] : '—';
  document.getElementById('userLevel').textContent = iqInfo.level;

  drawGauge(latestTest.iq);
  populateCategories(cats);
} else {
  document.getElementById('gaugeLabel').textContent = 'Take a test first';
  document.getElementById('gaugeScore').textContent = '—';
}

// Draw Gauge
function drawGauge(iq) {
  const canvas = document.getElementById('gaugeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = 300, H = 180;
  const cx = W / 2, cy = H - 20;
  const r = 130;

  ctx.clearRect(0, 0, W, H);

  // Background arc
  ctx.beginPath();
  ctx.arc(cx, cy, r, Math.PI, 0);
  ctx.lineWidth = 18;
  ctx.strokeStyle = '#141c2e';
  ctx.stroke();

  // Score color gradient
  function iqColor(iq) {
    if (iq < 80) return '#ff4455';
    if (iq < 100) return '#ff8c00';
    if (iq < 120) return '#ffd700';
    if (iq < 130) return '#00e67a';
    return '#7b2ff7';
  }

  const maxIQ = 160;
  const minIQ = 60;
  const pct = Math.min(Math.max((iq - minIQ) / (maxIQ - minIQ), 0), 1);
  const endAngle = Math.PI + (Math.PI * pct);

  // Gradient arc
  const grd = ctx.createLinearGradient(cx - r, 0, cx + r, 0);
  grd.addColorStop(0, '#ff4455');
  grd.addColorStop(0.3, '#ffd700');
  grd.addColorStop(0.6, '#00e67a');
  grd.addColorStop(1, '#7b2ff7');

  ctx.beginPath();
  ctx.arc(cx, cy, r, Math.PI, endAngle);
  ctx.lineWidth = 18;
  ctx.strokeStyle = grd;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Glow
  ctx.beginPath();
  ctx.arc(cx, cy, r, Math.PI, endAngle);
  ctx.lineWidth = 26;
  ctx.strokeStyle = iqColor(iq).replace(')', ', 0.15)').replace('rgb', 'rgba');
  ctx.stroke();

  // Needle
  const needleAngle = Math.PI + (Math.PI * pct);
  const nx = cx + (r - 10) * Math.cos(needleAngle);
  const ny = cy + (r - 10) * Math.sin(needleAngle);
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(nx, ny);
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#fff';
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 8, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();

  // Update text
  document.getElementById('gaugeScore').textContent = iq;
  document.getElementById('gaugeLabel').textContent = getIQLevel(iq).label;
}

// Populate categories
function populateCategories(scores) {
  const items = document.querySelectorAll('.category-item');
  const mapping = {
    'General Knowledge': 'General Knowledge',
    'Logical Reasoning': 'Logical Reasoning',
    'Math & Numbers': 'Math & Numbers',
    'Spatial Intelligence': 'Spatial Intelligence',
    'Language & Vocabulary': 'Language & Vocabulary'
  };

  items.forEach(item => {
    const cat = item.dataset.cat;
    const score = scores[cat];
    if (score !== undefined) {
      const pct = Math.round((score.correct / score.total) * 100);
      setTimeout(() => {
        item.querySelector('.cat-fill').style.width = pct + '%';
      }, 200);
      item.querySelector('.cat-score').textContent = pct + '%';
    }
  });
}

// Populate history table
function populateHistory() {
  const table = document.getElementById('historyTable');
  if (!allTests.length) return;

  table.innerHTML = '';
  const recent = [...allTests].reverse().slice(0, 5);

  recent.forEach(test => {
    const date = new Date(test.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const level = getIQLevel(test.iq);
    const badgeClass = {
      'Genius': 'badge-genius',
      'Gifted': 'badge-genius',
      'Superior': 'badge-superior',
      'Above Average': 'badge-superior',
      'Average': 'badge-average',
      'Low Average': 'badge-below',
      'Below Average': 'badge-below'
    }[level.label] || 'badge-average';

    const row = document.createElement('div');
    row.className = 'history-row';
    row.innerHTML = `
      <span>🧠</span>
      <div>
        <div style="font-size:0.9rem;font-weight:600;color:var(--text-primary)">IQ Assessment</div>
        <div class="h-date">${date}</div>
      </div>
      <span class="h-score">${test.iq}</span>
      <span class="h-badge ${badgeClass}">${level.label}</span>
      <span style="font-size:0.8rem;color:var(--text-muted)">${Math.round(test.accuracy)}%</span>
    `;
    table.appendChild(row);
  });
}

populateHistory();

// Logout
function logout() {
  localStorage.removeItem('niq_current_user');
  window.location.href = 'index.html';
}

// Toggle sidebar (mobile)
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

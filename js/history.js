// ============ HISTORY.JS ============

const user = JSON.parse(localStorage.getItem('niq_current_user') || 'null');
if (!user) window.location.href = 'index.html';

document.getElementById('userName').textContent = user.firstName + (user.lastName ? ' ' + user.lastName : '');
document.getElementById('userAvatar').textContent = user.firstName.charAt(0).toUpperCase();

const allTests = JSON.parse(localStorage.getItem('niq_tests_' + user.email) || '[]');

function getIQLevel(iq) {
  if (iq >= 140) return { label: 'Genius', cls: 'badge-genius' };
  if (iq >= 130) return { label: 'Gifted', cls: 'badge-genius' };
  if (iq >= 120) return { label: 'Superior', cls: 'badge-superior' };
  if (iq >= 110) return { label: 'Above Avg', cls: 'badge-superior' };
  if (iq >= 90)  return { label: 'Average', cls: 'badge-average' };
  if (iq >= 80)  return { label: 'Low Avg', cls: 'badge-below' };
  return { label: 'Below Avg', cls: 'badge-below' };
}

// Summary strip
function buildSummary() {
  const container = document.getElementById('histSummary');
  if (!allTests.length) {
    container.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1;padding:20px 0">No tests yet. <a href="test.html" style="color:var(--cyan)">Take your first test</a></p>';
    return;
  }

  const best  = Math.max(...allTests.map(t => t.iq));
  const avg   = Math.round(allTests.reduce((s, t) => s + t.iq, 0) / allTests.length);
  const avgAcc= Math.round(allTests.reduce((s, t) => s + t.accuracy, 0) / allTests.length);
  const last  = allTests[allTests.length - 1];

  const cards = [
    { icon: '🧠', label: 'Latest IQ', value: last.iq, change: 'Most recent test' },
    { icon: '🏆', label: 'Best IQ',   value: best,    change: 'Personal record' },
    { icon: '📊', label: 'Average IQ',value: avg,     change: 'All tests' },
    { icon: '🎯', label: 'Avg Accuracy',value: avgAcc + '%', change: allTests.length + ' tests taken' }
  ];

  cards.forEach((c, i) => {
    const div = document.createElement('div');
    div.className = 'stat-card';
    div.style.animationDelay = (i * 0.07) + 's';
    div.innerHTML = `
      <div class="stat-icon">${c.icon}</div>
      <div class="stat-content">
        <span class="stat-label">${c.label}</span>
        <div class="stat-value">${c.value}</div>
        <span class="stat-change">${c.change}</span>
      </div>
    `;
    container.appendChild(div);
  });
}

buildSummary();

// Trend Chart (pure Canvas, no libraries)
function drawTrendChart() {
  const canvas = document.getElementById('trendChart');
  if (!canvas) return;

  if (allTests.length < 2) {
    canvas.style.display = 'none';
    document.getElementById('noChartMsg').style.display = 'block';
    return;
  }

  const ctx = canvas.getContext('2d');
  const W = canvas.parentElement.clientWidth || 600;
  const H = 200;
  canvas.width  = W;
  canvas.height = H;

  const scores  = allTests.map(t => t.iq);
  const minScore= Math.min(...scores) - 10;
  const maxScore= Math.max(...scores) + 10;
  const padL = 50, padR = 20, padT = 20, padB = 30;
  const chartW  = W - padL - padR;
  const chartH  = H - padT - padB;

  function xFor(i)  { return padL + (i / (scores.length - 1)) * chartW; }
  function yFor(v)  { return padT + chartH - ((v - minScore) / (maxScore - minScore)) * chartH; }

  // Grid lines
  for (let i = 0; i <= 4; i++) {
    const y = padT + (i / 4) * chartH;
    const val = Math.round(maxScore - (i / 4) * (maxScore - minScore));
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(W - padR, y);
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = 'rgba(120,150,180,0.6)';
    ctx.font = '11px "Space Mono"';
    ctx.textAlign = 'right';
    ctx.fillText(val, padL - 6, y + 4);
  }

  // Gradient fill
  const grad = ctx.createLinearGradient(0, padT, 0, H - padB);
  grad.addColorStop(0, 'rgba(0,245,212,0.25)');
  grad.addColorStop(1, 'rgba(0,245,212,0)');

  ctx.beginPath();
  ctx.moveTo(xFor(0), yFor(scores[0]));
  for (let i = 1; i < scores.length; i++) {
    const cpx = (xFor(i-1) + xFor(i)) / 2;
    ctx.bezierCurveTo(cpx, yFor(scores[i-1]), cpx, yFor(scores[i]), xFor(i), yFor(scores[i]));
  }
  ctx.lineTo(xFor(scores.length - 1), H - padB);
  ctx.lineTo(xFor(0), H - padB);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.moveTo(xFor(0), yFor(scores[0]));
  for (let i = 1; i < scores.length; i++) {
    const cpx = (xFor(i-1) + xFor(i)) / 2;
    ctx.bezierCurveTo(cpx, yFor(scores[i-1]), cpx, yFor(scores[i]), xFor(i), yFor(scores[i]));
  }
  ctx.strokeStyle = '#00f5d4';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Dots + labels
  scores.forEach((s, i) => {
    const x = xFor(i), y = yFor(s);
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#00f5d4';
    ctx.shadowColor = '#00f5d4';
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = 'bold 11px "Space Mono"';
    ctx.textAlign = 'center';
    ctx.fillText(s, x, y - 12);

    // Date label
    const date = new Date(allTests[i].date);
    const label = (date.getMonth()+1) + '/' + date.getDate();
    ctx.fillStyle = 'rgba(120,150,180,0.6)';
    ctx.font = '10px "Outfit"';
    ctx.fillText(label, x, H - padB + 16);
  });
}

drawTrendChart();

// Full history table
function buildTable() {
  const container = document.getElementById('fullHistoryTable');

  if (!allTests.length) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">📋</div><p>No test history yet. <a href="test.html">Start now</a></p></div>`;
    return;
  }

  const sorted = [...allTests].reverse();
  sorted.forEach((test, i) => {
    const date   = new Date(test.date).toLocaleString('en-US', { month:'short', day:'numeric', year:'numeric', hour:'2-digit', minute:'2-digit' });
    const level  = getIQLevel(test.iq);
    const correct= test.answers ? test.answers.filter(a => a.isCorrect).length : '—';
    const total  = test.answers ? test.answers.length : 25;
    const mins   = test.totalTime ? Math.floor(test.totalTime / 60) + 'm ' + (test.totalTime % 60) + 's' : '—';

    const row = document.createElement('div');
    row.className = 'history-row';
    row.style.animationDelay = (i * 0.04) + 's';
    row.style.gridTemplateColumns = 'auto 1fr auto auto auto auto';
    row.innerHTML = `
      <span style="font-size:1.5rem">${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '🧠'}</span>
      <div>
        <div style="font-weight:600;color:var(--text-primary);font-size:0.9rem">IQ Assessment #${allTests.length - i}</div>
        <div class="h-date">${date}</div>
      </div>
      <span class="h-score">${test.iq}</span>
      <span class="h-badge ${level.cls}">${level.label}</span>
      <span style="font-size:0.83rem;color:var(--text-muted)">${correct}/${total} correct</span>
      <span style="font-size:0.8rem;color:var(--text-muted)">${mins}</span>
    `;
    container.appendChild(row);
  });
}

buildTable();

// Clear history
function clearHistory() {
  if (!confirm('Clear all test history? This cannot be undone.')) return;
  localStorage.removeItem('niq_tests_' + user.email);
  localStorage.removeItem('niq_last_test');
  window.location.reload();
}

function logout() {
  localStorage.removeItem('niq_current_user');
  window.location.href = 'index.html';
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

document.getElementById('userLevel').textContent = (() => {
  const last = allTests[allTests.length - 1];
  if (!last) return 'Novice';
  if (last.iq >= 130) return 'Gifted';
  if (last.iq >= 120) return 'Superior';
  if (last.iq >= 110) return 'Advanced';
  if (last.iq >= 90)  return 'Intermediate';
  return 'Novice';
})();

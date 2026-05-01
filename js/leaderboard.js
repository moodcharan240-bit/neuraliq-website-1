// ============ LEADERBOARD.JS ============

const user = JSON.parse(localStorage.getItem('niq_current_user') || 'null');
if (!user) window.location.href = 'index.html';

document.getElementById('userName').textContent = user.firstName + (user.lastName ? ' ' + user.lastName : '');
document.getElementById('userAvatar').textContent = user.firstName.charAt(0).toUpperCase();

// Mock global leaderboard data (simulates a backend)
const MOCK_PLAYERS = [
  { name: 'Aanya Sharma',    country: '🇮🇳', iq: 158, tests: 12, accuracy: 96 },
  { name: 'Luca Bianchi',    country: '🇮🇹', iq: 152, tests: 8,  accuracy: 94 },
  { name: 'Mei-Ling Zhou',   country: '🇨🇳', iq: 149, tests: 15, accuracy: 93 },
  { name: 'Erik Johansson',  country: '🇸🇪', iq: 147, tests: 7,  accuracy: 92 },
  { name: 'Priya Nair',      country: '🇮🇳', iq: 144, tests: 20, accuracy: 91 },
  { name: 'Omar Al-Rashid',  country: '🇸🇦', iq: 141, tests: 9,  accuracy: 90 },
  { name: 'Sofia Petrov',    country: '🇷🇺', iq: 138, tests: 11, accuracy: 89 },
  { name: 'James Okonkwo',   country: '🇳🇬', iq: 135, tests: 6,  accuracy: 88 },
  { name: 'Hannah Müller',   country: '🇩🇪', iq: 133, tests: 14, accuracy: 87 },
  { name: 'Reza Tehrani',    country: '🇮🇷', iq: 131, tests: 5,  accuracy: 87 },
  { name: 'Yuki Tanaka',     country: '🇯🇵', iq: 129, tests: 18, accuracy: 86 },
  { name: 'Carlos Mendoza',  country: '🇲🇽', iq: 127, tests: 10, accuracy: 85 },
  { name: 'Amara Diallo',    country: '🇸🇳', iq: 124, tests: 4,  accuracy: 84 },
  { name: 'Isabelle Dupont', country: '🇫🇷', iq: 122, tests: 8,  accuracy: 83 },
  { name: 'Ben Thompson',    country: '🇦🇺', iq: 119, tests: 3,  accuracy: 82 },
];

let currentFilter = 'all';

// Get the current user's best IQ
const userTests = JSON.parse(localStorage.getItem('niq_tests_' + user.email) || '[]');
const userBestIQ = userTests.length ? Math.max(...userTests.map(t => t.iq)) : null;
const userAccuracy = userTests.length ? Math.round(userTests.reduce((s, t) => s + t.accuracy, 0) / userTests.length) : 0;

// Build combined leaderboard
function getLeaderboard() {
  let lb = [...MOCK_PLAYERS];

  if (userBestIQ) {
    lb.push({
      name: user.firstName + (user.lastName ? ' ' + user.lastName : ''),
      country: '⭐',
      iq: userBestIQ,
      tests: userTests.length,
      accuracy: Math.round(userAccuracy),
      isYou: true
    });
  }

  return lb.sort((a, b) => b.iq - a.iq);
}

function setFilter(type, btn) {
  currentFilter = type;
  document.querySelectorAll('.lb-filters .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAll();
}

function renderAll() {
  const lb = getLeaderboard();
  renderPodium(lb.slice(0, 3));
  renderTable(lb);
  renderYourRank(lb);
}

// Podium
function renderPodium(top3) {
  const section = document.getElementById('podiumSection');
  const medals  = ['🥇', '🥈', '🥉'];
  const heights  = ['130px', '100px', '80px'];
  const order    = [1, 0, 2]; // display order: 2nd, 1st, 3rd

  section.innerHTML = `
    <div style="display:flex;justify-content:center;align-items:flex-end;gap:16px;padding:40px 0 0">
      ${order.map(i => {
        const p = top3[i];
        if (!p) return '';
        return `
          <div style="
            text-align:center;
            display:flex;flex-direction:column;align-items:center;gap:10px;
            animation:cardReveal 0.6s ${i * 0.1}s forwards;
            opacity:0;
          ">
            <div style="font-size:1.8rem">${p.country}</div>
            <div style="
              width:70px;height:70px;border-radius:50%;
              background:linear-gradient(135deg,var(--violet),var(--cyan));
              display:flex;align-items:center;justify-content:center;
              font-family:var(--font-display);font-size:1.4rem;font-weight:700;color:#fff;
              box-shadow:0 0 20px rgba(0,245,212,0.3);
              border:2px solid ${i===0?'var(--gold)':i===1?'rgba(255,255,255,0.3)':'rgba(200,130,0,0.4)'};
              position:relative;
            ">
              ${p.name.charAt(0)}
              <div style="position:absolute;top:-10px;right:-5px;font-size:1.2rem">${medals[i]}</div>
            </div>
            <div style="font-family:var(--font-display);font-weight:700;font-size:0.95rem;color:var(--text-primary)">${p.name}</div>
            <div style="font-family:var(--font-mono);font-size:1.6rem;font-weight:700;color:var(--cyan);text-shadow:0 0 20px rgba(0,245,212,0.4)">${p.iq}</div>
            <div style="font-size:0.72rem;color:var(--text-muted)">IQ Score</div>
            <div style="
              background:var(--bg-card);
              border:1px solid var(--border);
              border-top:3px solid ${i===0?'var(--gold)':i===1?'rgba(192,192,192,0.6)':'rgba(200,130,0,0.6)'};
              width:120px;height:${heights[i]};
              border-radius:8px 8px 0 0;
              display:flex;align-items:center;justify-content:center;
              font-family:var(--font-mono);font-size:1.4rem;font-weight:700;
              color:var(--text-muted);
            ">${i + 1}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// Table
function renderTable(lb) {
  const container = document.getElementById('lbTable');
  container.innerHTML = '';

  lb.forEach((p, i) => {
    const row = document.createElement('div');
    row.className = 'history-row';
    row.style.gridTemplateColumns = '40px 40px 1fr auto auto auto auto';
    row.style.animationDelay = (i * 0.03) + 's';
    if (p.isYou) {
      row.style.background = 'rgba(0,245,212,0.06)';
      row.style.borderRadius = '10px';
      row.style.border = '1px solid rgba(0,245,212,0.2)';
      row.style.marginBottom = '4px';
    }

    const rankIcon = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i+1}`;

    row.innerHTML = `
      <span style="font-family:var(--font-mono);font-size:0.85rem;color:var(--text-muted);text-align:center">${rankIcon}</span>
      <div style="width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,var(--violet),var(--cyan));display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-weight:700;color:#fff;font-size:0.85rem">${p.name.charAt(0)}</div>
      <div>
        <div style="font-weight:600;color:var(--text-primary);font-size:0.9rem">${p.name} ${p.isYou ? '<span style="color:var(--cyan);font-size:0.75rem">(You)</span>' : ''}</div>
        <div style="font-size:0.75rem;color:var(--text-muted)">${p.country} · ${p.tests} test${p.tests !== 1 ? 's' : ''}</div>
      </div>
      <span class="h-score">${p.iq}</span>
      <span class="h-badge ${getIQLevelCls(p.iq)}">${getIQLevelLabel(p.iq)}</span>
      <span style="font-size:0.8rem;color:var(--text-muted)">${p.accuracy}% acc</span>
      <div style="width:80px;height:6px;background:var(--bg-elevated);border-radius:6px;overflow:hidden">
        <div style="height:100%;width:${Math.min((p.iq - 100) / 60 * 100, 100)}%;background:linear-gradient(90deg,var(--violet),var(--cyan));border-radius:6px;transition:width 1s ease"></div>
      </div>
    `;
    container.appendChild(row);
  });
}

function renderYourRank(lb) {
  const banner = document.getElementById('yourRankBanner');
  if (!userBestIQ) return;
  const rank = lb.findIndex(p => p.isYou) + 1;
  banner.style.display = 'block';
  banner.innerHTML = `
    <div style="
      background:linear-gradient(135deg,rgba(123,47,247,0.2),rgba(0,245,212,0.1));
      border:1px solid rgba(0,245,212,0.25);
      border-radius:var(--radius-lg);
      padding:20px 28px;
      display:flex;align-items:center;justify-content:space-between;
      gap:20px;flex-wrap:wrap;
    ">
      <div style="display:flex;align-items:center;gap:14px">
        <div style="font-size:2rem">⭐</div>
        <div>
          <div style="font-family:var(--font-display);font-weight:700;color:var(--text-primary)">Your Global Rank</div>
          <div style="color:var(--text-secondary);font-size:0.85rem">${user.firstName} · ${userTests.length} test${userTests.length !== 1 ? 's' : ''} taken</div>
        </div>
      </div>
      <div style="display:flex;gap:32px;align-items:center">
        <div style="text-align:center">
          <div style="font-family:var(--font-mono);font-size:2rem;font-weight:700;color:var(--cyan)">#${rank}</div>
          <div style="font-size:0.75rem;color:var(--text-muted)">Global Rank</div>
        </div>
        <div style="text-align:center">
          <div style="font-family:var(--font-mono);font-size:2rem;font-weight:700;color:var(--cyan)">${userBestIQ}</div>
          <div style="font-size:0.75rem;color:var(--text-muted)">Best IQ</div>
        </div>
      </div>
      <a href="test.html" class="cta-btn">Improve Your Rank →</a>
    </div>
  `;
}

function getIQLevelLabel(iq) {
  if (iq >= 140) return 'Genius';
  if (iq >= 130) return 'Gifted';
  if (iq >= 120) return 'Superior';
  if (iq >= 110) return 'Above Avg';
  if (iq >= 90)  return 'Average';
  return 'Below Avg';
}

function getIQLevelCls(iq) {
  if (iq >= 130) return 'badge-genius';
  if (iq >= 110) return 'badge-superior';
  if (iq >= 90)  return 'badge-average';
  return 'badge-below';
}

function logout() {
  localStorage.removeItem('niq_current_user');
  window.location.href = 'index.html';
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

document.getElementById('userLevel').textContent = userBestIQ ? getIQLevelLabel(userBestIQ) : 'Novice';

// Initial render
renderAll();

// Add podium + leaderboard CSS
const style = document.createElement('style');
style.textContent = `
  .lb-filters { display:flex; gap:8px; flex-wrap:wrap; }
  .your-rank-banner { position:relative; z-index:1; }
`;
document.head.appendChild(style);

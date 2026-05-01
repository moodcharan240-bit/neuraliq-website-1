// ============ AUTH.JS ============

// Tab switching
function switchTab(tab) {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const loginTab = document.getElementById('loginTab');
  const registerTab = document.getElementById('registerTab');
  const slider = document.getElementById('tabSlider');

  if (tab === 'login') {
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
    loginTab.classList.add('active');
    registerTab.classList.remove('active');
    slider.classList.remove('right');
  } else {
    loginForm.classList.remove('active');
    registerForm.classList.add('active');
    loginTab.classList.remove('active');
    registerTab.classList.add('active');
    slider.classList.add('right');
  }
}

// Animated counter for stats
function animateCounter(el, target, decimals = 0, suffix = '') {
  const duration = 2000;
  const start = performance.now();
  const startVal = 0;

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const value = startVal + (target - startVal) * ease;
    el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.floor(value);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// Observe and trigger counters
const counters = document.querySelectorAll('.stat-num[data-target]');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      const decimals = target % 1 !== 0 ? 1 : 0;
      animateCounter(el, target, decimals);
      observer.unobserve(el);
    }
  });
}, { threshold: 0.3 });

counters.forEach(c => observer.observe(c));

// Login handler
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  const btn = e.target.querySelector('.submit-btn');
  btn.disabled = true;
  const btnText = btn.querySelector('.btn-text');
  const original = btnText.textContent;
  btnText.textContent = 'Authenticating...';

  // Check stored users
  const users = JSON.parse(localStorage.getItem('niq_users') || '[]');
  const user = users.find(u => u.email === email && u.password === btoa(password));

  setTimeout(() => {
    if (user) {
      localStorage.setItem('niq_current_user', JSON.stringify(user));
      showToast('Welcome back, ' + user.firstName + '! 🧠', 'success');
      setTimeout(() => window.location.href = 'dashboard.html', 1000);
    } else {
      // Demo: allow any login
      const demoUser = {
        firstName: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
        lastName: '',
        email,
        age: 25,
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('niq_current_user', JSON.stringify(demoUser));
      showToast('Welcome! Demo mode activated 🧠', 'success');
      setTimeout(() => window.location.href = 'dashboard.html', 1000);
    }
    btn.disabled = false;
    btnText.textContent = original;
  }, 1400);
}

// Register handler
function handleRegister(e) {
  e.preventDefault();
  const firstName = document.getElementById('firstName').value;
  const lastName  = document.getElementById('lastName').value;
  const email     = document.getElementById('regEmail').value;
  const age       = document.getElementById('regAge').value;
  const password  = document.getElementById('regPassword').value;

  const btn = e.target.querySelector('.submit-btn');
  btn.disabled = true;
  const btnText = btn.querySelector('.btn-text');
  btnText.textContent = 'Creating Account...';

  const users = JSON.parse(localStorage.getItem('niq_users') || '[]');
  if (users.find(u => u.email === email)) {
    showToast('Email already registered. Please log in.', 'error');
    btn.disabled = false;
    btnText.textContent = 'Start Your Journey';
    return;
  }

  const newUser = {
    firstName, lastName, email, age: parseInt(age),
    password: btoa(password),
    createdAt: new Date().toISOString(),
    tests: []
  };

  users.push(newUser);
  localStorage.setItem('niq_users', JSON.stringify(users));
  localStorage.setItem('niq_current_user', JSON.stringify(newUser));

  setTimeout(() => {
    showToast('Account created! Welcome, ' + firstName + ' 🎉', 'success');
    setTimeout(() => window.location.href = 'dashboard.html', 1000);
  }, 1200);
}

// Social login (demo)
function socialLogin(provider) {
  const names = { google: 'Google User', github: 'GitHub Dev' };
  const demoUser = {
    firstName: names[provider].split(' ')[0],
    lastName:  names[provider].split(' ')[1] || '',
    email: `${provider}user@example.com`,
    age: 28,
    provider,
    createdAt: new Date().toISOString(),
    tests: []
  };
  localStorage.setItem('niq_current_user', JSON.stringify(demoUser));
  showToast(`Signed in with ${provider.charAt(0).toUpperCase() + provider.slice(1)}! 🎉`, 'success');
  setTimeout(() => window.location.href = 'dashboard.html', 1000);
}

// Password strength
const regPwd = document.getElementById('regPassword');
if (regPwd) {
  regPwd.addEventListener('input', () => {
    const val = regPwd.value;
    const fill = document.getElementById('strengthFill');
    const text = document.getElementById('strengthText');

    let strength = 0;
    if (val.length >= 8) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;

    const configs = [
      { pct: '0%', color: 'transparent', label: 'Password strength' },
      { pct: '25%', color: '#ff4455', label: 'Weak' },
      { pct: '50%', color: '#ff8c00', label: 'Fair' },
      { pct: '75%', color: '#ffd700', label: 'Good' },
      { pct: '100%', color: '#00e67a', label: 'Strong ✓' }
    ];

    const cfg = configs[strength];
    fill.style.width = cfg.pct;
    fill.style.background = cfg.color;
    text.textContent = cfg.label;
    text.style.color = cfg.color;
  });
}

// Toast
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.className = 'toast ' + type + ' show';
  setTimeout(() => toast.classList.remove('show'), 3200);
}

// Input focus effects - add ripple on focus
document.querySelectorAll('.input-wrapper input').forEach(input => {
  input.addEventListener('focus', function() {
    this.parentElement.style.transform = 'scale(1.01)';
  });
  input.addEventListener('blur', function() {
    this.parentElement.style.transform = '';
  });
});

// Check if already logged in
const currentUser = localStorage.getItem('niq_current_user');
if (currentUser && window.location.pathname.includes('index')) {
  // Don't redirect automatically, let them re-login
}

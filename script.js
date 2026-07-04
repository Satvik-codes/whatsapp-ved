// ── Screen Navigation ──
let screenStack = ['screen-welcome'];
let currentScreen = 'screen-welcome';

function navigateTo(screenId) {
  const from = document.getElementById(currentScreen);
  const to = document.getElementById(screenId);
  if (!from || !to || currentScreen === screenId) return;

  from.classList.remove('active');
  from.classList.add('exit-left');

  to.classList.add('enter-right');
  to.offsetHeight;
  to.classList.add('active');

  setTimeout(() => {
    from.classList.remove('exit-left');
    to.classList.remove('enter-right');
  }, 350);

  screenStack.push(screenId);
  currentScreen = screenId;

  if (screenId === 'screen-confirm') {
    buildConfirmSummary();
  }
  if (screenId === 'screen-dashboard') {
    buildDashboardSummary();
  }

  to.scrollTop = 0;
}

function goBack() {
  if (screenStack.length <= 1) return;

  screenStack.pop();
  const prevScreen = screenStack[screenStack.length - 1];

  const from = document.getElementById(currentScreen);
  const to = document.getElementById(prevScreen);
  if (!from || !to) return;

  from.classList.remove('active');
  from.classList.add('exit-right');

  to.classList.add('enter-left');
  to.offsetHeight;
  to.classList.add('active');

  setTimeout(() => {
    from.classList.remove('exit-right');
    to.classList.remove('enter-left');
  }, 350);

  currentScreen = prevScreen;
  to.scrollTop = 0;
}

// ── Toggle State ──
function updateToggleState() {
  if (document.getElementById('screen-confirm')) {
    buildConfirmSummary();
  }
}

function getConsentState() {
  const cards = document.querySelectorAll('#screen-consent .consent-card[data-consent]');
  const state = {};
  cards.forEach(card => {
    const key = card.dataset.consent;
    const input = card.querySelector('input[type="checkbox"]');
    state[key] = input ? input.checked : false;
  });
  return state;
}

function getConsentLabel(key, value) {
  const labels = {
    ads: ['Meta Ad Personalization', 'Share activity insights with Meta for ad personalization on Facebook & Instagram.'],
    analytics: ['Usage & Diagnostics', 'Share crash reports and usage patterns to help improve WhatsApp.'],
    location: ['Location Features', 'Use location for live sharing and finding nearby businesses.']
  };
  const l = labels[key];
  return l ? [l[0], l[1] + (value ? ' — <strong>On</strong>' : ' — <strong>Off</strong>')] : [key, ''];
}

function buildConfirmSummary() {
  const container = document.getElementById('confirm-summary');
  if (!container) return;
  const state = getConsentState();

  let html = '';
  html += '<div class="cs-item"><span class="cs-dot cs-dot--on"></span>Account &amp; Messaging <span class="cs-tag">Required</span></div>';

  for (const [key, value] of Object.entries(state)) {
    const [label, desc] = getConsentLabel(key, value);
    html += `<div class="cs-item"><span class="cs-dot ${value ? 'cs-dot--on' : 'cs-dot--off'}"></span>${label} <span class="cs-tag cs-tag--${value ? 'on' : 'off'}">${value ? 'On' : 'Off'}</span></div>`;
  }

  container.innerHTML = html;
}

function buildDashboardSummary() {
  const container = document.getElementById('db-consent-summary');
  if (!container) return;
  const state = getConsentState();

  const onCount = Object.values(state).filter(Boolean).length;
  const total = Object.keys(state).length;

  let mini = `<div class="db-mini-header"><span>${onCount} of ${total} optional consents active</span><span class="db-mini-edit">Edit &#8250;</span></div>`;
  for (const [key, value] of Object.entries(state)) {
    const [label] = getConsentLabel(key, value);
    mini += `<div class="db-mini-row"><span class="db-mini-dot db-mini-dot--${value ? 'on' : 'off'}"></span><span>${label}</span></div>`;
  }

  container.innerHTML = mini;
}

// ── Data Request Flow ──
function requestData() {
  const initial = document.getElementById('req-initial');
  const loading = document.getElementById('req-loading');
  const done = document.getElementById('req-done');

  if (!initial || !loading || !done) return;

  initial.classList.add('hidden');
  loading.classList.remove('hidden');

  setTimeout(() => {
    loading.classList.add('hidden');
    done.classList.remove('hidden');
  }, 1800);
}

// ── Reset ──
function resetDemo() {
  const allScreens = document.querySelectorAll('.screen');
  allScreens.forEach(s => {
    s.classList.remove('active', 'exit-left', 'exit-right', 'enter-left', 'enter-right');
  });

  document.getElementById('screen-welcome').classList.add('active');
  screenStack = ['screen-welcome'];
  currentScreen = 'screen-welcome';

  const reqInitial = document.getElementById('req-initial');
  const reqLoading = document.getElementById('req-loading');
  const reqDone = document.getElementById('req-done');
  if (reqInitial) reqInitial.classList.remove('hidden');
  if (reqLoading) reqLoading.classList.add('hidden');
  if (reqDone) reqDone.classList.add('hidden');

  const toggles = document.querySelectorAll('#screen-consent input[type="checkbox"]');
  toggles.forEach((t, i) => {
    t.checked = i !== 2;
  });
}

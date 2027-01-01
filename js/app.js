import {
  SORE_ZONES,
  renderMuscleMapSVG,
  renderSorenessMapSVG,
  getZoneLabel,
  getMuscleLabel,
} from './svg-body.js';
import { renderPoseSVG } from './svg-poses.js';
import { EXERCISES, buildAdaptiveFlow, getExerciseTotalSeconds } from './exercises.js';
import {
  unlockAudio,
  playChime,
  speak,
  stopSpeech,
  acquireWakeLock,
  releaseWakeLock,
} from './audio.js';

// ===== Persistent App State =====
const STORAGE_KEY = 'lotusflow_state_v1';

const defaultState = {
  activeTab: 'today',
  focus: 'balanced', // balanced | strength | flexibility | core
  durationMin: 25, // 15 | 25 | 35
  useDumbbells: false,
  dbWeight: '3–5 lb',
  // soreMap: { [zoneId]: 'open' | 'protect' }
  // Default empty so she starts fresh — tapping any area activates it immediately
  soreMap: {},
  // Hands-free preferences
  prefs: {
    voice: true,
    chimes: true,
    transitionSec: 8,
  },
  libraryFilter: 'all',
  libraryQuery: '',
  // Progress history
  history: [],
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      prefs: { ...defaultState.prefs, ...(parsed.prefs || {}) },
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  try {
    const { activeTab, libraryFilter, libraryQuery, ...persistable } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
  } catch (_) {}
}

let state = loadState();
let currentFlow = buildAdaptiveFlow(state);

// ===== Utility Helpers =====
function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 17) return 'Good Afternoon';
  return 'Good Evening';
}

function updateClock() {
  const el = document.getElementById('sbTime');
  if (!el) return;
  const now = new Date();
  let h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, '0');
  h = h % 12 || 12;
  el.textContent = `${h}:${m}`;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

function computeStreak(history) {
  if (!history.length) return 0;
  const days = new Set(history.map((h) => h.dateKey));
  let streak = 0;
  const d = new Date();
  // Allow streak if done today or yesterday
  const todayKey = toDateKey(d);
  if (!days.has(todayKey)) {
    d.setDate(d.getDate() - 1);
  }
  while (days.has(toDateKey(d))) {
    streak += 1;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

function toDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function formatClock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m > 0 ? `${m}:${String(r).padStart(2, '0')}` : `${r}s`;
}

function getEffectiveMuscles(ex, withDb) {
  const primary = new Set(ex.primaryMuscles);
  const secondary = new Set(ex.secondaryMuscles);
  if (withDb && ex.dumbbell) {
    ex.dumbbell.extraPrimaryMuscles.forEach((m) => primary.add(m));
    ex.dumbbell.extraSecondaryMuscles.forEach((m) => {
      if (!primary.has(m)) secondary.add(m);
    });
  }
  primary.forEach((m) => secondary.delete(m));
  return { primary: [...primary], secondary: [...secondary] };
}

function recomputeFlow() {
  currentFlow = buildAdaptiveFlow({
    soreMap: state.soreMap,
    focus: state.focus,
    useDumbbells: state.useDumbbells,
    durationMin: state.durationMin,
  });
  updateSorenessBadge();
}

function updateSorenessBadge() {
  const badge = document.getElementById('sorenessBadge');
  if (!badge) return;
  const count = Object.keys(state.soreMap).length;
  if (count > 0) {
    badge.hidden = false;
    badge.textContent = String(count);
  } else {
    badge.hidden = true;
  }
}

// ===== Tab Navigation =====
function switchTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  document.querySelectorAll('.tab-view').forEach((view) => {
    view.classList.toggle('active', view.dataset.tab === tab);
  });
  document.getElementById('appScroll').scrollTop = 0;
  renderActiveTab();
}

function renderActiveTab() {
  recomputeFlow();
  if (state.activeTab === 'today') renderToday();
  else if (state.activeTab === 'soreness') renderSoreness();
  else if (state.activeTab === 'library') renderLibrary();
  else if (state.activeTab === 'progress') renderProgress();
}

// ===== 1. TODAY VIEW =====
function renderToday() {
  recomputeFlow();
  const el = document.getElementById('view-today');
  const streak = computeStreak(state.history);
  const soreKeys = Object.keys(state.soreMap);
  const openKeys = soreKeys.filter((k) => state.soreMap[k] === 'open');
  const protectKeys = soreKeys.filter((k) => state.soreMap[k] === 'protect');

  const focusLabels = {
    balanced: 'Balanced Flow',
    strength: 'Full-Body Strength',
    flexibility: 'Deep Flexibility',
    core: 'Core & Posture',
  };

  let adaptiveDesc = 'Full-body strength & flexibility flow — starts strong with zero chair poses.';
  if (openKeys.length && protectKeys.length) {
    adaptiveDesc = `Opens ${openKeys.map(getZoneLabel).join(', ')} while protecting ${protectKeys.map(getZoneLabel).join(', ')}.`;
  } else if (openKeys.length) {
    adaptiveDesc = `Actively opens & relieves ${openKeys.map(getZoneLabel).join(', ')} with targeted mobility.`;
  } else if (protectKeys.length) {
    adaptiveDesc = `Works around ${protectKeys.map(getZoneLabel).join(', ')} so you can train strong & pain-free.`;
  }

  const flowItemsHTML = currentFlow.exercises
    .map((ex, idx) => {
      const dbHere = ex.isDumbbellOnly || (state.useDumbbells && Boolean(ex.dumbbell));
      const title = state.useDumbbells && ex.dumbbell ? ex.dumbbell.label : ex.name;
      const dur = getExerciseTotalSeconds(ex);
      const opensTag = ex.opensZones.some((z) => openKeys.includes(z))
        ? `<span class="tiny-badge open">Opens Sore Area</span>`
        : '';
      const dbTag = dbHere ? `<span class="tiny-badge db">DB</span>` : '';
      return `
        <button class="flow-item" data-open-detail="${ex.id}">
          <div class="pose-thumb ${dbHere ? 'is-db' : ''}">${renderPoseSVG(ex.poseType, dbHere)}</div>
          <div class="flow-info">
            <div class="flow-step">Move ${idx + 1} · ${ex.difficulty}</div>
            <div class="flow-name">${title}</div>
            <div class="flow-sub">
              ${ex.bilateral ? 'Both sides' : 'Continuous'} · ${ex.primaryMuscles.slice(0, 2).map((m) => getMuscleLabel(m).split(' ')[0]).join(', ')}
              ${dbTag}${opensTag}
            </div>
          </div>
          <div class="flow-dur">${formatClock(dur)}</div>
        </button>`;
    })
    .join('');

  el.innerHTML = `
    <div class="home-header">
      <div class="brand-row">
        <img class="app-icon-img" src="./icons/apple-touch-icon.png" alt="LotusFlow lotus icon" />
        <div>
          <div class="greeting-kicker">${getGreeting()}</div>
          <h1 class="greeting-title">LotusFlow</h1>
        </div>
      </div>
      <div class="streak-chip" title="Current streak">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12.5 2C12.5 2 18 6.8 18 12.6a6 6 0 1 1-12 0c0-2.6 1.2-4.8 2.8-6.4-.2 1.6.5 3.1 1.6 3.7C9.6 6.8 11 4.1 12.5 2z"/></svg>
        ${streak} ${streak === 1 ? 'day' : 'days'}
      </div>
    </div>

    <!-- Soreness Quick Status Card -->
    <div class="card">
      <div class="card-head" style="margin-bottom:${soreKeys.length ? '9px' : '2px'}">
        <span class="card-label">How does your body feel?</span>
        <button class="link-btn" data-goto-tab="soreness">${soreKeys.length ? 'Edit map' : 'Tap sore areas →'}</button>
      </div>
      ${
        soreKeys.length
          ? `<div class="pill-wrap">
              ${soreKeys
                .map((z) => {
                  const isOpen = state.soreMap[z] === 'open';
                  return `<button class="pill pill-sm ${isOpen ? 'open-chip' : 'protect-chip'}" data-flip-zone="${z}" title="Tap to switch Open Up / Protect">
                    ${isOpen ? '↗ Open' : '🛡 Protect'}: ${getZoneLabel(z)}
                  </button>`;
                })
                .join('')}
            </div>`
          : `<div style="font-size:13.5px;color:var(--ink-2);line-height:1.4">
              Feeling good today — full body adapted flow ready. Tap any sore spot to either <strong>open it up</strong> or <strong>protect it</strong>.
            </div>`
      }
    </div>

    <!-- Focus + Length + Dumbbell Option -->
    <div class="card" style="padding:14px 16px">
      <div class="card-label" style="margin-bottom:7px">Focus</div>
      <div class="focus-grid" style="margin-bottom:11px">
        ${[
          ['balanced', 'Balanced'],
          ['strength', 'Strength'],
          ['flexibility', 'Flexibility'],
          ['core', 'Core'],
        ]
          .map(
            ([id, lbl]) =>
              `<button class="pill ${state.focus === id ? 'active' : ''}" data-focus="${id}">${lbl}</button>`
          )
          .join('')}
      </div>

      <div class="card-label" style="margin-bottom:7px">Length</div>
      <div class="seg" style="margin-bottom:11px">
        ${[15, 25, 35]
          .map(
            (m) =>
              `<button class="seg-btn ${state.durationMin === m ? 'active' : ''}" data-duration="${m}">${m} min</button>`
          )
          .join('')}
      </div>

      <div class="switch-row">
        <div class="switch-copy">
          <div class="switch-title">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--dumbbell)" stroke-width="2.1" stroke-linecap="round"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>
            Add Dumbbells
          </div>
          <div class="switch-sub">Mixes strength-yoga & light dumbbell moves with form cues.</div>
        </div>
        <button class="ios-switch ${state.useDumbbells ? 'on' : ''}" id="toggleDumbbells" role="switch" aria-checked="${state.useDumbbells}" aria-label="Use dumbbells"></button>
      </div>
      ${
        state.useDumbbells
          ? `<div class="weight-row">
              <span class="weight-label">Suggested weight</span>
              <div style="display:flex;gap:6px">
                ${['2–3 lb', '3–5 lb', '5–8 lb']
                  .map(
                    (w) =>
                      `<button class="pill pill-sm ${state.dbWeight === w ? 'db-active' : ''}" data-weight="${w}">${w}</button>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }
    </div>

    <!-- Hero Start Session Card (One Tap Hands-Free!) -->
    <div class="hero-session">
      <div class="hero-top">
        <div style="flex:1;min-width:0">
          <div class="hero-badge-row">
            <span class="tiny-badge">${focusLabels[state.focus]}</span>
            ${state.useDumbbells ? `<span class="tiny-badge db">${state.dbWeight} DB</span>` : ''}
            <span class="tiny-badge warm">No Chair · Hands-Free</span>
          </div>
          <h2 class="hero-title">Today’s Adapted Flow</h2>
          <p class="hero-desc">${adaptiveDesc}</p>
        </div>
        <div class="hero-heatmap" title="Muscles targeted in this session">
          ${renderMuscleMapSVG(currentFlow.primaryMuscles, currentFlow.secondaryMuscles, true)}
        </div>
      </div>

      <div class="hero-meta-grid">
        <div class="meta-pill">
          <div class="meta-val">${currentFlow.totalMinutes} min</div>
          <div class="meta-key">Duration</div>
        </div>
        <div class="meta-pill">
          <div class="meta-val">${currentFlow.exercises.length}</div>
          <div class="meta-key">Exercises</div>
        </div>
        <div class="meta-pill">
          <div class="meta-val">${currentFlow.primaryMuscles.length}</div>
          <div class="meta-key">Muscles Hit</div>
        </div>
      </div>

      <button class="cta-btn" id="startFlowBtn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
        Start Flow · ${currentFlow.totalMinutes} min
      </button>
      <div class="cta-note">Auto-advances hands-free · Voice cues & chimes · Zero tapping between poses</div>
    </div>

    <!-- Sequence Preview -->
    <div class="card-head" style="padding:0 2px;margin-top:6px">
      <span class="card-title">Your Sequence</span>
      <span style="font-size:12px;color:var(--ink-3);font-weight:600">Tap any move for form & muscles</span>
    </div>
    <div class="flow-list">${flowItemsHTML}</div>
  `;

  // Bind listeners
  el.querySelectorAll('[data-goto-tab]').forEach((b) =>
    b.addEventListener('click', () => switchTab(b.dataset.gotoTab))
  );
  el.querySelectorAll('[data-flip-zone]').forEach((b) =>
    b.addEventListener('click', () => {
      const z = b.dataset.flipZone;
      state.soreMap[z] = state.soreMap[z] === 'open' ? 'protect' : 'open';
      saveState();
      renderToday();
      showToast(
        state.soreMap[z] === 'open'
          ? `Now opening up ${getZoneLabel(z)}`
          : `Now protecting ${getZoneLabel(z)}`
      );
    })
  );
  el.querySelectorAll('[data-focus]').forEach((b) =>
    b.addEventListener('click', () => {
      state.focus = b.dataset.focus;
      saveState();
      renderToday();
    })
  );
  el.querySelectorAll('[data-duration]').forEach((b) =>
    b.addEventListener('click', () => {
      state.durationMin = Number(b.dataset.duration);
      saveState();
      renderToday();
    })
  );
  el.querySelector('#toggleDumbbells')?.addEventListener('click', () => {
    state.useDumbbells = !state.useDumbbells;
    saveState();
    renderToday();
    showToast(state.useDumbbells ? 'Dumbbells added to your flow!' : 'Switched to bodyweight flow');
  });
  el.querySelectorAll('[data-weight]').forEach((b) =>
    b.addEventListener('click', () => {
      state.dbWeight = b.dataset.weight;
      saveState();
      renderToday();
    })
  );
  el.querySelector('#startFlowBtn')?.addEventListener('click', () => startPlayer(currentFlow.exercises));
  el.querySelectorAll('[data-open-detail]').forEach((b) =>
    b.addEventListener('click', () => openDetailSheet(b.dataset.openDetail))
  );
}

// ===== 2. SORENESS MAP VIEW =====
function renderSoreness() {
  recomputeFlow();
  const el = document.getElementById('view-soreness');
  const soreKeys = Object.keys(state.soreMap);
  const openCount = soreKeys.filter((k) => state.soreMap[k] === 'open').length;
  const protectCount = soreKeys.filter((k) => state.soreMap[k] === 'protect').length;

  el.innerHTML = `
    <h1 class="page-title">Soreness Map</h1>
    <p class="page-sub">Tap any sore area on the body. Choose <strong>Open Up</strong> to stretch & relieve it, or <strong>Protect</strong> to rest & work around it.</p>

    <div class="card body-map-card" style="padding:12px 10px 12px">
      <div class="body-legend">
        <span><i class="legend-dot" style="background:var(--open)"></i>Open Up & Relieve</span>
        <span><i class="legend-dot" style="background:var(--protect)"></i>Protect & Avoid Load</span>
      </div>
      ${renderSorenessMapSVG(state.soreMap)}

      <div class="zone-grid" style="margin-top:8px;gap:6px">
        ${SORE_ZONES.map((z) => {
          const mode = state.soreMap[z.id];
          const cls = mode === 'open' ? 'is-open' : mode === 'protect' ? 'is-protect' : '';
          return `<button class="zone-chip ${cls}" data-zone-chip="${z.id}">${z.short}</button>`;
        }).join('')}
      </div>
    </div>

    ${
      soreKeys.length
        ? `<div class="card">
            <div class="card-head">
              <span class="card-label">Selected (${soreKeys.length})</span>
              <div style="display:flex;gap:6px">
                <button class="pill pill-sm open-chip" id="setAllOpen">All Open</button>
                <button class="pill pill-sm protect-chip" id="setAllProtect">All Protect</button>
                <button class="link-btn" id="clearSore">Clear</button>
              </div>
            </div>
            <div class="sore-chip-list">
              ${soreKeys
                .map((z) => {
                  const isOpen = state.soreMap[z] === 'open';
                  return `<div class="sore-item">
                    <span class="sore-item-name">${getZoneLabel(z)}</span>
                    <div class="sore-item-actions">
                      <button class="mode-toggle-pill ${isOpen ? 'open' : 'protect'}" data-toggle-mode="${z}">
                        ${isOpen ? '↗ Open Up' : '🛡 Protect'}
                      </button>
                      <button class="remove-x" data-remove-zone="${z}" aria-label="Remove ${getZoneLabel(z)}">×</button>
                    </div>
                  </div>`;
                })
                .join('')}
            </div>
          </div>`
        : `<div class="card" style="text-align:center;color:var(--ink-2);font-size:13.5px;padding:18px">
            Tap any area above (for example, <strong>Lower Back</strong> or <strong>Shoulders</strong>) to instantly customize your yoga flow.
          </div>`
    }

    <div class="hero-session" style="margin-top:8px">
      <div style="font-size:13px;color:var(--ink-2);margin-bottom:10px;line-height:1.4">
        ${
          soreKeys.length
            ? `Flow adapted: <strong>${currentFlow.openMatchedCount} moves</strong> open sore areas (${openCount}) · <strong>${protectCount ? currentFlow.protectedCount + ' high-load moves skipped' : 'zero restrictions'}</strong>.`
            : `No soreness marked yet — ready for a full-body balanced flow.`
        }
      </div>
      <button class="cta-btn" id="soreStartBtn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
        Start Adapted Flow · ${currentFlow.totalMinutes} min
      </button>
    </div>
  `;

  // Toggle zone from SVG or chip
  const toggleZone = (zoneId) => {
    if (!state.soreMap[zoneId]) {
      // Smart default: joints default to Protect, muscles default to Open Up
      state.soreMap[zoneId] = zoneId === 'knees' || zoneId === 'wrists_arms' ? 'protect' : 'open';
    } else if (state.soreMap[zoneId] === 'open') {
      state.soreMap[zoneId] = 'protect';
    } else {
      delete state.soreMap[zoneId];
    }
    saveState();
    renderSoreness();
    updateSorenessBadge();
  };

  el.querySelectorAll('[data-zone]').forEach((node) => {
    node.addEventListener('click', () => toggleZone(node.dataset.zone));
  });
  el.querySelectorAll('[data-zone-chip]').forEach((btn) => {
    btn.addEventListener('click', () => toggleZone(btn.dataset.zoneChip));
  });
  el.querySelectorAll('[data-toggle-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const z = btn.dataset.toggleMode;
      state.soreMap[z] = state.soreMap[z] === 'open' ? 'protect' : 'open';
      saveState();
      renderSoreness();
    });
  });
  el.querySelectorAll('[data-remove-zone]').forEach((btn) => {
    btn.addEventListener('click', () => {
      delete state.soreMap[btn.dataset.removeZone];
      saveState();
      renderSoreness();
      updateSorenessBadge();
    });
  });
  el.querySelector('#setAllOpen')?.addEventListener('click', () => {
    Object.keys(state.soreMap).forEach((z) => (state.soreMap[z] = 'open'));
    saveState();
    renderSoreness();
  });
  el.querySelector('#setAllProtect')?.addEventListener('click', () => {
    Object.keys(state.soreMap).forEach((z) => (state.soreMap[z] = 'protect'));
    saveState();
    renderSoreness();
  });
  el.querySelector('#clearSore')?.addEventListener('click', () => {
    state.soreMap = {};
    saveState();
    renderSoreness();
    updateSorenessBadge();
  });
  el.querySelector('#soreStartBtn')?.addEventListener('click', () => {
    recomputeFlow();
    startPlayer(currentFlow.exercises);
  });
}

// ===== 3. LIBRARY VIEW =====
function renderLibrary() {
  const el = document.getElementById('view-library');
  const filters = [
    ['all', 'All (30)'],
    ['strength', 'Strength'],
    ['flexibility', 'Flexibility'],
    ['dumbbell', 'Dumbbells'],
    ['core', 'Core'],
    ['balance', 'Balance'],
    ['flow', 'Flows'],
  ];

  const q = state.libraryQuery.trim().toLowerCase();
  const list = EXERCISES.filter((ex) => {
    if (state.libraryFilter === 'dumbbell') {
      if (!ex.isDumbbellOnly && !ex.dumbbell) return false;
    } else if (state.libraryFilter !== 'all' && ex.category !== state.libraryFilter) {
      return false;
    }
    if (!q) return true;
    const hay = `${ex.name} ${ex.sanskrit} ${ex.shortBenefit} ${ex.primaryMuscles.map(getMuscleLabel).join(' ')} ${ex.opensZones.map(getZoneLabel).join(' ')}`.toLowerCase();
    return hay.includes(q);
  });

  el.innerHTML = `
    <h1 class="page-title">Exercise Library</h1>
    <p class="page-sub">Zero chair poses · Full muscle maps & step-by-step form guides. Tap any move to inspect.</p>

    <div class="search-bar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>
      <input type="search" class="search-input" id="libSearch" value="${state.libraryQuery}" placeholder="Search pose, muscle, or sore area..." />
    </div>

    <div class="pill-row">
      ${filters
        .map(
          ([id, lbl]) =>
            `<button class="pill ${state.libraryFilter === id ? (id === 'dumbbell' ? 'db-active' : 'active') : ''}" data-filter="${id}">${lbl}</button>`
        )
        .join('')}
    </div>

    <div class="lib-grid">
      ${
        list.length
          ? list
              .map((ex) => {
                const showDb = ex.isDumbbellOnly || state.libraryFilter === 'dumbbell';
                return `
                  <button class="flow-item" data-open-detail="${ex.id}">
                    <div class="pose-thumb ${showDb ? 'is-db' : ''}">${renderPoseSVG(ex.poseType, showDb)}</div>
                    <div class="flow-info">
                      <div class="flow-step">${ex.difficulty} · ${ex.category}</div>
                      <div class="flow-name">${ex.name}</div>
                      <div class="flow-sub">
                        ${ex.primaryMuscles.slice(0, 2).map((m) => getMuscleLabel(m).split(' ')[0]).join(', ')}
                        ${ex.isDumbbellOnly ? '<span class="tiny-badge db">Dumbbell</span>' : ex.dumbbell ? '<span class="tiny-badge db">DB option</span>' : ''}
                      </div>
                    </div>
                    <div class="flow-dur">${formatClock(getExerciseTotalSeconds(ex))}</div>
                  </button>`;
              })
              .join('')
          : `<div class="card" style="text-align:center;color:var(--ink-2);padding:24px">No exercises match "${state.libraryQuery}".</div>`
      }
    </div>
  `;

  el.querySelector('#libSearch')?.addEventListener('input', (e) => {
    state.libraryQuery = e.target.value;
    renderLibrary();
    // restore focus cleanly
    const inp = el.querySelector('#libSearch');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  });
  el.querySelectorAll('[data-filter]').forEach((b) =>
    b.addEventListener('click', () => {
      state.libraryFilter = b.dataset.filter;
      renderLibrary();
    })
  );
  el.querySelectorAll('[data-open-detail]').forEach((b) =>
    b.addEventListener('click', () => openDetailSheet(b.dataset.openDetail))
  );
}

// ===== 4. PROGRESS & PREFERENCES VIEW =====
function renderProgress() {
  const el = document.getElementById('view-progress');
  const totalSessions = state.history.length;
  const totalMin = state.history.reduce((s, h) => s + (h.minutes || 0), 0);
  const dbSessions = state.history.filter((h) => h.usedDumbbells).length;
  const streak = computeStreak(state.history);

  // Last 7 days strip
  const doneKeys = new Set(state.history.map((h) => h.dateKey));
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push({
      lbl: d.toLocaleDateString('en-US', { weekday: 'narrow' }),
      num: d.getDate(),
      done: doneKeys.has(toDateKey(d)),
      today: i === 0,
    });
  }

  el.innerHTML = `
    <h1 class="page-title">Progress</h1>
    <p class="page-sub">Your consistency & hands-free session preferences.</p>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-num">${totalSessions}</div>
        <div class="stat-lbl">Sessions Done</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${streak}</div>
        <div class="stat-lbl">Day Streak</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${totalMin}</div>
        <div class="stat-lbl">Total Minutes</div>
      </div>
      <div class="stat-card">
        <div class="stat-num" style="color:var(--dumbbell)">${dbSessions}</div>
        <div class="stat-lbl">Dumbbell Flows</div>
      </div>
    </div>

    <div class="card">
      <div class="card-label">Past 7 Days</div>
      <div class="week-strip">
        ${days
          .map(
            (d) => `<div class="day-col">
              <span class="day-lbl">${d.lbl}</span>
              <span class="day-dot ${d.done ? 'done' : ''} ${d.today ? 'today' : ''}">${d.done ? '✓' : d.num}</span>
            </div>`
          )
          .join('')}
      </div>
    </div>

    <div class="card">
      <div class="card-label" style="margin-bottom:4px">Hands-Free Settings</div>
      <div class="pref-row">
        <div>
          <div class="switch-title" style="font-size:14.5px">Voice Coach</div>
          <div class="switch-sub">Speaks pose name, cues & side switches automatically.</div>
        </div>
        <button class="ios-switch ${state.prefs.voice ? 'sage-on' : ''}" id="prefVoice" role="switch" aria-checked="${state.prefs.voice}"></button>
      </div>
      <div class="pref-row">
        <div>
          <div class="switch-title" style="font-size:14.5px">Singing Bowl Chimes</div>
          <div class="switch-sub">Soft tones at start, switch sides & transition.</div>
        </div>
        <button class="ios-switch ${state.prefs.chimes ? 'sage-on' : ''}" id="prefChimes" role="switch" aria-checked="${state.prefs.chimes}"></button>
      </div>
      <div class="pref-row">
        <div>
          <div class="switch-title" style="font-size:14.5px">Auto-Transition Pause</div>
          <div class="switch-sub">Breathing room between poses before next starts.</div>
        </div>
        <div style="display:flex;gap:5px">
          ${[6, 8, 10]
            .map(
              (s) =>
                `<button class="pill pill-sm ${state.prefs.transitionSec === s ? 'active' : ''}" data-trans="${s}">${s}s</button>`
            )
            .join('')}
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-label" style="margin-bottom:8px">Recent Sessions</div>
      ${
        state.history.length
          ? state.history
              .slice(0, 8)
              .map(
                (h) => `<div class="history-item">
                  <div>
                    <div style="font-size:14.5px;font-weight:650">${h.title}</div>
                    <div style="font-size:12px;color:var(--ink-2)">${h.dateLabel}${h.usedDumbbells ? ' · Dumbbells' : ''}</div>
                  </div>
                  <span class="flow-dur">${h.minutes} min</span>
                </div>`
              )
              .join('')
          : `<div style="font-size:13.5px;color:var(--ink-2);padding:6px 0">Complete your first flow and it will appear right here automatically.</div>`
      }
    </div>
  `;

  el.querySelector('#prefVoice')?.addEventListener('click', () => {
    state.prefs.voice = !state.prefs.voice;
    saveState();
    renderProgress();
  });
  el.querySelector('#prefChimes')?.addEventListener('click', () => {
    state.prefs.chimes = !state.prefs.chimes;
    saveState();
    renderProgress();
  });
  el.querySelectorAll('[data-trans]').forEach((b) =>
    b.addEventListener('click', () => {
      state.prefs.transitionSec = Number(b.dataset.trans);
      saveState();
      renderProgress();
    })
  );
}

// ===== Exercise Detail Sheet (Form + Live Muscle Map + DB Switch) =====
let detailDbOverride = null;

function openDetailSheet(exId, forceDb = null) {
  const ex = EXERCISES.find((e) => e.id === exId);
  if (!ex) return;

  const backdrop = document.getElementById('detailBackdrop');
  const sheet = document.getElementById('detailSheet');
  const withDb =
    ex.isDumbbellOnly ||
    (forceDb !== null ? forceDb : detailDbOverride !== null ? detailDbOverride : state.useDumbbells && Boolean(ex.dumbbell));

  const { primary, secondary } = getEffectiveMuscles(ex, withDb);
  const steps = withDb && ex.dumbbell ? [...ex.steps, ...ex.dumbbell.extraSteps] : ex.steps;
  const displayName = withDb && ex.dumbbell ? ex.dumbbell.label : ex.name;

  sheet.innerHTML = `
    <div class="sheet-grabber"></div>
    <div class="sheet-header">
      <div>
        <div class="hero-badge-row" style="margin-bottom:5px">
          <span class="tiny-badge">${ex.difficulty}</span>
          ${ex.bilateral ? '<span class="tiny-badge warm">Both Sides</span>' : ''}
          ${withDb ? '<span class="tiny-badge db">Dumbbell Mode</span>' : ''}
        </div>
        <h2 style="font-size:21px;font-weight:760;letter-spacing:-0.025em;margin:0">${displayName}</h2>
        <div style="font-size:12.5px;color:var(--ink-3);margin-top:2px">${ex.sanskrit}</div>
      </div>
      <button class="sheet-close" id="closeDetailBtn" aria-label="Close">×</button>
    </div>

    ${
      ex.dumbbell && !ex.isDumbbellOnly
        ? `<div class="seg two" style="margin-bottom:12px">
            <button class="seg-btn ${!withDb ? 'active' : ''}" id="detailBwBtn">Bodyweight</button>
            <button class="seg-btn ${withDb ? 'active' : ''}" id="detailDbBtn" style="${withDb ? 'color:var(--dumbbell)' : ''}">+ Dumbbells</button>
          </div>`
        : ''
    }

    <div class="pose-stage ${withDb ? 'db-stage' : ''}">
      ${renderPoseSVG(ex.poseType, withDb)}
      <div class="breath-pill">🌬 ${ex.breath.note}</div>
    </div>

    <div class="muscle-card">
      <div class="card-head" style="margin-bottom:6px">
        <span class="card-label">Muscles Worked</span>
        <span style="font-size:11.5px;color:var(--ink-3);font-weight:600">
          <i class="legend-dot" style="background:var(--protect)"></i>Primary &nbsp;
          <i class="legend-dot" style="background:var(--secondary)"></i>Secondary
        </span>
      </div>
      ${renderMuscleMapSVG(primary, secondary, false)}
      <div class="muscle-tags">
        ${primary.map((m) => `<span class="m-tag primary">${getMuscleLabel(m)}</span>`).join('')}
        ${secondary.map((m) => `<span class="m-tag secondary">${getMuscleLabel(m)}</span>`).join('')}
      </div>
    </div>

    <div class="card-label" style="margin:12px 0 8px 2px">How To Do It Correctly</div>
    <div class="step-list">
      ${steps
        .map(
          (st, idx) => `<div class="step-item">
            <div class="step-num">${idx + 1}</div>
            <div>
              <div class="step-title">${st.title}</div>
              <div class="step-cue">${st.cue}</div>
            </div>
          </div>`
        )
        .join('')}
    </div>

    <div class="watchout-box">
      <strong>Common Mistake to Avoid:</strong> ${ex.mistake}
    </div>

    ${
      ex.dumbbell && withDb
        ? `<div class="card" style="background:var(--dumbbell-soft);border-color:rgba(67,100,126,0.2);padding:12px 14px;font-size:13px;color:var(--dumbbell)">
            <strong>Dumbbell Guide:</strong> ${ex.dumbbell.weightNote} ${ex.dumbbell.shortCue}
          </div>`
        : ''
    }

    ${
      ex.opensZones.length || ex.loadsZones.length
        ? `<div class="card" style="padding:12px 14px">
            ${ex.opensZones.length ? `<div style="font-size:12.5px;margin-bottom:${ex.loadsZones.length ? '6px' : '0'}"><strong style="color:var(--open)">Opens & Relieves:</strong> ${ex.opensZones.map(getZoneLabel).join(', ')}</div>` : ''}
            ${ex.loadsZones.length ? `<div style="font-size:12.5px"><strong style="color:var(--protect)">Loads:</strong> ${ex.loadsZones.map(getZoneLabel).join(', ')} (auto-skipped if marked Protect)</div>` : ''}
          </div>`
        : ''
    }

    <button class="cta-btn" id="practiceFromHereBtn">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
      Start From This Move
    </button>
  `;

  backdrop.hidden = false;

  const close = () => {
    backdrop.hidden = true;
    detailDbOverride = null;
  };
  sheet.querySelector('#closeDetailBtn')?.addEventListener('click', close);
  sheet.querySelector('#detailBwBtn')?.addEventListener('click', () => {
    detailDbOverride = false;
    openDetailSheet(exId, false);
  });
  sheet.querySelector('#detailDbBtn')?.addEventListener('click', () => {
    detailDbOverride = true;
    openDetailSheet(exId, true);
  });
  sheet.querySelector('#practiceFromHereBtn')?.addEventListener('click', () => {
    const startIdx = currentFlow.exercises.findIndex((item) => item.id === ex.id);
    const seq =
      startIdx >= 0
        ? currentFlow.exercises.slice(startIdx)
        : [ex, ...currentFlow.exercises.filter((item) => item.id !== ex.id).slice(0, 6)];
    close();
    startPlayer(seq);
  });
}

// ===== Hands-Free Auto-Advancing Workout Player =====
let player = null;
let playerTick = null;

function startPlayer(exercises) {
  if (!exercises || !exercises.length) return;
  unlockAudio();
  acquireWakeLock();

  player = {
    exercises,
    idx: 0,
    phase: 'prep', // prep | active | side_switch | transition | complete
    side: 'Left Side',
    remaining: 5,
    totalPhaseSec: 5,
    paused: false,
    visualMode: 'form', // form | muscles
    cueIdx: 0,
    lastCueFlip: 0,
    startedAt: Date.now(),
    elapsedSec: 0,
  };

  const overlay = document.getElementById('playerOverlay');
  overlay.hidden = false;

  const first = exercises[0];
  playChime('start', state.prefs.chimes);
  speak(`Starting hands-free flow. First move, ${getSpokenTitle(first)}. Step onto your mat.`, state.prefs.voice);

  renderPlayer();
  clearInterval(playerTick);
  playerTick = setInterval(tickPlayer, 250);
}

function getSpokenTitle(ex) {
  return state.useDumbbells && ex.dumbbell ? ex.dumbbell.label : ex.name;
}

function tickPlayer() {
  if (!player || player.paused || player.phase === 'complete') return;

  const prevWhole = Math.ceil(player.remaining);
  player.remaining = Math.max(0, player.remaining - 0.25);
  player.elapsedSec += 0.25;
  const newWhole = Math.ceil(player.remaining);

  // Subtle soft chime on final 3 seconds
  if (newWhole !== prevWhole && newWhole <= 3 && newWhole >= 1 && player.phase === 'active') {
    playChime('tick', state.prefs.chimes);
  }

  // Rotate coaching cue smoothly during active pose every ~12 seconds
  const ex = player.exercises[player.idx];
  if (player.phase === 'active') {
    const dbHere = state.useDumbbells && Boolean(ex.dumbbell);
    const activeSteps = dbHere ? [...ex.steps, ...ex.dumbbell.extraSteps] : ex.steps;
    const activeElapsed = player.totalPhaseSec - player.remaining;
    if (activeElapsed - player.lastCueFlip >= 12) {
      player.lastCueFlip = activeElapsed;
      player.cueIdx = (player.cueIdx + 1) % activeSteps.length;
      const cueEl = document.getElementById('liveCueText');
      if (cueEl) cueEl.textContent = activeSteps[player.cueIdx].cue;
    }
    updateLiveBreathLabel(ex, activeElapsed);
  }

  // Update timer text & SVG ring smoothly without full re-render
  updateTimerUI();

  if (player.remaining <= 0) {
    advancePhase();
  }
}

function updateLiveBreathLabel(ex, elapsed) {
  const lbl = document.getElementById('breathLiveLbl');
  if (!lbl) return;
  const cycle = ex.breath.inhale + (ex.breath.hold || 0) + ex.breath.exhale;
  const t = elapsed % cycle;
  if (t < ex.breath.inhale) lbl.textContent = `Inhale · ${ex.breath.inhale}s`;
  else if (t < ex.breath.inhale + (ex.breath.hold || 0)) lbl.textContent = `Hold · ${ex.breath.hold}s`;
  else lbl.textContent = `Exhale · ${ex.breath.exhale}s`;
}

function advancePhase() {
  const ex = player.exercises[player.idx];

  if (player.phase === 'prep') {
    beginExerciseSide(ex, ex.bilateral ? 'Left Side' : '');
    return;
  }

  if (player.phase === 'active') {
    if (ex.bilateral && player.side === 'Left Side') {
      player.phase = 'side_switch';
      player.remaining = 5;
      player.totalPhaseSec = 5;
      playChime('switch', state.prefs.chimes);
      speak('Switch gently to your right side.', state.prefs.voice);
      renderPlayer();
      return;
    }
    // Move to transition or complete
    if (player.idx >= player.exercises.length - 1) {
      finishSession();
      return;
    }
    player.phase = 'transition';
    player.remaining = state.prefs.transitionSec;
    player.totalPhaseSec = state.prefs.transitionSec;
    const next = player.exercises[player.idx + 1];
    playChime('transition', state.prefs.chimes);
    speak(`Release smoothly. Next up, ${getSpokenTitle(next)}.`, state.prefs.voice);
    renderPlayer();
    return;
  }

  if (player.phase === 'side_switch') {
    beginExerciseSide(ex, 'Right Side');
    return;
  }

  if (player.phase === 'transition') {
    player.idx += 1;
    const next = player.exercises[player.idx];
    beginExerciseSide(next, next.bilateral ? 'Left Side' : '');
  }
}

function beginExerciseSide(ex, sideLabel) {
  player.phase = 'active';
  player.side = sideLabel;
  player.remaining = ex.durationSec;
  player.totalPhaseSec = ex.durationSec;
  player.cueIdx = 0;
  player.lastCueFlip = 0;
  const dbHere = state.useDumbbells && Boolean(ex.dumbbell);
  playChime('start', state.prefs.chimes);
  const cueLine = `${getSpokenTitle(ex)}${sideLabel ? ', ' + sideLabel : ''}. ${dbHere ? ex.dumbbell.shortCue : ex.steps[0].cue}`;
  speak(cueLine, state.prefs.voice);
  renderPlayer();
}

function finishSession() {
  player.phase = 'complete';
  clearInterval(playerTick);
  releaseWakeLock();
  playChime('complete', state.prefs.chimes);
  speak('Beautiful work! Your flow is complete.', state.prefs.voice);

  const minutes = Math.max(1, Math.round(player.elapsedSec / 60));
  const now = new Date();
  state.history.unshift({
    dateKey: toDateKey(now),
    dateLabel: now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    title: `${state.focus[0].toUpperCase() + state.focus.slice(1)} Flow`,
    minutes,
    usedDumbbells: state.useDumbbells,
    count: player.exercises.length,
  });
  saveState();
  renderPlayer();
}

function closePlayer() {
  clearInterval(playerTick);
  stopSpeech();
  releaseWakeLock();
  player = null;
  document.getElementById('playerOverlay').hidden = true;
  renderActiveTab();
}

function updateTimerUI() {
  if (!player) return;
  const timerEl = document.getElementById('playerTimerText');
  const ringEl = document.getElementById('playerRingArc');
  if (timerEl) timerEl.textContent = formatClock(player.remaining);
  if (ringEl) {
    const circ = 2 * Math.PI * 36;
    const pct = player.totalPhaseSec > 0 ? player.remaining / player.totalPhaseSec : 0;
    ringEl.setAttribute('stroke-dashoffset', String(circ * (1 - pct)));
  }
}

function renderPlayer() {
  const overlay = document.getElementById('playerOverlay');
  if (!player) return;

  overlay.classList.toggle('is-transition', player.phase === 'transition' || player.phase === 'side_switch');

  if (player.phase === 'complete') {
    const minutes = Math.max(1, Math.round(player.elapsedSec / 60));
    overlay.innerHTML = `
      <div class="complete-wrap">
        <img class="complete-icon" src="./icons/apple-touch-icon.png" alt="LotusFlow" />
        <h2 style="font-size:28px;font-weight:780;letter-spacing:-0.03em;margin:0 0 6px">Flow Complete</h2>
        <p style="font-size:14.5px;color:var(--ink-2);max-width:290px;margin:0 0 18px;line-height:1.45">
          Strong, steady, and completely hands-free. Logged automatically to your Progress.
        </p>
        <div class="card" style="width:100%;margin-bottom:14px">
          <div class="hero-meta-grid" style="margin:0 0 10px">
            <div class="meta-pill"><div class="meta-val">${minutes}m</div><div class="meta-key">Time</div></div>
            <div class="meta-pill"><div class="meta-val">${player.exercises.length}</div><div class="meta-key">Moves</div></div>
            <div class="meta-pill"><div class="meta-val">${state.useDumbbells ? 'DB' : 'BW'}</div><div class="meta-key">Mode</div></div>
          </div>
          ${renderMuscleMapSVG(currentFlow.primaryMuscles, currentFlow.secondaryMuscles, true)}
        </div>
        <button class="cta-btn" id="doneFlowBtn">Done</button>
      </div>
    `;
    overlay.querySelector('#doneFlowBtn')?.addEventListener('click', closePlayer);
    return;
  }

  const isTransition = player.phase === 'transition';
  const isSwitch = player.phase === 'side_switch';
  const isPrep = player.phase === 'prep';
  const displayEx = isTransition ? player.exercises[player.idx + 1] : player.exercises[player.idx];
  const nextEx = !isTransition ? player.exercises[player.idx + 1] : player.exercises[player.idx + 2];
  const dbHere = displayEx.isDumbbellOnly || (state.useDumbbells && Boolean(displayEx.dumbbell));
  const title = state.useDumbbells && displayEx.dumbbell ? displayEx.dumbbell.label : displayEx.name;
  const { primary, secondary } = getEffectiveMuscles(displayEx, dbHere);

  const progressPct = ((player.idx + (isTransition ? 0.9 : 0.45)) / player.exercises.length) * 100;
  const circ = 2 * Math.PI * 36;
  const dashOffset = circ * (1 - player.remaining / Math.max(1, player.totalPhaseSec));

  const statusText = isPrep
    ? 'GET READY · NO NEED TO TAP'
    : isSwitch
      ? 'SWITCH SIDES GENTLY'
      : isTransition
        ? `NEXT UP (${player.idx + 2} OF ${player.exercises.length})`
        : `MOVE ${player.idx + 1} OF ${player.exercises.length}`;

  const activeSteps = dbHere && displayEx.dumbbell ? [...displayEx.steps, ...displayEx.dumbbell.extraSteps] : displayEx.steps;
  const cueText = isPrep
    ? 'Flow starts automatically in a moment. Set dumbbells nearby if using them.'
    : isSwitch
      ? 'Keep breathing smoothly and set up evenly on your Right Side.'
      : isTransition
        ? activeSteps[0].cue
        : (activeSteps[player.cueIdx] || activeSteps[0]).cue;

  overlay.innerHTML = `
    <div class="player-top">
      <button class="icon-circle-btn" id="endFlowBtn" aria-label="End flow">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
      </button>
      <div class="player-progress-bar">
        <div class="player-progress-fill" style="width:${Math.min(100, progressPct)}%"></div>
      </div>
      <button class="icon-circle-btn ${state.prefs.voice ? 'active' : ''}" id="playerVoiceBtn" aria-label="Toggle voice coach" title="Voice coach">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
      </button>
      <button class="icon-circle-btn ${state.prefs.chimes ? 'active' : ''}" id="playerChimeBtn" aria-label="Toggle chimes" title="Chimes">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
      </button>
    </div>

    <div class="player-meta-row">
      <span>${statusText}</span>
      ${player.phase === 'active' && player.side ? `<span class="side-pill">${player.side}</span>` : dbHere ? `<span class="tiny-badge db">${state.dbWeight} DB</span>` : ''}
    </div>

    <h2 class="player-title">${title}</h2>
    <p class="player-sub">${displayEx.sanskrit}${displayEx.bilateral && !isTransition ? ' · Both Sides' : ''}</p>

    <div class="player-visual">
      <div class="visual-mode-switch">
        <button class="vm-btn ${player.visualMode === 'form' ? 'active' : ''}" data-vmode="form">Form</button>
        <button class="vm-btn ${player.visualMode === 'muscles' ? 'active' : ''}" data-vmode="muscles">Muscles</button>
      </div>
      ${player.visualMode === 'form' ? '<div class="breath-aura"></div>' : ''}
      <div class="player-visual-body">
        ${
          player.visualMode === 'form'
            ? renderPoseSVG(displayEx.poseType, dbHere)
            : renderMuscleMapSVG(primary, secondary, false)
        }
      </div>
    </div>

    <div class="timer-cue-area">
      <div class="timer-ring-wrap">
        <svg viewBox="0 0 84 84">
          <circle cx="42" cy="42" r="36" fill="none" stroke="#E5E1D8" stroke-width="6"/>
          <circle id="playerRingArc" cx="42" cy="42" r="36" fill="none" stroke="${isTransition || isSwitch ? 'var(--open)' : 'var(--sage)'}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}"/>
        </svg>
        <span class="timer-text" id="playerTimerText">${formatClock(player.remaining)}</span>
      </div>
      <div class="cue-col">
        <div class="breath-live" id="breathLiveLbl">${isTransition ? 'Transition' : isSwitch ? 'Switch Sides' : `Inhale · ${displayEx.breath.inhale}s`}</div>
        <div class="live-cue" id="liveCueText">${cueText}</div>
      </div>
    </div>

    <div class="next-up-bar">
      ${nextEx ? `Following: <strong>${getSpokenTitle(nextEx)}</strong>` : 'Final move of your flow'}
    </div>

    <div class="player-controls">
      <button class="ctrl-btn" id="prevMoveBtn" aria-label="Previous move">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="19,5 9,12 19,19"/><rect x="5" y="5" width="3" height="14" rx="1"/></svg>
      </button>
      <button class="ctrl-btn ctrl-hero" id="pauseResumeBtn" aria-label="${player.paused ? 'Resume' : 'Pause'}">
        ${
          player.paused
            ? '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="7,4 21,12 7,20"/></svg>'
            : '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5"/></svg>'
        }
      </button>
      <button class="ctrl-btn" id="nextMoveBtn" aria-label="Next move">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,5 15,12 5,19"/><rect x="16" y="5" width="3" height="14" rx="1"/></svg>
      </button>
      <button class="ctrl-btn" id="addTimeBtn" aria-label="Add 15 seconds">+15s</button>
    </div>

    <div class="handsfree-hint">${player.paused ? 'Paused — tap Play to continue automatically' : 'Auto-advancing hands-free · Screen stays awake'}</div>
  `;

  // Wire controls
  overlay.querySelector('#endFlowBtn')?.addEventListener('click', closePlayer);
  overlay.querySelector('#playerVoiceBtn')?.addEventListener('click', () => {
    state.prefs.voice = !state.prefs.voice;
    saveState();
    if (!state.prefs.voice) stopSpeech();
    renderPlayer();
  });
  overlay.querySelector('#playerChimeBtn')?.addEventListener('click', () => {
    state.prefs.chimes = !state.prefs.chimes;
    saveState();
    renderPlayer();
  });
  overlay.querySelectorAll('[data-vmode]').forEach((b) =>
    b.addEventListener('click', () => {
      player.visualMode = b.dataset.vmode;
      renderPlayer();
    })
  );
  overlay.querySelector('#pauseResumeBtn')?.addEventListener('click', () => {
    player.paused = !player.paused;
    if (player.paused) stopSpeech();
    renderPlayer();
  });
  overlay.querySelector('#prevMoveBtn')?.addEventListener('click', () => {
    player.idx = Math.max(0, player.idx - 1);
    const target = player.exercises[player.idx];
    beginExerciseSide(target, target.bilateral ? 'Left Side' : '');
  });
  overlay.querySelector('#nextMoveBtn')?.addEventListener('click', () => {
    if (player.idx >= player.exercises.length - 1) finishSession();
    else {
      player.idx += 1;
      const target = player.exercises[player.idx];
      beginExerciseSide(target, target.bilateral ? 'Left Side' : '');
    }
  });
  overlay.querySelector('#addTimeBtn')?.addEventListener('click', () => {
    player.remaining += 15;
    player.totalPhaseSec += 15;
    updateTimerUI();
    showToast('Added 15 seconds');
  });
}

// ===== Bootstrap =====
function init() {
  updateClock();
  setInterval(updateClock, 30000);

  // Bottom tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Dismiss detail sheet by clicking backdrop
  document.getElementById('detailBackdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'detailBackdrop') {
      e.currentTarget.hidden = true;
      detailDbOverride = null;
    }
  });

  // Register Service Worker for offline iPhone Home Screen PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  renderActiveTab();
}

init();

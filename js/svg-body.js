// Anatomical Muscle Labels & Soreness Zone Definitions

export const SORE_ZONES = [
  { id: 'neck', label: 'Neck', short: 'Neck' },
  { id: 'shoulders', label: 'Shoulders', short: 'Shoulders' },
  { id: 'upper_back', label: 'Upper Back', short: 'Upper Back' },
  { id: 'chest', label: 'Chest', short: 'Chest' },
  { id: 'wrists_arms', label: 'Wrists & Arms', short: 'Wrists' },
  { id: 'core', label: 'Core & Sides', short: 'Core' },
  { id: 'lower_back', label: 'Lower Back', short: 'Lower Back' },
  { id: 'hips_glutes', label: 'Hips & Glutes', short: 'Hips' },
  { id: 'quads', label: 'Quads', short: 'Quads' },
  { id: 'hamstrings', label: 'Hamstrings', short: 'Hamstrings' },
  { id: 'knees', label: 'Knees', short: 'Knees' },
  { id: 'calves_ankles', label: 'Calves & Ankles', short: 'Calves' },
];

export const MUSCLE_LABELS = {
  neck: 'Neck',
  shoulders: 'Shoulders (Delts)',
  chest: 'Chest (Pecs)',
  biceps: 'Biceps',
  triceps: 'Triceps',
  forearms: 'Forearms & Wrists',
  abs: 'Abs (Rectus)',
  obliques: 'Obliques & Side Core',
  upper_back: 'Upper Back & Traps',
  lats: 'Lats',
  lower_back: 'Lower Back (Erectors)',
  hip_flexors: 'Hip Flexors',
  inner_thighs: 'Inner Thighs (Adductors)',
  glutes: 'Glutes',
  quads: 'Quads',
  hamstrings: 'Hamstrings',
  calves: 'Calves & Ankles',
};

const BASE_BODY = '#ECE8DF';
const BODY_STROKE = '#C9C3B7';
const PRIMARY_FILL = '#D16042';
const SECONDARY_FILL = '#DF9E42';
const MUSCLE_IDLE = '#DFDBD1';

const OPEN_FILL = '#24786D';
const OPEN_SOFT = '#CBE7E3';
const PROTECT_FILL = '#D16042';
const PROTECT_SOFT = '#F6D3C9';

function muscleColor(id, primarySet, secondarySet) {
  if (primarySet.has(id)) return PRIMARY_FILL;
  if (secondarySet.has(id)) return SECONDARY_FILL;
  return MUSCLE_IDLE;
}

function zoneFill(id, soreMap) {
  const mode = soreMap[id];
  if (mode === 'open') return OPEN_FILL;
  if (mode === 'protect') return PROTECT_FILL;
  return '#E4DFD5';
}

function zoneOpacity(id, soreMap) {
  return soreMap[id] ? '0.92' : '0.78';
}

function zoneStroke(id, soreMap) {
  const mode = soreMap[id];
  if (mode === 'open') return '#1A5C53';
  if (mode === 'protect') return '#A44229';
  return '#CFC9BC';
}

/**
 * Renders a crisp side-by-side Front & Back muscle heatmap SVG
 * highlighting Primary (terracotta) and Secondary (warm ochre) muscles.
 */
export function renderMuscleMapSVG(primary = [], secondary = [], compact = false) {
  const p = new Set(primary);
  const s = new Set(secondary);
  const c = (id) => muscleColor(id, p, s);
  const h = compact ? 112 : 196;

  return `
  <div class="body-dual" style="gap:${compact ? '2px' : '12px'}">
    <div>
      <svg class="body-svg" viewBox="0 0 120 250" style="max-height:${h}px" aria-label="Front muscle map">
        <!-- Base silhouette -->
        <g fill="${BASE_BODY}" stroke="${BODY_STROKE}" stroke-width="1.2" stroke-linejoin="round">
          <circle cx="60" cy="24" r="14.5"/>
          <path d="M53 38h14v12H53z"/>
          <path d="M36 52c8-4 40-4 48 0 6 4 8 14 7 24l-4 32 4 30c-1 7-3 12-5 15l-4 68c0 5-3 9-8 9h-4c-4 0-6-4-7-10l-3-58-3 58c-1 6-3 10-7 10h-4c-5 0-8-4-8-9l-4-68c-2-3-4-8-5-15l4-30-4-32c-1-10 1-20 7-24z"/>
          <!-- Arms -->
          <path d="M34 55c-8 4-13 18-16 38l-5 35c-1 5 2 8 6 8s7-2 8-7l6-33 5-25"/>
          <path d="M86 55c8 4 13 18 16 38l5 35c1 5-2 8-6 8s-7-2-8-7l-6-33-5-25"/>
        </g>

        <!-- Neck -->
        <rect x="53.5" y="38" width="13" height="12" rx="4" fill="${c('neck')}"/>
        <!-- Shoulders / Delts -->
        <ellipse cx="34" cy="61" rx="9" ry="9.5" fill="${c('shoulders')}"/>
        <ellipse cx="86" cy="61" rx="9" ry="9.5" fill="${c('shoulders')}"/>
        <!-- Chest / Pecs -->
        <path d="M40 56c6-2 14-1 19 2v17c-6 2-15 1-19-3-2-4-2-12 0-16z" fill="${c('chest')}"/>
        <path d="M80 56c-6-2-14-1-19 2v17c6 2 15 1 19-3 2-4 2-12 0-16z" fill="${c('chest')}"/>
        <!-- Biceps -->
        <ellipse cx="26" cy="82" rx="5.5" ry="12" transform="rotate(10 26 82)" fill="${c('biceps')}"/>
        <ellipse cx="94" cy="82" rx="5.5" ry="12" transform="rotate(-10 94 82)" fill="${c('biceps')}"/>
        <!-- Forearms -->
        <ellipse cx="21" cy="112" rx="4.5" ry="13" transform="rotate(10 21 112)" fill="${c('forearms')}"/>
        <ellipse cx="99" cy="112" rx="4.5" ry="13" transform="rotate(-10 99 112)" fill="${c('forearms')}"/>
        <!-- Abs -->
        <rect x="49" y="79" width="22" height="39" rx="7" fill="${c('abs')}"/>
        <line x1="60" y1="81" x2="60" y2="116" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1"/>
        <line x1="50" y1="92" x2="70" y2="92" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1"/>
        <line x1="50" y1="104" x2="70" y2="104" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1"/>
        <!-- Obliques -->
        <path d="M40 80l8 2v33l-7-3c-2-10-2-22-1-32z" fill="${c('obliques')}"/>
        <path d="M80 80l-8 2v33l7-3c2-10 2-22 1-32z" fill="${c('obliques')}"/>
        <!-- Hip flexors -->
        <path d="M40 119l18 7-6 14-14-8z" fill="${c('hip_flexors')}"/>
        <path d="M80 119l-18 7 6 14 14-8z" fill="${c('hip_flexors')}"/>
        <!-- Inner thighs -->
        <path d="M51 142h8l-2 42h-6c-2-14-2-28 0-42z" fill="${c('inner_thighs')}"/>
        <path d="M69 142h-8l2 42h6c2-14 2-28 0-42z" fill="${c('inner_thighs')}"/>
        <!-- Quads -->
        <path d="M39 136c4-2 9-1 11 4 2 14 1 30-2 43-3 2-8 1-10-2-3-14-3-30 1-45z" fill="${c('quads')}"/>
        <path d="M81 136c-4-2-9-1-11 4-2 14-1 30 2 43 3 2 8 1 10-2 3-14 3-30-1-45z" fill="${c('quads')}"/>
        <!-- Calves / shins -->
        <ellipse cx="43" cy="212" rx="6.5" ry="18" fill="${c('calves')}"/>
        <ellipse cx="77" cy="212" rx="6.5" ry="18" fill="${c('calves')}"/>
      </svg>
      ${compact ? '' : '<div class="body-side-label">Front</div>'}
    </div>
    <div>
      <svg class="body-svg" viewBox="0 0 120 250" style="max-height:${h}px" aria-label="Back muscle map">
        <!-- Base silhouette -->
        <g fill="${BASE_BODY}" stroke="${BODY_STROKE}" stroke-width="1.2" stroke-linejoin="round">
          <circle cx="60" cy="24" r="14.5"/>
          <path d="M53 38h14v12H53z"/>
          <path d="M36 52c8-4 40-4 48 0 6 4 8 14 7 24l-4 32 4 30c-1 7-3 12-5 15l-4 68c0 5-3 9-8 9h-4c-4 0-6-4-7-10l-3-58-3 58c-1 6-3 10-7 10h-4c-5 0-8-4-8-9l-4-68c-2-3-4-8-5-15l4-30-4-32c-1-10 1-20 7-24z"/>
          <path d="M34 55c-8 4-13 18-16 38l-5 35c-1 5 2 8 6 8s7-2 8-7l6-33 5-25"/>
          <path d="M86 55c8 4 13 18 16 38l5 35c1 5-2 8-6 8s-7-2-8-7l-6-33-5-25"/>
        </g>

        <!-- Neck -->
        <rect x="53.5" y="38" width="13" height="12" rx="4" fill="${c('neck')}"/>
        <!-- Upper back & traps -->
        <path d="M41 53l19-6 19 6-5 29H46z" fill="${c('upper_back')}"/>
        <!-- Rear delts / shoulders -->
        <ellipse cx="34" cy="61" rx="9" ry="9.5" fill="${c('shoulders')}"/>
        <ellipse cx="86" cy="61" rx="9" ry="9.5" fill="${c('shoulders')}"/>
        <!-- Lats -->
        <path d="M40 70l10 11v24l-9-5c-3-10-3-21-1-30z" fill="${c('lats')}"/>
        <path d="M80 70l-10 11v24l9-5c3-10 3-21 1-30z" fill="${c('lats')}"/>
        <!-- Lower back -->
        <rect x="49" y="88" width="22" height="29" rx="7" fill="${c('lower_back')}"/>
        <!-- Triceps -->
        <ellipse cx="26" cy="82" rx="5.5" ry="12" transform="rotate(10 26 82)" fill="${c('triceps')}"/>
        <ellipse cx="94" cy="82" rx="5.5" ry="12" transform="rotate(-10 94 82)" fill="${c('triceps')}"/>
        <!-- Forearms -->
        <ellipse cx="21" cy="112" rx="4.5" ry="13" transform="rotate(10 21 112)" fill="${c('forearms')}"/>
        <ellipse cx="99" cy="112" rx="4.5" ry="13" transform="rotate(-10 99 112)" fill="${c('forearms')}"/>
        <!-- Glutes -->
        <ellipse cx="49" cy="131" rx="11.5" ry="13" fill="${c('glutes')}"/>
        <ellipse cx="71" cy="131" rx="11.5" ry="13" fill="${c('glutes')}"/>
        <!-- Hamstrings -->
        <path d="M39 146h17l-3 40H41c-3-12-4-26-2-40z" fill="${c('hamstrings')}"/>
        <path d="M81 146H64l3 40h12c3-12 4-26 2-40z" fill="${c('hamstrings')}"/>
        <!-- Calves -->
        <ellipse cx="43" cy="211" rx="7" ry="19" fill="${c('calves')}"/>
        <ellipse cx="77" cy="211" rx="7" ry="19" fill="${c('calves')}"/>
      </svg>
      ${compact ? '' : '<div class="body-side-label">Back</div>'}
    </div>
  </div>`;
}

/**
 * Renders an interactive Front & Back Soreness Selector SVG.
 * Clicking any [data-zone] toggles that sore zone.
 */
export function renderSorenessMapSVG(soreMap = {}) {
  const attrs = (zone) =>
    `class="body-zone" data-zone="${zone}" fill="${zoneFill(zone, soreMap)}" fill-opacity="${zoneOpacity(zone, soreMap)}" stroke="${zoneStroke(zone, soreMap)}" stroke-width="1.3"`;

  return `
  <div class="body-dual">
    <div>
      <svg class="body-svg" viewBox="0 0 130 272" aria-label="Front soreness map">
        <!-- Base body -->
        <g fill="${BASE_BODY}" stroke="${BODY_STROKE}" stroke-width="1.2" stroke-linejoin="round">
          <circle cx="65" cy="25" r="15.5"/>
          <path d="M58 40h14v12H58z"/>
          <path d="M40 54c9-4 41-4 50 0 7 4 9 14 8 25l-4 33 4 32c-1 7-3 12-5 16l-4 72c0 6-3 10-8 10h-4c-5 0-7-4-8-10l-4-62-4 62c-1 6-3 10-8 10h-4c-5 0-8-4-8-10l-4-72c-2-4-4-9-5-16l4-32-4-33c-1-11 1-21 8-25z"/>
          <path d="M38 57c-9 4-14 20-18 42l-6 37c-1 5 2 9 7 9s7-3 8-8l7-36 5-26"/>
          <path d="M92 57c9 4 14 20 18 42l6 37c1 5-2 9-7 9s-7-3-8-8l-7-36-5-26"/>
        </g>

        <!-- Tappable Zones: Front -->
        <rect x="55" y="39" width="20" height="14" rx="6" ${attrs('neck')}/>
        <ellipse cx="36" cy="65" rx="11" ry="11" ${attrs('shoulders')}/>
        <ellipse cx="94" cy="65" rx="11" ry="11" ${attrs('shoulders')}/>
        <rect x="43" y="57" width="44" height="23" rx="9" ${attrs('chest')}/>
        <rect x="45" y="83" width="40" height="39" rx="10" ${attrs('core')}/>
        <!-- Arms / Wrists -->
        <rect x="14" y="80" width="16" height="62" rx="8" transform="rotate(9 22 111)" ${attrs('wrists_arms')}/>
        <rect x="100" y="80" width="16" height="62" rx="8" transform="rotate(-9 108 111)" ${attrs('wrists_arms')}/>
        <!-- Hips -->
        <rect x="38" y="124" width="54" height="21" rx="9" ${attrs('hips_glutes')}/>
        <!-- Quads -->
        <rect x="39" y="148" width="22" height="40" rx="9" ${attrs('quads')}/>
        <rect x="69" y="148" width="22" height="40" rx="9" ${attrs('quads')}/>
        <!-- Knees -->
        <ellipse cx="49" cy="197" rx="10" ry="9" ${attrs('knees')}/>
        <ellipse cx="81" cy="197" rx="10" ry="9" ${attrs('knees')}/>
        <!-- Calves / Ankles -->
        <rect x="38" y="209" width="20" height="41" rx="9" ${attrs('calves_ankles')}/>
        <rect x="72" y="209" width="20" height="41" rx="9" ${attrs('calves_ankles')}/>
      </svg>
      <div class="body-side-label">Front</div>
    </div>

    <div>
      <svg class="body-svg" viewBox="0 0 130 272" aria-label="Back soreness map">
        <g fill="${BASE_BODY}" stroke="${BODY_STROKE}" stroke-width="1.2" stroke-linejoin="round">
          <circle cx="65" cy="25" r="15.5"/>
          <path d="M58 40h14v12H58z"/>
          <path d="M40 54c9-4 41-4 50 0 7 4 9 14 8 25l-4 33 4 32c-1 7-3 12-5 16l-4 72c0 6-3 10-8 10h-4c-5 0-7-4-8-10l-4-62-4 62c-1 6-3 10-8 10h-4c-5 0-8-4-8-10l-4-72c-2-4-4-9-5-16l4-32-4-33c-1-11 1-21 8-25z"/>
          <path d="M38 57c-9 4-14 20-18 42l-6 37c-1 5 2 9 7 9s7-3 8-8l7-36 5-26"/>
          <path d="M92 57c9 4 14 20 18 42l6 37c1 5-2 9-7 9s-7-3-8-8l-7-36-5-26"/>
        </g>

        <!-- Tappable Zones: Back -->
        <rect x="55" y="39" width="20" height="14" rx="6" ${attrs('neck')}/>
        <ellipse cx="36" cy="65" rx="11" ry="11" ${attrs('shoulders')}/>
        <ellipse cx="94" cy="65" rx="11" ry="11" ${attrs('shoulders')}/>
        <rect x="44" y="55" width="42" height="33" rx="10" ${attrs('upper_back')}/>
        <rect x="45" y="91" width="40" height="31" rx="10" ${attrs('lower_back')}/>
        <rect x="14" y="80" width="16" height="62" rx="8" transform="rotate(9 22 111)" ${attrs('wrists_arms')}/>
        <rect x="100" y="80" width="16" height="62" rx="8" transform="rotate(-9 108 111)" ${attrs('wrists_arms')}/>
        <!-- Glutes / Hips -->
        <rect x="38" y="125" width="54" height="26" rx="11" ${attrs('hips_glutes')}/>
        <!-- Hamstrings -->
        <rect x="39" y="154" width="22" height="35" rx="9" ${attrs('hamstrings')}/>
        <rect x="69" y="154" width="22" height="35" rx="9" ${attrs('hamstrings')}/>
        <!-- Knees -->
        <ellipse cx="49" cy="197" rx="10" ry="9" ${attrs('knees')}/>
        <ellipse cx="81" cy="197" rx="10" ry="9" ${attrs('knees')}/>
        <!-- Calves / Ankles -->
        <rect x="38" y="209" width="20" height="41" rx="9" ${attrs('calves_ankles')}/>
        <rect x="72" y="209" width="20" height="41" rx="9" ${attrs('calves_ankles')}/>
      </svg>
      <div class="body-side-label">Back</div>
    </div>
  </div>`;
}

export function getZoneLabel(id) {
  return SORE_ZONES.find((z) => z.id === id)?.label || id;
}

export function getMuscleLabel(id) {
  return MUSCLE_LABELS[id] || id;
}

export const HEAT_COLORS = {
  openSoft: OPEN_SOFT,
  protectSoft: PROTECT_SOFT,
};

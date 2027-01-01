// High-craft minimal vector pose illustrations for every yoga & dumbbell exercise.
// Consistent proportion, warm organic sage/charcoal palette, clear joint angles,
// alignment cues, and optional dumbbells rendered cleanly in hand.

const INK = '#2A332F';
const ACCENT = '#386956';
const ACCENT_SOFT = 'rgba(56, 105, 86, 0.14)';
const DB_COLOR = '#43647E';
const MAT = '#D5CFC3';
const GUIDE = '#D16042';

function matLine(y = 148) {
  return `<line x1="28" y1="${y}" x2="232" y2="${y}" stroke="${MAT}" stroke-width="5" stroke-linecap="round"/>`;
}

function dumbbell(x, y, angle = 0) {
  return `<g transform="translate(${x},${y}) rotate(${angle})">
    <rect x="-10" y="-2.2" width="20" height="4.4" rx="2" fill="${DB_COLOR}"/>
    <rect x="-13" y="-6.5" width="5.5" height="13" rx="2.5" fill="${DB_COLOR}"/>
    <rect x="7.5" y="-6.5" width="5.5" height="13" rx="2.5" fill="${DB_COLOR}"/>
  </g>`;
}

function limb(x1, y1, x2, y2, w = 9, color = INK) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function head(cx, cy, r = 10.5) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${INK}"/>
  <circle cx="${cx - 3}" cy="${cy - 3}" r="2.2" fill="#FFFFFF" fill-opacity="0.18"/>`;
}

function arrowUp(x, y) {
  return `<g stroke="${GUIDE}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">
    <line x1="${x}" y1="${y + 12}" x2="${x}" y2="${y}"/>
    <polyline points="${x - 4},${y + 4} ${x},${y} ${x + 4},${y + 4}"/>
  </g>`;
}

function arrowArc(d) {
  return `<path d="${d}" fill="none" stroke="${GUIDE}" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round" opacity="0.85"/>`;
}

function jointDot(x, y) {
  return `<circle cx="${x}" cy="${y}" r="3.2" fill="#FFFFFF" stroke="${ACCENT}" stroke-width="2"/>`;
}

/**
 * Returns a clean SVG string illustrating how to perform a pose.
 * @param {string} poseType
 * @param {boolean} withDumbbells
 */
export function renderPoseSVG(poseType, withDumbbells = false) {
  let inner = '';

  switch (poseType) {
    case 'downdog_plank':
      inner = `
        ${matLine(148)}
        <circle cx="128" cy="88" r="46" fill="${ACCENT_SOFT}"/>
        <!-- Inverted V Downward Dog -->
        ${limb(66, 145, 118, 64, 9.5)}
        ${limb(118, 64, 150, 106, 10.5, ACCENT)}
        ${limb(150, 106, 180, 145, 8)}
        ${head(144, 114, 9.5)}
        ${arrowArc('M118,52 Q158,46 188,76')}
        ${jointDot(118, 64)}
        ${jointDot(180, 145)}
        <text x="164" y="52" font-size="9.5" font-weight="700" fill="${GUIDE}">↔ Plank Flow</text>
      `;
      break;

    case 'warrior2':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="84" r="52" fill="${ACCENT_SOFT}"/>
        <!-- Back leg straight, front leg 90° bend -->
        ${limb(72, 145, 122, 96, 9.5)}
        ${limb(122, 96, 166, 104, 9.5)}
        ${limb(166, 104, 166, 145, 9.5)}
        <!-- Torso upright -->
        ${limb(122, 96, 122, 55, 11, ACCENT)}
        <!-- Arms wide -->
        ${limb(66, 62, 178, 62, 7.5)}
        ${head(122, 40, 10)}
        ${withDumbbells ? dumbbell(64, 62, 90) + dumbbell(180, 62, 90) : ''}
        ${withDumbbells ? arrowUp(64, 34) + arrowUp(180, 34) : ''}
        ${jointDot(166, 104)}
        <line x1="68" y1="145" x2="80" y2="145" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <line x1="164" y1="145" x2="178" y2="145" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      `;
      break;

    case 'crescent_lunge':
      inner = `
        ${matLine(148)}
        <circle cx="128" cy="80" r="50" fill="${ACCENT_SOFT}"/>
        <!-- Back leg extended on toes -->
        ${limb(70, 141, 116, 100, 9)}
        <!-- Front leg bent -->
        ${limb(116, 100, 158, 104, 9.5)}
        ${limb(158, 104, 158, 145, 9.5)}
        <!-- Torso -->
        ${limb(116, 100, 118, 60, 11, ACCENT)}
        <!-- Arms overhead -->
        ${limb(118, 60, 110, 26, 7.5)}
        ${limb(118, 60, 128, 26, 7.5)}
        ${head(119, 44, 10)}
        ${withDumbbells ? dumbbell(108, 24, 0) + dumbbell(130, 24, 0) + arrowUp(146, 20) : arrowUp(140, 26)}
        ${jointDot(158, 104)}
      `;
      break;

    case 'triangle':
      inner = `
        ${matLine(148)}
        <circle cx="132" cy="86" r="50" fill="${ACCENT_SOFT}"/>
        <!-- Wide straight legs -->
        ${limb(84, 145, 128, 86, 9)}
        ${limb(172, 145, 128, 86, 9)}
        <!-- Sideways torso -->
        ${limb(128, 86, 168, 64, 10.5, ACCENT)}
        <!-- Arms vertical line -->
        ${limb(168, 64, 168, 128, 7.2)}
        ${limb(168, 64, 168, 24, 7.2)}
        ${head(176, 52, 9.5)}
        ${withDumbbells ? dumbbell(168, 130, 0) : ''}
        ${arrowArc('M152,58 Q144,44 156,30')}
        ${jointDot(128, 86)}
      `;
      break;

    case 'revolved_lunge':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="84" r="48" fill="${ACCENT_SOFT}"/>
        ${limb(74, 141, 120, 100, 9)}
        ${limb(120, 100, 162, 106, 9.5)}
        ${limb(162, 106, 162, 145, 9.5)}
        <!-- Twisted torso leaning forward -->
        ${limb(120, 100, 150, 66, 10.5, ACCENT)}
        <!-- Arms open vertically -->
        ${limb(150, 66, 136, 26, 7.2)}
        ${limb(150, 66, 162, 100, 7.2)}
        ${head(158, 54, 9.5)}
        ${arrowArc('M124,60 Q120,38 140,34')}
        ${jointDot(150, 66)}
      `;
      break;

    case 'goddess':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="82" r="52" fill="${ACCENT_SOFT}"/>
        <!-- Wide squat -->
        ${limb(84, 145, 84, 108, 9.5)}
        ${limb(84, 108, 130, 96, 9.5)}
        ${limb(176, 145, 176, 108, 9.5)}
        ${limb(176, 108, 130, 96, 9.5)}
        <!-- Torso -->
        ${limb(130, 96, 130, 56, 11.5, ACCENT)}
        <!-- Goalpost or Curl arms -->
        ${withDumbbells
          ? `${limb(121, 58, 98, 72, 7.5)}${limb(98, 72, 92, 48, 7.5)}${limb(139, 58, 162, 72, 7.5)}${limb(162, 72, 168, 48, 7.5)}${dumbbell(92, 45, 10)}${dumbbell(168, 45, -10)}`
          : `${limb(121, 58, 96, 58, 7.5)}${limb(96, 58, 96, 36, 7.5)}${limb(139, 58, 164, 58, 7.5)}${limb(164, 58, 164, 36, 7.5)}`
        }
        ${head(130, 40, 10)}
        ${jointDot(84, 108)}${jointDot(176, 108)}
      `;
      break;

    case 'power_squat':
      inner = `
        ${matLine(148)}
        <circle cx="128" cy="82" r="50" fill="${ACCENT_SOFT}"/>
        <!-- Strong squat legs -->
        ${limb(116, 145, 142, 112, 9.5)}
        ${limb(142, 112, 104, 96, 9.5)}
        <!-- Torso angled forward -->
        ${limb(104, 96, 128, 56, 11, ACCENT)}
        <!-- Arms reaching up/forward -->
        ${withDumbbells
          ? `${limb(128, 56, 174, 62, 7.5)}${dumbbell(178, 62, 90)}${arrowUp(186, 36)}`
          : `${limb(128, 56, 164, 26, 7.5)}${arrowUp(174, 26)}`
        }
        ${head(138, 42, 10)}
        ${jointDot(104, 96)}
      `;
      break;

    case 'warrior3':
      inner = `
        ${matLine(148)}
        <circle cx="132" cy="76" r="52" fill="${ACCENT_SOFT}"/>
        <!-- Standing leg -->
        ${limb(132, 145, 132, 78, 9.5)}
        <!-- Horizontal T line -->
        ${limb(64, 78, 132, 78, 9, INK)}
        ${limb(132, 78, 178, 78, 10.5, ACCENT)}
        ${withDumbbells
          ? `${limb(172, 78, 172, 116, 7)}${dumbbell(172, 120, 0)}${arrowUp(192, 66)}`
          : `${limb(178, 78, 212, 78, 7.5)}`
        }
        ${head(186, 67, 9.5)}
        <line x1="60" y1="62" x2="210" y2="62" stroke="${GUIDE}" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.6"/>
        ${jointDot(132, 78)}
      `;
      break;

    case 'side_plank':
      inner = `
        ${matLine(148)}
        <circle cx="128" cy="100" r="46" fill="${ACCENT_SOFT}"/>
        <!-- Stacked legs -->
        ${limb(66, 142, 126, 112, 9.5)}
        <!-- Torso diagonal -->
        ${limb(126, 112, 172, 86, 11, ACCENT)}
        <!-- Support arm & top arm -->
        ${limb(172, 86, 172, 145, 8)}
        ${limb(172, 86, 172, 42, 7.5)}
        ${head(184, 76, 9.5)}
        ${arrowUp(124, 76)}
        ${jointDot(172, 86)}
      `;
      break;

    case 'boat':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="96" r="48" fill="${ACCENT_SOFT}"/>
        <!-- V shape -->
        ${limb(128, 138, 180, 74, 9)}
        ${limb(128, 138, 86, 80, 11, ACCENT)}
        ${withDumbbells
          ? `${limb(92, 88, 124, 92, 7)}${dumbbell(128, 92, 20)}${arrowArc('M114,76 Q130,66 146,76')}`
          : `${limb(94, 88, 146, 88, 7.2)}`
        }
        ${head(76, 66, 9.5)}
        ${jointDot(128, 138)}
      `;
      break;

    case 'half_moon':
      inner = `
        ${matLine(148)}
        <circle cx="128" cy="84" r="52" fill="${ACCENT_SOFT}"/>
        <!-- Standing leg -->
        ${limb(138, 145, 138, 84, 9.5)}
        <!-- Back raised leg -->
        ${limb(138, 84, 76, 70, 9)}
        <!-- Torso -->
        ${limb(138, 84, 176, 84, 10.5, ACCENT)}
        <!-- Arms vertical -->
        ${limb(176, 84, 184, 145, 7)}
        ${limb(176, 84, 176, 36, 7)}
        ${head(188, 74, 9.5)}
        ${jointDot(138, 84)}
      `;
      break;

    case 'reverse_warrior':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="82" r="50" fill="${ACCENT_SOFT}"/>
        ${limb(74, 145, 122, 98, 9.5)}
        ${limb(122, 98, 166, 106, 9.5)}
        ${limb(166, 106, 166, 145, 9.5)}
        <!-- Torso sweeping back -->
        ${limb(122, 98, 100, 58, 11, ACCENT)}
        <!-- Back arm rests, front arm arches -->
        ${limb(100, 58, 82, 118, 6.8)}
        <path d="M100,58 Q112,24 148,30" fill="none" stroke="${INK}" stroke-width="7.2" stroke-linecap="round"/>
        ${head(94, 44, 9.5)}
        ${arrowArc('M114,22 Q132,14 150,22')}
      `;
      break;

    case 'side_angle':
      inner = `
        ${matLine(148)}
        <circle cx="132" cy="86" r="50" fill="${ACCENT_SOFT}"/>
        ${limb(68, 145, 122, 102, 9.5)}
        ${limb(122, 102, 166, 104, 9.5)}
        ${limb(166, 104, 166, 145, 9.5)}
        <!-- Long diagonal side body -->
        ${limb(122, 102, 166, 62, 11, ACCENT)}
        ${limb(166, 62, 168, 102, 6.8)}
        ${limb(166, 62, 202, 28, 7.2)}
        ${head(176, 52, 9.5)}
        ${jointDot(166, 104)}
      `;
      break;

    case 'pyramid':
      inner = `
        ${matLine(148)}
        <circle cx="132" cy="96" r="46" fill="${ACCENT_SOFT}"/>
        <!-- Straight staggered legs -->
        ${limb(86, 145, 124, 78, 9.5)}
        ${limb(164, 145, 124, 78, 9.5)}
        <!-- Flat hinge torso -->
        ${limb(124, 78, 174, 92, 10.5, ACCENT)}
        ${limb(174, 92, 166, 144, 6.8)}
        ${head(184, 98, 9.5)}
        ${arrowArc('M116,66 Q148,62 174,78')}
        ${jointDot(124, 78)}
      `;
      break;

    case 'wide_fold':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="92" r="48" fill="${ACCENT_SOFT}"/>
        <!-- Wide legs -->
        ${limb(78, 145, 130, 74, 9.5)}
        ${limb(182, 145, 130, 74, 9.5)}
        <!-- Folded torso + twist arm up -->
        ${limb(130, 74, 130, 118, 10.5, ACCENT)}
        ${limb(130, 118, 130, 144, 6.8)}
        ${limb(130, 102, 168, 42, 7.2)}
        ${head(130, 128, 9)}
        ${arrowArc('M152,58 Q166,46 176,34')}
      `;
      break;

    case 'dolphin':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="96" r="46" fill="${ACCENT_SOFT}"/>
        <!-- Legs up -->
        ${limb(64, 145, 122, 66, 9.5)}
        <!-- Torso down to elbows -->
        ${limb(122, 66, 166, 116, 10.5, ACCENT)}
        <!-- Forearms flat on mat -->
        ${limb(166, 116, 166, 144, 8)}
        ${limb(166, 144, 198, 144, 8)}
        ${head(158, 124, 9.5)}
        ${arrowUp(122, 34)}
        ${jointDot(166, 144)}
      `;
      break;

    case 'bridge':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="110" r="46" fill="${ACCENT_SOFT}"/>
        <!-- Shoulders on mat, hips lifted, feet planted -->
        ${head(68, 138, 9.5)}
        ${limb(84, 140, 134, 96, 11, ACCENT)}
        ${limb(134, 96, 178, 98, 9.5)}
        ${limb(178, 98, 178, 145, 9.5)}
        ${withDumbbells
          ? `${limb(92, 136, 92, 86, 7.5)}${dumbbell(92, 82, 0)}${arrowUp(112, 84)}`
          : `${limb(88, 142, 166, 142, 6.5)}${arrowUp(134, 62)}`
        }
        ${jointDot(134, 96)}
      `;
      break;

    case 'locust':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="116" r="44" fill="${ACCENT_SOFT}"/>
        <!-- Belly grounded, chest & legs lifted -->
        ${limb(64, 116, 122, 140, 9.5)}
        ${limb(122, 140, 182, 118, 11, ACCENT)}
        ${limb(170, 124, 126, 116, 6.8)}
        ${head(192, 110, 9.5)}
        ${arrowUp(64, 86)}${arrowUp(192, 78)}
      `;
      break;

    case 'lizard':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="100" r="46" fill="${ACCENT_SOFT}"/>
        <!-- Back leg low & long -->
        ${limb(58, 144, 118, 106, 9.5)}
        <!-- Front foot forward, knee bent -->
        ${limb(118, 106, 168, 100, 9.5)}
        ${limb(168, 100, 174, 145, 9.5)}
        <!-- Torso low, forearms/hands inside foot -->
        ${limb(118, 106, 160, 86, 10.5, ACCENT)}
        ${limb(160, 86, 160, 144, 7.2)}
        ${head(170, 74, 9.5)}
        ${jointDot(118, 106)}
      `;
      break;

    case 'pigeon':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="108" r="46" fill="${ACCENT_SOFT}"/>
        <!-- Back leg flat -->
        ${limb(58, 143, 126, 134, 9)}
        <!-- Front bent shin tucked -->
        ${limb(126, 134, 166, 138, 9.5)}
        ${limb(166, 138, 142, 145, 8.5)}
        <!-- Tall upright torso -->
        ${limb(126, 134, 132, 84, 11, ACCENT)}
        ${limb(132, 84, 166, 142, 6.8)}
        ${head(134, 68, 9.5)}
        ${arrowUp(112, 68)}
      `;
      break;

    case 'camel':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="94" r="48" fill="${ACCENT_SOFT}"/>
        <!-- Shins on mat -->
        ${limb(96, 144, 144, 144, 9)}
        <!-- Thighs vertical -->
        ${limb(144, 144, 144, 94, 9.5)}
        <!-- Arched back -->
        <path d="M144,94 Q138,54 102,60" fill="none" stroke="${ACCENT}" stroke-width="11" stroke-linecap="round"/>
        ${limb(106, 62, 98, 140, 6.8)}
        ${head(90, 58, 9.5)}
        ${arrowArc('M110,42 Q132,32 148,48')}
      `;
      break;

    case 'thread_needle':
      inner = `
        ${matLine(148)}
        <circle cx="132" cy="108" r="44" fill="${ACCENT_SOFT}"/>
        <!-- Knees & hips high -->
        ${limb(84, 144, 118, 144, 9)}
        ${limb(118, 144, 114, 92, 9.5)}
        <!-- Torso sloping low -->
        ${limb(114, 92, 164, 128, 10.5, ACCENT)}
        <!-- Threaded arm along mat -->
        ${limb(164, 128, 198, 142, 7.2)}
        ${limb(164, 128, 152, 84, 7)}
        ${head(176, 134, 9)}
        ${arrowArc('M180,104 Q196,112 204,132')}
      `;
      break;

    case 'seated_twist':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="96" r="48" fill="${ACCENT_SOFT}"/>
        <!-- Seated hips + crossed knee -->
        ${limb(98, 142, 146, 142, 9)}
        ${limb(126, 142, 148, 96, 9)}
        ${limb(148, 96, 166, 144, 9)}
        <!-- Upright spine -->
        ${limb(118, 140, 118, 76, 11.5, ACCENT)}
        <!-- Twisting arms -->
        ${limb(118, 86, 148, 96, 7)}
        ${limb(118, 86, 86, 140, 7)}
        ${head(118, 58, 10)}
        ${arrowArc('M94,58 Q118,36 144,58')}
      `;
      break;

    case 'forearm_plank':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="112" r="44" fill="${ACCENT_SOFT}"/>
        <!-- Straight body line on forearms -->
        ${limb(58, 142, 172, 110, 10.5, ACCENT)}
        ${limb(172, 110, 172, 143, 8)}
        ${limb(172, 143, 204, 143, 8)}
        ${head(188, 102, 9.5)}
        <line x1="60" y1="96" x2="180" y2="96" stroke="${GUIDE}" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.6"/>
        ${arrowArc('M112,118 Q122,138 134,118')}
      `;
      break;

    case 'db_rdl_row':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="86" r="48" fill="${ACCENT_SOFT}"/>
        ${limb(110, 145, 96, 86, 9.5)}
        <!-- Hinged flat back -->
        ${limb(96, 86, 160, 62, 11, ACCENT)}
        <!-- Arms hanging with DB -->
        ${limb(152, 66, 152, 116, 7.5)}
        ${dumbbell(152, 120, 0)}
        ${head(172, 54, 9.5)}
        ${arrowUp(174, 80)}
        ${jointDot(96, 86)}
      `;
      break;

    case 'db_lunge_curl':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="84" r="50" fill="${ACCENT_SOFT}"/>
        <!-- Back knee lowered -->
        ${limb(78, 142, 96, 122, 9)}
        ${limb(96, 122, 126, 98, 9)}
        <!-- Front leg -->
        ${limb(126, 98, 162, 104, 9.5)}
        ${limb(162, 104, 162, 145, 9.5)}
        <!-- Upright torso -->
        ${limb(126, 98, 126, 56, 11, ACCENT)}
        <!-- Curl arms -->
        ${limb(126, 60, 142, 86, 7.2)}
        ${limb(142, 86, 162, 64, 7.2)}
        ${dumbbell(164, 60, -15)}
        ${head(126, 40, 10)}
        ${arrowArc('M154,90 Q174,78 168,54')}
      `;
      break;

    case 'db_windmill':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="84" r="50" fill="${ACCENT_SOFT}"/>
        ${limb(92, 145, 130, 88, 9.5)}
        ${limb(168, 145, 130, 88, 9.5)}
        <!-- Side hinge -->
        ${limb(130, 88, 160, 62, 11, ACCENT)}
        <!-- Overhead DB arm -->
        ${limb(160, 62, 152, 24, 7.5)}
        ${dumbbell(152, 20, 0)}
        <!-- Reaching arm -->
        ${limb(160, 62, 168, 118, 7.2)}
        ${head(172, 52, 9.5)}
        ${jointDot(130, 88)}
      `;
      break;

    case 'db_sumo_tricep':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="82" r="50" fill="${ACCENT_SOFT}"/>
        <!-- Sumo wide squat -->
        ${limb(84, 145, 86, 112, 9.5)}
        ${limb(86, 112, 130, 100, 9.5)}
        ${limb(176, 145, 174, 112, 9.5)}
        ${limb(174, 112, 130, 100, 9.5)}
        <!-- Torso -->
        ${limb(130, 100, 130, 58, 11.5, ACCENT)}
        <!-- Overhead tricep DB -->
        ${limb(124, 58, 122, 28, 7.2)}
        ${limb(136, 58, 138, 28, 7.2)}
        ${dumbbell(130, 22, 0)}
        ${head(130, 44, 9.5)}
        ${arrowUp(156, 18)}
      `;
      break;

    case 'db_bent_row':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="88" r="48" fill="${ACCENT_SOFT}"/>
        ${limb(96, 145, 104, 114, 9.5)}
        ${limb(104, 114, 92, 86, 9.5)}
        ${limb(92, 86, 158, 66, 11, ACCENT)}
        <!-- Pulled elbow high -->
        ${limb(146, 70, 124, 52, 7.5)}
        ${limb(124, 52, 132, 86, 7.5)}
        ${dumbbell(132, 90, 0)}
        ${head(170, 58, 9.5)}
        ${arrowUp(110, 50)}
      `;
      break;

    case 'eagle_chest_open':
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="82" r="50" fill="${ACCENT_SOFT}"/>
        <!-- Standing tall -->
        ${limb(120, 145, 122, 96, 9.5)}
        ${limb(140, 145, 138, 96, 9.5)}
        ${limb(130, 96, 130, 52, 11.5, ACCENT)}
        <!-- Broad sweeping chest-open arms -->
        ${limb(126, 58, 74, 48, 7.5)}
        ${limb(134, 58, 186, 48, 7.5)}
        ${head(130, 36, 10)}
        ${arrowArc('M88,36 Q130,18 172,36')}
      `;
      break;

    default:
      inner = `
        ${matLine(148)}
        <circle cx="130" cy="86" r="48" fill="${ACCENT_SOFT}"/>
        ${limb(120, 145, 120, 92, 9.5)}
        ${limb(140, 145, 140, 92, 9.5)}
        ${limb(130, 92, 130, 50, 11, ACCENT)}
        ${limb(130, 58, 92, 34, 7.5)}
        ${limb(130, 58, 168, 34, 7.5)}
        ${head(130, 36, 10)}
      `;
  }

  return `<svg viewBox="0 0 260 166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exercise form illustration">
    ${inner}
  </svg>`;
}

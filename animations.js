/**
 * Lottie-style vector SVG animations for Juice Palace.
 * Inspired by bold-outlined dripping, pouring, bubbling, and squeezing juice animations.
 */

const JUICE_ANIMATION_THEMES = {
  'pulpy-grape': {
    backdrop: 'radial-gradient(circle at 50% 42%, #fdf6ff 0%, #f1dbfa 75%, #e3bef4 100%)',
    liquidTop: '#9c27b0',
    liquidMain: '#7b1fa2',
    liquidDeep: '#4a0072',
    foam: '#e1bee7',
    straw: '#ff5277',
    strawStripe: '#ffffff',
    dropColor: '#8e24aa',
    pulpColor: '#ce93d8',
    mode: 'squeeze-drip',
    topFruit: 'grape'
  },
  apple: {
    backdrop: 'radial-gradient(circle at 50% 42%, #fff8f0 0%, #fde8d0 75%, #f8d4b0 100%)',
    liquidTop: '#f5b041',
    liquidMain: '#e67e22',
    liquidDeep: '#b95c0c',
    foam: '#fdebd0',
    straw: '#d93829',
    strawStripe: '#ffffff',
    dropColor: '#e67e22',
    pulpColor: '#fad7a0',
    mode: 'pour-stream',
    topFruit: 'apple'
  },
  banana: {
    backdrop: 'radial-gradient(circle at 50% 42%, #fffdf2 0%, #fcf2c5 75%, #f7e49c 100%)',
    liquidTop: '#ffe57f',
    liquidMain: '#ffd54f',
    liquidDeep: '#e0a800',
    foam: '#fff9e6',
    straw: '#ff7043',
    strawStripe: '#ffffff',
    dropColor: '#ffd54f',
    pulpColor: '#fff59d',
    mode: 'creamy-swirl',
    topFruit: 'banana'
  },
  orange: {
    backdrop: 'radial-gradient(circle at 50% 42%, #fffaf0 0%, #ffe8c2 75%, #ffd28e 100%)',
    liquidTop: '#ffb300',
    liquidMain: '#ff8f00',
    liquidDeep: '#e65100',
    foam: '#ffe082',
    straw: '#ff3d57',
    strawStripe: '#ffffff',
    dropColor: '#ff9800',
    pulpColor: '#ffd54f',
    mode: 'squeeze-drip',
    topFruit: 'orange'
  },
  sapota: {
    backdrop: 'radial-gradient(circle at 50% 42%, #fdf7f2 0%, #f3e0cf 75%, #e4c3a7 100%)',
    liquidTop: '#c68b59',
    liquidMain: '#9c6644',
    liquidDeep: '#6c4228',
    foam: '#eed8c5',
    straw: '#d94a27',
    strawStripe: '#fff4e8',
    dropColor: '#a66d46',
    pulpColor: '#7f4f24',
    mode: 'squeeze-drip',
    topFruit: 'sapota'
  }
};

function renderTopFruitSvg(fruitType) {
  switch (fruitType) {
    case 'grape':
      return `
        <g transform="translate(150, 56)">
          <g class="anim-fruit-squeeze">
            <!-- Stem & leaf -->
            <path d="M-2 -34 C2 -46, 12 -46, 16 -40" stroke="#5d4037" stroke-width="4" stroke-linecap="round" fill="none"/>
            <path d="M2 -34 C-18 -44, -30 -32, -16 -20 C-8 -14, 0 -22, 2 -34 Z" fill="#4caf50" stroke="#231815" stroke-width="3"/>
            <!-- Grape cluster -->
            <circle cx="-18" cy="-14" r="11" fill="#8e24aa" stroke="#231815" stroke-width="3"/>
            <circle cx="0" cy="-16" r="11" fill="#9c27b0" stroke="#231815" stroke-width="3"/>
            <circle cx="18" cy="-14" r="11" fill="#7b1fa2" stroke="#231815" stroke-width="3"/>
            <circle cx="-10" cy="2" r="11" fill="#9c27b0" stroke="#231815" stroke-width="3"/>
            <circle cx="10" cy="2" r="11" fill="#ab47bc" stroke="#231815" stroke-width="3"/>
            <circle cx="0" cy="17" r="11" fill="#8e24aa" stroke="#231815" stroke-width="3"/>
            <!-- Highlights -->
            <circle cx="-13" cy="-18" r="2.8" fill="#e1bee7"/>
            <circle cx="6" cy="-2" r="2.8" fill="#f3e5f5"/>
            <circle cx="-3" cy="13" r="2.5" fill="#e1bee7"/>
          </g>
        </g>
      `;

    case 'apple':
      return `
        <g transform="translate(150, 36)">
          <g class="anim-pour-nozzle">
            <!-- Juicer spout / press dispenser (Agnis Design style) -->
            <rect x="-38" y="-30" width="76" height="28" rx="8" fill="#3a2822" stroke="#231815" stroke-width="3.5"/>
            <path d="M-16 -2 L16 -2 L11 14 L-11 14 Z" fill="#5b433a" stroke="#231815" stroke-width="3.5"/>
            <!-- Fresh apple garnish badge on spout -->
            <circle cx="0" cy="-16" r="9" fill="#e53935" stroke="#231815" stroke-width="2.5"/>
            <path d="M0 -25 C4 -31, 11 -30, 10 -24 C6 -22, 2 -22, 0 -25 Z" fill="#66bb6a" stroke="#231815" stroke-width="2"/>
          </g>
        </g>
      `;

    case 'banana':
      return `
        <g transform="translate(154, 54)">
          <g class="anim-fruit-squeeze">
            <!-- Curved golden banana -->
            <path d="M-38 -8 C-26 24, 18 26, 40 -4 C44 -10, 36 -18, 28 -12 C12 4, -14 2, -26 -16 C-32 -22, -42 -16, -38 -8 Z"
              fill="#ffd54f" stroke="#231815" stroke-width="3.5" stroke-linejoin="round"/>
            <path d="M35 -8 L43 -14" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
            <!-- Bobbing banana slices -->
            <g transform="translate(-14, 16)">
              <circle cx="0" cy="0" r="10" fill="#ffe082" stroke="#231815" stroke-width="2.8"/>
              <circle cx="0" cy="0" r="6" fill="#fff8e1"/>
            </g>
            <g transform="translate(14, 20)">
              <circle cx="0" cy="0" r="9" fill="#ffe082" stroke="#231815" stroke-width="2.8"/>
              <circle cx="0" cy="0" r="5" fill="#fff8e1"/>
            </g>
          </g>
        </g>
      `;

    case 'sapota':
      return `
        <g transform="translate(152, 54)">
          <g class="anim-fruit-squeeze">
            <!-- Leaf -->
            <path d="M12 -24 C28 -40, 48 -30, 34 -14 C24 -8, 16 -14, 12 -24 Z" fill="#4caf50" stroke="#231815" stroke-width="3"/>
            <!-- Halved Sapota / Chikoo -->
            <ellipse cx="0" cy="0" rx="34" ry="25" transform="rotate(-14)" fill="#8d5524" stroke="#231815" stroke-width="3.5"/>
            <ellipse cx="0" cy="0" rx="26" ry="18" transform="rotate(-14)" fill="#d69e66"/>
            <ellipse cx="-5" cy="-1" rx="6" ry="3.2" transform="rotate(-24)" fill="#231815"/>
            <ellipse cx="7" cy="4" rx="5.5" ry="3" transform="rotate(14)" fill="#231815"/>
          </g>
        </g>
      `;

    case 'orange':
    default:
      return `
        <g transform="translate(154, 54)">
          <g class="anim-fruit-squeeze">
            <!-- Half orange slice squeezing droplets (Design Circle style) -->
            <path d="M-38 10 A38 38 0 0 1 38 10 Z" transform="rotate(-14)" fill="#ff8f00" stroke="#231815" stroke-width="3.5" stroke-linejoin="round"/>
            <path d="M-30 8 A30 30 0 0 1 30 8 Z" transform="rotate(-14)" fill="#fff3cd"/>
            <path d="M-25 6 A25 25 0 0 1 25 6 Z" transform="rotate(-14)" fill="#ffa726"/>
            <g stroke="#fff3cd" stroke-width="2.5" stroke-linecap="round" transform="rotate(-14)">
              <line x1="0" y1="6" x2="0" y2="-18"/>
              <line x1="0" y1="6" x2="-17" y2="-10"/>
              <line x1="0" y1="6" x2="17" y2="-10"/>
            </g>
          </g>
        </g>
      `;
  }
}

function createAnimatedJuiceSvg(juiceId, sizeClass = 'hero-anim') {
  const t = JUICE_ANIMATION_THEMES[juiceId] || JUICE_ANIMATION_THEMES.orange;
  const clipId = `glassClip-${juiceId}-${sizeClass}-${Math.random().toString(36).slice(2, 7)}`;

  const pourOrDripMarkup =
    t.mode === 'pour-stream'
      ? `
        <!-- Continuous animated pour stream -->
        <path class="anim-pour-stream" d="M144 50 L156 50 L154 156 L146 156 Z" fill="${t.dropColor}" opacity="0.95"/>
        <ellipse class="anim-splash-ring" cx="150" cy="148" rx="18" ry="5" fill="none" stroke="${t.foam}" stroke-width="3"/>
      `
      : t.mode === 'creamy-swirl'
      ? `
        <!-- Creamy drops + swirl ribbon -->
        <path class="anim-drop anim-drop-1" d="M145 78 C145 78, 139 89, 145 94 C151 94, 151 89, 145 78 Z" fill="${t.dropColor}" stroke="#231815" stroke-width="2"/>
        <path class="anim-drop anim-drop-2" d="M162 84 C162 84, 157 93, 162 97 C167 97, 167 93, 162 84 Z" fill="${t.foam}" stroke="#231815" stroke-width="2"/>
      `
      : `
        <!-- Squeezing juice droplets falling into glass -->
        <path class="anim-drop anim-drop-1" d="M142 74 C142 74, 136 86, 142 91 C148 91, 148 86, 142 74 Z" fill="${t.dropColor}" stroke="#231815" stroke-width="2"/>
        <path class="anim-drop anim-drop-2" d="M160 80 C160 80, 155 90, 160 94 C165 94, 165 90, 160 80 Z" fill="${t.dropColor}" stroke="#231815" stroke-width="2"/>
        <ellipse class="anim-splash-ring" cx="150" cy="148" rx="16" ry="4.5" fill="none" stroke="${t.foam}" stroke-width="2.5"/>
      `;

  return `
    <div class="juice-lottie-stage ${sizeClass}" style="background: ${t.backdrop};">
      <svg class="juice-lottie-svg" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${juiceId} animated juice illustration">
        <defs>
          <clipPath id="${clipId}">
            <path d="M98 118 L202 118 L188 252 C187 259, 181 264, 174 264 L126 264 C119 264, 113 259, 112 252 Z"/>
          </clipPath>
          <linearGradient id="liq-${clipId}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${t.liquidTop}"/>
            <stop offset="55%" stop-color="${t.liquidMain}"/>
            <stop offset="100%" stop-color="${t.liquidDeep}"/>
          </linearGradient>
        </defs>

        <!-- Soft floor shadow -->
        <ellipse cx="150" cy="272" rx="64" ry="10" fill="rgba(35, 24, 21, 0.12)"/>

        <!-- Striped Straw (behind rim, tilts gently) -->
        <g class="anim-straw">
          <path d="M126 146 L108 66 L76 56" fill="none" stroke="#231815" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M126 146 L108 66 L76 56" fill="none" stroke="${t.strawStripe}" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M126 146 L108 66 L76 56" fill="none" stroke="${t.straw}" stroke-width="8.5" stroke-dasharray="10 10" stroke-linecap="round" stroke-linejoin="round"/>
        </g>

        <!-- Top squeezing fruit or pouring spout -->
        ${renderTopFruitSvg(t.topFruit)}

        <!-- Glass back fill -->
        <path d="M96 116 L204 116 L190 254 C189 262, 182 268, 174 268 L126 268 C118 268, 111 262, 110 254 Z"
          fill="rgba(255, 255, 255, 0.55)"/>

        <!-- Animated liquid & pulp/ice inside clipped glass -->
        <g clip-path="url(#${clipId})">
          <!-- Sloshing wave body -->
          <g class="anim-liquid-wave">
            <path d="M40 148 Q 75 138, 110 148 T 180 148 T 250 148 L 250 280 L 40 280 Z"
              fill="url(#liq-${clipId})"/>
            <path d="M40 148 Q 75 138, 110 148 T 180 148 T 250 148"
              fill="none" stroke="${t.foam}" stroke-width="5" stroke-linecap="round"/>
          </g>

          <!-- Bobbing ice cubes -->
          <rect class="anim-ice-1" x="116" y="162" width="24" height="24" rx="5" transform="rotate(-14 128 174)"
            fill="rgba(255,255,255,0.45)" stroke="rgba(255,255,255,0.85)" stroke-width="2"/>
          <rect class="anim-ice-2" x="156" y="170" width="22" height="22" rx="5" transform="rotate(16 167 181)"
            fill="rgba(255,255,255,0.38)" stroke="rgba(255,255,255,0.78)" stroke-width="2"/>

          <!-- Floating pulp & rising bubbles -->
          <circle class="anim-bubble anim-b1" cx="128" cy="240" r="4.5" fill="${t.pulpColor}"/>
          <circle class="anim-bubble anim-b2" cx="152" cy="248" r="3.5" fill="${t.foam}"/>
          <circle class="anim-bubble anim-b3" cx="170" cy="236" r="5" fill="${t.pulpColor}"/>
          <circle class="anim-bubble anim-b4" cx="140" cy="222" r="3" fill="${t.foam}"/>
          <circle class="anim-bubble anim-b5" cx="164" cy="214" r="4" fill="${t.pulpColor}"/>
        </g>

        <!-- Pouring stream / squeezing drops -->
        ${pourOrDripMarkup}

        <!-- Glass specular highlight & bold cartoon outline -->
        <path d="M112 132 L122 246" stroke="rgba(255,255,255,0.75)" stroke-width="5" stroke-linecap="round"/>
        <path d="M114 252 L114 254" stroke="rgba(255,255,255,0.75)" stroke-width="5" stroke-linecap="round"/>
        <path d="M96 116 L204 116 L190 254 C189 262, 182 268, 174 268 L126 268 C118 268, 111 262, 110 254 Z"
          fill="none" stroke="#231815" stroke-width="4.5" stroke-linejoin="round"/>
        <ellipse cx="150" cy="116" rx="54" ry="8" fill="rgba(255,255,255,0.35)" stroke="#231815" stroke-width="4"/>

        <!-- Sparkle stars around glass -->
        <path class="anim-sparkle-1" d="M68 148 L71 156 L79 159 L71 162 L68 170 L65 162 L57 159 L65 156 Z" fill="#ffd36b"/>
        <path class="anim-sparkle-2" d="M232 132 L234 138 L240 140 L234 142 L232 148 L230 142 L224 140 L230 138 Z" fill="#ffd36b"/>
      </svg>
    </div>
  `;
}

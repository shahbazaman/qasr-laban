import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve(process.cwd(), 'public', 'images');
fs.mkdirSync(OUT, { recursive: true });

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function makeHeroSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="1440" height="900" role="img" aria-label="Hero dessert spread placeholder">
  <defs>
    <radialGradient id="warmGlow" cx="80%" cy="28%" r="45%">
      <stop offset="0%" stop-color="#f2dcc6" stop-opacity="0.5"/>
      <stop offset="55%" stop-color="#e8f1ff" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="cupBlue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1a74f5"/>
      <stop offset="100%" stop-color="#015de6"/>
    </linearGradient>
    <linearGradient id="pistachio" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d7ebc2"/>
      <stop offset="100%" stop-color="#9cc979"/>
    </linearGradient>
    <linearGradient id="mango" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffd56b"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </linearGradient>
    <linearGradient id="cream" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#dbeafe"/>
    </linearGradient>
  </defs>
  <rect width="1440" height="900" fill="url(#warmGlow)"/>
  <!-- Soft studio shadow ellipses -->
  <ellipse cx="1060" cy="705" rx="280" ry="42" fill="#015de6" fill-opacity="0.09"/>
  <ellipse cx="1220" cy="645" rx="115" ry="20" fill="#015de6" fill-opacity="0.08"/>
  <!-- Tall pistachio shake cup -->
  <g transform="translate(860,250) rotate(-4)">
    <rect x="0" y="65" width="150" height="285" rx="24" fill="url(#cream)" stroke="#015de6" stroke-width="2.5" stroke-opacity="0.35"/>
    <path d="M12 125 C45 100, 105 148, 138 118 L138 320 C138 332, 128 340, 118 340 L32 340 C20 340, 12 332, 12 320 Z" fill="url(#pistachio)" opacity="0.9"/>
    <ellipse cx="75" cy="65" rx="78" ry="24" fill="#ffffff" stroke="#015de6" stroke-width="2" stroke-opacity="0.28"/>
    <path d="M40 60 Q75 -20 110 60 Z" fill="#f8fafc" stroke="#015de6" stroke-width="1.5" stroke-opacity="0.22"/>
    <rect x="92" y="-35" width="14" height="105" rx="7" transform="rotate(14 92 -35)" fill="#015de6"/>
    <circle cx="75" cy="225" r="34" fill="#015de6" fill-opacity="0.92"/>
    <path d="M75 203 L79 218 L94 218 L82 227 L86 242 L75 233 L64 242 L68 227 L56 218 L71 218 Z" fill="#ffffff"/>
  </g>
  <!-- Signature blue dessert jar -->
  <g transform="translate(990,410) rotate(2)">
    <rect x="0" y="20" width="210" height="215" rx="34" fill="url(#cupBlue)"/>
    <rect x="14" y="42" width="182" height="58" rx="22" fill="#e8f1ff" opacity="0.95"/>
    <ellipse cx="105" cy="20" rx="105" ry="28" fill="#ffffff" stroke="#015de6" stroke-width="2.5" stroke-opacity="0.3"/>
    <path d="M26 20 Q105 -52 184 20" fill="#fffaf0" stroke="#015de6" stroke-width="1.5" stroke-opacity="0.2"/>
    <text x="105" y="160" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="22" fill="#ffffff" letter-spacing="3">LABAN</text>
    <text x="105" y="185" text-anchor="middle" font-family="Arial, sans-serif" font-weight="600" font-size="11" fill="#dbeafe" letter-spacing="2">SIGNATURE JAR</text>
  </g>
  <!-- Mango pudding cup -->
  <g transform="translate(1175,310) rotate(8)">
    <rect x="0" y="45" width="145" height="225" rx="26" fill="url(#cream)" stroke="#015de6" stroke-width="2" stroke-opacity="0.3"/>
    <path d="M10 118 Q72 92 135 118 L135 246 Q135 262 118 262 L27 262 Q10 262 10 246 Z" fill="url(#mango)"/>
    <ellipse cx="72" cy="45" rx="72" ry="22" fill="#fff7ed" stroke="#f59e0b" stroke-width="1.5" stroke-opacity="0.45"/>
    <rect x="42" y="18" width="22" height="22" rx="6" fill="#fbbf24" transform="rotate(-12 42 18)"/>
    <rect x="74" y="12" width="24" height="24" rx="6" fill="#f59e0b" transform="rotate(15 74 12)"/>
  </g>
  <!-- Decorative starburst dots -->
  <g fill="#015de6" fill-opacity="0.16">
    <path d="M780 185 L787 205 L807 212 L787 219 L780 239 L773 219 L753 212 L773 205 Z"/>
    <path d="M1355 210 L1360 223 L1373 228 L1360 233 L1355 246 L1350 233 L1337 228 L1350 223 Z"/>
    <circle cx="825" cy="645" r="9"/>
    <circle cx="1365" cy="590" r="6"/>
  </g>
</svg>`;
}

function makeHeroMobileSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 520" width="820" height="520" role="img" aria-label="Hero dessert spread placeholder">
  <defs>
    <radialGradient id="warmGlowM" cx="50%" cy="46%" r="52%">
      <stop offset="0%" stop-color="#f2dcc6" stop-opacity="0.52"/>
      <stop offset="55%" stop-color="#e8f1ff" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="cupBlueM" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1a74f5"/>
      <stop offset="100%" stop-color="#015de6"/>
    </linearGradient>
    <linearGradient id="pistachioM" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d7ebc2"/>
      <stop offset="100%" stop-color="#9cc979"/>
    </linearGradient>
    <linearGradient id="mangoM" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffd56b"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </linearGradient>
    <linearGradient id="creamM" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#dbeafe"/>
    </linearGradient>
  </defs>
  <rect width="820" height="520" fill="url(#warmGlowM)"/>
  <ellipse cx="410" cy="458" rx="250" ry="30" fill="#015de6" fill-opacity="0.09"/>
  <g transform="translate(185,95) rotate(-5) scale(0.92)">
    <rect x="0" y="65" width="150" height="285" rx="24" fill="url(#creamM)" stroke="#015de6" stroke-width="2.5" stroke-opacity="0.35"/>
    <path d="M12 125 C45 100, 105 148, 138 118 L138 320 C138 332, 128 340, 118 340 L32 340 C20 340, 12 332, 12 320 Z" fill="url(#pistachioM)" opacity="0.9"/>
    <ellipse cx="75" cy="65" rx="78" ry="24" fill="#ffffff" stroke="#015de6" stroke-width="2" stroke-opacity="0.28"/>
    <path d="M40 60 Q75 -20 110 60 Z" fill="#f8fafc" stroke="#015de6" stroke-width="1.5" stroke-opacity="0.22"/>
    <rect x="92" y="-35" width="14" height="105" rx="7" transform="rotate(14 92 -35)" fill="#015de6"/>
    <circle cx="75" cy="225" r="34" fill="#015de6" fill-opacity="0.92"/>
    <path d="M75 203 L79 218 L94 218 L82 227 L86 242 L75 233 L64 242 L68 227 L56 218 L71 218 Z" fill="#ffffff"/>
  </g>
  <g transform="translate(310,210) rotate(2) scale(0.96)">
    <rect x="0" y="20" width="210" height="215" rx="34" fill="url(#cupBlueM)"/>
    <rect x="14" y="42" width="182" height="58" rx="22" fill="#e8f1ff" opacity="0.95"/>
    <ellipse cx="105" cy="20" rx="105" ry="28" fill="#ffffff" stroke="#015de6" stroke-width="2.5" stroke-opacity="0.3"/>
    <path d="M26 20 Q105 -52 184 20" fill="#fffaf0" stroke="#015de6" stroke-width="1.5" stroke-opacity="0.2"/>
    <text x="105" y="160" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="22" fill="#ffffff" letter-spacing="3">LABAN</text>
    <text x="105" y="185" text-anchor="middle" font-family="Arial, sans-serif" font-weight="600" font-size="11" fill="#dbeafe" letter-spacing="2">SIGNATURE JAR</text>
  </g>
  <g transform="translate(495,135) rotate(8) scale(0.92)">
    <rect x="0" y="45" width="145" height="225" rx="26" fill="url(#creamM)" stroke="#015de6" stroke-width="2" stroke-opacity="0.3"/>
    <path d="M10 118 Q72 92 135 118 L135 246 Q135 262 118 262 L27 262 Q10 262 10 246 Z" fill="url(#mangoM)"/>
    <ellipse cx="72" cy="45" rx="72" ry="22" fill="#fff7ed" stroke="#f59e0b" stroke-width="1.5" stroke-opacity="0.45"/>
    <rect x="42" y="18" width="22" height="22" rx="6" fill="#fbbf24" transform="rotate(-12 42 18)"/>
    <rect x="74" y="12" width="24" height="24" rx="6" fill="#f59e0b" transform="rotate(15 74 12)"/>
  </g>
  <g fill="#015de6" fill-opacity="0.18">
    <path d="M135 130 L141 146 L157 152 L141 158 L135 174 L129 158 L113 152 L129 146 Z"/>
    <path d="M685 115 L690 128 L703 133 L690 138 L685 151 L680 138 L667 133 L680 128 Z"/>
  </g>
</svg>`;
}

function makeStorefrontFooterSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 925" width="1440" height="925" role="img" aria-label="Flagship storefront dusk placeholder">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#015de6"/>
      <stop offset="48%" stop-color="#0b67ee"/>
      <stop offset="72%" stop-color="#0a46a8"/>
      <stop offset="100%" stop-color="#041e4d"/>
    </linearGradient>
    <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#93c5fd" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#015de6" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1440" height="925" fill="url(#sky)"/>
  <!-- Subtle glowing horizon -->
  <ellipse cx="720" cy="540" rx="760" ry="260" fill="url(#glow)"/>
  <!-- Architectural storefront silhouette -->
  <g opacity="0.26">
    <rect x="110" y="555" width="1220" height="295" rx="22" fill="#083685" stroke="#bfdbfe" stroke-width="1.5"/>
    <rect x="140" y="585" width="1160" height="62" rx="10" fill="#015de6" stroke="#ffffff" stroke-opacity="0.5"/>
    <!-- Awning stripes -->
    ${Array.from({ length: 24 }, (_, i) => `<rect x="${145 + i * 48}" y="585" width="24" height="62" fill="#ffffff" fill-opacity="0.16"/>`).join('')}
    <!-- Warm glass windows -->
    <rect x="165" y="675" width="250" height="175" rx="14" fill="#dbeafe" fill-opacity="0.14" stroke="#ffffff" stroke-opacity="0.35"/>
    <rect x="445" y="675" width="250" height="175" rx="14" fill="#dbeafe" fill-opacity="0.14" stroke="#ffffff" stroke-opacity="0.35"/>
    <rect x="745" y="675" width="250" height="175" rx="14" fill="#dbeafe" fill-opacity="0.14" stroke="#ffffff" stroke-opacity="0.35"/>
    <rect x="1025" y="675" width="250" height="175" rx="14" fill="#dbeafe" fill-opacity="0.14" stroke="#ffffff" stroke-opacity="0.35"/>
  </g>
  <!-- Bottom scrim for legible footer nav -->
  <rect x="0" y="680" width="1440" height="245" fill="url(#scrim)"/>
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#021840" stop-opacity="0"/>
      <stop offset="100%" stop-color="#011230" stop-opacity="0.72"/>
    </linearGradient>
  </defs>
  <!-- Decorative starbursts -->
  <g fill="#ffffff" fill-opacity="0.16">
    <path d="M210 215 L218 242 L245 250 L218 258 L210 285 L202 258 L175 250 L202 242 Z"/>
    <path d="M1230 165 L1236 184 L1255 190 L1236 196 L1230 215 L1224 196 L1205 190 L1224 184 Z"/>
    <circle cx="315" cy="360" r="6"/>
    <circle cx="1140" cy="325" r="8"/>
  </g>
</svg>`;
}

function makeBannerSvg(label, ratio, bgTop, bgBottom, accent) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 720" width="1600" height="720" role="img" aria-label="${esc(label)} placeholder">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bgTop}"/>
      <stop offset="100%" stop-color="${bgBottom}"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1600" height="720" fill="url(#g)"/>
  <rect width="1600" height="720" fill="url(#grid)"/>
  <circle cx="1290" cy="230" r="240" fill="${accent}" fill-opacity="0.18"/>
  <circle cx="290" cy="560" r="180" fill="${accent}" fill-opacity="0.12"/>
  <path d="M1180 180 L1194 220 L1234 234 L1194 248 L1180 288 L1166 248 L1126 234 L1166 220 Z" fill="#ffffff" fill-opacity="0.18"/>
  <rect x="1310" y="642" width="236" height="32" rx="16" fill="#ffffff" fill-opacity="0.14" stroke="#ffffff" stroke-opacity="0.3"/>
  <text x="1428" y="663" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#ffffff" letter-spacing="1.4">${esc(label.toUpperCase())} · ${esc(ratio)}</text>
</svg>`;
}

function makeProductSvg(title, category, accentA, accentB, variant = 'jar') {
  const art =
    variant === 'cake'
      ? `<g transform="translate(200,175)">
           <ellipse cx="100" cy="205" rx="108" ry="22" fill="#015de6" fill-opacity="0.1"/>
           <rect x="20" y="108" width="160" height="92" rx="16" fill="${accentA}" stroke="#015de6" stroke-opacity="0.22" stroke-width="2"/>
           <rect x="20" y="138" width="160" height="22" fill="${accentB}"/>
           <path d="M16 108 Q42 132 68 108 Q100 136 132 108 Q158 132 184 108 Q184 78 100 78 Q16 78 16 108 Z" fill="#fffaf0"/>
           <circle cx="100" cy="64" r="14" fill="${accentB}"/>
         </g>`
      : variant === 'shake'
        ? `<g transform="translate(215,135)">
             <ellipse cx="85" cy="255" rx="76" ry="18" fill="#015de6" fill-opacity="0.1"/>
             <rect x="22" y="55" width="126" height="196" rx="22" fill="#ffffff" stroke="#015de6" stroke-opacity="0.26" stroke-width="2.5"/>
             <path d="M32 108 Q85 88 138 108 L138 232 Q138 242 126 242 L44 242 Q32 242 32 232 Z" fill="${accentA}"/>
             <ellipse cx="85" cy="55" rx="64" ry="18" fill="#f8fafc" stroke="#015de6" stroke-opacity="0.22" stroke-width="2"/>
             <path d="M52 50 Q85 2 118 50 Z" fill="${accentB}" opacity="0.9"/>
             <rect x="96" y="-8" width="12" height="65" rx="6" transform="rotate(12 96 -8)" fill="#015de6"/>
             <circle cx="85" cy="175" r="24" fill="#ffffff" fill-opacity="0.88"/>
             <path d="M85 159 L88 170 L99 170 L90 177 L93 188 L85 181 L77 188 L80 177 L71 170 L82 170 Z" fill="#015de6"/>
           </g>`
        : `<g transform="translate(195,165)">
             <ellipse cx="105" cy="215" rx="95" ry="20" fill="#015de6" fill-opacity="0.1"/>
             <rect x="20" y="55" width="170" height="152" rx="34" fill="#ffffff" stroke="#015de6" stroke-opacity="0.26" stroke-width="2.5"/>
             <path d="M32 110 Q105 90 178 110 L178 180 Q178 196 160 196 L50 196 Q32 196 32 180 Z" fill="${accentA}"/>
             <rect x="32" y="138" width="146" height="24" fill="${accentB}" fill-opacity="0.85"/>
             <ellipse cx="105" cy="55" rx="86" ry="24" fill="#fffaf0" stroke="#015de6" stroke-opacity="0.22" stroke-width="2"/>
             <path d="M46 52 Q105 -2 164 52 Z" fill="#ffffff" stroke="#015de6" stroke-opacity="0.18"/>
             <circle cx="105" cy="150" r="18" fill="#015de6" fill-opacity="0.9"/>
             <path d="M105 138 L107.5 146 L116 146 L109 151 L111.5 159 L105 154 L98.5 159 L101 151 L94 146 L102.5 146 Z" fill="#ffffff"/>
           </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600" role="img" aria-label="${esc(title)} placeholder">
  <defs>
    <radialGradient id="bg" cx="50%" cy="38%" r="68%">
      <stop offset="0%" stop-color="#f0f6ff"/>
      <stop offset="100%" stop-color="#cfe2ff"/>
    </radialGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bg)"/>
  <circle cx="300" cy="295" r="205" fill="#ffffff" fill-opacity="0.45"/>
  <path d="M98 118 L105 136 L123 143 L105 150 L98 168 L91 150 L73 143 L91 136 Z" fill="#015de6" fill-opacity="0.18"/>
  <circle cx="500" cy="130" r="9" fill="#015de6" fill-opacity="0.15"/>
  ${art}
  <text x="300" y="518" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#015de6" fill-opacity="0.6" letter-spacing="2">${esc(category.toUpperCase())}</text>
  <text x="300" y="544" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="600" fill="#015de6" fill-opacity="0.48" letter-spacing="1.4">PLACEHOLDER · 1:1</text>
</svg>`;
}

function makePhotoCardSvg(label, ratio, w, h, c1, c2, badgeColor = '#015de6') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)} placeholder">
  <defs>
    <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="1.4" fill="${badgeColor}" fill-opacity="0.14"/>
    </pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#pg)"/>
  <rect width="${w}" height="${h}" fill="url(#dots)"/>
  <circle cx="${w * 0.5}" cy="${h * 0.44}" r="${Math.min(w, h) * 0.24}" fill="#ffffff" fill-opacity="0.58"/>
  <path d="M${w * 0.5} ${h * 0.44 - Math.min(w, h) * 0.11} L${w * 0.5 + 10} ${h * 0.44 - 10} L${w * 0.5 + Math.min(w, h) * 0.11} ${h * 0.44} L${w * 0.5 + 10} ${h * 0.44 + 10} L${w * 0.5} ${h * 0.44 + Math.min(w, h) * 0.11} L${w * 0.5 - 10} ${h * 0.44 + 10} L${w * 0.5 - Math.min(w, h) * 0.11} ${h * 0.44} L${w * 0.5 - 10} ${h * 0.44 - 10} Z" fill="${badgeColor}" fill-opacity="0.88"/>
  <text x="${w / 2}" y="${h * 0.77}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.max(14, Math.round(w * 0.032))}" font-weight="800" fill="${badgeColor}" letter-spacing="1.6">${esc(label.toUpperCase())}</text>
  <text x="${w / 2}" y="${h * 0.83}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.max(11, Math.round(w * 0.022))}" font-weight="600" fill="${badgeColor}" fill-opacity="0.6" letter-spacing="1.2">PHOTO PLACEHOLDER · ${esc(ratio)}</text>
</svg>`;
}

const files = [
  ['hero.svg', makeHeroSvg()],
  ['hero-mobile.svg', makeHeroMobileSvg()],
  ['cta-storefront.svg', makeStorefrontFooterSvg()],
  ['products-hero.svg', makeBannerSvg('Menu Hero', '16:7', '#015de6', '#003ea1', '#93c5fd')],
  ['stores-hero.svg', makeBannerSvg('Storefront Hero', '16:7', '#0448b5', '#015de6', '#bfdbfe')],
  ['differentiator.svg', makePhotoCardSvg('Signature Craft', '4:5', 640, 800, '#eef5ff', '#c9e0ff')],
  ['about-trio.svg', makePhotoCardSvg('Dessert Trio', '4:5', 720, 900, '#f3f8ff', '#d4e6ff')],
  ['story-mango.svg', makePhotoCardSvg('Mango Cup', '16:10', 480, 300, '#fff6df', '#ffd982', '#b45309')],
  ['story-lotus.svg', makePhotoCardSvg('Caramel Shake', '16:10', 480, 300, '#f5ece2', '#e4c9a8', '#78350f')],
  ['story-hero-pill.svg', makePhotoCardSvg('Creamy Laban', '16:10', 480, 300, '#e8f1ff', '#b8d4ff')],
  ['product-mango.svg', makeProductSvg('Mango Muhallabia', 'Mango Dessert', '#fbbf24', '#f59e0b', 'jar')],
  ['product-fazea.svg', makeProductSvg('Fazea Chocolate Cake', 'Chocolate Dessert', '#5c341e', '#3b1f10', 'cake')],
  ['product-layalee.svg', makeProductSvg('Layalee Velvet', 'Signature Dessert', '#9d174d', '#f472b6', 'jar')],
  ['product-pistachio.svg', makeProductSvg('Pistachio Cream Cup', 'Signature Dessert', '#84cc16', '#4d7c0f', 'jar')],
  ['product-lotus.svg', makeProductSvg('Biscoff Koshari', 'Koshari', '#d97706', '#fef3c7', 'jar')],
  ['product-oreo.svg', makeProductSvg('Cookies & Cream', 'Koshari', '#334155', '#94a3b8', 'jar')],
  ['product-nutella.svg', makeProductSvg('Hazelnut Crunch', 'Louah', '#7c2d12', '#c2410c', 'cake')],
  ['product-qashtutah.svg', makeProductSvg('Qashtutah Mango', 'Qashtutah', '#fcd34d', '#f59e0b', 'cake')],
  ['product-shake-pistachio.svg', makeProductSvg('Pistachio Thick Shake', 'Beverages', '#a3e635', '#65a30d', 'shake')],
  ['product-shake-lotus.svg', makeProductSvg('Caramel Thick Shake', 'Beverages', '#eab308', '#ca8a04', 'shake')],
  ['product-shake-berry.svg', makeProductSvg('Berry Velvet Shake', 'Beverages', '#ec4899', '#be185d', 'shake')],
  ['product-shake-choco.svg', makeProductSvg('Belgian Cocoa Shake', 'Beverages', '#78350f', '#451a03', 'shake')],
  ['product-kunafa.svg', makeProductSvg('Crispy Kunafa Bowl', 'New Arrivals', '#f59e0b', '#fef08a', 'jar')],
  ['product-tiramisu.svg', makeProductSvg('Espresso Tiramisu', 'Cake', '#6b4423', '#d6ccc2', 'cake')],
  ['gallery-1.svg', makePhotoCardSvg('Layered Jar Close-Up', '4:5', 640, 800, '#e8f1ff', '#bfd7ff')],
  ['gallery-2.svg', makePhotoCardSvg('Counter Service Moment', '4:5', 640, 800, '#f4f8ff', '#d6e7ff')],
  ['gallery-3.svg', makePhotoCardSvg('Sharing Dessert Box', '4:5', 640, 800, '#fff7ed', '#fed7aa', '#c2410c')],
  ['gallery-4.svg', makePhotoCardSvg('Pistachio Pour', '4:5', 640, 800, '#f0fdf4', '#bbf7d0', '#15803d')],
  ['gallery-5.svg', makePhotoCardSvg('Evening Store Glow', '4:5', 640, 800, '#eff6ff', '#93c5fd', '#0046b0')],
  ['gallery-6.svg', makePhotoCardSvg('Chilled Shake Bar', '4:5', 640, 800, '#fdf2f8', '#fbcfe8', '#9d174d')],
  ['gallery-7.svg', makePhotoCardSvg('Mango Season Special', '4:5', 640, 800, '#fefce8', '#fde68a', '#a16207')],
  ['gallery-8.svg', makePhotoCardSvg('Golden Crisp Layer', '4:5', 640, 800, '#fffbeb', '#fcd34d', '#92400e')],
  ['gallery-9.svg', makePhotoCardSvg('Weekend Crowd', '4:5', 640, 800, '#eef2ff', '#c7d2fe', '#1d4ed8')],
  ['blog-qashtutah.svg', makePhotoCardSvg('Guide: What Is Laban?', '16:10', 960, 600, '#e8f1ff', '#b8d4ff')],
  ['blog-pairing.svg', makePhotoCardSvg('Pistachio & Caramel Pairing', '16:10', 960, 600, '#f0fdf4', '#d9f99d', '#3f6212')],
];

for (const [name, content] of files) {
  fs.writeFileSync(path.join(OUT, name), content, 'utf8');
}
console.log(`Generated ${files.length} original SVG placeholders in ${OUT}`);

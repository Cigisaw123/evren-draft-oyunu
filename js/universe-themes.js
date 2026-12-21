/**
 * Universe logos (real 3D/official image badges + vector fallbacks) and background paths.
 */

const IMAGE_LOGOS = {
  'harry-potter': 'assets/logos/harry-potter.png',
  lotr: 'assets/logos/lotr.jpg',
  got: 'assets/logos/got.jpg',
  marvel: 'assets/logos/marvel.jpg',
  dc: 'assets/logos/dc.png',
  anime: 'assets/logos/anime.jpg',
  hayvanlar: 'assets/logos/hayvanlar.jpg',
  futbol: 'assets/logos/futbol.jpg',
};

const VECTOR_LOGOS = {
  yemekler: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="url(#ymBg)" stroke="#fb923c" stroke-width="2"/>
      <path d="M15 41c0-9.4 7.6-17 17-17s17 7.6 17 17H15z" fill="url(#cloche)" stroke="#ffedd5" stroke-width="1.5"/>
      <circle cx="32" cy="21" r="3.2" fill="#fed7aa"/>
      <path d="M12 44.5h40" stroke="#fdba74" stroke-width="3" stroke-linecap="round"/>
      <path d="M24 14c0 2.5-2 3.5-2 5.5M32 11c0 2.5-2 3.5-2 5.5M40 14c0 2.5-2 3.5-2 5.5" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
      <defs>
        <radialGradient id="ymBg" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 24) rotate(90) scale(36)">
          <stop stop-color="#6b270d"/><stop offset="1" stop-color="#170803"/>
        </radialGradient>
        <linearGradient id="cloche" x1="15" y1="24" x2="49" y2="41" gradientUnits="userSpaceOnUse">
          <stop stop-color="#fed7aa"/><stop offset="0.5" stop-color="#f97316"/><stop offset="1" stop-color="#9a3412"/>
        </linearGradient>
      </defs>
    </svg>`,
  tatlilar: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="url(#ttBg)" stroke="#ec4899" stroke-width="2"/>
      <path d="M18 42h28v-8c0-3-2.5-5-6-5H24c-3.5 0-6 2-6 5v8z" fill="#f472b6" stroke="#fbcfe8" stroke-width="1.5"/>
      <path d="M22 29c0-5 4.5-9 10-9s10 4 10 9" fill="#fdf2f8"/>
      <circle cx="32" cy="17" r="3.5" fill="#ef4444"/>
      <path d="M15 44.5h34" stroke="#f9a8d4" stroke-width="2.5" stroke-linecap="round"/>
      <defs>
        <radialGradient id="ttBg" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 24) rotate(90) scale(36)">
          <stop stop-color="#5c163a"/><stop offset="1" stop-color="#1a0611"/>
        </radialGradient>
      </defs>
    </svg>`,
  icecekler: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="url(#icBg)" stroke="#38bdf8" stroke-width="2"/>
      <path d="M22 22h20l-3 24H25l-3-24z" fill="rgba(56,189,248,0.28)" stroke="#7dd3fc" stroke-width="2" stroke-linejoin="round"/>
      <path d="M23.5 30h17l-1.8 14h-13.4l-1.8-14z" fill="#0284c7" opacity="0.85"/>
      <path d="M36 14l-3 14" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="42" cy="21" r="4" fill="#facc15" opacity="0.9"/>
      <defs>
        <radialGradient id="icBg" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 24) rotate(90) scale(36)">
          <stop stop-color="#0c3b54"/><stop offset="1" stop-color="#04121c"/>
        </radialGradient>
      </defs>
    </svg>`,
  kahvaltiliklar: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="url(#kvBg)" stroke="#f59e0b" stroke-width="2"/>
      <circle cx="32" cy="34" r="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <circle cx="32" cy="34" r="7" fill="#f59e0b"/>
      <circle cx="30" cy="32" r="2" fill="#fef3c7" opacity="0.8"/>
      <defs>
        <radialGradient id="kvBg" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 24) rotate(90) scale(36)">
          <stop stop-color="#543609"/><stop offset="1" stop-color="#170e02"/>
        </radialGradient>
      </defs>
    </svg>`,
  arabalar: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="url(#arBg)" stroke="#22d3ee" stroke-width="2"/>
      <circle cx="32" cy="32" r="19" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="8 4"/>
      <path d="M17 40a17 17 0 1 1 30 0" stroke="#22d3ee" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M32 36l11-11" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
      <circle cx="32" cy="36" r="4.5" fill="#f8fafc" stroke="#0284c7" stroke-width="1.5"/>
      <defs>
        <radialGradient id="arBg" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 24) rotate(90) scale(36)">
          <stop stop-color="#0e3c4d"/><stop offset="1" stop-color="#041017"/>
        </radialGradient>
      </defs>
    </svg>`,
  mitoloji: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="url(#mtBg)" stroke="#fbbf24" stroke-width="2"/>
      <path d="M32 13v39M21 19v10c0 6 4.8 10 11 10s11-4 11-10V19" stroke="url(#goldTri)" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M21 14l-3.2 5.5h6.4L21 14zM43 14l-3.2 5.5h6.4L43 14zM32 9l-3.6 6h7.2L32 9z" fill="#fef08a"/>
      <defs>
        <radialGradient id="mtBg" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 24) rotate(90) scale(36)">
          <stop stop-color="#523508"/><stop offset="1" stop-color="#140c02"/>
        </radialGradient>
        <linearGradient id="goldTri" x1="21" y1="13" x2="43" y2="52" gradientUnits="userSpaceOnUse">
          <stop stop-color="#fef08a"/><stop offset="1" stop-color="#d97706"/>
        </linearGradient>
      </defs>
    </svg>`,
  hollywood: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#1a1405" stroke="#eab308" stroke-width="2"/>
      <rect x="16" y="24" width="32" height="22" rx="3" fill="#ca8a04" stroke="#fef08a" stroke-width="1.5"/>
      <path d="M16 24l6-8h26l-6 8" stroke="#fef08a" stroke-width="2"/>
      <path d="M28 31l10 5-10 5v-10z" fill="#0f172a"/>
    </svg>`,
  yesilcam: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#290909" stroke="#ef4444" stroke-width="2"/>
      <circle cx="24" cy="24" r="7" stroke="#fca5a5" stroke-width="2.2"/>
      <circle cx="40" cy="24" r="7" stroke="#fca5a5" stroke-width="2.2"/>
      <rect x="18" y="32" width="28" height="16" rx="3" fill="#ef4444"/>
      <path d="M46 37l8-4v14l-8-4" fill="#fca5a5"/>
    </svg>`,
  oyunlar: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#11122e" stroke="#6366f1" stroke-width="2"/>
      <rect x="14" y="23" width="36" height="20" rx="10" fill="#312e81" stroke="#a5b4fc" stroke-width="2"/>
      <path d="M23 29v8M19 33h8" stroke="#e0e7ff" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="40" cy="30" r="2.2" fill="#f472b6"/>
      <circle cx="44" cy="34" r="2.2" fill="#34d399"/>
    </svg>`,
  'yerli-sarkilar': `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#2b090e" stroke="#ef4444" stroke-width="2"/>
      <path d="M26 42V20l18-4v22" stroke="#fca5a5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="22" cy="43" r="5" fill="#ef4444"/>
      <circle cx="40" cy="39" r="5" fill="#ef4444"/>
    </svg>`,
  'yabanci-sarkilar': `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#1a0d2e" stroke="#8b5cf6" stroke-width="2"/>
      <path d="M16 36v-4a16 16 0 0 1 32 0v4" stroke="#c4b5fd" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="13" y="34" width="7" height="12" rx="3" fill="#8b5cf6"/>
      <rect x="44" y="34" width="7" height="12" rx="3" fill="#8b5cf6"/>
    </svg>`,
  sarkicilar: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#2e0a1d" stroke="#ec4899" stroke-width="2"/>
      <rect x="26" y="14" width="12" height="20" rx="6" fill="#f472b6"/>
      <path d="M21 29a11 11 0 0 0 22 0M32 40v10M25 50h14" stroke="#fbcfe8" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  sanatcilar: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#2b1b06" stroke="#f59e0b" stroke-width="2"/>
      <path d="M17 21h14v13c0 5-3 9-7 10-4-1-7-5-7-10V21z" fill="#fbbf24"/>
      <path d="M33 25h14v13c0 5-3 9-7 10-4-1-7-5-7-10V25z" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.2"/>
    </svg>`,
  nba: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#2e1305" stroke="#f97316" stroke-width="2"/>
      <circle cx="32" cy="32" r="18" fill="#ea580c" stroke="#fed7aa" stroke-width="1.8"/>
      <path d="M14 32h36M32 14v36M19 19c7 6 7 20 0 26M45 19c-7 6-7 20 0 26" stroke="#431407" stroke-width="2"/>
    </svg>`,
  'super-lig': `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#2b0909" stroke="#ef4444" stroke-width="2"/>
      <path d="M22 18h20v12c0 7-4.5 12-10 14-5.5-2-10-7-10-14V18z" fill="#facc15" stroke="#fef08a" stroke-width="1.5"/>
      <path d="M32 44v6M24 50h16" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  'tatil-yerleri': `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#062833" stroke="#06b6d4" stroke-width="2"/>
      <circle cx="38" cy="22" r="7" fill="#facc15"/>
      <path d="M14 42c6-4 12-4 18 0s12 4 18 0" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
      <path d="M24 40V25M24 25c-4-2-8 0-10 3M24 25c4-3 8-2 11 1" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  'meyve-sebze': `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#0a2915" stroke="#22c55e" stroke-width="2"/>
      <path d="M32 22c-8 0-13 6-12 14 1 8 7 14 12 14s11-6 12-14c1-8-4-14-12-14z" fill="#ef4444"/>
      <path d="M32 22c0-5 4-8 8-8" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  'tarihi-liderler': `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#291f07" stroke="#eab308" stroke-width="2"/>
      <path d="M16 42l4-18 8 7 4-13 4 13 8-7 4 18H16z" fill="#eab308" stroke="#fef08a" stroke-width="1.5" stroke-linejoin="round"/>
      <rect x="16" y="45" width="32" height="4" rx="2" fill="#fde047"/>
    </svg>`,
  'yabanci-diziler': `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#1b102e" stroke="#8b5cf6" stroke-width="2"/>
      <rect x="15" y="21" width="34" height="24" rx="4" fill="#4c1d95" stroke="#c4b5fd" stroke-width="2"/>
      <path d="M27 28l11 5-11 5V28z" fill="#f8fafc"/>
      <path d="M24 14l8 7 8-7" stroke="#a78bfa" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  'turk-dizileri': `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#2e0a0d" stroke="#ef4444" stroke-width="2"/>
      <rect x="15" y="21" width="34" height="24" rx="4" fill="#991b1b" stroke="#fca5a5" stroke-width="2"/>
      <path d="M27 28l11 5-11 5V28z" fill="#f8fafc"/>
      <path d="M24 14l8 7 8-7" stroke="#f87171" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  'cizgi-filmler': `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#092936" stroke="#06b6d4" stroke-width="2"/>
      <circle cx="32" cy="32" r="15" fill="#22d3ee" stroke="#ecfeff" stroke-width="2"/>
      <circle cx="27" cy="29" r="2.2" fill="#0f172a"/>
      <circle cx="37" cy="29" r="2.2" fill="#0f172a"/>
      <path d="M26 36c2.5 3 9.5 3 12 0" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  formula1: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#2b090b" stroke="#dc2626" stroke-width="2"/>
      <path d="M14 40h28l8-8H24l-10 8z" fill="#ef4444"/>
      <path d="M22 28h18l6-6H28l-6 6z" fill="#f8fafc"/>
      <circle cx="20" cy="43" r="4" fill="#cbd5e1"/>
      <circle cx="44" cy="43" r="4" fill="#cbd5e1"/>
    </svg>`,
  'bilim-insanlari': `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#0b1e3b" stroke="#3b82f6" stroke-width="2"/>
      <ellipse cx="32" cy="32" rx="18" ry="7" transform="rotate(30 32 32)" stroke="#60a5fa" stroke-width="2"/>
      <ellipse cx="32" cy="32" rx="18" ry="7" transform="rotate(-30 32 32)" stroke="#93c5fd" stroke-width="2"/>
      <ellipse cx="32" cy="32" rx="18" ry="7" transform="rotate(90 32 32)" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="32" cy="32" r="3.5" fill="#facc15"/>
    </svg>`,
  ulkeler: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#072b20" stroke="#10b981" stroke-width="2"/>
      <circle cx="32" cy="32" r="17" fill="#047857" stroke="#6ee7b7" stroke-width="2"/>
      <ellipse cx="32" cy="32" rx="8" ry="17" stroke="#6ee7b7" stroke-width="1.5"/>
      <path d="M15 32h34M18 23h28M18 41h28" stroke="#6ee7b7" stroke-width="1.5"/>
    </svg>`,
  'evcil-hayvanlar': `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#2e1d06" stroke="#f59e0b" stroke-width="2"/>
      <circle cx="32" cy="36" r="8" fill="#fbbf24"/>
      <circle cx="22" cy="25" r="3.5" fill="#fbbf24"/>
      <circle cx="28" cy="21" r="3.5" fill="#fbbf24"/>
      <circle cx="36" cy="21" r="3.5" fill="#fbbf24"/>
      <circle cx="42" cy="25" r="3.5" fill="#fbbf24"/>
    </svg>`,
  komedyenler: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="29" fill="#2b2106" stroke="#eab308" stroke-width="2"/>
      <circle cx="32" cy="32" r="17" fill="#facc15"/>
      <path d="M23 27l4 3-4 2M41 27l-4 3 4 2" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M23 36c2 6 16 6 18 0H23z" fill="#0f172a"/>
    </svg>`,
};

export function getUniverseLogoSvg(universeId) {
  if (IMAGE_LOGOS[universeId]) {
    return `<img class="universe-logo-img" src="${IMAGE_LOGOS[universeId]}" alt="${universeId}" />`;
  }
  return VECTOR_LOGOS[universeId] || VECTOR_LOGOS.mitoloji;
}

export function getUniverseBackgroundUrl(universeId) {
  if (['tatlilar', 'icecekler', 'kahvaltiliklar', 'meyve-sebze'].includes(universeId)) {
    return 'assets/backgrounds/yemekler.jpg';
  }
  if (['hollywood', 'yesilcam', 'sanatcilar', 'yabanci-diziler', 'turk-dizileri', 'komedyenler'].includes(universeId)) {
    return 'assets/backgrounds/harry-potter.jpg';
  }
  if (['yerli-sarkilar', 'yabanci-sarkilar', 'sarkicilar', 'oyunlar', 'cizgi-filmler'].includes(universeId)) {
    return 'assets/backgrounds/anime.jpg';
  }
  if (['nba', 'super-lig'].includes(universeId)) {
    return 'assets/backgrounds/futbol.jpg';
  }
  if (universeId === 'formula1') {
    return 'assets/backgrounds/arabalar.jpg';
  }
  if (['tatil-yerleri', 'ulkeler', 'evcil-hayvanlar'].includes(universeId)) {
    return 'assets/backgrounds/hayvanlar.jpg';
  }
  if (['tarihi-liderler', 'bilim-insanlari'].includes(universeId)) {
    return 'assets/backgrounds/mitoloji.jpg';
  }
  return `assets/backgrounds/${universeId}.jpg`;
}

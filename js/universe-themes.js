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
};

export function getUniverseLogoSvg(universeId) {
  if (IMAGE_LOGOS[universeId]) {
    return `<img class="universe-logo-img" src="${IMAGE_LOGOS[universeId]}" alt="${universeId}" />`;
  }
  return VECTOR_LOGOS[universeId] || VECTOR_LOGOS.mitoloji;
}

export function getUniverseBackgroundUrl(universeId) {
  if (universeId === 'tatlilar' || universeId === 'icecekler' || universeId === 'kahvaltiliklar') {
    return 'assets/backgrounds/yemekler.jpg';
  }
  return `assets/backgrounds/${universeId}.jpg`;
}

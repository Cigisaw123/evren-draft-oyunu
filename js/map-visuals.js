/**
 * Bil ve Fethet & Kareli Defter için Tematik Harita Arka Planları ve Bölge Görselleri
 */
import { REGION_IMAGES } from './region-images.js';

export function getThemeMapBackdrop(themeId) {
  if (themeId === 'hp' || themeId === 'hp_world') return 'assets/backgrounds/harry-potter.jpg';
  if (themeId === 'lotr') return 'assets/backgrounds/lotr.jpg';
  if (themeId === 'marvel') return 'assets/backgrounds/marvel.jpg';
  if (themeId === 'got') return 'assets/backgrounds/got.jpg';
  if (themeId === 'turkey') return 'assets/backgrounds/mitoloji.jpg';
  return null;
}

export function getRegionPhotoUrl(regionName) {
  return REGION_IMAGES[regionName] || null;
}

function makeSvg(inner, stroke = '#fde68a', fill = 'rgba(253,230,138,0.22)') {
  return `<svg viewBox="0 0 80 80" class="bf-landmark-svg" aria-hidden="true">${inner.replaceAll('__S__', stroke).replaceAll('__F__', fill)}</svg>`;
}

/**
 * Bölge adına özgü gerçek fotoğrafı (veya yedek vektörel amblemi) döndürür.
 */
export function getRegionLandmarkSvg(regionName) {
  const photo = getRegionPhotoUrl(regionName);
  if (photo) {
    return `<img src="${photo}" alt="${String(regionName || '').replace(/"/g, '&quot;')}" class="bf-region-photo" loading="lazy" />`;
  }
  const n = String(regionName || '').toLowerCase();

  // Türkiye & Anadolu
  if (n.includes('kapadokya')) {
    return makeSvg(`
      <path d="M12 66 L22 38 L30 66 Z M28 66 L38 30 L48 66 Z M50 66 L58 44 L66 66 Z" fill="__F__" stroke="__S__" stroke-width="2"/>
      <circle cx="26" cy="20" r="7" fill="__F__" stroke="__S__" stroke-width="1.8"/>
      <path d="M23 27 L29 27 L27 32 L25 32 Z" fill="__S__"/>
      <circle cx="56" cy="18" r="5.5" fill="__F__" stroke="__S__" stroke-width="1.6"/>
    `);
  }
  if (n.includes('marmara') || n.includes('trakya')) {
    return makeSvg(`
      <path d="M8 54 Q40 48 72 54" stroke="__S__" stroke-width="2" fill="none"/>
      <path d="M22 52 L22 24 M58 52 L58 24 M22 26 Q40 44 58 26" stroke="__S__" stroke-width="2.2" fill="none"/>
      <path d="M10 62 Q25 58 40 62 T70 62" stroke="__S__" stroke-width="1.6" fill="none"/>
    `);
  }
  if (n.includes('karadeniz')) {
    return makeSvg(`
      <path d="M10 50 L28 24 L42 42 L56 20 L70 50 Z" fill="__F__" stroke="__S__" stroke-width="2"/>
      <path d="M10 60 Q25 54 40 60 T70 60" stroke="__S__" stroke-width="2" fill="none"/>
    `);
  }
  if (n.includes('akdeniz') || n.includes('ege') || n.includes('likya')) {
    return makeSvg(`
      <circle cx="40" cy="30" r="11" fill="__F__" stroke="__S__" stroke-width="2"/>
      <path d="M14 54 Q27 48 40 54 T66 54 M14 63 Q27 57 40 63 T66 63" stroke="__S__" stroke-width="2" fill="none"/>
    `);
  }
  if (n.includes('doğu') || n.includes('ağrı')) {
    return makeSvg(`
      <path d="M8 62 L32 22 L46 42 L56 30 L72 62 Z" fill="__F__" stroke="__S__" stroke-width="2.2"/>
      <path d="M25 34 L32 22 L38 32" stroke="#ffffff" stroke-width="2" fill="none"/>
    `);
  }
  if (n.includes('mezopotamya') || n.includes('güneydoğu') || n.includes('çukurova')) {
    return makeSvg(`
      <rect x="18" y="48" width="44" height="12" fill="__F__" stroke="__S__" stroke-width="1.8"/>
      <rect x="24" y="36" width="32" height="12" fill="__F__" stroke="__S__" stroke-width="1.8"/>
      <rect x="31" y="24" width="18" height="12" fill="__F__" stroke="__S__" stroke-width="1.8"/>
    `);
  }

  // Harry Potter / Büyücülük Dünyası
  if (n.includes('hogwarts') || n.includes('beauxbatons') || n.includes('durmstrang') || n.includes('ilvermorny') || n.includes('nurmengard')) {
    return makeSvg(`
      <path d="M16 64 L16 34 L24 20 L32 34 L32 26 L40 14 L48 26 L48 34 L56 20 L64 34 L64 64 Z" fill="__F__" stroke="__S__" stroke-width="2"/>
      <path d="M35 64 L35 48 A5 5 0 0 1 45 48 L45 64 Z" fill="__S__"/>
    `);
  }
  if (n.includes('azkaban') || n.includes('göl')) {
    return makeSvg(`
      <path d="M26 56 L32 22 L48 22 L54 56 Z" fill="__F__" stroke="__S__" stroke-width="2"/>
      <path d="M10 62 Q25 56 40 62 T70 62" stroke="__S__" stroke-width="2" fill="none"/>
    `);
  }
  if (n.includes('orman') || n.includes('kuyutorman') || n.includes('lothlórien') || n.includes('castelobruxo')) {
    return makeSvg(`
      <path d="M24 58 L34 26 L44 58 Z M40 58 L50 20 L60 58 Z M14 58 L22 34 L30 58 Z" fill="__F__" stroke="__S__" stroke-width="1.8"/>
      <circle cx="22" cy="18" r="5" fill="__F__" stroke="__S__" stroke-width="1.5"/>
    `);
  }
  if (n.includes('uagadou') || n.includes('mahoutokoro') || n.includes('koldovstoretz') || n.includes('macusa') || n.includes('bakanlık') || n.includes('diagon')) {
    return makeSvg(`
      <polygon points="40,14 47,32 66,32 51,43 57,62 40,50 23,62 29,43 14,32 33,32" fill="__F__" stroke="__S__" stroke-width="1.8"/>
    `);
  }

  // LOTR
  if (n.includes('mordor') || n.includes('angmar') || n.includes('isengard') || n.includes('titan')) {
    return makeSvg(`
      <path d="M12 64 L34 22 L46 22 L68 64 Z" fill="__F__" stroke="__S__" stroke-width="2"/>
      <ellipse cx="40" cy="18" rx="10" ry="5" fill="none" stroke="#ef4444" stroke-width="2"/>
      <ellipse cx="40" cy="18" rx="2" ry="4" fill="#ef4444"/>
    `);
  }
  if (n.includes('shire') || n.includes('kovuk')) {
    return makeSvg(`
      <path d="M14 60 Q40 20 66 60 Z" fill="__F__" stroke="__S__" stroke-width="2"/>
      <circle cx="40" cy="48" r="9" fill="__S__" opacity="0.7"/>
    `);
  }
  if (n.includes('gondor') || n.includes('rohan') || n.includes('erebor') || n.includes('moria')) {
    return makeSvg(`
      <path d="M22 62 L22 30 L30 30 L30 22 L40 22 L40 30 L50 30 L50 22 L58 22 L58 62 Z" fill="__F__" stroke="__S__" stroke-width="2"/>
    `);
  }

  // Marvel & GoT
  if (n.includes('wakanda') || n.includes('asgard') || n.includes('stark') || n.includes('sakaar') || n.includes('knowhere')) {
    return makeSvg(`
      <circle cx="40" cy="40" r="20" fill="__F__" stroke="__S__" stroke-width="2"/>
      <circle cx="40" cy="40" r="9" fill="none" stroke="__S__" stroke-width="2"/>
      <path d="M40 16 L40 26 M40 54 L40 64 M16 40 L26 40 M54 40 L64 40" stroke="__S__" stroke-width="2"/>
    `);
  }
  if (n.includes('winterfell') || n.includes('wall') || n.includes('dragonstone')) {
    return makeSvg(`
      <path d="M18 22 L62 22 L56 50 L40 64 L24 50 Z" fill="__F__" stroke="__S__" stroke-width="2"/>
      <path d="M40 28 L40 54 M28 40 L52 40" stroke="__S__" stroke-width="2"/>
    `);
  }

  // Varsayılan Harita Pusula / Kalkan Amblemi
  return makeSvg(`
    <path d="M22 20 L58 20 L54 48 L40 62 L26 48 Z" fill="__F__" stroke="__S__" stroke-width="1.8"/>
    <circle cx="40" cy="38" r="6" fill="__S__" opacity="0.65"/>
  `);
}

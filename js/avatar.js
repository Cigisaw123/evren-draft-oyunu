const FACTION_PALETTE = {
  // Harry Potter
  Gryffindor: { bg1: '#5c1218', bg2: '#2a080b', border: '#d4af37', text: '#f6d365' },
  Slytherin: { bg1: '#123d28', bg2: '#071b11', border: '#9fb8ad', text: '#c5e8d5' },
  Ravenclaw: { bg1: '#142c54', bg2: '#09152b', border: '#b88655', text: '#dbeafe' },
  Hufflepuff: { bg1: '#6b530e', bg2: '#291f05', border: '#f0c75e', text: '#fef08a' },
  Bakanlık: { bg1: '#2e244d', bg2: '#130f24', border: '#a78bfa', text: '#ede9fe' },
  Durmstrang: { bg1: '#4a1c1c', bg2: '#1c0a0a', border: '#c084fc', text: '#f5d0fe' },
  Beauxbatons: { bg1: '#1e3a5f', bg2: '#0c1b30', border: '#93c5fd', text: '#e0f2fe' },
  'Özgür Cin': { bg1: '#3b3328', bg2: '#1c1812', border: '#d6b88d', text: '#fef3c7' },
  'Ölüm Yiyenler': { bg1: '#242429', bg2: '#0c0c0e', border: '#9ca3af', text: '#e5e7eb' },

  // General faction accents
  Avengers: { bg1: '#4c1118', bg2: '#16070a', border: '#f87171', text: '#fecaca' },
  'X-Men': { bg1: '#422a08', bg2: '#181004', border: '#facc15', text: '#fef08a' },
  Kozmik: { bg1: '#261447', bg2: '#0e071c', border: '#c084fc', text: '#f3e8ff' },
  Kötüler: { bg1: '#2b132b', bg2: '#110612', border: '#e879f9', text: '#fae8ff' },
  'Justice League': { bg1: '#11294f', bg2: '#061124', border: '#60a5fa', text: '#dbeafe' },
  'Bat-Family': { bg1: '#1e222e', bg2: '#0b0d12', border: '#94a3b8', text: '#e2e8f0' },
  Stark: { bg1: '#253142', bg2: '#0f141c', border: '#93c5fd', text: '#e0f2fe' },
  Targaryen: { bg1: '#521111', bg2: '#1c0505', border: '#ef4444', text: '#fecaca' },
  Lannister: { bg1: '#593b0b', bg2: '#1f1404', border: '#fbbf24', text: '#fef3c7' },
  'Kebap & Et': { bg1: '#5c1e12', bg2: '#220905', border: '#fb923c', text: '#ffedd5' },
  Tatlı: { bg1: '#4d1f3a', bg2: '#1f0b17', border: '#f472b6', text: '#fce7f3' },
  'Dünya Mutfağı': { bg1: '#1f3b2c', bg2: '#0b1711', border: '#4ade80', text: '#dcfce7' },
  'Sokak Lezzeti': { bg1: '#4a3512', bg2: '#1c1406', border: '#facc15', text: '#fef9c3' },
  Memeliler: { bg1: '#3b2c14', bg2: '#171106', border: '#f59e0b', text: '#fef3c7' },
  Deniz: { bg1: '#0f334a', bg2: '#061521', border: '#38bdf8', text: '#e0f2fe' },
  Kuşlar: { bg1: '#1e3547', bg2: '#0b1620', border: '#7dd3fc', text: '#f0f9ff' },
  Sürüngenler: { bg1: '#183d23', bg2: '#08180d', border: '#4ade80', text: '#dcfce7' },
  'Süper Spor': { bg1: '#4f1218', bg2: '#1d0507', border: '#f87171', text: '#fee2e2' },
  'Hiper Araba': { bg1: '#12314d', bg2: '#061321', border: '#22d3ee', text: '#cffafe' },
  JDM: { bg1: '#3d142c', bg2: '#160610', border: '#f472b6', text: '#fce7f3' },
  Alman: { bg1: '#1e293b', bg2: '#0b1019', border: '#cbd5e1', text: '#f1f5f9' },
  Forvet: { bg1: '#13422b', bg2: '#071a11', border: '#34d399', text: '#d1fae5' },
  'Orta Saha': { bg1: '#153459', bg2: '#081629', border: '#60a5fa', text: '#dbeafe' },
  Defans: { bg1: '#3b2e13', bg2: '#171206', border: '#fbbf24', text: '#fef3c7' },
  Kaleci: { bg1: '#3b1c4a', bg2: '#16091d', border: '#c084fc', text: '#f3e8ff' },
  Yunan: { bg1: '#183454', bg2: '#0a1626', border: '#fbbf24', text: '#fef3c7' },
  İskandinav: { bg1: '#1e2c3d', bg2: '#0c121a', border: '#38bdf8', text: '#e0f2fe' },
  Mısır: { bg1: '#4a3610', bg2: '#1c1405', border: '#f59e0b', text: '#fef08a' },
};

function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

const FALLBACK_THEMES = [
  { bg1: '#2b2447', bg2: '#110d1f', border: '#a78bfa', text: '#ede9fe' },
  { bg1: '#18393b', bg2: '#09181a', border: '#2dd4bf', text: '#ccfbf1' },
  { bg1: '#422518', bg2: '#1a0e08', border: '#fb923c', text: '#ffedd5' },
  { bg1: '#1e304d', bg2: '#0b1321', border: '#60a5fa', text: '#dbeafe' },
  { bg1: '#3d1c2e', bg2: '#190a12', border: '#f472b6', text: '#fce7f3' },
];

function getPalette(character) {
  if (FACTION_PALETTE[character.faction]) {
    return FACTION_PALETTE[character.faction];
  }
  const idx = hashString(character.faction || character.name) % FALLBACK_THEMES.length;
  return FALLBACK_THEMES[idx];
}

function getInitials(name) {
  const cleaned = name.replace(/["'()]/g, '').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function buildFallbackSvgDataUrl(character) {
  const palette = getPalette(character);
  const centerDisplay = character.icon || getInitials(character.name);
  const fontSize = character.icon ? 64 : 44;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${palette.bg1}"/>
          <stop offset="100%" stop-color="${palette.bg2}"/>
        </linearGradient>
      </defs>
      <rect width="240" height="300" fill="url(#g)"/>
      <rect x="10" y="10" width="220" height="280" rx="14" fill="none" stroke="${palette.border}" stroke-width="2" stroke-opacity="0.7"/>
      <circle cx="120" cy="126" r="58" fill="rgba(255,255,255,0.04)" stroke="${palette.border}" stroke-width="2" stroke-opacity="0.5"/>
      <text x="120" y="${character.icon ? 148 : 142}" text-anchor="middle" font-family="Inter, Segoe UI Emoji, Apple Color Emoji, sans-serif" font-size="${fontSize}" font-weight="700" fill="${palette.text}">${centerDisplay}</text>
      <text x="120" y="232" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" letter-spacing="1.4" fill="${palette.border}">${(character.faction || '').toUpperCase()}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function getCharacterImageSrc(character) {
  return character.image || buildFallbackSvgDataUrl(character);
}

export function getFactionColor(faction) {
  return (FACTION_PALETTE[faction] && FACTION_PALETTE[faction].border) || '#eab308';
}

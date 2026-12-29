/**
 * Kareli Defter: Ülke Savaşı (2-4 Kişilik Masa / Online Strateji Oyunu)
 * Kurallar:
 * - Kareli haritada 8-12 adet farklı ebatlarda ülke oluşturulur.
 * - Her oyuncu 1 başlangıç ülkesi seçer; kalan ülkeler tarafsızdır.
 * - Sıradaki oyuncu, sınırı olan bir ülkeye X karelik savaş açar.
 * - Saldıran ve savunan (tarafsızsa Sistem/Kitap) rastgele kitap sayfası açar; birler basamağına (0-9) bakılır.
 * - Büyük olan X kareyi kazanır ve kaybedenin sınırından bitişik şekilde kendi seçer! Eşitse değişiklik olmaz.
 */

export const PLAYER_COLORS = [
  { id: 'p1', name: 'Mavi Kalem', hex: '#3b82f6', bg: 'rgba(59, 130, 246, 0.34)', border: '#60a5fa' },
  { id: 'p2', name: 'Kırmızı Kalem', hex: '#ef4444', bg: 'rgba(239, 68, 68, 0.34)', border: '#f87171' },
  { id: 'p3', name: 'Yeşil Kalem', hex: '#22c55e', bg: 'rgba(34, 197, 94, 0.34)', border: '#4ade80' },
  { id: 'p4', name: 'Mor Kalem', hex: '#a855f7', bg: 'rgba(168, 85, 247, 0.34)', border: '#c084fc' },
];

export const NEUTRAL_COLOR = {
  hex: '#94a3b8',
  bg: 'rgba(148, 163, 184, 0.16)',
  border: '#64748b',
};

export const NOTEBOOK_THEMES = [
  {
    id: 'classic',
    name: '📓 Klasik Kareli Defter',
    paperClass: 'theme-classic',
    countries: [
      'Kuzeyova', 'Demirkale', 'Güneşeli', 'Yelkenli', 'Taşköprü', 'Altınvadi',
      'Gölhisar', 'Bozkır', 'Kızıltepe', 'Zümrütbağ', 'Akdeniz', 'Karayaka',
    ],
  },
  {
    id: 'hp',
    name: '⚡ Büyücülük Britanya’sı (HP)',
    paperClass: 'theme-parchment',
    countries: [
      'Hogwarts', 'Hogsmeade', 'Sihir Bakanlığı', 'Azkaban',
      'Godric’s Hollow', 'Malfoy Malikanesi', 'Kovuk (The Burrow)', 'Grimmauld No: 12',
      'Little Hangleton', 'Diagon Yolu', 'St. Mungo', 'Yasak Orman',
    ],
  },
  {
    id: 'hp_world',
    name: '🌍 Büyücülük Dünyası (Okullar & Kaleler)',
    paperClass: 'theme-parchment',
    countries: [
      'Hogwarts (İskoçya)', 'Beauxbatons (Fransa)', 'Durmstrang (Kuzey)', 'Ilvermorny (ABD)',
      'Castelobruxo (Brezilya)', 'Uagadou (Uganda)', 'Mahoutokoro (Japonya)', 'Koldovstoretz (Rusya)',
      'Nurmengard (Avusturya)', 'MACUSA (New York)', 'Place Cachée (Paris)', 'Arnavutluk Ormanı',
    ],
  },
  {
    id: 'lotr',
    name: '💍 Orta Dünya (LOTR)',
    paperClass: 'theme-parchment',
    countries: [
      'Gondor', 'Rohan', 'Shire', 'Mordor', 'Ayrıkvadi', 'Isengard',
      'Moria', 'Lothlórien', 'Kuyutorman', 'Erebor', 'Angmar', 'Harad',
    ],
  },
  {
    id: 'marvel',
    name: '🦸 Marvel Diyarları',
    paperClass: 'theme-blueprint',
    countries: [
      'Wakanda', 'Asgard', 'Sokovia', 'Titan', 'Sakaar', 'Knowhere',
      'Xandar', 'Madripoor', 'Latveria', 'Stark Kulesi', 'Vormir', 'Kamar-Taj',
    ],
  },
  {
    id: 'got',
    name: '🐉 Westeros (GoT)',
    paperClass: 'theme-parchment',
    countries: [
      'Winterfell', 'King’s Landing', 'Dragonstone', 'Casterly Rock',
      'Highgarden', 'Dorne', 'The Wall', 'Braavos',
      'Meereen', 'Pyke', 'Riverrun', 'The Eyrie',
    ],
  },
  {
    id: 'turkey',
    name: '🇹🇷 Anadolu & Bölgeler',
    paperClass: 'theme-classic',
    countries: [
      'Marmara', 'Ege', 'İç Anadolu', 'Karadeniz', 'Akdeniz', 'Kapadokya',
      'Trakya', 'Çukurova', 'Mezopotamya', 'Doğu Anadolu', 'Güneydoğu', 'Likya',
    ],
  },
];

export function getNotebookTheme(themeId) {
  return NOTEBOOK_THEMES.find((t) => t.id === themeId) || NOTEBOOK_THEMES[0];
}

/**
 * Voronoi + hafif rastgele bozulma ile kareli defter üzerinde farklı boyutlarda ülkeler üretir.
 */
export function generateNotebookMap({ cols = 16, rows = 12, countryCount = 10, themeId = 'classic' }) {
  const theme = getNotebookTheme(themeId);
  const seeds = [];
  const usedKey = new Set();
  while (seeds.length < countryCount) {
    const r = Math.floor(Math.random() * rows);
    const c = Math.floor(Math.random() * cols);
    const key = `${r},${c}`;
    if (usedKey.has(key)) continue;
    // Seeds en az 2 birim uzaklıkta olsun ki çok minik ülkeler çıkmasın
    if (seeds.some((s) => Math.abs(s.r - r) + Math.abs(s.c - c) < 2)) continue;
    usedKey.add(key);
    seeds.push({
      id: `c${seeds.length + 1}`,
      name: theme.countries[seeds.length] || `Ülke ${seeds.length + 1}`,
      r,
      c,
      weight: 0.75 + Math.random() * 0.65, // Farklı ebatlar için ağırlık
    });
  }

  const grid = Array.from({ length: rows }, () => Array(cols).fill(null));
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      let best = seeds[0];
      let bestDist = Infinity;
      for (const s of seeds) {
        const d = (Math.hypot(s.r - r, s.c - c) + Math.random() * 0.25) * s.weight;
        if (d < bestDist) {
          bestDist = d;
          best = s;
        }
      }
      grid[r][c] = {
        r,
        c,
        regionId: best.id, // Başlangıç ülke ID'si (sınır çizgisi için)
        ownerId: best.id, // 'c1'..'cN' (tarafsız) veya 'p1'..'p4' (oyuncu)
      };
    }
  }

  return {
    cols,
    rows,
    grid,
    countries: seeds.map((s) => ({ id: s.id, name: s.name, seedR: s.r, seedC: s.c })),
  };
}

export function createNotebookState({
  players = [], // Array<{ id, name }>
  countryCount = 10,
  cols = 16,
  rows = 12,
  themeId = 'classic',
  isOnline = false,
}) {
  const map = generateNotebookMap({ cols, rows, countryCount, themeId });
  const theme = getNotebookTheme(themeId);
  return {
    themeId: theme.id,
    themeName: theme.name,
    paperClass: theme.paperClass,
    isOnline,
    phase: 'picking', // 'picking' | 'attack_select' | 'duel' | 'claim' | 'finished'
    cols: map.cols,
    rows: map.rows,
    grid: map.grid,
    countries: map.countries,
    players: players.map((p, idx) => ({
      id: p.id || `p${idx + 1}`,
      name: (p.name || '').trim() || `${idx + 1}. Oyuncu`,
      color: PLAYER_COLORS[idx % PLAYER_COLORS.length],
      startingCountryId: null,
      eliminated: false,
    })),
    turnIndex: 0,
    duel: null, // { attackerId, defenderId (pX or cX), targetCountryId, xCount, attackerPage, attackerDigit, defenderPage, defenderDigit, winnerId, loserId }
    selectedClaimCells: [], // Array<{ r, c }>
    winnerId: null,
    logs: ['Defter açıldı! Her oyuncu sırayla bir başlangıç ülkesi seçsin.'],
  };
}

export function getOwnerCellCount(state, ownerId) {
  let count = 0;
  for (let r = 0; r < state.rows; r += 1) {
    for (let c = 0; c < state.cols; c += 1) {
      if (state.grid[r][c].ownerId === ownerId) count += 1;
    }
  }
  return count;
}

export function getActivePlayer(state) {
  return state.players[state.turnIndex] || state.players[0];
}

function advanceTurn(state) {
  const total = state.players.length;
  for (let step = 1; step <= total; step += 1) {
    const nextIdx = (state.turnIndex + step) % total;
    const candidate = state.players[nextIdx];
    if (!candidate.eliminated && getOwnerCellCount(state, candidate.id) > 0) {
      state.turnIndex = nextIdx;
      return;
    }
  }
}

export function pickStartingCountry(state, playerId, countryId) {
  if (state.phase !== 'picking') return state;
  const active = getActivePlayer(state);
  if (active.id !== playerId) return state;

  // Zaten başka oyuncu tarafından alınmış mı?
  if (state.players.some((p) => p.startingCountryId === countryId)) return state;
  const country = state.countries.find((c) => c.id === countryId);
  if (!country) return state;

  active.startingCountryId = countryId;
  for (let r = 0; r < state.rows; r += 1) {
    for (let c = 0; c < state.cols; c += 1) {
      if (state.grid[r][c].ownerId === countryId) {
        state.grid[r][c].ownerId = playerId;
      }
    }
  }
  state.logs.unshift(`${active.name}, "${country.name}" ülkesini seçti.`);
  if (state.logs.length > 20) state.logs.length = 20;

  const allPicked = state.players.every((p) => p.startingCountryId !== null);
  if (allPicked) {
    state.phase = 'attack_select';
    state.turnIndex = 0;
    state.logs.unshift(`Tüm ülkeler seçildi! Savaş başlıyor — Sıra: ${state.players[0].name}.`);
  } else {
    state.turnIndex = (state.turnIndex + 1) % state.players.length;
  }
  return state;
}

/**
 * Verilen ownerId'nin ortak kenara sahip olduğu tüm komşu ownerId'leri döndürür.
 */
export function getNeighborOwners(state, ownerId) {
  const neighbors = new Set();
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  for (let r = 0; r < state.rows; r += 1) {
    for (let c = 0; c < state.cols; c += 1) {
      if (state.grid[r][c].ownerId !== ownerId) continue;
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < state.rows && nc >= 0 && nc < state.cols) {
          const other = state.grid[nr][nc].ownerId;
          if (other !== ownerId) neighbors.add(other);
        }
      }
    }
  }
  return Array.from(neighbors);
}

export function startAttack(state, playerId, targetOwnerId, xCount) {
  if (state.phase !== 'attack_select') return state;
  const active = getActivePlayer(state);
  if (active.id !== playerId) return state;

  const neighbors = getNeighborOwners(state, playerId);
  if (!neighbors.includes(targetOwnerId)) return state;

  const myCells = getOwnerCellCount(state, playerId);
  const targetCells = getOwnerCellCount(state, targetOwnerId);
  const maxAllowed = Math.max(1, Math.min(xCount, myCells, targetCells));

  state.duel = {
    attackerId: playerId,
    defenderId: targetOwnerId,
    isNeutralDefender: !targetOwnerId.startsWith('p'),
    xCount: maxAllowed,
    attackerPage: null,
    attackerDigit: null,
    defenderPage: null,
    defenderDigit: null,
    winnerId: null,
    loserId: null,
  };
  state.phase = 'duel';
  return state;
}

export function openBookPage(state, actorId) {
  if (state.phase !== 'duel' || !state.duel) return state;
  const d = state.duel;

  const randomPage = () => 10 + Math.floor(Math.random() * 490);

  if (actorId === d.attackerId && d.attackerPage === null) {
    const page = randomPage();
    d.attackerPage = page;
    d.attackerDigit = page % 10;
  } else if (
    (actorId === d.defenderId || (d.isNeutralDefender && actorId === 'neutral')) &&
    d.defenderPage === null
  ) {
    const page = randomPage();
    d.defenderPage = page;
    d.defenderDigit = page % 10;
  }

  if (d.attackerDigit !== null && d.defenderDigit !== null) {
    if (d.attackerDigit > d.defenderDigit) {
      d.winnerId = d.attackerId;
      d.loserId = d.defenderId;
      state.selectedClaimCells = [];
      state.phase = 'claim';
      state.logs.unshift(
        `📖 ${d.attackerDigit} vs ${d.defenderDigit} — Saldıran kazandı! ${d.xCount} kare seçiliyor.`
      );
    } else if (d.defenderDigit > d.attackerDigit) {
      d.winnerId = d.defenderId;
      d.loserId = d.attackerId;
      state.selectedClaimCells = [];
      state.phase = 'claim';
      state.logs.unshift(
        `📖 ${d.attackerDigit} vs ${d.defenderDigit} — Savunan kazandı! ${d.xCount} kare karşı tarafa geçiyor.`
      );
    } else {
      // Eşit -> değişiklik yok
      state.logs.unshift(`📖 ${d.attackerDigit} vs ${d.defenderDigit} — Berabere! Değişiklik yok.`);
      state.duel = null;
      state.phase = 'attack_select';
      advanceTurn(state);
    }
    if (state.logs.length > 20) state.logs.length = 20;
  }

  return state;
}

/**
 * Kazananın kaybedenden seçebileceği geçerli bitişik kareleri döndürür:
 * Kazananın kendi topraklarına VEYA zaten seçtiği karelerden birine komşu olan loserId kareleri.
 */
export function getClaimableCells(state) {
  if (state.phase !== 'claim' || !state.duel) return new Set();
  const { winnerId, loserId } = state.duel;
  const selectedSet = new Set(state.selectedClaimCells.map((x) => `${x.r},${x.c}`));
  const valid = new Set();
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  for (let r = 0; r < state.rows; r += 1) {
    for (let c = 0; c < state.cols; c += 1) {
      const cell = state.grid[r][c];
      if (cell.ownerId !== loserId) continue;
      const key = `${r},${c}`;
      if (selectedSet.has(key)) {
        valid.add(key);
        continue;
      }
      const touchesWinnerOrSelected = dirs.some(([dr, dc]) => {
        const nr = r + dr;
        const nc = c + dc;
        if (nr < 0 || nr >= state.rows || nc < 0 || nc >= state.cols) return false;
        return state.grid[nr][nc].ownerId === winnerId || selectedSet.has(`${nr},${nc}`);
      });
      if (touchesWinnerOrSelected) valid.add(key);
    }
  }
  return valid;
}

export function toggleClaimCell(state, actorId, r, c) {
  if (state.phase !== 'claim' || !state.duel) return state;
  const d = state.duel;
  const expectedActor = d.winnerId.startsWith('p') ? d.winnerId : d.attackerId;
  if (actorId !== expectedActor) return state;

  const idx = state.selectedClaimCells.findIndex((x) => x.r === r && x.c === c);
  if (idx >= 0) {
    state.selectedClaimCells.splice(idx, 1);
    return state;
  }

  if (state.selectedClaimCells.length >= d.xCount) return state;
  const claimable = getClaimableCells(state);
  if (claimable.has(`${r},${c}`)) {
    state.selectedClaimCells.push({ r, c });
  }
  return state;
}

export function confirmClaim(state, actorId) {
  if (state.phase !== 'claim' || !state.duel) return state;
  const d = state.duel;
  const expectedActor = d.winnerId.startsWith('p') ? d.winnerId : d.attackerId;
  if (actorId !== expectedActor) return state;
  if (state.selectedClaimCells.length < d.xCount) return state;

  for (const { r, c } of state.selectedClaimCells) {
    state.grid[r][c].ownerId = d.winnerId;
  }

  // Elenen oyuncu kontrolü
  state.players.forEach((p) => {
    if (!p.eliminated && getOwnerCellCount(state, p.id) === 0) {
      p.eliminated = true;
      state.logs.unshift(`💥 ${p.name} tüm topraklarını kaybetti ve elendi!`);
    }
  });

  const alivePlayers = state.players.filter((p) => !p.eliminated);
  if (alivePlayers.length <= 1) {
    state.winnerId = alivePlayers[0]?.id || d.winnerId;
    state.phase = 'finished';
    state.duel = null;
    state.selectedClaimCells = [];
    return state;
  }

  state.duel = null;
  state.selectedClaimCells = [];
  state.phase = 'attack_select';
  advanceTurn(state);
  return state;
}

import { shuffleArray } from './engine.js';
import { NOTEBOOK_THEMES, PLAYER_COLORS, generateNotebookMap } from './notebook-war.js';
import { NUMERIC_ESTIMATE_QUESTIONS, STATIC_TRIVIA_QUESTIONS } from './trivia-data.js';

/**
 * Bil ve Fethet (Conquiztador / Triviador) — 2-4 Kişilik Strateji & Bilgi Oyunu
 * Akış:
 * 1. Haritada 12 bölge oluşur; her oyuncuya 1 Kale (3 kalkanlı) atanır.
 * 2. expansion_q -> Sayısal tahmin sorusu. En yakın 1. oyuncu 2 bölge, 2. oyuncu 1 bölge seçer (tarafsız kalmayana kadar).
 * 3. battle_select -> Sıradaki oyuncu sınırı olan bir rakip bölgeye/kaleye saldırır.
 * 4. battle_mcq -> 4 şıklı düello. Biri bilirse kazanır; ikisi de aynı sonucu verirse battle_tiebreak (sayısal tahmin)!
 * 5. Kale 3 darbede düşer; kalesi düşen oyuncunun tüm toprakları fatihine geçer.
 */

export function createBilFethetState({
  players = [],
  themeId = 'turkey',
  totalBattleTurns = 8,
  isOnline = false,
}) {
  const map = generateNotebookMap({ cols: 14, rows: 10, countryCount: 12, themeId });
  const theme = NOTEBOOK_THEMES.find((t) => t.id === themeId) || NOTEBOOK_THEMES[5];

  // Bölgeleri oluştur
  const regions = map.countries.map((c) => ({
    id: c.id,
    name: c.name,
    seedR: c.seedR,
    seedC: c.seedC,
    ownerId: null, // null = tarafsız, veya 'p1'..'p4'
    isCastle: false,
    shields: 0,
  }));

  // Her oyuncuya aralıklı 1 başlangıç kalesi ata
  const shuffledRegionIdxs = shuffleArray(regions.map((_, i) => i));
  const initializedPlayers = players.map((p, idx) => {
    const regIdx = shuffledRegionIdxs[idx];
    const reg = regions[regIdx];
    const pid = p.id || `p${idx + 1}`;
    reg.ownerId = pid;
    reg.isCastle = true;
    reg.shields = 3;
    return {
      id: pid,
      name: (p.name || '').trim() || `${idx + 1}. Oyuncu`,
      color: PLAYER_COLORS[idx % PLAYER_COLORS.length],
      castleRegionId: reg.id,
      eliminated: false,
      estimate: null,
      mcqAnswer: null,
    };
  });

  // Grid'deki ownerId'leri regionId ile senkronize tutalım (grid hücresi regionId'ye bağlı)
  const numericDeck = shuffleArray(NUMERIC_ESTIMATE_QUESTIONS);
  const mcqDeck = shuffleArray(STATIC_TRIVIA_QUESTIONS);

  return {
    themeId: theme.id,
    themeName: theme.name,
    paperClass: theme.paperClass,
    isOnline,
    phase: 'expansion_q', // 'expansion_q' | 'expansion_pick' | 'battle_select' | 'battle_mcq' | 'battle_tiebreak' | 'finished'
    cols: map.cols,
    rows: map.rows,
    grid: map.grid, // each cell has regionId
    regions,
    players: initializedPlayers,
    numericDeck,
    numericIdx: 0,
    mcqDeck,
    mcqIdx: 0,
    expansionQueue: [], // Array<{ playerId, picksLeft }>
    battleTurnIndex: 0,
    battlesLeft: totalBattleTurns * Math.max(2, initializedPlayers.length),
    battle: null, // { attackerId, defenderId, targetRegionId, lastResult }
    winnerId: null,
    logs: ['Kaleler kuruldu! Tarafsız toprakları fethetmek için Tahmin Turu başlıyor.'],
  };
}

export function getRegionScore(state, playerId) {
  let pts = 0;
  for (const r of state.regions) {
    if (r.ownerId === playerId) {
      pts += r.isCastle ? 1000 : 200;
    }
  }
  return pts;
}

export function getCurrentNumericQ(state) {
  return state.numericDeck[state.numericIdx % state.numericDeck.length];
}

export function getCurrentMcqQ(state) {
  return state.mcqDeck[state.mcqIdx % state.mcqDeck.length];
}

export function getBfNeighborRegions(state, playerId) {
  const myRegionIds = new Set(state.regions.filter((r) => r.ownerId === playerId).map((r) => r.id));
  const neighborRegionIds = new Set();
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  for (let r = 0; r < state.rows; r += 1) {
    for (let c = 0; c < state.cols; c += 1) {
      const regId = state.grid[r][c].regionId;
      if (!myRegionIds.has(regId)) continue;
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < state.rows && nc >= 0 && nc < state.cols) {
          const otherRegId = state.grid[nr][nc].regionId;
          if (!myRegionIds.has(otherRegId)) {
            neighborRegionIds.add(otherRegId);
          }
        }
      }
    }
  }
  return Array.from(neighborRegionIds);
}

export function submitBfEstimate(state, playerId, value) {
  if (state.phase !== 'expansion_q' && state.phase !== 'battle_tiebreak') return state;
  const num = Number(value);
  if (!Number.isFinite(num)) return state;

  const player = state.players.find((p) => p.id === playerId);
  if (!player || player.eliminated || player.estimate !== null) return state;

  if (state.phase === 'battle_tiebreak' && state.battle) {
    if (playerId !== state.battle.attackerId && playerId !== state.battle.defenderId) return state;
  }

  player.estimate = num;

  if (state.phase === 'expansion_q') {
    const alive = state.players.filter((p) => !p.eliminated);
    if (alive.every((p) => p.estimate !== null)) {
      const q = getCurrentNumericQ(state);
      const ranked = [...alive].sort(
        (a, b) => Math.abs(a.estimate - q.answer) - Math.abs(b.estimate - q.answer)
      );
      const neutralCount = state.regions.filter((r) => r.ownerId === null).length;
      const queue = [];
      if (ranked[0] && neutralCount >= 1) {
        queue.push({ playerId: ranked[0].id, picksLeft: neutralCount >= 2 ? 2 : 1 });
      }
      if (ranked[1] && neutralCount >= 3) {
        queue.push({ playerId: ranked[1].id, picksLeft: 1 });
      }
      state.expansionQueue = queue;
      state.logs.unshift(
        `📏 Doğru cevap: ${q.answer} ${q.unit}. En yakın: ${ranked[0].name} (${ranked[0].estimate})!`
      );
      state.numericIdx += 1;
      state.players.forEach((p) => {
        p.estimate = null;
      });
      state.phase = 'expansion_pick';
    }
  } else if (state.phase === 'battle_tiebreak' && state.battle) {
    const att = state.players.find((p) => p.id === state.battle.attackerId);
    const def = state.players.find((p) => p.id === state.battle.defenderId);
    if (att.estimate !== null && def.estimate !== null) {
      const q = getCurrentNumericQ(state);
      const attDiff = Math.abs(att.estimate - q.answer);
      const defDiff = Math.abs(def.estimate - q.answer);
      const attackerWon = attDiff <= defDiff;
      state.numericIdx += 1;
      resolveBfBattleOutcome(state, attackerWon, `Uzatma (${q.answer} ${q.unit}): ${att.name}=${att.estimate}, ${def.name}=${def.estimate}`);
    }
  }

  return state;
}

export function pickBfNeutralRegion(state, playerId, regionId) {
  if (state.phase !== 'expansion_pick') return state;
  const current = state.expansionQueue[0];
  if (!current || current.playerId !== playerId) return state;

  const region = state.regions.find((r) => r.id === regionId);
  if (!region || region.ownerId !== null) return state;

  region.ownerId = playerId;
  current.picksLeft -= 1;
  const p = state.players.find((x) => x.id === playerId);
  state.logs.unshift(`🚩 ${p?.name} "${region.name}" bölgesini topraklarına kattı.`);

  if (current.picksLeft <= 0) {
    state.expansionQueue.shift();
  }

  const remainingNeutral = state.regions.filter((r) => r.ownerId === null).length;
  if (remainingNeutral === 0) {
    state.expansionQueue = [];
    state.phase = 'battle_select';
    state.battleTurnIndex = 0;
    state.logs.unshift('⚔️ Tüm topraklar paylaşıldı! Kale ve Bölge Savaşları başlıyor!');
  } else if (state.expansionQueue.length === 0) {
    state.phase = 'expansion_q';
  }
  return state;
}

export function getActiveBfPlayer(state) {
  return state.players[state.battleTurnIndex] || state.players[0];
}

function advanceBfBattleTurn(state) {
  state.battlesLeft -= 1;
  const alive = state.players.filter((p) => !p.eliminated);
  if (alive.length <= 1 || state.battlesLeft <= 0) {
    const sorted = [...alive].sort((a, b) => getRegionScore(state, b.id) - getRegionScore(state, a.id));
    state.winnerId = sorted[0]?.id || state.players[0].id;
    state.phase = 'finished';
    return;
  }

  for (let step = 1; step <= state.players.length; step += 1) {
    const nextIdx = (state.battleTurnIndex + step) % state.players.length;
    if (!state.players[nextIdx].eliminated) {
      state.battleTurnIndex = nextIdx;
      break;
    }
  }
  state.phase = 'battle_select';
}

export function startBfBattle(state, playerId, targetRegionId) {
  if (state.phase !== 'battle_select') return state;
  const active = getActiveBfPlayer(state);
  if (active.id !== playerId) return state;

  const neighbors = getBfNeighborRegions(state, playerId);
  if (!neighbors.includes(targetRegionId)) return state;

  const targetReg = state.regions.find((r) => r.id === targetRegionId);
  if (!targetReg || !targetReg.ownerId || targetReg.ownerId === playerId) return state;

  state.players.forEach((p) => {
    p.mcqAnswer = null;
    p.estimate = null;
  });

  state.battle = {
    attackerId: playerId,
    defenderId: targetReg.ownerId,
    targetRegionId,
  };
  state.phase = 'battle_mcq';
  return state;
}

export function submitBfMcqAnswer(state, playerId, optionIndex) {
  if (state.phase !== 'battle_mcq' || !state.battle) return state;
  if (playerId !== state.battle.attackerId && playerId !== state.battle.defenderId) return state;

  const player = state.players.find((p) => p.id === playerId);
  if (!player || player.mcqAnswer !== null) return state;

  player.mcqAnswer = optionIndex;

  const att = state.players.find((p) => p.id === state.battle.attackerId);
  const def = state.players.find((p) => p.id === state.battle.defenderId);

  if (att.mcqAnswer !== null && def.mcqAnswer !== null) {
    const q = getCurrentMcqQ(state);
    const attRight = att.mcqAnswer === q.correctIndex;
    const defRight = def.mcqAnswer === q.correctIndex;
    state.mcqIdx += 1;

    if (attRight && !defRight) {
      resolveBfBattleOutcome(state, true, `${att.name} soruyu tek başına bildi!`);
    } else if (!attRight && defRight) {
      resolveBfBattleOutcome(state, false, `${def.name} savunmada soruyu bildi!`);
    } else {
      // İkisi de bildi veya ikisi de bilemedi -> Uzatma Tahmin Sorusu!
      att.estimate = null;
      def.estimate = null;
      state.phase = 'battle_tiebreak';
      state.logs.unshift('⚖️ Beraberlik! Uzatma Tahmin Sorusu açılıyor...');
    }
  }
  return state;
}

function resolveBfBattleOutcome(state, attackerWon, reason) {
  const b = state.battle;
  if (!b) return;
  const reg = state.regions.find((r) => r.id === b.targetRegionId);
  const att = state.players.find((p) => p.id === b.attackerId);
  const def = state.players.find((p) => p.id === b.defenderId);

  if (attackerWon && reg) {
    if (reg.isCastle) {
      reg.shields = Math.max(0, reg.shields - 1);
      if (reg.shields === 0) {
        // Kale düştü -> tüm topraklar saldırana geçer!
        reg.isCastle = false;
        state.regions.forEach((r) => {
          if (r.ownerId === def.id) {
            r.ownerId = att.id;
            r.isCastle = false;
          }
        });
        def.eliminated = true;
        state.logs.unshift(`💥 ${att.name}, ${def.name} kalesini yıktı ve tüm topraklarını fethetti! (${reason})`);
      } else {
        state.logs.unshift(`🏰 ${att.name}, ${def.name} kalesine hasar verdi (Kalan kalkan: ${reg.shields}/3). (${reason})`);
      }
    } else {
      reg.ownerId = att.id;
      state.logs.unshift(`⚔️ ${att.name}, "${reg.name}" bölgesini ${def.name}’den fethetti! (${reason})`);
    }
  } else {
    state.logs.unshift(`🛡️ ${def.name}, "${reg?.name}" bölgesini başarıyla savundu! (${reason})`);
  }

  state.battle = null;
  state.players.forEach((p) => {
    p.mcqAnswer = null;
    p.estimate = null;
  });
  advanceBfBattleTurn(state);
}

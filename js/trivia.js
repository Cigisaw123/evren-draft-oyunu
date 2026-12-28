import { buildTriviaDeck } from './trivia-data.js';

/**
 * 2-4 Kişilik Çoklu Bilgi Yarışması (Trivia Arena) Durum Makinesi
 * 4 Konsept:
 *  - 'speed': Hız & Seri (Kahoot tarzı, seri çarpanlı)
 *  - 'wager': Bahis & Blöf (Önce kategoriyi gör, gizli bahis koy, sonra soruyu cevapla)
 *  - 'bidding': Teklif Savaşı (Soruyu cevaplama hakkını açık arttırmayla satın al!)
 *  - 'survival': Hayatta Kalma (3 Can; yanlış cevap can götürür!)
 */

export const TRIVIA_MODES = [
  {
    id: 'speed',
    name: '⚡ Hız & Seri',
    desc: 'Doğru bildikçe seri çarpanı (x1.5 / x2) kazan. En yüksek puan alır!',
  },
  {
    id: 'wager',
    name: '💰 Bahis & Blöf',
    desc: 'Soruyu görmeden önce kategorisine bakıp elindeki puandan gizlice bahis koy.',
  },
  {
    id: 'bidding',
    name: '🔨 Teklif Savaşı',
    desc: 'Soruyu cevaplama hakkını açık arttırmayla al! En yüksek teklifi veren tek başına cevaplar.',
  },
  {
    id: 'survival',
    name: '💣 Hayatta Kalma',
    desc: 'Herkes 3 canla başlar. Yanlış cevap can götürür; son kalan veya en yüksek puanlı kazanır.',
  },
];

export function createTriviaState({
  mode = 'speed',
  categoryId = 'all',
  difficulty = 'mixed',
  questionCount = 10,
  players = [], // Array<{ id, name, isHost }>
  universes = [],
  isOnline = false,
}) {
  const deck = buildTriviaDeck({ categoryId, difficulty, universes, count: questionCount });
  const startScore = mode === 'wager' || mode === 'bidding' ? 500 : 0;

  return {
    mode,
    categoryId,
    difficulty,
    isOnline,
    phase: mode === 'wager' ? 'wager' : mode === 'bidding' ? 'bidding' : 'question', // 'wager' | 'bidding' | 'question' | 'reveal' | 'finished'
    roundIndex: 0,
    roundStartedAt: Date.now(),
    deck,
    players: players.map((p, idx) => ({
      id: p.id || `p${idx + 1}`,
      name: (p.name || '').trim() || `${idx + 1}. Oyuncu`,
      score: startScore,
      streak: 0,
      lives: 3,
      eliminated: false,
      wager: null, // number | null
      bid: null, // number | null
      answerIndex: null, // number | null
      answeredAt: null,
      lastDelta: 0,
    })),
    activeBidderId: null, // used in 'bidding' mode
    highestBid: 0,
    lastSummary: '',
  };
}

export function getCurrentTriviaQuestion(state) {
  return state.deck[state.roundIndex] || null;
}

function getAlivePlayers(state) {
  return state.players.filter((p) => !p.eliminated);
}

export function submitTriviaWager(state, playerId, amount) {
  if (state.phase !== 'wager') return state;
  const player = state.players.find((p) => p.id === playerId);
  if (!player || player.eliminated || player.wager !== null) return state;

  const maxBet = Math.max(100, player.score);
  const clean = Math.max(50, Math.min(maxBet, Math.floor(Number(amount) || 100)));
  player.wager = clean;

  if (getAlivePlayers(state).every((p) => p.wager !== null)) {
    state.phase = 'question';
    state.roundStartedAt = Date.now();
  }
  return state;
}

export function submitTriviaBid(state, playerId, amount) {
  if (state.phase !== 'bidding') return state;
  const player = state.players.find((p) => p.id === playerId);
  if (!player || player.eliminated || player.bid !== null) return state;

  const maxBid = Math.max(50, player.score);
  const clean = Math.max(0, Math.min(maxBid, Math.floor(Number(amount) || 0)));
  player.bid = clean;

  const alive = getAlivePlayers(state);
  if (alive.every((p) => p.bid !== null)) {
    // Pick highest bidder (tie-breaker: highest score, then first)
    const sorted = [...alive].sort((a, b) => b.bid - a.bid || b.score - a.score);
    const winner = sorted[0];
    state.activeBidderId = winner.id;
    state.highestBid = winner.bid;
    state.phase = 'question';
    state.roundStartedAt = Date.now();
  }
  return state;
}

export function submitTriviaAnswer(state, playerId, optionIndex) {
  if (state.phase !== 'question') return state;
  const player = state.players.find((p) => p.id === playerId);
  if (!player || player.eliminated || player.answerIndex !== null) return state;
  if (state.mode === 'bidding' && state.activeBidderId !== playerId) return state;

  player.answerIndex = optionIndex;
  player.answeredAt = Date.now();

  if (state.mode === 'bidding') {
    return resolveTriviaRound(state);
  }

  const alive = getAlivePlayers(state);
  if (alive.every((p) => p.answerIndex !== null)) {
    return resolveTriviaRound(state);
  }
  return state;
}

export function resolveTriviaRound(state) {
  if (state.phase !== 'question') return state;
  const q = getCurrentTriviaQuestion(state);
  if (!q) return state;

  const correctIdx = q.correctIndex;
  const diffMult = q.difficulty === 'legend' ? 3 : q.difficulty === 'hard' ? 2 : q.difficulty === 'medium' ? 1.5 : 1;

  state.players.forEach((p) => {
    p.lastDelta = 0;
    if (p.eliminated) return;

    if (state.mode === 'bidding') {
      if (p.id !== state.activeBidderId) return;
      const isRight = p.answerIndex === correctIdx;
      if (isRight) {
        const reward = Math.round(250 * diffMult) + state.highestBid;
        p.score += reward;
        p.lastDelta = reward;
        p.streak += 1;
        state.lastSummary = `${p.name} ihaleyi kazandı ve doğru bilerek +${reward} puan aldı!`;
      } else {
        const penalty = Math.max(100, state.highestBid);
        p.score = Math.max(0, p.score - penalty);
        p.lastDelta = -penalty;
        p.streak = 0;
        state.lastSummary = `${p.name} ihaleyi aldı ama yanlış bildi (-${penalty} puan)!`;
      }
      return;
    }

    const isRight = p.answerIndex === correctIdx;
    if (state.mode === 'wager') {
      const stake = p.wager || 100;
      if (isRight) {
        p.score += stake;
        p.lastDelta = stake;
        p.streak += 1;
      } else {
        p.score = Math.max(0, p.score - stake);
        p.lastDelta = -stake;
        p.streak = 0;
      }
    } else if (state.mode === 'survival') {
      if (isRight) {
        const pts = Math.round((150 + p.streak * 50) * diffMult);
        p.score += pts;
        p.lastDelta = pts;
        p.streak += 1;
      } else {
        p.lives = Math.max(0, p.lives - 1);
        p.streak = 0;
        p.lastDelta = -1;
        if (p.lives === 0) p.eliminated = true;
      }
    } else {
      // 'speed'
      if (isRight) {
        const elapsedSec = Math.max(0, ((p.answeredAt || Date.now()) - state.roundStartedAt) / 1000);
        const speedBonus = Math.max(0, Math.round(100 - elapsedSec * 5));
        const mult = (p.streak >= 2 ? 1.5 : 1) * diffMult;
        const pts = Math.round((100 + speedBonus) * mult);
        p.score += pts;
        p.lastDelta = pts;
        p.streak += 1;
      } else {
        p.streak = 0;
      }
    }
  });

  if (state.mode !== 'bidding') {
    const winners = state.players.filter((p) => p.answerIndex === correctIdx);
    state.lastSummary =
      winners.length > 0
        ? `Doğru bilenler: ${winners.map((w) => w.name).join(', ')}`
        : 'Bu turda kimse doğru cevabı bulamadı!';
  }

  state.phase = 'reveal';
  return state;
}

export function nextTriviaRound(state) {
  if (state.phase !== 'reveal') return state;

  const alive = getAlivePlayers(state);
  const isLastRound = state.roundIndex + 1 >= state.deck.length;
  const survivalEnded = state.mode === 'survival' && alive.length <= 1;

  if (isLastRound || survivalEnded) {
    state.phase = 'finished';
    return state;
  }

  state.roundIndex += 1;
  state.activeBidderId = null;
  state.highestBid = 0;
  state.lastSummary = '';
  state.players.forEach((p) => {
    p.wager = null;
    p.bid = null;
    p.answerIndex = null;
    p.answeredAt = null;
    p.lastDelta = 0;
  });

  state.phase = state.mode === 'wager' ? 'wager' : state.mode === 'bidding' ? 'bidding' : 'question';
  state.roundStartedAt = Date.now();
  return state;
}

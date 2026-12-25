import { shuffleArray } from './engine.js';

/**
 * Pure helpers & board generator for "Ben Kimim?" (Guess Who)
 */

export function createGuessWhoBoard(universe, boardSize = 24) {
  const count = Math.min(boardSize, universe.characters.length);
  return shuffleArray(universe.characters).slice(0, count);
}

export function createGuessWhoState({ universe, boardSize, player1Name, player2Name, isOnline }) {
  const board = createGuessWhoBoard(universe, boardSize);
  return {
    phase: 'picking', // 'picking' | 'playing' | 'finished'
    isOnline,
    universe: {
      id: universe.id,
      name: universe.name,
      subtitle: universe.subtitle,
      accentColor: universe.accentColor,
    },
    boardSize: board.length,
    board,
    players: {
      1: {
        id: 1,
        name: (player1Name || '').trim() || '1. Oyuncu',
        secretId: null,
        flippedIds: [],
      },
      2: {
        id: 2,
        name: (player2Name || '').trim() || '2. Oyuncu',
        secretId: null,
        flippedIds: [],
      },
    },
    qaList: [], // Array<{ id, askerId, askerName, text, answer: null | 'Evet' | 'Hayır' }>
    winnerId: null,
    winReason: '',
    guesserId: null,
    guessedCardId: null,
  };
}

export function buildGuessWhoPublicForPlayer(state, forPlayerId) {
  const oppId = forPlayerId === 1 ? 2 : 1;
  return {
    phase: state.phase,
    isOnline: state.isOnline,
    universe: state.universe,
    boardSize: state.boardSize,
    board: state.board,
    mySecretId: state.players[forPlayerId].secretId,
    myFlippedIds: state.players[forPlayerId].flippedIds,
    oppHasPicked: Boolean(state.players[oppId].secretId),
    oppOpenCount: state.boardSize - state.players[oppId].flippedIds.length,
    players: {
      1: { id: 1, name: state.players[1].name },
      2: { id: 2, name: state.players[2].name },
    },
    // Reveal both secrets only when finished
    revealedSecrets:
      state.phase === 'finished'
        ? { 1: state.players[1].secretId, 2: state.players[2].secretId }
        : null,
    qaList: state.qaList,
    winnerId: state.winnerId,
    winReason: state.winReason,
    guesserId: state.guesserId,
    guessedCardId: state.guessedCardId,
  };
}

export function pickSecretCard(state, playerId, cardId) {
  if (state.phase !== 'picking') return state;
  if (!state.board.some((c) => c.id === cardId)) return state;
  state.players[playerId].secretId = cardId;

  if (state.players[1].secretId && state.players[2].secretId) {
    state.phase = 'playing';
  }
  return state;
}

export function toggleFlipCard(state, playerId, cardId) {
  if (state.phase !== 'playing') return state;
  const list = state.players[playerId].flippedIds;
  const idx = list.indexOf(cardId);
  if (idx >= 0) list.splice(idx, 1);
  else list.push(cardId);
  return state;
}

export function addQuestion(state, askerId, text) {
  if (state.phase !== 'playing') return state;
  const clean = String(text || '').trim();
  if (!clean) return state;
  state.qaList.unshift({
    id: `qa-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    askerId,
    askerName: state.players[askerId].name,
    text: clean.slice(0, 140),
    answer: null,
  });
  if (state.qaList.length > 30) state.qaList.length = 30;
  return state;
}

export function answerQuestion(state, responderId, qaId, answer) {
  if (state.phase !== 'playing') return state;
  const q = state.qaList.find((item) => item.id === qaId);
  if (!q || q.askerId === responderId || q.answer !== null) return state;
  q.answer = answer === 'Evet' ? 'Evet' : 'Hayır';
  return state;
}

export function makeGuess(state, guesserId, cardId) {
  if (state.phase !== 'playing') return state;
  const oppId = guesserId === 1 ? 2 : 1;
  const oppSecret = state.players[oppId].secretId;
  const guessedCard = state.board.find((c) => c.id === cardId);
  if (!guessedCard) return state;

  state.phase = 'finished';
  state.guesserId = guesserId;
  state.guessedCardId = cardId;

  if (cardId === oppSecret) {
    state.winnerId = guesserId;
    state.winReason = `${state.players[guesserId].name}, "${guessedCard.name}" tahmininde haklı çıktı!`;
  } else {
    state.winnerId = oppId;
    const actualCard = state.board.find((c) => c.id === oppSecret);
    state.winReason = `${state.players[guesserId].name} "${guessedCard.name}" dedi ama gizli kart "${actualCard?.name || '?'}" idi!`;
  }
  return state;
}

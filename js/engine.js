/**
 * Pure state machine for 2-player Blind Pool Auction Draft.
 */

export function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function createDraftState({
  universe,
  player1Name,
  player2Name,
  teamSize,
  startingBudget,
  excludedIds = [],
  includedFactions = [],
}) {
  const excludedSet = new Set(excludedIds);
  const factionSet = new Set(includedFactions);
  const availableCharacters = universe.characters.filter(
    (c) =>
      !excludedSet.has(c.id) &&
      (factionSet.size === 0 || factionSet.has(c.faction))
  );
  const poolSize = teamSize * 2;
  if (availableCharacters.length < poolSize) {
    throw new Error(
      `Seçili destede ${availableCharacters.length} kart var, ${poolSize} kart gerekiyor.`
    );
  }
  if (startingBudget < 1) {
    throw new Error('Başlangıç bütçesi en az $1 olmalı.');
  }

  const matchPool = shuffleArray(availableCharacters).slice(0, poolSize);
  const firstPlayer = Math.random() < 0.5 ? 1 : 2;

  const state = {
    phase: 'drafting', // 'drafting' | 'finished'
    universe,
    config: {
      teamSize,
      startingBudget,
      firstPlayer,
      availableDeckCount: availableCharacters.length,
      includedFactions: [...factionSet],
    },
    players: {
      1: {
        id: 1,
        name: player1Name.trim() || '1. Yarışmacı',
        budget: startingBudget,
        team: [], // Array<{ character, price }>
      },
      2: {
        id: 2,
        name: player2Name.trim() || '2. Yarışmacı',
        budget: startingBudget,
        team: [],
      },
    },
    matchPool,
    currentIndex: 0,
    auction: null,
    logs: [
      `Yazı-tura sonucu: İlk açılışı ${firstPlayer === 1 ? (player1Name.trim() || '1. Yarışmacı') : (player2Name.trim() || '2. Yarışmacı')} yapıyor.`,
    ],
  };

  initRound(state);
  return state;
}

export function getEmptySlots(state, playerId) {
  return state.config.teamSize - state.players[playerId].team.length;
}

export function getMaxBid(state, playerId) {
  if (getEmptySlots(state, playerId) <= 0) return 0;
  return state.players[playerId].budget;
}

export function getCurrentCharacter(state) {
  return state.matchPool[state.currentIndex] || null;
}

function getRoundOpener(state, roundIndex) {
  const preferred =
    roundIndex % 2 === 0
      ? state.config.firstPlayer
      : state.config.firstPlayer === 1
        ? 2
        : 1;

  if (getEmptySlots(state, preferred) > 0) return preferred;
  return preferred === 1 ? 2 : 1;
}

function initRound(state) {
  if (state.currentIndex >= state.matchPool.length) {
    state.phase = 'finished';
    state.auction = null;
    return;
  }

  let opener = getRoundOpener(state, state.currentIndex);
  let other = opener === 1 ? 2 : 1;
  const onlyOneNeeds = getEmptySlots(state, other) <= 0;

  const openerBudget = state.players[opener].budget;
  const otherBudget = state.players[other].budget;

  let opponentZeroBudget = false;
  let bothZeroBudget = false;

  if (!onlyOneNeeds) {
    if (openerBudget === 0 && otherBudget === 0) {
      bothZeroBudget = true;
    } else if (openerBudget === 0 && otherBudget > 0) {
      // Opponent has budget, so opponent controls whether to buy ($1+) or send ($0)
      opener = other;
      other = opener === 1 ? 2 : 1;
      opponentZeroBudget = true;
    } else if (otherBudget === 0 && openerBudget > 0) {
      opponentZeroBudget = true;
    }
  }

  state.auction = {
    roundOpener: opener,
    activeBidder: opener,
    highestBidder: null,
    currentBid: 0,
    passedPlayers: [],
    onlyOneNeeds,
    opponentZeroBudget,
    bothZeroBudget,
  };
}

function awardCharacter(state, winnerId, price, reasonText) {
  const character = getCurrentCharacter(state);
  const winner = state.players[winnerId];

  winner.budget = Math.max(0, winner.budget - price);
  winner.team.push({ character, price });

  state.logs.unshift(
    reasonText || `${character.name} → $${price} bedelle ${winner.name} takımına kilitlendi.`
  );
  if (state.logs.length > 8) state.logs.length = 8;

  state.currentIndex += 1;
  initRound(state);
}

export function placeBid(state, playerId, amount) {
  if (state.phase !== 'drafting' || !state.auction) return state;
  const { auction } = state;

  if (auction.activeBidder !== playerId) return state;
  const maxBid = getMaxBid(state, playerId);
  const minBid = auction.highestBidder === null ? 1 : auction.currentBid + 1;

  if (amount < minBid || amount > maxBid) return state;

  // If the other player's roster is full OR has $0 budget, they cannot outbid -> award immediately
  if (auction.onlyOneNeeds || auction.opponentZeroBudget) {
    const char = getCurrentCharacter(state);
    awardCharacter(
      state,
      playerId,
      amount,
      `${char.name} → $${amount} bedelle ${state.players[playerId].name} tarafından alındı.`
    );
    return state;
  }

  auction.highestBidder = playerId;
  auction.currentBid = amount;
  auction.passedPlayers = [];
  auction.activeBidder = playerId === 1 ? 2 : 1;
  return state;
}

export function passOrLock(state, playerId) {
  if (state.phase !== 'drafting' || !state.auction) return state;
  const { auction } = state;

  if (auction.activeBidder !== playerId) return state;

  // Case 1: There is an active bid from the opponent -> Lock character to opponent!
  if (auction.highestBidder !== null) {
    awardCharacter(state, auction.highestBidder, auction.currentBid);
    return state;
  }

  const other = playerId === 1 ? 2 : 1;
  const char = getCurrentCharacter(state);

  // Case 2: Only this player needs slots (opponent is full)
  if (auction.onlyOneNeeds) {
    const price = state.players[playerId].budget > 0 ? 1 : 0;
    awardCharacter(
      state,
      playerId,
      price,
      `${char.name} → Kalan slot için $${price} bedelle ${state.players[playerId].name} takımına eklendi.`
    );
    return state;
  }

  // Case 3: Opponent has $0 budget -> active (rich) player sends it to opponent for $0
  if (auction.opponentZeroBudget) {
    awardCharacter(
      state,
      other,
      0,
      `${char.name} → ${state.players[playerId].name} tarafından $0 ile ${state.players[other].name} takımına yönlendirildi.`
    );
    return state;
  }

  // Case 4: Both players have $0 budget -> assign for $0 to active player
  if (auction.bothZeroBudget) {
    awardCharacter(
      state,
      playerId,
      0,
      `${char.name} → Bütçeler tükendiği için $0 bedelle ${state.players[playerId].name} takımına yazıldı.`
    );
    return state;
  }

  // Case 5: Opening pass is NOT allowed when active player has budget
  return state;
}

import { shuffleArray } from './engine.js';

export const SONGPOP_PLAYLISTS = [
  { id: 'yerli_all', universeId: 'yerli-sarkilar', faction: null, name: '🇹🇷 Tüm Yerli Şarkılar' },
  { id: 'yerli_Pop', universeId: 'yerli-sarkilar', faction: 'Pop', name: '🎤 Türkçe Pop' },
  { id: 'yerli_Rock & Anadolu Rock', universeId: 'yerli-sarkilar', faction: 'Rock & Anadolu Rock', name: '🎸 Anadolu & Türkçe Rock' },
  { id: 'yerli_Alternatif', universeId: 'yerli-sarkilar', faction: 'Alternatif', name: '🌙 Türkçe Alternatif' },
  { id: 'yerli_Rap', universeId: 'yerli-sarkilar', faction: 'Rap', name: '🧢 Türkçe Rap' },
  { id: 'yerli_Arabesk', universeId: 'yerli-sarkilar', faction: 'Arabesk', name: '🎻 Arabesk' },
  { id: 'yerli_TSM', universeId: 'yerli-sarkilar', faction: 'TSM', name: '🎼 Türk Sanat Müziği' },
  { id: 'yerli_THM', universeId: 'yerli-sarkilar', faction: 'THM', name: '🪕 Türk Halk Müziği' },
  { id: 'yabanci_all', universeId: 'yabanci-sarkilar', faction: null, name: '🌍 Tüm Yabancı Hitler' },
  { id: 'yabanci_Pop', universeId: 'yabanci-sarkilar', faction: 'Pop', name: '🎧 Global Pop' },
  { id: 'yabanci_Rock', universeId: 'yabanci-sarkilar', faction: 'Rock', name: '🤘 Global Rock' },
  { id: 'yabanci_Hip-Hop', universeId: 'yabanci-sarkilar', faction: 'Hip-Hop', name: '🔥 Global Hip-Hop' },
  { id: 'yabanci_R&B / Soul', universeId: 'yabanci-sarkilar', faction: 'R&B / Soul', name: '💜 R&B & Soul' },
  { id: 'yabanci_Elektronik & Dance', universeId: 'yabanci-sarkilar', faction: 'Elektronik & Dance', name: '⚡ Elektronik & Dance' },
];

export function parseArtistAndTrack(fullName) {
  const parts = String(fullName || '').split('—');
  if (parts.length >= 2) {
    return {
      artistName: parts[0].trim(),
      trackName: parts.slice(1).join('—').trim(),
    };
  }
  return { artistName: 'Sanatçı', trackName: String(fullName || '').trim() };
}

export function buildSongPopRounds({
  playlistId = 'yerli_all',
  questionType = 'mixed', // 'song' | 'artist' | 'mixed'
  roundCount = 8,
  yerliUniverse,
  yabanciUniverse,
}) {
  const pl = SONGPOP_PLAYLISTS.find((p) => p.id === playlistId) || SONGPOP_PLAYLISTS[0];
  const universe = pl.universeId === 'yabanci-sarkilar' ? yabanciUniverse : yerliUniverse;
  if (!universe) return [];

  let pool = pl.faction
    ? universe.characters.filter((c) => c.faction === pl.faction)
    : universe.characters;

  if (pool.length < 8) pool = universe.characters;

  // Önizleme URL'si hazır olanları öne al
  const withPreview = shuffleArray(pool.filter((c) => Boolean(c.previewUrl)));
  const withoutPreview = shuffleArray(pool.filter((c) => !c.previewUrl));
  const ordered = [...withPreview, ...withoutPreview];

  const rounds = [];
  const usedIds = new Set();

  for (let i = 0; i < ordered.length && rounds.length < roundCount; i += 1) {
    const target = ordered[i];
    if (usedIds.has(target.id)) continue;
    usedIds.add(target.id);

    const { artistName, trackName } = parseArtistAndTrack(target.name);
    const askArtist = questionType === 'artist' || (questionType === 'mixed' && rounds.length % 2 === 1);

    const distractors = [];
    const seenOpt = new Set([askArtist ? artistName.toLowerCase() : trackName.toLowerCase()]);
    for (const cand of shuffleArray(pool)) {
      if (distractors.length >= 3) break;
      const parsed = parseArtistAndTrack(cand.name);
      const val = askArtist ? parsed.artistName : parsed.trackName;
      const key = val.toLowerCase();
      if (!val || seenOpt.has(key)) continue;
      seenOpt.add(key);
      distractors.push(val);
    }

    if (distractors.length < 3) continue;

    const correctVal = askArtist ? artistName : trackName;
    const options = shuffleArray([correctVal, ...distractors]);
    const correctIndex = options.indexOf(correctVal);

    rounds.push({
      id: target.id,
      fullName: target.name,
      artistName,
      trackName,
      faction: target.faction,
      title: target.title || '',
      image: target.image,
      previewUrl: target.previewUrl || null,
      countryCode: pl.universeId === 'yabanci-sarkilar' ? 'US' : 'TR',
      prompt: askArtist ? 'Bu şarkıyı hangi sanatçı / grup söylüyor?' : 'Çalan şarkının adı nedir?',
      options,
      correctIndex,
    });
  }

  return rounds;
}

export function createSongPopState({
  playlistId = 'yerli_all',
  questionType = 'mixed',
  roundCount = 8,
  players = [],
  yerliUniverse,
  yabanciUniverse,
  isOnline = false,
}) {
  const pl = SONGPOP_PLAYLISTS.find((p) => p.id === playlistId) || SONGPOP_PLAYLISTS[0];
  // Aynı cihazda (isOnline=false) kopya çekilmemesi için her oyuncuya her turda FARKLI şarkı üretilir!
  const totalRoundsNeeded = isOnline ? roundCount : roundCount * Math.max(2, players.length);
  const rounds = buildSongPopRounds({
    playlistId,
    questionType,
    roundCount: totalRoundsNeeded,
    yerliUniverse,
    yabanciUniverse,
  });

  return {
    playlistId: pl.id,
    playlistName: pl.name,
    questionType,
    isOnline,
    phase: 'playing', // 'playing' | 'reveal' | 'finished'
    roundIndex: 0,
    turnIndex: 0, // local modda şu an sırası gelen oyuncu indeksi
    roundStartedAt: Date.now(),
    rounds,
    players: players.map((p, idx) => ({
      id: p.id || `p${idx + 1}`,
      name: (p.name || '').trim() || `${idx + 1}. Oyuncu`,
      score: 0,
      streak: 0,
      answerIndex: null,
      answeredAt: null,
      lastDelta: 0,
    })),
    lastSummary: '',
  };
}

export function getCurrentSongPopRound(state) {
  return state.rounds[state.roundIndex] || null;
}

export function submitSongPopAnswer(state, playerId, optionIndex) {
  if (state.phase !== 'playing') return state;
  const player = state.players.find((p) => p.id === playerId);
  if (!player || player.answerIndex !== null) return state;

  player.answerIndex = optionIndex;
  player.answeredAt = Date.now();

  const r = getCurrentSongPopRound(state);
  if (!r) return state;

  if (!state.isOnline) {
    // Aynı cihazda: aktif oyuncu kendi şarkısını cevaplar ve sonucu hemen görür; sonraki oyuncu farklı şarkı alır!
    player.lastDelta = 0;
    if (player.answerIndex === r.correctIndex) {
      const elapsedSec = Math.max(0, ((player.answeredAt || Date.now()) - state.roundStartedAt) / 1000);
      const speedBonus = Math.max(0, Math.round(150 - elapsedSec * 6));
      const mult = player.streak >= 2 ? 1.5 : 1;
      const pts = Math.round((100 + speedBonus) * mult);
      player.score += pts;
      player.lastDelta = pts;
      player.streak += 1;
      state.lastSummary = `✅ ${player.name} doğru bildi! (+${pts} puan)`;
    } else {
      player.streak = 0;
      state.lastSummary = `❌ ${player.name} bilemedi!`;
    }
    state.phase = 'reveal';
    return state;
  }

  if (state.players.every((p) => p.answerIndex !== null)) {
    state.players.forEach((p) => {
      p.lastDelta = 0;
      if (p.answerIndex === r.correctIndex) {
        const elapsedSec = Math.max(0, ((p.answeredAt || Date.now()) - state.roundStartedAt) / 1000);
        const speedBonus = Math.max(0, Math.round(150 - elapsedSec * 6));
        const mult = p.streak >= 2 ? 1.5 : 1;
        const pts = Math.round((100 + speedBonus) * mult);
        p.score += pts;
        p.lastDelta = pts;
        p.streak += 1;
      } else {
        p.streak = 0;
      }
    });

    const winners = state.players.filter((p) => p.answerIndex === r.correctIndex);
    state.lastSummary =
      winners.length > 0
        ? `Doğru bilenler: ${winners.map((w) => w.name).join(', ')}`
        : 'Bu turda kimse doğru bilemedi!';
    state.phase = 'reveal';
  }
  return state;
}

export function nextSongPopRound(state) {
  if (state.phase !== 'reveal') return state;
  if (state.roundIndex + 1 >= state.rounds.length) {
    state.phase = 'finished';
    return state;
  }
  state.roundIndex += 1;
  if (!state.isOnline) {
    state.turnIndex = (state.turnIndex + 1) % state.players.length;
  }
  state.roundStartedAt = Date.now();
  state.lastSummary = '';
  state.players.forEach((p) => {
    p.answerIndex = null;
    p.answeredAt = null;
    p.lastDelta = 0;
  });
  state.phase = 'playing';
  return state;
}

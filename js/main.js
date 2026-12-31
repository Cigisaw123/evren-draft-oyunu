import { UNIVERSES, getUniverseById } from './universes/index.js';
import {
  createDraftState,
  getCurrentCharacter,
  getEmptySlots,
  getMaxBid,
  passOrLock,
  placeBid,
  shuffleArray,
} from './engine.js';
import { buildFallbackSvgDataUrl, getCharacterImageSrc, getFactionColor } from './avatar.js';
import { getUniverseBackgroundUrl, getUniverseLogoSvg } from './universe-themes.js';
import {
  addCustomCard,
  deleteCard,
  editCard,
  getGalleryData,
  getPlayableUniverse,
  resetUniverseCustomizations,
  toggleHideCard,
} from './custom-store.js';
import {
  buildInviteUrl,
  buildPublicSnapshot,
  createMultiRoomSession,
  createRoomSession,
  generateRoomCode,
  normalizeRoomCode,
} from './online.js';
import {
  addQuestion,
  answerQuestion,
  buildGuessWhoPublicForPlayer,
  createGuessWhoState,
  makeGuess,
  pickSecretCard,
  toggleFlipCard,
} from './guess-who.js';
import { TRIVIA_CATEGORIES, TRIVIA_DIFFICULTIES } from './trivia-data.js';
import {
  TRIVIA_MODES,
  createTriviaState,
  getCurrentTriviaQuestion,
  nextTriviaRound,
  submitTriviaAnswer,
  submitTriviaBid,
  submitTriviaWager,
} from './trivia.js';
import {
  NEUTRAL_COLOR,
  NOTEBOOK_THEMES,
  PLAYER_COLORS,
  confirmClaim,
  createNotebookState,
  getActivePlayer,
  getClaimableCells,
  getNeighborOwners,
  getOwnerCellCount,
  openBookPage,
  pickStartingCountry,
  startAttack,
  toggleClaimCell,
} from './notebook-war.js';
import {
  SONGPOP_PLAYLISTS,
  createSongPopState,
  getCurrentSongPopRound,
  nextSongPopRound,
  submitSongPopAnswer,
} from './songpop.js';
import {
  createBilFethetState,
  getActiveBfPlayer,
  getBfNeighborRegions,
  getCurrentMcqQ,
  getCurrentNumericQ,
  getRegionScore,
  pickBfNeutralRegion,
  startBfBattle,
  submitBfEstimate,
  submitBfMcqAnswer,
} from './bil-fethet.js';
import { getRegionLandmarkSvg, getRegionPhotoUrl, getThemeMapBackdrop } from './map-visuals.js';
import { LEGAL_DOCS, SELLER_INFO } from './legal-pages.js';
import {
  PLANS,
  PAYMENT_PROVIDERS,
  getCookieConsent,
  getProStatus,
  initiateCheckout,
  setCookieConsent,
  setProStatus,
} from './monetization.js';

const appEl = document.getElementById('app');

const initialRoomParam = normalizeRoomCode(new URLSearchParams(window.location.search).get('room'));

const uiState = {
  selectedGame: 'draft', // 'draft' | 'guess-who'
  screen: initialRoomParam ? 'join-room' : 'home', // 'home' | 'gallery' | 'setup' | 'host-lobby' | 'join-room' | 'drawing' | 'draft' | 'guess-who'
  homeFilter: 'Tümü',
  gallery: {
    universeId: UNIVERSES[0].id,
    search: '',
    showAddForm: false,
    editingCardId: null,
  },
  setup: {
    universeId: UNIVERSES[0].id,
    player1Name: '1. Yarışmacı',
    player2Name: '2. Yarışmacı',
    teamSize: 5,
    startingBudget: 25,
    gwBoardSize: 24,
    selectedFactions: [],
    error: '',
  },
  online: {
    mode: initialRoomParam ? 'online' : 'local', // 'local' | 'online'
    role: initialRoomParam ? 'guest' : null, // 'host' | 'guest'
    code: '',
    joinCode: initialRoomParam || '',
    guestInputName: '2. Yarışmacı',
    session: null,
    peerConnected: false,
    peerName: '',
    statusText: '',
    error: '',
    copiedType: '',
  },
  guestSnapshot: null,
  gw: null,
  gwGuestView: null,
  gwUi: {
    localActivePlayer: 1,
    hideSecret: false,
    guessMode: false,
  },
  legalModalKey: null,
  checkoutPlanId: null,
  selectedProviderId: 'iyzico',
  spSetup: {
    playlistId: 'yerli_Pop',
    questionType: 'mixed',
    roundCount: 8,
    playerCount: 2,
    playerNames: ['1. Yarışmacı', '2. Yarışmacı', '3. Yarışmacı', '4. Yarışmacı'],
    playMode: 'local',
    joinCode: '',
    guestName: 'Oyuncu',
    error: '',
  },
  sp: null,
  spGuestView: null,
  spOnline: {
    session: null,
    role: null,
    code: '',
    myPlayerId: 'p1',
    peers: [],
    error: '',
  },
  spAudio: null,
  spAudioRoundId: null,
  bfSetup: {
    themeId: 'turkey',
    playerCount: 2,
    playerNames: ['Mavi Komutan', 'Kırmızı Komutan', 'Yeşil Komutan', 'Mor Komutan'],
    playMode: 'local',
    joinCode: '',
    guestName: 'Komutan',
    error: '',
  },
  bf: null,
  bfGuestView: null,
  bfOnline: {
    session: null,
    role: null,
    code: '',
    myPlayerId: 'p1',
    peers: [],
    error: '',
  },
  triviaSetup: {
    mode: 'speed',
    categoryId: 'all',
    difficulty: 'mixed',
    questionCount: 10,
    playerCount: 2,
    playerNames: ['1. Yarışmacı', '2. Yarışmacı', '3. Yarışmacı', '4. Yarışmacı'],
    playMode: 'local', // 'local' | 'online'
    joinCode: '',
    guestName: 'Oyuncu',
    error: '',
  },
  trivia: null,
  triviaGuestView: null,
  triviaOnline: {
    session: null,
    role: null,
    code: '',
    myPlayerId: 'p1',
    peers: [],
    error: '',
  },
  triviaLocalTurn: 0,
  nbSetup: {
    themeId: 'classic',
    countryCount: 10,
    mapSize: 'medium', // 'medium' (16x12) | 'large' (20x14)
    playerCount: 2,
    playerNames: ['Mavi Oyuncu', 'Kırmızı Oyuncu', 'Yeşil Oyuncu', 'Mor Oyuncu'],
    playMode: 'local', // 'local' | 'online'
    joinCode: '',
    guestName: 'Oyuncu',
    error: '',
  },
  nb: null,
  nbGuestView: null,
  nbOnline: {
    session: null,
    role: null,
    code: '',
    myPlayerId: 'p1',
    peers: [],
    error: '',
  },
  nbSelectedTarget: null,
  nbAttackX: 5,
  usedIdsByUniverse: {},
  draft: null,
  drawTimers: [],
};

function leaveOnlineSession() {
  if (uiState.online.session) {
    uiState.online.session.destroy();
    uiState.online.session = null;
  }
  uiState.online.role = null;
  uiState.online.code = '';
  uiState.online.peerConnected = false;
  uiState.online.peerName = '';
  uiState.online.statusText = '';
  uiState.online.error = '';
  uiState.guestSnapshot = null;
  if (window.location.search.includes('room=')) {
    const cleanUrl = new URL(window.location.href);
    cleanUrl.search = '';
    window.history.replaceState({}, '', cleanUrl.toString());
  }
}

function isOnlineMatch() {
  return uiState.online.mode === 'online' && uiState.online.session !== null;
}

function getMyPlayerId() {
  if (!isOnlineMatch()) return null;
  return uiState.online.role === 'host' ? 1 : 2;
}

function syncHostState(type = 'STATE_UPDATE') {
  if (uiState.online.mode === 'online' && uiState.online.role === 'host' && uiState.online.session && uiState.draft) {
    uiState.online.session.send({
      type,
      snapshot: buildPublicSnapshot(uiState.draft, getCurrentCharacter(uiState.draft)),
    });
  }
}

function syncGuessWhoHost() {
  if (uiState.online.mode === 'online' && uiState.online.role === 'host' && uiState.online.session && uiState.gw) {
    uiState.online.session.send({
      type: 'GW_STATE',
      view: buildGuessWhoPublicForPlayer(uiState.gw, 2),
    });
  }
}

function getUsedIds(universeId) {
  return uiState.usedIdsByUniverse[universeId] || [];
}

function addUsedIds(universeId, ids) {
  const existing = new Set(getUsedIds(universeId));
  ids.forEach((id) => existing.add(id));
  uiState.usedIdsByUniverse[universeId] = [...existing];
}

function resetUsedIds(universeId) {
  uiState.usedIdsByUniverse[universeId] = [];
}

function clearDrawTimers() {
  uiState.drawTimers.forEach((id) => clearTimeout(id));
  uiState.drawTimers = [];
  document.querySelectorAll('.flying-card').forEach((el) => el.remove());
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPortraitImg(character, className = 'char-img') {
  const src = getCharacterImageSrc(character);
  const fallback = buildFallbackSvgDataUrl(character);
  return `<img class="${className}" src="${escapeHtml(src)}" alt="${escapeHtml(character.name)}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${escapeHtml(fallback)}';" />`;
}

function startDraftWithAnimation(config) {
  clearDrawTimers();
  const excludedIds = config.resetDeck ? [] : getUsedIds(config.universe.id);
  if (config.resetDeck) {
    resetUsedIds(config.universe.id);
  }
  uiState.draft = createDraftState({ ...config, excludedIds });
  uiState.draft.recordedToDeck = false;
  uiState.screen = 'drawing';
  syncHostState('START_DRAW');
  renderDrawAnimation();
}

function createRealisticCardInner(numLabel = '') {
  return `
    <div class="rc-outer">
      <div class="rc-inner">
        <span class="rc-corner tl">✦</span>
        <span class="rc-corner tr">✦</span>
        <div class="rc-emblem">
          <div class="rc-ring"></div>
          <span class="rc-star">✦</span>
        </div>
        ${numLabel ? `<span class="rc-num">${numLabel}</span>` : ''}
        <span class="rc-corner bl">✦</span>
        <span class="rc-corner br">✦</span>
      </div>
    </div>
  `;
}

function animateCardDrop(deckCard, basketSlotEl, stepIndex) {
  if (!deckCard || !basketSlotEl) return;
  const from = deckCard.getBoundingClientRect();
  const to = basketSlotEl.getBoundingClientRect();

  const flyer = document.createElement('div');
  flyer.className = 'flying-realistic-card';
  flyer.innerHTML = createRealisticCardInner();
  flyer.style.left = `${from.left}px`;
  flyer.style.top = `${from.top}px`;
  flyer.style.width = `${Math.max(from.width, 46)}px`;
  flyer.style.height = `${Math.max(from.height, 66)}px`;
  document.body.appendChild(flyer);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  const tilt = ((stepIndex % 2 === 0 ? 1 : -1) * (6 + (stepIndex % 5) * 2)).toFixed(1);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      flyer.style.transform = `translate(${dx}px, ${dy}px) rotate(${tilt}deg) scale(1.18)`;
    });
  });

  const cleanup = setTimeout(() => {
    flyer.remove();
    basketSlotEl.classList.add('dropped');
    const basketWrap = document.getElementById('real-basket-wrap');
    if (basketWrap) {
      basketWrap.classList.remove('basket-bump');
      void basketWrap.offsetWidth;
      basketWrap.classList.add('basket-bump');
    }
  }, 520);
  uiState.drawTimers.push(cleanup);
}

function renderDrawAnimation() {
  const isGuest = isOnlineMatch() && uiState.online.role === 'guest';
  const state = isGuest ? uiState.guestSnapshot : uiState.draft;
  const totalDeck = state.config.availableDeckCount;
  const universeTotal = isGuest ? state.universe.totalCount : state.universe.characters.length;
  const usedCount = universeTotal - totalDeck;
  const poolSize = isGuest ? state.config.poolLength : state.matchPool.length;
  const pickedDeckIndices = shuffleArray(
    Array.from({ length: totalDeck }, (_, i) => i)
  ).slice(0, poolSize);

  const starterName = state.players[state.config.firstPlayer].name;

  appEl.innerHTML = `
    <div class="draw-shell">
      <div class="draw-card">
        <div class="draw-header">
          <div>
            <span class="eyebrow">${escapeHtml(state.universe.name)} • Gizli Havuz Çekilişi</span>
            <h2>${totalDeck} Karttan ${poolSize} Tanesi Sepete Düşüyor</h2>
            <p>${usedCount > 0 ? `Önceki turlardan ${usedCount} kart kenara ayrıldı. ` : ''}Seçilen karakterler gizli tutulur; sıra gelene kadar kimse bilmez.</p>
          </div>
          <button id="skip-draw-btn" class="btn-secondary">Animasyonu Atla →</button>
        </div>

        <div class="deck-grid realistic-deck" id="deck-grid">
          ${Array.from({ length: totalDeck }, (_, i) => `
            <div class="mini-realistic-card" data-deck-idx="${i}">
              ${createRealisticCardInner()}
            </div>
          `).join('')}
        </div>

        <div class="real-basket-stage">
          <div class="real-basket-wrap" id="real-basket-wrap">
            <!-- Basket Back Rim -->
            <svg class="basket-back-svg" viewBox="0 0 420 90" preserveAspectRatio="none" aria-hidden="true">
              <ellipse cx="210" cy="46" rx="196" ry="34" fill="#3a2310" stroke="#7c4d25" stroke-width="5"/>
              <ellipse cx="210" cy="48" rx="180" ry="26" fill="#1e1107"/>
            </svg>

            <!-- Cards landing inside the basket -->
            <div class="basket-cards-pile" id="basket-slots">
              ${Array.from({ length: poolSize }, (_, i) => {
                const fanAngle = ((i - (poolSize - 1) / 2) * 3.2).toFixed(1);
                return `
                  <div class="basket-realistic-card" data-basket-idx="${i}" style="--fan-deg: ${fanAngle}deg;">
                    ${createRealisticCardInner(`#${i + 1}`)}
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Basket Front Woven Body (overlaps bottom of cards) -->
            <svg class="basket-front-svg" viewBox="0 0 420 150" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="wickerGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#a86b34"/>
                  <stop offset="55%" stop-color="#7c4a1e"/>
                  <stop offset="100%" stop-color="#4e2c0f"/>
                </linearGradient>
                <pattern id="weavePat" width="28" height="20" patternUnits="userSpaceOnUse">
                  <rect width="28" height="20" fill="none"/>
                  <rect x="2" y="2" width="11" height="7" rx="3" fill="#c38448" fill-opacity="0.35"/>
                  <rect x="15" y="11" width="11" height="7" rx="3" fill="#c38448" fill-opacity="0.35"/>
                  <rect x="15" y="2" width="11" height="7" rx="3" fill="#3a1e08" fill-opacity="0.4"/>
                  <rect x="2" y="11" width="11" height="7" rx="3" fill="#3a1e08" fill-opacity="0.4"/>
                </pattern>
              </defs>
              <path d="M 14 18 Q 210 56 406 18 L 368 122 Q 210 148 52 122 Z" fill="url(#wickerGrad)" stroke="#d19a5a" stroke-width="3"/>
              <path d="M 14 18 Q 210 56 406 18 L 368 122 Q 210 148 52 122 Z" fill="url(#weavePat)"/>
              <path d="M 10 16 Q 210 58 410 16" fill="none" stroke="#dfa969" stroke-width="10" stroke-linecap="round"/>
              <path d="M 10 16 Q 210 58 410 16" fill="none" stroke="#6b3d16" stroke-width="2" stroke-dasharray="10 8"/>
            </svg>

            <div class="basket-badge-pill">
              <span>Sepet:</span>
              <strong id="basket-count">0 / ${poolSize}</strong>
            </div>
          </div>

          <div class="draw-footer" id="draw-footer">
            <span class="draw-status-text">Kartlar yukarıdan sepete düşüyor...</span>
          </div>
        </div>
      </div>
    </div>
  `;

  const finishDraw = () => {
    clearDrawTimers();
    uiState.screen = 'draft';
    render();
  };

  document.getElementById('skip-draw-btn').addEventListener('click', finishDraw);

  const stepDelay = Math.max(140, Math.min(230, Math.floor(2500 / poolSize)));

  pickedDeckIndices.forEach((deckIdx, step) => {
    const t = setTimeout(() => {
      const deckCard = document.querySelector(`[data-deck-idx="${deckIdx}"]`);
      const basketCard = document.querySelector(`[data-basket-idx="${step}"]`);
      const countEl = document.getElementById('basket-count');

      if (deckCard) deckCard.classList.add('picked');
      animateCardDrop(deckCard, basketCard, step);

      const countTimer = setTimeout(() => {
        if (countEl) countEl.textContent = `${step + 1} / ${poolSize}`;
      }, 480);
      uiState.drawTimers.push(countTimer);

      if (step === poolSize - 1) {
        const doneTimer = setTimeout(() => {
          const footer = document.getElementById('draw-footer');
          if (footer) {
            footer.innerHTML = `
              <span class="draw-coin">Yazı-Tura: İlk açılışı <strong>${escapeHtml(starterName)}</strong> yapacak!</span>
              <button id="enter-draft-btn" class="btn-primary">Açık Arttırmaya Başla</button>
            `;
            document.getElementById('enter-draft-btn').addEventListener('click', finishDraw);
          }
          const autoTimer = setTimeout(finishDraw, 1400);
          uiState.drawTimers.push(autoTimer);
        }, 560);
        uiState.drawTimers.push(doneTimer);
      }
    }, 280 + step * stepDelay);

    uiState.drawTimers.push(t);
  });
}

function renderHome() {
  const categories = ['Tümü', ...new Set(UNIVERSES.map((u) => u.category))];
  const filtered =
    uiState.homeFilter === 'Tümü'
      ? UNIVERSES
      : UNIVERSES.filter((u) => u.category === uiState.homeFilter);
  const totalCards = UNIVERSES.reduce((acc, u) => acc + u.characters.length, 0);
  const proStatus = getProStatus();
  const cookieChoice = getCookieConsent();
  const activeLegalDoc = uiState.legalModalKey ? LEGAL_DOCS[uiState.legalModalKey] : null;
  const activeCheckoutPlan = uiState.checkoutPlanId ? PLANS.find((p) => p.id === uiState.checkoutPlanId) : null;

  appEl.innerHTML = `
    <nav class="site-nav">
      <div class="site-nav-inner">
        <div class="site-brand">
          <span class="site-brand-icon">⚔️</span>
          <div>
            <strong>${escapeHtml(SELLER_INFO.brandName)}</strong>
            <span class="site-brand-sub">2 Oyunculu Evren Platformu</span>
          </div>
        </div>
        <div class="site-nav-links">
          <a href="#evrenler-secimi" class="nav-link">Evrenler</a>
          <a href="#nasil-oynanir" class="nav-link">Nasıl Oynanır?</a>
          <a href="#pro-paketler" class="nav-link">Pro Paketler</a>
          <button type="button" class="nav-link nav-btn" data-open-legal="hakkimizda">Hakkımızda</button>
          <button type="button" class="nav-link nav-btn" data-open-legal="iletisim">İletişim</button>
        </div>
        <div class="site-nav-right">
          ${
            proStatus.active
              ? `<span class="pro-badge-pill">👑 Arena Pro Aktif</span>`
              : `<a href="#pro-paketler" class="btn-primary btn-xs">Pro'ya Geç</a>`
          }
        </div>
      </div>
    </nav>

    <div class="home-shell">
      <header class="home-hero">
        <span class="eyebrow">2–4 Oyunculu Masa, Strateji & Bilgi Oyunları</span>
        <h1>${
          uiState.selectedGame === 'guess-who'
            ? 'Ben Kimim? — Evren Seç'
            : uiState.selectedGame === 'trivia'
              ? 'Bilgi Yarışması Arena (2–4 Kişi)'
              : uiState.selectedGame === 'notebook'
                ? 'Kareli Defter: Ülke Savaşı (2–4 Kişi)'
                : uiState.selectedGame === 'songpop'
                  ? 'Melodi Kapışması — SongPop (2–4 Kişi)'
                  : uiState.selectedGame === 'bil-fethet'
                    ? 'Bil ve Fethet (2–4 Kişi)'
                    : 'Açık Arttırma Draft — Evren Seç'
        }</h1>
        <p>${
          uiState.selectedGame === 'guess-who'
            ? '24 kartlık tahtadan kendi gizli karakterini seç, Evet/Hayır soruları sorarak rakibin gizli kartını ilk sen bul!'
            : uiState.selectedGame === 'trivia'
              ? 'Hız & Seri, Bahis & Blöf, Teklif Savaşı veya Hayatta Kalma modlarında 2–4 kişi aynı anda yarışın!'
              : uiState.selectedGame === 'notebook'
                ? 'Kareli defterde ülkeler çizili, rastgele kitap sayfası aç ve birler basamağıyla toprak fethet! Lise efsanesi şimdi dijital.'
                : uiState.selectedGame === 'songpop'
                  ? '30 saniyelik şarkı önizlemesini dinle, şarkıyı veya sanatçıyı ilk bilen sen ol! Yerli & Yabancı tüm türlerde 250+ şarkılık listeler.'
                  : uiState.selectedGame === 'bil-fethet'
                    ? 'Tahmin sorusuyla boş toprakları kap, 4 şıklı bilgi düellolarıyla kaleleri kuşat ve tüm haritayı fethet!'
                    : 'Her kategoride gizli havuzdan rastgele kartlar sepete düşer. Sırayla açık arttırma yap, bütçeni yönet ve kadronu kur.'
        }</p>

        <div class="game-switcher">
          <button type="button" class="game-tab ${uiState.selectedGame === 'draft' ? 'active' : ''}" data-select-game="draft">
            🔨 Açık Arttırma Draft
          </button>
          <button type="button" class="game-tab ${uiState.selectedGame === 'guess-who' ? 'active' : ''}" data-select-game="guess-who">
            🕵️ Ben Kimim?
          </button>
          <button type="button" class="game-tab ${uiState.selectedGame === 'trivia' ? 'active' : ''}" data-select-game="trivia">
            🧠 Bilgi Yarışması (2–4 Kişi)
          </button>
          <button type="button" class="game-tab ${uiState.selectedGame === 'notebook' ? 'active' : ''}" data-select-game="notebook">
            📓 Kareli Defter Savaşı
          </button>
          <button type="button" class="game-tab ${uiState.selectedGame === 'songpop' ? 'active' : ''}" data-select-game="songpop">
            🎵 Melodi Kapışması (SongPop)
          </button>
          <button type="button" class="game-tab ${uiState.selectedGame === 'bil-fethet' ? 'active' : ''}" data-select-game="bil-fethet">
            🏰 Bil ve Fethet
          </button>
        </div>

        ${
          uiState.selectedGame === 'trivia'
            ? `
          <div class="trivia-hero-cta">
            <button type="button" id="open-trivia-setup-btn" class="btn-primary">🧠 2–4 Kişilik Yarışma Kur →</button>
            <button type="button" id="open-trivia-join-btn" class="btn-secondary">🔗 Oda Koduyla Katıl</button>
          </div>
        `
            : uiState.selectedGame === 'notebook'
              ? `
          <div class="trivia-hero-cta">
            <button type="button" id="open-nb-setup-btn" class="btn-primary">📓 Kareli Defter Oyunu Kur (2–4 Kişi) →</button>
            <button type="button" id="open-nb-join-btn" class="btn-secondary">🔗 Oda Koduyla Katıl</button>
          </div>
        `
              : uiState.selectedGame === 'songpop'
                ? `
          <div class="trivia-hero-cta">
            <button type="button" id="open-sp-setup-btn" class="btn-primary">🎵 Melodi Kapışması Kur (2–4 Kişi) →</button>
            <button type="button" id="open-sp-join-btn" class="btn-secondary">🔗 Oda Koduyla Katıl</button>
          </div>
        `
                : uiState.selectedGame === 'bil-fethet'
                  ? `
          <div class="trivia-hero-cta">
            <button type="button" id="open-bf-setup-btn" class="btn-primary">🏰 Bil ve Fethet Kur (2–4 Kişi) →</button>
            <button type="button" id="open-bf-join-btn" class="btn-secondary">🔗 Oda Koduyla Katıl</button>
          </div>
        `
                  : ''
        }

        <div class="hero-stats-grid">
          <div class="hero-stat-card">
            <strong>${UNIVERSES.length}</strong>
            <span>Özel Evren</span>
          </div>
          <div class="hero-stat-card">
            <strong>${totalCards.toLocaleString('tr-TR')}+</strong>
            <span>Görselli Kart</span>
          </div>
          <div class="hero-stat-card">
            <strong>P2P Oda</strong>
            <span>Üyeliksiz Online</span>
          </div>
          <div class="hero-stat-card">
            <strong>Özel Stüdyo</strong>
            <span>Kart Ekle & Düzenle</span>
          </div>
        </div>

        <form id="home-join-form" class="home-join-bar">
          <input
            id="home-join-code"
            type="text"
            maxlength="6"
            placeholder="Oda Kodu (ör. K7M2)"
            value="${escapeHtml(uiState.online.joinCode)}"
          />
          <button type="submit" class="btn-secondary">Online Odaya Katıl →</button>
        </form>
      </header>

      <section id="nasil-oynanir" class="info-panels-section">
        <div class="section-head">
          <h2>Oyun Modları & Paneller</h2>
          <p>Tek bir evren seçerek iki farklı oyun modunda arkadaşınla kapışabilir, istersen kartları kendine göre düzenleyebilirsin.</p>
        </div>
        <div class="info-panels-grid">
          <article class="info-panel-card">
            <div class="info-panel-icon">🔨</div>
            <h3>Açık Arttırma Draft</h3>
            <p>Gizli havuzdan 10–12 kart sepete düşer. Sırayla teklif ver, blöf yap, bütçeni dengeli kullan ve en güçlü kadroyu kur.</p>
            <span class="info-panel-tag">Bütçe & Strateji</span>
          </article>
          <article class="info-panel-card">
            <div class="info-panel-icon">🕵️</div>
            <h3>Ben Kimim? (Masa Oyunu)</h3>
            <p>16, 24 veya 32 kartlık tahtadan gizli karakterini seç. Evet/Hayır soruları sor, 3D kartları kapat ve rakibini tahmin et.</p>
            <span class="info-panel-tag">Çıkarım & 3D Tahta</span>
          </article>
          <article class="info-panel-card">
            <div class="info-panel-icon">🎨</div>
            <h3>Kart Stüdyosu & Online Oda</h3>
            <p>Her evrenin kartlarını görüntüle, istemediklerini gizle veya kendi kartını ekle. Oda kodunu paylaşarak uzaktan oyna.</p>
            <span class="info-panel-tag">Kişiselleştirilebilir</span>
          </article>
          <article class="info-panel-card">
            <div class="info-panel-icon">🧠</div>
            <h3>Bilgi Yarışması (2–4 Kişi)</h3>
            <p>Hız & Seri, Bahis & Blöf, Teklif Savaşı ve Hayatta Kalma konseptleriyle 8 kategoride + görselli evren sorularıyla yarış!</p>
            <span class="info-panel-tag">4 Farklı Konsept</span>
          </article>
          <article class="info-panel-card">
            <div class="info-panel-icon">📓</div>
            <h3>Kareli Defter: Ülke Savaşı</h3>
            <p>Lise klasiği! Kareli haritada ülkeni seç, komşuna savaş aç, rastgele kitap sayfasının birler basamağıyla kare fethet.</p>
            <span class="info-panel-tag">2–4 Kişi • Nostalji</span>
          </article>
          <article class="info-panel-card">
            <div class="info-panel-icon">🎵</div>
            <h3>Melodi Kapışması (SongPop)</h3>
            <p>30 saniyelik resmi ses önizlemelerini dinle, şarkıyı veya sanatçıyı rakiplerinden önce bil ve seri bonusu kap!</p>
            <span class="info-panel-tag">Sesli Müzik Yarışı</span>
          </article>
          <article class="info-panel-card">
            <div class="info-panel-icon">🏰</div>
            <h3>Bil ve Fethet</h3>
            <p>Facebook efsanesi! Sayısal tahminle toprak kap, 4 şıklı bilgi düellosunda rakibini yen ve 3 kalkanlı kalesini yık!</p>
            <span class="info-panel-tag">Tahmin & Kale Kuşatması</span>
          </article>
        </div>
      </section>

      <section id="evrenler-secimi" class="catalog-section">
        <div class="section-head">
          <h2>Evren Kataloğu (${filtered.length})</h2>
          <div class="filter-row">
            ${categories
              .map(
                (cat) => `
              <button type="button" class="chip ${uiState.homeFilter === cat ? 'active' : ''}" data-filter="${escapeHtml(cat)}">
                ${escapeHtml(cat)}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="universe-grid">
          ${filtered
            .map((u) => {
              const playable = getPlayableUniverse(u);
              const usedCount = getUsedIds(u.id).length;
              const remaining = Math.max(0, playable.characters.length - usedCount);
              return `
              <button type="button" class="universe-card" data-universe="${u.id}" data-pick-universe="${u.id}" style="--card-accent: ${u.accentColor}">
                <div class="uc-banner" style="background-image: linear-gradient(to bottom, rgba(11,14,20,0.22), rgba(19,24,34,0.96)), url('${getUniverseBackgroundUrl(u.id)}');">
                  <div class="uc-logo">${getUniverseLogoSvg(u.id)}</div>
                  <span class="uc-count">${playable.characters.length} Kart</span>
                </div>
                <div class="uc-body">
                  <h3>${escapeHtml(u.name)}</h3>
                  <p>${escapeHtml(u.subtitle)}</p>
                </div>
                <div class="uc-footer">
                  <span class="uc-cat">${escapeHtml(u.category)}</span>
                  <div class="uc-actions">
                    <span class="uc-gallery-link" data-view-gallery="${u.id}" role="button" tabindex="0">Kartları Gör</span>
                    ${
                      usedCount > 0
                        ? `<span class="uc-rem">Kalan: ${remaining}/${playable.characters.length}</span>`
                        : `<span class="uc-cta">Oyna →</span>`
                    }
                  </div>
                </div>
              </button>
            `;
            })
            .join('')}
        </div>
      </section>

      ${
        !proStatus.active
          ? `
        <div class="ad-slot-banner" aria-label="Sponsorlu Alan">
          <span class="ad-slot-label">REKLAM / SPONSOR ALANI (Google AdSense Hazır Slot)</span>
          <p>Ücretsiz sürümde reklam geliri için ayrılmış standart 728×90 / responsive banner alanı. Arena Pro üyeleri bu alanı görmez.</p>
        </div>
      `
          : ''
      }

      <section id="pro-paketler" class="pricing-section">
        <div class="section-head">
          <h2>Paketler & Destekçi Planları</h2>
          <p>Tüm temel oyunlar ücretsizdir. Reklamsız deneyim ve gelişmiş stüdyo özellikleri için Pro paketlere geçebilirsin.</p>
        </div>

        <div class="pricing-grid">
          ${PLANS.map((plan) => {
            const isCurrent = proStatus.planId === plan.id;
            return `
            <div class="pricing-card ${plan.highlight ? 'highlight' : ''}">
              <div class="pricing-top">
                <span class="pricing-badge">${escapeHtml(plan.badge)}</span>
                <h3>${escapeHtml(plan.name)}</h3>
                <div class="pricing-price">${escapeHtml(plan.priceText)}</div>
                <div class="pricing-period">${escapeHtml(plan.periodText)}</div>
              </div>
              <ul class="pricing-features">
                ${plan.features.map((f) => `<li>✓ ${escapeHtml(f)}</li>`).join('')}
              </ul>
              ${
                plan.id === 'free'
                  ? `<button type="button" class="btn-secondary" disabled>${isCurrent ? 'Aktif Plan' : 'Temel Plan'}</button>`
                  : `<button type="button" class="btn-primary" data-buy-plan="${plan.id}">${isCurrent ? 'Aktif (Yeniden İncele)' : 'Paketi Seç & Öde →'}</button>`
              }
            </div>
          `;
          }).join('')}
        </div>

        <div class="payment-trust-strip">
          <span>Desteklenen Ödeme Altyapıları:</span>
          ${PAYMENT_PROVIDERS.map(
            (p) => `<span class="trust-pill"><strong>${escapeHtml(p.name)}</strong> (${escapeHtml(p.badge)})</span>`
          ).join('')}
        </div>
      </section>
    </div>

    <footer class="site-footer">
      <div class="site-footer-inner">
        <div class="footer-col">
          <strong>${escapeHtml(SELLER_INFO.brandName)}</strong>
          <p class="hint">34 Evren • 2.600+ Kart • Açık Arttırma Draft & Ben Kimim?</p>
          <p class="hint">İletişim: <a href="mailto:${SELLER_INFO.email}">${SELLER_INFO.email}</a></p>
        </div>
        <div class="footer-links-grid">
          <button type="button" class="footer-link" data-open-legal="hakkimizda">Hakkımızda</button>
          <button type="button" class="footer-link" data-open-legal="iletisim">İletişim & Künye</button>
          <button type="button" class="footer-link" data-open-legal="kvkk">KVKK & Gizlilik</button>
          <button type="button" class="footer-link" data-open-legal="mesafeli-satis">Mesafeli Satış Sözleşmesi</button>
          <button type="button" class="footer-link" data-open-legal="iade-kosullari">İptal & İade Koşulları</button>
          <button type="button" class="footer-link" data-open-legal="cerez-politikasi">Çerez Politikası</button>
        </div>
        <div class="footer-badges">
          <span class="pay-badge">🔒 256-Bit SSL</span>
          <span class="pay-badge">VISA</span>
          <span class="pay-badge">Mastercard</span>
          <span class="pay-badge">TROY</span>
          <span class="pay-badge">iyzico / PayTR</span>
        </div>
      </div>
    </footer>

    ${
      activeLegalDoc
        ? `
      <div class="modal-backdrop" id="legal-modal-backdrop">
        <div class="modal-card legal-modal">
          <div class="modal-header">
            <div>
              <h2>${escapeHtml(activeLegalDoc.title)}</h2>
              <p class="hint">${escapeHtml(activeLegalDoc.subtitle)}</p>
            </div>
            <button type="button" id="close-legal-modal" class="btn-secondary btn-xs">✕ Kapat</button>
          </div>
          <div class="legal-modal-body">${activeLegalDoc.html}</div>
        </div>
      </div>
    `
        : ''
    }

    ${
      activeCheckoutPlan
        ? `
      <div class="modal-backdrop" id="checkout-modal-backdrop">
        <div class="modal-card checkout-modal">
          <div class="modal-header">
            <div>
              <h2>Güvenli Ödeme — ${escapeHtml(activeCheckoutPlan.name)}</h2>
              <p class="hint">${escapeHtml(activeCheckoutPlan.priceText)} • ${escapeHtml(activeCheckoutPlan.periodText)}</p>
            </div>
            <button type="button" id="close-checkout-modal" class="btn-secondary btn-xs">✕ Kapat</button>
          </div>

          <form id="checkout-form" class="checkout-form">
            <label class="field-label">Ödeme Altyapısı Seçin</label>
            <div class="provider-options">
              ${PAYMENT_PROVIDERS.map(
                (p) => `
                <button type="button" class="provider-btn ${uiState.selectedProviderId === p.id ? 'active' : ''}" data-select-provider="${p.id}">
                  <strong>${escapeHtml(p.name)}</strong>
                  <span>${escapeHtml(p.desc)}</span>
                </button>
              `
              ).join('')}
            </div>

            <label class="field-label" for="checkout-email">E-Posta Adresiniz (e-Arşiv Fatura & Erişim)</label>
            <input id="checkout-email" type="email" required placeholder="ornek@mail.com" />

            <div class="checkout-consents">
              <label><input type="checkbox" id="chk-preliminary" required /> <button type="button" class="inline-link" data-open-legal="mesafeli-satis">Ön Bilgilendirme Formu</button>'nu okudum ve onaylıyorum.</label>
              <label><input type="checkbox" id="chk-distance" required /> <button type="button" class="inline-link" data-open-legal="mesafeli-satis">Mesafeli Satış Sözleşmesi</button>'ni kabul ediyorum.</label>
              <label><input type="checkbox" id="chk-kvkk" required /> <button type="button" class="inline-link" data-open-legal="kvkk">KVKK Aydınlatma Metni</button>'ni okudum.</label>
              <label><input type="checkbox" id="chk-instant" required /> Dijital içeriğin anında ifasına başlanacağını ve 15/1-ğ maddesi gereği cayma hakkı istisnasını onaylıyorum.</label>
            </div>

            <div id="checkout-feedback" class="hint"></div>

            <div class="checkout-actions">
              <button type="submit" class="btn-primary">Ödemeye Geç (${escapeHtml(activeCheckoutPlan.priceText)}) →</button>
            </div>
          </form>
        </div>
      </div>
    `
        : ''
    }

    ${
      !cookieChoice
        ? `
      <div class="cookie-banner" id="cookie-banner">
        <p>Deneyiminizi iyileştirmek ve (izninizle) reklam/analitik ölçümü yapmak için çerezler kullanıyoruz. <button type="button" class="inline-link" data-open-legal="cerez-politikasi">Çerez Politikası</button></p>
        <div class="cookie-actions">
          <button type="button" id="cookie-essential" class="btn-secondary btn-xs">Sadece Zorunlu</button>
          <button type="button" id="cookie-accept" class="btn-primary btn-xs">Tümünü Kabul Et</button>
        </div>
      </div>
    `
        : ''
    }
  `;

  document.querySelectorAll('[data-select-game]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.selectedGame = btn.dataset.selectGame;
      if (uiState.selectedGame === 'guess-who') {
        uiState.online.mode = 'online';
      }
      renderHome();
    });
  });

  const openTriviaSetupBtn = document.getElementById('open-trivia-setup-btn');
  if (openTriviaSetupBtn) {
    openTriviaSetupBtn.addEventListener('click', () => {
      uiState.screen = 'trivia-setup';
      render();
    });
  }

  const openTriviaJoinBtn = document.getElementById('open-trivia-join-btn');
  if (openTriviaJoinBtn) {
    openTriviaJoinBtn.addEventListener('click', () => {
      uiState.triviaOnline.error = '';
      uiState.screen = 'trivia-join';
      render();
    });
  }

  const openNbSetupBtn = document.getElementById('open-nb-setup-btn');
  if (openNbSetupBtn) {
    openNbSetupBtn.addEventListener('click', () => {
      uiState.screen = 'nb-setup';
      render();
    });
  }

  const openNbJoinBtn = document.getElementById('open-nb-join-btn');
  if (openNbJoinBtn) {
    openNbJoinBtn.addEventListener('click', () => {
      uiState.nbOnline.error = '';
      uiState.screen = 'nb-join';
      render();
    });
  }

  const openSpSetupBtn = document.getElementById('open-sp-setup-btn');
  if (openSpSetupBtn) {
    openSpSetupBtn.addEventListener('click', () => {
      uiState.screen = 'sp-setup';
      render();
    });
  }

  const openSpJoinBtn = document.getElementById('open-sp-join-btn');
  if (openSpJoinBtn) {
    openSpJoinBtn.addEventListener('click', () => {
      uiState.spOnline.error = '';
      uiState.screen = 'sp-join';
      render();
    });
  }

  const openBfSetupBtn = document.getElementById('open-bf-setup-btn');
  if (openBfSetupBtn) {
    openBfSetupBtn.addEventListener('click', () => {
      uiState.screen = 'bf-setup';
      render();
    });
  }

  const openBfJoinBtn = document.getElementById('open-bf-join-btn');
  if (openBfJoinBtn) {
    openBfJoinBtn.addEventListener('click', () => {
      uiState.bfOnline.error = '';
      uiState.screen = 'bf-join';
      render();
    });
  }

  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.homeFilter = btn.dataset.filter;
      renderHome();
    });
  });

  document.getElementById('home-join-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = normalizeRoomCode(document.getElementById('home-join-code').value);
    uiState.online.joinCode = code;
    uiState.online.mode = 'online';
    uiState.online.role = 'guest';
    uiState.online.error = '';
    uiState.screen = 'join-room';
    render();
  });

  document.querySelectorAll('[data-view-gallery]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      uiState.gallery.universeId = btn.dataset.viewGallery;
      uiState.gallery.search = '';
      uiState.screen = 'gallery';
      render();
    });
  });

  document.querySelectorAll('[data-pick-universe]').forEach((card) => {
    card.addEventListener('click', () => {
      uiState.setup.universeId = card.dataset.pickUniverse;
      uiState.setup.selectedFactions = [];
      const u = getUniverseById(uiState.setup.universeId);
      const rem = u.characters.length - getUsedIds(u.id).length;
      const maxTeam = Math.max(1, Math.floor(rem / 2));
      if (uiState.setup.teamSize > maxTeam) {
        uiState.setup.teamSize = Math.min(5, maxTeam);
      }
      uiState.setup.error = '';
      uiState.screen = 'setup';
      render();
    });
  });

  document.querySelectorAll('[data-open-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.legalModalKey = btn.dataset.openLegal;
      renderHome();
    });
  });

  const closeLegalBtn = document.getElementById('close-legal-modal');
  if (closeLegalBtn) {
    closeLegalBtn.addEventListener('click', () => {
      uiState.legalModalKey = null;
      renderHome();
    });
  }

  document.querySelectorAll('[data-buy-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.checkoutPlanId = btn.dataset.buyPlan;
      renderHome();
    });
  });

  const closeCheckoutBtn = document.getElementById('close-checkout-modal');
  if (closeCheckoutBtn) {
    closeCheckoutBtn.addEventListener('click', () => {
      uiState.checkoutPlanId = null;
      renderHome();
    });
  }

  document.querySelectorAll('[data-select-provider]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.selectedProviderId = btn.dataset.selectProvider;
      renderHome();
    });
  });

  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const buyerEmail = document.getElementById('checkout-email').value.trim();
      const res = await initiateCheckout({
        planId: uiState.checkoutPlanId,
        providerId: uiState.selectedProviderId,
        buyerEmail,
        consents: {
          preliminary: document.getElementById('chk-preliminary').checked,
          distanceContract: document.getElementById('chk-distance').checked,
          kvkk: document.getElementById('chk-kvkk').checked,
          instantDelivery: document.getElementById('chk-instant').checked,
        },
      });
      const fb = document.getElementById('checkout-feedback');
      if (!res.ok) {
        fb.textContent = res.error;
        fb.style.color = '#fca5a5';
      } else {
        setProStatus(res.planId);
        fb.innerHTML = `✅ ${escapeHtml(res.message)} (Önizleme için Pro rozeti tarayıcınızda aktif edildi.)`;
        fb.style.color = '#86efac';
      }
    });
  }

  const contactForm = document.getElementById('contact-quick-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const statusEl = document.getElementById('contact-status');
      statusEl.textContent = `Teşekkürler! Talebiniz hazırlandı — canlı e-posta servisi (Formspree / Netlify Forms) bağlandığında ${SELLER_INFO.email} adresine iletilir.`;
      statusEl.style.color = '#86efac';
    });
  }

  const cookieAccept = document.getElementById('cookie-accept');
  if (cookieAccept) {
    cookieAccept.addEventListener('click', () => {
      setCookieConsent('all');
      renderHome();
    });
  }
  const cookieEssential = document.getElementById('cookie-essential');
  if (cookieEssential) {
    cookieEssential.addEventListener('click', () => {
      setCookieConsent('essential');
      renderHome();
    });
  }
}

function renderGallery() {
  const baseUniverse = getUniverseById(uiState.gallery.universeId);
  const { characters: allChars, hiddenCount, hasChanges } = getGalleryData(baseUniverse);
  const query = uiState.gallery.search.trim().toLowerCase();
  const filtered = query
    ? allChars.filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          (c.faction || '').toLowerCase().includes(query) ||
          (c.title || '').toLowerCase().includes(query)
      )
    : allChars;

  const editingCard = uiState.gallery.editingCardId
    ? allChars.find((c) => c.id === uiState.gallery.editingCardId)
    : null;

  appEl.innerHTML = `
    <div class="gallery-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="gallery-back-home" class="btn-secondary">← Ana Sayfa</button>
          <span class="universe-logo-sm">${getUniverseLogoSvg(baseUniverse.id)}</span>
          <span class="universe-pill">${escapeHtml(baseUniverse.name)}</span>
          <span class="topbar-title">${filtered.length} / ${allChars.length} Kart${hiddenCount > 0 ? ` (${hiddenCount} gizli)` : ''}</span>
        </div>
        <div class="topbar-actions">
          <input
            id="gallery-search"
            class="gallery-search"
            type="search"
            value="${escapeHtml(uiState.gallery.search)}"
            placeholder="Karakter veya grup ara..."
          />
          <button type="button" id="toggle-add-card" class="btn-secondary">+ Yeni Kart Ekle</button>
          ${hasChanges ? '<button type="button" id="reset-gallery-custom" class="btn-secondary">Değişiklikleri Sıfırla</button>' : ''}
          <button type="button" id="gallery-start-setup" class="btn-primary">Bu Evrenle Draft Kur →</button>
        </div>
      </header>

      ${
        uiState.gallery.showAddForm
          ? `
        <form id="add-card-form" class="card-editor-bar">
          <h3>Yeni Kart Ekle (${escapeHtml(baseUniverse.name)})</h3>
          <div class="editor-grid">
            <input id="new-card-name" type="text" required placeholder="Kart Adı (örn. The Truman Show)" />
            <input id="new-card-faction" type="text" placeholder="Tür / Grup (örn. Dram)" />
            <input id="new-card-title" type="text" placeholder="Alt Başlık (örn. 1998 • Jim Carrey)" />
            <input id="new-card-image" type="url" placeholder="Görsel URL (isteğe bağlı)" />
          </div>
          <div class="editor-actions">
            <button type="submit" class="btn-primary btn-xs">Kartı Ekle</button>
            <button type="button" id="cancel-add-card" class="btn-secondary btn-xs">İptal</button>
          </div>
        </form>
      `
          : ''
      }

      ${
        editingCard
          ? `
        <form id="edit-card-form" class="card-editor-bar">
          <h3>Kartı Düzenle: ${escapeHtml(editingCard.name)}</h3>
          <div class="editor-grid">
            <input id="edit-card-name" type="text" required value="${escapeHtml(editingCard.name)}" placeholder="Kart Adı" />
            <input id="edit-card-faction" type="text" value="${escapeHtml(editingCard.faction || '')}" placeholder="Tür / Grup" />
            <input id="edit-card-title" type="text" value="${escapeHtml(editingCard.title || '')}" placeholder="Alt Başlık" />
            <input id="edit-card-image" type="url" value="${escapeHtml(editingCard.image || '')}" placeholder="Görsel URL" />
          </div>
          <div class="editor-actions">
            <button type="submit" class="btn-primary btn-xs">Kaydet</button>
            <button type="button" id="cancel-edit-card" class="btn-secondary btn-xs">İptal</button>
          </div>
        </form>
      `
          : ''
      }

      <div class="gallery-grid">
        ${filtered
          .map(
            (c, idx) => `
          <div class="gallery-card ${c.isHidden ? 'is-hidden' : ''}">
            <div class="gallery-img-wrap" style="--faction-color: ${getFactionColor(c.faction)}">
              <span class="gallery-idx">#${idx + 1}${c.isHidden ? ' • GİZLİ' : ''}</span>
              <div class="gallery-card-tools">
                <button type="button" class="gc-tool" data-hide-card="${escapeHtml(c.id)}" title="${c.isHidden ? 'Göster' : 'Drafttan Gizle'}">${c.isHidden ? '👁️' : '🙈'}</button>
                <button type="button" class="gc-tool" data-edit-card="${escapeHtml(c.id)}" title="Düzenle">✏️</button>
                <button type="button" class="gc-tool danger" data-delete-card="${escapeHtml(c.id)}" title="Sil">🗑️</button>
              </div>
              ${renderPortraitImg(c, 'gallery-img')}
            </div>
            <div class="gallery-card-body">
              <span class="gallery-faction" style="color: ${getFactionColor(c.faction)}">${escapeHtml(c.faction)}</span>
              <h4>${escapeHtml(c.name)}</h4>
              <p>${escapeHtml(c.title || '')}</p>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  document.getElementById('gallery-back-home').addEventListener('click', () => {
    uiState.gallery.showAddForm = false;
    uiState.gallery.editingCardId = null;
    uiState.screen = 'home';
    render();
  });

  document.getElementById('gallery-start-setup').addEventListener('click', () => {
    uiState.gallery.showAddForm = false;
    uiState.gallery.editingCardId = null;
    uiState.setup.universeId = baseUniverse.id;
    uiState.screen = 'setup';
    render();
  });

  document.getElementById('toggle-add-card').addEventListener('click', () => {
    uiState.gallery.showAddForm = !uiState.gallery.showAddForm;
    uiState.gallery.editingCardId = null;
    renderGallery();
  });

  const resetBtn = document.getElementById('reset-gallery-custom');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      resetUniverseCustomizations(baseUniverse.id);
      uiState.gallery.editingCardId = null;
      renderGallery();
    });
  }

  const addForm = document.getElementById('add-card-form');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      addCustomCard(baseUniverse.id, {
        name: document.getElementById('new-card-name').value,
        faction: document.getElementById('new-card-faction').value,
        title: document.getElementById('new-card-title').value,
        image: document.getElementById('new-card-image').value,
      });
      uiState.gallery.showAddForm = false;
      renderGallery();
    });
    document.getElementById('cancel-add-card').addEventListener('click', () => {
      uiState.gallery.showAddForm = false;
      renderGallery();
    });
  }

  const editForm = document.getElementById('edit-card-form');
  if (editForm && editingCard) {
    editForm.addEventListener('submit', (e) => {
      e.preventDefault();
      editCard(baseUniverse.id, editingCard.id, {
        name: document.getElementById('edit-card-name').value.trim(),
        faction: document.getElementById('edit-card-faction').value.trim() || editingCard.faction,
        title: document.getElementById('edit-card-title').value.trim(),
        image: document.getElementById('edit-card-image').value.trim() || null,
      });
      uiState.gallery.editingCardId = null;
      renderGallery();
    });
    document.getElementById('cancel-edit-card').addEventListener('click', () => {
      uiState.gallery.editingCardId = null;
      renderGallery();
    });
  }

  document.querySelectorAll('[data-hide-card]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleHideCard(baseUniverse.id, btn.dataset.hideCard);
      renderGallery();
    });
  });

  document.querySelectorAll('[data-edit-card]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.gallery.editingCardId = btn.dataset.editCard;
      uiState.gallery.showAddForm = false;
      renderGallery();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-delete-card]').forEach((btn) => {
    btn.addEventListener('click', () => {
      deleteCard(baseUniverse.id, btn.dataset.deleteCard);
      if (uiState.gallery.editingCardId === btn.dataset.deleteCard) {
        uiState.gallery.editingCardId = null;
      }
      renderGallery();
    });
  });

  const searchInput = document.getElementById('gallery-search');
  searchInput.addEventListener('input', (e) => {
    uiState.gallery.search = e.target.value;
    renderGallery();
    const el = document.getElementById('gallery-search');
    if (el) {
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  });
}

function renderSetup() {
  const selectedUniverse = getPlayableUniverse(getUniverseById(uiState.setup.universeId));
  const usedIds = getUsedIds(selectedUniverse.id);
  const usedSet = new Set(usedIds);
  const unusedChars = selectedUniverse.characters.filter((c) => !usedSet.has(c.id));

  // Count available cards per faction/sub-category (only show filter chips for factions with >= 6 cards)
  const factionCounts = new Map();
  unusedChars.forEach((c) => {
    const f = c.faction || 'Diğer';
    factionCounts.set(f, (factionCounts.get(f) || 0) + 1);
  });
  const factions = [...factionCounts.entries()].filter(([, count]) => count >= 6);

  // Clean up selectedFactions if any no longer exist
  const validFactions = uiState.setup.selectedFactions.filter((f) => factionCounts.has(f));
  uiState.setup.selectedFactions = validFactions;

  const activePoolCount =
    validFactions.length === 0
      ? unusedChars.length
      : unusedChars.filter((c) => validFactions.includes(c.faction)).length;

  const remainingDeck = activePoolCount;
  const maxTeamSize = Math.max(1, Math.floor(remainingDeck / 2));
  if (uiState.setup.teamSize > maxTeamSize) {
    uiState.setup.teamSize = Math.min(5, maxTeamSize);
  }

  appEl.innerHTML = `
    <div class="setup-shell">
      <div class="setup-card">
        <div class="setup-header">
          <div class="setup-nav">
            <button type="button" id="back-home-btn" class="btn-secondary btn-xs">← Ana Sayfa</button>
            <div class="setup-universe-badge">
              <span class="universe-logo-sm">${getUniverseLogoSvg(selectedUniverse.id)}</span>
              <span class="eyebrow" style="margin:0">${escapeHtml(selectedUniverse.name)}</span>
            </div>
            <button type="button" id="setup-view-gallery" class="btn-secondary btn-xs">Kartları Gör (${selectedUniverse.characters.length})</button>
          </div>
          <h1>${uiState.selectedGame === 'guess-who' ? 'Ben Kimim? Kurulumu' : 'Draft Kurulumu'}</h1>
          <p>${
            uiState.selectedGame === 'guess-who'
              ? `${remainingDeck} kartlık havuzdan rastgele <strong>${Math.min(uiState.setup.gwBoardSize, remainingDeck)} kart</strong> tahtaya dizilir. İki oyuncu da kendi gizli kartını seçer.`
              : `${remainingDeck} karakterlik mevcut desteden rastgele <strong>${uiState.setup.teamSize * 2} karakter</strong> gizlice seçilir. Sırayla tek tek çıkan karakterler için açık arttırma yapın.`
          }</p>
          ${
            usedIds.length > 0
              ? `<div class="deck-status-bar">
                  <span>Kenara ayrılan: <strong>${usedIds.length}</strong> kart • Kalan deste: <strong>${remainingDeck} / ${selectedUniverse.characters.length}</strong></span>
                  <button type="button" id="reset-deck-setup-btn" class="btn-secondary btn-xs">Desteyi Sıfırla</button>
                </div>`
              : ''
          }
        </div>

        <form id="setup-form" class="setup-form">
          <div class="field">
            <label>Oyun Modu</label>
            <div class="mode-toggle-row">
              <button type="button" class="chip ${uiState.online.mode === 'local' ? 'active' : ''}" data-game-mode="local">
                🖥️ Aynı Cihaz (Yan Yana)
              </button>
              <button type="button" class="chip ${uiState.online.mode === 'online' ? 'active' : ''}" data-game-mode="online">
                🌐 Online Oda (Uzaktan 2 Kişi)
              </button>
            </div>
          </div>

          <div class="field">
            <label for="universe-select">Evren</label>
            <select id="universe-select">
              ${UNIVERSES.map(
                (u) => `<option value="${u.id}" ${u.id === uiState.setup.universeId ? 'selected' : ''}>${escapeHtml(u.name)} (${getPlayableUniverse(u).characters.length} karakterlik havuz)</option>`
              ).join('')}
            </select>
          </div>

          ${
            factions.length > 1
              ? `<div class="field">
                  <label>Tür / Alt Kategori Filtresi <span class="hint">(İsteğe bağlı — boş bırakırsan tümü gelir)</span></label>
                  <div class="chip-row">
                    <button type="button" class="chip ${validFactions.length === 0 ? 'active' : ''}" data-faction-all="1">
                      Tümü (${unusedChars.length})
                    </button>
                    ${factions
                      .map(
                        ([f, count]) => `
                      <button type="button" class="chip ${validFactions.includes(f) ? 'active' : ''}" data-faction="${escapeHtml(f)}">
                        ${escapeHtml(f)} (${count})
                      </button>
                    `
                      )
                      .join('')}
                  </div>
                </div>`
              : ''
          }

          <div class="two-col">
            <div class="field">
              <label for="p1-name">${uiState.online.mode === 'online' ? 'Senin İsmin (Oda Sahibi)' : '1. Yarışmacı İsmi'}</label>
              <input id="p1-name" type="text" maxlength="24" value="${escapeHtml(uiState.setup.player1Name)}" placeholder="1. Yarışmacı" />
            </div>
            <div class="field">
              <label for="p2-name">${uiState.online.mode === 'online' ? '2. Yarışmacı (Odaya Katılan)' : '2. Yarışmacı İsmi'}</label>
              <input id="p2-name" type="text" maxlength="24" value="${escapeHtml(uiState.online.mode === 'online' ? 'Oda linkiyle katılacak' : uiState.setup.player2Name)}" placeholder="2. Yarışmacı" ${uiState.online.mode === 'online' ? 'disabled' : ''} />
            </div>
          </div>

          ${
            uiState.selectedGame === 'guess-who'
              ? `
            <div class="field">
              <label>Tahta Boyutu</label>
              <div class="chip-row">
                ${[16, 24, 32]
                  .map(
                    (sz) => `<button type="button" class="chip ${uiState.setup.gwBoardSize === sz ? 'active' : ''}" data-gw-size="${sz}" ${sz > remainingDeck ? 'disabled' : ''}>${sz} Kart${sz === 24 ? ' (Klasik)' : ''}</button>`
                  )
                  .join('')}
              </div>
              <small class="hint">Her oyuncu bu tahtadan kendi gizli karakterini seçer.</small>
            </div>
          `
              : `
            <div class="two-col">
              <div class="field">
                <label for="team-size">Kadro Sayısı (Kişi Başı)</label>
                <div class="chip-row">
                  ${[5, 6, 7, 8].map(
                    (n) => `<button type="button" class="chip ${uiState.setup.teamSize === n ? 'active' : ''}" data-team-size="${n}">${n}'li</button>`
                  ).join('')}
                  <input id="team-size" class="compact-num" type="number" min="1" max="${maxTeamSize}" value="${uiState.setup.teamSize}" />
                </div>
                <small class="hint">Sepete ${uiState.setup.teamSize * 2} gizli kart düşecek (maks. ${maxTeamSize}'li).</small>
              </div>

              <div class="field">
                <label for="starting-budget">Başlangıç Bütçesi ($)</label>
                <div class="chip-row">
                  ${[20, 25, 30, 40].map(
                    (b) => `<button type="button" class="chip ${uiState.setup.startingBudget === b ? 'active' : ''}" data-budget="${b}">$${b}</button>`
                  ).join('')}
                  <input id="starting-budget" class="compact-num" type="number" min="1" max="999" value="${uiState.setup.startingBudget}" />
                </div>
                <small class="hint">Bütçe biterse kalan slotlar $0 ile (rakip yönlendirmesiyle) dolar.</small>
              </div>
            </div>
          `
          }

          ${uiState.setup.error ? `<div class="error-banner">${escapeHtml(uiState.setup.error)}</div>` : ''}

          <button type="submit" class="btn-primary btn-large">
            ${
              uiState.online.mode === 'online'
                ? 'Online Oda Kur & Davet Linki Al'
                : uiState.selectedGame === 'guess-who'
                  ? 'Ben Kimim? Başlat'
                  : 'Draftı Başlat (İlk Başlayan Rastgele)'
            }
          </button>
        </form>
      </div>
    </div>
  `;

  const universeSelect = document.getElementById('universe-select');
  const p1Input = document.getElementById('p1-name');
  const p2Input = document.getElementById('p2-name');
  const teamSizeInput = document.getElementById('team-size');
  const budgetInput = document.getElementById('starting-budget');

  document.getElementById('back-home-btn').addEventListener('click', () => {
    uiState.screen = 'home';
    render();
  });

  document.getElementById('setup-view-gallery').addEventListener('click', () => {
    uiState.gallery.universeId = selectedUniverse.id;
    uiState.gallery.search = '';
    uiState.screen = 'gallery';
    render();
  });

  const resetDeckSetupBtn = document.getElementById('reset-deck-setup-btn');
  if (resetDeckSetupBtn) {
    resetDeckSetupBtn.addEventListener('click', () => {
      resetUsedIds(selectedUniverse.id);
      uiState.setup.error = '';
      renderSetup();
    });
  }

  universeSelect.addEventListener('change', (e) => {
    uiState.setup.universeId = e.target.value;
    uiState.setup.selectedFactions = [];
    renderSetup();
  });

  document.querySelectorAll('[data-game-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.online.mode = btn.dataset.gameMode;
      if (uiState.online.mode === 'local') {
        leaveOnlineSession();
        uiState.online.mode = 'local';
      }
      renderSetup();
    });
  });

  const allFactionBtn = document.querySelector('[data-faction-all]');
  if (allFactionBtn) {
    allFactionBtn.addEventListener('click', () => {
      uiState.setup.selectedFactions = [];
      uiState.setup.error = '';
      renderSetup();
    });
  }

  document.querySelectorAll('[data-faction]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.faction;
      const cur = new Set(uiState.setup.selectedFactions);
      if (cur.has(f)) cur.delete(f);
      else cur.add(f);
      uiState.setup.selectedFactions = [...cur];
      uiState.setup.error = '';
      renderSetup();
    });
  });

  p1Input.addEventListener('input', (e) => {
    uiState.setup.player1Name = e.target.value;
  });

  p2Input.addEventListener('input', (e) => {
    uiState.setup.player2Name = e.target.value;
  });

  document.querySelectorAll('[data-gw-size]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.setup.gwBoardSize = Number(btn.dataset.gwSize);
      uiState.setup.error = '';
      renderSetup();
    });
  });

  document.querySelectorAll('[data-team-size]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.setup.teamSize = Number(btn.dataset.teamSize);
      uiState.setup.error = '';
      renderSetup();
    });
  });

  if (teamSizeInput) {
    teamSizeInput.addEventListener('change', (e) => {
      const val = Math.max(1, Math.min(maxTeamSize, parseInt(e.target.value, 10) || 5));
      uiState.setup.teamSize = val;
      uiState.setup.error = '';
      renderSetup();
    });
  }

  document.querySelectorAll('[data-budget]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.setup.startingBudget = Number(btn.dataset.budget);
      uiState.setup.error = '';
      renderSetup();
    });
  });

  if (budgetInput) {
    budgetInput.addEventListener('change', (e) => {
      const val = Math.max(1, parseInt(e.target.value, 10) || 25);
      uiState.setup.startingBudget = val;
      uiState.setup.error = '';
      renderSetup();
    });
  }

  document.getElementById('setup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    try {
      const universe = getPlayableUniverse(getUniverseById(uiState.setup.universeId));
      const validFactions = uiState.setup.selectedFactions;
      const filteredChars =
        validFactions.length === 0
          ? universe.characters
          : universe.characters.filter((c) => validFactions.includes(c.faction));

      if (uiState.selectedGame === 'guess-who') {
        if (filteredChars.length < Math.min(16, uiState.setup.gwBoardSize)) {
          throw new Error(`Seçili destede ${filteredChars.length} kart var, en az 16 kart gerekiyor.`);
        }
        if (uiState.online.mode === 'online') {
          startHostLobby();
          return;
        }
        startLocalGuessWho({ ...universe, characters: filteredChars });
        return;
      }

      const poolSize = uiState.setup.teamSize * 2;
      if (filteredChars.length < poolSize) {
        throw new Error(`Seçili destede ${filteredChars.length} kart var, ${poolSize} kart gerekiyor.`);
      }

      if (uiState.online.mode === 'online') {
        startHostLobby();
        return;
      }

      startDraftWithAnimation({
        universe,
        player1Name: uiState.setup.player1Name,
        player2Name: uiState.setup.player2Name,
        teamSize: uiState.setup.teamSize,
        startingBudget: uiState.setup.startingBudget,
        includedFactions: uiState.setup.selectedFactions,
      });
    } catch (err) {
      uiState.setup.error = err.message;
      renderSetup();
    }
  });
}

function startHostLobby() {
  leaveOnlineSession();
  uiState.online.mode = 'online';
  uiState.online.role = 'host';
  uiState.online.code = generateRoomCode();
  uiState.online.statusText = 'Oda sunucusuna bağlanılıyor...';
  uiState.online.error = '';
  uiState.online.peerConnected = false;
  uiState.online.peerName = '';
  uiState.screen = 'host-lobby';
  render();

  uiState.online.session = createRoomSession({
    role: 'host',
    code: uiState.online.code,
    onReady: (code) => {
      uiState.online.code = code;
      uiState.online.statusText = '2. Oyuncu bekleniyor...';
      if (uiState.screen === 'host-lobby') renderHostLobby();
    },
    onPeerConnected: () => {
      uiState.online.peerConnected = true;
      uiState.online.statusText = 'Oyuncu bağlandı!';
      if (uiState.screen === 'host-lobby') renderHostLobby();
    },
    onMessage: (msg) => {
      if (!msg) return;
      if (msg.type === 'JOIN') {
        uiState.online.peerName = String(msg.name || '2. Yarışmacı').slice(0, 24);
        uiState.setup.player2Name = uiState.online.peerName;
        uiState.online.statusText = `${uiState.online.peerName} odaya katıldı!`;
        if (uiState.screen === 'host-lobby') renderHostLobby();
      } else if (msg.type === 'ACTION' && uiState.draft && uiState.draft.phase === 'drafting') {
        if (uiState.draft.auction.activeBidder !== 2) return;
        if (msg.action === 'bid') {
          placeBid(uiState.draft, 2, Number(msg.amount));
        } else if (msg.action === 'pass') {
          passOrLock(uiState.draft, 2);
        }
        syncHostState('STATE_UPDATE');
        render();
      } else if (msg.type === 'GW_ACTION' && uiState.gw) {
        if (msg.action === 'pick') pickSecretCard(uiState.gw, 2, msg.cardId);
        else if (msg.action === 'flip') toggleFlipCard(uiState.gw, 2, msg.cardId);
        else if (msg.action === 'ask') addQuestion(uiState.gw, 2, msg.text);
        else if (msg.action === 'answer') answerQuestion(uiState.gw, 2, msg.qaId, msg.answer);
        else if (msg.action === 'guess') makeGuess(uiState.gw, 2, msg.cardId);
        syncGuessWhoHost();
        render();
      }
    },
    onDisconnected: () => {
      uiState.online.peerConnected = false;
      uiState.online.error = '2. Oyuncu odadan ayrıldı veya bağlantı koptu.';
      render();
    },
    onError: (errMsg) => {
      uiState.online.error = errMsg;
      render();
    },
  });
}

function renderHostLobby() {
  const inviteUrl = buildInviteUrl(uiState.online.code);
  const selectedUniverse = getUniverseById(uiState.setup.universeId);

  appEl.innerHTML = `
    <div class="setup-shell">
      <div class="setup-card lobby-card">
        <div class="setup-nav">
          <button type="button" id="lobby-cancel-btn" class="btn-secondary btn-xs">← Kuruluma Dön</button>
          <span class="eyebrow">Online Oda Hazır</span>
        </div>

        <div class="lobby-code-box">
          <span class="stat-label">Oda Kodu</span>
          <div class="lobby-code">${escapeHtml(uiState.online.code)}</div>
          <div class="lobby-copy-row">
            <button type="button" id="copy-code-btn" class="btn-secondary btn-xs">
              ${uiState.online.copiedType === 'code' ? '✓ Kopyalandı' : 'Kodu Kopyala'}
            </button>
            <button type="button" id="copy-link-btn" class="btn-primary btn-xs">
              ${uiState.online.copiedType === 'link' ? '✓ Davet Linki Kopyalandı' : 'Davet Linkini Kopyala'}
            </button>
          </div>
          <small class="hint">${escapeHtml(inviteUrl)}</small>
        </div>

        <div class="lobby-summary">
          <div><strong>Oyun:</strong> ${uiState.selectedGame === 'guess-who' ? 'Ben Kimim? (Guess Who)' : 'Açık Arttırma Draft'}</div>
          <div><strong>Evren:</strong> ${escapeHtml(selectedUniverse.name)}</div>
          <div><strong>Ayar:</strong> ${uiState.selectedGame === 'guess-who' ? `${uiState.setup.gwBoardSize} Kartlık Tahta` : `${uiState.setup.teamSize}'li Takım • $${uiState.setup.startingBudget} Bütçe`}</div>
          <div><strong>1. Oyuncu:</strong> ${escapeHtml(uiState.setup.player1Name)}</div>
          <div><strong>2. Oyuncu:</strong> ${uiState.online.peerConnected ? `✅ ${escapeHtml(uiState.online.peerName || 'Bağlandı')}` : '⏳ Bekleniyor...'}</div>
        </div>

        ${uiState.online.error ? `<div class="error-banner">${escapeHtml(uiState.online.error)}</div>` : ''}

        <button type="button" id="host-start-draft-btn" class="btn-primary btn-large" ${!uiState.online.peerConnected ? 'disabled' : ''}>
          ${uiState.online.peerConnected ? (uiState.selectedGame === 'guess-who' ? 'Ben Kimim? Başlat (İki Tarafta Başlar)' : 'Draftı Başlat (İki Tarafta Başlar)') : '2. Oyuncunun Katılması Bekleniyor...'}
        </button>
      </div>
    </div>
  `;

  document.getElementById('lobby-cancel-btn').addEventListener('click', () => {
    leaveOnlineSession();
    uiState.online.mode = 'online';
    uiState.screen = 'setup';
    render();
  });

  document.getElementById('copy-code-btn').addEventListener('click', async () => {
    await navigator.clipboard?.writeText(uiState.online.code).catch(() => {});
    uiState.online.copiedType = 'code';
    renderHostLobby();
  });

  document.getElementById('copy-link-btn').addEventListener('click', async () => {
    await navigator.clipboard?.writeText(inviteUrl).catch(() => {});
    uiState.online.copiedType = 'link';
    renderHostLobby();
  });

  document.getElementById('host-start-draft-btn').addEventListener('click', () => {
    if (!uiState.online.peerConnected) return;
    const universe = getPlayableUniverse(getUniverseById(uiState.setup.universeId));
    const validFactions = uiState.setup.selectedFactions;
    const filteredChars =
      validFactions.length === 0
        ? universe.characters
        : universe.characters.filter((c) => validFactions.includes(c.faction));

    if (uiState.selectedGame === 'guess-who') {
      startOnlineGuessWho({ ...universe, characters: filteredChars });
      return;
    }

    startDraftWithAnimation({
      universe,
      player1Name: uiState.setup.player1Name,
      player2Name: uiState.online.peerName || '2. Yarışmacı',
      teamSize: uiState.setup.teamSize,
      startingBudget: uiState.setup.startingBudget,
      includedFactions: uiState.setup.selectedFactions,
    });
  });
}

function renderJoinRoom() {
  const isConnected = uiState.online.peerConnected;

  appEl.innerHTML = `
    <div class="setup-shell">
      <div class="setup-card lobby-card">
        <div class="setup-nav">
          <button type="button" id="join-back-home" class="btn-secondary btn-xs">← Ana Sayfa</button>
          <span class="eyebrow">Online Odaya Katıl</span>
        </div>

        <div class="setup-header" style="margin-bottom: 14px;">
          <h1>Odaya Bağlan</h1>
          <p>Oda sahibinden aldığın 4 haneli oda kodunu ve kendi ismini gir.</p>
        </div>

        ${
          !isConnected
            ? `
          <form id="join-room-form" class="setup-form">
            <div class="two-col">
              <div class="field">
                <label for="join-code-input">Oda Kodu</label>
                <input id="join-code-input" type="text" maxlength="6" required value="${escapeHtml(uiState.online.joinCode)}" placeholder="ör. K7M2" />
              </div>
              <div class="field">
                <label for="join-name-input">Senin İsmin</label>
                <input id="join-name-input" type="text" maxlength="24" required value="${escapeHtml(uiState.online.guestInputName)}" placeholder="2. Yarışmacı" />
              </div>
            </div>
            ${uiState.online.error ? `<div class="error-banner">${escapeHtml(uiState.online.error)}</div>` : ''}
            <button type="submit" class="btn-primary btn-large">Odaya Bağlan</button>
          </form>
        `
            : `
          <div class="lobby-summary">
            <div><strong>Oda Kodu:</strong> ${escapeHtml(uiState.online.code)}</div>
            <div><strong>İsmin:</strong> ${escapeHtml(uiState.online.guestInputName)}</div>
            <div><strong>Durum:</strong> ✅ Bağlanıldı! Oda sahibinin draftı başlatması bekleniyor...</div>
          </div>
          ${uiState.online.error ? `<div class="error-banner">${escapeHtml(uiState.online.error)}</div>` : ''}
        `
        }
      </div>
    </div>
  `;

  document.getElementById('join-back-home').addEventListener('click', () => {
    leaveOnlineSession();
    uiState.online.mode = 'local';
    uiState.screen = 'home';
    render();
  });

  const joinForm = document.getElementById('join-room-form');
  if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = normalizeRoomCode(document.getElementById('join-code-input').value);
      const guestName = document.getElementById('join-name-input').value.trim() || '2. Yarışmacı';
      if (code.length < 4) {
        uiState.online.error = 'Lütfen geçerli bir oda kodu gir.';
        renderJoinRoom();
        return;
      }

      leaveOnlineSession();
      uiState.online.mode = 'online';
      uiState.online.role = 'guest';
      uiState.online.code = code;
      uiState.online.joinCode = code;
      uiState.online.guestInputName = guestName;
      uiState.online.error = '';

      uiState.online.session = createRoomSession({
        role: 'guest',
        code,
        guestName,
        onPeerConnected: () => {
          uiState.online.peerConnected = true;
          uiState.online.error = '';
          if (uiState.screen === 'join-room') renderJoinRoom();
        },
        onMessage: (msg) => {
          if (!msg) return;
          if (msg.type === 'START_DRAW' && msg.snapshot) {
            clearDrawTimers();
            uiState.guestSnapshot = msg.snapshot;
            uiState.screen = 'drawing';
            render();
          } else if (msg.type === 'STATE_UPDATE' && msg.snapshot) {
            uiState.guestSnapshot = msg.snapshot;
            if (uiState.screen !== 'drawing') {
              uiState.screen = 'draft';
              render();
            }
          } else if (msg.type === 'GW_STATE' && msg.view) {
            uiState.gwGuestView = msg.view;
            uiState.selectedGame = 'guess-who';
            uiState.screen = 'guess-who';
            render();
          }
        },
        onDisconnected: () => {
          uiState.online.peerConnected = false;
          uiState.online.error = 'Oda sahibiyle bağlantı kesildi.';
          render();
        },
        onError: (errMsg) => {
          uiState.online.error = errMsg;
          render();
        },
      });
    });
  }
}

function renderPlayerPanel(state, playerId) {
  const player = state.players[playerId];
  const { teamSize } = state.config;
  const emptySlots = getEmptySlots(state, playerId);
  const maxBid = getMaxBid(state, playerId);
  const isTurn = state.auction && state.auction.activeBidder === playerId;
  const isHighest = state.auction && state.auction.highestBidder === playerId;

  const filledHtml = player.team
    .map(
      (entry, idx) => `
      <div class="roster-item">
        <span class="slot-num">${idx + 1}</span>
        ${renderPortraitImg(entry.character, 'roster-avatar')}
        <div class="roster-info">
          <div class="roster-name">${escapeHtml(entry.character.name)}</div>
          <div class="roster-faction" style="color: ${getFactionColor(entry.character.faction)}">${escapeHtml(entry.character.faction)}</div>
        </div>
        <span class="price-pill">$${entry.price}</span>
      </div>
    `
    )
    .join('');

  const emptyHtml = Array.from({ length: emptySlots }, (_, i) => {
    const slotNum = player.team.length + i + 1;
    return `
      <div class="roster-item empty">
        <span class="slot-num">${slotNum}</span>
        <span class="empty-label">Boş Slot</span>
      </div>
    `;
  }).join('');

  return `
    <aside class="panel player-panel ${isTurn ? 'is-turn' : ''} ${isHighest ? 'is-highest' : ''}">
      <div class="player-header">
        <div>
          <div class="player-tag">${playerId}. Yarışmacı</div>
          <h2 class="player-name">${escapeHtml(player.name)}</h2>
        </div>
        ${isTurn ? '<span class="status-badge turn">SIRA SENDE</span>' : isHighest ? '<span class="status-badge lead">EN YÜKSEK</span>' : ''}
      </div>

      <div class="stats-row">
        <div class="stat-box">
          <span class="stat-label">Kalan Bütçe</span>
          <span class="stat-value ${player.budget === 0 ? 'budget-zero' : 'budget'}">$${player.budget}</span>
        </div>
        <div class="stat-box">
          <span class="stat-label">Kadro</span>
          <span class="stat-value">${player.team.length} / ${teamSize}</span>
        </div>
        <div class="stat-box">
          <span class="stat-label">Maks. Teklif</span>
          <span class="stat-value">$${maxBid}</span>
        </div>
      </div>

      <div class="roster-list">
        ${filledHtml}
        ${emptyHtml}
      </div>
    </aside>
  `;
}

function renderCenterPanel(state) {
  const isGuest = isOnlineMatch() && uiState.online.role === 'guest';
  const character = isGuest ? state.currentCharacter : getCurrentCharacter(state);
  const poolLen = isGuest ? state.config.poolLength : state.matchPool.length;
  const { auction } = state;
  const myId = getMyPlayerId();
  const isMyTurn = !isOnlineMatch() || auction.activeBidder === myId;
  const activePlayer = state.players[auction.activeBidder];
  const otherId = auction.activeBidder === 1 ? 2 : 1;
  const otherPlayer = state.players[otherId];
  const highestPlayer = auction.highestBidder ? state.players[auction.highestBidder] : null;
  const maxBid = getMaxBid(state, auction.activeBidder);
  const minBid = auction.highestBidder === null ? 1 : auction.currentBid + 1;
  const canBid = maxBid >= minBid;

  let statusText = '';
  if (auction.onlyOneNeeds) {
    const autoPrice = activePlayer.budget > 0 ? 1 : 0;
    statusText = `Rakip kadrosunu doldurdu. <strong>${escapeHtml(activePlayer.name)}</strong> kalan karakteri $${autoPrice} ile alır.`;
  } else if (auction.bothZeroBudget) {
    statusText = `İki tarafın da bütçesi tükendi ($0). Sıra: <strong>${escapeHtml(activePlayer.name)}</strong>`;
  } else if (auction.opponentZeroBudget) {
    statusText = `<strong>${escapeHtml(otherPlayer.name)}</strong> bütçesi $0! <strong>${escapeHtml(activePlayer.name)}</strong> alabilir veya $0 ile rakibe yönlendirebilir.`;
  } else if (auction.highestBidder === null) {
    statusText = `Açılış bekleniyor — Sıra: <strong>${escapeHtml(activePlayer.name)}</strong>`;
  } else {
    statusText = `Mevcut Teklif: <strong class="bid-highlight">$${auction.currentBid}</strong> (${escapeHtml(highestPlayer.name)}) — Sıra: <strong>${escapeHtml(activePlayer.name)}</strong>`;
  }

  let quickButtonsHtml = '';
  if (auction.onlyOneNeeds) {
    const autoPrice = activePlayer.budget > 0 ? 1 : 0;
    quickButtonsHtml = `
      <button id="pass-lock-btn" class="btn-primary btn-large">$${autoPrice} ile Takıma Al</button>
    `;
  } else if (auction.bothZeroBudget) {
    quickButtonsHtml = `
      <button id="pass-lock-btn" class="btn-primary btn-large">$0 ile Takıma Yaz</button>
    `;
  } else if (auction.highestBidder === null) {
    const amounts = [1, 2, 3, 5];
    quickButtonsHtml = `
      <div class="bid-buttons">
        ${amounts
          .map(
            (amt) => `<button class="btn-bid ${amt === 1 ? 'btn-open' : ''}" data-bid="${amt}" ${amt > maxBid ? 'disabled' : ''}>${auction.opponentZeroBudget ? `$${amt} ile Al` : `$${amt} ile Aç`}</button>`
          )
          .join('')}
      </div>
    `;
  } else {
    const increments = [1, 2, 5];
    quickButtonsHtml = `
      <div class="bid-buttons">
        ${increments
          .map((inc) => {
            const target = auction.currentBid + inc;
            return `<button class="btn-bid" data-bid="${target}" ${target > maxBid ? 'disabled' : ''}>+$${inc} ($${target})</button>`;
          })
          .join('')}
      </div>
    `;
  }

  const showCustom = !auction.onlyOneNeeds && !auction.bothZeroBudget;
  const showPassButton =
    auction.highestBidder !== null || auction.opponentZeroBudget;

  let passButtonLabel = '';
  if (auction.highestBidder !== null) {
    passButtonLabel = `İsteme — ${escapeHtml(highestPlayer.name)}'a $${auction.currentBid}'a Kilitle`;
  } else if (auction.opponentZeroBudget) {
    passButtonLabel = `$0 ile ${escapeHtml(otherPlayer.name)} Takımına Yönlendir`;
  }

  return `
    <main class="panel center-panel">
      <div class="round-pill">
        Karakter ${state.currentIndex + 1} / ${poolLen}
      </div>

      <div class="character-stage">
        <div class="character-frame" style="--faction-color: ${getFactionColor(character.faction)}">
          ${renderPortraitImg(character, 'stage-img')}
        </div>
        <div class="character-meta">
          <span class="faction-badge" style="border-color: ${getFactionColor(character.faction)}; color: ${getFactionColor(character.faction)}">
            ${escapeHtml(character.faction)}
          </span>
          <h2 class="character-name">${escapeHtml(character.name)}</h2>
          <p class="character-title">${escapeHtml(character.title || '')}</p>
        </div>
      </div>

      <div class="auction-box">
        <div class="auction-status">${statusText}</div>

        ${
          isMyTurn
            ? `
          ${quickButtonsHtml}

          ${
            showCustom
              ? `
            <form id="custom-bid-form" class="custom-bid-row">
              <input
                id="custom-bid-input"
                type="number"
                min="${minBid}"
                max="${Math.max(minBid, maxBid)}"
                value="${canBid ? minBid : ''}"
                placeholder="Özel $"
                ${!canBid ? 'disabled' : ''}
              />
              <button type="submit" class="btn-secondary" ${!canBid ? 'disabled' : ''}>
                ${auction.highestBidder === null ? (auction.opponentZeroBudget ? 'Al' : 'Teklif Aç') : 'Arttır'}
              </button>
            </form>
          `
              : ''
          }

          ${
            showPassButton
              ? `
            <button id="pass-lock-btn" class="btn-pass">
              ${passButtonLabel}
            </button>
          `
              : ''
          }
        `
            : `<div class="waiting-turn-banner">⏳ ${escapeHtml(activePlayer.name)} hamlesini yapıyor...</div>`
        }
      </div>

      <div class="log-box">
        ${state.logs.slice(0, 3).map((line) => `<div class="log-line">${escapeHtml(line)}</div>`).join('')}
      </div>
    </main>
  `;
}

function renderFinishedScreen(state) {
  const isGuest = isOnlineMatch() && uiState.online.role === 'guest';
  if (!isGuest && !state.recordedToDeck) {
    addUsedIds(
      state.universe.id,
      state.matchPool.map((c) => c.id)
    );
    state.recordedToDeck = true;
  }

  const usedCount = getUsedIds(state.universe.id).length;
  const totalCount = isGuest ? state.universe.totalCount : state.universe.characters.length;
  const remainingCount = Math.max(0, totalCount - usedCount);
  const neededForNext = state.config.teamSize * 2;
  const canContinueDeck = remainingCount >= neededForNext;

  const renderSummaryCard = (player) => {
    const spent = state.config.startingBudget - player.budget;
    return `
      <div class="summary-card">
        <div class="summary-card-header">
          <div>
            <span class="player-tag">${player.id}. Yarışmacı</span>
            <h2>${escapeHtml(player.name)}</h2>
          </div>
          <div class="summary-totals">
            <span>Harcanan: <strong>$${spent}</strong></span>
            <span>Kalan: <strong class="budget">$${player.budget}</strong></span>
          </div>
        </div>
        <div class="summary-list">
          ${player.team
            .map(
              (entry, idx) => `
            <div class="roster-item">
              <span class="slot-num">${idx + 1}</span>
              ${renderPortraitImg(entry.character, 'roster-avatar')}
              <div class="roster-info">
                <div class="roster-name">${escapeHtml(entry.character.name)}</div>
                <div class="roster-faction" style="color: ${getFactionColor(entry.character.faction)}">${escapeHtml(entry.character.faction)}</div>
              </div>
              <span class="price-pill">$${entry.price}</span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  };

  appEl.innerHTML = `
    <div class="draft-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <span class="universe-pill">${escapeHtml(state.universe.name)}</span>
          <span class="topbar-title">Draft Tamamlandı</span>
        </div>
        <div class="topbar-actions">
          ${
            !isGuest
              ? `
            <button id="continue-deck-btn" class="btn-primary" ${!canContinueDeck ? 'disabled' : ''}>
              Aynı Desteden Devam Et (Kalan ${remainingCount} Kart)
            </button>
            <button id="replay-fresh-btn" class="btn-secondary">
              Desteyi Sıfırla & Yeni Draft (${totalCount} Kart)
            </button>
            <button id="back-setup-btn" class="btn-secondary">Kuruluma Dön</button>
          `
              : `<span class="topbar-title">Oda sahibinin yeni tur başlatması bekleniyor...</span>`
          }
          <button id="go-home-btn" class="btn-secondary">${isOnlineMatch() ? 'Odadan Ayrıl' : 'Ana Sayfa'}</button>
        </div>
      </header>

      ${uiState.online.error ? `<div class="error-banner" style="margin-bottom: 14px;">${escapeHtml(uiState.online.error)}</div>` : ''}

      <div class="summary-grid">
        ${renderSummaryCard(state.players[1])}
        ${renderSummaryCard(state.players[2])}
      </div>
    </div>
  `;

  const continueBtn = document.getElementById('continue-deck-btn');
  if (continueBtn) {
    continueBtn.addEventListener('click', () => {
      if (!canContinueDeck) return;
      const universe = getPlayableUniverse(getUniverseById(state.universe.id));
      startDraftWithAnimation({
        universe,
        player1Name: state.players[1].name,
        player2Name: state.players[2].name,
        teamSize: state.config.teamSize,
        startingBudget: state.config.startingBudget,
        includedFactions: state.config.includedFactions || [],
        resetDeck: false,
      });
    });
  }

  const freshBtn = document.getElementById('replay-fresh-btn');
  if (freshBtn) {
    freshBtn.addEventListener('click', () => {
      const universe = getPlayableUniverse(getUniverseById(state.universe.id));
      startDraftWithAnimation({
        universe,
        player1Name: state.players[1].name,
        player2Name: state.players[2].name,
        teamSize: state.config.teamSize,
        startingBudget: state.config.startingBudget,
        includedFactions: state.config.includedFactions || [],
        resetDeck: true,
      });
    });
  }

  const backSetupBtn = document.getElementById('back-setup-btn');
  if (backSetupBtn) {
    backSetupBtn.addEventListener('click', () => {
      clearDrawTimers();
      leaveOnlineSession();
      uiState.screen = 'setup';
      render();
    });
  }

  document.getElementById('go-home-btn').addEventListener('click', () => {
    clearDrawTimers();
    leaveOnlineSession();
    uiState.screen = 'home';
    render();
  });
}

function renderDraft() {
  const isGuest = isOnlineMatch() && uiState.online.role === 'guest';
  const state = isGuest ? uiState.guestSnapshot : uiState.draft;
  if (!state) {
    uiState.screen = 'home';
    render();
    return;
  }
  if (state.phase === 'finished') {
    renderFinishedScreen(state);
    return;
  }

  appEl.innerHTML = `
    <div class="draft-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <span class="universe-logo-sm">${getUniverseLogoSvg(state.universe.id)}</span>
          <span class="universe-pill">${escapeHtml(state.universe.name)}</span>
          <span class="topbar-title">${state.config.teamSize}'li Takım • $${state.config.startingBudget} Bütçe${isOnlineMatch() ? ` • 🌐 Oda: ${escapeHtml(uiState.online.code)}` : ''}</span>
        </div>
        <div class="topbar-actions">
          ${!isGuest ? '<button id="restart-btn" class="btn-secondary">Kurulum</button>' : ''}
          <button id="draft-home-btn" class="btn-secondary">${isOnlineMatch() ? 'Odadan Ayrıl' : 'Ana Sayfa'}</button>
        </div>
      </header>

      ${uiState.online.error ? `<div class="error-banner" style="margin-bottom: 14px;">${escapeHtml(uiState.online.error)}</div>` : ''}

      <div class="three-panel-grid">
        ${renderPlayerPanel(state, 1)}
        ${renderCenterPanel(state)}
        ${renderPlayerPanel(state, 2)}
      </div>
    </div>
  `;

  const restartBtn = document.getElementById('restart-btn');
  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      clearDrawTimers();
      leaveOnlineSession();
      uiState.screen = 'setup';
      render();
    });
  }

  document.getElementById('draft-home-btn').addEventListener('click', () => {
    clearDrawTimers();
    leaveOnlineSession();
    uiState.screen = 'home';
    render();
  });

  const handleBidAction = (amt) => {
    if (isGuest) {
      uiState.online.session?.send({ type: 'ACTION', action: 'bid', amount: amt });
      return;
    }
    placeBid(state, state.auction.activeBidder, amt);
    syncHostState('STATE_UPDATE');
    render();
  };

  const handlePassAction = () => {
    if (isGuest) {
      uiState.online.session?.send({ type: 'ACTION', action: 'pass' });
      return;
    }
    passOrLock(state, state.auction.activeBidder);
    syncHostState('STATE_UPDATE');
    render();
  };

  document.querySelectorAll('[data-bid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      handleBidAction(Number(btn.dataset.bid));
    });
  });

  const customForm = document.getElementById('custom-bid-form');
  if (customForm) {
    customForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('custom-bid-input');
      const amt = parseInt(input.value, 10);
      if (!Number.isNaN(amt)) {
        handleBidAction(amt);
      }
    });
  }

  const passBtn = document.getElementById('pass-lock-btn');
  if (passBtn) {
    passBtn.addEventListener('click', handlePassAction);
  }
}

function setUniverseBackdrop(universeId) {
  if (!universeId) {
    delete document.body.dataset.universe;
    document.body.style.removeProperty('--universe-bg');
    return;
  }
  document.body.dataset.universe = universeId;
  document.body.style.setProperty('--universe-bg', `url('${getUniverseBackgroundUrl(universeId)}')`);
}

function startLocalGuessWho(universe) {
  uiState.gw = createGuessWhoState({
    universe,
    boardSize: uiState.setup.gwBoardSize,
    player1Name: uiState.setup.player1Name,
    player2Name: uiState.setup.player2Name,
    isOnline: false,
  });
  uiState.gwUi = { localActivePlayer: 1, hideSecret: true, guessMode: false };
  uiState.screen = 'guess-who';
  render();
}

function startOnlineGuessWho(universe) {
  uiState.gw = createGuessWhoState({
    universe,
    boardSize: uiState.setup.gwBoardSize,
    player1Name: uiState.setup.player1Name,
    player2Name: uiState.online.peerName || '2. Oyuncu',
    isOnline: true,
  });
  uiState.gwUi = { localActivePlayer: 1, hideSecret: false, guessMode: false };
  uiState.screen = 'guess-who';
  syncGuessWhoHost();
  render();
}

function renderGuessWho() {
  const isGuest = isOnlineMatch() && uiState.online.role === 'guest';
  const view = isGuest
    ? uiState.gwGuestView
    : uiState.gw
      ? buildGuessWhoPublicForPlayer(
          uiState.gw,
          uiState.gw.isOnline ? 1 : uiState.gwUi.localActivePlayer
        )
      : null;

  if (!view) {
    uiState.screen = 'home';
    render();
    return;
  }

  const myId = view.isOnline ? (isGuest ? 2 : 1) : uiState.gwUi.localActivePlayer;
  const oppId = myId === 1 ? 2 : 1;
  const myPlayer = view.players[myId];
  const oppPlayer = view.players[oppId];
  const mySecretCard = view.mySecretId ? view.board.find((c) => c.id === view.mySecretId) : null;
  const flippedSet = new Set(view.myFlippedIds || []);
  const openCount = view.boardSize - flippedSet.size;

  const dealKey = `${view.universe.id}:${view.phase}:${myId}:${view.board.map((c) => c.id).join(',')}`;
  const existingGrid = document.querySelector('.gw-board-grid');
  const shouldAnimateDeal = !existingGrid || existingGrid.dataset.dealKey !== dealKey;

  const dispatchGw = (action, payload = {}) => {
    if (isGuest) {
      uiState.online.session?.send({ type: 'GW_ACTION', action, ...payload });
      return;
    }
    if (action === 'pick') pickSecretCard(uiState.gw, myId, payload.cardId);
    else if (action === 'flip') toggleFlipCard(uiState.gw, myId, payload.cardId);
    else if (action === 'ask') addQuestion(uiState.gw, myId, payload.text);
    else if (action === 'answer') answerQuestion(uiState.gw, myId, payload.qaId, payload.answer);
    else if (action === 'guess') makeGuess(uiState.gw, myId, payload.cardId);
    if (view.isOnline) syncGuessWhoHost();
    if (action !== 'flip') {
      render();
    }
  };

  let phaseBanner = '';
  if (view.phase === 'picking') {
    if (!mySecretCard) {
      phaseBanner = `<strong>1. Adım:</strong> Tahtadan kendi gizli karakterini seç! (Rakip göremeyecek)`;
    } else if (!view.oppHasPicked) {
      phaseBanner = `✅ Gizli kartın seçildi: <strong>${escapeHtml(mySecretCard.name)}</strong>. ${escapeHtml(oppPlayer.name)} seçimi bekleniyor...`;
    }
  } else if (view.phase === 'playing') {
    if (uiState.gwUi.guessMode) {
      phaseBanner = `🎯 <strong>Tahmin Modu Açık:</strong> ${escapeHtml(oppPlayer.name)} oyuncusunun gizli kartı olduğunu düşündüğün karta tıkla! (Yanlış tahmin oyunu kaybettirir)`;
    } else {
      phaseBanner = `Kartlara tıklayarak kapatıp açabilirsin • Açık kartın: <strong>${openCount}/${view.boardSize}</strong> • Rakibin açık kartı: <strong>${view.oppOpenCount}/${view.boardSize}</strong>`;
    }
  }

  // If we are already in playing phase with the same board, patch in-place so 3D flip transitions animate smoothly
  if (
    view.phase === 'playing' &&
    existingGrid &&
    existingGrid.dataset.dealKey === dealKey &&
    document.getElementById('gw-guess-btn')
  ) {
    existingGrid.querySelectorAll('[data-gw-card]').forEach((cardEl) => {
      const cid = cardEl.dataset.gwCard;
      cardEl.classList.toggle('flipped', flippedSet.has(cid));
      cardEl.classList.toggle('guessable', uiState.gwUi.guessMode);
    });
    const bannerEl = document.querySelector('.gw-status-banner');
    if (bannerEl) {
      bannerEl.className = `gw-status-banner ${uiState.gwUi.guessMode ? 'guess-active' : ''}`;
      bannerEl.innerHTML = phaseBanner;
    }
    const qaListEl = document.querySelector('.gw-qa-list');
    if (qaListEl) {
      qaListEl.innerHTML =
        view.qaList.length === 0
          ? '<div class="hint" style="text-align:center; padding: 14px 0;">Henüz soru sorulmadı.</div>'
          : view.qaList
              .map((q) => {
                const isIncoming = q.askerId !== myId && q.answer === null && view.phase === 'playing';
                return `
                  <div class="gw-qa-item">
                    <div class="gw-qa-q"><strong>${escapeHtml(q.askerName)}:</strong> ${escapeHtml(q.text)}</div>
                    ${
                      q.answer
                        ? `<span class="gw-qa-ans ${q.answer === 'Evet' ? 'yes' : 'no'}">${q.answer}</span>`
                        : isIncoming
                          ? `<div class="gw-qa-reply-btns">
                              <button type="button" class="btn-yes" data-gw-ans="Evet" data-qa-id="${q.id}">Evet</button>
                              <button type="button" class="btn-no" data-gw-ans="Hayır" data-qa-id="${q.id}">Hayır</button>
                            </div>`
                          : `<span class="hint">Cevap bekleniyor...</span>`
                    }
                  </div>
                `;
              })
              .join('');
      qaListEl.querySelectorAll('[data-gw-ans]').forEach((btn) => {
        btn.addEventListener('click', () => {
          dispatchGw('answer', { qaId: btn.dataset.qaId, answer: btn.dataset.gwAns });
        });
      });
    }
    return;
  }

  appEl.innerHTML = `
    <div class="gw-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <span class="universe-logo-sm">${getUniverseLogoSvg(view.universe.id)}</span>
          <span class="universe-pill">${escapeHtml(view.universe.name)} • Ben Kimim?</span>
          <span class="topbar-title">${view.boardSize} Kart${view.isOnline ? ` • 🌐 Oda: ${escapeHtml(uiState.online.code)}` : ' • 🖥️ Aynı Cihaz'}</span>
        </div>
        <div class="topbar-actions">
          ${
            !view.isOnline && view.phase !== 'finished'
              ? `<button id="gw-switch-player" class="btn-secondary">Sırayı Değiştir (${escapeHtml(myPlayer.name)})</button>`
              : ''
          }
          ${!isGuest ? '<button id="gw-restart-setup" class="btn-secondary">Kurulum</button>' : ''}
          <button id="gw-home-btn" class="btn-secondary">${view.isOnline ? 'Odadan Ayrıl' : 'Ana Sayfa'}</button>
        </div>
      </header>

      ${uiState.online.error ? `<div class="error-banner" style="margin-bottom: 12px;">${escapeHtml(uiState.online.error)}</div>` : ''}

      ${
        view.phase === 'finished'
          ? `
        <div class="gw-finish-card">
          <span class="eyebrow">Oyun Bitti</span>
          <h2>🏆 Kazanan: ${escapeHtml(view.players[view.winnerId].name)}</h2>
          <p>${escapeHtml(view.winReason)}</p>

          <div class="gw-reveal-grid">
            ${[1, 2]
              .map((pid) => {
                const secCard = view.board.find((c) => c.id === view.revealedSecrets[pid]);
                return `
                <div class="gw-reveal-box">
                  <span class="player-tag">${escapeHtml(view.players[pid].name)} Gizli Kartı</span>
                  ${secCard ? renderPortraitImg(secCard, 'gw-reveal-img') : ''}
                  <strong>${escapeHtml(secCard?.name || '?')}</strong>
                </div>
              `;
              })
              .join('')}
          </div>

          <div class="topbar-actions" style="justify-content: center; margin-top: 16px;">
            ${!isGuest ? '<button id="gw-rematch-btn" class="btn-primary">Yeni El Başlat (Yeni Kartlar)</button>' : '<span class="topbar-title">Oda sahibinin yeni el başlatması bekleniyor...</span>'}
          </div>
        </div>
      `
          : `
        <div class="gw-hud">
          <div class="gw-secret-pill">
            ${
              mySecretCard
                ? `
              ${
                uiState.gwUi.hideSecret
                  ? `<div class="gw-secret-hidden">🙈 Gizli Kartın Saklı</div>`
                  : `
                ${renderPortraitImg(mySecretCard, 'gw-secret-thumb')}
                <div>
                  <span class="player-tag">${escapeHtml(myPlayer.name)} • Gizli Kartın</span>
                  <strong>${escapeHtml(mySecretCard.name)}</strong>
                </div>
              `
              }
              <button type="button" id="gw-toggle-secret" class="btn-secondary btn-xs">
                ${uiState.gwUi.hideSecret ? '👁️ Göster' : '🙈 Gizle'}
              </button>
            `
                : `<span class="hint">Henüz gizli kart seçmedin</span>`
            }
          </div>

          <div class="gw-status-banner ${uiState.gwUi.guessMode ? 'guess-active' : ''}">${phaseBanner}</div>

          ${
            view.phase === 'playing'
              ? `
            <button type="button" id="gw-guess-btn" class="${uiState.gwUi.guessMode ? 'btn-secondary' : 'btn-primary'}">
              ${uiState.gwUi.guessMode ? 'Tahmini İptal Et' : '🎯 Rakibi Tahmin Et'}
            </button>
          `
              : ''
          }
        </div>

        <div class="gw-main-layout">
          <div class="gw-board-grid" data-deal-key="${escapeHtml(dealKey)}">
            ${view.board
              .map((c, idx) => {
                const isFlipped = flippedSet.has(c.id);
                const isMySecret = view.mySecretId === c.id;
                return `
                <button
                  type="button"
                  class="gw-card ${isFlipped ? 'flipped' : ''} ${isMySecret ? 'my-secret' : ''} ${uiState.gwUi.guessMode ? 'guessable' : ''} ${shouldAnimateDeal ? 'deal-in' : ''}"
                  style="--i: ${idx}"
                  data-gw-card="${escapeHtml(c.id)}"
                >
                  <div class="gw-card-inner">
                    <div class="gw-card-front">
                      <div class="gw-card-img-wrap">
                        ${isMySecret && !uiState.gwUi.hideSecret ? '<span class="gw-secret-tag">SENİN KARTIN</span>' : ''}
                        ${renderPortraitImg(c, 'gw-card-img')}
                      </div>
                      <div class="gw-card-name">${escapeHtml(c.name)}</div>
                    </div>
                    <div class="gw-card-back">
                      <div class="gw-card-back-emblem">?</div>
                      <div class="gw-card-back-badge">ELENDİ</div>
                      <div class="gw-card-back-name">${escapeHtml(c.name)}</div>
                    </div>
                  </div>
                </button>
              `;
              })
              .join('')}
          </div>

          <aside class="panel gw-qa-panel">
            <h3>Soru – Cevap (Evet / Hayır)</h3>
            <p class="hint">İster sesli konuşarak kartları kapat, ister buradan yazılı sor.</p>
            ${
              view.phase === 'playing'
                ? `
              <form id="gw-ask-form" class="gw-ask-form">
                <input id="gw-ask-input" type="text" maxlength="120" required placeholder="Örn: Gözlüklü mü?" />
                <button type="submit" class="btn-primary btn-xs">Sor</button>
              </form>
            `
                : ''
            }
            <div class="gw-qa-list">
              ${
                view.qaList.length === 0
                  ? '<div class="hint" style="text-align:center; padding: 14px 0;">Henüz soru sorulmadı.</div>'
                  : view.qaList
                      .map((q) => {
                        const isIncoming = q.askerId !== myId && q.answer === null && view.phase === 'playing';
                        return `
                        <div class="gw-qa-item">
                          <div class="gw-qa-q"><strong>${escapeHtml(q.askerName)}:</strong> ${escapeHtml(q.text)}</div>
                          ${
                            q.answer
                              ? `<span class="gw-qa-ans ${q.answer === 'Evet' ? 'yes' : 'no'}">${q.answer}</span>`
                              : isIncoming
                                ? `<div class="gw-qa-reply-btns">
                                    <button type="button" class="btn-yes" data-gw-ans="Evet" data-qa-id="${q.id}">Evet</button>
                                    <button type="button" class="btn-no" data-gw-ans="Hayır" data-qa-id="${q.id}">Hayır</button>
                                  </div>`
                                : `<span class="hint">Yanıt bekleniyor...</span>`
                          }
                        </div>
                      `;
                      })
                      .join('')
              }
            </div>
          </aside>
        </div>
      `
      }
    </div>
  `;

  document.getElementById('gw-home-btn').addEventListener('click', () => {
    leaveOnlineSession();
    uiState.gw = null;
    uiState.gwGuestView = null;
    uiState.screen = 'home';
    render();
  });

  const restartSetupBtn = document.getElementById('gw-restart-setup');
  if (restartSetupBtn) {
    restartSetupBtn.addEventListener('click', () => {
      leaveOnlineSession();
      uiState.gw = null;
      uiState.screen = 'setup';
      render();
    });
  }

  const switchPlayerBtn = document.getElementById('gw-switch-player');
  if (switchPlayerBtn) {
    switchPlayerBtn.addEventListener('click', () => {
      uiState.gwUi.localActivePlayer = uiState.gwUi.localActivePlayer === 1 ? 2 : 1;
      uiState.gwUi.hideSecret = true;
      uiState.gwUi.guessMode = false;
      renderGuessWho();
    });
  }

  const toggleSecBtn = document.getElementById('gw-toggle-secret');
  if (toggleSecBtn) {
    toggleSecBtn.addEventListener('click', () => {
      uiState.gwUi.hideSecret = !uiState.gwUi.hideSecret;
      renderGuessWho();
    });
  }

  const guessBtn = document.getElementById('gw-guess-btn');
  if (guessBtn) {
    guessBtn.addEventListener('click', () => {
      uiState.gwUi.guessMode = !uiState.gwUi.guessMode;
      renderGuessWho();
    });
  }

  document.querySelectorAll('[data-gw-card]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cardId = btn.dataset.gwCard;
      if (view.phase === 'picking') {
        dispatchGw('pick', { cardId });
      } else if (view.phase === 'playing') {
        if (uiState.gwUi.guessMode) {
          uiState.gwUi.guessMode = false;
          dispatchGw('guess', { cardId });
        } else {
          btn.classList.toggle('flipped');
          const allCards = document.querySelectorAll('.gw-board-grid [data-gw-card]');
          const nowFlipped = document.querySelectorAll('.gw-board-grid [data-gw-card].flipped').length;
          const bannerEl = document.querySelector('.gw-status-banner');
          if (bannerEl && !uiState.gwUi.guessMode) {
            bannerEl.innerHTML = `Kartlara tıklayarak kapatıp açabilirsin • Açık kartın: <strong>${allCards.length - nowFlipped}/${view.boardSize}</strong> • Rakibin açık kartı: <strong>${view.oppOpenCount}/${view.boardSize}</strong>`;
          }
          dispatchGw('flip', { cardId });
        }
      }
    });
  });

  const askForm = document.getElementById('gw-ask-form');
  if (askForm) {
    askForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('gw-ask-input');
      const text = input.value.trim();
      if (text) {
        dispatchGw('ask', { text });
      }
    });
  }

  document.querySelectorAll('[data-gw-ans]').forEach((btn) => {
    btn.addEventListener('click', () => {
      dispatchGw('answer', { qaId: btn.dataset.qaId, answer: btn.dataset.gwAns });
    });
  });

  const rematchBtn = document.getElementById('gw-rematch-btn');
  if (rematchBtn) {
    rematchBtn.addEventListener('click', () => {
      const universe = getPlayableUniverse(getUniverseById(view.universe.id));
      const validFactions = uiState.setup.selectedFactions;
      const filteredChars =
        validFactions.length === 0
          ? universe.characters
          : universe.characters.filter((c) => validFactions.includes(c.faction));
      if (view.isOnline) {
        startOnlineGuessWho({ ...universe, characters: filteredChars });
      } else {
        startLocalGuessWho({ ...universe, characters: filteredChars });
      }
    });
  }
}

function leaveTriviaOnlineSession() {
  if (uiState.triviaOnline.session) {
    uiState.triviaOnline.session.destroy();
    uiState.triviaOnline.session = null;
  }
  uiState.triviaOnline.role = null;
  uiState.triviaOnline.code = '';
  uiState.triviaOnline.peers = [];
  uiState.triviaOnline.error = '';
}

function syncTriviaHost() {
  if (!uiState.triviaOnline.session || uiState.triviaOnline.role !== 'host' || !uiState.trivia) return;
  uiState.triviaOnline.session.broadcast({
    type: 'TRIVIA_STATE',
    state: uiState.trivia,
  });
}

function renderTriviaSetup() {
  const s = uiState.triviaSetup;
  appEl.innerHTML = `
    <div class="setup-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="tr-back-home" class="btn-secondary">← Ana Sayfa</button>
          <span class="universe-pill">🧠 Bilgi Yarışması (2–4 Kişi)</span>
        </div>
        <div class="topbar-actions">
          <button type="button" id="tr-go-join" class="btn-secondary">Oda Koduyla Katıl →</button>
        </div>
      </header>

      <section class="panel setup-panel">
        <h2>Yarışma Konseptini & Kuralları Seç</h2>

        <div class="field-group">
          <label class="field-label">Yarışma Konsepti</label>
          <div class="trivia-mode-grid">
            ${TRIVIA_MODES.map(
              (m) => `
              <button type="button" class="trivia-mode-card ${s.mode === m.id ? 'active' : ''}" data-tr-mode="${m.id}">
                <strong>${escapeHtml(m.name)}</strong>
                <span>${escapeHtml(m.desc)}</span>
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="field-group">
          <label class="field-label">Kategori</label>
          <div class="filter-row" style="justify-content:flex-start;">
            ${TRIVIA_CATEGORIES.map(
              (c) => `
              <button type="button" class="chip ${s.categoryId === c.id ? 'active' : ''}" data-tr-cat="${c.id}">
                ${c.icon} ${escapeHtml(c.name)}
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="field-group">
          <label class="field-label">Zorluk Seviyesi</label>
          <div class="pill-group">
            ${TRIVIA_DIFFICULTIES.map(
              (d) => `
              <button type="button" class="pill-btn ${s.difficulty === d.id ? 'active' : ''}" data-tr-diff="${d.id}">
                ${escapeHtml(d.name)}${d.mult > 1 ? ` (${d.mult}x Puan)` : ''}
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="setup-row-2">
          <div class="field-group">
            <label class="field-label">Oynama Şekli</label>
            <div class="pill-group">
              <button type="button" class="pill-btn ${s.playMode === 'local' ? 'active' : ''}" data-tr-play="local">📱 Aynı Cihazda (2–4 Kişi)</button>
              <button type="button" class="pill-btn ${s.playMode === 'online' ? 'active' : ''}" data-tr-play="online">🌐 Online Oda (2–4 Kişi)</button>
            </div>
          </div>

          <div class="field-group">
            <label class="field-label">Soru Sayısı</label>
            <div class="pill-group">
              ${[6, 10, 14]
                .map(
                  (cnt) => `
                <button type="button" class="pill-btn ${s.questionCount === cnt ? 'active' : ''}" data-tr-qcount="${cnt}">${cnt} Soru</button>
              `
                )
                .join('')}
            </div>
          </div>
        </div>

        ${
          s.playMode === 'local'
            ? `
          <div class="field-group">
            <label class="field-label">Yarışmacı Sayısı</label>
            <div class="pill-group">
              ${[2, 3, 4]
                .map(
                  (n) => `
                <button type="button" class="pill-btn ${s.playerCount === n ? 'active' : ''}" data-tr-pcount="${n}">${n} Kişi</button>
              `
                )
                .join('')}
            </div>
          </div>
          <div class="trivia-names-grid">
            ${Array.from({ length: s.playerCount }, (_, i) => `
              <div>
                <label class="field-label">${i + 1}. Yarışmacı</label>
                <input type="text" class="tr-pname-input" data-pidx="${i}" value="${escapeHtml(s.playerNames[i])}" maxlength="20" />
              </div>
            `).join('')}
          </div>
        `
            : `
          <div class="field-group">
            <label class="field-label">Oda Sahibi Adın</label>
            <input type="text" id="tr-host-name" value="${escapeHtml(s.playerNames[0])}" maxlength="20" />
          </div>
        `
        }

        ${s.error ? `<div class="error-banner">${escapeHtml(s.error)}</div>` : ''}

        <div class="setup-actions">
          <button type="button" id="tr-start-btn" class="btn-primary btn-lg">
            ${s.playMode === 'online' ? '🌐 Online Oda Kur (2–4 Kişi) →' : '🚀 Yarışmayı Başlat →'}
          </button>
        </div>
      </section>
    </div>
  `;

  document.getElementById('tr-back-home').addEventListener('click', () => {
    uiState.screen = 'home';
    render();
  });

  document.getElementById('tr-go-join').addEventListener('click', () => {
    uiState.triviaOnline.error = '';
    uiState.screen = 'trivia-join';
    render();
  });

  document.querySelectorAll('[data-tr-mode]').forEach((b) => {
    b.addEventListener('click', () => {
      s.mode = b.dataset.trMode;
      renderTriviaSetup();
    });
  });

  document.querySelectorAll('[data-tr-cat]').forEach((b) => {
    b.addEventListener('click', () => {
      s.categoryId = b.dataset.trCat;
      renderTriviaSetup();
    });
  });

  document.querySelectorAll('[data-tr-diff]').forEach((b) => {
    b.addEventListener('click', () => {
      s.difficulty = b.dataset.trDiff;
      renderTriviaSetup();
    });
  });

  document.querySelectorAll('[data-tr-play]').forEach((b) => {
    b.addEventListener('click', () => {
      s.playMode = b.dataset.trPlay;
      renderTriviaSetup();
    });
  });

  document.querySelectorAll('[data-tr-qcount]').forEach((b) => {
    b.addEventListener('click', () => {
      s.questionCount = Number(b.dataset.trQcount);
      renderTriviaSetup();
    });
  });

  document.querySelectorAll('[data-tr-pcount]').forEach((b) => {
    b.addEventListener('click', () => {
      s.playerCount = Number(b.dataset.trPcount);
      renderTriviaSetup();
    });
  });

  document.querySelectorAll('.tr-pname-input').forEach((inp) => {
    inp.addEventListener('input', () => {
      s.playerNames[Number(inp.dataset.pidx)] = inp.value;
    });
  });

  const hostInp = document.getElementById('tr-host-name');
  if (hostInp) {
    hostInp.addEventListener('input', () => {
      s.playerNames[0] = hostInp.value;
    });
  }

  document.getElementById('tr-start-btn').addEventListener('click', () => {
    if (s.playMode === 'local') {
      const players = Array.from({ length: s.playerCount }, (_, i) => ({
        id: `p${i + 1}`,
        name: s.playerNames[i] || `${i + 1}. Yarışmacı`,
      }));
      uiState.trivia = createTriviaState({
        mode: s.mode,
        categoryId: s.categoryId,
        difficulty: s.difficulty,
        questionCount: s.questionCount,
        players,
        universes: UNIVERSES,
        isOnline: false,
      });
      uiState.triviaLocalTurn = 0;
      uiState.screen = 'trivia';
      render();
    } else {
      leaveTriviaOnlineSession();
      const code = generateRoomCode();
      uiState.triviaOnline.role = 'host';
      uiState.triviaOnline.code = code;
      uiState.triviaOnline.myPlayerId = 'p1';
      uiState.triviaOnline.peers = [];
      uiState.triviaOnline.session = createMultiRoomSession({
        role: 'host',
        code,
        maxGuests: 3,
        onReady: () => {
          if (uiState.screen === 'trivia-lobby') renderTriviaLobby();
        },
        onPeersChanged: (list) => {
          uiState.triviaOnline.peers = list;
          if (uiState.screen === 'trivia-lobby') renderTriviaLobby();
        },
        onMessage: (msg, _peerId, playerId) => {
          if (msg?.type === 'TRIVIA_ACTION' && uiState.trivia) {
            if (msg.action === 'wager') submitTriviaWager(uiState.trivia, playerId, msg.amount);
            else if (msg.action === 'bid') submitTriviaBid(uiState.trivia, playerId, msg.amount);
            else if (msg.action === 'answer') submitTriviaAnswer(uiState.trivia, playerId, msg.optionIndex);
            syncTriviaHost();
            renderTrivia();
          }
        },
        onError: (err) => {
          uiState.triviaOnline.error = err;
          if (uiState.screen === 'trivia-lobby') renderTriviaLobby();
        },
      });
      uiState.screen = 'trivia-lobby';
      render();
    }
  });
}

function renderTriviaLobby() {
  const s = uiState.triviaSetup;
  const o = uiState.triviaOnline;
  const modeInfo = TRIVIA_MODES.find((m) => m.id === s.mode);
  const allPlayers = [
    { id: 'p1', name: s.playerNames[0] || 'Oda Sahibi (Sen)' },
    ...o.peers.map((p) => ({ id: p.playerId, name: p.name })),
  ];

  appEl.innerHTML = `
    <div class="setup-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="trl-cancel" class="btn-secondary">← İptal Et</button>
          <span class="universe-pill">🧠 Online Bilgi Yarışması Lobisi</span>
        </div>
      </header>
      <section class="panel setup-panel" style="text-align:center;">
        <h2>Oda Kodu: <span style="color:#fde68a; letter-spacing:0.12em;">${escapeHtml(o.code)}</span></h2>
        <p class="hint">Konsept: <strong>${escapeHtml(modeInfo?.name || s.mode)}</strong> • En fazla 4 oyuncu katılabilir.</p>

        <div class="trivia-lobby-players">
          ${allPlayers
            .map(
              (p, i) => `
            <div class="trivia-lobby-pill">
              <strong>${i + 1}. ${escapeHtml(p.name)}</strong>
              <span>Hazır</span>
            </div>
          `
            )
            .join('')}
        </div>

        ${o.error ? `<div class="error-banner">${escapeHtml(o.error)}</div>` : ''}

        <div class="setup-actions" style="justify-content:center; margin-top:18px;">
          <button type="button" id="trl-start" class="btn-primary btn-lg" ${allPlayers.length < 2 ? 'disabled' : ''}>
            ${allPlayers.length < 2 ? 'En az 1 arkadaşının katılması bekleniyor...' : `🚀 ${allPlayers.length} Kişiyle Yarışmayı Başlat →`}
          </button>
        </div>
      </section>
    </div>
  `;

  document.getElementById('trl-cancel').addEventListener('click', () => {
    leaveTriviaOnlineSession();
    uiState.screen = 'trivia-setup';
    render();
  });

  document.getElementById('trl-start').addEventListener('click', () => {
    uiState.trivia = createTriviaState({
      mode: s.mode,
      categoryId: s.categoryId,
      difficulty: s.difficulty,
      questionCount: s.questionCount,
      players: allPlayers,
      universes: UNIVERSES,
      isOnline: true,
    });
    syncTriviaHost();
    uiState.screen = 'trivia';
    render();
  });
}

function renderTriviaJoin() {
  const s = uiState.triviaSetup;
  const o = uiState.triviaOnline;
  appEl.innerHTML = `
    <div class="setup-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="trj-back" class="btn-secondary">← Ana Sayfa</button>
          <span class="universe-pill">🧠 Online Bilgi Yarışmasına Katıl</span>
        </div>
      </header>
      <section class="panel setup-panel">
        <h2>Oda Koduyla Katıl</h2>
        <form id="trj-form" class="checkout-form">
          <label class="field-label">Oda Kodu</label>
          <input type="text" id="trj-code" maxlength="6" required placeholder="Örn: K7M2" value="${escapeHtml(s.joinCode)}" />
          <label class="field-label">Yarışmacı Adın</label>
          <input type="text" id="trj-name" maxlength="20" required value="${escapeHtml(s.guestName)}" />
          ${o.error ? `<div class="error-banner">${escapeHtml(o.error)}</div>` : ''}
          <button type="submit" class="btn-primary">Odaya Bağlan →</button>
        </form>
      </section>
    </div>
  `;

  document.getElementById('trj-back').addEventListener('click', () => {
    leaveTriviaOnlineSession();
    uiState.screen = 'home';
    render();
  });

  document.getElementById('trj-form').addEventListener('submit', (e) => {
    e.preventDefault();
    leaveTriviaOnlineSession();
    const code = normalizeRoomCode(document.getElementById('trj-code').value);
    const name = document.getElementById('trj-name').value.trim() || 'Oyuncu';
    s.joinCode = code;
    s.guestName = name;
    o.role = 'guest';
    o.code = code;
    o.session = createMultiRoomSession({
      role: 'guest',
      code,
      guestName: name,
      onMessage: (msg) => {
        if (msg?.type === 'MULTI_WELCOME') {
          o.myPlayerId = msg.playerId;
        } else if (msg?.type === 'TRIVIA_STATE') {
          uiState.triviaGuestView = msg.state;
          uiState.screen = 'trivia';
          render();
        } else if (msg?.type === 'MULTI_FULL') {
          o.error = 'Bu oda dolu (maksimum 4 oyuncu).';
          renderTriviaJoin();
        }
      },
      onError: (err) => {
        o.error = err;
        renderTriviaJoin();
      },
    });
  });
}

function renderTrivia() {
  const isGuest = uiState.triviaOnline.role === 'guest';
  const state = isGuest ? uiState.triviaGuestView : uiState.trivia;
  if (!state) {
    uiState.screen = 'home';
    render();
    return;
  }

  const q = getCurrentTriviaQuestion(state);
  const modeInfo = TRIVIA_MODES.find((m) => m.id === state.mode);

  // Determine active local or online player
  let myPlayerId = uiState.triviaOnline.myPlayerId;
  if (!state.isOnline) {
    const alive = state.players.filter((p) => !p.eliminated);
    let activeP = null;
    if (state.phase === 'wager') activeP = alive.find((p) => p.wager === null);
    else if (state.phase === 'bidding') activeP = alive.find((p) => p.bid === null);
    else if (state.phase === 'question') {
      activeP =
        state.mode === 'bidding'
          ? state.players.find((p) => p.id === state.activeBidderId)
          : alive.find((p) => p.answerIndex === null);
    }
    myPlayerId = activeP ? activeP.id : state.players[0].id;
  }

  const myPlayer = state.players.find((p) => p.id === myPlayerId);

  const dispatchTrivia = (action, payload = {}) => {
    if (isGuest) {
      uiState.triviaOnline.session?.send({ type: 'TRIVIA_ACTION', action, ...payload });
      return;
    }
    if (action === 'wager') submitTriviaWager(uiState.trivia, myPlayerId, payload.amount);
    else if (action === 'bid') submitTriviaBid(uiState.trivia, myPlayerId, payload.amount);
    else if (action === 'answer') submitTriviaAnswer(uiState.trivia, myPlayerId, payload.optionIndex);
    else if (action === 'next') nextTriviaRound(uiState.trivia);
    if (state.isOnline) syncTriviaHost();
    render();
  };

  const sortedPlayers = [...state.players].sort((a, b) => b.score - a.score);

  appEl.innerHTML = `
    <div class="trivia-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="tr-exit-home" class="btn-secondary">← Ana Sayfa</button>
          <span class="universe-pill">${escapeHtml(modeInfo?.name || 'Bilgi Yarışması')}</span>
          <span class="topbar-title">Soru ${state.roundIndex + 1} / ${state.deck.length}</span>
        </div>
      </header>

      <div class="trivia-scoreboard">
        ${state.players
          .map((p) => {
            const isTurn = p.id === myPlayerId && (state.phase === 'wager' || state.phase === 'bidding' || state.phase === 'question');
            return `
            <div class="trivia-player-pill ${isTurn ? 'active' : ''} ${p.eliminated ? 'eliminated' : ''}">
              <div class="tr-p-name">${escapeHtml(p.name)} ${p.streak >= 2 ? `<span class="streak-tag">🔥x${p.streak}</span>` : ''}</div>
              <div class="tr-p-score">${p.score} puan ${state.mode === 'survival' ? `• ${'❤️'.repeat(p.lives)}${'🖤'.repeat(3 - p.lives)}` : ''}</div>
              ${p.lastDelta !== 0 && state.phase === 'reveal' ? `<span class="tr-delta ${p.lastDelta > 0 ? 'pos' : 'neg'}">${p.lastDelta > 0 ? '+' : ''}${p.lastDelta}</span>` : ''}
            </div>
          `;
          })
          .join('')}
      </div>

      ${
        state.phase === 'finished'
          ? `
        <div class="panel trivia-finish-card">
          <h2>🏆 Yarışma Bitti!</h2>
          <p class="hint">Kazanan: <strong>${escapeHtml(sortedPlayers[0]?.name || '')}</strong> (${sortedPlayers[0]?.score || 0} puan)</p>
          <div class="trivia-podium">
            ${sortedPlayers
              .map(
                (p, idx) => `
              <div class="podium-row">
                <span>#${idx + 1} ${escapeHtml(p.name)}</span>
                <strong>${p.score} puan</strong>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="setup-actions" style="justify-content:center;">
            ${!isGuest ? '<button type="button" id="tr-play-again" class="btn-primary">Yeni Yarışma Kur</button>' : ''}
          </div>
        </div>
      `
          : !q
            ? ''
            : `
        <div class="panel trivia-question-card">
          <div class="tr-badges-row">
            <span class="tr-cat-badge">${escapeHtml(q.categoryLabel || 'Genel Kültür')}</span>
            <span class="tr-diff-badge diff-${escapeHtml(q.difficulty || 'medium')}">
              ${q.difficulty === 'legend' ? '💀 Efsane (3x)' : q.difficulty === 'hard' ? '🔴 Uzman (2x)' : q.difficulty === 'easy' ? '🟢 Kolay (1x)' : '🟡 Orta (1.5x)'}
            </span>
            ${q.type === 'odd_one_out' ? '<span class="tr-type-badge">🎭 Sahtekarı Bul</span>' : q.type === 'tf' ? '<span class="tr-type-badge">⚡ Doğru / Yanlış</span>' : ''}
          </div>

          ${
            state.phase === 'wager'
              ? `
            <h2>💰 Bahis Zamanı — ${escapeHtml(myPlayer?.name || '')}</h2>
            <p class="hint">Soru kategorisi: <strong>${escapeHtml(q.categoryLabel)}</strong>. Soruyu görmeden ne kadar bahis koyuyorsun?</p>
            ${
              myPlayer?.wager !== null
                ? `<div class="waiting-turn-banner">Bahsin kilitlendi (${myPlayer.wager} puan). Diğer oyuncular bekleniyor...</div>`
                : `
              <div class="pill-group" style="justify-content:center;">
                ${[50, 100, 250, Math.max(100, myPlayer?.score || 100)]
                  .filter((v, i, a) => a.indexOf(v) === i)
                  .map(
                    (amt) => `
                  <button type="button" class="btn-secondary" data-tr-wager="${amt}">${amt === myPlayer?.score && amt > 250 ? `All-In (${amt})` : `${amt} Puan`}</button>
                `
                  )
                  .join('')}
              </div>
            `
            }
          `
              : state.phase === 'bidding'
                ? `
            <h2>🔨 İhale Teklifi — ${escapeHtml(myPlayer?.name || '')}</h2>
            <p class="hint">Kategori: <strong>${escapeHtml(q.categoryLabel)}</strong>. Bu soruyu tek başına cevaplama hakkı için kaç puan teklif ediyorsun?</p>
            ${
              myPlayer?.bid !== null
                ? `<div class="waiting-turn-banner">Teklifin kilitlendi (${myPlayer.bid} puan). Diğer oyuncular bekleniyor...</div>`
                : `
              <div class="pill-group" style="justify-content:center;">
                ${[0, 50, 150, 300]
                  .filter((v) => v <= Math.max(50, myPlayer?.score || 0))
                  .map(
                    (amt) => `
                  <button type="button" class="btn-secondary" data-tr-bid="${amt}">${amt === 0 ? 'Pas (0)' : `${amt} Puan Teklif`}</button>
                `
                  )
                  .join('')}
              </div>
            `
            }
          `
                : `
            ${q.image ? `<div class="tr-q-img-wrap"><img src="${escapeHtml(q.image)}" alt="Soru Görseli" class="tr-q-img" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${escapeHtml(buildFallbackSvgDataUrl({ name: q.categoryLabel || 'Soru', faction: 'Evren' }))}';" /></div>` : ''}
            <h2 class="tr-q-text">${escapeHtml(q.question)}</h2>
            ${
              state.mode === 'bidding' && state.phase === 'question'
                ? `<p class="hint">İhaleyi kazanan: <strong>${escapeHtml(state.players.find((p) => p.id === state.activeBidderId)?.name || '')}</strong> (${state.highestBid} puan)</p>`
                : ''
            }

            ${
              state.phase === 'question' && !myPlayer?.eliminated && myPlayer?.answerIndex === null && (state.mode !== 'bidding' || state.activeBidderId === myPlayerId)
                ? `
              <p class="hint" style="margin-bottom:8px;">Cevap sırası: <strong>${escapeHtml(myPlayer?.name || '')}</strong></p>
              <div class="trivia-options-grid">
                ${q.options
                  .map(
                    (opt, idx) => `
                  <button type="button" class="tr-opt-btn opt-${idx}" data-tr-opt="${idx}">
                    <span class="tr-opt-letter">${['A', 'B', 'C', 'D'][idx]}</span>
                    ${q.optionImages?.[idx] ? `<img src="${escapeHtml(q.optionImages[idx])}" alt="" class="tr-opt-thumb" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${escapeHtml(buildFallbackSvgDataUrl({ name: opt, faction: q.categoryLabel || 'Kart' }))}';" />` : ''}
                    <span>${escapeHtml(opt)}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>
            `
                : state.phase === 'question'
                  ? `<div class="waiting-turn-banner">Cevabın alındı! Diğer oyuncuların cevaplaması bekleniyor...</div>`
                  : `
              <div class="trivia-options-grid">
                ${q.options
                  .map(
                    (opt, idx) => `
                  <div class="tr-opt-btn opt-${idx} ${idx === q.correctIndex ? 'correct' : 'dimmed'}">
                    <span class="tr-opt-letter">${['A', 'B', 'C', 'D'][idx]}</span>
                    ${q.optionImages?.[idx] ? `<img src="${escapeHtml(q.optionImages[idx])}" alt="" class="tr-opt-thumb" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${escapeHtml(buildFallbackSvgDataUrl({ name: opt, faction: q.categoryLabel || 'Kart' }))}';" />` : ''}
                    <span>${escapeHtml(opt)}</span>
                  </div>
                `
                  )
                  .join('')}
              </div>
              <div class="tr-reveal-box">
                <strong>${escapeHtml(state.lastSummary)}</strong>
                ${q.funFact ? `<p class="hint">${escapeHtml(q.funFact)}</p>` : ''}
                ${!isGuest ? '<button type="button" id="tr-next-round" class="btn-primary">Sonraki Soru →</button>' : '<span class="hint">Oda sahibinin sonraki soruya geçmesi bekleniyor...</span>'}
              </div>
            `
            }
          `
          }
        </div>
      `
      }
    </div>
  `;

  document.getElementById('tr-exit-home').addEventListener('click', () => {
    leaveTriviaOnlineSession();
    uiState.trivia = null;
    uiState.triviaGuestView = null;
    uiState.screen = 'home';
    render();
  });

  document.querySelectorAll('[data-tr-wager]').forEach((b) => {
    b.addEventListener('click', () => dispatchTrivia('wager', { amount: Number(b.dataset.trWager) }));
  });

  document.querySelectorAll('[data-tr-bid]').forEach((b) => {
    b.addEventListener('click', () => dispatchTrivia('bid', { amount: Number(b.dataset.trBid) }));
  });

  document.querySelectorAll('[data-tr-opt]').forEach((b) => {
    b.addEventListener('click', () => dispatchTrivia('answer', { optionIndex: Number(b.dataset.trOpt) }));
  });

  const nextBtn = document.getElementById('tr-next-round');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => dispatchTrivia('next'));
  }

  const playAgainBtn = document.getElementById('tr-play-again');
  if (playAgainBtn) {
    playAgainBtn.addEventListener('click', () => {
      leaveTriviaOnlineSession();
      uiState.trivia = null;
      uiState.screen = 'trivia-setup';
      render();
    });
  }
}

function leaveNotebookOnlineSession() {
  if (uiState.nbOnline.session) {
    uiState.nbOnline.session.destroy();
    uiState.nbOnline.session = null;
  }
  uiState.nbOnline.role = null;
  uiState.nbOnline.code = '';
  uiState.nbOnline.peers = [];
  uiState.nbOnline.error = '';
}

function syncNotebookHost() {
  if (!uiState.nbOnline.session || uiState.nbOnline.role !== 'host' || !uiState.nb) return;
  uiState.nbOnline.session.broadcast({
    type: 'NB_STATE',
    state: uiState.nb,
  });
}

function renderNotebookSetup() {
  const s = uiState.nbSetup;
  appEl.innerHTML = `
    <div class="setup-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="nb-back-home" class="btn-secondary">← Ana Sayfa</button>
          <span class="universe-pill">📓 Kareli Defter: Ülke Savaşı</span>
        </div>
        <div class="topbar-actions">
          <button type="button" id="nb-go-join" class="btn-secondary">Oda Koduyla Katıl →</button>
        </div>
      </header>

      <section class="panel setup-panel">
        <h2>Defter & Savaş Kuralları</h2>
        <p class="hint">Kareli haritada ülkeler oluşturulur. Sınırı olan ülkeye X karelik savaş aç, rastgele kitap sayfasının birler basamağıyla kazan ve kareleri istediğin şekilde seç!</p>

        <div class="field-group">
          <label class="field-label">Harita Teması (Ülkeler / Diyarlar)</label>
          <div class="filter-row" style="justify-content:flex-start;">
            ${NOTEBOOK_THEMES.map(
              (t) => `
              <button type="button" class="chip ${s.themeId === t.id ? 'active' : ''}" data-nb-theme="${t.id}">
                ${escapeHtml(t.name)}
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="setup-row-2">
          <div class="field-group">
            <label class="field-label">Ülke Sayısı</label>
            <div class="pill-group">
              ${[8, 10, 12]
                .map(
                  (c) => `
                <button type="button" class="pill-btn ${s.countryCount === c ? 'active' : ''}" data-nb-countries="${c}">${c} Ülke</button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="field-group">
            <label class="field-label">Defter Boyutu</label>
            <div class="pill-group">
              <button type="button" class="pill-btn ${s.mapSize === 'medium' ? 'active' : ''}" data-nb-size="medium">Orta (16×12)</button>
              <button type="button" class="pill-btn ${s.mapSize === 'large' ? 'active' : ''}" data-nb-size="large">Büyük (20×14)</button>
            </div>
          </div>
        </div>

        <div class="field-group">
          <label class="field-label">Oynama Şekli</label>
          <div class="pill-group">
            <button type="button" class="pill-btn ${s.playMode === 'local' ? 'active' : ''}" data-nb-play="local">📱 Aynı Cihazda (2–4 Kişi)</button>
            <button type="button" class="pill-btn ${s.playMode === 'online' ? 'active' : ''}" data-nb-play="online">🌐 Online Oda (2–4 Kişi)</button>
          </div>
        </div>

        ${
          s.playMode === 'local'
            ? `
          <div class="field-group">
            <label class="field-label">Oyuncu Sayısı</label>
            <div class="pill-group">
              ${[2, 3, 4]
                .map(
                  (n) => `
                <button type="button" class="pill-btn ${s.playerCount === n ? 'active' : ''}" data-nb-pcount="${n}">${n} Kişi</button>
              `
                )
                .join('')}
            </div>
          </div>
          <div class="trivia-names-grid">
            ${Array.from({ length: s.playerCount }, (_, i) => `
              <div>
                <label class="field-label" style="color:${PLAYER_COLORS[i].border}">${i + 1}. Oyuncu (${PLAYER_COLORS[i].name})</label>
                <input type="text" class="nb-pname-input" data-pidx="${i}" value="${escapeHtml(s.playerNames[i])}" maxlength="20" />
              </div>
            `).join('')}
          </div>
        `
            : `
          <div class="field-group">
            <label class="field-label">Oda Sahibi Adın (Mavi Kalem)</label>
            <input type="text" id="nb-host-name" value="${escapeHtml(s.playerNames[0])}" maxlength="20" />
          </div>
        `
        }

        <div class="setup-actions">
          <button type="button" id="nb-start-btn" class="btn-primary btn-lg">
            ${s.playMode === 'online' ? '🌐 Online Oda Kur (2–4 Kişi) →' : '✏️ Defteri Aç & Oyna →'}
          </button>
        </div>
      </section>
    </div>
  `;

  document.getElementById('nb-back-home').addEventListener('click', () => {
    uiState.screen = 'home';
    render();
  });

  document.getElementById('nb-go-join').addEventListener('click', () => {
    uiState.nbOnline.error = '';
    uiState.screen = 'nb-join';
    render();
  });

  document.querySelectorAll('[data-nb-theme]').forEach((b) => {
    b.addEventListener('click', () => {
      s.themeId = b.dataset.nbTheme;
      renderNotebookSetup();
    });
  });

  document.querySelectorAll('[data-nb-countries]').forEach((b) => {
    b.addEventListener('click', () => {
      s.countryCount = Number(b.dataset.nbCountries);
      renderNotebookSetup();
    });
  });

  document.querySelectorAll('[data-nb-size]').forEach((b) => {
    b.addEventListener('click', () => {
      s.mapSize = b.dataset.nbSize;
      renderNotebookSetup();
    });
  });

  document.querySelectorAll('[data-nb-play]').forEach((b) => {
    b.addEventListener('click', () => {
      s.playMode = b.dataset.nbPlay;
      renderNotebookSetup();
    });
  });

  document.querySelectorAll('[data-nb-pcount]').forEach((b) => {
    b.addEventListener('click', () => {
      s.playerCount = Number(b.dataset.nbPcount);
      renderNotebookSetup();
    });
  });

  document.querySelectorAll('.nb-pname-input').forEach((inp) => {
    inp.addEventListener('input', () => {
      s.playerNames[Number(inp.dataset.pidx)] = inp.value;
    });
  });

  const hostInp = document.getElementById('nb-host-name');
  if (hostInp) {
    hostInp.addEventListener('input', () => {
      s.playerNames[0] = hostInp.value;
    });
  }

  document.getElementById('nb-start-btn').addEventListener('click', () => {
    const cols = s.mapSize === 'large' ? 20 : 16;
    const rows = s.mapSize === 'large' ? 14 : 12;

    if (s.playMode === 'local') {
      const players = Array.from({ length: s.playerCount }, (_, i) => ({
        id: `p${i + 1}`,
        name: s.playerNames[i] || `${i + 1}. Oyuncu`,
      }));
      uiState.nb = createNotebookState({
        players,
        countryCount: s.countryCount,
        cols,
        rows,
        themeId: s.themeId,
        isOnline: false,
      });
      uiState.nbSelectedTarget = null;
      uiState.screen = 'notebook';
      render();
    } else {
      leaveNotebookOnlineSession();
      const code = generateRoomCode();
      uiState.nbOnline.role = 'host';
      uiState.nbOnline.code = code;
      uiState.nbOnline.myPlayerId = 'p1';
      uiState.nbOnline.peers = [];
      uiState.nbOnline.session = createMultiRoomSession({
        role: 'host',
        code,
        maxGuests: 3,
        onReady: () => {
          if (uiState.screen === 'nb-lobby') renderNotebookLobby();
        },
        onPeersChanged: (list) => {
          uiState.nbOnline.peers = list;
          if (uiState.screen === 'nb-lobby') renderNotebookLobby();
        },
        onMessage: (msg, _peerId, playerId) => {
          if (msg?.type === 'NB_ACTION' && uiState.nb) {
            if (msg.action === 'pick') pickStartingCountry(uiState.nb, playerId, msg.countryId);
            else if (msg.action === 'attack') startAttack(uiState.nb, playerId, msg.targetOwnerId, msg.xCount);
            else if (msg.action === 'book') openBookPage(uiState.nb, msg.actorId || playerId);
            else if (msg.action === 'claim_cell') toggleClaimCell(uiState.nb, playerId, msg.r, msg.c);
            else if (msg.action === 'confirm_claim') confirmClaim(uiState.nb, playerId);
            syncNotebookHost();
            renderNotebook();
          }
        },
        onError: (err) => {
          uiState.nbOnline.error = err;
          if (uiState.screen === 'nb-lobby') renderNotebookLobby();
        },
      });
      uiState.screen = 'nb-lobby';
      render();
    }
  });
}

function renderNotebookLobby() {
  const s = uiState.nbSetup;
  const o = uiState.nbOnline;
  const allPlayers = [
    { id: 'p1', name: s.playerNames[0] || 'Oda Sahibi (Sen)' },
    ...o.peers.map((p) => ({ id: p.playerId, name: p.name })),
  ];

  appEl.innerHTML = `
    <div class="setup-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="nbl-cancel" class="btn-secondary">← İptal Et</button>
          <span class="universe-pill">📓 Kareli Defter Online Lobisi</span>
        </div>
      </header>
      <section class="panel setup-panel" style="text-align:center;">
        <h2>Oda Kodu: <span style="color:#fde68a; letter-spacing:0.12em;">${escapeHtml(o.code)}</span></h2>
        <p class="hint">2–4 kişi katılabilir (${s.countryCount} Ülke).</p>

        <div class="trivia-lobby-players">
          ${allPlayers
            .map(
              (p, i) => `
            <div class="trivia-lobby-pill" style="border-color:${PLAYER_COLORS[i].border}">
              <strong style="color:${PLAYER_COLORS[i].border}">${i + 1}. ${escapeHtml(p.name)}</strong>
              <span>${PLAYER_COLORS[i].name}</span>
            </div>
          `
            )
            .join('')}
        </div>

        ${o.error ? `<div class="error-banner">${escapeHtml(o.error)}</div>` : ''}

        <div class="setup-actions" style="justify-content:center; margin-top:18px;">
          <button type="button" id="nbl-start" class="btn-primary btn-lg" ${allPlayers.length < 2 ? 'disabled' : ''}>
            ${allPlayers.length < 2 ? 'En az 1 arkadaşın bekleniyor...' : `✏️ ${allPlayers.length} Kişiyle Defteri Aç →`}
          </button>
        </div>
      </section>
    </div>
  `;

  document.getElementById('nbl-cancel').addEventListener('click', () => {
    leaveNotebookOnlineSession();
    uiState.screen = 'nb-setup';
    render();
  });

  document.getElementById('nbl-start').addEventListener('click', () => {
    const cols = s.mapSize === 'large' ? 20 : 16;
    const rows = s.mapSize === 'large' ? 14 : 12;
    uiState.nb = createNotebookState({
      players: allPlayers,
      countryCount: s.countryCount,
      cols,
      rows,
      themeId: s.themeId,
      isOnline: true,
    });
    syncNotebookHost();
    uiState.screen = 'notebook';
    render();
  });
}

function renderNotebookJoin() {
  const s = uiState.nbSetup;
  const o = uiState.nbOnline;
  appEl.innerHTML = `
    <div class="setup-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="nbj-back" class="btn-secondary">← Ana Sayfa</button>
          <span class="universe-pill">📓 Kareli Defter Odasına Katıl</span>
        </div>
      </header>
      <section class="panel setup-panel">
        <h2>Oda Koduyla Katıl</h2>
        <form id="nbj-form" class="checkout-form">
          <label class="field-label">Oda Kodu</label>
          <input type="text" id="nbj-code" maxlength="6" required placeholder="Örn: K7M2" value="${escapeHtml(s.joinCode)}" />
          <label class="field-label">Oyuncu Adın</label>
          <input type="text" id="nbj-name" maxlength="20" required value="${escapeHtml(s.guestName)}" />
          ${o.error ? `<div class="error-banner">${escapeHtml(o.error)}</div>` : ''}
          <button type="submit" class="btn-primary">Odaya Bağlan →</button>
        </form>
      </section>
    </div>
  `;

  document.getElementById('nbj-back').addEventListener('click', () => {
    leaveNotebookOnlineSession();
    uiState.screen = 'home';
    render();
  });

  document.getElementById('nbj-form').addEventListener('submit', (e) => {
    e.preventDefault();
    leaveNotebookOnlineSession();
    const code = normalizeRoomCode(document.getElementById('nbj-code').value);
    const name = document.getElementById('nbj-name').value.trim() || 'Oyuncu';
    s.joinCode = code;
    s.guestName = name;
    o.role = 'guest';
    o.code = code;
    o.session = createMultiRoomSession({
      role: 'guest',
      code,
      guestName: name,
      onMessage: (msg) => {
        if (msg?.type === 'MULTI_WELCOME') {
          o.myPlayerId = msg.playerId;
        } else if (msg?.type === 'NB_STATE') {
          uiState.nbGuestView = msg.state;
          uiState.screen = 'notebook';
          render();
        } else if (msg?.type === 'MULTI_FULL') {
          o.error = 'Bu oda dolu (maksimum 4 oyuncu).';
          renderNotebookJoin();
        }
      },
      onError: (err) => {
        o.error = err;
        renderNotebookJoin();
      },
    });
  });
}

function renderNotebook() {
  const isGuest = uiState.nbOnline.role === 'guest';
  const state = isGuest ? uiState.nbGuestView : uiState.nb;
  if (!state) {
    uiState.screen = 'home';
    render();
    return;
  }

  const activePlayer = getActivePlayer(state);
  const myId = state.isOnline ? uiState.nbOnline.myPlayerId : activePlayer.id;

  const dispatchNb = (action, payload = {}) => {
    if (isGuest) {
      uiState.nbOnline.session?.send({ type: 'NB_ACTION', action, ...payload });
      return;
    }
    const actor = payload.actorId || myId;
    if (action === 'pick') pickStartingCountry(uiState.nb, actor, payload.countryId);
    else if (action === 'attack') startAttack(uiState.nb, actor, payload.targetOwnerId, payload.xCount);
    else if (action === 'book') openBookPage(uiState.nb, actor);
    else if (action === 'claim_cell') toggleClaimCell(uiState.nb, actor, payload.r, payload.c);
    else if (action === 'confirm_claim') confirmClaim(uiState.nb, actor);
    if (state.isOnline) syncNotebookHost();
    render();
  };

  const getOwnerVisual = (ownerId) => {
    const p = state.players.find((x) => x.id === ownerId);
    if (p) {
      const startC = state.countries.find((ct) => ct.id === p.startingCountryId);
      const photo = startC ? getRegionPhotoUrl(startC.name) : null;
      return { name: p.name, color: p.color, photo };
    }
    const c = state.countries.find((x) => x.id === ownerId);
    const photo = c ? getRegionPhotoUrl(c.name) : null;
    return { name: c ? `${c.name} (Tarafsız)` : 'Tarafsız', color: NEUTRAL_COLOR, photo };
  };

  const neighbors = state.phase === 'attack_select' ? new Set(getNeighborOwners(state, activePlayer.id)) : new Set();
  const claimableSet = state.phase === 'claim' ? getClaimableCells(state) : new Set();
  const selectedClaimSet = new Set(state.selectedClaimCells.map((x) => `${x.r},${x.c}`));

  const d = state.duel;
  const claimActorId = d ? (d.winnerId.startsWith('p') ? d.winnerId : d.attackerId) : null;
  const canIClaim = state.phase === 'claim' && (!state.isOnline || myId === claimActorId);

  const selectedTargetInfo = uiState.nbSelectedTarget ? getOwnerVisual(uiState.nbSelectedTarget) : null;
  const maxAttackX = uiState.nbSelectedTarget
    ? Math.max(1, Math.min(getOwnerCellCount(state, activePlayer.id), getOwnerCellCount(state, uiState.nbSelectedTarget)))
    : 5;
  if (uiState.nbAttackX > maxAttackX) uiState.nbAttackX = maxAttackX;

  appEl.innerHTML = `
    <div class="nb-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="nb-exit-home" class="btn-secondary">← Ana Sayfa</button>
          <span class="universe-pill">${escapeHtml(state.themeName || '📓 Kareli Defter: Ülke Savaşı')}</span>
        </div>
        <div class="topbar-actions">
          <span class="topbar-title">Sıra: <strong style="color:${activePlayer.color.border}">${escapeHtml(activePlayer.name)}</strong></span>
        </div>
      </header>

      <div class="nb-players-bar">
        ${state.players
          .map((p) => {
            const cells = getOwnerCellCount(state, p.id);
            const pct = Math.round((cells / (state.cols * state.rows)) * 100);
            const isTurn = p.id === activePlayer.id && state.phase !== 'finished';
            return `
            <div class="nb-player-pill ${isTurn ? 'active' : ''} ${p.eliminated ? 'eliminated' : ''}" style="--p-border:${p.color.border}">
              <span class="nb-ink-dot" style="background:${p.color.hex}"></span>
              <div>
                <strong>${escapeHtml(p.name)}</strong>
                <span>${cells} kare (%${pct})</span>
              </div>
            </div>
          `;
          })
          .join('')}
      </div>

      <div class="nb-main-layout">
        <div class="nb-paper-wrap ${escapeHtml(state.paperClass || 'theme-classic')}">
          <div class="nb-paper-margin"></div>
          <div class="nb-grid-stage">
            <div class="nb-grid" style="grid-template-columns: repeat(${state.cols}, minmax(0, 1fr));">
              ${state.grid
                .map((row, r) =>
                  row
                    .map((cell, c) => {
                      const key = `${r},${c}`;
                      const vis = getOwnerVisual(cell.ownerId);
                      const topSame = r > 0 && state.grid[r - 1][c].ownerId === cell.ownerId;
                      const leftSame = c > 0 && state.grid[r][c - 1].ownerId === cell.ownerId;
                      const rightSame = c < state.cols - 1 && state.grid[r][c + 1].ownerId === cell.ownerId;
                      const bottomSame = r < state.rows - 1 && state.grid[r + 1][c].ownerId === cell.ownerId;

                      const isTargetNeighbor = state.phase === 'attack_select' && neighbors.has(cell.ownerId);
                      const isSelectedTarget = state.phase === 'attack_select' && uiState.nbSelectedTarget === cell.ownerId;
                      const isClaimable = claimableSet.has(key);
                      const isSelectedClaim = selectedClaimSet.has(key);

                      const tintColor = isSelectedClaim
                        ? (d?.winnerId.startsWith('p') ? getOwnerVisual(d.winnerId).color.bg : 'rgba(148,163,184,0.45)')
                        : vis.color.bg;
                      const posX = state.cols > 1 ? ((c / (state.cols - 1)) * 100).toFixed(3) : 0;
                      const posY = state.rows > 1 ? ((r / (state.rows - 1)) * 100).toFixed(3) : 0;
                      const photoStyle = vis.photo
                        ? `background-image:url('${escapeHtml(vis.photo)}'); background-size:${state.cols * 100}% ${state.rows * 100}%; background-position:${posX}% ${posY}%; box-shadow: inset 0 0 0 999px ${tintColor};`
                        : `background:${tintColor};`;

                      return `
                        <button
                          type="button"
                          class="nb-cell ${isTargetNeighbor ? 'neighbor-target' : ''} ${isSelectedTarget ? 'selected-target' : ''} ${isClaimable ? 'claimable' : ''} ${isSelectedClaim ? 'claim-picked' : ''}"
                          data-nb-r="${r}"
                          data-nb-c="${c}"
                          data-nb-owner="${escapeHtml(cell.ownerId)}"
                          title="${escapeHtml(vis.name)}"
                          style="
                            ${photoStyle}
                            border-top: ${topSame ? '1px solid rgba(255,255,255,0.12)' : `2px solid ${vis.color.border}`};
                            border-left: ${leftSame ? '1px solid rgba(255,255,255,0.12)' : `2px solid ${vis.color.border}`};
                            border-right: ${rightSame ? '1px solid rgba(255,255,255,0.12)' : `2px solid ${vis.color.border}`};
                            border-bottom: ${bottomSame ? '1px solid rgba(255,255,255,0.12)' : `2px solid ${vis.color.border}`};
                          "
                        ></button>
                      `;
                    })
                    .join('')
                )
                .join('')}
            </div>
            <div class="nb-country-labels">
              ${state.countries
                .filter((ct) => ct.seedR !== undefined && ct.seedC !== undefined)
                .map((ct) => {
                  const topPct = ((ct.seedR + 0.5) / state.rows) * 100;
                  const leftPct = ((ct.seedC + 0.5) / state.cols) * 100;
                  return `<span class="nb-country-tag" style="top:${topPct}%; left:${leftPct}%;">${escapeHtml(ct.name)}</span>`;
                })
                .join('')}
            </div>
          </div>
        </div>

        <aside class="panel nb-side-panel">
          ${
            state.phase === 'finished'
              ? `
            <div class="nb-phase-box">
              <h2>🏆 Zafer!</h2>
              <p><strong>${escapeHtml(getOwnerVisual(state.winnerId).name)}</strong> haritadaki tüm rakipleri eleyerek kazandı!</p>
              ${!isGuest ? '<button type="button" id="nb-rematch" class="btn-primary">Yeni Defter Aç</button>' : ''}
            </div>
          `
              : state.phase === 'picking'
                ? `
            <div class="nb-phase-box">
              <h3>1. Başlangıç Ülkeni Seç</h3>
              <p class="hint">Sıra: <strong>${escapeHtml(activePlayer.name)}</strong>. Haritada gri renkli bir ülkeye tıkla.</p>
              ${state.isOnline && myId !== activePlayer.id ? '<div class="waiting-turn-banner">Diğer oyuncunun ülke seçmesi bekleniyor...</div>' : ''}
            </div>
          `
                : state.phase === 'attack_select'
                  ? `
            <div class="nb-phase-box">
              <h3>⚔️ Savaş Aç — ${escapeHtml(activePlayer.name)}</h3>
              <p class="hint">Sınırın olan koyu çerçeveli komşu bir ülkeye tıkla ve kaç kare için savaşacağını (X) seç.</p>
              ${
                state.isOnline && myId !== activePlayer.id
                  ? '<div class="waiting-turn-banner">Rakibin hamlesi bekleniyor...</div>'
                  : selectedTargetInfo
                    ? `
                  <div class="nb-target-box">
                    <strong>Hedef: ${escapeHtml(selectedTargetInfo.name)}</strong>
                    <label class="field-label">Savaşılan Kare (X): <strong>${uiState.nbAttackX}</strong> (Maks: ${maxAttackX})</label>
                    <input type="range" id="nb-x-range" min="1" max="${maxAttackX}" value="${uiState.nbAttackX}" />
                    <div class="pill-group">
                      ${[3, 5, 8, 10]
                        .filter((v) => v <= maxAttackX)
                        .map((v) => `<button type="button" class="pill-btn ${uiState.nbAttackX === v ? 'active' : ''}" data-nb-x="${v}">${v}</button>`)
                        .join('')}
                    </div>
                    <button type="button" id="nb-launch-attack" class="btn-primary">📖 Savaşı Başlat (${uiState.nbAttackX} Kare)!</button>
                  </div>
                `
                    : '<div class="hint">Henüz hedef ülke seçilmedi.</div>'
              }
            </div>
          `
                  : state.phase === 'duel' && d
                    ? `
            <div class="nb-phase-box">
              <h3>📖 Kitap Sayfası Düellosu (${d.xCount} Kare)</h3>
              <div class="nb-book-duel">
                <div class="nb-book-card">
                  <span>Saldıran: <strong>${escapeHtml(getOwnerVisual(d.attackerId).name)}</strong></span>
                  ${
                    d.attackerPage !== null
                      ? `<div class="nb-page-open">Sayfa ${d.attackerPage}<br/><strong>Birler: ${d.attackerDigit}</strong></div>`
                      : !state.isOnline || myId === d.attackerId
                        ? `<button type="button" id="nb-open-att-book" class="btn-primary">📖 Sayfa Aç</button>`
                        : `<span class="hint">Sayfa açması bekleniyor...</span>`
                  }
                </div>
                <div class="nb-book-card">
                  <span>Savunan: <strong>${escapeHtml(getOwnerVisual(d.defenderId).name)}</strong></span>
                  ${
                    d.defenderPage !== null
                      ? `<div class="nb-page-open">Sayfa ${d.defenderPage}<br/><strong>Birler: ${d.defenderDigit}</strong></div>`
                      : d.isNeutralDefender
                        ? (!state.isOnline || myId === d.attackerId
                            ? `<button type="button" id="nb-open-def-book" class="btn-secondary">📖 Tarafsız Sayfa Aç</button>`
                            : `<span class="hint">Kitap bekleniyor...</span>`)
                        : !state.isOnline || myId === d.defenderId
                          ? `<button type="button" id="nb-open-def-book" class="btn-primary">📖 Sayfa Aç</button>`
                          : `<span class="hint">Sayfa açması bekleniyor...</span>`
                  }
                </div>
              </div>
            </div>
          `
                    : state.phase === 'claim' && d
                      ? `
            <div class="nb-phase-box">
              <h3>✏️ Karelerini Seç!</h3>
              <p><strong>${escapeHtml(getOwnerVisual(d.winnerId).name)}</strong> kazandı! Haritada yeşil yanıp sönen sınırdan <strong>${d.xCount} kare</strong> seç (${state.selectedClaimCells.length}/${d.xCount}).</p>
              ${
                canIClaim
                  ? `<button type="button" id="nb-confirm-claim" class="btn-primary" ${state.selectedClaimCells.length < d.xCount ? 'disabled' : ''}>✓ ${state.selectedClaimCells.length}/${d.xCount} Kareyi Fethet</button>`
                  : `<div class="waiting-turn-banner">Kazanan oyuncunun kareleri seçmesi bekleniyor...</div>`
              }
            </div>
          `
                      : ''
          }

          <div class="nb-log-box">
            <h4>Savaş Defteri</h4>
            <ul>
              ${state.logs.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  `;

  document.getElementById('nb-exit-home').addEventListener('click', () => {
    leaveNotebookOnlineSession();
    uiState.nb = null;
    uiState.nbGuestView = null;
    uiState.screen = 'home';
    render();
  });

  document.querySelectorAll('[data-nb-r]').forEach((cellBtn) => {
    cellBtn.addEventListener('click', () => {
      const r = Number(cellBtn.dataset.nbR);
      const c = Number(cellBtn.dataset.nbC);
      const ownerId = cellBtn.dataset.nbOwner;

      if (state.phase === 'picking') {
        if (!state.isOnline || myId === activePlayer.id) {
          dispatchNb('pick', { actorId: activePlayer.id, countryId: ownerId });
        }
      } else if (state.phase === 'attack_select') {
        if ((!state.isOnline || myId === activePlayer.id) && neighbors.has(ownerId)) {
          uiState.nbSelectedTarget = ownerId;
          renderNotebook();
        }
      } else if (state.phase === 'claim' && canIClaim) {
        dispatchNb('claim_cell', { actorId: claimActorId, r, c });
      }
    });
  });

  const xRange = document.getElementById('nb-x-range');
  if (xRange) {
    xRange.addEventListener('input', () => {
      uiState.nbAttackX = Number(xRange.value);
      renderNotebook();
    });
  }

  document.querySelectorAll('[data-nb-x]').forEach((b) => {
    b.addEventListener('click', () => {
      uiState.nbAttackX = Number(b.dataset.nbX);
      renderNotebook();
    });
  });

  const launchBtn = document.getElementById('nb-launch-attack');
  if (launchBtn) {
    launchBtn.addEventListener('click', () => {
      const target = uiState.nbSelectedTarget;
      uiState.nbSelectedTarget = null;
      dispatchNb('attack', { actorId: activePlayer.id, targetOwnerId: target, xCount: uiState.nbAttackX });
    });
  }

  const attBookBtn = document.getElementById('nb-open-att-book');
  if (attBookBtn) {
    attBookBtn.addEventListener('click', () => dispatchNb('book', { actorId: d.attackerId }));
  }

  const defBookBtn = document.getElementById('nb-open-def-book');
  if (defBookBtn) {
    defBookBtn.addEventListener('click', () =>
      dispatchNb('book', { actorId: d.isNeutralDefender ? 'neutral' : d.defenderId })
    );
  }

  const confirmClaimBtn = document.getElementById('nb-confirm-claim');
  if (confirmClaimBtn) {
    confirmClaimBtn.addEventListener('click', () => dispatchNb('confirm_claim', { actorId: claimActorId }));
  }

  const rematchBtn = document.getElementById('nb-rematch');
  if (rematchBtn) {
    rematchBtn.addEventListener('click', () => {
      leaveNotebookOnlineSession();
      uiState.nb = null;
      uiState.screen = 'nb-setup';
      render();
    });
  }
}

function stopSongPopAudio() {
  if (uiState.spAudio) {
    try {
      uiState.spAudio.pause();
      uiState.spAudio.src = '';
    } catch {
      // ignore
    }
    uiState.spAudio = null;
  }
  uiState.spAudioRoundId = null;
}

function leaveSongPopOnlineSession() {
  stopSongPopAudio();
  if (uiState.spOnline.session) {
    uiState.spOnline.session.destroy();
    uiState.spOnline.session = null;
  }
  uiState.spOnline.role = null;
  uiState.spOnline.code = '';
  uiState.spOnline.peers = [];
  uiState.spOnline.error = '';
}

function syncSongPopHost() {
  if (!uiState.spOnline.session || uiState.spOnline.role !== 'host' || !uiState.sp) return;
  uiState.spOnline.session.broadcast({
    type: 'SP_STATE',
    state: uiState.sp,
  });
}

async function resolveAndPlaySongPopRound(round, audioEl, statusEl) {
  if (!round || !audioEl) return;
  let previewUrl = round.previewUrl;
  if (!previewUrl) {
    if (statusEl) statusEl.textContent = 'Ses önizlemesi aranıyor...';
    try {
      const term = `${round.artistName} ${round.trackName}`.trim();
      const res = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&limit=1&country=${round.countryCode || 'TR'}`
      );
      const data = await res.json();
      previewUrl = data.results?.[0]?.previewUrl || null;
      if (previewUrl) round.previewUrl = previewUrl;
    } catch {
      previewUrl = null;
    }
  }
  if (!previewUrl) {
    if (statusEl) statusEl.textContent = 'Bu parça için ses önizlemesi bulunamadı (kapak/albüm ipucuyla tahmin edebilirsin).';
    return;
  }
  if (audioEl.src !== previewUrl) {
    audioEl.src = previewUrl;
  }
  try {
    await audioEl.play();
    if (statusEl) statusEl.textContent = '🔊 Şarkı çalıyor — ilk bilen ekstra hız puanı alır!';
  } catch {
    if (statusEl) statusEl.textContent = 'Tarayıcı otomatik sesi engelledi — başlatmak için "▶ Şarkıyı Çal" butonuna bas.';
  }
}

function renderSongPopSetup() {
  const s = uiState.spSetup;
  appEl.innerHTML = `
    <div class="setup-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="sp-back-home" class="btn-secondary">← Ana Sayfa</button>
          <span class="universe-pill">🎵 Melodi Kapışması (SongPop)</span>
        </div>
        <div class="topbar-actions">
          <button type="button" id="sp-go-join" class="btn-secondary">Oda Koduyla Katıl →</button>
        </div>
      </header>

      <section class="panel setup-panel">
        <h2>Çalma Listesi & Kurallar</h2>
        <p class="hint">30 saniyelik resmi ses önizlemeleri çalar; şarkı adını veya sanatçıyı rakiplerinden hızlı tahmin et!</p>

        <div class="field-group">
          <label class="field-label">Çalma Listesi (Kategori)</label>
          <div class="filter-row" style="justify-content:flex-start;">
            ${SONGPOP_PLAYLISTS.map(
              (pl) => `
              <button type="button" class="chip ${s.playlistId === pl.id ? 'active' : ''}" data-sp-pl="${pl.id}">
                ${escapeHtml(pl.name)}
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="setup-row-2">
          <div class="field-group">
            <label class="field-label">Soru Türü</label>
            <div class="pill-group">
              <button type="button" class="pill-btn ${s.questionType === 'mixed' ? 'active' : ''}" data-sp-qtype="mixed">🎲 Karışık</button>
              <button type="button" class="pill-btn ${s.questionType === 'song' ? 'active' : ''}" data-sp-qtype="song">🎵 Şarkı Adı</button>
              <button type="button" class="pill-btn ${s.questionType === 'artist' ? 'active' : ''}" data-sp-qtype="artist">🎤 Sanatçı</button>
            </div>
          </div>

          <div class="field-group">
            <label class="field-label">Tur Sayısı</label>
            <div class="pill-group">
              ${[5, 8, 12]
                .map(
                  (cnt) => `
                <button type="button" class="pill-btn ${s.roundCount === cnt ? 'active' : ''}" data-sp-rcount="${cnt}">${cnt} Şarkı</button>
              `
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="field-group">
          <label class="field-label">Oynama Şekli</label>
          <div class="pill-group">
            <button type="button" class="pill-btn ${s.playMode === 'local' ? 'active' : ''}" data-sp-play="local">📱 Aynı Cihazda (2–4 Kişi)</button>
            <button type="button" class="pill-btn ${s.playMode === 'online' ? 'active' : ''}" data-sp-play="online">🌐 Online Oda (2–4 Kişi)</button>
          </div>
        </div>

        ${
          s.playMode === 'local'
            ? `
          <div class="field-group">
            <label class="field-label">Yarışmacı Sayısı</label>
            <div class="pill-group">
              ${[2, 3, 4]
                .map(
                  (n) => `
                <button type="button" class="pill-btn ${s.playerCount === n ? 'active' : ''}" data-sp-pcount="${n}">${n} Kişi</button>
              `
                )
                .join('')}
            </div>
          </div>
          <div class="trivia-names-grid">
            ${Array.from({ length: s.playerCount }, (_, i) => `
              <div>
                <label class="field-label">${i + 1}. Yarışmacı</label>
                <input type="text" class="sp-pname-input" data-pidx="${i}" value="${escapeHtml(s.playerNames[i])}" maxlength="20" />
              </div>
            `).join('')}
          </div>
        `
            : `
          <div class="field-group">
            <label class="field-label">Oda Sahibi Adın</label>
            <input type="text" id="sp-host-name" value="${escapeHtml(s.playerNames[0])}" maxlength="20" />
          </div>
        `
        }

        <div class="setup-actions">
          <button type="button" id="sp-start-btn" class="btn-primary btn-lg">
            ${s.playMode === 'online' ? '🌐 Online Oda Kur (2–4 Kişi) →' : '🎧 Yarışmayı Başlat →'}
          </button>
        </div>
      </section>
    </div>
  `;

  document.getElementById('sp-back-home').addEventListener('click', () => {
    uiState.screen = 'home';
    render();
  });

  document.getElementById('sp-go-join').addEventListener('click', () => {
    uiState.spOnline.error = '';
    uiState.screen = 'sp-join';
    render();
  });

  document.querySelectorAll('[data-sp-pl]').forEach((b) => {
    b.addEventListener('click', () => {
      s.playlistId = b.dataset.spPl;
      renderSongPopSetup();
    });
  });

  document.querySelectorAll('[data-sp-qtype]').forEach((b) => {
    b.addEventListener('click', () => {
      s.questionType = b.dataset.spQtype;
      renderSongPopSetup();
    });
  });

  document.querySelectorAll('[data-sp-rcount]').forEach((b) => {
    b.addEventListener('click', () => {
      s.roundCount = Number(b.dataset.spRcount);
      renderSongPopSetup();
    });
  });

  document.querySelectorAll('[data-sp-play]').forEach((b) => {
    b.addEventListener('click', () => {
      s.playMode = b.dataset.spPlay;
      renderSongPopSetup();
    });
  });

  document.querySelectorAll('[data-sp-pcount]').forEach((b) => {
    b.addEventListener('click', () => {
      s.playerCount = Number(b.dataset.spPcount);
      renderSongPopSetup();
    });
  });

  document.querySelectorAll('.sp-pname-input').forEach((inp) => {
    inp.addEventListener('input', () => {
      s.playerNames[Number(inp.dataset.pidx)] = inp.value;
    });
  });

  const hostInp = document.getElementById('sp-host-name');
  if (hostInp) {
    hostInp.addEventListener('input', () => {
      s.playerNames[0] = hostInp.value;
    });
  }

  document.getElementById('sp-start-btn').addEventListener('click', () => {
    const yerliUniverse = getPlayableUniverse(getUniverseById('yerli-sarkilar'));
    const yabanciUniverse = getPlayableUniverse(getUniverseById('yabanci-sarkilar'));

    if (s.playMode === 'local') {
      const players = Array.from({ length: s.playerCount }, (_, i) => ({
        id: `p${i + 1}`,
        name: s.playerNames[i] || `${i + 1}. Yarışmacı`,
      }));
      uiState.sp = createSongPopState({
        playlistId: s.playlistId,
        questionType: s.questionType,
        roundCount: s.roundCount,
        players,
        yerliUniverse,
        yabanciUniverse,
        isOnline: false,
      });
      uiState.screen = 'songpop';
      render();
    } else {
      leaveSongPopOnlineSession();
      const code = generateRoomCode();
      uiState.spOnline.role = 'host';
      uiState.spOnline.code = code;
      uiState.spOnline.myPlayerId = 'p1';
      uiState.spOnline.peers = [];
      uiState.spOnline.session = createMultiRoomSession({
        role: 'host',
        code,
        maxGuests: 3,
        onReady: () => {
          if (uiState.screen === 'sp-lobby') renderSongPopLobby();
        },
        onPeersChanged: (list) => {
          uiState.spOnline.peers = list;
          if (uiState.screen === 'sp-lobby') renderSongPopLobby();
        },
        onMessage: (msg, _peerId, playerId) => {
          if (msg?.type === 'SP_ACTION' && uiState.sp) {
            if (msg.action === 'answer') submitSongPopAnswer(uiState.sp, playerId, msg.optionIndex);
            syncSongPopHost();
            renderSongPop();
          }
        },
        onError: (err) => {
          uiState.spOnline.error = err;
          if (uiState.screen === 'sp-lobby') renderSongPopLobby();
        },
      });
      uiState.screen = 'sp-lobby';
      render();
    }
  });
}

function renderSongPopLobby() {
  const s = uiState.spSetup;
  const o = uiState.spOnline;
  const allPlayers = [
    { id: 'p1', name: s.playerNames[0] || 'Oda Sahibi (Sen)' },
    ...o.peers.map((p) => ({ id: p.playerId, name: p.name })),
  ];

  appEl.innerHTML = `
    <div class="setup-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="spl-cancel" class="btn-secondary">← İptal Et</button>
          <span class="universe-pill">🎵 Melodi Kapışması Lobisi</span>
        </div>
      </header>
      <section class="panel setup-panel" style="text-align:center;">
        <h2>Oda Kodu: <span style="color:#fde68a; letter-spacing:0.12em;">${escapeHtml(o.code)}</span></h2>
        <p class="hint">2–4 kişi katılabilir.</p>
        <div class="trivia-lobby-players">
          ${allPlayers
            .map(
              (p, i) => `
            <div class="trivia-lobby-pill">
              <strong>${i + 1}. ${escapeHtml(p.name)}</strong>
              <span>Hazır</span>
            </div>
          `
            )
            .join('')}
        </div>
        ${o.error ? `<div class="error-banner">${escapeHtml(o.error)}</div>` : ''}
        <div class="setup-actions" style="justify-content:center; margin-top:18px;">
          <button type="button" id="spl-start" class="btn-primary btn-lg" ${allPlayers.length < 2 ? 'disabled' : ''}>
            ${allPlayers.length < 2 ? 'En az 1 arkadaşın bekleniyor...' : `🎧 ${allPlayers.length} Kişiyle Başlat →`}
          </button>
        </div>
      </section>
    </div>
  `;

  document.getElementById('spl-cancel').addEventListener('click', () => {
    leaveSongPopOnlineSession();
    uiState.screen = 'sp-setup';
    render();
  });

  document.getElementById('spl-start').addEventListener('click', () => {
    const yerliUniverse = getPlayableUniverse(getUniverseById('yerli-sarkilar'));
    const yabanciUniverse = getPlayableUniverse(getUniverseById('yabanci-sarkilar'));
    uiState.sp = createSongPopState({
      playlistId: s.playlistId,
      questionType: s.questionType,
      roundCount: s.roundCount,
      players: allPlayers,
      yerliUniverse,
      yabanciUniverse,
      isOnline: true,
    });
    syncSongPopHost();
    uiState.screen = 'songpop';
    render();
  });
}

function renderSongPopJoin() {
  const s = uiState.spSetup;
  const o = uiState.spOnline;
  appEl.innerHTML = `
    <div class="setup-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="spj-back" class="btn-secondary">← Ana Sayfa</button>
          <span class="universe-pill">🎵 Melodi Kapışmasına Katıl</span>
        </div>
      </header>
      <section class="panel setup-panel">
        <h2>Oda Koduyla Katıl</h2>
        <form id="spj-form" class="checkout-form">
          <label class="field-label">Oda Kodu</label>
          <input type="text" id="spj-code" maxlength="6" required placeholder="Örn: K7M2" value="${escapeHtml(s.joinCode)}" />
          <label class="field-label">Yarışmacı Adın</label>
          <input type="text" id="spj-name" maxlength="20" required value="${escapeHtml(s.guestName)}" />
          ${o.error ? `<div class="error-banner">${escapeHtml(o.error)}</div>` : ''}
          <button type="submit" class="btn-primary">Odaya Bağlan →</button>
        </form>
      </section>
    </div>
  `;

  document.getElementById('spj-back').addEventListener('click', () => {
    leaveSongPopOnlineSession();
    uiState.screen = 'home';
    render();
  });

  document.getElementById('spj-form').addEventListener('submit', (e) => {
    e.preventDefault();
    leaveSongPopOnlineSession();
    const code = normalizeRoomCode(document.getElementById('spj-code').value);
    const name = document.getElementById('spj-name').value.trim() || 'Oyuncu';
    s.joinCode = code;
    s.guestName = name;
    o.role = 'guest';
    o.code = code;
    o.session = createMultiRoomSession({
      role: 'guest',
      code,
      guestName: name,
      onMessage: (msg) => {
        if (msg?.type === 'MULTI_WELCOME') {
          o.myPlayerId = msg.playerId;
        } else if (msg?.type === 'SP_STATE') {
          uiState.spGuestView = msg.state;
          uiState.screen = 'songpop';
          render();
        } else if (msg?.type === 'MULTI_FULL') {
          o.error = 'Bu oda dolu (maksimum 4 oyuncu).';
          renderSongPopJoin();
        }
      },
      onError: (err) => {
        o.error = err;
        renderSongPopJoin();
      },
    });
  });
}

function renderSongPop() {
  const isGuest = uiState.spOnline.role === 'guest';
  const state = isGuest ? uiState.spGuestView : uiState.sp;
  if (!state) {
    stopSongPopAudio();
    uiState.screen = 'home';
    render();
    return;
  }

  const r = getCurrentSongPopRound(state);
  let myPlayerId = uiState.spOnline.myPlayerId;
  if (!state.isOnline) {
    myPlayerId = state.players[state.turnIndex || 0]?.id || state.players[0].id;
  }
  const myPlayer = state.players.find((p) => p.id === myPlayerId);

  const dispatchSp = (action, payload = {}) => {
    if (isGuest) {
      uiState.spOnline.session?.send({ type: 'SP_ACTION', action, ...payload });
      return;
    }
    if (action === 'answer') submitSongPopAnswer(uiState.sp, myPlayerId, payload.optionIndex);
    else if (action === 'next') {
      stopSongPopAudio();
      nextSongPopRound(uiState.sp);
    }
    if (state.isOnline) syncSongPopHost();
    render();
  };

  const sortedPlayers = [...state.players].sort((a, b) => b.score - a.score);

  appEl.innerHTML = `
    <div class="trivia-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="sp-exit-home" class="btn-secondary">← Ana Sayfa</button>
          <span class="universe-pill">${escapeHtml(state.playlistName)}</span>
          <span class="topbar-title">Şarkı ${state.roundIndex + 1} / ${state.rounds.length}</span>
        </div>
      </header>

      <div class="trivia-scoreboard">
        ${state.players
          .map((p) => {
            const isTurn = p.id === myPlayerId && state.phase === 'playing';
            return `
            <div class="trivia-player-pill ${isTurn ? 'active' : ''}">
              <div class="tr-p-name">${escapeHtml(p.name)} ${p.streak >= 2 ? `<span class="streak-tag">🔥x${p.streak}</span>` : ''}</div>
              <div class="tr-p-score">${p.score} puan</div>
              ${p.lastDelta > 0 && state.phase === 'reveal' ? `<span class="tr-delta pos">+${p.lastDelta}</span>` : ''}
            </div>
          `;
          })
          .join('')}
      </div>

      ${
        state.phase === 'finished'
          ? `
        <div class="panel trivia-finish-card">
          <h2>🏆 Melodi Kapışması Bitti!</h2>
          <p class="hint">Kazanan: <strong>${escapeHtml(sortedPlayers[0]?.name || '')}</strong> (${sortedPlayers[0]?.score || 0} puan)</p>
          <div class="trivia-podium">
            ${sortedPlayers
              .map(
                (p, idx) => `
              <div class="podium-row">
                <span>#${idx + 1} ${escapeHtml(p.name)}</span>
                <strong>${p.score} puan</strong>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="setup-actions" style="justify-content:center;">
            ${!isGuest ? '<button type="button" id="sp-play-again" class="btn-primary">Yeni Melodi Kapışması Kur</button>' : ''}
          </div>
        </div>
      `
          : !r
            ? ''
            : `
        <div class="panel trivia-question-card">
          <div class="sp-player-box">
            <div class="sp-eq">
              <span></span><span></span><span></span><span></span><span></span>
            </div>
            <div id="sp-audio-status" class="hint">30 sn şarkı önizlemesi hazırlanıyor...</div>
            <div class="pill-group" style="justify-content:center;">
              <button type="button" id="sp-replay-btn" class="btn-secondary btn-xs">▶ Şarkıyı Çal / Tekrar Dinle</button>
            </div>
            <audio id="sp-audio-el" preload="auto" style="display:none;"></audio>
          </div>

          <h2 class="tr-q-text">${escapeHtml(r.prompt)}</h2>

          ${
            state.phase === 'playing' && myPlayer?.answerIndex === null
              ? `
            <p class="hint" style="margin-bottom:8px;">Tahmin sırası: <strong>${escapeHtml(myPlayer.name)}</strong></p>
            <div class="trivia-options-grid">
              ${r.options
                .map(
                  (opt, idx) => `
                <button type="button" class="tr-opt-btn opt-${idx}" data-sp-opt="${idx}">
                  <span class="tr-opt-letter">${['A', 'B', 'C', 'D'][idx]}</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `
                )
                .join('')}
            </div>
          `
              : state.phase === 'playing'
                ? `<div class="waiting-turn-banner">Tahminin alındı! Diğer oyuncular bekleniyor...</div>`
                : `
            <div class="sp-reveal-cover">
              <img src="${escapeHtml(r.image)}" alt="${escapeHtml(r.fullName)}" class="sp-cover-img" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${escapeHtml(buildFallbackSvgDataUrl({ name: r.fullName, faction: r.faction || 'Müzik' }))}';" />
              <div>
                <strong>${escapeHtml(r.fullName)}</strong>
                <div class="hint">${escapeHtml(r.faction)}${r.title ? ` • ${escapeHtml(r.title)}` : ''}</div>
              </div>
            </div>
            <div class="trivia-options-grid">
              ${r.options
                .map(
                  (opt, idx) => `
                <div class="tr-opt-btn opt-${idx} ${idx === r.correctIndex ? 'correct' : 'dimmed'}">
                  <span class="tr-opt-letter">${['A', 'B', 'C', 'D'][idx]}</span>
                  <span>${escapeHtml(opt)}</span>
                </div>
              `
                )
                .join('')}
            </div>
            <div class="tr-reveal-box">
              <strong>${escapeHtml(state.lastSummary)}</strong>
              ${!isGuest ? `<button type="button" id="sp-next-round" class="btn-primary">${state.isOnline ? 'Sonraki Şarkı →' : 'Sonraki Oyuncu (Yeni Şarkı) →'}</button>` : '<span class="hint">Oda sahibinin sonraki şarkıya geçmesi bekleniyor...</span>'}
            </div>
          `
          }
        </div>
      `
      }
    </div>
  `;

  if (r && state.phase === 'playing') {
    const audioEl = document.getElementById('sp-audio-el');
    const statusEl = document.getElementById('sp-audio-status');
    uiState.spAudio = audioEl;
    if (uiState.spAudioRoundId !== r.id) {
      uiState.spAudioRoundId = r.id;
      resolveAndPlaySongPopRound(r, audioEl, statusEl);
    } else if (r.previewUrl && audioEl) {
      audioEl.src = r.previewUrl;
      if (statusEl) statusEl.textContent = '▶ Dinlemek için "Şarkıyı Çal" butonuna basabilirsin.';
    }

    const replayBtn = document.getElementById('sp-replay-btn');
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        resolveAndPlaySongPopRound(r, audioEl, statusEl);
      });
    }
  } else {
    stopSongPopAudio();
  }

  document.getElementById('sp-exit-home').addEventListener('click', () => {
    leaveSongPopOnlineSession();
    uiState.sp = null;
    uiState.spGuestView = null;
    uiState.screen = 'home';
    render();
  });

  document.querySelectorAll('[data-sp-opt]').forEach((b) => {
    b.addEventListener('click', () => dispatchSp('answer', { optionIndex: Number(b.dataset.spOpt) }));
  });

  const nextBtn = document.getElementById('sp-next-round');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => dispatchSp('next'));
  }

  const playAgainBtn = document.getElementById('sp-play-again');
  if (playAgainBtn) {
    playAgainBtn.addEventListener('click', () => {
      leaveSongPopOnlineSession();
      uiState.sp = null;
      uiState.screen = 'sp-setup';
      render();
    });
  }
}

function leaveBilFethetOnlineSession() {
  if (uiState.bfOnline.session) {
    uiState.bfOnline.session.destroy();
    uiState.bfOnline.session = null;
  }
  uiState.bfOnline.role = null;
  uiState.bfOnline.code = '';
  uiState.bfOnline.peers = [];
  uiState.bfOnline.error = '';
}

function syncBilFethetHost() {
  if (!uiState.bfOnline.session || uiState.bfOnline.role !== 'host' || !uiState.bf) return;
  uiState.bfOnline.session.broadcast({
    type: 'BF_STATE',
    state: uiState.bf,
  });
}

function renderBfSetup() {
  const s = uiState.bfSetup;
  appEl.innerHTML = `
    <div class="setup-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="bf-back-home" class="btn-secondary">← Ana Sayfa</button>
          <span class="universe-pill">🏰 Bil ve Fethet (2–4 Kişi)</span>
        </div>
        <div class="topbar-actions">
          <button type="button" id="bf-go-join" class="btn-secondary">Oda Koduyla Katıl →</button>
        </div>
      </header>

      <section class="panel setup-panel">
        <h2>Harita & Kale Savaşı Ayarları</h2>
        <p class="hint">1. Aşamada sayısal tahmin sorusuyla boş bölgeleri kapın. 2. Aşamada sınır komşularına 4 şıklı bilgi düellosuyla saldırıp kalelerini yıkın!</p>

        <div class="field-group">
          <label class="field-label">Harita Teması</label>
          <div class="filter-row" style="justify-content:flex-start;">
            ${NOTEBOOK_THEMES.map(
              (t) => `
              <button type="button" class="chip ${s.themeId === t.id ? 'active' : ''}" data-bf-theme="${t.id}">
                ${escapeHtml(t.name)}
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="field-group">
          <label class="field-label">Oynama Şekli</label>
          <div class="pill-group">
            <button type="button" class="pill-btn ${s.playMode === 'local' ? 'active' : ''}" data-bf-play="local">📱 Aynı Cihazda (2–4 Kişi)</button>
            <button type="button" class="pill-btn ${s.playMode === 'online' ? 'active' : ''}" data-bf-play="online">🌐 Online Oda (2–4 Kişi)</button>
          </div>
        </div>

        ${
          s.playMode === 'local'
            ? `
          <div class="field-group">
            <label class="field-label">Oyuncu Sayısı</label>
            <div class="pill-group">
              ${[2, 3, 4]
                .map(
                  (n) => `
                <button type="button" class="pill-btn ${s.playerCount === n ? 'active' : ''}" data-bf-pcount="${n}">${n} Kişi</button>
              `
                )
                .join('')}
            </div>
          </div>
          <div class="trivia-names-grid">
            ${Array.from({ length: s.playerCount }, (_, i) => `
              <div>
                <label class="field-label" style="color:${PLAYER_COLORS[i].border}">${i + 1}. Komutan</label>
                <input type="text" class="bf-pname-input" data-pidx="${i}" value="${escapeHtml(s.playerNames[i])}" maxlength="20" />
              </div>
            `).join('')}
          </div>
        `
            : `
          <div class="field-group">
            <label class="field-label">Oda Sahibi Adın</label>
            <input type="text" id="bf-host-name" value="${escapeHtml(s.playerNames[0])}" maxlength="20" />
          </div>
        `
        }

        <div class="setup-actions">
          <button type="button" id="bf-start-btn" class="btn-primary btn-lg">
            ${s.playMode === 'online' ? '🌐 Online Oda Kur (2–4 Kişi) →' : '🏰 Kaleleri Kur & Başlat →'}
          </button>
        </div>
      </section>
    </div>
  `;

  document.getElementById('bf-back-home').addEventListener('click', () => {
    uiState.screen = 'home';
    render();
  });

  document.getElementById('bf-go-join').addEventListener('click', () => {
    uiState.bfOnline.error = '';
    uiState.screen = 'bf-join';
    render();
  });

  document.querySelectorAll('[data-bf-theme]').forEach((b) => {
    b.addEventListener('click', () => {
      s.themeId = b.dataset.bfTheme;
      renderBfSetup();
    });
  });

  document.querySelectorAll('[data-bf-play]').forEach((b) => {
    b.addEventListener('click', () => {
      s.playMode = b.dataset.bfPlay;
      renderBfSetup();
    });
  });

  document.querySelectorAll('[data-bf-pcount]').forEach((b) => {
    b.addEventListener('click', () => {
      s.playerCount = Number(b.dataset.bfPcount);
      renderBfSetup();
    });
  });

  document.querySelectorAll('.bf-pname-input').forEach((inp) => {
    inp.addEventListener('input', () => {
      s.playerNames[Number(inp.dataset.pidx)] = inp.value;
    });
  });

  const hostInp = document.getElementById('bf-host-name');
  if (hostInp) {
    hostInp.addEventListener('input', () => {
      s.playerNames[0] = hostInp.value;
    });
  }

  document.getElementById('bf-start-btn').addEventListener('click', () => {
    if (s.playMode === 'local') {
      const players = Array.from({ length: s.playerCount }, (_, i) => ({
        id: `p${i + 1}`,
        name: s.playerNames[i] || `${i + 1}. Komutan`,
      }));
      uiState.bf = createBilFethetState({ players, themeId: s.themeId, isOnline: false });
      uiState.screen = 'bil-fethet';
      render();
    } else {
      leaveBilFethetOnlineSession();
      const code = generateRoomCode();
      uiState.bfOnline.role = 'host';
      uiState.bfOnline.code = code;
      uiState.bfOnline.myPlayerId = 'p1';
      uiState.bfOnline.peers = [];
      uiState.bfOnline.session = createMultiRoomSession({
        role: 'host',
        code,
        maxGuests: 3,
        onReady: () => {
          if (uiState.screen === 'bf-lobby') renderBfLobby();
        },
        onPeersChanged: (list) => {
          uiState.bfOnline.peers = list;
          if (uiState.screen === 'bf-lobby') renderBfLobby();
        },
        onMessage: (msg, _peerId, playerId) => {
          if (msg?.type === 'BF_ACTION' && uiState.bf) {
            if (msg.action === 'estimate') submitBfEstimate(uiState.bf, playerId, msg.value);
            else if (msg.action === 'pick_neutral') pickBfNeutralRegion(uiState.bf, playerId, msg.regionId);
            else if (msg.action === 'battle') startBfBattle(uiState.bf, playerId, msg.targetRegionId);
            else if (msg.action === 'mcq') submitBfMcqAnswer(uiState.bf, playerId, msg.optionIndex);
            syncBilFethetHost();
            renderBilFethet();
          }
        },
        onError: (err) => {
          uiState.bfOnline.error = err;
          if (uiState.screen === 'bf-lobby') renderBfLobby();
        },
      });
      uiState.screen = 'bf-lobby';
      render();
    }
  });
}

function renderBfLobby() {
  const s = uiState.bfSetup;
  const o = uiState.bfOnline;
  const allPlayers = [
    { id: 'p1', name: s.playerNames[0] || 'Oda Sahibi (Sen)' },
    ...o.peers.map((p) => ({ id: p.playerId, name: p.name })),
  ];

  appEl.innerHTML = `
    <div class="setup-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="bfl-cancel" class="btn-secondary">← İptal Et</button>
          <span class="universe-pill">🏰 Bil ve Fethet Lobisi</span>
        </div>
      </header>
      <section class="panel setup-panel" style="text-align:center;">
        <h2>Oda Kodu: <span style="color:#fde68a; letter-spacing:0.12em;">${escapeHtml(o.code)}</span></h2>
        <p class="hint">2–4 komutan katılabilir.</p>
        <div class="trivia-lobby-players">
          ${allPlayers
            .map(
              (p, i) => `
            <div class="trivia-lobby-pill" style="border-color:${PLAYER_COLORS[i].border}">
              <strong style="color:${PLAYER_COLORS[i].border}">${i + 1}. ${escapeHtml(p.name)}</strong>
              <span>Hazır</span>
            </div>
          `
            )
            .join('')}
        </div>
        ${o.error ? `<div class="error-banner">${escapeHtml(o.error)}</div>` : ''}
        <div class="setup-actions" style="justify-content:center; margin-top:18px;">
          <button type="button" id="bfl-start" class="btn-primary btn-lg" ${allPlayers.length < 2 ? 'disabled' : ''}>
            ${allPlayers.length < 2 ? 'En az 1 arkadaşın bekleniyor...' : `🏰 ${allPlayers.length} Kişiyle Başlat →`}
          </button>
        </div>
      </section>
    </div>
  `;

  document.getElementById('bfl-cancel').addEventListener('click', () => {
    leaveBilFethetOnlineSession();
    uiState.screen = 'bf-setup';
    render();
  });

  document.getElementById('bfl-start').addEventListener('click', () => {
    uiState.bf = createBilFethetState({ players: allPlayers, themeId: s.themeId, isOnline: true });
    syncBilFethetHost();
    uiState.screen = 'bil-fethet';
    render();
  });
}

function renderBfJoin() {
  const s = uiState.bfSetup;
  const o = uiState.bfOnline;
  appEl.innerHTML = `
    <div class="setup-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="bfj-back" class="btn-secondary">← Ana Sayfa</button>
          <span class="universe-pill">🏰 Bil ve Fethet Odasına Katıl</span>
        </div>
      </header>
      <section class="panel setup-panel">
        <h2>Oda Koduyla Katıl</h2>
        <form id="bfj-form" class="checkout-form">
          <label class="field-label">Oda Kodu</label>
          <input type="text" id="bfj-code" maxlength="6" required placeholder="Örn: K7M2" value="${escapeHtml(s.joinCode)}" />
          <label class="field-label">Komutan Adın</label>
          <input type="text" id="bfj-name" maxlength="20" required value="${escapeHtml(s.guestName)}" />
          ${o.error ? `<div class="error-banner">${escapeHtml(o.error)}</div>` : ''}
          <button type="submit" class="btn-primary">Odaya Bağlan →</button>
        </form>
      </section>
    </div>
  `;

  document.getElementById('bfj-back').addEventListener('click', () => {
    leaveBilFethetOnlineSession();
    uiState.screen = 'home';
    render();
  });

  document.getElementById('bfj-form').addEventListener('submit', (e) => {
    e.preventDefault();
    leaveBilFethetOnlineSession();
    const code = normalizeRoomCode(document.getElementById('bfj-code').value);
    const name = document.getElementById('bfj-name').value.trim() || 'Komutan';
    s.joinCode = code;
    s.guestName = name;
    o.role = 'guest';
    o.code = code;
    o.session = createMultiRoomSession({
      role: 'guest',
      code,
      guestName: name,
      onMessage: (msg) => {
        if (msg?.type === 'MULTI_WELCOME') {
          o.myPlayerId = msg.playerId;
        } else if (msg?.type === 'BF_STATE') {
          uiState.bfGuestView = msg.state;
          uiState.screen = 'bil-fethet';
          render();
        } else if (msg?.type === 'MULTI_FULL') {
          o.error = 'Bu oda dolu (maksimum 4 oyuncu).';
          renderBfJoin();
        }
      },
      onError: (err) => {
        o.error = err;
        renderBfJoin();
      },
    });
  });
}

function renderBilFethet() {
  const isGuest = uiState.bfOnline.role === 'guest';
  const state = isGuest ? uiState.bfGuestView : uiState.bf;
  if (!state) {
    uiState.screen = 'home';
    render();
    return;
  }

  // Determine whose input is expected on this screen
  let activeActorId = uiState.bfOnline.myPlayerId;
  if (!state.isOnline) {
    if (state.phase === 'expansion_q') {
      const p = state.players.find((x) => !x.eliminated && x.estimate === null);
      activeActorId = p ? p.id : state.players[0].id;
    } else if (state.phase === 'expansion_pick') {
      activeActorId = state.expansionQueue[0]?.playerId || state.players[0].id;
    } else if (state.phase === 'battle_select') {
      activeActorId = getActiveBfPlayer(state).id;
    } else if (state.phase === 'battle_mcq' && state.battle) {
      const att = state.players.find((x) => x.id === state.battle.attackerId);
      activeActorId = att.mcqAnswer === null ? state.battle.attackerId : state.battle.defenderId;
    } else if (state.phase === 'battle_tiebreak' && state.battle) {
      const att = state.players.find((x) => x.id === state.battle.attackerId);
      activeActorId = att.estimate === null ? state.battle.attackerId : state.battle.defenderId;
    }
  }

  const myPlayer = state.players.find((p) => p.id === activeActorId);
  const regionMap = Object.fromEntries(state.regions.map((r) => [r.id, r]));
  const battleNeighbors =
    state.phase === 'battle_select' ? new Set(getBfNeighborRegions(state, getActiveBfPlayer(state).id)) : new Set();

  const dispatchBf = (action, payload = {}) => {
    if (isGuest) {
      uiState.bfOnline.session?.send({ type: 'BF_ACTION', action, ...payload });
      return;
    }
    if (action === 'estimate') submitBfEstimate(uiState.bf, activeActorId, payload.value);
    else if (action === 'pick_neutral') pickBfNeutralRegion(uiState.bf, activeActorId, payload.regionId);
    else if (action === 'battle') startBfBattle(uiState.bf, activeActorId, payload.targetRegionId);
    else if (action === 'mcq') submitBfMcqAnswer(uiState.bf, activeActorId, payload.optionIndex);
    if (state.isOnline) syncBilFethetHost();
    render();
  };

  const getRegColor = (reg) => {
    if (!reg || !reg.ownerId) return NEUTRAL_COLOR;
    return state.players.find((p) => p.id === reg.ownerId)?.color || NEUTRAL_COLOR;
  };

  const numQ = getCurrentNumericQ(state);
  const mcqQ = getCurrentMcqQ(state);
  const sortedPlayers = [...state.players].sort((a, b) => getRegionScore(state, b.id) - getRegionScore(state, a.id));

  appEl.innerHTML = `
    <div class="nb-shell">
      <header class="topbar">
        <div class="topbar-brand">
          <button type="button" id="bf-exit-home" class="btn-secondary">← Ana Sayfa</button>
          <span class="universe-pill">🏰 Bil ve Fethet • ${escapeHtml(state.themeName)}</span>
        </div>
        <div class="topbar-actions">
          <span class="topbar-title">${
            state.phase === 'expansion_q' || state.phase === 'expansion_pick'
              ? '1. Aşama: Toprak Paylaşımı'
              : state.phase === 'finished'
                ? 'Oyun Bitti'
                : `2. Aşama: Kale Savaşları (Kalan Tur: ${state.battlesLeft})`
          }</span>
        </div>
      </header>

      <div class="nb-players-bar">
        ${state.players
          .map((p) => {
            const score = getRegionScore(state, p.id);
            const isTurn = p.id === activeActorId && state.phase !== 'finished';
            return `
            <div class="nb-player-pill ${isTurn ? 'active' : ''} ${p.eliminated ? 'eliminated' : ''}" style="--p-border:${p.color.border}">
              <span class="nb-ink-dot" style="background:${p.color.hex}"></span>
              <div>
                <strong>${escapeHtml(p.name)}</strong>
                <span>${score} puan</span>
              </div>
            </div>
          `;
          })
          .join('')}
      </div>

      <div class="nb-main-layout">
        <div class="nb-paper-wrap bf-themed-wrap ${escapeHtml(state.paperClass || 'theme-classic')}">
          ${getThemeMapBackdrop(state.themeId) ? `<div class="bf-map-backdrop" style="background-image:url('${getThemeMapBackdrop(state.themeId)}')"></div>` : ''}
          <div class="nb-paper-margin"></div>
          <div class="nb-grid-stage">
            <div class="nb-grid" style="grid-template-columns: repeat(${state.cols}, minmax(0, 1fr));">
              ${state.grid
                .map((row, r) =>
                  row
                    .map((cell, c) => {
                      const reg = regionMap[cell.regionId];
                      const col = getRegColor(reg);
                      const topSame = r > 0 && state.grid[r - 1][c].regionId === cell.regionId;
                      const leftSame = c > 0 && state.grid[r][c - 1].regionId === cell.regionId;
                      const rightSame = c < state.cols - 1 && state.grid[r][c + 1].regionId === cell.regionId;
                      const bottomSame = r < state.rows - 1 && state.grid[r + 1][c].regionId === cell.regionId;

                      const isPickableNeutral = state.phase === 'expansion_pick' && !reg.ownerId;
                      const isAttackable = state.phase === 'battle_select' && battleNeighbors.has(reg.id);

                      const regPhoto = getRegionPhotoUrl(reg.name);
                      const posX = state.cols > 1 ? ((c / (state.cols - 1)) * 100).toFixed(3) : 0;
                      const posY = state.rows > 1 ? ((r / (state.rows - 1)) * 100).toFixed(3) : 0;
                      const bfPhotoStyle = regPhoto
                        ? `background-image:url('${escapeHtml(regPhoto)}'); background-size:${state.cols * 100}% ${state.rows * 100}%; background-position:${posX}% ${posY}%; box-shadow: inset 0 0 0 999px ${col.bg};`
                        : `background:${col.bg};`;

                      return `
                        <button
                          type="button"
                          class="nb-cell ${isPickableNeutral ? 'claimable' : ''} ${isAttackable ? 'neighbor-target bf-siege-target' : ''}"
                          data-bf-reg="${escapeHtml(reg.id)}"
                          title="${escapeHtml(reg.name)}"
                          style="
                            ${bfPhotoStyle}
                            border-top: ${topSame ? '1px solid rgba(255,255,255,0.1)' : `2px solid ${col.border}`};
                            border-left: ${leftSame ? '1px solid rgba(255,255,255,0.1)' : `2px solid ${col.border}`};
                            border-right: ${rightSame ? '1px solid rgba(255,255,255,0.1)' : `2px solid ${col.border}`};
                            border-bottom: ${bottomSame ? '1px solid rgba(255,255,255,0.1)' : `2px solid ${col.border}`};
                          "
                        ></button>
                      `;
                    })
                    .join('')
                )
                .join('')}
            </div>
            <div class="nb-country-labels">
              ${state.regions
                .map((reg) => {
                  const topPct = ((reg.seedR + 0.5) / state.rows) * 100;
                  const leftPct = ((reg.seedC + 0.5) / state.cols) * 100;
                  const shieldsHtml = reg.isCastle
                    ? `<div class="bf-castle-marker">
                        <span class="bf-castle-icon">🏰</span>
                        <span class="bf-shields-row">${'🛡️'.repeat(reg.shields)}</span>
                      </div>`
                    : '';
                  return `
                    <div class="bf-landmark-wrap" style="top:${topPct}%; left:${leftPct}%;">
                      ${shieldsHtml}
                      <span class="nb-country-tag">${escapeHtml(reg.name)}</span>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>
        </div>

        <aside class="panel nb-side-panel">
          ${
            state.phase === 'finished'
              ? `
            <div class="nb-phase-box">
              <h2>🏆 Zafer: ${escapeHtml(sortedPlayers[0]?.name || '')}</h2>
              <div class="trivia-podium">
                ${sortedPlayers
                  .map(
                    (p, i) => `
                  <div class="podium-row">
                    <span>#${i + 1} ${escapeHtml(p.name)}</span>
                    <strong>${getRegionScore(state, p.id)} puan</strong>
                  </div>
                `
                  )
                  .join('')}
              </div>
              ${!isGuest ? '<button type="button" id="bf-rematch" class="btn-primary">Yeni Oyun Kur</button>' : ''}
            </div>
          `
              : state.phase === 'expansion_q' || state.phase === 'battle_tiebreak'
                ? `
            <div class="nb-phase-box">
              <h3>${state.phase === 'battle_tiebreak' ? '⚖️ Uzatma Tahmin Sorusu' : '📏 Toprak Fetih Tahmini'}</h3>
              <p>${escapeHtml(numQ.question)}</p>
              ${
                myPlayer && !myPlayer.eliminated && myPlayer.estimate === null && (!state.isOnline || state.phase === 'expansion_q' || activeActorId === state.battle?.attackerId || activeActorId === state.battle?.defenderId)
                  ? `
                <form id="bf-est-form" class="checkout-form">
                  <label class="field-label">Tahminin (${escapeHtml(myPlayer.name)}):</label>
                  <input type="number" id="bf-est-input" required placeholder="Sayı yaz..." />
                  <button type="submit" class="btn-primary">Tahmini Gönder</button>
                </form>
              `
                  : `<div class="waiting-turn-banner">Diğer oyuncunun tahmini bekleniyor...</div>`
              }
            </div>
          `
                : state.phase === 'expansion_pick'
                  ? `
            <div class="nb-phase-box">
              <h3>🚩 Toprak Seç!</h3>
              <p><strong>${escapeHtml(myPlayer?.name || '')}</strong>, haritadan <strong>${state.expansionQueue[0]?.picksLeft || 1} adet</strong> boş (gri) bölge seç!</p>
              ${state.isOnline && uiState.bfOnline.myPlayerId !== state.expansionQueue[0]?.playerId ? '<div class="waiting-turn-banner">Diğer oyuncunun seçimi bekleniyor...</div>' : ''}
            </div>
          `
                  : state.phase === 'battle_select'
                    ? `
            <div class="nb-phase-box">
              <h3>⚔️ Saldırı Sırası: ${escapeHtml(getActiveBfPlayer(state).name)}</h3>
              <p class="hint">Sınırın olan bir rakip bölgeye veya 🏰 kalesine tıkla!</p>
              ${state.isOnline && uiState.bfOnline.myPlayerId !== getActiveBfPlayer(state).id ? '<div class="waiting-turn-banner">Rakibin saldırısı bekleniyor...</div>' : ''}
            </div>
          `
                    : state.phase === 'battle_mcq' && state.battle
                      ? `
            <div class="nb-phase-box">
              <h3>🧠 Bilgi Düellosu</h3>
              <p><strong>${escapeHtml(mcqQ.question)}</strong></p>
              ${
                myPlayer && myPlayer.mcqAnswer === null && (activeActorId === state.battle.attackerId || activeActorId === state.battle.defenderId)
                  ? `
                <p class="hint">Cevaplayan: <strong>${escapeHtml(myPlayer.name)}</strong></p>
                <div class="bf-mcq-list">
                  ${mcqQ.options
                    .map(
                      (opt, idx) => `
                    <button type="button" class="btn-secondary" data-bf-mcq="${idx}">${['A', 'B', 'C', 'D'][idx]}) ${escapeHtml(opt)}</button>
                  `
                    )
                    .join('')}
                </div>
              `
                  : `<div class="waiting-turn-banner">Diğer düellocunun cevabı bekleniyor...</div>`
              }
            </div>
          `
                      : ''
          }

          <div class="nb-log-box">
            <h4>Savaş Kayıtları</h4>
            <ul>
              ${state.logs.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  `;

  document.getElementById('bf-exit-home').addEventListener('click', () => {
    leaveBilFethetOnlineSession();
    uiState.bf = null;
    uiState.bfGuestView = null;
    uiState.screen = 'home';
    render();
  });

  const estForm = document.getElementById('bf-est-form');
  if (estForm) {
    estForm.addEventListener('submit', (e) => {
      e.preventDefault();
      dispatchBf('estimate', { value: document.getElementById('bf-est-input').value });
    });
  }

  document.querySelectorAll('[data-bf-reg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const regId = btn.dataset.bfReg;
      if (state.phase === 'expansion_pick') {
        if (!state.isOnline || uiState.bfOnline.myPlayerId === state.expansionQueue[0]?.playerId) {
          dispatchBf('pick_neutral', { regionId: regId });
        }
      } else if (state.phase === 'battle_select') {
        if ((!state.isOnline || uiState.bfOnline.myPlayerId === getActiveBfPlayer(state).id) && battleNeighbors.has(regId)) {
          dispatchBf('battle', { targetRegionId: regId });
        }
      }
    });
  });

  document.querySelectorAll('[data-bf-mcq]').forEach((b) => {
    b.addEventListener('click', () => dispatchBf('mcq', { optionIndex: Number(b.dataset.bfMcq) }));
  });

  const rematchBtn = document.getElementById('bf-rematch');
  if (rematchBtn) {
    rematchBtn.addEventListener('click', () => {
      leaveBilFethetOnlineSession();
      uiState.bf = null;
      uiState.screen = 'bf-setup';
      render();
    });
  }
}

function render() {
  if (uiState.screen === 'home') {
    setUniverseBackdrop(null);
    renderHome();
  } else if (uiState.screen === 'bf-setup') {
    setUniverseBackdrop(null);
    renderBfSetup();
  } else if (uiState.screen === 'bf-lobby') {
    setUniverseBackdrop(null);
    renderBfLobby();
  } else if (uiState.screen === 'bf-join') {
    setUniverseBackdrop(null);
    renderBfJoin();
  } else if (uiState.screen === 'bil-fethet') {
    setUniverseBackdrop(null);
    renderBilFethet();
  } else if (uiState.screen === 'sp-setup') {
    setUniverseBackdrop(null);
    renderSongPopSetup();
  } else if (uiState.screen === 'sp-lobby') {
    setUniverseBackdrop(null);
    renderSongPopLobby();
  } else if (uiState.screen === 'sp-join') {
    setUniverseBackdrop(null);
    renderSongPopJoin();
  } else if (uiState.screen === 'songpop') {
    setUniverseBackdrop(null);
    renderSongPop();
  } else if (uiState.screen === 'nb-setup') {
    setUniverseBackdrop(null);
    renderNotebookSetup();
  } else if (uiState.screen === 'nb-lobby') {
    setUniverseBackdrop(null);
    renderNotebookLobby();
  } else if (uiState.screen === 'nb-join') {
    setUniverseBackdrop(null);
    renderNotebookJoin();
  } else if (uiState.screen === 'notebook') {
    setUniverseBackdrop(null);
    renderNotebook();
  } else if (uiState.screen === 'trivia-setup') {
    setUniverseBackdrop(null);
    renderTriviaSetup();
  } else if (uiState.screen === 'trivia-lobby') {
    setUniverseBackdrop(null);
    renderTriviaLobby();
  } else if (uiState.screen === 'trivia-join') {
    setUniverseBackdrop(null);
    renderTriviaJoin();
  } else if (uiState.screen === 'trivia') {
    setUniverseBackdrop(null);
    renderTrivia();
  } else if (uiState.screen === 'gallery') {
    setUniverseBackdrop(uiState.gallery.universeId);
    renderGallery();
  } else if (uiState.screen === 'join-room') {
    setUniverseBackdrop(null);
    renderJoinRoom();
  } else if (uiState.screen === 'host-lobby') {
    setUniverseBackdrop(uiState.setup.universeId);
    renderHostLobby();
  } else if (uiState.screen === 'guess-who') {
    const activeGwUni =
      isOnlineMatch() && uiState.online.role === 'guest'
        ? uiState.gwGuestView?.universe?.id
        : uiState.gw?.universe?.id;
    setUniverseBackdrop(activeGwUni);
    renderGuessWho();
  } else if (uiState.screen === 'setup' || (!uiState.draft && !uiState.guestSnapshot)) {
    setUniverseBackdrop(uiState.setup.universeId);
    renderSetup();
  } else if (uiState.screen === 'drawing') {
    const activeUniId =
      isOnlineMatch() && uiState.online.role === 'guest'
        ? uiState.guestSnapshot?.universe?.id
        : uiState.draft?.universe?.id;
    setUniverseBackdrop(activeUniId);
    renderDrawAnimation();
  } else {
    const activeUniId =
      isOnlineMatch() && uiState.online.role === 'guest'
        ? uiState.guestSnapshot?.universe?.id
        : uiState.draft?.universe?.id;
    setUniverseBackdrop(activeUniId);
    renderDraft();
  }
}

render();

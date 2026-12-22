const STORAGE_KEY = 'evren_draft_custom_v1';

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveStore(store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore quota errors
  }
}

function getEntry(store, universeId) {
  if (!store[universeId]) {
    store[universeId] = { hiddenIds: [], deletedIds: [], edits: {}, added: [] };
  }
  return store[universeId];
}

export function toggleHideCard(universeId, cardId) {
  const store = loadStore();
  const entry = getEntry(store, universeId);
  const idx = entry.hiddenIds.indexOf(cardId);
  if (idx >= 0) entry.hiddenIds.splice(idx, 1);
  else entry.hiddenIds.push(cardId);
  saveStore(store);
}

export function deleteCard(universeId, cardId) {
  const store = loadStore();
  const entry = getEntry(store, universeId);
  const addedIdx = entry.added.findIndex((c) => c.id === cardId);
  if (addedIdx >= 0) {
    entry.added.splice(addedIdx, 1);
  } else if (!entry.deletedIds.includes(cardId)) {
    entry.deletedIds.push(cardId);
  }
  entry.hiddenIds = entry.hiddenIds.filter((id) => id !== cardId);
  delete entry.edits[cardId];
  saveStore(store);
}

export function editCard(universeId, cardId, patch) {
  const store = loadStore();
  const entry = getEntry(store, universeId);
  const addedCard = entry.added.find((c) => c.id === cardId);
  if (addedCard) {
    Object.assign(addedCard, patch);
  } else {
    entry.edits[cardId] = { ...(entry.edits[cardId] || {}), ...patch };
  }
  saveStore(store);
}

export function addCustomCard(universeId, { name, faction, title, image }) {
  const store = loadStore();
  const entry = getEntry(store, universeId);
  const card = {
    id: `custom-${universeId}-${Date.now()}`,
    name: name.trim(),
    faction: faction.trim() || 'Özel',
    title: title.trim() || 'Özel Kart',
    image: image.trim() || null,
    isCustom: true,
  };
  entry.added.unshift(card);
  saveStore(store);
  return card;
}

export function resetUniverseCustomizations(universeId) {
  const store = loadStore();
  delete store[universeId];
  saveStore(store);
}

export function getGalleryData(universe) {
  const store = loadStore();
  const entry = store[universe.id] || { hiddenIds: [], deletedIds: [], edits: {}, added: [] };
  const hiddenSet = new Set(entry.hiddenIds);
  const deletedSet = new Set(entry.deletedIds);

  const baseList = universe.characters
    .filter((c) => !deletedSet.has(c.id))
    .map((c) => (entry.edits[c.id] ? { ...c, ...entry.edits[c.id] } : c));

  const all = [...entry.added, ...baseList].map((c) => ({
    ...c,
    isHidden: hiddenSet.has(c.id),
  }));

  const hasChanges =
    entry.hiddenIds.length > 0 ||
    entry.deletedIds.length > 0 ||
    Object.keys(entry.edits).length > 0 ||
    entry.added.length > 0;

  return {
    characters: all,
    hiddenCount: entry.hiddenIds.length,
    hasChanges,
  };
}

export function getPlayableUniverse(universe) {
  const { characters } = getGalleryData(universe);
  return {
    ...universe,
    characters: characters.filter((c) => !c.isHidden),
  };
}

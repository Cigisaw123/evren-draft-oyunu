/**
 * WebRTC PeerJS room manager for 2-player remote Online Draft.
 */

const PEER_PREFIX = 'evren-draft-room-';

export function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export function normalizeRoomCode(raw) {
  return String(raw || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 6);
}

export function buildInviteUrl(code) {
  const url = new URL(window.location.href);
  url.search = `?room=${encodeURIComponent(code)}`;
  url.hash = '';
  return url.toString();
}

export function buildPublicSnapshot(state, currentCharacter) {
  return {
    phase: state.phase,
    universe: {
      id: state.universe.id,
      name: state.universe.name,
      subtitle: state.universe.subtitle,
      accentColor: state.universe.accentColor,
      totalCount: state.universe.characters.length,
    },
    config: {
      ...state.config,
      poolLength: state.matchPool.length,
    },
    players: state.players,
    currentIndex: state.currentIndex,
    currentCharacter,
    auction: state.auction,
    logs: state.logs,
  };
}

export function createRoomSession({
  role, // 'host' | 'guest'
  code,
  guestName,
  onReady,
  onPeerConnected,
  onMessage,
  onDisconnected,
  onError,
}) {
  if (typeof window.Peer === 'undefined') {
    onError?.('Online bağlantı kütüphanesi (PeerJS) yüklenemedi. İnternet bağlantını kontrol et.');
    return null;
  }

  const cleanCode = normalizeRoomCode(code);
  const hostPeerId = `${PEER_PREFIX}${cleanCode}`;
  const peer = role === 'host' ? new window.Peer(hostPeerId) : new window.Peer();
  let conn = null;
  let closed = false;

  const wireConnection = (connection) => {
    conn = connection;
    conn.on('open', () => {
      if (closed) return;
      if (role === 'guest') {
        conn.send({ type: 'JOIN', name: guestName || '2. Yarışmacı' });
      }
      onPeerConnected?.();
    });
    conn.on('data', (data) => {
      if (closed) return;
      onMessage?.(data);
    });
    conn.on('close', () => {
      if (closed) return;
      onDisconnected?.();
    });
    conn.on('error', (err) => {
      if (closed) return;
      onError?.(err?.message || 'Bağlantı hatası.');
    });
  };

  peer.on('open', () => {
    if (closed) return;
    onReady?.(cleanCode);
    if (role === 'guest') {
      const connection = peer.connect(hostPeerId, { reliable: true });
      wireConnection(connection);
    }
  });

  if (role === 'host') {
    peer.on('connection', (connection) => {
      if (closed) return;
      if (conn && conn.open) {
        connection.close();
        return;
      }
      wireConnection(connection);
    });
  }

  peer.on('error', (err) => {
    if (closed) return;
    let msg = err?.message || 'Bağlantı hatası.';
    if (err?.type === 'peer-unavailable') {
      msg = `Oda (${cleanCode}) bulunamadı. Oda kodunu kontrol et veya oda sahibinin odayı açtığından emin ol.`;
    } else if (err?.type === 'unavailable-id') {
      msg = 'Bu oda kodu şu an kullanımda, tekrar dene.';
    }
    onError?.(msg);
  });

  return {
    code: cleanCode,
    role,
    send(payload) {
      if (conn && conn.open) {
        conn.send(payload);
      }
    },
    destroy() {
      closed = true;
      try {
        if (conn) conn.close();
        peer.destroy();
      } catch {
        // ignore
      }
    },
  };
}

/**
 * 2-4 kişilik çoklu oda yöneticisi (Bilgi Yarışması için)
 */
export function createMultiRoomSession({
  role, // 'host' | 'guest'
  code,
  guestName,
  maxGuests = 3,
  onReady,
  onPeersChanged,
  onMessage,
  onDisconnected,
  onError,
}) {
  if (typeof window.Peer === 'undefined') {
    onError?.('Online bağlantı kütüphanesi (PeerJS) yüklenemedi.');
    return null;
  }

  const cleanCode = normalizeRoomCode(code);
  const hostPeerId = `${PEER_PREFIX}${cleanCode}`;
  const peer = role === 'host' ? new window.Peer(hostPeerId) : new window.Peer();
  const guestConns = new Map(); // peerId -> { conn, name, playerId }
  let hostConn = null;
  let myPlayerId = role === 'host' ? 'p1' : null;
  let nextSlot = 2;
  let closed = false;

  const notifyPeers = () => {
    const list = Array.from(guestConns.values()).map((g) => ({
      peerId: g.conn.peer,
      playerId: g.playerId,
      name: g.name,
    }));
    onPeersChanged?.(list);
  };

  peer.on('open', (id) => {
    if (closed) return;
    onReady?.(cleanCode, id);
    if (role === 'guest') {
      const connection = peer.connect(hostPeerId, { reliable: true });
      hostConn = connection;
      connection.on('open', () => {
        if (closed) return;
        connection.send({ type: 'MULTI_JOIN', name: guestName || 'Oyuncu' });
      });
      connection.on('data', (data) => {
        if (closed) return;
        if (data?.type === 'MULTI_WELCOME' && data.playerId) {
          myPlayerId = data.playerId;
        }
        onMessage?.(data, hostPeerId);
      });
      connection.on('close', () => {
        if (!closed) onDisconnected?.();
      });
      connection.on('error', (err) => {
        if (!closed) onError?.(err?.message || 'Bağlantı hatası.');
      });
    }
  });

  if (role === 'host') {
    peer.on('connection', (connection) => {
      if (closed) return;
      if (guestConns.size >= maxGuests) {
        connection.on('open', () => {
          connection.send({ type: 'MULTI_FULL' });
          connection.close();
        });
        return;
      }

      const assignedId = `p${nextSlot}`;
      nextSlot += 1;
      const entry = { conn: connection, name: `Oyuncu ${guestConns.size + 2}`, playerId: assignedId };
      guestConns.set(connection.peer, entry);

      connection.on('open', () => {
        if (closed) return;
        connection.send({ type: 'MULTI_WELCOME', playerId: assignedId });
        notifyPeers();
      });
      connection.on('data', (data) => {
        if (closed) return;
        if (data?.type === 'MULTI_JOIN' && data.name) {
          entry.name = String(data.name).trim().slice(0, 20) || entry.name;
          notifyPeers();
        }
        onMessage?.(data, connection.peer, entry.playerId);
      });
      connection.on('close', () => {
        guestConns.delete(connection.peer);
        notifyPeers();
      });
    });
  }

  peer.on('error', (err) => {
    if (closed) return;
    let msg = err?.message || 'Bağlantı hatası.';
    if (err?.type === 'peer-unavailable') {
      msg = `Oda (${cleanCode}) bulunamadı. Kodu kontrol et.`;
    } else if (err?.type === 'unavailable-id') {
      msg = 'Bu oda kodu kullanımda, tekrar dene.';
    }
    onError?.(msg);
  });

  return {
    code: cleanCode,
    role,
    getMyPlayerId: () => myPlayerId,
    broadcast(payload) {
      if (role !== 'host') return;
      guestConns.forEach(({ conn }) => {
        if (conn && conn.open) conn.send(payload);
      });
    },
    send(payload) {
      if (role === 'guest' && hostConn && hostConn.open) {
        hostConn.send(payload);
      }
    },
    destroy() {
      closed = true;
      try {
        guestConns.forEach(({ conn }) => conn.close());
        guestConns.clear();
        if (hostConn) hostConn.close();
        peer.destroy();
      } catch {
        // ignore
      }
    },
  };
}

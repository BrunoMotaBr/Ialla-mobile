class TinyEmitter {
  constructor() {
    this._map = new Map();
  }
  on(evt, fn) {
    if (!this._map.has(evt)) this._map.set(evt, new Set());
    this._map.get(evt).add(fn);
  }
  off(evt, fn) {
    const set = this._map.get(evt);
    if (!set) return;
    set.delete(fn);
    if (set.size === 0) this._map.delete(evt);
  }
  emit(evt, payload) {
    const set = this._map.get(evt);
    if (!set) return;
    // copia para evitar problemas se alguém remover durante o loop
    [...set].forEach((fn) => {
      try { fn(payload); } catch (e) { console.warn("listener error", e); }
    });
  }
}

// Estrutura da mensagem: { id, roomId, userId, texto, criadoEm }
class ChatClient extends TinyEmitter {
  constructor() {
    super();
    this.usuarioAtual = { id: "me", nome: "Você" };
    this.salas = new Set();
  }

  join(roomId) {
    this.salas.add(roomId);
    // TODO: quando tiver backend, abrir socket e avisar join
  }

  leave(roomId) {
    this.salas.delete(roomId);
    // TODO: quando tiver backend, avisar leave
  }

  send(roomId, texto) {
    const msg = {
      id: Math.random().toString(36).slice(2),
      roomId,
      userId: this.usuarioAtual.id,
      texto,
      criadoEm: Date.now(),
    };

    // Emite local (otimista)
    this.emit(`msg:${roomId}`, msg);

    // Simula eco do "servidor"
    setTimeout(() => {
      const eco = {
        ...msg,
        id: Math.random().toString(36).slice(2),
        userId: "bot",
        texto: `Eco do lugar: ${texto}`,
        criadoEm: Date.now(),
      };
      this.emit(`msg:${roomId}`, eco);
    }, 700);
  }
}

export const chat = new ChatClient();
export { ChatClient };
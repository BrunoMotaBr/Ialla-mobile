export function gerarPayloadCheckin(eventoId, usuarioId) {
  return {
    evento: {
      id: eventoId,
      nome: "Evento Exemplo",
    },
    usuario: {
      id: usuarioId,
      nome: "Usuário Teste",
    },
    exp: Date.now() + 1000 * 60 * 5
  };
}

export function validarPayloadCheckin(payload) {
  if (!payload || !payload.evento || !payload.usuario || !payload.exp) {
    return false;
  }

  if (Date.now() > payload.exp) {
    return false;
  }

  return true;
}

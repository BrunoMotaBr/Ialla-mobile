// src/lib/qrcode.js
// Toda a lógica do QR (sem UI), em JS

// gera um payload padronizado para check-in
export function gerarPayloadCheckin({ idEvento, idUsuario, expiracaoSegundos = 300 }) {
  // tempo atual (segundos)
  const agora = Math.floor(Date.now() / 1000);

  const payload = {
    tipo: 'checkin_evento',
    versao: 1,
    id_evento: String(idEvento),
    id_usuario: String(idUsuario),
    iat: agora,                     // issued at
    exp: agora + expiracaoSegundos, // expiração (curta, por segurança)
  };

  // Mantemos como string JSON para ler facilmente no scanner
  // (se quiser, depois a gente troca para base64/assinatura)
  return JSON.stringify(payload);
}

// util para validar rapidamente (no lado do leitor)
// OBS: aqui só valida expiração e formato; assinatura digital é opcional por enquanto
export function validarPayloadCheckin(payloadStr) {
  try {
    const obj = JSON.parse(payloadStr);
    if (obj?.tipo !== 'checkin_evento') return { ok: false, motivo: 'tipo_invalido' };
    if (typeof obj.iat !== 'number' || typeof obj.exp !== 'number') return { ok: false, motivo: 'tempo_invalido' };
    const agora = Math.floor(Date.now() / 1000);
    if (agora > obj.exp) return { ok: false, motivo: 'expirado' };
    if (!obj.id_evento || !obj.id_usuario) return { ok: false, motivo: 'ids_faltando' };
    return { ok: true, dados: obj };
  } catch (e) {
    return { ok: false, motivo: 'json_invalido' };
  }
}

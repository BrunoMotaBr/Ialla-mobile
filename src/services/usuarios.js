// src/services/usuarios.js
import { api } from './api';

/** Verifica se o e-mail está disponível (true = LIVRE, false = já existe) */
export async function verificarEmailDisponivel(email) {
  const emailNorm = String(email || '').trim().toLowerCase();
  if (!emailNorm) throw new Error('e-mail vazio');

  try {
    const resp = await api.get('/usuarios/disponivel', { params: { email: emailNorm } });
    const data = resp?.data || {};
    if (typeof data.disponivel === 'boolean') return data.disponivel; // padrão da nossa API
    if (typeof data.existe === 'boolean') return !data.existe;        // compat
    if (typeof data.available === 'boolean') return data.available;   // compat
    return 'desconhecido';
  } catch (e) {
    if (e?.response?.status === 404) return 'desconhecido';
    const msg =
      e?.response?.data?.mensagem ||
      e?.response?.data?.erro ||
      e?.message ||
      'falha na verificação de e-mail';
    throw new Error(msg);
  }
}

/** Registra usuário — usa APENAS POST /usuarios com { nome, email, senha } */
export async function registrarUsuario(payload) {
  const body = {
    email: payload.email?.trim().toLowerCase(),
    nome: payload.nome,
    senha: payload.senha,
  };
  console.log(body)
  const { data } = await api.post('/usuarios', body); // sem fallback
  if (!data?.id) throw new Error('resposta inválida do servidor');
  return data; // { id, nome, email, criado_em }
}

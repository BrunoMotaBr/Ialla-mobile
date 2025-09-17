import { api } from './api';

// retorna: { token, usuario: { id, email, nome?, avatar_url? } }
export async function fazerLogin(email, senha) {
  const resp = await api.post('/auth/login', { email, senha });
  // resp.data = { token, usuario }
  return resp.data;
}
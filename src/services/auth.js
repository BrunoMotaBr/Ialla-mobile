import { api } from './api';

/**
 * Faz login e retorna { token, usuario }
 * Espera que a API aceite { email, senha } em POST /auth/login
 * Se a sua API estiver em outro caminho (ex: /login), mude abaixo.
 */

export async function fazerLogin(email, senha) {
  const { data } = await api.post('/auth/login', { email, senha });
  // Exemplo de resposta esperada: { token, usuario: { id, nome, email, ... } }
  if (!data?.token) {
    throw new Error('resposta inválida da API (sem token)');
  }
  return data;
}

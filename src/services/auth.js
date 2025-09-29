import { api } from './api';

export async function fazerLogin(email, senha) {
  const resp = await api.post('/login', { email, senha });
  return resp.data; 
}

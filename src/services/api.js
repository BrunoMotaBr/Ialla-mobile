import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://192.168.15.152:3000', // ajuste para o seu IP/porta
  timeout: 15000,
});

// injeta/remove o token no header Authorization
export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

import axios from 'axios';
import { API_URL } from './config';

export const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

let authToken = null;
export function setAuthToken(token) {
  authToken = token || null;
}

api.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (erro) => {
    const msg =
      erro?.response?.data?.mensagem ||
      erro?.response?.data?.error ||
      erro?.message ||
      'erro desconhecido';
    return Promise.reject(new Error(msg));
  }
);

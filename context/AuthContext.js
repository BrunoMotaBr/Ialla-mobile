import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { fazerLogin } from "../src/services/auth";
import { lerSessao, salvarSessao, limparSessao } from "../lib/sessao/sessao";
import { setAuthToken } from "../src/services/api";

const AuthContext = createContext({
  usuario: null,
  token: null,
  carregando: true,
  login: async (_creds) => {},
  logout: async () => {},
});

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const sessao = await lerSessao();
        if (sessao?.usuario) setUsuario(sessao.usuario);
        if (sessao?.token) {
          setToken(sessao.token);
          setAuthToken(sessao.token);
        } else {
          setAuthToken(null);
        }
      } catch (e) {
        console.warn("Erro ao restaurar sessão:", e?.message);
        setAuthToken(null);
      } finally {
        setCarregando(false);
      }
    })();
  }, []);

  async function login({ email, senha }) {
    const { token: novoToken = null, usuario: usuarioAPI } = await fazerLogin(email, senha);
    setUsuario(usuarioAPI);
    setToken(novoToken);
    setAuthToken(novoToken);
    await salvarSessao({ token: novoToken, usuario: usuarioAPI });
  }

  async function logout() {
    setUsuario(null);
    setToken(null);
    setAuthToken(null);
    await limparSessao();
  }

  const value = useMemo(() => ({ usuario, token, carregando, login, logout }), [usuario, token, carregando]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

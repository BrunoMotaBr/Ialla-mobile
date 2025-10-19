// AuthContext.js
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
//import { fazerLogin } from "../src/services/auth";
import { lerSessao, salvarSessao, limparSessao } from "../lib/sessao/sessao";
//import { setAuthToken } from "../src/services/api";

const AuthContext = createContext({
  usuario: null,
  token: null,
  carregando: true,
  login: async (_creds) => {},
  logout: async () => {},
  atualizarUsuario: (_partial) => {},
});

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const sessao = await lerSessao();
        if (sessao?.usuario) setUsuario(sessao.usuario);        // usuario completo
        if (sessao?.token) {
          setToken(sessao.token);
          setAuthToken(sessao.token);
        } else {
          setAuthToken(null);
        }
      } catch {
        setAuthToken(null);
      } finally {
        setCarregando(false);
      }
    })();
  }, []);

  function extrairUsuarioCompleto(resp) {
    // aceita { token, usuario } OU { token, ...camposDoUsuario }
    if (resp?.usuario && typeof resp.usuario === "object") return resp.usuario;
    const { token: _t, ...userFlat } = resp || {};
    return userFlat && Object.keys(userFlat).length ? userFlat : null;
  }

  async function login({ email, senha }) {
    const resp = await fazerLogin(email, senha);
    const novoToken = resp?.token ?? null;
    const usuarioAPI = extrairUsuarioCompleto(resp);

    setUsuario(usuarioAPI || null);
    setToken(novoToken);
    setAuthToken(novoToken);

    await salvarSessao({ token: novoToken, usuario: usuarioAPI || null });
  }

  async function logout() {
    setUsuario(null);
    setToken(null);
    setAuthToken(null);
    await limparSessao();
  }

  function atualizarUsuario(partial) {
    setUsuario((prev) => {
      const next = { ...(prev || {}), ...(partial || {}) };
      // persiste na sessão
      salvarSessao({ token, usuario: next }).catch(() => {});
      return next;
    });
  }

  const value = useMemo(
    () => ({ usuario, token, carregando, login, logout, atualizarUsuario }),
    [usuario, token, carregando]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fazerLogin } from "../src/services/auth";
import { lerSessao, salvarSessao, limparSessao } from "../lib/sessao/sessao";
import { setAuthToken } from "../src/services/http";

const AuthContext = createContext({
  usuario: null,
  token: null,
  carregando: true,
  login: async (_creds) => {},
  logout: async () => {},
  atualizarUsuario: (_partial) => {},
  atualizarUsuarioLocal: async (_partial) => {},
  atualizarEmail: async (_email) => {},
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
      } catch {
        setAuthToken(null);
      } finally {
        setCarregando(false);
      }
    })();
  }, []);

  function extrairUsuarioCompleto(resp) {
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

  const atualizarUsuarioLocal = useCallback(async (parcial) => {
    setUsuario((uAntigo) => {
      const base = uAntigo || {};
      const patch = { ...(parcial || {}) };

    if (patch.foto_url) {
      patch.perfil = { ...(base.perfil || {}), ...(patch.perfil || {}), foto_url: patch.foto_url };
      delete patch.foto_url;
    }

    const perfilNovo = { ...(base.perfil || {}), ...(patch.perfil || {}) };

    const avatarUrlNovo = patch.avatar_url ?? base.avatar_url;

    const novo = {
      ...base,
      ...patch,
      perfil: perfilNovo,
      ...(avatarUrlNovo ? { avatar_url: avatarUrlNovo } : {}),
    };

    AsyncStorage.setItem("@usuario", JSON.stringify(novo)).catch(() => {});
    salvarSessao({ token, usuario: novo }).catch(() => {});
    return novo;
  });
}, [token]);

  const atualizarEmail = useCallback(async (novoEmail) => {
    const emailNorm = String(novoEmail || "").trim().toLowerCase();
    await atualizarUsuarioLocal({ email: emailNorm });
  }, [atualizarUsuarioLocal]);

  function atualizarUsuario(partial) {
    setUsuario((prev) => {
      const next = { ...(prev || {}), ...(partial || {}) };
      salvarSessao({ token, usuario: next }).catch(() => {});
      return next;
    });
  }

  const value = useMemo(
    () => ({ usuario, token, carregando, login, logout, atualizarUsuario, atualizarUsuarioLocal, atualizarEmail }),
    [usuario, token, carregando, atualizarUsuarioLocal, atualizarEmail]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

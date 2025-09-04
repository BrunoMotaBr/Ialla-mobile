// context/AuthContext.js
import React, { createContext, useContext, useEffect, useState } from "react";
import { fazerLogin } from "../src/services/auth";
import { lerSessao, salvarSessao, limparSessao } from "../lib/sessao/sessao";
import { setAuthToken } from "../src/services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const sessao = await lerSessao(); // { token, usuario }
        if (sessao?.token && sessao?.usuario) {
          setToken(sessao.token);
          setUsuario(sessao.usuario);
          setAuthToken(sessao.token); // habilita Authorization em todas requests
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
    // usa o serviço oficial (axios)
    const { token: novoToken, usuario: usuarioAPI } = await fazerLogin(email, senha);
    setToken(novoToken);
    setUsuario(usuarioAPI);
    setAuthToken(novoToken);
    await salvarSessao({ token: novoToken, usuario: usuarioAPI });
  }

  async function logout() {
    setUsuario(null);
    setToken(null);
    setAuthToken(null);
    await limparSessao();
  }

  return (
    <AuthContext.Provider value={{ usuario, token, carregando, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

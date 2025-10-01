import axios from "axios";
import { Platform } from "react-native";

const BASES = {
  androidEmu: "http://10.0.2.2:3333",
  iosSim: "http://localhost:3333",
  redeLocal: "http://192.168.15.152:3333",
};

// FIXO no IP local (para testar no celular)
const baseURL = BASES.redeLocal;

export const api = axios.create({
  baseURL,
  timeout: 15000,
});

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

export function usarRedeLocal(ipComPorta = BASES.redeLocal) {
  api.defaults.baseURL = ipComPorta;
}

function nomeDeArquivo(uri) {
  try {
    const p = uri.split("?")[0];
    return p.substring(p.lastIndexOf("/") + 1) || `arquivo_${Date.now()}.jpg`;
  } catch {
    return `arquivo_${Date.now()}.jpg`;
  }
}

function montarFormDataArquivo({ campo = "arquivo", uri, mime = "image/jpeg", nome }) {
  const fd = new FormData();
  fd.append(campo, {
    uri,
    name: nome || nomeDeArquivo(uri),
    type: mime,
  });
  return fd;
}

/* POSTS */
export async function postsListar({ page = 1, limit = 20 } = {}) {
  const { data } = await api.get("/posts", { params: { page, limit } });
  return data;
}

export async function postsCriar({ autor_id, autor_nome, texto = null, arquivoUri = null, imagem_url = null, avatar_url = null, mime = "image/jpeg" }) {
  if (arquivoUri) {
    const fd = montarFormDataArquivo({ uri: arquivoUri, mime });
    if (texto != null) fd.append("texto", texto);
    fd.append("autor_id", autor_id);
    if (autor_nome != null) fd.append("autor_nome", autor_nome);
    if (avatar_url != null) fd.append("avatar_url", avatar_url);
    const { data } = await api.post("/posts", fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  } else {
    const { data } = await api.post("/posts", {
      autor_id,
      autor_nome,
      avatar_url,
      texto,
      imagem_url,
    });
    return data;
  }
}

export async function postsComentar(postId, { autor_id, texto, autor_nome = null, avatar_url = null }) {
  const { data } = await api.post(`/posts/${postId}/comentarios`, {
    autor_id,
    texto,
    autor_nome,
    avatar_url,
  });
  return data;
}

/* STORIES */
export async function storiesListar({ viewer_id = "" } = {}) {
  const { data } = await api.get("/stories", { params: { viewer_id } });
  return data;
}

export async function storiesCriar({ autor_id, autor_nome, arquivoUri = null, imagem_url = null, avatar_url = null, mime = "image/jpeg" }) {
  if (arquivoUri) {
    const fd = montarFormDataArquivo({ uri: arquivoUri, mime });
    fd.append("autor_id", autor_id);
    if (autor_nome != null) fd.append("autor_nome", autor_nome);
    if (avatar_url != null) fd.append("avatar_url", avatar_url);
    const { data } = await api.post("/stories", fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  } else {
    const { data } = await api.post("/stories", {
      autor_id,
      autor_nome,
      avatar_url,
      imagem_url,
    });
    return data;
  }
}

export async function storyMarcarVisto(storyId, viewer_id) {
  const { data } = await api.post(`/stories/${storyId}/visto`, { viewer_id });
  return data;
}

export async function postsLikedBy(user_id) {
  const { data } = await api.get("/posts/liked", { params: { user_id } });
  return data;
}

api.interceptors.response.use(
  (r) => r,
  (err) => {
    console.log("[API ERRO]", err?.response?.status, err?.response?.data || err?.message);
    return Promise.reject(err);
  }
);

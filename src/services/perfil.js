import { Platform } from "react-native";
import Constants from "expo-constants";
import { BASE_URL } from "./api";

const BASE_URLM =
  Constants.expoConfig?.extra?.API_URL ||
  Constants.manifest?.extra?.API_URL ||
  BASE_URL;

export function inferirMime(uri) {
  const u = (uri || "").split("?")[0].toLowerCase();
  if (u.endsWith(".png")) return "image/png";
  if (u.endsWith(".webp")) return "image/webp";
  if (u.endsWith(".heic") || u.endsWith(".heif")) return "image/heic";
  return "image/jpeg";
}

export function nomeArquivo(mime = "image/jpeg") {
  const ext = mime.split("/")[1]?.replace("jpeg", "jpg") || "jpg";
  return `perfil_${Date.now()}.${ext}`;
}

async function buildFormData(userId, assetUri, mime) {
  const fd = new FormData();
  fd.append("user_id", String(userId));

  if (Platform.OS === "web") {
    const blob = await fetch(assetUri).then(r => r.blob());
    const file = new File([blob], nomeArquivo(blob.type || mime), { type: blob.type || mime });
    fd.append("foto", file);
  } else {
    fd.append("foto", { uri: assetUri, name: nomeArquivo(mime), type: mime });
  }
  return fd;
}

export async function uploadFotoPerfil({ userId, assetUri, mime, token }) {
  const formData = await buildFormData(userId, assetUri, mime);

  const resp = await fetch(`${BASE_URLM}/perfil/foto`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: formData,
  });

  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(data?.erro || "falha_upload");
  return data?.url || null;
}

export async function alterarStatus(id, status) {
  const resp = await fetch(`${BASE_URL}/conta/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({status: status})
  });

  const data = await resp.json().catch(() => ({}));
  if (!resp.ok){ const msg = data?.erro || "falha_ao_atualizar"; throw new Error(msg);}
  return data.usuario; 
}

export async function alterarNome(id, nome) {
  const n = String(nome ?? "").trim();
  if (!id) throw new Error("id_obrigatorio");
  if (!n) throw new Error("nome_obrigatorio");
  if (n.length > 120) throw new Error("nome_max_120");

  const resp = await fetch(`${BASE_URL}/conta/${id}/nome`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ nome: n }),
  });

  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(data?.erro || "falha_ao_atualizar");
  return data.usuario; 
}
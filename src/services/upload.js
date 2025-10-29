import { Platform } from "react-native";
import { BASE_URL } from "./api";

function guessImageMime(uri) {
  const u = (uri || "").split("?")[0].toLowerCase();
  if (u.endsWith(".png")) return "image/png";
  if (u.endsWith(".webp")) return "image/webp";
  if (u.endsWith(".heic") || u.endsWith(".heif")) return "image/heic";
  if (u.endsWith(".jpg") || u.endsWith(".jpeg")) return "image/jpeg";
  return "image/jpeg";
}

/**
 * Envia imagens do ImagePicker para a API (/uploads/fotos)
 * @param {Array<{uri:string, mimeType?:string}>} assets
 * @param {string=} userId
 * @returns {Promise<string[]>} array de URLs (/media/foto/:id)
 */
export async function uploadImagens(assets = [], userId) {
  if (!Array.isArray(assets) || assets.length === 0) return [];

  const fd = new FormData();
  if (userId) fd.append("user_id", String(userId));

  for (let i = 0; i < assets.length; i++) {
    const a = assets[i];
    const mime = a.mimeType || guessImageMime(a.uri);
    const ext = (mime.split("/")[1] || "jpg").replace("jpeg", "jpg");
    const name = `img_${Date.now()}_${i}.${ext}`;

    if (Platform.OS === "web") {
      const resp = await fetch(a.uri);
      const blob = await resp.blob();
      const file = new File([blob], name, { type: mime });
      fd.append("arquivos", file);
    } else {
      fd.append("arquivos", { uri: a.uri, name, type: mime });
    }
  }

  const resp = await fetch(`${BASE_URL}/uploads/fotos`, {
    method: "POST",
    headers: { Accept: "application/json" }, 
    body: fd,
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(data?.erro || "falha_upload");

  return (data.files || []).map(f => f.url).filter(Boolean);
}

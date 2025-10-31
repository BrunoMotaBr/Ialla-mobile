import { BASE_URL } from "./api";

/**
 * Buscar perfis por termo (nome/usuário/email), com suporte a AbortSignal.
 * @param {{ q: string, page?: number, limit?: number, signal?: AbortSignal }} params
 * @returns {Promise<{ page:number, limit:number, total:number, paginas:number, itens:any[] }>}
 */
export async function buscarPerfis({ q, page = 1, limit = 20, signal } = {}) {
  const url = new URL(`${BASE_URL}/api/perfis`);
  url.searchParams.set("q", q);
  url.searchParams.set("page", String(page));
  url.searchParams.set("limit", String(limit));

  const r = await fetch(url.toString(), {
    method: "GET",
    headers: { "Accept": "application/json" },
    signal,
  });
  if (!r.ok) {
    throw new Error(`falha_buscar_perfis_${r.status}`);
  }
  return r.json();
}


export async function getPerfilPublico(id) {
  const candidatas = [
    `${BASE_URL}/api/usuarios/${encodeURIComponent(id)}`,
    `${BASE_URL}/api/perfil?id=${encodeURIComponent(id)}`,
  ];

  let ultimaErro = null;
  for (const url of candidatas) {
    try {
      const r = await fetch(url, { headers: { Accept: "application/json" } });
      if (r.ok) return r.json();
      ultimaErro = new Error(`status_${r.status}`);
    } catch (e) {
      ultimaErro = e;
    }
  }
  throw ultimaErro || new Error("erro_buscar_perfil_publico");
}
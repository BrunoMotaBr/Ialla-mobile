import { BASE_URL } from "./api";

export function adaptarPostAPI(p) {
  const uid = String(p?._id || p?.id);
  return {
    uid,
    autor: p?.perfil?.nome || p?.autor_id || "Usuário",
    avatar: p?.perfil?.foto_url || null,
    imagem: Array.isArray(p?.imagens) && p.imagens.length ? p.imagens[0] : null,
    texto: p?.texto || "",
    tempo: p?.criado_em || "",
    curtidas: Number(p?.curtidas_count || 0),
    comentarios: (p?.comentarios || []).map((c) => ({
      id: String(c?._id || c?.id),
      autor: c?.nome || c?.user_id,
      avatar: c?.foto_url || null,
      texto: c?.texto || "",
      tempo: c?.criado_em || "",
    })),
  };
}

/**
 * Lista posts com cursor.
 * @param {{limit?:number, before?:string, autor_id?:string}} params
 * @returns {Promise<{items:any[], next_cursor:string|null}>}
 */
export async function listarPosts({ limit = 10, before, autor_id } = {}) {
  const qs = new URLSearchParams();
  if (limit) qs.set("limit", String(limit));
  if (before) qs.set("before", before);
  if (autor_id) qs.set("autor_id", String(autor_id));

  const resp = await fetch(`${BASE_URL}/posts?${qs.toString()}`);
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(data?.erro || "falha_ao_listar_posts");

  const items = Array.isArray(data?.items) ? data.items : [];
  return {
    items: items.map(adaptarPostAPI),
    next_cursor: data?.next_cursor || null,
  };
}

export async function obterPost(id) {
  const resp = await fetch(`${BASE_URL}/posts/${id}`);
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(data?.erro || "falha_ao_obter_post");
  return adaptarPostAPI(data?.post);
}

/**
 * Curtir (idempotente: não duplica curtida)
 * @param {string} postId
 * @param {{user_id:string, nome:string}} payload
 * @returns {Promise<{curtido:true, novo:boolean, curtidas_count:number}>}
 */
export async function curtirPost(postId, { user_id, nome }) {
  const resp = await fetch(`${BASE_URL}/posts/${postId}/curtidas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, nome }),
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(data?.erro || "falha_ao_curtir");
  return {
    curtido: true,
    novo: !!data?.novo,
    curtidas_count: Number(data?.curtidas_count || 0),
  };
}

/**
 * Descurtir
 * @param {string} postId
 * @param {string} user_id
 * @returns {Promise<{curtido:false, curtidas_count:number}>}
 */
export async function descurtirPost(postId, user_id) {
  const url = new URL(`${BASE_URL}/posts/${postId}/curtidas`);
  url.searchParams.set("user_id", String(user_id));
  const resp = await fetch(url.toString(), { method: "DELETE" });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(data?.erro || "falha_ao_descurtir");
  return {
    curtido: false,
    curtidas_count: Number(data?.curtidas_count || 0),
  };
}

/**
 * Comentar
 * @param {string} postId
 * @param {{user_id:string, nome:string, texto:string, foto_url?:string}} payload
 * @returns {Promise<{comentario:any, comentarios_count:number}>}
 */
export async function comentarPost(postId, { user_id, nome, texto, foto_url }) {
  const resp = await fetch(`${BASE_URL}/posts/${postId}/comentarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, nome, texto, foto_url }),
  });
  

  const data = await resp.json().catch(() => ({}));
  console.log(resp)
  if (!resp.ok) throw new Error(data?.erro || "falha_ao_comentar");

  const c = data?.comentario || {};
  const comentAdaptado = {
    id: String(c?._id || c?.id),
    autor: c?.nome,
    avatar: c?.foto_url || null,
    texto: c?.texto,
    tempo: c?.criado_em || "",
  };
  return {
    comentario: comentAdaptado,
    comentarios_count: Number(data?.comentarios_count || 0),
  };
}

export async function listarComentarios(postId, { before, limit = 20 } = {}) {
  const p = new URLSearchParams();
  if (limit) p.set("limit", String(limit));
  if (before) p.set("before", before);

  const resp = await fetch(`${BASE_URL}/posts/${postId}/comentarios?${p.toString()}`);
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(data?.erro || "falha_ao_listar_comentarios");
  return data;
}

export async function listarCurtidosDoUsuario(user_id, { before, limit = 500 } = {}) {
  const qs = new URLSearchParams();
  qs.set("user_id", String(user_id));
  if (limit) qs.set("limit", String(limit));
  if (before) qs.set("before", before);

  const resp = await fetch(`${BASE_URL}/posts/curtidos?${qs.toString()}`);
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(data?.erro || "falha_ao_listar_curtidos");
  return { ids: Array.isArray(data?.ids) ? data.ids : [], next_cursor: data?.next_cursor || null };
}
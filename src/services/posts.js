import { BASE_URL } from "./api";

export async function criarPost({
  autor_id,
  perfil,
  texto = "",
  imagens = [],
  localizacao = null,
}) {
  const body = {
    autor_id: String(autor_id || "").trim(),
    perfil: {
      nome: String(perfil?.nome || "").trim(),
      foto_url: perfil?.foto_url ?? null,
    },
    texto: texto?.trim() || undefined,
    imagens: Array.isArray(imagens) ? imagens.filter(Boolean) : imagens ? [imagens] : [],
    ...(localizacao ? { localizacao } : {}),
  };

  if (!body.autor_id) throw new Error("autor_id_obrigatorio");
  if (!body.perfil.nome) throw new Error("perfil_nome_obrigatorio");
  if (!body.texto && body.imagens.length === 0) throw new Error("conteudo_vazio");

  const resp = await fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(data?.erro || "falha_ao_criar_post");
  return data.post;
}

export function perfilDoUsuario(usuario) {
  return {
    nome: usuario?.nome || usuario?.usuario || "Usuário",
    foto_url: usuario?.perfil?.foto_url || usuario?.avatar_url || usuario?.avatarUrl || null,
  };
}
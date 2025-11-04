export const BASE_URL = "https://iallaapi.onrender.com"; 

export async function verificarEmail(email) {
  const resp = await fetch(`${BASE_URL}/api/usuarios/verificar-email?email=${encodeURIComponent(email.trim().toLowerCase())}`);
  const json = await resp.json();
  if (!resp.ok) throw json;
  return json; // { existe: true|false }
}

export async function alterarDataDeNascimento(id, dataNas) {
  const resp = await fetch(`${BASE_URL}/conta/${id}/data-nascimento`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({data_nascimento: dataNas})
  });

  const data = await resp.json().catch(() => ({}));
  if (!resp.ok){ const msg = data?.erro || "falha_ao_atualizar"; throw new Error(msg);}
  return data.usuario; 
}

export async function cadastrarUsuario(dados) {
  const resp = await fetch(`${BASE_URL}/api/usuarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  });
  const json = await resp.json();
  if (!resp.ok) throw json;
  return json; 
}

export async function salvarEstilosPreferidos(usuarioId, gostos) {
  const resp = await fetch(`${BASE_URL}/api/usuarios/${usuarioId}/gostos`,{
    method: "PUT",
    headers: {"content-Type": "application/json" },
    body: JSON.stringify({gostos})
  });
  const json = await resp.json();
  if(!resp.ok) throw json;
  return json;
}

export async function enviarToken(usuarioId, email, senhaAtual) {
  const corpo = {
    user_id: String(usuarioId),
    novo_email: String(email).trim().toLowerCase(),
    senha_atual: String(senhaAtual || ""), 
  };

  const resp = await fetch(`${BASE_URL}/pedir-troca-email`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(corpo),
  });

  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    const msg = data?.erro || "falha";
    throw new Error(msg);
  }
  return data;
}

export async function alterarSenha(userId, senhaAtual, novaSenha) {
  const resp = await fetch(`${BASE_URL}/alterar-senha`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: String(userId),
      senha_atual: String(senhaAtual || ""),
      nova_senha: String(novaSenha || "")
    }),
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(data?.erro || "falha");
  return data;
}
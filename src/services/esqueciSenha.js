import { BASE_URL } from "./api";

export async function pedirRedefinicaoSenha(email) {
  const r = await fetch(`${BASE_URL}/esqueci-senha`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data?.erro || "falha_ao_enviar_email");
  return data; 
}

export async function confirmarRedefinicaoSenha(token, novaSenha) {
  const r = await fetch(`${BASE_URL}/redefinir-senha`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, nova_senha: novaSenha }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data?.erro || "falha_ao_redefinir");
  return data;
}
export function avaliarSenha(senha) {
  const s = String(senha || "");
  const regras = {
    min8: s.length >= 8,
    maiuscula: /[A-Z]/.test(s),
    minuscula: /[a-z]/.test(s),
    numero: /\d/.test(s),
    especial: /[^A-Za-z0-9]/.test(s),
  };
  const score = Object.values(regras).filter(Boolean).length;
  const ok = score === 5;
  let nivel = "fraca";
  if (score >= 4) nivel = "forte";
  else if (score === 3) nivel = "média";
  return { ...regras, score, ok, nivel };
}
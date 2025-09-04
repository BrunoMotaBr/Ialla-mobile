export function normalizar(str) {
  return str
    .toLowerCase()
    .normalize("NFD") // separa acento da letra
    .replace(/[\u0300-\u036f]/g, ""); // remove acentos
}
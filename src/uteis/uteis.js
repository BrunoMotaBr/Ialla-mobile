export const isoParaBR = (iso) => {
  if (!iso) return "";
  const soData = String(iso).split("T")[0];
  const [y, m, d] = soData.split("-");
  return `${d}/${m}/${y}`; 
};

export const brParaISO = (br) => {
  if (!br) return null;
  const [d, m, y] = br.split("/");
  return `${y}-${m}-${d}T00:00:00.000Z`;
};

export const primeiraLetraMaiuscula = (palavra="") => palavra
  ? palavra.trim().charAt(0).toLocaleUpperCase("pt-BR") +
    palavra.trim().slice(1).toLocaleLowerCase("pt-BR")
  : "";
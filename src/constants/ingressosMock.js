export const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));

function addDays(base, days) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}

function sameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function fmtData(dt) {
  const dd = String(dt.getDate()).padStart(2, "0");
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const yyyy = dt.getFullYear();
  const hh = String(dt.getHours()).padStart(2, "0");
  const mi = String(dt.getMinutes()).padStart(2, "0");
  return `${dd}/${mm}/${yyyy} • ${hh}:${mi}`;
}

const CAPAS_INGRESSOS = [
  "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg",
  "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg",
  "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg",
  "https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg",
];

const PRODUTORES = [
  "IALLA Produções",
  "IALLA Exemplo",
  "Suzaninho",
  "UniPiaget",
];

export function gerarMocksIngressos({ aba = "proximos", busca = "", dataFiltro = null }) {
  const hoje = new Date();

  const seeds = Array.from({ length: 12 }).map((_, i) => {
    const isProx = i % 2 === 0;
    const data = isProx ? addDays(hoje, i + 1) : addDays(hoje, -(i + 1));
    const cat = ["Show", "Festival", "Teatro", "Stand-up", "Festa"][i % 5];
    const id = `ing_${i + 1}`;
    return {
      id,
      titulo: `${cat} ${i + 1}`,
      local: ["Arena Central", "Clube da Cidade", "Teatro Municipal", "Parque Luz"][i % 4],
      data,                      
      dataTexto: fmtData(data),  
      usado: data < hoje,        
      capaUrl: CAPAS_INGRESSOS[i % CAPAS_INGRESSOS.length],
      produtores: PRODUTORES[i % PRODUTORES.length],
      cardapio: id === "ing_9",
    };
  });

  let lista = seeds.filter((it) =>
    aba === "proximos" ? it.data >= hoje : it.data < hoje
  );

  const termo = (busca || "").trim().toLowerCase();
  if (termo) {
    lista = lista.filter(
      (it) =>
        it.titulo.toLowerCase().includes(termo) ||
        it.local.toLowerCase().includes(termo)
    );
  }

  if (dataFiltro instanceof Date) {
    lista = lista.filter((it) => sameDay(it.data, dataFiltro));
  }

  lista.sort((a, b) => (aba === "proximos" ? a.data - b.data : b.data - a.data));

  return lista;
}

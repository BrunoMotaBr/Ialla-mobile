
export function gerarMockEvento(id = "ev_1") {
  // pega só o número do id: ev_1, ing_3, etc => 1, 3...
  const idx = Number(String(id).replace(/\D/g, "")) || 1;

  const datas = [
    "Sexta, 10/10/2025 • 20:00",
    "Sábado, 11/10/2025 • 22:00",
    "Domingo, 12/10/2025 • 18:00",
  ];

  const locais = [
    "Arena Central, Centro - SP",
    "Parque Luz, Zona Norte - SP",
    "Teatro Municipal, Centro - SP",
  ];

  const capas = [
    "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1200",
    "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?q=80&w=1200",
    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200",
  ];

  const produtores = [
    { id: "prod_1", nome: "IALLA Productions", avatar: null },
    { id: "prod_2", nome: "Eventos XYZ", avatar: null },
    { id: "prod_3", nome: "Casa do Som", avatar: null },
  ];

  return {
    id,
    titulo: `Show #${idx}`,
    local: locais[(idx - 1) % locais.length],
    dataTexto: datas[(idx - 1) % datas.length],
    capaUrl: capas[(idx - 1) % capas.length], // ⚠️ ESSE NOME TEM QUE BATER
    produtor: produtores[(idx - 1) % produtores.length],
    cardapioUrl: idx % 2 === 0 ? "https://example.com/cardapio.pdf" : null,
  };
}

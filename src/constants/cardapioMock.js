export const CARDAPIO_EVENTOS_MOCK = {
  ing_9: {
    capaUrl:
      "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg",
    titulo: "Festival Ialla",
    local: "Arena Central",
    quandoTexto: "Hoje • 20:00",
    itens: [
      {
        id: "c1",
        categoria: "comidas",
        nome: "Hambúrguer artesanal",
        descricao: "Pão brioche, 180g de carne, queijo e molho especial.",
        preco: "R$ 32,00",
        imagemUrl:
          "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg",
      },
      {
        id: "c2",
        categoria: "comidas",
        nome: "Batata frita",
        descricao: "Porção média, acompanha maionese temperada.",
        preco: "R$ 18,00",
        imagemUrl:
          "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg",
      },
      {
        id: "b1",
        categoria: "bebidas",
        nome: "Refrigerante lata",
        descricao: "Diversos sabores (350 ml).",
        preco: "R$ 8,00",
        imagemUrl:
          "https://images.pexels.com/photos/1552630/pexels-photo-1552630.jpeg",
      },
      {
        id: "b2",
        categoria: "bebidas",
        nome: "Água sem gás",
        descricao: "Garrafa 500 ml.",
        preco: "R$ 5,00",
        imagemUrl:
          "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg",
      },
    ],
  },

  // fallback para qualquer outro idEvento
  default: {
    capaUrl:
      "https://images.pexels.com/photos/167404/pexels-photo-167404.jpeg",
    titulo: "Evento Ialla",
    local: "Local a definir",
    quandoTexto: "Data em breve",
    itens: [],
  },
};

// Função helper que a tela vai usar
export function obterCardapioMock({ idEvento, categoria }) {
  const base =
    CARDAPIO_EVENTOS_MOCK[idEvento] || CARDAPIO_EVENTOS_MOCK.default;

  const itensFiltrados = base.itens.filter(
    (i) => !categoria || i.categoria === categoria
  );

  return {
    cabecalho: {
      capaUrl: base.capaUrl,
      titulo: base.titulo,
      local: base.local,
      quandoTexto: base.quandoTexto,
    },
    itens: itensFiltrados,
  };
}

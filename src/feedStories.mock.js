// src/mocks/feedStories.mock.js

// TODO(api): remover mocks quando integrar com a API real

export const STORIES_MOCK = [
  {
    id: "add",
    nome: "Adicionar",
    avatar: null,
    visto: true,
    seg: [], // não abre viewer
  },
  {
    id: "u1",
    nome: "Bruno",
    avatar: "https://i.pravatar.cc/150?u=bruno",
    visto: false,
    seg: [
      { id: "u1s1", imagem: "https://picsum.photos/id/1015/800/1400", visto: false },
      { id: "u1s2", imagem: "https://picsum.photos/id/1022/800/1400", visto: false },
    ],
  },
  {
    id: "u2",
    nome: "Leticia",
    avatar: "https://i.pravatar.cc/150?u=leticia",
    visto: true,
    seg: [
      { id: "u2s1", imagem: "https://picsum.photos/id/1035/800/1400", visto: true },
      { id: "u2s2", imagem: "https://picsum.photos/id/1043/800/1400", visto: false },
      { id: "u2s3", imagem: "https://picsum.photos/id/1050/800/1400", visto: false },
    ],
  },
  {
    id: "u3",
    nome: "Layo",
    avatar: "https://i.pravatar.cc/150?u=layo",
    visto: false,
    seg: [{ id: "u3s1", imagem: "https://picsum.photos/id/1062/800/1400", visto: false }],
  },
  {
    id: "u4",
    nome: "Lilian",
    avatar: "https://i.pravatar.cc/150?u=lilian",
    visto: true,
    seg: [{ id: "u4s1", imagem: "https://picsum.photos/id/1074/800/1400", visto: true }],
  },
];

export const FEED_MOCK = [
  {
    uid: "p1",
    autor: "Helena",
    avatar: "https://i.pravatar.cc/150?u=helena",
    imagem: "https://images.pexels.com/photos/2683372/pexels-photo-2683372.jpeg",
    texto: "Passeio na floricultura 🌸",
    tempo: "há 3 min",
    curtidas: 7,
    comentarios: [
      {
        id: "c1",
        autor: "Bruno",
        avatar: "https://i.pravatar.cc/150?u=bruno",
        texto: "Ficou linda a foto!",
        tempo: "há 1 min",
      },
      {
        id: "c2",
        autor: "Lilian",
        avatar: "https://i.pravatar.cc/150?u=lilian",
        texto: "Eu amo esse lugar!",
        tempo: "há 5 min",
      },
    ],
  },
  {
    uid: "p2",
    autor: "Daniel",
    avatar: "https://i.pravatar.cc/150?u=daniel",
    imagem: null,
    texto: "Quem vai na Adega 33 hoje? 🍷",
    tempo: "há 12 min",
    curtidas: 8,
    comentarios: [],
  },
  {
    uid: "p3",
    autor: "Leticia",
    avatar: "https://i.pravatar.cc/150?u=leticia",
    imagem: "https://images.pexels.com/photos/21014/pexels-photo.jpg",
    texto: "",
    tempo: "há 25 min",
    curtidas: 15,
    comentarios: [
      {
        id: "c3",
        autor: "Helena",
        avatar: "https://i.pravatar.cc/150?u=helena",
        texto: "Que lugar lindo!",
        tempo: "há 2 min",
      },
    ],
  },
];

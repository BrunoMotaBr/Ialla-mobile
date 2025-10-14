import React, { useState, useCallback, useEffect, useMemo } from "react";
import { View, Image, TextInput, FlatList, RefreshControl, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import { useFocusEffect, useIsFocused  } from "@react-navigation/native";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import estilosCompartilhados from "../../estilo/estilosCompartilhados";
import estilo from "./feed.style";
import { useAuth } from "../../context/AuthContext";

import StoryBubble from "../../componentes/ui/StoryBubble";
import PostCard from "../../componentes/ui/PostCard";
import CommentsSheet from "../../componentes/ui/CommentsSheet";
import StoryViewer from "../../componentes/ui/StoryViewer";

import { useLocation } from "../../context/LocationContext";
import { LogoPequena } from "../../componentes/ui/logo";

const CHAVE_FLAG_PERMISSOES = "@ialla:first_home_permissions_v1";

/* ========================= MOCKS (offline) =========================
   TODO(api): substituir todos os mocks por chamadas reais quando integrar
*/
const IMGS = [
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200",
  "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?q=80&w=1200",
  "https://images.unsplash.com/photo-1507878866276-a947ef722fee?q=80&w=1200",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200",
  "https://images.unsplash.com/photo-1494172961521-33799ddd43a5?q=80&w=1200",
];

/* Avatares de perfis (mock) */
const AVATARES = {
  u_alex:  "https://i.pravatar.cc/150?img=11",
  u_pat:   "https://i.pravatar.cc/150?img=22",
  u_jo:    "https://i.pravatar.cc/150?img=33",
  u_maria: "https://i.pravatar.cc/150?img=44",
};
/* Avatar genérico para convidados/comentários mock */
const AVATAR_CONVIDADO = "https://i.pravatar.cc/150?img=5";

function delay(ms = 500) {
  return new Promise((r) => setTimeout(r, ms));
}

async function mockStoriesListar({ viewer_id }) {
  await delay(300);
  const autores = [
    { id: "u_alex",  nome: "Alex",  avatar_url: AVATARES["u_alex"]  },
    { id: "u_pat",   nome: "Pat",   avatar_url: AVATARES["u_pat"]   },
    { id: "u_jo",    nome: "Jo",    avatar_url: AVATARES["u_jo"]    },
    { id: "u_maria", nome: "Maria", avatar_url: AVATARES["u_maria"] },
  ];
  return {
    itens: autores.map((a, idx) => ({
      autor_id: a.id,
      autor_nome: a.nome,
      avatar_url: a.avatar_url,
      segmentos: [
        { _id: `${a.id}_s1`, imagem_url: IMGS[idx % IMGS.length], ja_visto: idx % 2 === 0 },
        { _id: `${a.id}_s2`, imagem_url: IMGS[(idx + 1) % IMGS.length], ja_visto: false },
      ],
    })),
  };
}

async function mockPostsListar({ page = 1, limit = 10 }) {
  await delay(400);
  const start = (page - 1) * limit;
  const total = 24; // mock total
  const count = Math.min(limit, Math.max(0, total - start));
  const nomes = ["Alex", "Pat", "Jo", "Maria"];
  const ids   = ["u_alex", "u_pat", "u_jo", "u_maria"];

  const itens = Array.from({ length: count }).map((_, i) => {
    const idxAutor = (start + i) % 4;
    const autorId  = ids[idxAutor];
    const uid = `p_${start + i + 1}`;
    return {
      id: uid,
      _id: uid,
      uid,
      autor_nome: nomes[idxAutor],
      autor_id: autorId,
      avatar_url: AVATARES[autorId] || null,
      imagem_url: IMGS[(start + i) % IMGS.length],
      texto: `Post #${start + i + 1} — Este é um exemplo de conteúdo do feed para visualização offline.`,
      curtidas: Math.floor(Math.random() * 100),
      comentarios: [
        {
          id: `c_${uid}_1`,
          autor_nome: "Convidado",
          autor_id: "guest",
          avatar_url: AVATAR_CONVIDADO,
          texto: "Muito bom!",
        },
      ],
    };
  });
  return { itens };
}

function GradientMask({ children, size = 30, focused }) {
  const colors = focused ? ["#FF7A00", "#FFD400"] : ["#BDBDBD", "#E0E0E0"];
  return (
    <MaskedView
      maskElement={
        <View style={{ alignItems: "center", justifyContent: "center" }}>
          {children}
        </View>
      }
    >
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ width: size, height: size }}
      />
    </MaskedView>
  );
}

async function mockPostsLikedBy(viewerId) {
  await delay(200);
  // marca alguns posts como curtidos
  return { ids: ["p_2", "p_5", "p_9", "p_12", "p_16"] };
}

async function mockStoryMarcarVisto(segId, viewerId) {
  await delay(100);
  return { ok: true };
}

async function mockPostsComentar(postId, payload) {
  await delay(200);
  return { ok: true, id: `c_${postId}_${Date.now()}` };
}
/* ================================================================== */

export default function Home({ navigation }) {
  const { usuario } = useAuth();
  const focused = useIsFocused();

  const viewerId = useMemo(
    () => String(usuario?.usuario || usuario?.id || usuario?.email || "anon").trim().toLowerCase(),
    [usuario]
  );
  const viewerNome = usuario?.nome || usuario?.usuario || "Anônimo";
  const viewerAvatar = usuario?.avatar_url || usuario?.avatarUrl || "https://i.pravatar.cc/150?img=12";

  const [stories, setStories] = useState([]);
  const [feed, setFeed] = useState([]);
  const [atualizando, setAtualizando] = useState(false);
  const [offset, setOffset] = useState(0);
  const [temMais, setTemMais] = useState(false);
  const [carregandoMais, setCarregandoMais] = useState(false);
  const [comentariosVisivel, setComentariosVisivel] = useState(false);
  const [comentarios, setComentarios] = useState([]);
  const [comentarioTexto, setComentarioTexto] = useState("");
  const [comentPostId, setComentPostId] = useState(null);
  const [menuAbertoId, setMenuAbertoId] = useState(null);
  const [viewerVisivel, setViewerVisivel] = useState(false);
  const [viewerStartIndex, setViewerStartIndex] = useState(0);

  // --- Estado da busca de perfis (somente UI / TODO de integração) ---
  const [termoBusca, setTermoBusca] = useState("");

  const { pedirPermissao } = useLocation();

  // Permissões de localização (uma vez)
  useEffect(() => {
    (async () => {
      try {
        const jaPediu = await AsyncStorage.getItem(CHAVE_FLAG_PERMISSOES);
        if (!jaPediu) {
          await pedirPermissao();
          await AsyncStorage.setItem(CHAVE_FLAG_PERMISSOES, "1");
        }
      } catch {}
    })();
  }, [pedirPermissao]);

  // ---- Carregadores (usando MOCKS) ------------------------------------------
  const carregarStories = useCallback(async () => {
    const st = await mockStoriesListar({ viewer_id: viewerId }); // TODO(api): storiesListar
    const storiesAdaptados = (st?.itens || []).map((a) => ({
      id: a.autor_id,
      nome: a.autor_nome || a.autor_id,
      avatar: a.avatar_url || null,
      visto: (a.segmentos || []).every((s) => s.ja_visto),
      seg: (a.segmentos || []).map((s) => ({
        id: String(s._id || s.id),
        imagem: s.imagem_url,
        visto: !!s.ja_visto,
      })),
    }));
    const addBubble = {
      id: "add",
      nome: "Adicionar",
      avatar: viewerAvatar,
      visto: true,
      seg: [],
    };
    setStories([addBubble, ...storiesAdaptados]);
  }, [viewerId, viewerAvatar]);

  const carregarFeed = useCallback(
    async (novoOffset = 0, acumular = false) => {
      const LIMIT = 10;
      const page = Math.floor(novoOffset / LIMIT) + 1;

      // TODO(api): substituir por postsListar + postsLikedBy reais
      const [r, liked] = await Promise.all([mockPostsListar({ page, limit: LIMIT }), mockPostsLikedBy(viewerId)]);
      const likedSet = new Set(liked?.ids || []);

      const itens = (r?.itens || []).map((p) => {
        const uid = String(p._id || p.id || p.uid);
        return {
          uid,
          autor: p.autor_nome || p.autor_id,
          avatar: p.avatar_url || null, // << agora vem preenchido do mock
          imagem: p.imagem_url || null,
          texto: p.texto || "",
          tempo: "",
          curtidas: p.curtidas ?? 0,
          _curtiuLocal: likedSet.has(uid),
          comentarios: (p.comentarios || []).map((c) => ({
            id: c.id,
            autor: c.autor_nome || c.autor_id,
            avatar: c.avatar_url || AVATAR_CONVIDADO, // << preenchido
            texto: c.texto,
            tempo: "",
          })),
        };
      });

      setTemMais(itens.length === LIMIT);
      setOffset(novoOffset + itens.length);
      setFeed((prev) => (acumular ? [...prev, ...itens] : itens));
    },
    [viewerId]
  );

  const recarregarTudo = useCallback(async () => {
    setAtualizando(true);
    try {
      await Promise.all([carregarStories(), carregarFeed(0, false)]);
    } finally {
      setAtualizando(false);
    }
  }, [carregarStories, carregarFeed]);

  // Recarrega ao ganhar foco
  useFocusEffect(
    useCallback(() => {
      recarregarTudo();
    }, [recarregarTudo])
  );

  // Se o usuário mudar enquanto a tela está focada, também recarrega
  useEffect(() => {
    recarregarTudo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewerId]);

  // ---- Busca de perfis (placeholder) ----------------------------------------
  const buscarPerfis = useCallback(() => {
    const termo = (termoBusca || "").trim();
    if (!termo) return;
    // TODO(api): GET /usuarios?search=<termo> para buscar perfis
    // TODO(nav): navegar para "ResultadoBuscaPerfis" com { termo } ou abrir perfil direto se houver match exato
    // Ex.: navigation.navigate("ResultadoBuscaPerfis", { termo });
  }, [termoBusca /*, navigation*/]);

  // ---- UI handlers ----------------------------------------------------------
  const abrirStory = (item) => {
    if (item?.id === "add") {
      navigation.navigate("NovoStory");
      return;
    }
    const idx = stories.findIndex((s) => s.id === item.id);
    if (idx >= 0) {
      setViewerStartIndex(idx);
      setViewerVisivel(true);
    }
  };

  const onSegmentSeen = async (pessoaId, segId) => {
    setStories((prev) =>
      prev.map((p) =>
        p.id !== pessoaId
          ? p
          : {
              ...p,
              seg: p.seg.map((s) => (s.id === segId ? { ...s, visto: true } : s)),
              visto: p.seg.every((s) => (s.id === segId ? true : s.visto)),
            }
      )
    );
    try {
      // TODO(api): storyMarcarVisto(segId, viewerId)
      await mockStoryMarcarVisto(segId, viewerId);
    } catch {}
  };

  const onPersonSeen = async (pessoaId) => {
    const alvo = stories.find((s) => s.id === pessoaId);
    if (!alvo) return;

    setStories((prev) =>
      prev.map((p) => (p.id !== pessoaId ? p : { ...p, visto: true, seg: p.seg.map((s) => ({ ...s, visto: true })) }))
    );

    try {
      // TODO(api): storyMarcarVisto para todos os segmentos
      const naoVistos = (alvo.seg || []).filter((s) => !s.visto);
      await Promise.all(naoVistos.map((s) => mockStoryMarcarVisto(s.id, viewerId)));
    } catch {}
  };

  const abrirMenuPost = (postId) => {
    setMenuAbertoId((atual) => (atual === postId ? null : postId));
  };

  const abrirComentarios = (post) => {
    setComentPostId(post?.uid ?? null);
    setComentarios(post?.comentarios ?? []);
    setComentariosVisivel(true);
  };

  const enviarComentario = async () => {
    const texto = (comentarioTexto || "").trim();
    if (!comentPostId || !texto) return;

    try {
      // TODO(api): postsComentar(comentPostId, payload)
      await mockPostsComentar(comentPostId, {
        autor_id: viewerId,
        texto,
        autor_nome: viewerNome,
        avatar_url: viewerAvatar,
      });

      const novo = {
        id: "c" + Date.now(),
        autor: viewerNome,
        avatar: viewerAvatar,
        texto,
        tempo: "",
      };
      setFeed((prev) =>
        prev.map((p) => (p.uid === comentPostId ? { ...p, comentarios: [...(p.comentarios || []), novo] } : p))
      );
      setComentarios((prev) => [...prev, novo]);
      setComentarioTexto("");
    } catch {
      // fallback offline (mantém mesmo comportamento)
      const novo = {
        id: "c" + Date.now(),
        autor: viewerNome,
        avatar: viewerAvatar,
        texto,
        tempo: "",
      };
      setFeed((prev) =>
        prev.map((p) => (p.uid === comentPostId ? { ...p, comentarios: [...(p.comentarios || []), novo] } : p))
      );
      setComentarios((prev) => [...prev, novo]);
      setComentarioTexto("");
    }
  };

  const curtirPost = (postId) => {
    // TODO(api): enviar like/deslike ao backend
    setFeed((prev) =>
      prev.map((p) => {
        if (p.uid !== postId) return p;
        const novo = !p._curtiuLocal;
        const curtidas = (p.curtidas || 0) + (novo ? 1 : -1);
        return { ...p, _curtiuLocal: novo, curtidas: Math.max(0, curtidas) };
      })
    );
  };

  const carregarMais = async () => {
    if (carregandoMais || !temMais) return;
    setCarregandoMais(true);
    await carregarFeed(offset, true);
    setCarregandoMais(false);
  };

  // ---- Render ----------------------------------------------------------------
  return (
    <View style={estilo.container}>
      <LogoPequena />

      <View style={estilosCompartilhados.caixaCabecalho}>
        <TextInput
          style={estilosCompartilhados.barraPesquisa}
          placeholder="Pesquisar perfis"
          placeholderTextColor={"#9E9E9E"}
          value={termoBusca}
          onChangeText={setTermoBusca}
          returnKeyType="search"
          onSubmitEditing={buscarPerfis}
        />
        <View style={estilo.botao}>
          <TouchableOpacity onPress={() => navigation.navigate("Notificacoes")}>
            <GradientMask focused={focused} size={26}>
              <Feather name="bell" size={26} color="#dee1e7" />
            </GradientMask>
          </TouchableOpacity>
        </View>
        <View style={estilo.botaoCorAlt}>
          <TouchableOpacity onPress={() => navigation.navigate("ListaDeChat")}>
            <GradientMask focused={focused} size={26}>
              <Feather name="message-circle" size={26} color="#dee1e7" />
            </GradientMask>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={stories}
        horizontal
        keyExtractor={(it) => it.id}
        renderItem={({ item }) => <StoryBubble item={item} onPress={() => abrirStory(item)} />}
        contentContainerStyle={estilo.storyList}
        showsHorizontalScrollIndicator={false}
      />

      <FlatList
        data={feed}
        keyExtractor={(item) => item.uid}
        renderItem={({ item }) => (
          <PostCard
            item={item}
            menuAbertoId={menuAbertoId}
            onToggleMenu={() => abrirMenuPost(item.uid)}
            onAbrirComentarios={() => abrirComentarios(item)}
            onCurtir={() => curtirPost(item.uid)}
          />
        )}
        onEndReached={carregarMais}
        onEndReachedThreshold={0.5}
        refreshControl={<RefreshControl refreshing={atualizando} onRefresh={recarregarTudo} />}
        contentContainerStyle={estilo.feedList}
      />

      {comentariosVisivel && (
        <CommentsSheet
          visivel={comentariosVisivel}
          comentarios={comentarios}
          comentarioTexto={comentarioTexto}
          setComentarioTexto={setComentarioTexto}
          onFechar={() => setComentariosVisivel(false)}
          onEnviar={enviarComentario}
        />
      )}

      <StoryViewer
        visible={viewerVisivel}
        stories={stories}
        startIndex={viewerStartIndex}
        onClose={() => setViewerVisivel(false)}
        onSegmentSeen={onSegmentSeen}
        onPersonSeen={onPersonSeen}
      />
    </View>
  );
}

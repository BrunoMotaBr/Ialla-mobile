// Home.js
import React, { useState, useCallback, useEffect, useMemo } from "react";
import { View, TextInput, FlatList, RefreshControl, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Feather } from "@expo/vector-icons";
import { useFocusEffect, useIsFocused } from "@react-navigation/native";

import estilosCompartilhados from "../../estilo/estilosCompartilhados";
import estilo from "./feed.style";
import { useAuth } from "../../context/AuthContext";
import { useLocation } from "../../context/LocationContext";
import { BASE_URL } from "../../src/services/api";

import StoryBubble from "../../componentes/ui/StoryBubble";
import PostCard from "../../componentes/ui/PostCard";
import StoryViewer from "../../componentes/ui/StoryViewer";
import GradientMask from "../../componentes/GradientMask";
import { LogoPequena } from "../../componentes/ui/logo";

import {
  listarPosts,
  curtirPost as apiCurtirPost,
  descurtirPost as apiDescurtirPost,
  listarCurtidosDoUsuario,
} from "../../src/services/postsFeed";

const CHAVE_FLAG_PERMISSOES = "@ialla:first_home_permissions_v1";

/* ========================= STORIES API (SEM middleware) ========================= */
async function listarStoriesAPI() {
  const url = `${BASE_URL}/api/stories`;
  const r = await fetch(url, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!r.ok) throw new Error("falha_listar_stories");
  return r.json(); // { ok, stories: [...] }
}

async function marcarStoryVistoAPI({ userId, storyId, segIdx }) {
  const url = `${BASE_URL}/api/stories/${storyId}/seen`;
  const r = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-user-id": String(userId || ""),
    },
    body: JSON.stringify({ user_id: String(userId || ""), seg_idx: segIdx }),
  });
  if (!r.ok) throw new Error("falha_marcar_visto");
  return r.json(); // { ok, ultimo_seg_idx }
}
/* ============================================================================== */

/* Helpers */
const abs = (u) => (!u ? null : (u.startsWith("http") ? u : `${BASE_URL}${u}`));
const likedKey = (viewerId) => `@ialla:liked:${viewerId}`;

async function getLikedSetFromStorage(viewerId) {
  try {
    const raw = await AsyncStorage.getItem(likedKey(viewerId));
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(arr.map(String));
  } catch {
    return new Set();
  }
}
async function saveLikedSetToStorage(viewerId, set) {
  try {
    await AsyncStorage.setItem(likedKey(viewerId), JSON.stringify(Array.from(set)));
  } catch {}
}

export default function Home({ navigation }) {
  const { usuario } = useAuth();
  const focused = useIsFocused();
  const { pedirPermissao } = useLocation();

  const viewerId = useMemo(
    () => String(usuario?.usuario || usuario?.id || usuario?._id || usuario?.email || "anon").trim().toLowerCase(),
    [usuario]
  );
  const viewerNome = usuario?.nome || usuario?.usuario || "Anônimo";

  const [stories, setStories] = useState([]);
  const [feed, setFeed] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [temMais, setTemMais] = useState(false);
  const [carregandoMais, setCarregandoMais] = useState(false);
  const [atualizando, setAtualizando] = useState(false);

  const [menuAbertoId, setMenuAbertoId] = useState(null);
  const [viewerVisivel, setViewerVisivel] = useState(false);
  const [viewerStartIndex, setViewerStartIndex] = useState(0);

  const [termoBusca, setTermoBusca] = useState("");

  // Permissão de localização (uma vez)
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

  // STORIES via API (sem token)
  // dentro da Home.js
  const carregarStories = useCallback(async () => {
    const res = await listarStoriesAPI();
    const bruto = Array.isArray(res?.stories) ? res.stories : [];

    // agrupa por pessoa_id
    const mapa = new Map();
    for (const s of bruto) {
      const pid = String(s.pessoa_id);
      const atual = mapa.get(pid) || {
        id: pid,
        storyId: String(s.story_id), // mantém o mais recente para /seen
        nome: s.pessoa_nome || pid,
        avatar: abs(s.pessoa_avatar_url), // <- garante avatar
        visto: false,
        seg: [],
        criado_em: s.criado_em ? new Date(s.criado_em).getTime() : 0,
      };
      // concatena segmentos (mantém ordem de criação)
      const segs = (s.seg || []).map((g, idx) => ({
        id: String(g._id || `${s.story_id}_${idx}`),
        imagem: abs(g.url),
        visto: false,
        idx, // índice dentro do story
      }));
      atual.seg = atual.seg.concat(segs);
      // usa o story mais novo como principal
      const ts = s.criado_em ? new Date(s.criado_em).getTime() : 0;
      if (ts > atual.criado_em) {
        atual.criado_em = ts;
        atual.storyId = String(s.story_id);
      }
      mapa.set(pid, atual);
    }

    // ordena por mais recente
    const adaptados = Array.from(mapa.values()).sort((a, b) => b.criado_em - a.criado_em);

    const addBubble = { id: "add", nome: "Adicionar", avatar: null, visto: true, seg: [] };
    setStories([addBubble, ...adaptados]);
    }, []);


  // FEED
  const carregarFeed = useCallback(
    async (reset = false) => {
      const params = { limit: 10, before: reset ? undefined : cursor };

      const [postsResp, serverLiked, localLiked] = await Promise.all([
        listarPosts(params),
        listarCurtidosDoUsuario(viewerId).catch(() => ({ ids: [] })),
        getLikedSetFromStorage(viewerId),
      ]);

      const serverLikedSet = new Set((serverLiked?.ids || []).map(String));
      const mergedLiked = new Set([...serverLikedSet, ...localLiked]);

      const adaptados = (postsResp.items || []).map((p) => ({
        ...p,
        avatar: abs(p.avatar),
        imagem: abs(p.imagem),
        _curtiuLocal: mergedLiked.has(String(p.uid)),
      }));

      setFeed((prev) => (reset ? adaptados : [...prev, ...adaptados]));
      setCursor(postsResp.next_cursor || null);
      setTemMais(!!postsResp.next_cursor);
    },
    [cursor, viewerId]
  );

  const recarregarTudo = useCallback(async () => {
    setAtualizando(true);
    try {
      await Promise.all([carregarStories(), carregarFeed(true)]);
    } finally {
      setAtualizando(false);
    }
  }, [carregarStories, carregarFeed]);

  useFocusEffect(
    useCallback(() => {
      recarregarTudo();
    }, [recarregarTudo])
  );

  useEffect(() => {
    recarregarTudo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewerId]);

  // Busca perfis (placeholder)
  const buscarPerfis = useCallback(() => {
    const termo = (termoBusca || "").trim();
    if (!termo) return;
    // TODO(api): GET /usuarios?search=<termo>
  }, [termoBusca]);

  // Stories handlers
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
    // marca local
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
    // envia /seen
    try {
      const st = stories.find((p) => p.id === pessoaId);
      if (!st) return;
      const alvo = st.seg.find((s) => s.id === segId);
      if (alvo == null) return;
      await marcarStoryVistoAPI({ userId: viewerId, storyId: st.storyId, segIdx: alvo.idx });
    } catch {}
  };

  const onPersonSeen = async (pessoaId) => {
    const st = stories.find((s) => s.id === pessoaId);
    if (!st) return;
    // marca local
    setStories((prev) =>
      prev.map((p) => (p.id !== pessoaId ? p : { ...p, visto: true, seg: p.seg.map((s) => ({ ...s, visto: true })) }))
    );
    // envia último índice
    try {
      const lastIdx = (st.seg?.length || 1) - 1;
      if (lastIdx >= 0) {
        await marcarStoryVistoAPI({ userId: viewerId, storyId: st.storyId, segIdx: lastIdx });
      }
    } catch {}
  };

  // Menu do post
  const abrirMenuPost = (postId) => {
    setMenuAbertoId((atual) => (atual === postId ? null : postId));
  };

  // Likes (com persistência local)
  const toggleCurtir = async (postId) => {
    const alvo = feed.find((p) => p.uid === postId);
    if (!alvo) return;

    const storageSet = await getLikedSetFromStorage(viewerId);

    try {
      if (alvo._curtiuLocal) {
        const r = await apiDescurtirPost(postId, viewerId);
        storageSet.delete(String(postId));
        await saveLikedSetToStorage(viewerId, storageSet);

        setFeed((prev) =>
          prev.map((p) => (p.uid === postId ? { ...p, _curtiuLocal: false, curtidas: r.curtidas_count } : p))
        );
      } else {
        const r = await apiCurtirPost(postId, { user_id: viewerId, nome: viewerNome });
        storageSet.add(String(postId));
        await saveLikedSetToStorage(viewerId, storageSet);

        setFeed((prev) =>
          prev.map((p) => (p.uid === postId ? { ...p, _curtiuLocal: true, curtidas: r.curtidas_count } : p))
        );
      }
    } catch {
      // silencioso
    }
  };

  const carregarMais = async () => {
    if (carregandoMais || !temMais) return;
    setCarregandoMais(true);
    await carregarFeed(false);
    setCarregandoMais(false);
  };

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
            onAbrirComentarios={() => {}}
            onCurtir={() => toggleCurtir(item.uid)}
          />
        )}
        onEndReached={carregarMais}
        onEndReachedThreshold={0.5}
        refreshControl={<RefreshControl refreshing={atualizando} onRefresh={recarregarTudo} />}
        contentContainerStyle={estilo.feedList}
      />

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

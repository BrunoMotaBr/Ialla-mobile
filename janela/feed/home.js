// Home.js
import React, { useState, useCallback, useEffect, useMemo, useRef } from "react";
import { View, Text, TextInput, FlatList, RefreshControl, TouchableOpacity, Image, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Feather } from "@expo/vector-icons";
import { useFocusEffect, useIsFocused } from "@react-navigation/native";
import { buscarPerfis as apiBuscarPerfis } from "../../src/services/perfis";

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
import CommentsSheet from "../../componentes/ui/CommentsSheet";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";

import {
  listarPosts,
  curtirPost as apiCurtirPost,
  descurtirPost as apiDescurtirPost,
  listarCurtidosDoUsuario,
  comentarPost, // <-- usar o serviço correto
} from "../../src/services/postsFeed";
import AvaliacaoApp from "../../componentes/AvaliacaoApp";

const TEMPO_ATE_AVALIACAO_MS = 5 * 60 * 1000; // 5 minutos
const CHAVE_FLAG_PERMISSOES = "@ialla:first_home_permissions_v1";

/* ========================= STORIES API (SEM middleware) ========================= */
async function listarStoriesAPI() {
  const url = `${BASE_URL}/api/stories`;
  const r = await fetch(url, { method: "GET", headers: { "Content-Type": "application/json" } });
  if (!r.ok) throw new Error("falha_listar_stories");
  return r.json(); // { ok, stories: [...] }
}

async function marcarStoryVistoAPI({ userId, storyId, segIdx }) {
  const url = `${BASE_URL}/api/stories/${storyId}/seen`;
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-user-id": String(userId || "") },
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

/* ===== Item de sugestão (prévia de perfis) ===== */
function ItemSugestao({ item, onPress }) {
  const foto = abs(item?.avatar_url);
  return (
    <TouchableOpacity style={estilo.itemSugestao} onPress={() => onPress(item)}>
      <Image
        source={foto ? { uri: foto } : require("../../assets/avatar_transparente.png")}
        style={estilo.avatarSugestao}
      />
      <View style={{ flex: 1 }}>
        <Text style={estilo.nomeSugestao} numberOfLines={1}>
          {item?.nome_exibicao || item?.nome || ""}
        </Text>
        {!!item?.status && <Text style={estilo.statusSugestao} numberOfLines={1}>{item.status}</Text>}
      </View>
    </TouchableOpacity>
  );
}

export default function Home({ navigation }) {
  const { usuario } = useAuth();
  const focused = useIsFocused();
  const { pedirPermissao } = useLocation();
  const [mostrarAvaliacao, setMostrarAvaliacao] = useState(false);
  useEffect(() => {
    let timeoutId;

    (async () => {
      try {
        const jaMostrou = await AsyncStorage.getItem(
          "@ialla:avaliacaoApp_jaMostrou"
        );

        if (jaMostrou === "1") return;

        timeoutId = setTimeout(() => {
          setMostrarAvaliacao(true);
        }, TEMPO_ATE_AVALIACAO_MS);
      } catch (e) {
        console.log("Erro ao verificar avaliação do app:", e);
      }
    })();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  async function fecharAvaliacao() {
    try {
      await AsyncStorage.setItem("@ialla:avaliacaoApp_jaMostrou", "1");
    } catch (e) {
      console.log("Erro ao salvar flag da avaliação:", e);
    }
    setMostrarAvaliacao(false);
  }

  async function enviarAvaliacao(nota) {
    try {
      // TODO(api)
      console.log("Nota de avaliação do app:", nota);
      await AsyncStorage.setItem("@ialla:avaliacaoApp_jaMostrou", "1");
    } catch (e) {
      console.log("Erro ao enviar avaliação:", e);
    } finally {
      setMostrarAvaliacao(false);
    }
  }

  // IMPORTANTe: precisa ser o _id do Mongo
  const viewerId = useMemo(() => String(usuario?._id || "").trim(), [usuario]);
  const viewerNome = usuario?.nome || usuario?.usuario || "Anônimo";
  const urlRelativa = usuario?.perfil?.foto_url ?? usuario?.avatar_url ?? null;
  const fotoUsuario = urlRelativa
  ? (urlRelativa.startsWith("http") ? urlRelativa : `${BASE_URL}${urlRelativa}`)
  : null;

  const [stories, setStories] = useState([]);
  const [feed, setFeed] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [temMais, setTemMais] = useState(false);
  const [carregandoMais, setCarregandoMais] = useState(false);
  const [atualizando, setAtualizando] = useState(false);

  // Comentários
  const [comentariosVisivel, setComentariosVisivel] = useState(false);
  const [comentarios, setComentarios] = useState([]);
  const [comentarioTexto, setComentarioTexto] = useState("");
  const [postSelecionadoId, setPostSelecionadoId] = useState(null);

  const [menuAbertoId, setMenuAbertoId] = useState(null);

// 🔹 estados do alerta
  const [alertVisivel, setAlertVisivel] = useState(false);
  const [alertLinhas, setAlertLinhas] = useState([]);
  const [alertPostId, setAlertPostId] = useState(null);
  const [alertTipo, setAlertTipo] = useState(null);

  const [viewerVisivel, setViewerVisivel] = useState(false);
  const [viewerStartIndex, setViewerStartIndex] = useState(0);

  // ===== Busca com prévia =====
  const [termoBusca, setTermoBusca] = useState("");
  const [sugestoes, setSugestoes] = useState([]);
  const [buscandoPerfis, setBuscandoPerfis] = useState(false);
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);
  const debounceRef = useRef({ timer: null, ctrl: null });

  const formatarTempo = (iso) => {
    if (!iso) return "";
    const dif = Math.max(0, Date.now() - new Date(iso).getTime());
    const min = Math.floor(dif / 60000);
    if (min < 1) return "agora";
    if (min < 60) return `${min} min`;
    const h = Math.floor(min / 60);
    if (h < 24) return `${h} h`;
    const d = Math.floor(h / 24);
    return `${d} d`;
  };

  const adaptarComentarios = (items = []) =>
    items.map((c) => ({
      id: String(c._id || c.id),
      autor: c.nome || "",
      texto: c.texto || "",
      tempo: formatarTempo(c.criado_em),
      avatar: abs(c.foto_url),
    }));

  async function listarComentarios(postId, { limit = 30, before } = {}) {
    const qs = new URLSearchParams();
    if (limit) qs.set("limit", String(limit));
    if (before) qs.set("before", before);
    const url = `${BASE_URL}/posts/${postId}/comentarios?` + qs.toString();
    const r = await fetch(url);
    if (!r.ok) throw new Error("falha_listar_comentarios");
    return r.json(); // { ok, items, next_cursor }
  }

  const abrirComentarios = useCallback(async (post) => {
    try {
      const pid = String(post?.uid || post?._id);
      if (!pid) return;
      setPostSelecionadoId(pid);
      const res = await listarComentarios(pid, { limit: 30 });
      setComentarios(adaptarComentarios(res.items || []));
      setComentariosVisivel(true);
    } catch {
      setComentarios([]); // abre vazio
      setComentariosVisivel(true);
    }
  }, []);

  const fecharComentarios = useCallback(() => {
    setComentariosVisivel(false);
    setComentarioTexto("");
    setPostSelecionadoId(null);
  }, []);

  const enviarComentarioAtual = useCallback(async () => {
    const txt = (comentarioTexto || "").trim();
    if (!txt || !postSelecionadoId) return;
    if (!viewerId) {
      console.warn("Sem _id do usuário. Faça login novamente.");
      return;
    }

    try {
      const { comentario, comentarios_count } = await comentarPost(postSelecionadoId, {
        user_id: viewerId,
        nome: viewerNome,
        texto: txt,
        foto_url: null,
      });

      

      const novo = {
        id: String(comentario?.id || comentario?._id || Date.now()),
        autor: viewerNome,
        texto: comentario?.texto || txt,
        tempo: "agora",
        avatar: fotoUsuario,
      };

      setComentarios((prev) => [novo, ...prev]);
      setComentarioTexto("");

    setFeed((prev) =>
      prev.map((p) =>
        p.uid === postSelecionadoId
          ? { ...p, comentarios: (p.comentarios ?? 0) + 1 }
          : p
      )
    );
    } catch (e) {
      console.warn("Falha ao comentar:", e);
    }
  }, [comentarioTexto, postSelecionadoId, viewerId, viewerNome]);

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
  const carregarStories = useCallback(async () => {
    const res = await listarStoriesAPI();
    const bruto = Array.isArray(res?.stories) ? res.stories : [];

    // agrupa por pessoa_id
    const mapa = new Map();
    for (const s of bruto) {
      const pid = String(s.pessoa_id);
      const atual = mapa.get(pid) || {
        id: pid,
        storyId: String(s.story_id),
        nome: s.pessoa_nome || pid,
        avatar: abs(s.pessoa_avatar_url),
        visto: false,
        seg: [],
        criado_em: s.criado_em ? new Date(s.criado_em).getTime() : 0,
      };
      const segs = (s.seg || []).map((g, idx) => ({
        id: String(g._id || `${s.story_id}_${idx}`),
        imagem: abs(g.url),
        visto: false,
        idx,
      }));
      atual.seg = atual.seg.concat(segs);
      const ts = s.criado_em ? new Date(s.criado_em).getTime() : 0;
      if (ts > atual.criado_em) {
        atual.criado_em = ts;
        atual.storyId = String(s.story_id);
      }
      mapa.set(pid, atual);
    }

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

  useFocusEffect(useCallback(() => { recarregarTudo(); }, [recarregarTudo]));

  useEffect(() => {
    recarregarTudo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewerId]);

  // ====== Prévia: buscar enquanto digita (debounce) ======
  useEffect(() => {
    const termo = (termoBusca || "").trim();

    if (debounceRef.current.timer) clearTimeout(debounceRef.current.timer);
    if (debounceRef.current.ctrl && typeof debounceRef.current.ctrl.abort === "function") {
      try { debounceRef.current.ctrl.abort(); } catch {}
    }

    if (termo.length < 2) {
      setSugestoes([]);
      setMostrarSugestoes(false);
      return;
    }

    setBuscandoPerfis(true);
    setMostrarSugestoes(true);

    const ctrl = (typeof AbortController === "function") ? new AbortController() : null;
    debounceRef.current.ctrl = ctrl;

    debounceRef.current.timer = setTimeout(async () => {
      try {
        const res = await apiBuscarPerfis({ q: termo, limit: 8, signal: ctrl?.signal });
        setSugestoes(Array.isArray(res?.itens) ? res.itens : []);
      } catch {
        // silencioso
      } finally {
        setBuscandoPerfis(false);
      }
    }, 300);

    return () => {
      if (debounceRef.current.timer) clearTimeout(debounceRef.current.timer);
      if (debounceRef.current.ctrl && typeof debounceRef.current.ctrl.abort === "function") {
        try { debounceRef.current.ctrl.abort(); } catch {}
      }
    };
  }, [termoBusca]);

  // Busca perfis (enter)
  const buscarPerfis = useCallback(async () => {
    const termo = (termoBusca || "").trim();
    if (!termo) return;
    try {
      setBuscandoPerfis(true);
      const res = await apiBuscarPerfis({ q: termo, limit: 10 });
      const itens = Array.isArray(res?.itens) ? res.itens : [];
      setMostrarSugestoes(false);
      if (itens.length > 0) navigation.navigate("PerfilPublico", { usuarioId: itens[0]._id });
    } finally {
      setBuscandoPerfis(false);
    }
  }, [termoBusca, navigation]);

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
      const st = stories.find((p) => p.id === pessoaId);
      if (!st) return;
      const alvo = st.seg.find((s) => s.id === segId);
      if (!alvo) return;
      await marcarStoryVistoAPI({ userId: viewerId, storyId: st.storyId, segIdx: alvo.idx });
    } catch {}
  };

  const onPersonSeen = async (pessoaId) => {
    const st = stories.find((s) => s.id === pessoaId);
    if (!st) return;
    setStories((prev) =>
      prev.map((p) => (p.id !== pessoaId ? p : { ...p, visto: true, seg: p.seg.map((s) => ({ ...s, visto: true })) }))
    );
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

  // 🔹 chamada pelo PostCard quando escolhe uma ação
  const abrirAlertAcao = (postId, tipo, linhas) => {
    setAlertPostId(postId);
    setAlertTipo(tipo);
    setAlertLinhas(linhas);
    setAlertVisivel(true);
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

  // Navegar para perfil ao tocar na sugestão
  const abrirPerfil = useCallback((u) => {
    setMostrarSugestoes(false);
    setTermoBusca("");
    navigation.navigate("PerfilPublico", { usuarioId: u?._id });
  }, [navigation]);

  return (
    <View style={estilo.container}>
      <LogoPequena />

      <View style={estilosCompartilhados.caixaCabecalho}>
        <View style={{ flex: 1 }}>
          <TextInput
            style={estilosCompartilhados.barraPesquisa}
            placeholder="Pesquisar perfis"
            placeholderTextColor={"#9E9E9E"}
            value={termoBusca}
            onChangeText={(v) => { setTermoBusca(v); setMostrarSugestoes(true); }}
            returnKeyType="search"
            onSubmitEditing={buscarPerfis}
          />

          {/* Dropdown de sugestões */}
          {mostrarSugestoes && (
            <View style={estilo.dropdownSugestoes}>
              {buscandoPerfis && sugestoes.length === 0 ? (
                <View style={estilo.loadingSugestao}>
                  <ActivityIndicator size="small" />
                </View>
              ) : (
                <FlatList
                  keyboardShouldPersistTaps="always"
                  data={sugestoes}
                  keyExtractor={(it) => it._id}
                  renderItem={({ item }) => <ItemSugestao item={item} onPress={abrirPerfil} />}
                  ListEmptyComponent={
                    <View style={estilo.loadingSugestao}>
                      <Text style={estilo.statusSugestao}>Nenhum perfil encontrado</Text>
                    </View>
                  }
                />
              )}
            </View>
          )}
        </View>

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
            onToggleMenuinterno={(postId, tipo, linhas) =>
              abrirAlertAcao(postId, tipo, linhas)
            }
            onAbrirComentarios={() => abrirComentarios(item)}
            onCurtir={() => toggleCurtir(item.uid)}
          />
        )}
        onEndReached={carregarMais}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={atualizando} onRefresh={recarregarTudo} />
        }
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
      
      <CommentsSheet
        visivel={comentariosVisivel}
        comentarios={comentarios}
        comentarioTexto={comentarioTexto}
        setComentarioTexto={setComentarioTexto}
        onFechar={fecharComentarios}
        onEnviar={enviarComentarioAtual}
      />
      <AvaliacaoApp
        visivel={mostrarAvaliacao}
        onFechar={fecharAvaliacao}
        onEnviar={enviarAvaliacao}
      />
      <AlertaEscolha
        modo="simnao"
        visivel={alertVisivel}
        linhas={alertLinhas}
        onEscolha={(resposta) => {
          setAlertVisivel(false);

          if (resposta === "sim") {
            // TODO: aqui depois você usa alertPostId e alertTipo
            // ex: if (alertTipo === 1) { deixarDeSeguir(alertPostId); }
          }
        }}
      />
    </View>
  );
}

import React, { useState, useCallback, useEffect, useMemo } from "react";
import { View, Text, TextInput, FlatList, RefreshControl, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import estilosCompartilhados from "../../estilo/estilosCompartilhados";
import estilo from "./feed.style";
import { postsListar, storiesListar, postsLikedBy } from "../../src/services/api";
import { useAuth } from "../../context/AuthContext";

import StoryBubble from "../../componentes/ui/StoryBubble";
import PostCard from "../../componentes/ui/PostCard";
import CommentsSheet from "../../componentes/ui/CommentsSheet";
import StoryViewer from "../../componentes/ui/StoryViewer";

import { useLocation } from "../../context/LocationContext";

const CHAVE_FLAG_PERMISSOES = "@ialla:first_home_permissions_v1";

export default function Home({ navigation }) {
  const { usuario } = useAuth();

  const viewerId = useMemo(
    () => String(usuario?.usuario || usuario?.id || usuario?.email || "anon").trim().toLowerCase(),
    [usuario]
  );
  const viewerNome = usuario?.nome || usuario?.usuario || "Anônimo";
  const viewerAvatar = usuario?.avatar_url || usuario?.avatarUrl || null;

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

  const { pedirPermissao } = useLocation();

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

  useEffect(() => {
    (async () => {
      try {
        // STORIES
        const st = await storiesListar({ viewer_id: viewerId });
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

        const LIMIT = 10;
        const pf = await postsListar({ page: 1, limit: LIMIT });

        // pega ids curtidos pelo usuário logado
        const liked = await postsLikedBy(viewerId);
        const likedSet = new Set(liked?.ids || []);

        const feedAdaptado = (pf?.itens || []).map((p) => {
          const uid = String(p._id || p.id || p.uid);
          return {
            uid,
            autor: p.autor_nome || p.autor_id,
            avatar: p.avatar_url || null,
            imagem: p.imagem_url || null,
            texto: p.texto || "",
            tempo: "",
            curtidas: p.curtidas ?? 0,
            _curtiuLocal: likedSet.has(uid), // <<< AQUI
            comentarios: (p.comentarios || []).map((c) => ({
              id: c.id,
              autor: c.autor_nome || c.autor_id,
              avatar: c.avatar_url || null,
              texto: c.texto,
              tempo: "",
            })),
          };
        });
        setFeed(feedAdaptado);
        setTemMais(feedAdaptado.length === LIMIT);
        setOffset(feedAdaptado.length);
      } catch {}
    })();
  }, [viewerId, viewerAvatar]);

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
      const { storyMarcarVisto } = await import("../../src/services/api");
      await storyMarcarVisto(segId, viewerId);
    } catch {}
  };

  const onPersonSeen = async (pessoaId) => {
    const alvo = stories.find((s) => s.id === pessoaId);
    if (!alvo) return;

    setStories((prev) =>
      prev.map((p) => (p.id !== pessoaId ? p : { ...p, visto: true, seg: p.seg.map((s) => ({ ...s, visto: true })) }))
    );

    try {
      const { storyMarcarVisto } = await import("../../src/services/api");
      const naoVistos = (alvo.seg || []).filter((s) => !s.visto);
      await Promise.all(naoVistos.map((s) => storyMarcarVisto(s.id, viewerId)));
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
      const { postsComentar } = await import("../../src/services/api");
      await postsComentar(comentPostId, {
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
    setFeed(prev => prev.map(p => {
      if (p.uid !== postId) return p;
      const novo = !p._curtiuLocal;
      const curtidas = (p.curtidas || 0) + (novo ? 1 : -1);
      return { ...p, _curtiuLocal: novo, curtidas: Math.max(0, curtidas) };
    }));
  };

  const carregarFeed = useCallback(async (novoOffset = 0, acumular = false) => {
    const LIMIT = 10;
    const page = Math.floor(novoOffset / LIMIT) + 1;

    // busca posts + ids curtidos pelo usuário
    const [r, liked] = await Promise.all([
      postsListar({ page, limit: LIMIT }),
      postsLikedBy(viewerId),
    ]);
    const likedSet = new Set(liked?.ids || []);

    const itens = (r?.itens || []).map((p) => {
      const uid = String(p._id || p.id || p.uid);
      return {
        uid,
        autor: p.autor_nome || p.autor_id,
        avatar: p.avatar_url || null,
        imagem: p.imagem_url || null,
        texto: p.texto || "",
        tempo: "",
        curtidas: p.curtidas ?? 0,
        _curtiuLocal: likedSet.has(uid), // <- mantém o coração vermelho
        comentarios: (p.comentarios || []).map((c) => ({
          id: c.id,
          autor: c.autor_nome || c.autor_id,
          avatar: c.avatar_url || null,
          texto: c.texto,
          tempo: "",
        })),
      };
    });

    setTemMais(itens.length === LIMIT);
    setOffset(novoOffset + itens.length);
    setFeed((prev) => (acumular ? [...prev, ...itens] : itens));
  }, [viewerId]);

  const recarregarFeed = async () => {
    setAtualizando(true);
    await carregarFeed(0, false);
    setAtualizando(false);
  };

  const carregarMais = async () => {
    if (carregandoMais || !temMais) return;
    setCarregandoMais(true);
    await carregarFeed(offset, true);
    setCarregandoMais(false);
  };

  return (
    <View style={estilo.container}>
      <Text style={estilosCompartilhados.tituloIALLA}>IALLA</Text>

      <View style={estilosCompartilhados.caixaCabecalho}>
        <TextInput
          style={estilosCompartilhados.barraPesquisa}
          placeholder="Pesquisar"
          placeholderTextColor={"#9E9E9E"}
        />
        <View style={estilo.botao}>
          <TouchableOpacity onPress={() => navigation.navigate("Notificacoes")}>
            <Feather name="bell" size={26} color="#dee1e7" />
          </TouchableOpacity>
        </View>
        <View style={estilo.botaoCorAlt}>
          <TouchableOpacity onPress={() => navigation.navigate("ListaDeChat")}>
            <MaterialCommunityIcons name="menu" size={26} color="#FFFFFF" />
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
        refreshControl={<RefreshControl refreshing={atualizando} onRefresh={recarregarFeed} />}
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

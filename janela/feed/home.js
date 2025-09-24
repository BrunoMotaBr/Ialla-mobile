import React, { useState, useCallback, useEffect } from "react";
import { View, Text, TextInput, FlatList, RefreshControl, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import estilosCompartilhados from "../../estilo/estilosCompartilhados";
import estilo from "./feed.style";
import { STORIES_MOCK, FEED_MOCK } from "../../src/feedStories.mock"; // ajuste o caminho se necessário

import StoryBubble from "../../componentes/ui/StoryBubble";
import PostCard from "../../componentes/ui/PostCard";
import CommentsSheet from "../../componentes/ui/CommentsSheet";
import StoryViewer from "../../componentes/ui/StoryViewer";

import { useLocation } from "../../context/LocationContext";

const CHAVE_FLAG_PERMISSOES = "@ialla:first_home_permissions_v1";

export default function Home({ navigation }) {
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

  // Pedir permissões na 1ª visita à Home (por enquanto só localização)
  useEffect(() => {
    (async () => {
      try {
        const jaPediu = await AsyncStorage.getItem(CHAVE_FLAG_PERMISSOES);
        if (!jaPediu) {
          // Localização
          await pedirPermissao(); // abre o prompt; se negar, tudo bem — o app segue
          await AsyncStorage.setItem(CHAVE_FLAG_PERMISSOES, "1");
        }
      } catch {
        // se der erro ao gravar/buscar, ignora e segue
      }
    })();
  }, [pedirPermissao]);

  useEffect(() => {
    // TODO(api): substituir por GET /stories e GET /feed
    setStories(STORIES_MOCK);
    setFeed(FEED_MOCK);
  }, []);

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

  const onSegmentSeen = (pessoaId, segId) => {
    // TODO(api): marcar segmento como visto (PATCH/POST)
  };

  const onPersonSeen = (pessoaId) => {
    // TODO(api): marcar pessoa/story como visto (PATCH/POST)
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
    // TODO(api): POST /posts/:id/comentarios { texto: comentarioTexto }
    setComentarioTexto("");
  };

  const curtirPost = async (postId) => {
    // TODO(api): POST /posts/:id/curtir (ou toggle)
  };

  const carregarFeed = useCallback(async (novoOffset = 0, acumular = false) => {
    // TODO(api): GET /feed?offset=&limit=
    setTemMais(false);
    setOffset(novoOffset);
    setFeed((prev) => (acumular ? prev : []));
  }, []);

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
        renderItem={({ item }) => (
          <StoryBubble item={item} onPress={() => abrirStory(item)} />
        )}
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

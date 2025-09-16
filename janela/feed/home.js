import React, { useState, useCallback, useEffect } from "react";
import { View, Text, TextInput, FlatList, RefreshControl, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import estilosCompartilhados from "../../estilo/estilosCompartilhados";
import estilo from "./feed.style";
import { STORIES_MOCK, FEED_MOCK } from "../../src/feedStories.mock"; // ajuste o caminho se necessário


import StoryBubble from "../../componentes/ui/StoryBubble";
import PostCard from "../../componentes/ui/PostCard";
import CommentsSheet from "../../componentes/ui/CommentsSheet";
import StoryViewer from "../../componentes/ui/StoryViewer"

export default function Home({ navigation }) {
  const [stories, setStories] = useState([]); // TODO(api): carregar lista de stories [{ id, nome, avatar, visto, seg: [{id, imagem, visto}] }]
  const [feed, setFeed] = useState([]);       // TODO(api): carregar feed inicial [{ uid, autor, avatar, imagem?, texto?, tempo, curtidas, comentarios: [...] }]
  const [atualizando, setAtualizando] = useState(false);
  const [offset, setOffset] = useState(0);
  const [temMais, setTemMais] = useState(false);
  const [carregandoMais, setCarregandoMais] = useState(false);
  const [comentariosVisivel, setComentariosVisivel] = useState(false);
  const [comentarios, setComentarios] = useState([]);         // TODO(api): formato dos comentários [{id, autor, avatar, texto, tempo}]
  const [comentarioTexto, setComentarioTexto] = useState("");  // TODO(api): enviar comentário
  const [comentPostId, setComentPostId] = useState(null);
  const [menuAbertoId, setMenuAbertoId] = useState(null);
  const [viewerVisivel, setViewerVisivel] = useState(false);
  const [viewerStartIndex, setViewerStartIndex] = useState(0);

  useEffect(() => {
    // TODO(api): substituir por GET /stories e GET /feed
    setStories(STORIES_MOCK);
    setFeed(FEED_MOCK);
  }, []);

  const abrirStory = (item) => {
    if (item?.id === "add") {
      navigation.navigate('NovoStory')
      return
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
    setComentarios(post?.comentarios ?? []); // TODO(api): opcionalmente carregar sob demanda por post.uid
    setComentariosVisivel(true);
  };

  const enviarComentario = async () => {
    // TODO(api): POST /posts/:id/comentarios { texto: comentarioTexto }
    // TODO(ui): após sucesso, atualizar lista local de comentários
    setComentarioTexto("");
  };

  const curtirPost = async (postId) => {
    // TODO(api): POST /posts/:id/curtir (ou toggle)
    // TODO(ui): refletir contagem localmente
  };

  const carregarFeed = useCallback(async (novoOffset = 0, acumular = false) => {
    // TODO(api): GET /feed?offset=&limit=
    // TODO(paginação): atualizar temMais, offset e feed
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
          // TODO(api): onSubmitEditing -> buscar no feed
        />
        <View style={estilo.botao}>
          <TouchableOpacity onPress={() => navigation.navigate('Notificacoes')}>
            <Feather name="bell" size={26} color="#dee1e7" />
          </TouchableOpacity>
        </View>
        <View style={estilo.botaoCorAlt}>
          <TouchableOpacity onPress={() => navigation.navigate('ListaDeChat')}>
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
        stories={stories}       // TODO(api): garantir formato [{id, nome, avatar, visto, seg: [{id, imagem, visto}]}]
        startIndex={viewerStartIndex}
        onClose={() => setViewerVisivel(false)}
        onSegmentSeen={onSegmentSeen}
        onPersonSeen={onPersonSeen}
      />
    </View>
  );
}

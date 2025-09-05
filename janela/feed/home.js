// screens/Home.js
import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  RefreshControl,
  Alert,
} from "react-native";
import { FontAwesome, MaterialIcons, MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import estilosCompartilhados from "../../estilo/estilosCompartilhados";
import estilo from "./feed.style";

/* ===================== DADOS INICIAIS (mock) ===================== */
// TODO(api): remover mocks e integrar com a API nos pontos marcados.
const STORIES_INICIAIS = [
  { id: "add", nome: "Adicionar", avatar: null, visto: true },
  { id: "u1", nome: "Bruno", avatar: null, visto: true },
  { id: "u2", nome: "Leticia", avatar: null, visto: true },
  { id: "u3", nome: "Layo", avatar: null, visto: true },
  { id: "u4", nome: "Lilian", avatar: null, visto: true },
];

const FEED_INICIAL = [
  {
    uid: "p1",
    autor: "Helena",
    avatar: "https://i.pravatar.cc/150?u=helena",
    imagem: "https://images.pexels.com/photos/2683372/pexels-photo-2683372.jpeg",
    texto: "Passeio na floricultura.",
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
    texto: "Quem vai na adega 33 hoje?",
    tempo: "há 12 min",
    curtidas: 8,
    comentarios: [],
  },
];

/* ===================== COMPONENTE ===================== */
export default function Home({navigation}) {
  // estado base
  const [stories] = useState(STORIES_INICIAIS);
  const [feed, setFeed] = useState(FEED_INICIAL);

  // paginação/refresh
  const [atualizando, setAtualizando] = useState(false);
  const [offset, setOffset] = useState(FEED_INICIAL.length);
  const [temMais, setTemMais] = useState(false);
  const [carregandoMais, setCarregandoMais] = useState(false);

  // sheet de comentários
  const [comentariosVisivel, setComentariosVisivel] = useState(false);
  const [comentarios, setComentarios] = useState([]);
  const [comentarioTexto, setComentarioTexto] = useState("");
  const [comentPostId, setComentPostId] = useState(null);

  // menu contextual por post
  const [menuAbertoId, setMenuAbertoId] = useState(null);

  /* ===================== AÇÕES / HANDLERS ===================== */

  const abrirStory = (item) => {
    if (item.id === "add") return;
    // TODO(api/nav): abrir visualizador de stories / navegar
  };

  const abrirMenuPost = (postId) => {
    setMenuAbertoId((atual) => (atual === postId ? null : postId));
  };

  const abrirComentarios = (post) => {
    setComentPostId(post.uid);
    setComentarios(post.comentarios || []);
    setComentariosVisivel(true);
    // TODO(api): se quiser, carregar comentários sob demanda por post.uid
  };

  const enviarComentario = async () => {
    if (!comentarioTexto.trim()) return;
    // TODO(api): POST /posts/:id/comentarios { texto }
    Alert.alert("Comentário enviado", comentarioTexto);
    setComentarioTexto("");
  };

  const curtirPost = async (postId) => {
    // TODO(api): POST /posts/:id/curtir (ou toggle)
    Alert.alert("Curtir", `Post ${postId}`);
  };

  const carregarFeed = useCallback(async (novoOffset = 0, acumular = false) => {
    // TODO(api): GET /feed?offset=&limit=
    const page = FEED_INICIAL.slice(novoOffset, novoOffset + FEED_INICIAL.length);
    setTemMais(novoOffset + page.length < FEED_INICIAL.length);
    setOffset(novoOffset + page.length);
    setFeed((prev) => (acumular ? [...prev, ...page] : page));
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

  /* ===================== RENDERizadores ===================== */

  const renderizarStory = ({ item }) => (
    <TouchableOpacity onPress={() => abrirStory(item)} style={estilo.storyItem}>
      {item.id === "add" ? (
        <View style={estilo.storyAdd}>
          <Text style={estilo.storyAddTxt}>+</Text>
        </View>
      ) : (
        <View style={[estilo.bordaBolha, item.visto ? estilo.visto : estilo.naoVisto]}>
          <Image source={{ uri: item.avatar }} style={estilo.storyAvatar} />
        </View>
      )}
      <Text style={estilo.storyNome} numberOfLines={1}>
        {item.nome}
      </Text>
    </TouchableOpacity>
  );

  const renderizarPost = ({ item }) => (
    <View style={estilo.post}>
      {/* Cabeçalho do post */}
      <View style={estilo.postHeader}>
        <Image source={{ uri: item.avatar }} style={estilo.postAvatar} />
        <View style={{ flex: 1 }}>
          <Text style={estilo.postAutor}>{item.autor}</Text>
          <Text style={estilo.postTempo}>{item.tempo}</Text>
        </View>

        {/* menu (3 pontos) */}
        <TouchableOpacity onPress={() => abrirMenuPost(item.uid)} hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}>
          <MaterialCommunityIcons name="dots-horizontal" size={24} color="black" />
        </TouchableOpacity>

        {menuAbertoId === item.uid && (
          <View style={estilo.menuAcoesPost}>
            <TouchableOpacity
              style={estilosCompartilhados.botoesAcoesPosts}
              onPress={() => Alert.alert("Deixar de seguir", item.autor)}
            >
              <Text style={estilosCompartilhados.textoAcoesPosts}>Deixar de seguir {item.autor}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilosCompartilhados.botoesAcoesPosts}
              onPress={() => Alert.alert("Silenciar", item.autor)}
            >
              <Text style={estilosCompartilhados.textoAcoesPosts}>Silenciar {item.autor}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilosCompartilhados.botoesAcoesPosts}
              onPress={() => Alert.alert("Silenciar post")}
            >
              <Text style={estilosCompartilhados.textoAcoesPosts}>Silenciar post</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilosCompartilhados.botoesAcoesPosts}
              onPress={() => Alert.alert("Bloquear", item.autor)}
            >
              <Text style={estilosCompartilhados.textoAcoesPosts}>Bloquear {item.autor}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilosCompartilhados.botoesAcoesPosts}
              onPress={() => Alert.alert("Denunciar post")}
            >
              <Text style={estilosCompartilhados.textoAcoesPosts}>Denunciar post</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Conteúdo do post */}
      <View style={{ minWidth: "100%", marginLeft: 37 }}>
        {item.imagem && <Image source={{ uri: item.imagem }} style={estilo.postImagem} />}
        {!!item.texto && <Text style={estilo.postTexto}>{item.texto}</Text>}

        <View style={{ flexDirection: "row", gap: 20 }}>
          <TouchableOpacity style={{ flexDirection: "row", alignItems: "center" }} onPress={() => curtirPost(item.uid)}>
            <FontAwesome name="heart-o" size={24} color="#000" />
            <Text style={{ paddingHorizontal: 5 }}>{item.curtidas} curtidas</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{ flexDirection: "row", alignItems: "center" }}
            onPress={() => abrirComentarios(item)}
          >
            <MaterialIcons name="chat-bubble-outline" size={24} color="#000" />
            <Text style={{ paddingHorizontal: 5 }}>{(item.comentarios?.length ?? 0)} comentários</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => Alert.alert("Compartilhar")}>
            <MaterialIcons name="share" size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  /* ===================== JSX ===================== */

  return (
    <View style={estilo.container}>
      <Text style={estilosCompartilhados.tituloIALLA}>IALLA</Text>

      {/* Cabeçalho com busca/ações */}
      <View style={estilosCompartilhados.caixaCabecalho}>
        <TextInput
          style={estilosCompartilhados.barraPesquisa}
          placeholder="Pesquisar"
          placeholderTextColor={"#9E9E9E"}
          // TODO(api): onSubmitEditing -> buscar no feed
        />
        <TouchableOpacity style={estilo.botao} onPress={() => navigation.navigate('Notificacoes')}>
          <Feather name="bell" size={26} color="#dee1e7" />
        </TouchableOpacity>
        <TouchableOpacity style={estilo.botaoCorAlt} onPress={() => navigation.navigate('ListaDeChat')}>
          <MaterialCommunityIcons name="menu" size={26} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Stories */}
      <FlatList
        data={stories}
        horizontal
        keyExtractor={(it) => it.id}
        renderItem={renderizarStory}
        contentContainerStyle={estilo.storyList}
        showsHorizontalScrollIndicator={false}
      />

      {/* Feed */}
      <FlatList
        data={feed}
        keyExtractor={(item) => item.uid}
        renderItem={renderizarPost}
        onEndReached={carregarMais}
        onEndReachedThreshold={0.5}
        refreshControl={<RefreshControl refreshing={atualizando} onRefresh={recarregarFeed} />}
        contentContainerStyle={estilo.feedList}
      />

      {/* Sheet de comentários */}
      {comentariosVisivel && (
        <View style={estilo.overlay}>
          <View style={estilo.sheet}>
            <View style={estilo.sheetHeader}>
              <Text style={estilo.sheetTitulo}>Comentários</Text>
              <TouchableOpacity onPress={() => setComentariosVisivel(false)}>
                <Text style={estilo.sheetFechar}>✕</Text>
              </TouchableOpacity>
            </View>

            {comentarios.length === 0 ? (
              <Text style={{ padding: 12, color: "#6B7280" }}>Ainda não há comentários.</Text>
            ) : (
              <FlatList
                data={comentarios}
                keyExtractor={(c) => c.id}
                renderItem={({ item }) => (
                  <View style={estilo.comentItem}>
                    <Image source={{ uri: item.avatar }} style={estilo.comentAvatar} />
                    <View style={{ flex: 1 }}>
                      <Text style={estilo.comentAutor}>
                        {item.autor} <Text style={estilo.comentTempo}>{item.tempo}</Text>
                      </Text>
                      <Text style={estilo.comentTexto}>{item.texto}</Text>
                    </View>
                  </View>
                )}
                contentContainerStyle={{ paddingBottom: 12 }}
                showsVerticalScrollIndicator={false}
              />
            )}

            <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
              <TextInput
                value={comentarioTexto}
                onChangeText={setComentarioTexto}
                style={estilosCompartilhados.entradaDeTexto}
                placeholder="Escreva um comentário..."
              />
              <TouchableOpacity onPress={enviarComentario}>
                <MaterialIcons
                  name="send"
                  size={24}
                  color="#000"
                  style={{ padding: 5, backgroundColor: "#d4af37", marginLeft: 5, borderRadius: 6 }}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

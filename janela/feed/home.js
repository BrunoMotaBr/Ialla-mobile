import React, {useState, useCallback} from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, Image, RefreshControl} from "react-native";
import IconBell from "react-native-vector-icons/FontAwesome5";
import IconMenu from "react-native-vector-icons/MaterialCommunityIcons";
import { FontAwesome, MaterialIcons } from '@expo/vector-icons';

const storiesMock = [
  { id: "add", nome: "Adicionar", avatar: null, visto: true },
  { id: "1", nome: "Bruno",  avatar: "https://i.pravatar.cc/150?u=1", visto: false },
  { id: "2", nome: "Lilian", avatar: "https://i.pravatar.cc/150?u=2", visto: true },
  { id: "3", nome: "Layo",   avatar: "https://i.pravatar.cc/150?u=3", visto: false },
  { id: "4", nome: "Leticia",avatar: "https://i.pravatar.cc/150?u=4", visto: true },
];

// [ALTERAÇÃO:] agora cada post já traz "comentarios" embutidos
const feedMock = [
  {
    uid: "p1",
    autor: "Helena",
    avatar: "https://i.pravatar.cc/150?u=helena",
    imagem: "https://images.unsplash.com/photo-1551978429-71594a27632d",
    texto: "Passeio na floricultura.",
    tempo: "há 3 min",
    curtidas: 7,
    comentarios: [
      {
        id: "c1",
        autor: "Bruno",
        avatar: "https://i.pravatar.cc/150?u=bruno",
        texto: "Ficou linda a foto!",
        tempo: "há 1 min"
      },
      {
        id: "c2",
        autor: "Lilian",
        avatar: "https://i.pravatar.cc/150?u=lilian",
        texto: "Eu amo esse lugar!",
        tempo: "há 5 min"
      }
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
    comentarios: [], // sem comentários
  },
  {
    uid: "p3",
    autor: "Helena",
    avatar: "https://i.pravatar.cc/150?u=helena",
    imagem: "https://images.unsplash.com/photo-1551978429-71594a27632d",
    texto: "Passeio na floricultura.",
    tempo: "há 3 min",
    curtidas: 85,
    comentarios: [
      {
        id: "c3",
        autor: "Ana",
        avatar: "https://i.pravatar.cc/150?u=ana",
        texto: "Uau, que luz bonita!",
        tempo: "há 9 min"
      }
    ],
  },
  {
    uid: "p4",
    autor: "Daniel",
    avatar: "https://i.pravatar.cc/150?u=daniel",
    imagem: null,
    texto: "Quem vai na adega 33 hoje?",
    tempo: "há 12 min",
    curtidas: 25,
    comentarios: [
      {
        id: "c4",
        autor: "Leo",
        avatar: "https://i.pravatar.cc/150?u=leo",
        texto: "Partiu! Que horas?",
        tempo: "há 2 min"
      }
    ],
  }
];

export default function Home() {
  const [stories] = useState(storiesMock);
  const [feed, setFeed] = useState(feedMock);
  const [atualizando, setAtualizando] = useState(false);
  const [offset, setOffset] = useState(feedMock.length); 
  const [temMais, setTemMais] = useState(false);
  const [carregandoMais, setCarregandoMais] = useState(false);

  // [ALTERAÇÃO:] mantemos o sheet, mas agora ele usa os comentários embutidos do post
  const [comentariosVisivel, setComentariosVisivel] = useState(false);
  const [comentarios, setComentarios] = useState([]);
  const [comentPostId, setComentPostId] = useState(null);

  const abrirStory = (item) => {
    if (item.id === "add") {
      return;
    }
    // navigation.navigate("Storys", { usuario: item });
  };

  const renderizarStory = ({item}) => (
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
      <Text style={estilo.storyNome} numberOfLines={1}>{item.nome}</Text>
    </TouchableOpacity>
  );

  // [ALTERAÇÃO:] usar item.comentarios.length no contador
  const renderizarPost = ({ item }) => (
    <View style={estilo.post}>
      <View style={estilo.postHeader}>
        <Image source={{ uri: item.avatar }} style={estilo.postAvatar} />
        <View>
          <Text style={estilo.postAutor}>{item.autor}</Text>
          <Text style={estilo.postTempo}>{item.tempo}</Text>
        </View>
      </View>
      <View style={{minWidth: '100%', marginLeft: 37}}>
        {item.imagem && <Image source={{ uri: item.imagem }} style={estilo.postImagem} />}
        {!!item.texto && <Text style={estilo.postTexto}>{item.texto}</Text>}
        <View style={{flexDirection: 'row', gap: 20}}>
          <TouchableOpacity style={{flexDirection: 'row'}}>
              <FontAwesome name="heart-o" size={24} color="#000000" />
              <Text style={{paddingHorizontal: 5}}>{item.curtidas} curtidas</Text>
          </TouchableOpacity>

          {/* [ALTERAÇÃO:] abrirComentarios agora recebe o próprio item do post */}
          <TouchableOpacity style={{flexDirection: 'row'}} onPress={() => abrirComentarios(item)}>
              <MaterialIcons name="chat-bubble-outline" size={24} color="#000" />  
              <Text style={{paddingHorizontal: 5}}>
                {(item.comentarios?.length ?? 0)} comentários
              </Text>
          </TouchableOpacity>

          <TouchableOpacity>
              <MaterialIcons name="share" size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const carregarFeed = useCallback(async (novoOffset = 0, acumular = false) => {
    const page = feedMock.slice(novoOffset, novoOffset + feedMock.length); 
    setTemMais(novoOffset + page.length < feedMock.length);
    setOffset(novoOffset + page.length);
    setFeed((prev) => (acumular ? [...prev, ...page] : page));
  }, []);

  const recarregarFeed = async () => {
    setAtualizando(true);
    await carregarFeed(0, false);
    setAtualizando(false);
  };

  // [ALTERAÇÃO:] sem fetch — pega direto de item.comentarios
  const abrirComentarios = (post) => {
    setComentPostId(post.uid);
    setComentarios(post.comentarios || []);
    setComentariosVisivel(true);
  };

  const carregarMais = async () => {
    if (carregandoMais || !temMais) return;
    setCarregandoMais(true);
    await carregarFeed(offset, true); 
    setCarregandoMais(false);
  };

  return (
    <View style={estilo.container}>
        <Text
          style={{
            fontSize: 24,
            fontWeight: '600',
            textAlign: 'center',
            marginTop: 25,
            paddingVertical: 10
          }}
        >
          IALLA
        </Text>

        <View style={{flexDirection: 'row', justifyContent: 'center'}}>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#7E869E',
                borderStyle: 'solid',
                borderRadius: 8,
                paddingHorizontal: 20,
                paddingVertical: 10, 
                marginHorizontal: 10,
                width: 240
              }}
              placeholder="Pesquisar" 
              placeholderTextColor={'#9E9E9E'}
            />
            <TouchableOpacity style={estilo.botao}>
                <IconBell name="bell" solid size={26} color="#dee1e7"/>
            </TouchableOpacity>
            <TouchableOpacity style={estilo.botaoCorAlt}>
                <IconMenu name="menu" size={26} color="#FFFFFF"/>
            </TouchableOpacity>
        </View>

        <FlatList
          data={stories}
          horizontal
          keyExtractor={(it) => it.id}
          renderItem={renderizarStory}
          contentContainerStyle={estilo.storyList}
          showsHorizontalScrollIndicator={false}
        />

        <FlatList
          data={feed}
          keyExtractor={(item) => item.uid}
          renderItem={renderizarPost}
          ListHeaderComponent={null}
          onEndReached={carregarMais}
          onEndReachedThreshold={0.5}
          refreshControl={
            <RefreshControl refreshing={atualizando} onRefresh={recarregarFeed} />
          }
          contentContainerStyle={estilo.feedList}
        />

        {/* [ALTERAÇÃO:] sheet usa os comentários que já vieram no post */}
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
                <Text style={{ padding: 12, color: '#6B7280' }}>Ainda não há comentários.</Text>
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
            </View>
          </View>
        )}
    </View>
  );
}

const estilo = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    alignItems: 'center'
  },
  botao: {
    width: 35,
    height: 35,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: "0deg" }],
    opacity: 0.8,
    marginHorizontal: 10
  },
  botaoCorAlt:{
    width: 35,
    height: 35,
    backgroundColor: "#dee1e7",
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: "0deg" }],
    opacity: 0.8,
    marginHorizontal: 10
  },
  storyList: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  storyItem: {
    alignItems: "center",
    marginRight: 12,
    width: 70,
  },
  bordaBolha: {
    width: 70,
    height: 70,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
    borderWidth: 2,
  },
  visto: { borderColor: "#E5E7EB" },  
  naoVisto: { borderColor: "#FF7A59" },    
  storyAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  storyAdd: {
    width: 70,
    height: 70,
    borderRadius: 32,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
    borderWidth: 2,
    borderColor: "#FFFF00",
  },
  storyAddTxt: {
    fontSize: 32,
    color: "#FFFF00",
    fontWeight: "700",
    lineHeight: 28
  },
  storyNome: { fontSize: 12, color: "#374151", paddingBottom: 50},

  //Feed
  feedList: {
    paddingHorizontal: 12,
    paddingBottom: 20,
    backgroundColor: "#F5F7FA",
  },
  post: {
    backgroundColor: "#FFFFFF",
    marginBottom: 16,
    paddingBottom: 24,
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    width: '100%'
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  postAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  postAutor: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  postTempo: {
    fontSize: 11,
    color: "#9CA3AF",
  },
  postImagem: {
    width: "80%",
    aspectRatio: 1,    
    backgroundColor: "#D1D5DB",
  },
  postTexto: {
    paddingTop: 8,
    paddingBottom: 12,
    fontSize: 13,
    color: "#1F2937",
  },

  // sheet de comentários
  overlay: {
    position: 'absolute',
    left: 0, right: 0, top: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-end',
    paddingBottom: 50
  },
  sheet: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '70%',
    paddingBottom: 8,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  sheetTitulo: { fontSize: 16, fontWeight: '600', color: '#111827' },
  sheetFechar: { fontSize: 20, color: '#111827' },

  comentItem: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  comentAvatar: { width: 34, height: 34, borderRadius: 17 },
  comentAutor: { fontSize: 13, fontWeight: '600', color: '#111827' },
  comentTempo: { fontSize: 11, color: '#9CA3AF', fontWeight: '400' },
  comentTexto: { fontSize: 13, color: '#1F2937' },
});
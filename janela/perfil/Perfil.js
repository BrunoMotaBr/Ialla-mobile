import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import estilo from "./perfil.style";

/* ===== MOCK (remover depois) ===== */
const MOCK_PERFIL = {
  nome: "Helena_Lopes",
  avatarUrl: "", // exemplo: "https://picsum.photos/200"
  status: "Me preparando para a festa do morango!",
  seguidores: 100,
  eventos: 10,
  badges: 5,
};
const MOCK_FOTOS = [
  { id: "p1", uri: "https://images.unsplash.com/photo-1492962827063-e5ea0d8d6e10?w=900&q=80" },
  { id: "p2" }, { id: "p3" }, { id: "p4" }, { id: "p5" }, { id: "p6" },
  { id: "p7" }, { id: "p8" }, { id: "p9" }, { id: "p10" }, { id: "p11" }, { id: "p12" },
];

export default function Perfil({ navigation }) {
  /* ===== estado ===== */
  const [perfil, setPerfil] = useState(MOCK_PERFIL);
  const [fotos, setFotos] = useState(MOCK_FOTOS);
  const [carregando, setCarregando] = useState(false);
  const [paginando, setPaginando] = useState(false);
  const [hasMais, setHasMais] = useState(false); // TODO(api): controlar paginação real

  /* ===== carregar dados ===== */
  const carregar = useCallback(async () => {
    try {
      setCarregando(true);
      // TODO(api): buscar perfil do usuário logado
      // const { data: p } = await api.get("/me");
      // setPerfil({
      //   nome: p.username,
      //   avatarUrl: p.avatar_url,
      //   status: p.status,
      //   seguidores: p.followers_count,
      //   eventos: p.events_count,
      //   badges: p.badges_count,
      // });

      // TODO(api): primeira página de fotos/publicações
      // const { data: lista } = await api.get("/me/posts", { params: { offset: 0, limit: 21 } });
      // setFotos(lista.items.map(x => ({ id: x.id, uri: x.thumb_url })));
      // setHasMais(lista.has_next);

      setPerfil(MOCK_PERFIL);
      setFotos(MOCK_FOTOS);
      setHasMais(false);
    } catch (e) {
      Alert.alert("Erro", "Não foi possível carregar o perfil.");
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => { carregar(); }, [carregar]);

  const carregarMais = useCallback(async () => {
    if (!hasMais || paginando) return;
    try {
      setPaginando(true);
      // TODO(api): próxima página
      // const { data: lista } = await api.get("/me/posts", { params: { offset: fotos.length, limit: 21 } });
      // setFotos(prev => [...prev, ...lista.items.map(x => ({ id: x.id, uri: x.thumb_url }))]);
      // setHasMais(lista.has_next);
    } catch {
      // silencioso
    } finally {
      setPaginando(false);
    }
  }, [hasMais, paginando]);

  /* ===== ações ===== */
  const abrirMenu = useCallback(() => {
    // TODO(ui): abrir modal com ações (compartilhar perfil, denunciar, sair, etc.)
    Alert.alert("Menu", "TODO: ações do perfil");
  }, []);

  const editarPerfil = useCallback(() => {
    // TODO(nav): navegar para tela de edição
    // navigation.navigate("EditarPerfil")
    Alert.alert("Editar perfil", "TODO: navegar p/ edição");
  }, []);

  const abrirSeguidores = useCallback(() => {
    // TODO(nav/api): listar seguidores
    Alert.alert("Seguidores", "TODO: listar seguidores");
  }, []);

  const abrirEventos = useCallback(() => {
    // TODO(nav): abrir lista de eventos do usuário
    Alert.alert("Eventos", "TODO: eventos do usuário");
  }, []);

  const abrirBadges = useCallback(() => {
    // TODO(nav): abrir badges/conquistas
    Alert.alert("Badges", "TODO: badges do usuário");
  }, []);

  const abrirPost = useCallback((id) => {
    // TODO(nav): abrir detalhe do post
    // navigation.navigate("PostDetalhe", { id })
    Alert.alert("Post", `ID: ${id}`);
  }, []);

  /* ===== header da lista ===== */
  const Header = (
    <>
      <View style={estilo.topoLinha}>
        {perfil.avatarUrl ? (
          <Image source={{ uri: perfil.avatarUrl }} style={estilo.avatar} />
        ) : (
          <View style={[estilo.avatar, estilo.avatarVazio]} />
        )}

        <View style={estilo.topoInfo}>
          <Text style={estilo.nome}>{perfil.nome}</Text>

          <View style={estilo.botoesLinha}>
            <TouchableOpacity style={estilo.btEditar} onPress={editarPerfil}>
              <Text style={estilo.btEditarTxt}>Editar perfil</Text>
            </TouchableOpacity>

            <TouchableOpacity style={estilo.btMenu} onPress={abrirMenu}>
              <Feather name="more-vertical" size={18} color="#111" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {perfil.status ? <Text style={estilo.statusTxt}>Status: {perfil.status}</Text> : null}

      {/* métricas/abas */}
      <View style={estilo.metricasLinha}>
        <TouchableOpacity style={estilo.metrica} onPress={abrirSeguidores}>
          <Text style={estilo.metValor}>{perfil.seguidores}</Text>
          <Text style={estilo.metRotulo}>Seguidores</Text>
        </TouchableOpacity>

        <TouchableOpacity style={estilo.metrica} onPress={abrirEventos}>
          <Text style={estilo.metValor}>{perfil.eventos}</Text>
          <Text style={estilo.metRotulo}>Eventos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={estilo.metrica} onPress={abrirBadges}>
          <Text style={estilo.metValor}>BADGES</Text>
          <Text style={estilo.metRotulo}> </Text>
        </TouchableOpacity>
      </View>
    </>
  );

  /* ===== render item do grid ===== */
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[estilo.gridItem, {width: 195, height: 195}]}
      onPress={() => abrirPost(item.id)}
      activeOpacity={0.8}
    >
      {item.uri ? (
        <Image source={{ uri: item.uri }} style={estilo.gridImg} />
      ) : (
        <View style={estilo.gridPlaceholder} />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={estilo.container}>
      {carregando ? (
        <ActivityIndicator style={{ marginTop: 24 }} />
      ) : (
        <FlatList
          data={fotos}
          keyExtractor={(i) => i.id}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={estilo.gridRow} 
          contentContainerStyle={estilo.lista}
          ListHeaderComponent={Header}
          ListFooterComponent={paginando ? <ActivityIndicator style={{ marginVertical: 16 }} /> : null}
          onEndReachedThreshold={0.2}
          onEndReached={carregarMais} // TODO(api): paginação real
        />
      )}
    </View>
  );
}

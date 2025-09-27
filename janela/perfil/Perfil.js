import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRoute, useNavigation } from "@react-navigation/native";
import estilo from "./perfil.style";

export default function Perfil() {
  const navigation = useNavigation();
  const { params } = useRoute();
  const tipo = params?.tipo || "pessoal"; // "pessoal" | "produtor" | "usuario"
  const id = params?.id || null; // usado para buscar outro perfil

  const [perfil, setPerfil] = useState(null);
  const [fotos, setFotos] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [paginando, setPaginando] = useState(false);
  const [hasMais, setHasMais] = useState(false);

  const carregar = useCallback(async () => {
    try {
      setCarregando(true);

      if (tipo === "pessoal") {
        // TODO(api): buscar perfil do usuário logado
        // const { data: p } = await api.get("/me");
        // setPerfil({ ...p });

        // TODO(api): eventos/posts do usuário logado
        // const { data: lista } = await api.get("/me/posts");
        // setFotos(lista.items);
        // setHasMais(lista.has_next);
      } else {
        // TODO(api): buscar perfil de outro usuário ou produtor via ID
        // const { data: p } = await api.get(`/usuarios/${id}`); ou `/produtores/${id}`
        // setPerfil({ ...p });

        // TODO(api): eventos/posts públicos do perfil
        // const { data: lista } = await api.get(`/usuarios/${id}/posts`);
        // setFotos(lista.items);
        // setHasMais(lista.has_next);
      }

      setPerfil(null);
      setFotos([]);
      setHasMais(false);
    } catch {
      Alert.alert("Erro", "Não foi possível carregar o perfil.");
    } finally {
      setCarregando(false);
    }
  }, [tipo, id]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const carregarMais = useCallback(async () => {
    if (!hasMais || paginando) return;
    try {
      setPaginando(true);
      // TODO(api): paginação (offset = fotos.length)
    } finally {
      setPaginando(false);
    }
  }, [hasMais, paginando]);

  const abrirMenu = useCallback(() => {
    navigation.navigate("Configuracoes");
  }, []);

  const editarPerfil = useCallback(() => {
    navigation.navigate("EditarPerfil");
  }, []);

  const seguir = useCallback(() => {
    // TODO(api): seguir produtor ou usuário
  }, []);

  const abrirSeguidores = useCallback(() => {
    // TODO(nav): seguidores
  }, []);

  const abrirEventos = useCallback(() => {
    // TODO(nav): eventos
  }, []);

  const abrirBadges = useCallback(() => {
    // TODO(nav): badges
  }, []);

  const abrirPost = useCallback((id) => {
    // TODO(nav): detalhe do post
  }, []);

  const Header = useMemo(() => {
    if (!perfil) return null;

    return (
      <>
        <View style={estilo.topoLinha}>
          {perfil.avatarUrl ? (
            <Image source={{ uri: perfil.avatarUrl }} style={estilo.avatar} />
          ) : (
            <View style={[estilo.avatar, estilo.avatarVazio]} />
          )}

          <View style={estilo.topoInfo}>
            <Text style={estilo.nome}>{perfil.nome}</Text>

            {tipo === "pessoal" ? (
              <View style={estilo.botoesLinha}>
                <TouchableOpacity style={estilo.btEditar} onPress={editarPerfil}>
                  <Text style={estilo.btEditarTxt}>Editar perfil</Text>
                </TouchableOpacity>
                <TouchableOpacity style={estilo.btMenu} onPress={abrirMenu}>
                  <Feather name="more-vertical" size={18} color="#111" />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={estilo.btEditar} onPress={seguir}>
                <Text style={estilo.btEditarTxt}>Seguir</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {!!perfil.status && <Text style={estilo.statusTxt}>Status: {perfil.status}</Text>}

        <View style={estilo.metricasLinha}>
          <TouchableOpacity style={estilo.metrica} onPress={abrirSeguidores}>
            <Text style={estilo.metValor}>{perfil.seguidores}</Text>
            <Text style={estilo.metRotulo}>Seguidores</Text>
          </TouchableOpacity>

          <TouchableOpacity style={estilo.metrica} onPress={abrirEventos}>
            <Text style={estilo.metValor}>{perfil.eventos}</Text>
            <Text style={estilo.metRotulo}>Eventos</Text>
          </TouchableOpacity>

          {tipo === "pessoal" && (
            <TouchableOpacity style={estilo.metrica} onPress={abrirBadges}>
              <Text style={estilo.metValor}>BADGES</Text>
              <Text style={estilo.metRotulo}> </Text>
            </TouchableOpacity>
          )}
        </View>
      </>
    );
  }, [perfil, tipo]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[estilo.gridItem, { width: 195, height: 195 }]}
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
          onEndReached={carregarMais}
        />
      )}
    </View>
  );
}

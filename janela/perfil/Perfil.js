import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Alert,
  Platform,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRoute, useNavigation } from "@react-navigation/native";
import estilo from "./perfil.style";
import * as ImagePicker from "expo-image-picker";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../src/services/api";

export default function Perfil() {
  const navigation = useNavigation();
  const { params } = useRoute();
  const { usuario, setUsuario, refreshUsuario } = useAuth();

  const tipo = params?.tipo || "pessoal"; // "pessoal" | "produtor" | "usuario"
  const id = params?.id || null; // usado para buscar outro perfil (futuro)

  const [perfil, setPerfil] = useState(null);
  const [fotos, setFotos] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [paginando, setPaginando] = useState(false);
  const [hasMais, setHasMais] = useState(false);
  const [subindoAvatar, setSubindoAvatar] = useState(false);

  // —— Derivados do AuthContext —— //
  const uid = useMemo(
    () =>
      String(
        usuario?.id || usuario?._id || usuario?.usuario || usuario?.email || ""
      )
        .trim()
        .toLowerCase(),
    [usuario?.id, usuario?._id, usuario?.usuario, usuario?.email]
  );

  const nome = useMemo(
    () => usuario?.nome || usuario?.usuario || "Usuário",
    [usuario?.nome, usuario?.usuario]
  );

  const handle = useMemo(
    () => (usuario?.usuario ? `@${usuario.usuario}` : null),
    [usuario?.usuario]
  );

  const email = usuario?.email || null;

  const avatarUrl = useMemo(
    () => usuario?.avatar_url || usuario?.avatarUrl || null,
    [usuario?.avatar_url, usuario?.avatarUrl]
  );

  const cidadeUF = useMemo(() => {
    if (usuario?.cidade && usuario?.estado)
      return `${usuario.cidade} - ${usuario.estado}`;
    return usuario?.cidade || usuario?.estado || null;
  }, [usuario?.cidade, usuario?.estado]);

  // ⚠️ IMPORTANTE: memoizar para não recriar [] a cada render
  const meusEstilos = useMemo(
    () => (Array.isArray(usuario?.estilos) ? usuario.estilos : []),
    [usuario?.estilos]
  );

  function guessImageMime(uri) {
    const u = (uri || "").split("?")[0].toLowerCase();
    if (u.endsWith(".jpg") || u.endsWith(".jpeg")) return "image/jpeg";
    if (u.endsWith(".png")) return "image/png";
    if (u.endsWith(".webp")) return "image/webp";
    if (u.endsWith(".heic") || u.endsWith(".heif")) return "image/jpeg";
    return "image/jpeg";
  }

  async function appendArquivo(fd, pick) {
    const mime = pick?.mimeType || guessImageMime(pick.uri);
    const ext = (mime.split("/")[1] || "jpg").replace("jpeg", "jpg");
    const name = `avatar_${Date.now()}.${ext}`;

    if (Platform.OS === "web") {
      const resp = await fetch(pick.uri);
      const blob = await resp.blob();
      fd.append("arquivo", new File([blob], name, { type: mime }));
    } else {
      fd.append("arquivo", { uri: pick.uri, name, type: mime });
    }
  }

  const trocarAvatar = useCallback(async () => {
    if (!uid) {
      Alert.alert("Erro", "Usuário inválido no contexto.");
      return;
    }

    const perm =
      Platform.OS === "web"
        ? { status: "granted" }
        : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (perm.status !== "granted") {
      Alert.alert(
        "Permissão negada",
        "Conceda acesso à galeria para escolher uma foto."
      );
      return;
    }

    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaType.Images,
      quality: 0.9,
      allowsMultipleSelection: false,
    });
    if (res.canceled) return;

    const pick = res.assets?.[0];
    if (!pick?.uri) return;

    setSubindoAvatar(true);
    try {
      const fd = new FormData();
      await appendArquivo(fd, pick);
      const headers =
        Platform.OS === "web" ? {} : { "Content-Type": "multipart/form-data" };
      const { data } = await api.put(`/usuarios/${uid}/avatar`, fd, { headers });

      const novoAvatar = data?.avatar_url || null;
      if (typeof setUsuario === "function") {
        setUsuario((prev) => ({ ...(prev || {}), avatar_url: novoAvatar }));
      } else if (typeof refreshUsuario === "function") {
        try {
          await refreshUsuario();
        } catch {}
      }
      Alert.alert("Pronto!", "Foto de perfil atualizada.");
    } catch {
      Alert.alert("Erro", "Não foi possível atualizar o avatar.");
    } finally {
      setSubindoAvatar(false);
    }
  }, [uid, setUsuario, refreshUsuario]);

  // —— Carrega informações do perfil sem mexer no estilo —— //
  useEffect(() => {
    let vivo = true;
    (async () => {
      try {
        setCarregando(true);

        if (tipo === "pessoal") {
          const p = {
            id: uid,
            nome,
            handle,
            email,
            avatarUrl,
            cidadeUF,
            estilos: meusEstilos,
            status: usuario?.status || null,
            seguidores: usuario?.seguidores ?? 0,
            eventos: usuario?.eventos ?? 0,
          };

          if (vivo) {
            setPerfil(p);
            // grid vazio por enquanto (mantendo layout)
            setFotos([]);
            setHasMais(false);
          }
        } else {
          // Mantém como está (sem alterar estilo/fluxo dessa tela)
          if (vivo) {
            setPerfil(null);
            setFotos([]);
            setHasMais(false);
          }
        }
      } catch {
        if (vivo) Alert.alert("Erro", "Não foi possível carregar o perfil.");
      } finally {
        if (vivo) setCarregando(false);
      }
    })();

    return () => {
      vivo = false;
    };
  }, [
    tipo,
    uid,
    nome,
    handle,
    email,
    avatarUrl,
    cidadeUF,
    meusEstilos,
    usuario?.status,
    usuario?.seguidores,
    usuario?.eventos,
  ]);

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
  }, [navigation]);

  const editarPerfil = useCallback(() => {
    navigation.navigate("EditarPerfil");
  }, [navigation]);

  const seguir = useCallback(() => {
    // TODO(api): seguir produtor/usuário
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

  const abrirPost = useCallback((idPost) => {
    // TODO(nav): detalhe do post
  }, []);

  const Header = useMemo(() => {
    if (!perfil) return null;

    return (
      <>
        <View style={estilo.topoLinha}>
          {/* avatar clicável para trocar foto – estilos intactos */}
          <TouchableOpacity activeOpacity={0.8} onPress={trocarAvatar}>
            {perfil.avatarUrl ? (
              <Image source={{ uri: perfil.avatarUrl }} style={estilo.avatar} />
            ) : (
              <View style={[estilo.avatar, estilo.avatarVazio]} />
            )}
          </TouchableOpacity>

          <View style={estilo.topoInfo}>
            <Text style={estilo.nome}>{perfil.nome}</Text>

            {tipo === "pessoal" ? (
              <View style={estilo.botoesLinha}>
                <TouchableOpacity style={estilo.btEditar} onPress={editarPerfil}>
                  <Text style={estilo.btEditarTxt}>
                    {subindoAvatar ? "Atualizando..." : "Editar perfil"}
                  </Text>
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

        {!!perfil.status && (
          <Text style={estilo.statusTxt}>Status: {perfil.status}</Text>
        )}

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
  }, [
    perfil,
    tipo,
    trocarAvatar,
    subindoAvatar,
    editarPerfil,
    abrirMenu,
    abrirSeguidores,
    abrirEventos,
    abrirBadges,
  ]);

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
          ListFooterComponent={
            paginando ? <ActivityIndicator style={{ marginVertical: 16 }} /> : null
          }
          onEndReachedThreshold={0.2}
          onEndReached={carregarMais}
        />
      )}
    </View>
  );
}

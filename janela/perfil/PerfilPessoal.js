import React, { useEffect, useMemo, useState, useCallback } from "react";
import { View, Text, Image, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import FotoDePerfil from "../../componentes/ui/FotoDePerfil";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import { useAuth } from "../../context/AuthContext";
import estilo from "./perfil.style";
import { BASE_URL } from "../../src/services/api";

const abs = (u) => (!u ? null : (u.startsWith("http") ? u : `${BASE_URL}${u.startsWith("/") ? u : `/${u}`}`));

export default function PerfilPessoal() {
  const navigation = useNavigation();
  const { usuario } = useAuth();

  const [perfil, setPerfil] = useState(null);
  const [fotos, setFotos] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [paginando, setPaginando] = useState(false);
  const [hasMais, setHasMais] = useState(false);
  const [subindoAvatar, setSubindoAvatar] = useState(false);
  const [alerta, setAlerta] = useState({ visivel: false, linhas: [], modo: "ok" });
  const show = (linhas) => setAlerta({ visivel: true, linhas: Array.isArray(linhas) ? linhas : [String(linhas)], modo: "ok" });

  const uid = useMemo(
    () => String(usuario?.id || usuario?._id || usuario?.usuario || usuario?.email || "").trim().toLowerCase(),
    [usuario?.id, usuario?._id, usuario?.usuario, usuario?.email]
  );
  const nome = useMemo(() => usuario?.nome || usuario?.usuario || "Usuário", [usuario?.nome, usuario?.usuario]);
  const handle = useMemo(() => (usuario?.usuario ? `@${usuario.usuario}` : null), [usuario?.usuario]);
  const email = usuario?.email || null;
  const avatarUrl = useMemo(
    () => abs(usuario?.perfil?.foto_url || usuario?.avatar_url || null),
    [usuario?.perfil?.foto_url, usuario?.avatar_url]
  );
  const cidadeUF = useMemo(() => {
    if (usuario?.cidade && usuario?.estado) return `${usuario.cidade} - ${usuario.estado}`;
    return usuario?.cidade || usuario?.estado || null;
  }, [usuario?.cidade, usuario?.estado]);
  const estilosUsuario = useMemo(() => (Array.isArray(usuario?.estilos) ? usuario.estilos : []), [usuario?.estilos]);

  useEffect(() => {
    let vivo = true;
    (async () => {
      try {
        setCarregando(true);
        const p = {
          id: uid, nome, handle, email,
          avatarUrl,
          cidadeUF,
          estilos: estilosUsuario,
          status: usuario?.status || null,
          seguidores: usuario?.seguidores ?? 0,
          eventos: usuario?.eventos ?? 0,
        };
        if (vivo) {
          setPerfil(p);
          setFotos([]); // TODO(api): minhas publicações
          setHasMais(false);
        }
      } catch {
        if (vivo) show(["Erro", "Não foi possível carregar o perfil."]);
      } finally {
        if (vivo) setCarregando(false);
      }
    })();
    return () => { vivo = false; };
  }, [uid, nome, handle, email, avatarUrl, cidadeUF, estilosUsuario, usuario?.status, usuario?.seguidores, usuario?.eventos]);

  const abrirMenu = useCallback(() => navigation.navigate("Configuracoes"), [navigation]);
  const editarPerfil = useCallback(() => navigation.navigate("EditarPerfil"), [navigation]);
  const abrirSeguidores = useCallback(() => navigation.navigate("Seguidores", { idUsuario: perfil?.id }), [navigation, perfil?.id]);
  const abrirEventos = useCallback(() => navigation.navigate("EventosDoUsuario", { idUsuario: perfil?.id }), [navigation, perfil?.id]);
  const abrirBadges = useCallback(() => navigation.navigate("Badges"), [navigation]);
  const abrirPost = useCallback((idPost) => navigation.navigate("DetalhePost", { idPost }), [navigation]);

  const carregarMais = useCallback(async () => {
    if (!hasMais || paginando) return;
    try {
      setPaginando(true);
      // TODO(api): paginação de fotos
      show(["TODO(api)", "Implementar paginação de fotos."]);
    } finally {
      setPaginando(false);
    }
  }, [hasMais, paginando]);

  const Header = useMemo(() => {
    if (!perfil) return null;
    return (
      <>
        <View style={estilo.topoLinha}>
          <FotoDePerfil key={perfil.id} style={estilo.avatar} uri={perfil.avatarUrl} />
          <View style={estilo.topoInfo}>
            <Text style={estilo.nome}>{perfil.nome ?? " "}</Text>
            <View style={estilo.botoesLinha}>
              <BotaoGrande
                style={{ width: 150, height: 40 }}
                onPress={editarPerfil}
                titulo={subindoAvatar ? "Atualizando..." : "Editar perfil"}
              />
              <TouchableOpacity style={estilo.btMenu} onPress={abrirMenu}>
                <Feather name="more-vertical" size={18} color="#111" />
              </TouchableOpacity>
            </View>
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
          <TouchableOpacity style={estilo.metrica} onPress={abrirBadges}>
            <Text style={estilo.metValor}>BADGES</Text>
            <Text style={estilo.metRotulo}> </Text>
          </TouchableOpacity>
        </View>
      </>
    );
  }, [perfil, editarPerfil, abrirMenu, abrirSeguidores, abrirEventos, abrirBadges, subindoAvatar]);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={[estilo.gridItem, { width: 195, height: 195 }]} onPress={() => abrirPost(item.id)} activeOpacity={0.8}>
      {item.uri ? <Image source={{ uri: item.uri }} style={estilo.gridImg} /> : <View style={estilo.gridPlaceholder} />}
    </TouchableOpacity>
  );

  return (
    <View style={estilo.container}>
      {carregando ? (
        <ActivityIndicator style={{ marginTop: 24 }} />
      ) : (
        <>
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
          <AlertaEscolha
            visivel={alerta.visivel}
            modo="ok"
            linhas={alerta.linhas}
            onEscolha={() => setAlerta((a) => ({ ...a, visivel: false }))}
          />
        </>
      )}
    </View>
  );
}

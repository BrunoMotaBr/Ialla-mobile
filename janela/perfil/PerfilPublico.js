// PerfilPublico.js
import React, { useEffect, useMemo, useState, useCallback } from "react";
import { View, Text, Image, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import FotoDePerfil from "../../componentes/ui/FotoDePerfil";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import estilo from "./perfil.style";
import { getPerfilPublico } from "../../src/services/perfis";
import { BASE_URL } from "../../src/services/api";

const abs = (u) => (!u ? null : (u.startsWith("http") ? u : `${BASE_URL}${u.startsWith("/") ? u : `/${u}`}`));

export default function PerfilPublico() {
  const navigation = useNavigation();
  const { params } = useRoute();
  const usuarioIdBusca = params?.usuarioId || params?.id || null;

  const [perfil, setPerfil] = useState(null);
  const [fotos, setFotos] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [paginando, setPaginando] = useState(false);
  const [hasMais, setHasMais] = useState(false);
  const [alerta, setAlerta] = useState({ visivel: false, linhas: [], modo: "ok" });
  const show = (linhas) => setAlerta({ visivel: true, linhas: Array.isArray(linhas) ? linhas : [String(linhas)], modo: "ok" });

  useEffect(() => {
    let vivo = true;
    (async () => {
      try {
        setCarregando(true);
        if (!usuarioIdBusca) throw new Error("Sem id do usuário público");

        const p = await getPerfilPublico(usuarioIdBusca);
        const cidadeEstado = p?.cidade && p?.estado ? `${p.cidade} - ${p.estado}` : (p?.cidade || p?.estado || null);

        const perfilAdaptado = {
          id: String(p?._id || usuarioIdBusca),
          nome: p?.nome_exibicao || p?.nome || "Perfil",
          handle: p?.usuario ? `@${p.usuario}` : null,
          email: p?.email || null,
          avatarUrl: abs(
             p?.perfil?.foto_url       // mesmo campo que você usa no perfil pessoal
             || p?.avatar_url          // fallback 1
             || p?.foto_url            // fallback 2 (alguns endpoints usam isso)
             || p?.foto                // fallback 3
             || null
          ),
          cidadeUF: cidadeEstado,
          estilos: Array.isArray(p?.gostos) ? p.gostos : [],
          status: p?.status || null,
          seguidores: p?.seguidores ?? 0,
          eventos: p?.eventos ?? 0,
        };

        if (vivo) {
          setPerfil(perfilAdaptado);
          setFotos([]); // TODO(api): carregar publicações do usuário
          setHasMais(false);
        }
      } catch {
        if (vivo) show(["Erro", "Não foi possível carregar o perfil público."]);
      } finally {
        if (vivo) setCarregando(false);
      }
    })();
    return () => { vivo = false; };
  }, [usuarioIdBusca]);

  const seguir = useCallback(() => show(["TODO(api)", "Seguir usuário/produtor."]), []);
  const abrirSeguidores = useCallback(() => navigation.navigate("Seguidores", { idUsuario: perfil?.id }), [navigation, perfil?.id]);
  const abrirEventos = useCallback(() => navigation.navigate("EventosDoUsuario", { idUsuario: perfil?.id }), [navigation, perfil?.id]);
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
            <TouchableOpacity style={estilo.btEditar} onPress={seguir}>
              <Text style={estilo.btEditarTxt}>Seguir</Text>
            </TouchableOpacity>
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
        </View>
      </>
    );
  }, [perfil, seguir, abrirSeguidores, abrirEventos]);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={[estilo.gridItem, { width: 195, height: 195 }]} onPress={() => abrirPost(item.id)} activeOpacity={0.8}>
      {item.uri ? <Image source={{ uri: item.uri }} style={estilo.gridImg} /> : <View style={estilo.gridPlaceholder} />}
    </TouchableOpacity>
  );

  return (
    <View style={estilo.container}>
      <CabecalhoComSeta margemBaixa={-100}/>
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

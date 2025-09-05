// screens/Notificacoes.js
import React, { useEffect, useState, useCallback } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, RefreshControl } from "react-native";
import estilo from "./feed.style";

/* ========== MOCK (remover ao integrar) ========== */
// TODO(api): substituir por GET /notificacoes
const MOCK = [
  { id: "n1", tipo: "presenca", lido: false, usuario: { nome: "starryskies23", avatar: "https://i.pravatar.cc/80?img=12" }, mensagem: "Marcou presença no seu perfil", tempo: "1d", thumb: null, acao: "Ver" },
  { id: "n2", tipo: "like",     lido: true,  usuario: { nome: "nebulanomad",   avatar: "https://i.pravatar.cc/80?img=5"  }, mensagem: "Curtiu seu post", tempo: "1d", thumb: "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg" },
  { id: "n3", tipo: "comment",  lido: true,  usuario: { nome: "emberecho",     avatar: "https://i.pravatar.cc/80?img=8"  }, mensagem: "Curtiu seu comentário\nFeliz aniversário!!! 🎉🎉", tempo: "2d", thumb: null },
  { id: "n4", tipo: "like",     lido: true,  usuario: { nome: "lunavoyager",   avatar: "https://i.pravatar.cc/80?img=9"  }, mensagem: "Curtiu seu post", tempo: "3d", thumb: "https://images.pexels.com/photos/21014/pexels-photo.jpg" },
  { id: "n5", tipo: "comment",  lido: false, usuario: { nome: "shadowlynx",    avatar: "https://i.pravatar.cc/80?img=1"  }, mensagem: "Comentou no seu post\nVou em setembro. E você?", tempo: "4d", thumb: "https://images.pexels.com/photos/373095/pexels-photo-373095.jpeg" },
  { id: "n6", tipo: "share",    lido: true,  usuario: { nome: "nebulanomad",   avatar: "https://i.pravatar.cc/80?img=3"  }, mensagem: "Compartilhou um post que você pode curtir", tempo: "5d", thumb: "https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg" },
  { id: "n7", tipo: "comment",  lido: true,  usuario: { nome: "lunavoyager",   avatar: "https://i.pravatar.cc/80?img=10" }, mensagem: "Curtiu seu comentário\nQue fofo!!!", tempo: "5d", thumb: null },
];

export default function Notificacoes() {
  const [lista, setLista] = useState(MOCK);
  const [atualizando, setAtualizando] = useState(false);
  const [carregandoMais, setCarregandoMais] = useState(false);
  const [temMais, setTemMais] = useState(false); // TODO(api): controlar paginação real

  /* ========== Carregar/recarregar ========== */
  // TODO(api): GET /notificacoes?offset=&limit=&lido=
  const carregar = useCallback(async (mais = false) => {
    if (mais && (!temMais || carregandoMais)) return;
    if (mais) setCarregandoMais(true);

    // MOCK: substitua pela resposta da API
    setLista((prev) => (mais ? [...prev] : [...MOCK]));
    setTemMais(false);

    if (mais) setCarregandoMais(false);
  }, [temMais, carregandoMais]);

  const recarregar = useCallback(async () => {
    setAtualizando(true);
    await carregar(false);
    setAtualizando(false);
  }, [carregar]);

  useEffect(() => { carregar(false); }, [carregar]);

  /* ========== Ações ========== */
  // TODO(api): PATCH /notificacoes/:id/lido
  const marcarComoLido = async (id) => {
    setLista((prev) => prev.map((n) => (n.id === id ? { ...n, lido: true } : n)));
  };

  // TODO(api/nav): abrir post/perfil/presença conforme tipo
  const onAcao = (notif) => {
    marcarComoLido(notif.id);
    // exemplo:
    // if (notif.tipo === "comment" || notif.tipo === "like") navigation.navigate("Post", { id: ... })
    // if (notif.tipo === "presenca") navigation.navigate("Perfil", { user: notif.usuario.nome })
  };

  /* ========== Render item ========== */
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[estilo.item, !item.lido && estilo.itemNaoLido]}
      onPress={() => onAcao(item)}
      activeOpacity={0.8}
    >
      <View style={estilo.avatarWrap}>
        <Image source={{ uri: item.usuario.avatar }} style={estilo.avatar} />
        {!item.lido && <View style={estilo.dot} />}
      </View>

      <View style={estilo.conteudo}>
        <Text style={estilo.nomeLinha}>
          <Text style={estilo.nome}>{item.usuario.nome}</Text>
          <Text style={estilo.tempo}> {item.tempo}</Text>
        </Text>

        {item.mensagem.split("\n").map((linha, idx) => (
          <Text key={`${item.id}-ln-${idx}`} style={idx === 0 ? estilo.msg : estilo.msgSec}>
            {idx === 0 ? linha : ` ${linha}`}
          </Text>
        ))}
      </View>

      {item.acao ? (
        <TouchableOpacity onPress={() => onAcao(item)} style={estilo.btnVer}>
          <Text style={estilo.btnVerTxt}>{item.acao}</Text>
        </TouchableOpacity>
      ) : item.thumb ? (
        <Image source={{ uri: item.thumb }} style={estilo.thumb} />
      ) : null}
    </TouchableOpacity>
  );

  /* ========== JSX ========== */
  return (
    <View style={estilo.containerNot}>
      <View style={{position: 'absolute', height: 100 , width: 100, backgroundColor: "#1C1C1C", zIndex: -1}}></View>
      <FlatList
        data={lista}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={estilo.lista}
        onEndReached={() => carregar(true)}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={atualizando} onRefresh={recarregar} />
        }
      />
    </View>
  );
}

import React, { useCallback, useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, RefreshControl } from "react-native";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import estilos from "./notificacoes.style";
import FundoInicial from '../../componentes/FundoInicial';


const MOCK = [
  { id: "n1", tipo: "presenca", lido: false, usuario: { nome: "starryskies23", avatar: "https://i.pravatar.cc/80?img=12" }, mensagem: "Marcou presença no seu perfil", tempo: "1d", thumb: null, acao: "Ver" },
  { id: "n2", tipo: "like",     lido: true,  usuario: { nome: "nebulanomad",   avatar: "https://i.pravatar.cc/80?img=5"  }, mensagem: "Curtiu seu post", tempo: "1d", thumb: "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg" },
  { id: "n3", tipo: "comment",  lido: true,  usuario: { nome: "emberecho",     avatar: "https://i.pravatar.cc/80?img=8"  }, mensagem: "Curtiu seu comentário\nFeliz aniversário!🎉🎉", tempo: "2d", thumb: null },
  { id: "n4", tipo: "like",     lido: true,  usuario: { nome: "lunavoyager",   avatar: "https://i.pravatar.cc/80?img=9"  }, mensagem: "Curtiu seu post", tempo: "3d", thumb: "https://images.pexels.com/photos/21014/pexels-photo.jpg" },
  { id: "n5", tipo: "comment",  lido: false, usuario: { nome: "shadowlynx",    avatar: "https://i.pravatar.cc/80?img=1"  }, mensagem: "Comentou no seu post\nVou em setembro. E você?", tempo: "4d", thumb: "https://images.pexels.com/photos/373095/pexels-photo-373095.jpeg" },
  { id: "n6", tipo: "share",    lido: true,  usuario: { nome: "nebulanomad",   avatar: "https://i.pravatar.cc/80?img=3"  }, mensagem: "Compartilhou um post que você pode curtir", tempo: "5d", thumb: "https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg" },
  { id: "n7", tipo: "comment",  lido: true,  usuario: { nome: "lunavoyager",   avatar: "https://i.pravatar.cc/80?img=10" }, mensagem: "Curtiu seu comentário\nQue fofo!!", tempo: "5d", thumb: null },
];

export default function Notificacoes({ navigation }) {
  const [lista, setLista] = useState([]);
  const [atualizando, setAtualizando] = useState(false);
  const [carregandoMais, setCarregandoMais] = useState(false);
  const [temMais, setTemMais] = useState(false);

  const carregar = useCallback(async (mais = false) => {
    if (mais && (!temMais || carregandoMais)) return;
    if (mais) setCarregandoMais(true);
    // TODO(api): GET /notificacoes?offset=&limit=
    setLista((prev) => (mais ? prev : MOCK));
    setTemMais(false);
    if (mais) setCarregandoMais(false);
  }, [temMais, carregandoMais]);

  const recarregar = useCallback(async () => {
    setAtualizando(true);
    await carregar(false);
    setAtualizando(false);
  }, [carregar]);

  useEffect(() => { carregar(false); }, [carregar]);

  const onAcao = (notif) => {
    // TODO(nav): abrir tela relacionada (post/perfil/presença)
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={[estilos.item, !item.lido && estilos.itemNaoLido]} activeOpacity={0.8} onPress={() => onAcao(item)}>
      <View style={estilos.colEsq}>
        {!item.lido && <View style={estilos.ponto} />}
        {item.usuario?.avatar ? (
          <Image source={{ uri: item.usuario.avatar }} style={estilos.avatar} />
        ) : (
          <View style={[estilos.avatar, estilos.avatarVazio]} />
        )}
      </View>

      <View style={estilos.colCentro}>
        <Text style={estilos.nomeLinha}>
          <Text style={estilos.nome}>{item.usuario?.nome ?? ""}</Text>
          <Text style={estilos.tempo}> {item.tempo}</Text>
        </Text>
        {item.mensagem.split("\n").map((ln, i) => (
          <Text key={`${item.id}-ln-${i}`} style={i === 0 ? estilos.msg : estilos.msgSec}>{i === 0 ? ln : ` ${ln}`}</Text>
        ))}
      </View>

      <View style={estilos.colDir}>
        {item.acao ? (
          <TouchableOpacity style={estilos.btnVer} onPress={() => onAcao(item)}>
            <Text style={estilos.btnVerTxt}>{item.acao}</Text>
          </TouchableOpacity>
        ) : item.thumb ? (
          <Image source={{ uri: item.thumb }} style={estilos.thumb} />
        ) : null}
      </View>
    </TouchableOpacity>
  );

  return (
    <FundoInicial alturaTopo={150}>
      <CabecalhoComSeta titulo="Notificações" />
      <View style={estilos.lista}>
        {lista.map((item) => (
          <View key={item.id}>
            {renderItem({ item })}
          </View>
        ))}
      </View>
    </FundoInicial>
  );
}

import React, { useCallback, useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, RefreshControl } from "react-native";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import estilos from "./notificacoes.style";
import FundoInicial from '../../componentes/FundoInicial';

export default function Notificacoes({ navigation }) {
  const [lista, setLista] = useState([]);
  const [atualizando, setAtualizando] = useState(false);
  const [carregandoMais, setCarregandoMais] = useState(false);
  const [temMais, setTemMais] = useState(false);

  const carregar = useCallback(async (mais = false) => {
    if (mais && (!temMais || carregandoMais)) return;
    if (mais) setCarregandoMais(true);
    // TODO(api): GET /notificacoes?offset=&limit=
    setLista((prev) => (mais ? prev : []));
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
          <Text key={`${item.id}-ln-${i}`} style={i === 0 ? estilos.msg : estilos.msgSec}>
            {i === 0 ? ln : ` ${ln}`}
          </Text>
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

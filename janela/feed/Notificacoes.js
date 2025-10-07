import React, { useCallback, useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import estilos from "./notificacoes.style";
import FundoInicial from "../../componentes/FundoInicial";

// ---- MOCKS ----------------------------------------------------------
const gerarMocks = (pagina = 1, limite = 10) => {
  const base = (pagina - 1) * limite;
  const tipos = [
    { acao: "Ver", mensagem: "curtiu seu post\nToque para ver detalhes", thumb: null },
    { acao: null, mensagem: "comentou: “Ficou incrível!”", thumb: "https://picsum.photos/seed/ialla1/100/100" },
    { acao: "Abrir", mensagem: "mencionou você em um comentário", thumb: null },
    { acao: null, mensagem: "confirmou presença no seu evento", thumb: "https://picsum.photos/seed/ialla2/100/100" },
  ];

  return Array.from({ length: limite }).map((_, i) => {
    const t = tipos[(base + i) % tipos.length];
    const id = `notif_${base + i + 1}`;
    const nome = ["Ana", "Carlos", "Bia", "Diego", "Eva", "Felipe"][(base + i) % 6];
    const avatar =
      (base + i) % 3 === 0 ? null : `https://i.pravatar.cc/100?img=${((base + i) % 70) + 1}`;
    const tempo = ["agora", "5m", "12m", "1h", "2h", "ontem"][(base + i) % 6];

    return {
      id,
      lido: (base + i) % 4 === 0, // alguns lidos, outros não
      usuario: { nome, avatar },
      tempo,
      mensagem: t.mensagem,
      acao: t.acao,
      thumb: t.thumb,
    };
  });
};
// --------------------------------------------------------------------

export default function Notificacoes({ navigation }) {
  const [lista, setLista] = useState([]);
  const [atualizando, setAtualizando] = useState(false);
  const [carregandoMais, setCarregandoMais] = useState(false);
  const [temMais, setTemMais] = useState(true);
  const [pagina, setPagina] = useState(1);

  const carregar = useCallback(
    async (mais = false) => {
      if (mais && (!temMais || carregandoMais)) return;
      if (mais) setCarregandoMais(true);

      // TODO(api): GET /notificacoes?offset=&limit=
      const LIMITE = 10;
      const proxPagina = mais ? pagina + 1 : 1;
      const mocks = gerarMocks(proxPagina, LIMITE);

      setLista((prev) => (mais ? [...prev, ...mocks] : mocks));
      setPagina(proxPagina);

      // regra mock: para de ter mais após 3 páginas
      const aindaTem = proxPagina < 3;
      setTemMais(aindaTem);

      if (mais) setCarregandoMais(false);
    },
    [temMais, carregandoMais, pagina]
  );

  const recarregar = useCallback(async () => {
    setAtualizando(true);
    await carregar(false);
    setAtualizando(false);
  }, [carregar]);

  useEffect(() => {
    carregar(false);
  }, [carregar]);

  const onAcao = (notif) => {
    // TODO(nav): abrir tela relacionada (post/perfil/presença)
    // exemplo futuro:
    // if (notif.tipo === 'post') navigation.push('DetalhePost', { id: notif.refId })
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[estilos.item, !item.lido && estilos.itemNaoLido]}
      activeOpacity={0.8}
      onPress={() => onAcao(item)}
    >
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
        {(item.mensagem ?? "").split("\n").map((ln, i) => (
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
      <CabecalhoComSeta titulo="Notificações" margemBaixa={10}/>
      <View style={estilos.lista}>
        {lista.map((item) => (
          <View key={item.id}>{renderItem({ item })}</View>
        ))}

        {/* TODO(ui): botão "Carregar mais" simples enquanto não integra onEndReached */}
        {temMais && !carregandoMais && (
          <TouchableOpacity style={estilos.btnVerMais} onPress={() => carregar(true)}>
            <Text style={estilos.btnVerMaisTxt}>Carregar mais</Text>
          </TouchableOpacity>
        )}

        {carregandoMais && (
          <Text style={estilos.carregandoMaisTxt}>Carregando...</Text>
        )}
      </View>

      {/* TODO(ui): pull-to-refresh (quando migrar para FlatList) */}
      {/* TODO(api): marcar como lida ao abrir */}
    </FundoInicial>
  );
}

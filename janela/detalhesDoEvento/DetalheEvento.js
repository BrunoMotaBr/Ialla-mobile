import React, { useEffect, useMemo, useState, useCallback } from "react";
import { View, Text, TouchableOpacity, Share, Alert, Linking, ScrollView, Image, ActivityIndicator } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import estilo from "./detalheDoEvento.style";
import { LogoPequena } from "../../componentes/ui/logo";

// ========================= MOCKS (offline) =========================
// TODO(api): substituir por chamadas reais quando integrar
const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));

function gerarMockEvento(id = "ev_1") {
  const idx = Number(String(id).replace(/\D/g, "")) || 1;
  const datas = [
    "Sexta, 10/10/2025 • 20:00",
    "Sábado, 11/10/2025 • 22:00",
    "Domingo, 12/10/2025 • 18:00",
  ];
  const locais = ["Arena Central, Centro - SP", "Parque Luz, Zona Norte - SP", "Teatro Municipal, Centro - SP"];
  const capas = [
    "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1200",
    "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?q=80&w=1200",
    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200",
  ];
  const produtores = [
    { id: "prod_1", nome: "IALLA Productions", avatar: null },
    { id: "prod_2", nome: "Eventos XYZ", avatar: null },
    { id: "prod_3", nome: "Casa do Som", avatar: null },
  ];

  return {
    id,
    titulo: `Show #${idx}`,
    local: locais[(idx - 1) % locais.length],
    dataTexto: datas[(idx - 1) % datas.length],
    capaUrl: capas[(idx - 1) % capas.length],
    produtor: produtores[(idx - 1) % produtores.length],
    cardapioUrl: idx % 2 === 0 ? "https://example.com/cardapio.pdf" : null, // alguns têm cardápio
    // TODO(api): incluir latitude/longitude reais quando integrar
  };
}
// ==================================================================

export default function DetalheDoEvento() {
  const navigation = useNavigation();
  const { params } = useRoute();
  const { idEvento, idOrigem } = params || {};

  const [evento, setEvento] = useState(null);
  const [seguindo, setSeguindo] = useState(false);
  const [carregando, setCarregando] = useState(true);

  // Carregar (mock) por idEvento
  useEffect(() => {
    let ativo = true;
    (async () => {
      try {
        setCarregando(true);
        await delay();
        const dados = gerarMockEvento(idEvento || "ev_1"); // TODO(api): buscarEvento(idEvento)
        if (ativo) setEvento(dados);
      } catch {
        Alert.alert("Erro", "Falha ao carregar evento (modo offline).");
      } finally {
        if (ativo) setCarregando(false);
      }
    })();
    return () => { ativo = false; };
  }, [idEvento]);

  const titulo = useMemo(() => evento?.titulo || "", [evento]);
  const local = useMemo(() => evento?.local || "", [evento]);
  const quando = useMemo(() => evento?.dataTexto || "", [evento]);
  const capaUrl = useMemo(() => evento?.capaUrl || null, [evento]);
  const produtor = useMemo(() => evento?.produtor || null, [evento]);

  const voltar = useCallback(() => {
    // TODO(nav): se precisar usar idOrigem para lógica específica ao voltar, tratar aqui
    navigation.goBack();
  }, [navigation /*, idOrigem */]);

  const abrirMaps = useCallback(async () => {
    try {
      const q = encodeURIComponent(local || "");
      if (!q) return;
      const url = `https://www.google.com/maps/search/?api=1&query=${q}`;
      const suportado = await Linking.canOpenURL(url);
      if (suportado) Linking.openURL(url);
      else Alert.alert("Erro", "Não foi possível abrir o Maps.");
    } catch {
      Alert.alert("Erro", "Falha ao abrir o Maps.");
    }
  }, [local]);

  const compartilhar = useCallback(async () => {
    try {
      await Share.share({
        message: `Bora pro ${titulo}? Quando: ${quando}. Onde: ${local}.`,
        // TODO(action): incluir link compartilhável do evento quando houver
      });
    } catch {}
  }, [titulo, quando, local]);

  const acessarCardapio = useCallback(() => {
    // TODO(api): abrir URL real do cardápio (evento.cardapioUrl)
    if (evento?.cardapioUrl) {
      Linking.openURL(evento.cardapioUrl).catch(() =>
        Alert.alert("Erro", "Não foi possível abrir o cardápio.")
      );
    } else {
      Alert.alert("Indisponível", "Este evento não possui cardápio publicado.");
    }
  }, [evento]);

  return (
    <View style={estilo.tela}>

      <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 5}}>
        <TouchableOpacity onPress={voltar} style={estilo.botaoIcone}>
          <Feather name="arrow-left" size={22} />
        </TouchableOpacity>
        <LogoPequena/>
        <TouchableOpacity
            style={estilo.botaoIcone}
            onPress={() => navigation.navigate("Confirmadas", { idEvento })}
          >
            {/* TODO(nav): tela Confirmadas deve listar confirmados do evento idEvento */}
            <MaterialCommunityIcons name="account-group-outline" size={22} />
          </TouchableOpacity>
      </View>
      

      {carregando ? (
        <ActivityIndicator style={{ marginTop: 24 }} />
      ) : (
        <ScrollView contentContainerStyle={estilo.conteudo} showsVerticalScrollIndicator={false}>
          <TouchableOpacity activeOpacity={0.9} style={estilo.caixaImagem}>
            {/* TODO(ui): exibir imagem/capa real do evento (evento.capaUrl) */}
            {capaUrl ? (
              <Image source={{ uri: capaUrl }} style={estilo.capa} />
            ) : (
              <View style={estilo.capaVazia} />
            )}
          </TouchableOpacity>

          <View style={estilo.blocoInfo}>
            <Text style={estilo.tituloEvento}>{titulo}</Text>
            <Text style={estilo.subInfo}>{quando}</Text>

            <View style={estilo.linhaProdutor}>
              <View style={estilo.avatar} />
              <View style={{ flex: 1 }}>
                {/* TODO(ui): exibir nome do produtor e link para o perfil */}
                <Text style={estilo.txtProdutor}>{produtor?.nome || "Produtor"}</Text>
              </View>
              <TouchableOpacity
                onPress={() => setSeguindo((s) => !s)}
                style={[estilo.botaoSeguir, seguindo && estilo.botaoSeguindo]}
              >
                <Text style={estilo.txtSeguir}>{seguindo ? "Seguindo" : "Seguir"}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity onPress={abrirMaps} activeOpacity={0.9} style={estilo.caixaMapa}>
            {/* TODO(ui): mini-mapa/preview do local */}
          </TouchableOpacity>
          <Text style={estilo.enderecoLinha}>{local}</Text>

          <View style={estilo.linhaBotoes}>
            <TouchableOpacity style={estilo.botaoAção} onPress={acessarCardapio}>
              <Text style={estilo.txtBotaoAção}>Acessar cardápio</Text>
            </TouchableOpacity>

            <TouchableOpacity style={estilo.botaoAção} onPress={compartilhar}>
              <Text style={estilo.txtBotaoAção}>Compartilhar evento</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 20 }} />
        </ScrollView>
      )}
    </View>
  );
}

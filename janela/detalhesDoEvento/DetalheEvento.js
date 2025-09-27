import React, { useEffect, useMemo, useState, useCallback } from "react";
import { View, Text, TouchableOpacity, Share, Alert, Linking, ScrollView } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import estilo from "./detalheDoEvento.style";

export default function DetalheDoEvento() {
  const navigation = useNavigation();
  const { params } = useRoute();
  const { idEvento, idOrigem } = params || {};

  const [evento, setEvento] = useState(null);
  const [seguindo, setSeguindo] = useState(false);

  // TODO(api): carregar dados do evento por idEvento e setar em setEvento
  useEffect(() => {
    // Ex.: buscarEvento(idEvento).then(setEvento).catch(() => Alert.alert("Erro", "Falha ao carregar evento"));
  }, [idEvento]);

  const titulo = useMemo(() => evento?.titulo || "", [evento]);
  const local = useMemo(() => evento?.local || "", [evento]);
  const quando = useMemo(() => evento?.dataTexto || "", [evento]);

  const voltar = useCallback(() => {
    // TODO(nav): se precisar usar idOrigem para lógica específica ao voltar, tratar aqui
    navigation.goBack();
  }, [navigation /*, idOrigem */]);

  const abrirMaps = useCallback(async () => {
    // TODO(ui): usar endereço/local do evento para abrir no Maps
    try {
      const q = encodeURIComponent(local || "");
      const url = `https://www.google.com/maps/search/?api=1&query=${q}`;
      const suportado = await Linking.canOpenURL(url);
      if (suportado) Linking.openURL(url);
      else Alert.alert("Erro", "Não foi possível abrir o Maps.");
    } catch {
      Alert.alert("Erro", "Falha ao abrir o Maps.");
    }
  }, [local]);

  const compartilhar = useCallback(async () => {
    // TODO(action): personalizar mensagem de compartilhamento com dados reais do evento
    try {
      await Share.share({
        message: `Bora pro ${titulo}? Quando: ${quando}. Onde: ${local}.`,
      });
    } catch {}
  }, [titulo, quando, local]);

  const acessarCardapio = useCallback(() => {
    // TODO(api): abrir URL do cardápio se vier da API (evento.cardapioUrl)
  }, []);

  return (
    <View style={estilo.tela}>
      <View style={estilo.topo}>
        <TouchableOpacity onPress={voltar} style={estilo.botaoIcone}>
          <Feather name="arrow-left" size={22} />
        </TouchableOpacity>
        <Text style={estilo.tituloApp}>IALLA</Text>
        <View style={estilo.iconesDireita}>
          <TouchableOpacity style={estilo.botaoIcone}>
            {/* TODO(nav): abrir notificações */}
            <Feather name="bell" size={20} />
          </TouchableOpacity>
          <TouchableOpacity
            style={estilo.botaoIcone}
            onPress={() => navigation.navigate("Confirmadas", { idEvento })}
          >
            {/* TODO(nav): tela Confirmadas deve listar confirmados do evento idEvento */}
            <MaterialCommunityIcons name="account-group-outline" size={22} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={estilo.conteudo} showsVerticalScrollIndicator={false}>
        <TouchableOpacity activeOpacity={0.9} style={estilo.caixaImagem}>
          {/* TODO(ui): exibir imagem/capa real do evento (evento.capaUrl) */}
        </TouchableOpacity>

        <View style={estilo.blocoInfo}>
          <Text style={estilo.tituloEvento}>{titulo}</Text>
          <Text style={estilo.subInfo}>{quando}</Text>

          <View style={estilo.linhaProdutor}>
            <View style={estilo.avatar} />
            <View style={{ flex: 1 }}>
              {/* TODO(ui): exibir nome do produtor e link para o perfil */}
              <Text style={estilo.txtProdutor}></Text>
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
    </View>
  );
}

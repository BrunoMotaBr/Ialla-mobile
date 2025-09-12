import React, { useMemo, useState, useCallback } from "react";
import { View, Text, TouchableOpacity, Image, Share, Alert, Linking, ScrollView } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import estilo from "./detalheDoEvento.style";

export default function DetalheDoEvento() {
  const navigation = useNavigation();
  const { params } = useRoute();
  const { usuarioNome = "Usuário", idEvento, evento = {} } = params || {};
  const [seguindo, setSeguindo] = useState(false);

  const titulo = useMemo(() => evento?.titulo || "Evento", [evento]);
  const local = useMemo(() => evento?.local || "Local a definir", [evento]);
  const quando = useMemo(() => evento?.dataTexto || "Data/horário", [evento]);

  const voltar = useCallback(() => navigation.goBack(), [navigation]);

  const abrirMaps = useCallback(async () => {
    try {
      const q = encodeURIComponent(local);
      const url = `https://www.google.com/maps/search/?api=1&query=${q}`;
      const suportado = await Linking.canOpenURL(url);
      if (suportado) Linking.openURL(url);
      else Alert.alert("Erro", "Não foi possível abrir o Maps.");
    } catch (e) {
      Alert.alert("Erro", "Falha ao abrir o Maps.");
    }
  }, [local]);

  const compartilhar = useCallback(async () => {
    try {
      await Share.share({
        message: `Bora pro ${titulo}? Quando: ${quando}. Onde: ${local}.`,
      });
    } catch {}
  }, [titulo, quando, local]);

  const acessarCardapio = useCallback(() => {
    // TODO(api): abrir URL do cardápio se vier da API (evento.cardapioUrl)
    Alert.alert("Cardápio", "Aqui abriremos o cardápio do local (TODO).");
  }, []);

  return (
    <View style={estilo.tela}>
      {/* Topo */}
      <View style={estilo.topo}>
        <TouchableOpacity onPress={voltar} style={estilo.botaoIcone}>
          <Feather name="arrow-left" size={22} />
        </TouchableOpacity>
        <Text style={estilo.tituloApp}>IALLA</Text>
        <View style={estilo.iconesDireita}>
          <TouchableOpacity style={estilo.botaoIcone}>
            <Feather name="bell" size={20} />
          </TouchableOpacity>
          <TouchableOpacity style={estilo.botaoIcone}>
            <MaterialCommunityIcons name="account-group-outline" size={22} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={estilo.conteudo} showsVerticalScrollIndicator={false}>
        {/* Foto do evento */}
        <TouchableOpacity activeOpacity={0.9} style={estilo.caixaImagem}>
          {/* TODO(api): exibir imagem real do evento (evento.capaUrl) */}
          <View style={estilo.placeholderCentro}>
            <Text style={estilo.txtPlaceholder}>FOTO DO EVENTO{"\n"}LUGAR E HORÁRIO</Text>
          </View>
        </TouchableOpacity>

        {/* Título / produtor */}
        <View style={estilo.blocoInfo}>
          <Text style={estilo.tituloEvento}>{titulo}</Text>
          <Text style={estilo.subInfo}>{quando}</Text>

          <View style={estilo.linhaProdutor}>
            <View style={estilo.avatar} />
            <View style={{ flex: 1 }}>
              <Text style={estilo.txtProdutor}>Perfil do produtor{"\n"}do evento</Text>
            </View>
            <TouchableOpacity
              onPress={() => setSeguindo((s) => !s)}
              style={[estilo.botaoSeguir, seguindo && estilo.botaoSeguindo]}
            >
              <Text style={estilo.txtSeguir}>{seguindo ? "Seguindo" : "Seguir"}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Mapa do lugar */}
        <TouchableOpacity onPress={abrirMaps} activeOpacity={0.9} style={estilo.caixaMapa}>
          <View style={estilo.placeholderCentro}>
            <Text style={estilo.txtPlaceholder}>MAPA DO LUGAR{"\n"}(DIRECIONA MAPS)</Text>
          </View>
        </TouchableOpacity>
        <Text style={estilo.enderecoLinha}>{local}</Text>

        {/* Ações inferiores */}
        <View style={estilo.linhaBotoes}>
          <TouchableOpacity style={estilo.botaoAção} onPress={acessarCardapio}>
            <Text style={estilo.txtBotaoAção}>Acessar cardápio</Text>
          </TouchableOpacity>

          <TouchableOpacity style={estilo.botaoAção} onPress={compartilhar}>
            <Text style={estilo.txtBotaoAção}>Compartilhar evento</Text>
          </TouchableOpacity>
        </View>

        {/* Espaço final para não colar na borda */}
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

import React, { useEffect, useMemo, useState, useCallback } from "react";
import { View, Text, TouchableOpacity, TextInput, FlatList } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import estilo from "./detalheDoEvento.style";

export default function Confirmadas() {
  const navigation = useNavigation();
  const { params } = useRoute();
  const { idEvento, idOrigem } = params || {};

  const [busca, setBusca] = useState("");
  const [lista, setLista] = useState([]);

  // TODO(api): carregar confirmados do evento (idEvento) e setar em setLista
  useEffect(() => {
    // ex: getConfirmados(idEvento).then(setLista)
  }, [idEvento]);

  const voltar = useCallback(() => {
    // TODO(nav): se precisar usar idOrigem para lógica ao voltar, tratar aqui
    navigation.goBack();
  }, [navigation /*, idOrigem */]);

  const dadosFiltrados = useMemo(() => {
    if (!busca) return lista;
    const termo = busca.trim().toLowerCase();
    // TODO(ui): ajustar campos reais do item (ex: nome)
    return lista.filter((i) => String(i?.nome || "").toLowerCase().includes(termo));
  }, [lista, busca]);

  const renderItem = useCallback(({ item }) => {
    // TODO(ui): trocar pelos campos reais (avatarUrl, nome, status)
    return (
      <View style={estilo.item}>
        <View style={estilo.avatar} />
        <View style={estilo.colCentro}>
          <Text style={estilo.nome}>{item?.nome || ""}</Text>
        </View>
        <View style={estilo.badge}>
          <Text style={estilo.badgeTxt}>{item?.status || ""}</Text>
        </View>
      </View>
    );
  }, []);

  return (
    <View style={estilo.tela}>
      <View style={estilo.topo}>
        <TouchableOpacity onPress={voltar} style={estilo.botaoIcone}>
          <Feather name="arrow-left" size={22} />
        </TouchableOpacity>
        <Text style={estilo.tituloApp}>IALLA</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={estilo.buscaBox}>
        <TextInput
          value={busca}
          onChangeText={setBusca}
          placeholder="Pesquisar"
          placeholderTextColor="#9E9E9E"
          style={estilo.entrada}
        />
      </View>

      <FlatList
        data={dadosFiltrados}
        keyExtractor={(item, idx) => String(item?.id || idx)}
        renderItem={renderItem}
        contentContainerStyle={estilo.listaConteudo}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={estilo.vazioBox}>
            {/* TODO(ui): mensagem/estado vazio customizado */}
            <Text style={estilo.vazioTxt}>Nenhum convidado para exibir.</Text>
          </View>
        }
      />
    </View>
  );
}

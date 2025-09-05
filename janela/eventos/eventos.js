import React, { useEffect, useState, useCallback } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert } from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import estiloExplorar from "./eventos.style";
import estilosCompartilhados from "../../estilo/estilosCompartilhados";

/* ===== MOCK (remover depois) ===== */
// TODO(api): substituir por GET /eventos
const MOCK_EVENTOS = [
  { id: "e1", titulo: "FOTO DO EVENTO\nLUGAR E HORÁRIO" },
  { id: "e2", titulo: "FOTO DO EVENTO\nLUGAR E HORÁRIO" },
  { id: "e3", titulo: "FOTO DO EVENTO\nLUGAR E HORÁRIO" },
];

export default function Eventos() {
  const [busca, setBusca] = useState("");
  const [lista, setLista] = useState(MOCK_EVENTOS);
  const [atualizando, setAtualizando] = useState(false);

  const carregar = useCallback(async () => {
    // TODO(api): GET /eventos?query=<busca>&offset=&limit=
    setLista(MOCK_EVENTOS);
  }, []);

  useEffect(() => { carregar(); }, [carregar]);

  // Ações
  const onResponder = async (id) => {
    // TODO(api): POST /eventos/:id/responder { status: vou|interessado|nao_vou }
    Alert.alert("Responder evento", `Evento: ${id}`);
  };
  const onCompartilhar = async (id) => {
    // TODO(api): share/link do evento
    Alert.alert("Compartilhar", `Evento: ${id}`);
  };

  const renderItem = ({ item }) => (
    <View style={estiloExplorar.card}>
      <View style={estiloExplorar.thumb}>
        <Text style={estiloExplorar.thumbTitulo}>{item.titulo}</Text>
        <TouchableOpacity style={estiloExplorar.thumbBtn} onPress={() => Alert.alert("Ações do evento")}>
          <MaterialCommunityIcons name="dots-horizontal" size={18} color="#111" />
        </TouchableOpacity>
      </View>

      <View style={estiloExplorar.acoesLinha}>
        <TouchableOpacity style={estiloExplorar.btnResp} onPress={() => onResponder(item.id)}>
          <Text style={estiloExplorar.btnRespTxt}>Responder evento</Text>
          <Feather name="chevron-down" size={16} color="#111" />
        </TouchableOpacity>

        <TouchableOpacity style={estiloExplorar.btnIcon} onPress={() => onCompartilhar(item.id)}>
          <Feather name="share-2" size={16} color="#111" />
          <Text style={estiloExplorar.btnIconTxt}>Compartilhar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={estiloExplorar.container}>
      <Text style={estilosCompartilhados.tituloIALLA}>IALLA</Text>

      <View style={estiloExplorar.topo}>
        <TextInput
          style={estiloExplorar.inputBusca}
          placeholder="Pesquisar"
          placeholderTextColor="#9E9E9E"
          value={busca}
          onChangeText={setBusca}
          onSubmitEditing={carregar} // TODO(api): buscar com query
        />

        <TouchableOpacity style={estiloExplorar.topBtn} onPress={() => Alert.alert("Filtros")}>
          <Feather name="sliders" size={16} color="#111" />
        </TouchableOpacity>

        <TouchableOpacity style={estiloExplorar.topBtn} onPress={() => Alert.alert("Atalhos")}>
          <Feather name="folder" size={16} color="#111" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={lista}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={estiloExplorar.lista}
        refreshing={atualizando}
        onRefresh={async () => {
          setAtualizando(true);
          await carregar();
          setAtualizando(false);
        }}
      />
    </View>
  );
}

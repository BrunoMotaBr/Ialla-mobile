import React, { useCallback, useEffect, useMemo, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import estilo from "./dentroDoEvento.style";

/* ===== MOCK (remover depois) ===== */
const MOCK_INGRESSOS = [
  { id: "i1", titulo: "Ano novo", local: "Adega 33", dataTexto: "31/12/2024, 22h", status: "passado", usado: true },
  { id: "i2", titulo: "Show Pop", local: "Arena Central", dataTexto: "12/10/2025, 20h", status: "proximo", usado: false },
];

export default function dentroDoEvento({ navigation }) {
  const [aba, setAba] = useState("proximos"); // "proximos" | "passados"
  const [busca, setBusca] = useState("");
  const [lista, setLista] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [atualizando, setAtualizando] = useState(false);

  const carregar = useCallback(async () => {
    try {
      setCarregando(true);

      // TODO(api): substituir MOCK pelo endpoint real:
      // const { data } = await api.get("/ingressos", {
      //   params: { status: aba, query: busca, data_inicio, data_fim, offset, limit }
      // });
      // setLista(data.items);

      // MOCK filtrado localmente
      const filtro = MOCK_INGRESSOS.filter((i) =>
        (aba === "proximos" ? i.status === "proximo" : i.status === "passado") &&
        (busca ? (i.titulo + " " + i.local).toLowerCase().includes(busca.toLowerCase()) : true)
      );
      setLista(filtro);
    } catch (e) {
      Alert.alert("Erro", "Não foi possível carregar seus ingressos.");
    } finally {
      setCarregando(false);
    }
  }, [aba, busca]);

  useEffect(() => { carregar(); }, [carregar]);

  const vazioMsg = useMemo(
    () => (aba === "proximos" ? "Nenhum ingresso próximo." : "Nenhum ingresso passado."),
    [aba]
  );

  const abrirCalendarioFiltro = useCallback(() => {
    // TODO(calendar): abrir seletor de data/período e refazer consulta
    Alert.alert("Calendário", "TODO(calendar): filtro por data/período");
  }, []);

  const verDetalhes = useCallback((id) => {
    // TODO(nav): navegar para tela de detalhes do ingresso
    // navigation.navigate("DetalheIngresso", { id })
    Alert.alert("Detalhes", `Ingresso: ${id}`);
  }, []);

  const renderItem = ({ item }) => (
    <View style={estilo.card}>
      <View style={estilo.cardLinhaTopo}>
        <Text style={estilo.cardTitulo}>{item.titulo}</Text>
        {item.usado && <View style={estilo.pill}><Text style={estilo.pillTxt}>Usado</Text></View>}
      </View>

      <Text style={estilo.cardSub}>{item.local}</Text>
      <Text style={estilo.cardData}>{item.dataTexto}</Text>

      <View style={{flexDirection: 'row', justifyContent:'space-around'}}>
        <TouchableOpacity style={estilo.btDetalhes} onPress={() => verDetalhes(item.id)}>
            <Text style={estilo.btDetalhesTxt}>Detalhes</Text>
        </TouchableOpacity>

        {!item.usado && 
        <TouchableOpacity style={[estilo.btDetalhes, {backgroundColor: '#1C1C1C'}]} onPress={() => navigation.navigate('QRCode')}>
            <Text style={[estilo.btDetalhesTxt, {color: '#FFF'}]}>Mostrar QRCode</Text>
        </TouchableOpacity>}
      </View>  
    </View>
  );

  return (
    <View style={estilo.container}>
      {/* Título */}
      <Text style={estilo.tituloApp}>IALLA</Text>

      {/* Busca + calendário */}
      <View style={estilo.topBusca}>
        <TextInput
          style={estilo.inputBusca}
          placeholder="Pesquisar"
          placeholderTextColor="#9E9E9E"
          value={busca}
          onChangeText={setBusca}
          onSubmitEditing={carregar} // TODO(api): buscar no servidor
        />
        <TouchableOpacity style={estilo.btnIcon} onPress={abrirCalendarioFiltro}>
          <Feather name="calendar" size={18} color="#111" />
        </TouchableOpacity>
      </View>

      {/* Abas */}
      <View style={estilo.abas}>
        <TouchableOpacity
          style={[estilo.aba, aba === "proximos" && estilo.abaAtivaBorda]}
          onPress={() => setAba("proximos")}
        >
          <Text style={[estilo.abaTxt, aba === "proximos" && estilo.abaTxtAtivo]}>Próximos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[estilo.aba, aba === "passados" && estilo.abaAtiva]}
          onPress={() => setAba("passados")}
        >
          <Text style={[estilo.abaTxt, aba === "passados" && estilo.abaTxtAtivoClaro]}>Passados</Text>
        </TouchableOpacity>
      </View>

      {/* Lista */}
      {carregando ? (
        <ActivityIndicator style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={lista}
          keyExtractor={(i) => i.id}
          renderItem={renderItem}
          contentContainerStyle={estilo.lista}
          ListEmptyComponent={<Text style={estilo.vazio}>{vazioMsg}</Text>}
          refreshing={atualizando}
          onRefresh={async () => { setAtualizando(true); await carregar(); setAtualizando(false); }}
          // TODO(paginação): onEndReached -> buscar próxima página
        />
      )}

      {/* TODO(analytics): registrar impressão da tela e cliques nos filtros/abas */}
    </View>
  );
}

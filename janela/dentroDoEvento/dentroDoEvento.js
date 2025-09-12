import React, { useCallback, useEffect, useMemo, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import estilo from "./dentroDoEvento.style";

/* ===== MOCK (remover depois) ===== */
const MOCK_INGRESSOS = [
  { id: "i1", titulo: "Ano novo", local: "Adega 33", dataTexto: "31/12/2024, 22h", status: "passado", usado: true },
  { id: "i2", titulo: "Show Pop", local: "Arena Central", dataTexto: "12/10/2025, 20h", status: "proximo", usado: false },
];

export default function DentroDoEvento({ navigation }) {
  const [aba, setAba] = useState("proximos"); // "proximos" | "passados"
  const [busca, setBusca] = useState("");
  const [lista, setLista] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [atualizando, setAtualizando] = useState(false);

  const carregar = useCallback(async () => {
    try {
      setCarregando(true);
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
    Alert.alert("Calendário", "TODO(calendar): filtro por data/período");
  }, []);

  const verDetalhes = useCallback((item) => {
    navigation.navigate("DetalheDoEvento", {
      usuarioNome: "Usuário",
      idEvento: item.id,
      evento: {
        id: item.id,
        titulo: item.titulo,
        local: item.local,
        dataTexto: item.dataTexto,
      },
    });
  }, [navigation]);

  // >>> aqui navegamos para a tela do QRCode passando os parâmetros pela rota
  const handleMostrarQRCode = useCallback((item) => {
    navigation.navigate("QRCode", {
      usuarioNome: "Usuário",
      idEvento: item.id,
      evento: {
        id: item.id,
        titulo: item.titulo,
        local: item.local,
        dataTexto: item.dataTexto,
      },
      // TODO(api): qrToken: "<token-jwt-ou-nonce>"
    });
  }, [navigation]);

  const renderItem = ({ item }) => (
    <View style={estilo.card}>
      <View style={estilo.cardLinhaTopo}>
        <Text style={estilo.cardTitulo}>{item.titulo}</Text>
        {item.usado && (
          <View style={estilo.pill}>
            <Text style={estilo.pillTxt}>Usado</Text>
          </View>
        )}
      </View>

      <Text style={estilo.cardSub}>{item.local}</Text>
      <Text style={estilo.cardData}>{item.dataTexto}</Text>

      <View style={{ flexDirection: "row", justifyContent: "space-around" }}>
        <TouchableOpacity style={estilo.btDetalhes} onPress={() => verDetalhes(item)}>
          <Text style={estilo.btDetalhesTxt}>Detalhes</Text>
        </TouchableOpacity>

        {!item.usado && (
          <TouchableOpacity
            style={[estilo.btDetalhes, { backgroundColor: "#1C1C1C" }]}
            onPress={() => handleMostrarQRCode(item)}
          >
            <Text style={[estilo.btDetalhesTxt, { color: "#FFF" }]}>Mostrar QRCode</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <View style={estilo.container}>
      <Text style={estilo.tituloApp}>IALLA</Text>

      <View style={estilo.topBusca}>
        <TextInput
          style={estilo.inputBusca}
          placeholder="Pesquisar"
          placeholderTextColor="#9E9E9E"
          value={busca}
          onChangeText={setBusca}
          onSubmitEditing={carregar}
        />
        <TouchableOpacity style={estilo.btnIcon} onPress={abrirCalendarioFiltro}>
          <Feather name="calendar" size={18} color="#111" />
        </TouchableOpacity>
      </View>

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
        />
      )}
    </View>
  );
}

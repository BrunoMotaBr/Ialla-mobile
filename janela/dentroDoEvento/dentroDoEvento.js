import React, { useCallback, useEffect, useMemo, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert, ActivityIndicator, Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Feather } from "@expo/vector-icons";
import estilo from "./dentroDoEvento.style";
import { LogoPequena } from "../../componentes/ui/logo";

// ========================= MOCKS (offline) =========================
// TODO(api): substituir por chamadas reais quando integrar
const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));

function addDays(base, days) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}
function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
function fmtData(dt) {
  const dd = String(dt.getDate()).padStart(2, "0");
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const yyyy = dt.getFullYear();
  const hh = String(dt.getHours()).padStart(2, "0");
  const mi = String(dt.getMinutes()).padStart(2, "0");
  return `${dd}/${mm}/${yyyy} • ${hh}:${mi}`;
}

function gerarMocksIngressos({ aba = "proximos", busca = "", dataFiltro = null }) {
  const hoje = new Date();
  const seeds = Array.from({ length: 12 }).map((_, i) => {
    const isProx = i % 2 === 0;
    const data = isProx ? addDays(hoje, i + 1) : addDays(hoje, -(i + 1));
    const cat = ["Show", "Festival", "Teatro", "Stand-up", "Festa"][i % 5];
    return {
      id: `ing_${i + 1}`,
      titulo: `${cat} ${i + 1}`,
      local: ["Arena Central", "Clube da Cidade", "Teatro Municipal", "Parque Luz"][i % 4],
      data: data,
      dataTexto: fmtData(data),
      usado: data < hoje, // passado = usado
    };
  });

  let lista = seeds.filter((it) => (aba === "proximos" ? it.data >= hoje : it.data < hoje));

  const termo = (busca || "").trim().toLowerCase();
  if (termo) {
    lista = lista.filter(
      (it) =>
        it.titulo.toLowerCase().includes(termo) ||
        it.local.toLowerCase().includes(termo)
    );
  }

  if (dataFiltro instanceof Date) {
    lista = lista.filter((it) => sameDay(it.data, dataFiltro));
  }

  // ordena: próximos asc, passados desc
  lista.sort((a, b) => (aba === "proximos" ? a.data - b.data : b.data - a.data));

  return lista;
}
// ==================================================================

export default function DentroDoEvento({ navigation }) {
  const [aba, setAba] = useState("proximos");
  const [busca, setBusca] = useState("");
  const [lista, setLista] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [atualizando, setAtualizando] = useState(false);
  const [mostrarCalendario, setMostrarCalendario] = useState(false);
  const [dataFiltro, setDataFiltro] = useState(null);

  const carregar = useCallback(async () => {
    try {
      setCarregando(true);
      // TODO(api): Buscar ingressos da API (aba, busca, dataFiltro)
      await delay();
      const dados = gerarMocksIngressos({ aba, busca, dataFiltro });
      setLista(dados);
    } catch {
      Alert.alert("Erro", "Não foi possível carregar seus ingressos (modo offline).");
    } finally {
      setCarregando(false);
    }
  }, [aba, busca, dataFiltro]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const vazioMsg = useMemo(
    () => (aba === "proximos" ? "Nenhum ingresso próximo." : "Nenhum ingresso passado."),
    [aba]
  );

  const abrirCalendarioFiltro = useCallback(() => {
    setMostrarCalendario(true);
  }, []);

  const selecionarData = useCallback((evento, dataSelecionada) => {
    setMostrarCalendario(false);
    if (dataSelecionada) {
      setDataFiltro(dataSelecionada);
      // TODO(api): aplicar filtro de data no backend
      carregar();
    }
  }, [carregar]);

  const verDetalhes = useCallback(
    (item) => {
      navigation.navigate("DetalheDoEvento", {
        idEvento: item.id,
        // TODO(nav): enviar dados mínimos do evento se necessário
      });
    },
    [navigation]
  );

  const handleMostrarQRCode = useCallback(
    (item) => {
      navigation.navigate("QRCode", {
        idEvento: item.id,
        // TODO(api): enviar token do ingresso se necessário
      });
    },
    [navigation]
  );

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
      <LogoPequena/>

      <View style={estilo.topBusca}>
        <TextInput
          style={estilo.inputBusca}
          placeholder="Pesquisar"
          placeholderTextColor="#9E9E9E"
          value={busca}
          onChangeText={setBusca}
          onSubmitEditing={carregar}
          // TODO(api): busca no backend com debounce
        />
        <TouchableOpacity style={estilo.btnIcon} onPress={abrirCalendarioFiltro}>
          <Feather name="calendar" size={18} color="#111" />
        </TouchableOpacity>
      </View>

      {mostrarCalendario && (
        <DateTimePicker
          value={dataFiltro || new Date()}
          mode="date"
          display={Platform.OS === "ios" ? "inline" : "default"}
          onChange={selecionarData}
        />
      )

      }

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
          onRefresh={async () => {
            setAtualizando(true);
            await carregar();
            setAtualizando(false);
          }}
        />
      )}
    </View>
  );
}

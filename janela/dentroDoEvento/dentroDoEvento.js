import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
  Platform,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Feather } from "@expo/vector-icons";
import { useAuth } from "../../context/AuthContext";
import estilo from "./dentroDoEvento.style";
import { LogoPequena } from "../../componentes/ui/logo";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import { delay, gerarMocksIngressos } from "../../src/constants/ingressosMock";

export default function DentroDoEvento({ navigation }) {
  const [aba, setAba] = useState("proximos");
  const [busca, setBusca] = useState("");
  const [lista, setLista] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [atualizando, setAtualizando] = useState(false);
  const [mostrarCalendario, setMostrarCalendario] = useState(false);
  const [dataFiltro, setDataFiltro] = useState(null);
  const {usuario} = useAuth();
  const nome = useMemo(() => usuario?.nome || usuario?.usuario || "Usuário", [usuario?.nome, usuario?.usuario]);
  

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
    () =>
      aba === "proximos" ? "Nenhum ingresso próximo." : "Nenhum ingresso passado.",
    [aba]
  );

  const abrirCalendarioFiltro = useCallback(() => {
    setMostrarCalendario(true);
  }, []);

  const selecionarData = useCallback(
    (evento, dataSelecionada) => {
      setMostrarCalendario(false);
      if (dataSelecionada) {
        setDataFiltro(dataSelecionada);
        // TODO(api): aplicar filtro de data no backend
        carregar();
      }
    },
    [carregar]
  );

  const verDetalhes = useCallback(
    (item) => {
      navigation.navigate("DetalheDoEvento", {
        idEvento: item.id,
        idOrigem: "dentro-do-evento",
        evento: {
          id: item.id,
          titulo: item.titulo,
          local: item.local,
          dataISO: item.data.toISOString(),
          dataTexto: item.dataTexto,
          capaUrl: item.capaUrl || null,
          produtor:{nome: item.produtores},
          cardapio: item.cardapio
        },
      });
    },
    [navigation]
  );

  const mostrarQRConde = useCallback(
    (item) => {
      navigation.navigate("QRCode", {
        idEvento: item.id,
        idOrigem: "dentro-do-evento",
        evento: {
          id: item.id,
          titulo: item.titulo,
          local: item.local,
          dataISO: item.data.toISOString(),
          dataTexto: item.dataTexto,
          capaUrl: item.capaUrl || null,
          produtor:{nome: item.produtores}
        },
        usuarioNome: nome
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

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          marginTop: 20,
        }}
      >
        <BotaoGrande
          style={{ width: 150, height: 40 }}
          titulo="Detalhes"
          onPress={() => verDetalhes(item)}
          claro
        />

        {!item.usado && (
          <BotaoGrande
            style={{ width: 150, height: 40 }}
            onPress={() => mostrarQRConde(item)}
            titulo="Mostrar QRCode"
          />
        )}
      </View>
    </View>
  );

  return (
    <View style={estilo.container}>
      <LogoPequena />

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

      {mostrarCalendario && (
        <DateTimePicker
          value={dataFiltro || new Date()}
          mode="date"
          display={Platform.OS === "ios" ? "inline" : "default"}
          onChange={selecionarData}
        />
      )}

      <View style={estilo.abas}>
        <TouchableOpacity
          style={[estilo.aba, aba === "proximos" && estilo.abaAtivaBorda]}
          onPress={() => setAba("proximos")}
        >
          <Text
            style={[
              estilo.abaTxt,
              aba === "proximos" && estilo.abaTxtAtivo,
            ]}
          >
            Próximos
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[estilo.aba, aba === "passados" && estilo.abaAtiva]}
          onPress={() => setAba("passados")}
        >
          <Text
            style={[
              estilo.abaTxt,
              aba === "passados" && estilo.abaTxtAtivoClaro,
            ]}
          >
            Passados
          </Text>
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

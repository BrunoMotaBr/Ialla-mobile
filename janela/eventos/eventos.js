import React, { useEffect, useState, useCallback, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  StyleSheet,
  Image,
} from "react-native";
import { Feather, MaterialCommunityIcons, Fontisto } from "@expo/vector-icons";
import estiloExplorar from "./eventos.style";
import FiltroEventosModal from "./FiltroEventosModal";
import { LogoPequena } from "../../componentes/ui/logo";
// import { BASE_URL } from "../../src/services/api"; // TODO(api): descomentar quando tiver rota de eventos

const UI_OPCOES = ["Eu vou", "Talvez", "Não vou", "Tenho interesse"];
const MAP_API_TO_UI = {
  vou: "Eu vou",
  interessado: "Talvez",
  nao_vou: "Não vou",
  tenho_interesse: "Tenho interesse",
};
const MAP_UI_TO_API = {
  "Eu vou": "vou",
  Talvez: "interessado",
  "Não vou": "nao_vou",
  "Tenho interesse": "tenho_interesse",
};

// ========================= MOCKS (offline) =========================
// TODO(api): substituir por chamadas reais quando integrar
const CATEGORIAS = ["Show", "Festa", "Teatro", "Stand-up", "Workshop", "Festival"];
const MODALIDADES = ["presencial", "online"];

// imagens mock (pode trocar por require("../../assets/alguma.jpg"))
const IMAGENS_MOCK = [
  { uri: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg" }, // show
  { uri: "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg" },   // festa
  { uri: "https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg" },   // teatro
  { uri: "https://images.pexels.com/photos/2747441/pexels-photo-2747441.jpeg" }, // stand-up
  { uri: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg" }, // workshop
  { uri: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg" }, // festival
];

function gerarMocksEventos({ q = "", filtros = {}, total = 18 }) {
  const itens = Array.from({ length: total }).map((_, i) => {
    const id = `ev_${i + 1}`;
    const cat = CATEGORIAS[i % CATEGORIAS.length];
    const modalidade = MODALIDADES[i % MODALIDADES.length];
    const preco = i % 5 === 0 ? 0 : 20 + ((i * 7) % 180); // alguns grátis
    const distanciaKm = 1 + ((i * 3) % 50);
    const imagem = IMAGENS_MOCK[i % IMAGENS_MOCK.length];

    return {
      id,
      titulo: `${cat} ${i + 1}`,
      categoria: cat,
      modalidade,
      preco,
      distanciaKm,
      dataISO: `2025-10-${String((i % 28) + 1).padStart(2, "0")}T20:00:00`,
      interesse:
        i % 6 === 0 ? "vou" : i % 6 === 1 ? "interessado" : i % 6 === 2 ? "nao_vou" : null,
      imagem, // <- aqui entra a imagem do mock
      origem: "mock",
    };
  });

  // filtros simples no mock
  let filtrados = itens;
  const termo = (q || "").trim().toLowerCase();
  if (termo) {
    filtrados = filtrados.filter(
      (ev) =>
        ev.titulo.toLowerCase().includes(termo) ||
        ev.categoria.toLowerCase().includes(termo)
    );
  }
  if (filtros?.categorias?.length) {
    const setCat = new Set(filtros.categorias);
    filtrados = filtrados.filter((ev) => setCat.has(ev.categoria));
  }
  if (filtros?.modalidade?.length) {
    const setMod = new Set(filtros.modalidade);
    filtrados = filtrados.filter((ev) => setMod.has(ev.modalidade));
  }
  if (filtros?.distanciaKm) {
    filtrados = filtrados.filter((ev) => ev.distanciaKm <= filtros.distanciaKm);
  }
  const min = filtros?.precoMin ? Number(filtros.precoMin) : null;
  const max = filtros?.precoMax ? Number(filtros.precoMax) : null;
  if (min != null && !Number.isNaN(min)) filtrados = filtrados.filter((ev) => ev.preco >= min);
  if (max != null && !Number.isNaN(max)) filtrados = filtrados.filter((ev) => ev.preco <= max);

  return filtrados;
}
// ==================================================================

export default function Eventos({ navigation }) {
  const [busca, setBusca] = useState("");
  const [lista, setLista] = useState([]);
  const [atualizando, setAtualizando] = useState(false);

  const [filtrosVisivel, setFiltrosVisivel] = useState(false);
  const [filtros, setFiltros] = useState({
    categorias: [],
    distanciaKm: 20,
    precoMin: "",
    precoMax: "",
    dataDe: "",
    dataAte: "",
    turno: [],
    modalidade: [],
  });

  const [menuAbertoId, setMenuAbertoId] = useState(null);
  const [respostasById, setRespostasById] = useState({});

  const carregar = useCallback(async () => {
    setAtualizando(true);
    try {
      // 1) eventos mock (offline)
      const eventosMock = gerarMocksEventos({ q: busca, filtros });

      // 2) TODO(api): buscar eventos reais da API e somar com os mocks
      // Exemplo de como deve funcionar:
      //
      // let eventosDaApi = [];
      // try {
      //   const resp = await fetch(`${BASE_URL}/eventos`);
      //   const json = await resp.json();
      //   eventosDaApi = json.map((ev) => ({
      //     ...ev,
      //     origem: "api",
      //     imagem: ev.imagem
      //       ? { uri: ev.imagem }
      //       : ev.imagemUrl
      //       ? { uri: ev.imagemUrl }
      //       : null,
      //   }));
      // } catch (e) {
      //   console.log("Erro ao buscar eventos da API", e);
      //   eventosDaApi = [];
      // }
      //
      // Por enquanto, sem API, fica vazio:
      const eventosDaApi = []; // TODO(api): substituir pelo código acima quando a rota existir

      // 3) junta: eventos da API + mocks (o evento novo da API "se soma" aos mocks)
      const listaFinal = [...eventosDaApi, ...eventosMock];

      setLista(listaFinal);
    } finally {
      setAtualizando(false);
    }
  }, [busca, filtros]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  useEffect(() => {
    const inicial = {};
    lista.forEach((ev) => {
      if (ev.interesse && MAP_API_TO_UI[ev.interesse]) {
        inicial[ev.id] = MAP_API_TO_UI[ev.interesse];
      }
    });
    if (Object.keys(inicial).length) {
      setRespostasById((prev) => ({ ...inicial, ...prev }));
    }
  }, [lista]);

  const corPorResposta = useMemo(
    () => ({
      "Eu vou": "#0F7",
      "Tenho interesse": "#07F",
      Talvez: "#F5A623",
      "Não vou": "#FF5A5A",
    }),
    []
  );

  const onSelecionarResposta = useCallback(async (id, valor) => {
    setRespostasById((prev) => ({ ...prev, [id]: valor }));
    setMenuAbertoId(null);

    // TODO(api): salvar interesse no backend
    // TODO(analytics): evento "interesse_evento_selecionado"
  }, []);

  const onResponder = useCallback((id) => {
    setMenuAbertoId((atual) => (atual === id ? null : id));
  }, []);

  const onCompartilhar = useCallback(async (id) => {
    // TODO(api): gerar link compartilhável do evento
    Alert.alert("Compartilhar", `Evento: ${id}`);
  }, []);

  const renderItem = ({ item }) => {
    const selecionada = respostasById[item.id];
    const corPonto = selecionada ? corPorResposta[selecionada] : null;

    return (
      <View style={estiloExplorar.card}>
        {item.imagem && (
          <View style={styles.thumbWrapper}>
            <Image source={item.imagem} style={styles.thumbImagem} />
            <View>
              <Text style={estiloExplorar.thumbTitulo} numberOfLines={2}>
                {item.titulo}
              </Text>
            </View>
            <TouchableOpacity
              style={estiloExplorar.thumbBtn}
              onPress={() => navigation.navigate("Confirmadas", 1)}
            >
              <MaterialCommunityIcons name="account-group-outline" size={18} color="#111" />
            </TouchableOpacity>
          </View>
        )}

        <View style={[estiloExplorar.acoesLinha, styles.areaAcoes]}>
          <View style={{ position: "relative" }}>
            <TouchableOpacity
              style={estiloExplorar.btnResp}
              onPress={() => onResponder(item.id)}
            >
              <Text style={estiloExplorar.btnRespTxt}>
                {selecionada ? `Resposta: ${selecionada}` : "Responder evento"}
              </Text>
              <Feather name="chevron-down" size={16} color="#111" />
            </TouchableOpacity>

            {corPonto && (
              <View style={styles.indicadorWrap}>
                <View style={[styles.indicador, { backgroundColor: corPonto }]} />
              </View>
            )}

            {menuAbertoId === item.id && (
              <View style={styles.menu}>
                {UI_OPCOES.map((op) => (
                  <TouchableOpacity key={op} onPress={() => onSelecionarResposta(item.id, op)}>
                    <Text style={styles.menuItem}>{op}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <TouchableOpacity
            style={estiloExplorar.btnIcon}
            onPress={() => onCompartilhar(item.id)}
          >
            <Feather name="share-2" size={16} color="#111" />
            <Text style={estiloExplorar.btnIconTxt}>Compartilhar</Text>
          </TouchableOpacity>
        </View>

        {/* TODO(ui): exibir chips com {item.categoria}, {item.modalidade}, preço e distância */}
      </View>
    );
  };

  return (
    <View style={estiloExplorar.container}>
      <LogoPequena />

      <View style={estiloExplorar.topo}>
        <TextInput
          style={estiloExplorar.inputBusca}
          placeholder="Pesquisar"
          placeholderTextColor="#9E9E9E"
          value={busca}
          onChangeText={setBusca}
          onSubmitEditing={carregar}
          // TODO(api): busca no backend com debounce
        />
        <View style={{ flexDirection: "row", gap: 15 }}>
          <TouchableOpacity
            style={estiloExplorar.topBtn}
            onPress={() => setFiltrosVisivel(true)}
          >
            <Feather name="sliders" size={16} color="#111" />
          </TouchableOpacity>
          <TouchableOpacity
            style={estiloExplorar.topBtn}
            onPress={() => navigation.navigate("Carteira")}
          >
            <Fontisto name="wallet" size={16} color="#111" />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={lista}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={estiloExplorar.lista}
        refreshing={atualizando}
        onScrollBeginDrag={() => setMenuAbertoId(null)}
        onRefresh={async () => {
          setAtualizando(true);
          await carregar();
          setAtualizando(false);
        }}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", paddingVertical: 24, color: "#666" }}>
            Nenhum evento encontrado nos mocks.
          </Text>
        }
      />

      <FiltroEventosModal
        visivel={filtrosVisivel}
        valoresIniciais={filtros}
        onFechar={() => setFiltrosVisivel(false)}
        onAplicar={(f) => {
          setFiltros(f);
          setFiltrosVisivel(false);
          // TODO(api): recarregar eventos com filtros aplicados
          carregar();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  areaAcoes: { position: "relative" },
  indicadorWrap: { position: "absolute", right: 12, top: 13 },
  indicador: { width: 8, height: 8, borderRadius: 8 },
  menu: {
    position: "absolute",
    left: 8,
    top: -100,
    width: 160,
    backgroundColor: "#FFF",
    zIndex: 20,
    borderColor: "#000",
    borderWidth: 0.25,
    borderRadius: 8,
    overflow: "hidden",
    elevation: 3,
  },
  menuItem: {
    textAlign: "center",
    paddingVertical: 8,
    borderColor: "#E5E7EB",
    borderBottomWidth: 0.8,
    color: "#111",
  },
  thumbWrapper: {
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 8,
  },
  thumbImagem: {
    width: "100%",
    height: 140,
    objectFit: "cover",
    position: "relative"
  },
});

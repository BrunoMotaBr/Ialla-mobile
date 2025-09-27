import React, { useEffect, useState, useCallback, useMemo } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert, StyleSheet } from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import estiloExplorar from "./eventos.style";
import estilosCompartilhados from "../../estilo/estilosCompartilhados";
import FiltroEventosModal from "./FiltroEventosModal";

const UI_OPCOES = ["Eu vou", "Talvez", "Não vou"];
const MAP_API_TO_UI = { vou: "Eu vou", interessado: "Talvez", nao_vou: "Não vou" };
const MAP_UI_TO_API = { "Eu vou": "vou", "Talvez": "interessado", "Não vou": "nao_vou" };

export default function Eventos() {
  const [busca, setBusca] = useState("");
  const [lista, setLista] = useState([]);
  const [atualizando, setAtualizando] = useState(false);

  const [filtrosVisivel, setFiltrosVisivel] = useState(false);
  const [filtros, setFiltros] = useState({
    categorias: [], distanciaKm: 20, precoMin: "", precoMax: "",
    dataDe: "", dataAte: "", turno: [], modalidade: [],
  });

  const [menuAbertoId, setMenuAbertoId] = useState(null);
  const [respostasById, setRespostasById] = useState({});

  const carregar = useCallback(async () => {
    // TODO(api): buscar eventos da API com paginação e filtros
    setLista([]);
  }, [busca, filtros]);

  useEffect(() => { carregar(); }, [carregar]);

  useEffect(() => {
    const inicial = {};
    lista.forEach((ev) => {
      if (ev.interesse && MAP_API_TO_UI[ev.interesse]) {
        inicial[ev.id] = MAP_API_TO_UI[ev.interesse];
      }
    });
    if (Object.keys(inicial).length) setRespostasById((prev) => ({ ...inicial, ...prev }));
  }, [lista]);

  const corPorResposta = useMemo(() => ({
    "Eu vou": "#0F7",
    "Talvez": "#F5A623",
    "Não vou": "#FF5A5A",
  }), []);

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
        <View style={estiloExplorar.thumb}>
          <Text style={estiloExplorar.thumbTitulo}>{item.titulo}</Text>
          <TouchableOpacity style={estiloExplorar.thumbBtn} onPress={() => Alert.alert("Ações do evento")}>
            <MaterialCommunityIcons name="dots-horizontal" size={18} color="#111" />
          </TouchableOpacity>
        </View>

        <View style={[estiloExplorar.acoesLinha, styles.areaAcoes]}>
          <View style={{ position: "relative" }}>
            <TouchableOpacity style={estiloExplorar.btnResp} onPress={() => onResponder(item.id)}>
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

          <TouchableOpacity style={estiloExplorar.btnIcon} onPress={() => onCompartilhar(item.id)}>
            <Feather name="share-2" size={16} color="#111" />
            <Text style={estiloExplorar.btnIconTxt}>Compartilhar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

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
          onSubmitEditing={carregar}
        />
        <TouchableOpacity style={estiloExplorar.topBtn} onPress={() => setFiltrosVisivel(true)}>
          <Feather name="sliders" size={16} color="#111" />
        </TouchableOpacity>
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
});

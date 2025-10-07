import React, { useEffect, useMemo, useState, useCallback } from "react";
import { View, Text, TouchableOpacity, TextInput, FlatList, Image, ActivityIndicator, StyleSheet } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { LogoPequena } from "../../componentes/ui/logo";


// ========================= MOCKS (offline) =========================
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));
const STATUS = ["Confirmado", "Não vou", "Talvez", "Confirmado", "Confirmado", "Confirmado"];
function gerarMocksConfirmados(idEvento = "ev_1", total = 16) {
  return Array.from({ length: total }).map((_, i) => ({
    id: `${idEvento}_u_${i + 1}`,
    nome: "Helena",
    status: STATUS[i % STATUS.length],
    avatarUrl: null,
  }));
}
// ==================================================================

// remove acentos + caixa baixa
const norm = (s = "") =>
  s
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export default function Confirmadas() {
  const navigation = useNavigation();
  const { params } = useRoute();
  const { idEvento } = params || {};

  const [busca, setBusca] = useState("");
  const [buscaDebounced, setBuscaDebounced] = useState("");
  const [lista, setLista] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // debounce 250ms
  useEffect(() => {
    const t = setTimeout(() => setBuscaDebounced(busca), 250);
    return () => clearTimeout(t);
  }, [busca]);

  useEffect(() => {
    let ativo = true;
    (async () => {
      setCarregando(true);
      try {
        await delay();
        const dados = gerarMocksConfirmados(idEvento || "ev_1");
        if (ativo) setLista(dados);
      } finally {
        if (ativo) setCarregando(false);
      }
    })();
    return () => { ativo = false; };
  }, [idEvento]);

  const voltar = useCallback(() => navigation.goBack(), [navigation]);

  const dadosFiltrados = useMemo(() => {
    const termo = norm(buscaDebounced);
    if (!termo) return lista;

    return lista.filter((i) => {
      const n = norm(i?.nome || "");
      const st = norm(i?.status || "");
      return n.includes(termo) || st.includes(termo);
    });
  }, [lista, buscaDebounced]);

  const getBadgeStyle = (status) => {
    switch (status) {
      case "Confirmado":
        return [estilo.badge, { backgroundColor: "#E8FBEA" }, estilo.badgeVerdeTxt];
      case "Talvez":
        return [estilo.badge, { backgroundColor: "#FFF8D6" }, estilo.badgeAmareloTxt];
      case "Não vou":
        return [estilo.badge, { backgroundColor: "#FFE1E1" }, estilo.badgeVermelhoTxt];
      default:
        return [estilo.badge, estilo.badgeNeutroTxt];
    }
  };

  const renderItem = useCallback(({ item }) => {
    const [badgeWrap, badgeTxtStyle] = getBadgeStyle(item?.status || "");
    return (
      <View style={estilo.item}>
        {item.avatarUrl ? (
          <Image source={{ uri: item.avatarUrl }} style={estilo.avatar} />
        ) : (
          <View style={[estilo.avatar, estilo.avatarVazio]} />
        )}

        <View style={estilo.colCentro}>
          <Text style={estilo.nome}>{item?.nome || ""}</Text>
        </View>

        <View style={badgeWrap}>
          <Text style={[estilo.badgeTxt, badgeTxtStyle]}>{item?.status || ""}</Text>
        </View>
      </View>
    );
  }, []);

  return (
    <View style={estilo.tela}>
      <View style={estilo.topo}>
        <TouchableOpacity onPress={voltar} style={estilo.botaoIcone}>
          <Feather name="arrow-left" size={22} color="#111" />
        </TouchableOpacity>
        <LogoPequena/>
        <View style={{ width: 22 }} />
      </View>

      <View style={estilo.buscaBox}>
        <Feather name="search" size={16} color="#9E9E9E" style={estilo.iconeBusca} />
        <TextInput
          value={busca}
          onChangeText={setBusca}
          placeholder="Pesquisar"
          placeholderTextColor="#9E9E9E"
          style={estilo.entrada}
          returnKeyType="search"
        />
        {!!busca && (
          <TouchableOpacity onPress={() => setBusca("")} style={estilo.btnClear}>
            <Feather name="x" size={16} color="#9E9E9E" />
          </TouchableOpacity>
        )}
      </View>

      {carregando ? (
        <ActivityIndicator style={{ marginTop: 24 }} />
      ) : (
        <FlatList
          data={dadosFiltrados}
          keyExtractor={(item, idx) => String(item?.id || idx)}
          renderItem={renderItem}
          contentContainerStyle={estilo.listaConteudo}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={estilo.sep} />}
          ListEmptyComponent={
            <View style={estilo.vazioBox}>
              <Text style={estilo.vazioTxt}>Nenhum convidado para exibir.</Text>
            </View>
          }
          keyboardShouldPersistTaps="handled"
        />
      )}
    </View>
  );
}

const estilo = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#FFFFFF" },

  topo: {
    paddingTop: 8,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  botaoIcone: { padding: 6, marginTop: 15 },
  tituloApp: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111",
  },

  buscaBox: {
    paddingHorizontal: 16,
    marginBottom: 8,
    position: "relative",
  },
  entrada: {
    height: 36,
    borderRadius: 8,
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 32, 
    color: "#111",
  },
  iconeBusca: { position: "absolute", left: 26, top: 10 },
  btnClear: { position: "absolute", right: 26, top: 8, padding: 4 },

  listaConteudo: { paddingVertical: 8 },

  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  sep: { height: 6 },

  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  avatarVazio: { backgroundColor: "#E5E7EB" },

  colCentro: { flex: 1, justifyContent: "center" },
  nome: { fontSize: 14, color: "#111", fontWeight: "500" },

  badge: {
    paddingHorizontal: 10,
    height: 22,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeTxt: { fontSize: 12, fontWeight: "600" },
  badgeVerdeTxt: { color: "#2E7D32" },
  badgeAmareloTxt: { color: "#8a6d00" },
  badgeVermelhoTxt: { color: "#B00020" },
  badgeNeutroTxt: { color: "#374151" },

  vazioBox: { padding: 24, alignItems: "center" },
  vazioTxt: { color: "#6B7280" },
});

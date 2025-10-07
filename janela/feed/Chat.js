import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import estilo from "./chat.style";
// REMOVIDO: import io from "socket.io-client"; // TODO(realtime): reativar quando integrar websockets
// REMOVIDO: const API_URL = "https://ialla-api.onrender.com"; // TODO(api): mover para env/config
import { useAuth } from "../../context/AuthContext";

export default function Chat({ route, navigation }) {
  const { salaId, titulo, tipo } = route.params || {};
  const [carregando, setCarregando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [mensagens, setMensagens] = useState([]);
  const [texto, setTexto] = useState("");
  const [paginando, setPaginando] = useState(false);
  const ultimoCarregadoRef = useRef(null);
  const { usuario } = useAuth();

  const usuarioLogado = useMemo(
    () => ({ id: usuario?.id || "me", nome: usuario?.nome || "Você" }),
    [usuario]
  );

  // TODO(api): carregar histórico do backend
  const carregarHistorico = useCallback(async (antesDe = null) => {
    try {
      // Exemplo quando integrar:
      // const url = new URL(`${API_URL}/chat/${encodeURIComponent(salaId)}/historico`);
      // if (antesDe) url.searchParams.set("antesDe", antesDe);
      // const resp = await fetch(url.toString());
      // const data = await resp.json();

      // Modo offline: mock simples
      const data = !antesDe
        ? [
            { id: "m1", salaId, usuarioLogadoId: "u2", usuarioLogadoNome: "Alex", conteudo: "Bem-vindo ao chat!", criadoEm: new Date(Date.now() - 600000).toISOString() },
            { id: "m2", salaId, usuarioLogadoId: "u3", usuarioLogadoNome: "Pat", conteudo: "Bora combinar?", criadoEm: new Date(Date.now() - 300000).toISOString() },
          ]
        : [];

      const blocoAsc = [...data].reverse().map(normalizarMensagem);
      setMensagens((ant) => (antesDe ? [...blocoAsc, ...ant] : blocoAsc));

      if (data.length > 0) {
        ultimoCarregadoRef.current = data[data.length - 1].criadoEm || data[data.length - 1].criado_em;
      }
    } finally {
      setCarregando(false);
      setPaginando(false);
    }
  }, [salaId]);

  useEffect(() => {
    carregarHistorico();
    navigation?.setOptions?.({ title: titulo || (tipo === "grupo" ? "Grupo" : "Chat") });
  }, [carregarHistorico, navigation, titulo, tipo]);

  // TODO(realtime): enviar via websocket (io.emit) ou POST no backend
  const enviar = useCallback(() => {
    const conteudo = (texto || "").trim();
    if (!conteudo) return;
    setEnviando(true);
    try {
      const nova = normalizarMensagem({
        id: `tmp-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        salaId,
        usuarioLogadoId: usuarioLogado.id,
        usuarioLogadoNome: usuarioLogado.nome,
        conteudo,
        criadoEm: new Date().toISOString(),
      });
      // Em UI invertida, a lista renderiza [...mensagens].reverse(); então adicionamos ao final:
      setMensagens((ant) => [...ant, nova]);
      setTexto("");
      // TODO(realtime/api): confirmar envio e reconciliar id/horário do servidor
    } finally {
      setEnviando(false);
    }
  }, [texto, salaId, usuarioLogado]);

  const onEndReachedTop = useCallback(async () => {
    if (paginando || carregando || !ultimoCarregadoRef.current) return;
    setPaginando(true);
    await carregarHistorico(ultimoCarregadoRef.current);
  }, [paginando, carregando, carregarHistorico]);

  const renderItem = ({ item }) => {
    const minha = item.usuarioLogadoId === usuarioLogado.id;
    return (
      <View style={[estilo.linha, minha ? estilo.linhaDireita : estilo.linhaEsquerda]}>
        {!minha && <Text style={estilo.nome}>{item.usuarioLogadoNome}</Text>}
        <View style={[estilo.bolha, minha ? estilo.bolhaMinha : estilo.bolhaOutra]}>
          <Text style={estilo.texto}>{item.conteudo}</Text>
          <Text style={estilo.hora}>{formatarHora(item.criadoEm)}</Text>
        </View>
      </View>
    );
  };

  if (carregando) {
    return (
      <View style={estilo.centro}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8 }}>Carregando…</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#FFF" }}>
      <View
        style={{
          marginTop: 40,
          height: 56,
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 12,
          borderBottomWidth: 1,
          borderBottomColor: "#eee",
          backgroundColor: "#FFF",
        }}
      >
        <TouchableOpacity onPress={() => navigation?.goBack?.()} style={{ padding: 4, marginRight: 6 }}>
          <Feather name="chevron-left" size={28} />
        </TouchableOpacity>
        <Text numberOfLines={1} style={{ fontSize: 16, fontWeight: "700", color: "#111", flexShrink: 1 }}>
          {titulo || (tipo === "grupo" ? "Grupo" : "Chat")}
        </Text>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <FlatList
          data={[...mensagens].reverse()}
          keyExtractor={(m) => m.id}
          renderItem={renderItem}
          contentContainerStyle={estilo.lista}
          onEndReachedThreshold={0.1}
          onEndReached={onEndReachedTop}
          inverted
          ListFooterComponent={paginando ? <ActivityIndicator style={{ marginVertical: 8 }} /> : null}
        />

        <View style={estilo.caixaEnvio}>
          <TextInput
            style={estilo.input}
            placeholder="Escreva uma mensagem…"
            placeholderTextColor="#9E9E9E"
            value={texto}
            onChangeText={setTexto}
            multiline
          />
          <TouchableOpacity onPress={enviar} disabled={enviando || !texto.trim()} style={estilo.botaoEnviar}>
            {enviando ? <ActivityIndicator /> : <Feather name="send" size={20} color="#FFF" />}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

function normalizarMensagem(m) {
  return {
    id: m.id,
    salaId: m.salaId || m.sala_id,
    usuarioLogadoId: m.usuarioLogadoId || m.usuarioLogado_id,
    usuarioLogadoNome: m.usuarioLogadoNome || m.usuarioLogado_nome,
    conteudo: m.conteudo,
    criadoEm: m.criadoEm || m.criado_em,
  };
}

function pad2(n) {
  return n < 10 ? `0${n}` : `${n}`;
}
function formatarHora(iso) {
  try {
    const d = new Date(iso);
    return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  } catch {
    return "";
  }
}

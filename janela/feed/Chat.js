import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import estilo from "./chat.style";
import io from "socket.io-client";
import { useAuth } from "../../context/AuthContext";


const API_URL = "http://192.168.15.152:3000"; // ✅ Corrigido (http, com //)

export default function Chat({ route, navigation }) {
  const { salaId, titulo, tipo } = route.params || {};
  const [carregando, setCarregando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [mensagens, setMensagens] = useState([]);
  const [texto, setTexto] = useState("");
  const [paginando, setPaginando] = useState(false);
  const ioRef = useRef(null);
  const ultimoCarregadoRef = useRef(null);
  const {usuario} = useAuth();

  const usuarioLogado = useMemo(() => ({ id: usuario?.id, nome: usuario?.nome }), []);

  useEffect(() => {
    const sock = io(API_URL, {
      transports: ["websocket"],
    });
    ioRef.current = sock;

    sock.on("connect", () => {
      console.log("✅ Socket conectado");
      sock.emit("entrar_sala", { salaId });
    });

    sock.on("connect_error", (err) => {
      console.log("❌ Erro de conexão:", err.message);
    });

    sock.on("mensagem_nova", (msg) => {
      console.log("📥 Recebida:", msg);
      setMensagens((ant) => {
        if (ant.some((m) => m.id === msg.id)) return ant;
        return [...ant, normalizarMensagem(msg)];
      });
    });

    return () => {
      sock.disconnect();
      ioRef.current = null;
    };
  }, [salaId]);

  const carregarHistorico = useCallback(async (antesDe = null) => {
    try {
      const url = new URL(`${API_URL}/chat/${encodeURIComponent(salaId)}/historico`);
      if (antesDe) url.searchParams.set("antesDe", antesDe);
      const resp = await fetch(url.toString());
      const data = await resp.json();

      const blocoAsc = [...data].reverse().map(normalizarMensagem);
      setMensagens((ant) => {
        if (antesDe) return [...blocoAsc, ...ant];
        return blocoAsc;
      });

      if (data.length > 0) {
        ultimoCarregadoRef.current = data[data.length - 1].criado_em;
      }
    } catch (e) {
      console.log("❌ Erro ao carregar histórico:", e.message);
    } finally {
      setCarregando(false);
      setPaginando(false);
    }
  }, [salaId]);

  useEffect(() => {
    carregarHistorico();
    navigation?.setOptions?.({ title: titulo || (tipo === "grupo" ? "Grupo" : "Chat") });
  }, [carregarHistorico, navigation, titulo, tipo]);

  const enviar = useCallback(async () => {
    const conteudo = (texto || "").trim();
    if (!conteudo) return;
    setEnviando(true);
    try {
      const dados = {
        salaId,
        usuarioLogadoId: usuarioLogado.id,
        usuarioLogadoNome: usuarioLogado.nome,
        conteudo,
      };
      console.log("✉️ Enviando:", dados);
      ioRef.current?.emit("enviar_mensagem", dados);
      setTexto("");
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
      <View style={{ marginTop: 40, height: 56, flexDirection: "row", alignItems: "center", paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: "#eee", backgroundColor: "#FFF" }}>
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

function pad2(n) { return n < 10 ? `0${n}` : `${n}`; }
function formatarHora(iso) {
  try {
    const d = new Date(iso);
    return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  } catch {
    return "";
  }
}

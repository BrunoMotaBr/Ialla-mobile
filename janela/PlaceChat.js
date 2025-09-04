import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import styles from "../estilo/style";
import { chat } from "../lib/realtime/chatClient"; // cliente local (stub)

// Componente principal da tela
export default function PlaceChat({ route, navigation }) {
  // Parâmetros recebidos ao navegar para esta tela
  const { roomId, titulo } = route.params || {};

  // Estado local das mensagens e do input
  const [mensagens, setMensagens] = useState([]);
  const [texto, setTexto] = useState("");

  // Referência para a FlatList (pra rolar pro topo ao enviar)
  const flatRef = useRef(null);

  // Efeito: entrar na sala ao montar, sair ao desmontar
  useEffect(() => {
    // Define o título da AppBar
    navigation?.setOptions?.({ title: titulo || "Chat" });

    // Entra na sala (apenas marca localmente no stub)
    chat.join(roomId);

    // Handler de nova mensagem: empilha no topo (lista invertida)
    const onMsg = (m) => {
      if (m.roomId !== roomId) return;
      setMensagens((prev) => [m, ...prev]);
    };

    // Escuta eventos gerados pelo chatClient
    chat.on(`msg:${roomId}`, onMsg);

    // Cleanup: remove listener e sai da sala
    return () => {
      chat.off(`msg:${roomId}`, onMsg);
      chat.leave(roomId);
    };
  }, [roomId, titulo, navigation]);

  // Enviar mensagem (otimista)
  const enviar = useCallback(() => {
    const t = (texto || "").trim();
    if (!t) return;

    // TODO: quando houver moderação no cliente, aplicar aqui (mas servidor é a fonte da verdade)
    chat.send(roomId, t); // no stub: emite local e simula "eco" do servidor

    setTexto("");
    // rola para o topo (como a lista é invertida, topo = últimas mensagens)
    flatRef.current?.scrollToOffset({ offset: 0, animated: true });
  }, [texto, roomId]);

  // Render de cada bolha de mensagem
  const renderItem = ({ item }) => {
    const souEu = item.userId === chat.usuarioAtual.id;
    return (
      <View style={[styles.bubble, souEu ? styles.bubbleMeu : styles.bubbleOutro]}>
        <Text style={styles.txt}>{item.texto}</Text>
        <Text style={styles.hora}>
          {new Date(item.criadoEm).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
    >
      {/* Lista de mensagens (invertida: mais recentes no topo) */}
      <FlatList
        ref={flatRef}
        data={mensagens}
        keyExtractor={(it) => it.id}
        renderItem={renderItem}
        inverted
        contentContainerStyle={styles.lista}
        keyboardShouldPersistTaps="handled"
      />

      {/* Barra de entrada de mensagem */}
      <View style={styles.inputBar}>
        <TextInput
          value={texto}
          onChangeText={setTexto}
          placeholder="Escreva uma mensagem…"
          style={styles.inputChat}
          onSubmitEditing={enviar}
          returnKeyType="send"
        />
        <TouchableOpacity onPress={enviar} style={styles.btn}>
          <Text style={styles.btnTxt}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

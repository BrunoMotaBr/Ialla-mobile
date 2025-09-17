import React, { useEffect, useState, useCallback, useMemo } from "react";
import { View, Text, TouchableOpacity, TextInput, FlatList, RefreshControl, Alert } from "react-native";
import { Feather, Entypo, Ionicons } from "@expo/vector-icons";
import estilo from "./feed.style";
import estilosCompartilhados from "../../estilo/estilosCompartilhados";

// TODO(api): GET /conversas?query=
const MOCK = [
  // tipo: "pessoa" | "grupo"
  { id: "c1", tipo: "grupo",  salaId: "evento:e123", nome: "Festa do Morango", avatar: null, tempo: "Agora", mensagem: "Evento começou" },
  { id: "c2", tipo: "pessoa", salaId: "dm:u456",     nome: "Helena",           avatar: null, tempo: "1h",   mensagem: "Oi, tudo bem?" },
  { id: "c3", tipo: "pessoa", salaId: "dm:u789",     nome: "Carlos",           avatar: null, tempo: "2h",   mensagem: "Chega que horas?" },
];

export default function ListaDeChat({ navigation }) {
  const [lista, setLista] = useState(MOCK);
  const [atualizando, setAtualizando] = useState(false);
  const [menuAbertoId, setMenuAbertoId] = useState(null);
  const [busca, setBusca] = useState("");

  const abrirMenuChat = (chatId) => setMenuAbertoId((atual) => (atual === chatId ? null : chatId));

  const recarregar = useCallback(async () => {
    setAtualizando(true);
    // TODO(api): GET /conversas?query=${busca}
    setLista(MOCK);
    setAtualizando(false);
  }, [busca]);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  const acaoConversa = (tipo, chat) => {
    // TODO(api): POST /conversas/:id/acao  { tipo }
    Alert.alert(tipo, `Conversa: ${chat.nome}`);
    setMenuAbertoId(null);
  };

  const irParaChat = (item) => {
    navigation?.navigate?.("Chat", {
      id: item.id,                  // id interno da conversa
      salaId: item.salaId,          // ex.: "evento:e123" ou "dm:u456"
      tipo: item.tipo,              // "grupo" | "pessoa"
      titulo: item.nome,            // header do chat
      // TODO(api): carregar participantes, foto, etc. na tela de chat
    });
  };

  const listaFiltrada = useMemo(() => {
    const q = (busca || "").trim().toLowerCase();
    if (!q) return lista;
    return lista.filter((c) => c.nome.toLowerCase().includes(q) || (c.mensagem || "").toLowerCase().includes(q));
  }, [lista, busca]);

  const renderItem = ({ item }) => (
    <View style={estilo.listaChatChat}>
      <View style={estilo.chatConversa}>
        {item.tipo === "grupo" ? (
          <Ionicons name="people" size={18} color="#111" />
        ) : (
          <Ionicons name="person" size={18} color="#111" />
        )}
      </View>

      <TouchableOpacity style={{ flex: 1 }} onPress={() => irParaChat(item)} activeOpacity={0.8}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={{ fontWeight: "700", fontSize: 14, color: "#111" }}>{item.nome}</Text>
          <Text style={{ marginLeft: 8, fontSize: 12, color: "#6B7280" }}>{item.tempo}</Text>
          {item.tipo === "grupo" && (
            <View style={{ marginLeft: 8, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8, backgroundColor: "#e5e5e5" }}>
              <Text style={{ fontSize: 10, color: "#1c1c1c" }}>Grupo</Text>
            </View>
          )}
        </View>
        <Text style={{ color: "#4B5563", fontSize: 13 }} numberOfLines={1}>
          {item.mensagem}
        </Text>
      </TouchableOpacity>

      <View>
        <TouchableOpacity onPress={() => abrirMenuChat(item.id)}>
          <Entypo name="dots-three-horizontal" size={18} color="#000" />
        </TouchableOpacity>

        {menuAbertoId === item.id && (
          <View style={estilo.menuAcoesPost}>
            <TouchableOpacity style={estilosCompartilhados.botoesAcoesPosts} onPress={() => acaoConversa("Silenciar conversa", item)}>
              <Text style={estilosCompartilhados.textoAcoesPosts}>Silenciar conversa</Text>
            </TouchableOpacity>

            <TouchableOpacity style={estilosCompartilhados.botoesAcoesPosts} onPress={() => acaoConversa("Arquivar conversa", item)}>
              <Text style={estilosCompartilhados.textoAcoesPosts}>Arquivar conversa</Text>
            </TouchableOpacity>

            <TouchableOpacity style={estilosCompartilhados.botoesAcoesPosts} onPress={() => acaoConversa("Denunciar", item)}>
              <Text style={estilosCompartilhados.textoAcoesPosts}>Denunciar</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#FFF" }}>
      <Text style={estilosCompartilhados.tituloIALLA}>IALLA</Text>

      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 16 }}>
        <TouchableOpacity onPress={() => navigation?.goBack?.()}>
          <Feather name="chevron-left" size={32} color="#000" />
        </TouchableOpacity>
        <TextInput
          style={[estilosCompartilhados.barraPesquisa, { flex: 1, marginLeft: 12 }]}
          placeholder="Pesquisar"
          placeholderTextColor="#9E9E9E"
          value={busca}
          onChangeText={setBusca}
          onSubmitEditing={recarregar} // TODO(api): acionar busca server-side
          returnKeyType="search"
        />
      </View>

      <FlatList
        data={listaFiltrada}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingTop: 8 }}
        refreshControl={<RefreshControl refreshing={atualizando} onRefresh={recarregar} />}
      />
    </View>
  );
}

// screens/ListaDeChat.js
import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  RefreshControl,
  Alert,
} from "react-native";
import { Feather, Entypo } from "@expo/vector-icons";
import estilo from "./feed.style";
import estilosCompartilhados from "../../estilo/estilosCompartilhados";

/* =============== MOCK (remover depois) =============== */
// TODO(api): substituir por GET /conversas
const MOCK = [
  { id: "c1", nome: "Festa do morango", avatar: null, tempo: "Agora", mensagem: "Evento começou" },
  { id: "c2", nome: "Helena", avatar: null, tempo: "1h", mensagem: "Oi, tudo bem?" },
  { id: "c3", nome: "Helena", avatar: null, tempo: "1h", mensagem: "Oi, tudo bem?" },
  { id: "c4", nome: "Helena", avatar: null, tempo: "1h", mensagem: "Oi, tudo bem?" },
  { id: "c5", nome: "Helena", avatar: null, tempo: "1h", mensagem: "Oi, tudo bem?" },
];

export default function ListaDeChat({ navigation }) {
  const [lista, setLista] = useState(MOCK);
  const [atualizando, setAtualizando] = useState(false);
  const [menuAbertoId, setMenuAbertoId] = useState(null);

  const abrirMenuChat = (chatId) => {
    setMenuAbertoId((atual) => (atual === chatId ? null : chatId));
  };

  const recarregar = useCallback(async () => {
    setAtualizando(true);
    // TODO(api): GET /conversas?query=
    setLista(MOCK);
    setAtualizando(false);
  }, []);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  // TODO(api): ações de conversa (silenciar/arquivar/denunciar)
  const acaoConversa = (tipo, chat) => {
    Alert.alert(tipo, `Conversa: ${chat.nome}`);
    setMenuAbertoId(null);
  };

  const renderItem = ({ item }) => (
    <View style={estilo.listaChatChat}>
      {/* Avatar placeholder */}
      <View style={estilo.chatConversa} />

      {/* Conteúdo */}
      <TouchableOpacity
        style={{ flex: 1 }}
        onPress={() => navigation?.navigate?.("Chat", { id: item.id })} // TODO(api/nav)
        activeOpacity={0.8}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={{ fontWeight: "700", fontSize: 14, color: "#111" }}>{item.nome}</Text>
          <Text style={{ marginLeft: 8, fontSize: 12, color: "#6B7280" }}>{item.tempo}</Text>
        </View>
        <Text style={{ color: "#4B5563", fontSize: 13 }}>{item.mensagem}</Text>
      </TouchableOpacity>

      {/* Menu ... */}
      <View>
        <TouchableOpacity onPress={() => abrirMenuChat(item.id)}>
          <Entypo name="dots-three-horizontal" size={18} color="#000" />
        </TouchableOpacity>

        {menuAbertoId === item.id && (
          <View style={estilo.menuAcoesPost}>
            <TouchableOpacity
              style={estilosCompartilhados.botoesAcoesPosts}
              onPress={() => acaoConversa("Silenciar conversa", item)} // TODO(api)
            >
              <Text style={estilosCompartilhados.textoAcoesPosts}>Silenciar conversa</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilosCompartilhados.botoesAcoesPosts}
              onPress={() => acaoConversa("Arquivar conversa", item)} // TODO(api)
            >
              <Text style={estilosCompartilhados.textoAcoesPosts}>Arquivar conversa</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilosCompartilhados.botoesAcoesPosts}
              onPress={() => acaoConversa("Denunciar", item)} // TODO(api)
            >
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

      {/* Topo: voltar + busca */}
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 16 }}>
        <TouchableOpacity onPress={() => navigation?.goBack?.()}>
          <Feather name="chevron-left" size={32} color="#000" />
        </TouchableOpacity>
        <TextInput
          style={[estilosCompartilhados.barraPesquisa, { flex: 1, marginLeft: 12 }]}
          placeholder="Pesquisar"
          placeholderTextColor="#9E9E9E"
          // TODO(api): disparar busca ao enviar
        />
      </View>

      {/* Lista de conversas */}
      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingTop: 8 }}
        refreshControl={<RefreshControl refreshing={atualizando} onRefresh={recarregar} />}
      />
    </View>
  );
}

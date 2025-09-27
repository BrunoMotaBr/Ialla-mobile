import React from "react";
import { ScrollView, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function DebugNavigator({ navigation }) {
  const rotas = [
    { nome: "Configuracoes" },
    { nome: "AltEmail" },
    { nome: "AltSenha" },
    { nome: "AltGenero" },
    { nome: "AltDataNascimento" },
    { nome: "Bloqueados" },
    { nome: "ExcluirConta" },
    { nome: "AntesDePartir" },
    { nome: "FaleConosco" },
    { nome: "DadosPessoais" },
    { nome: "Explorar" },
    { nome: "DetalheDoEvento", params: { idEvento: "evento123", idOrigem: "debug" } },
    { nome: "Confirmadas", params: { idEvento: "evento123", idOrigem: "debug" } },
    { nome: "Cardapio", params: { idEvento: "evento123" } },
    { nome: "Stories" },
    { nome: "ListaDeChat" },
    { nome: "Chat", params: { id: "chat-001", salaId: "dm:u456", tipo: "pessoa", titulo: "Helena" } },
    { nome: "Notificacoes" },
    { nome: "EditarPerfil" },
    { nome: "QRCode", params: { idEvento: "evento123", usuarioNome: "DebugUser", evento: { id: "evento123", titulo: "Debug Evento", local: "Local X", dataTexto: "01/01/2026, 20h" } } },
    { nome: "NovoStory" },
  ];

  const go = (nome, params) => navigation.navigate(nome, params);

  return (
    <ScrollView contentContainerStyle={estilos.container}>
      <Text style={estilos.titulo}>🧪 Navegação Debug</Text>
      {rotas.map(({ nome, label, params }, i) => (
        <TouchableOpacity
          key={`${nome}-${label || i}`}
          style={estilos.botao}
          onPress={() => go(nome, params)}
        >
          <Text style={estilos.texto}>{label || nome}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: { padding: 20, alignItems: "center" },
  titulo: { fontSize: 18, fontWeight: "bold", marginBottom: 20 },
  botao: {
    backgroundColor: "#111",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 12,
    width: "100%",
    alignItems: "center",
  },
  texto: { color: "#fff", fontSize: 16 },
});

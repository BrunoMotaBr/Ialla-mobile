// screens/Storys.js
import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function Storys({ route, navigation }) {
  const { usuario } = route.params;

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.fechar}>
        <Text style={styles.fecharTexto}>✕</Text>
      </TouchableOpacity>

      <Image source={{ uri: usuario.avatar }} style={styles.avatar} />
      <Text style={styles.nome}>{usuario.nome}</Text>

      {/* renderizar os stories depois */}
      <Text style={styles.aviso}>Aqui vão os stories desse usuário...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  fechar: {
    position: "absolute",
    top: 40,
    right: 20,
    zIndex: 1,
  },
  fecharTexto: {
    fontSize: 28,
    color: "#FFF",
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 12,
  },
  nome: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FFF",
  },
  aviso: {
    marginTop: 20,
    color: "#BBB",
    fontSize: 14,
  },
});

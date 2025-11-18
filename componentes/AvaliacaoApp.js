import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function AvaliacaoApp({ visivel, onFechar, onEnviar }) {
  const [nota, setNota] = useState(0);

  function selecionarEstrela(valor) {
    setNota(valor);
  }

  function handleEnviar() {
    if (onEnviar) {
      onEnviar(nota); 
    }
    setNota(0);
  }

  function handlePular() {
    if (onFechar) onFechar();
    setNota(0);
  }

  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <View style={estilos.overlay}>
        <Pressable style={estilos.overlay} onPress={handlePular} />

        <View style={estilos.caixa}>
          <Text style={estilos.titulo}>
            Gostou do nosso app? Conte pra gente!
          </Text>

          <Text style={estilos.texto}>
            Sua opinião é muito importante para nós!{"\n"}
            Avalie sua experiência e nos ajude a melhorar cada vez mais.
          </Text>

          {/* Estrelas */}
          <View style={estilos.linhaEstrelas}>
            {[1, 2, 3, 4, 5].map((valor) => (
              <TouchableOpacity
                key={valor}
                onPress={() => selecionarEstrela(valor)}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name={valor <= nota ? "star" : "star-outline"}
                  size={28}
                  color="#FFB800"
                  style={{ marginHorizontal: 4 }}
                />
              </TouchableOpacity>
            ))}
          </View>

          {/* Botões */}
          <View style={estilos.linhaBotoes}>
            <TouchableOpacity style={estilos.botaoSec} onPress={handlePular}>
              <Text style={estilos.botaoSecTxt}>Pular</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[estilos.botaoPrim, nota === 0 && { opacity: 0.5 }]}
              onPress={handleEnviar}
              disabled={nota === 0}
            >
              <Text style={estilos.botaoPrimTxt}>Enviar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const estilos = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },
  caixa: {
    width: "88%",
    backgroundColor: "#FFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    elevation: 4,
  },
  titulo: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
    marginBottom: 8,
  },
  texto: {
    fontSize: 13,
    color: "#444",
    marginBottom: 16,
  },
  linhaEstrelas: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 18,
  },
  linhaBotoes: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  botaoSec: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#111",
  },
  botaoSecTxt: {
    color: "#111",
    fontSize: 14,
  },
  botaoPrim: {
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#111",
  },
  botaoPrimTxt: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "600",
  },
});

import React, { useCallback, useState, useEffect } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { Feather } from "@expo/vector-icons";

// Habilita animações no Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

/**
 * Componente de FAQ estilo acordeão.
 * Props:
 * - pergunta: string (título)
 * - resposta: string | ReactNode (conteúdo)
 * - inicialmenteAberto?: boolean
 * - onToggle?: (aberto: boolean) => void
 */
export default function AccordionFAQ({
  pergunta,
  resposta,
  inicialmenteAberto = false,
  onToggle,
}) {
  const [aberto, setAberto] = useState(inicialmenteAberto);

  useEffect(() => {
    // permite que o pai mude externamente se quiser no futuro
    setAberto(inicialmenteAberto);
  }, [inicialmenteAberto]);

  const alternar = useCallback(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setAberto((v) => {
      const novo = !v;
      onToggle?.(novo);
      return novo;
    });
  }, [onToggle]);

  return (
    <View style={estilos.cartao}>
      <Pressable
        onPress={alternar}
        android_ripple={{ color: "#e9e9e9" }}
        style={({ pressed }) => [
          estilos.cabecalho,
          pressed && Platform.OS === "ios" ? { opacity: 0.5 } : null,
        ]}
      >
        <Text style={estilos.pergunta} numberOfLines={2}>
          {pergunta}
        </Text>
        <Feather
          name={aberto ? "chevron-up" : "chevron-down"}
          size={20}
          color="#3a3a3a"
        />
      </Pressable>

      {aberto && (
        <View style={estilos.corpo}>
          {typeof resposta === "string" ? (
            <Text style={estilos.resposta}>{resposta}</Text>
          ) : (
            resposta
          )}
        </View>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
    // sombra leve
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#efefef",
  },
  cabecalho: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  pergunta: {
    flex: 1,
    fontSize: 14,
    color: "#1c1c1c",
  },
  corpo: {
    marginTop: 8,
    paddingRight: 8,
    paddingBottom: 6,
  },
  resposta: {
    fontSize: 13,
    lineHeight: 19,
    color: "#2b2b2b",
  },
});

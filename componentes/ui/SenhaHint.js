import { Text, View, Pressable, Platform } from "react-native";
import { useState } from "react";
import { Feather } from "@expo/vector-icons";

export default function SenhaHint({
  esquerda=50,
  tamanhoBox=280,
  topo=-5
}) {
  const [visivel, setVisivel] = useState(false);
  const show = () => setVisivel(true);
  const hide = () => setVisivel(false);
  const toggle = () => setVisivel((v) => !v);

  return (
    <View style={{ alignSelf: "flex-start", marginTop: 6, position: "absolute", top: topo, left: esquerda }}>
      <Pressable
        onHoverIn={show}
        onHoverOut={hide}
        onPress={Platform.OS === "web" ? undefined : toggle}
        hitSlop={8}
        style={{ flexDirection: "row", gap: 8 }}
      >
        <Feather name="info" size={16} color="#666" />
        {visivel && (
          <View style={{ backgroundColor: "#111", paddingHorizontal: 10, paddingVertical: 8, borderRadius: 8, maxWidth: tamanhoBox, zIndex: 2 }}>
            <Text style={{ color: "#fff", fontSize: 12, lineHeight: 16 }}>
              Sua senha deve conter no mínimo 8 caracteres, incluindo letras maiúsculas,
              minúsculas, números e caractere especial.
            </Text>
          </View>
        )}
      </Pressable>
    </View>
  );
}
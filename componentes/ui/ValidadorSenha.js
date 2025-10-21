import React, { useMemo } from "react";
import { View, Text } from "react-native";
import { avaliarSenha } from "../AvaliarSenha";

export default function ValidadorSenha({ senha }) {
  const r = useMemo(() => avaliarSenha(senha), [senha]);

  const item = (ok, label) => (
    <Text style={{ fontSize: 13, marginVertical: 2, color: ok ? "#16a34a" : "#888" }}>
      {ok ? "✓ " : "• "}{label}
    </Text>
  );

  const pct = (r.score / 5) * 100;

  return (
    <View style={{ marginTop: 8 }}>
      <View style={{ height: 6, backgroundColor: "#eee", borderRadius: 4, overflow: "hidden" }}>
        <View style={{ width: `${pct}%`, height: "100%", backgroundColor: r.score >= 4 ? "#16a34a" : r.score === 3 ? "#f59e0b" : "#ef4444" }} />
      </View>

      <Text style={{ marginTop: 6, fontSize: 12, color: "#666" }}>
        Força: {r.nivel}
      </Text>

      {item(r.min8, "mínimo de 8 caracteres")}
      {item(r.maiuscula, "letra maiúscula")}
      {item(r.minuscula, "letra minúscula")}
      {item(r.numero, "número")}
      {item(r.especial, "caractere especial")}
    </View>
  );
}

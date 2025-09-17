import React from "react";
import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function AlertaEscolha({
  visivel,
  linhas = [],                 // array de strings para o conteúdo (cada item vira uma linha)
  modo = "ok",                 // "ok" | "simnao"
  textoOk = "OK",
  textoSim = "Sim",
  textoNao = "Não",
  onEscolha,                   // (res: "ok" | "sim" | "nao") => void
  bloqueiaFora = true,         // impede fechar tocando fora
}) {
  return (
    <Modal transparent visible={visivel} animationType="fade" onRequestClose={() => onEscolha?.("nao")}>
      <View style={estilos.backdrop}>
        <TouchableOpacity
          style={estilos.toqueFora}
          activeOpacity={1}
          onPress={() => !bloqueiaFora && onEscolha?.("nao")}
        />
        <View style={estilos.caixa}>
          <View style={{ gap: 6 }}>
            {linhas.map((l, i) => (
              <Text key={i} style={estilos.texto}>
                {l}
              </Text>
            ))}
          </View>

          {modo === "ok" ? (
            <View style={estilos.areaBotoes}>
              <TouchableOpacity style={estilos.botaoPreto} onPress={() => onEscolha?.("ok")} activeOpacity={0.9}>
                <Text style={estilos.txtBotaoPreto}>{textoOk}</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={[estilos.areaBotoes, { justifyContent: "flex-end" }]}>
              <TouchableOpacity style={estilos.botaoClaro} onPress={() => onEscolha?.("nao")} activeOpacity={0.9}>
                <Text style={estilos.txtBotaoClaro}>{textoNao}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={estilos.botaoPreto} onPress={() => onEscolha?.("sim")} activeOpacity={0.9}>
                <Text style={estilos.txtBotaoPreto}>{textoSim}</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

/* ===================== ESTILOS LOCAIS ===================== */
const estilos = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  toqueFora: { ...StyleSheet.absoluteFillObject },
  caixa: {
    width: "86%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    gap: 14,
  },
  texto: { color: "#1c1c1c", fontSize: 14 },
  areaBotoes: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  botaoPreto: {
    backgroundColor: "#1c1c1c",
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 18,
    minWidth: 76,
    alignItems: "center",
  },
  txtBotaoPreto: { color: "#fff", fontWeight: "700" },
  botaoClaro: {
    backgroundColor: "#f2f2f2",
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 18,
    minWidth: 76,
    alignItems: "center",
  },
  txtBotaoClaro: { color: "#1c1c1c", fontWeight: "700" },
});

// estilo/filtroEventos.style.js
import { StyleSheet } from "react-native";

export default StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
  sheet: { backgroundColor: "#fff", borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: "92%" },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16 },
  titulo: { fontSize: 20, fontWeight: "700", color: "#111" },
  btFechar: { padding: 6, paddingHorizontal: 10, borderRadius: 10, backgroundColor: "#eee" },
  btFecharTxt: { fontSize: 14, color: "#111" },

  conteudo: { paddingHorizontal: 16, paddingBottom: 16 },
  label: { marginTop: 8, marginBottom: 8, color: "#333", fontWeight: "600" },

  linhaChips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: "#D9D9D9", backgroundColor: "#fff" },
  chipAtivo: { backgroundColor: "#111", borderColor: "#111" },
  chipTxt: { color: "#111" },
  chipTxtAtivo: { color: "#fff", fontWeight: "600" },

  sliderLinha: { flexDirection: "row", alignItems: "center", gap: 8 },
  sliderValor: { width: 60, textAlign: "right", color: "#555" },

  row2: { flexDirection: "row", gap: 12 },
  campo: { flex: 1 },
  prefix: { marginBottom: 4, color: "#777" },
  input: { height: 44, borderWidth: 1, borderColor: "#D9D9D9", borderRadius: 10, paddingHorizontal: 12, color: "#111" },
  inputFull: { flex: 1, height: 44, borderWidth: 1, borderColor: "#D9D9D9", borderRadius: 10, paddingHorizontal: 12, color: "#111" },

  footer: { flexDirection: "row", gap: 12, padding: 16, borderTopWidth: 1, borderTopColor: "#EFEFEF" },
  btLimpar: { flex: 1, height: 48, borderRadius: 12, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: "#D9D9D9" },
  btLimparTxt: { color: "#111", fontWeight: "600" },
  btFiltrar: { flex: 1, height: 48, borderRadius: 12, justifyContent: "center", alignItems: "center", backgroundColor: "#111" },
  btFiltrarTxt: { color: "#fff", fontWeight: "700" },
});

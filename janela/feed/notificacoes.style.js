import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  lista: { paddingHorizontal: 16, paddingBottom: 24 },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F2",
  },
  itemNaoLido: {},
  colEsq: { width: 54, flexDirection: "row", alignItems: "center", gap: 10 },
  ponto: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#ff3b30" },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#e5e7eb" },
  avatarVazio: { backgroundColor: "#e5e7eb" },
  colCentro: { flex: 1 },
  nomeLinha: { flexDirection: "row", flexWrap: "wrap" },
  nome: { color: "#111827", fontWeight: "600" },
  tempo: { color: "#9CA3AF" },
  msg: { color: "#4B5563", marginTop: 2 },
  msgSec: { color: "#6B7280", marginTop: 2 },
  colDir: { alignItems: "flex-end", justifyContent: "center" },
  btnVer: { backgroundColor: "#EFEFEF", paddingVertical: 6, paddingHorizontal: 14, borderRadius: 12 },
  btnVerTxt: { color: "#111827", fontWeight: "600" },
  thumb: { width: 44, height: 44, borderRadius: 8, backgroundColor: "#e5e7eb" },
});

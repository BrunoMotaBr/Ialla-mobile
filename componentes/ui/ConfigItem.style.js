import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    minHeight: 56,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 12,
    marginHorizontal: 12,
    marginVertical: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  semBorda: { borderColor: "transparent" },
  pressed: { opacity: 0.8 },
  desabilitado: { opacity: 0.5 },
  esquerda: { flex: 1 },
  direita: { flexDirection: "row", alignItems: "center", gap: 8 },
  titulo: { fontSize: 16, fontWeight: "600", color: "#1c1c1c" },
  tituloDesabilitado: { color: "#8e8e8e" },
  perigo: { color: "#d32f2f" },
  descricao: { marginTop: 2, fontSize: 13, color: "#666" },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: "#d4af37",
    borderRadius: 999,
  },
  badgeTxt: { fontSize: 11, fontWeight: "700", color: "#1c1c1c" },
});

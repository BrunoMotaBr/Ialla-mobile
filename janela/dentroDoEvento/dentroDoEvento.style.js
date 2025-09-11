import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  tituloApp: { textAlign: "center", fontSize: 18, fontWeight: "800", color: "#111", marginTop: 8 },

  topBusca: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 16, marginTop: 10 },
  inputBusca: {
    flex: 1,
    height: 40,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    color: "#111",
    backgroundColor: "#fff",
  },
  btnIcon: {
    width: 40, height: 40, borderRadius: 10,
    alignItems: "center", justifyContent: "center",
    backgroundColor: "#F4F4F5", borderWidth: 1, borderColor: "#E5E7EB",
  },

  abas: { flexDirection: "row", gap: 8, paddingHorizontal: 16, marginTop: 10 },
  aba: {
    flex: 1,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F4F4F5",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  abaAtivaBorda: { backgroundColor: "#fff", borderColor: "#111" },
  abaAtiva: { backgroundColor: "#111", borderColor: "#111" },
  abaTxt: { color: "#111", fontWeight: "600" },
  abaTxtAtivo: { color: "#111", fontWeight: "700" },
  abaTxtAtivoClaro: { color: "#fff", fontWeight: "700" },

  lista: { paddingHorizontal: 16, paddingVertical: 12 },
  vazio: { textAlign: "center", marginTop: 24, color: "#666" },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 12,
    marginBottom: 12,
  },
  cardLinhaTopo: { flexDirection: "row", alignItems: "center" },
  cardTitulo: { flex: 1, fontWeight: "700", color: "#111" },
  pill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: "#F2F2F2" },
  pillTxt: { fontSize: 12, color: "#666", fontWeight: "700" },

  cardSub: { color: "#444", marginTop: 6 },
  cardData: { color: "#666", marginTop: 2 },

  btDetalhes: {
    alignSelf: "flex-start",
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#fff",
  },
  btDetalhesTxt: { color: "#111" },

  //////// QRCODE

  container: { flex: 1, backgroundColor: "#fff" },

  header: { paddingHorizontal: 12, paddingTop: 8, paddingBottom: 6, flexDirection: "row", alignItems: "center" },
  backBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center", borderRadius: 10, backgroundColor: "#F4F4F5" },

  content: { paddingHorizontal: 16, paddingBottom: 24 },

  titulo: { marginTop: 8, fontSize: 20, fontWeight: "800", color: "#111" },
  sub: { color: "#444", marginTop: 2 },

  qrCard: {
    marginTop: 20,
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 28,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#fff",
  },
});

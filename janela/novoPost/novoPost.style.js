import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingTop: 8, paddingBottom: 6 },
  backBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center", borderRadius: 10, backgroundColor: "#F4F4F5" },
  headerTitulo: { marginLeft: 8, fontSize: 20, fontWeight: "700", color: "#111" },

  content: { padding: 16 },

  usuarioLinha: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: "#eee", marginRight: 10 },
  avatarVazio: { borderWidth: 1, borderColor: "#E5E7EB" },
  usuarioNome: { fontWeight: "700", color: "#111" },

  textarea: {
    minHeight: 110,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 12,
    color: "#111",
    marginBottom: 12,
    textAlignVertical: "top",
  },

  acoesLinha: { flexDirection: "row", gap: 10, marginBottom: 10 },
  acaoChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#fff",
  },
  acaoTxt: { color: "#111" },

  previewBar: { marginVertical: 8 },
  previewImg: { width: 76, height: 76, borderRadius: 12, marginRight: 8, backgroundColor: "#eee" },

  labelSecao: { marginTop: 12, marginBottom: 8, color: "#333", fontWeight: "600" },

  visiLinha: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 20 },
  visiChip: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#fff",
  },
  visiChipAtivo: { backgroundColor: "#111", borderColor: "#111" },
  visiTxt: { color: "#111" },
  visiTxtAtivo: { color: "#fff", fontWeight: "700" },

  enviarBtn: {
    alignSelf: "flex-end",
    height: 44,
    paddingHorizontal: 22,
    borderRadius: 12,
    backgroundColor: "#111",
    alignItems: "center",
    justifyContent: "center",
  },
  enviarBtnDesabilitado: { opacity: 0.6 },
  enviarTxt: { color: "#fff", fontWeight: "700" },
});

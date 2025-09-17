import { StyleSheet } from "react-native";

export default StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#fff" },
  topo: { backgroundColor: "#1c1c1c", justifyContent: 'center'},
  scrollConteudo: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 },

  avatarArea: { alignItems: "center", marginTop: 8, marginBottom: 16 },
  avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: "#e5e7eb" },
  avatarVazio: { backgroundColor: "#E5E5E5" },
  linkAlterar: { marginTop: 8, flexDirection: "row", alignItems: "center", gap: 6 },
  linkAlterarTxt: { color: "#1c1c1c", fontWeight: "500" },

  formCard: { gap: 12, marginBottom: 16 },

  subtitulo: { color: "#1c1c1c", fontSize: 16, fontWeight: "600", marginBottom: 8 },
  gridEventos: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
    marginBottom: 20,
  },

  cardRet: {
    width: "31.5%",
    aspectRatio: 3 / 4,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#F0F0F0",
  },
  cardImg: { width: "100%", height: "100%" },
  cardCinza: { flex: 1, backgroundColor: "#E5E5E5" },
  marcaWrap: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#1c1c1c",
    alignItems: "center",
    justifyContent: "center",
  },

  subtitulo2: { color: "#1c1c1c", fontSize: 16, fontWeight: "600", marginTop: 6 },
  legenda: { color: "#6B7280", fontSize: 12, marginBottom: 10, marginTop: 2 },

  gridBadges: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
    marginBottom: 16,
  },
  cardQuad: {
    width: "31.5%",
    aspectRatio: 3 / 4,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#F0F0F0",
  },

  btnSalvar: { marginTop: 6 },
});

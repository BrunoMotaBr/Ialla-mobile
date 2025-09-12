import { StyleSheet } from "react-native";

export default StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#fff" },

  topo: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#e6e6e6",
  },
  tituloApp: { flex: 1, textAlign: "center", fontSize: 16, fontWeight: "700" },
  botaoIcone: { padding: 6 },
  iconesDireita: { flexDirection: "row", alignItems: "center", gap: 6 },

  conteudo: { padding: 16 },

  caixaImagem: {
    width: "100%",
    height: 180,
    backgroundColor: "#e1e1e1",
    borderRadius: 6,
    overflow: "hidden",
  },
  placeholderCentro: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  txtPlaceholder: { textAlign: "center", fontWeight: "700", color: "#3d3d3d" },

  blocoInfo: { marginTop: 12 },
  tituloEvento: { fontSize: 16, fontWeight: "700", marginBottom: 4 },
  subInfo: { fontSize: 12, color: "#666" },

  linhaProdutor: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatar: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#d9d9d9",
  },
  txtProdutor: { fontSize: 12, color: "#222" },
  botaoSeguir: {
    backgroundColor: "#000",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  botaoSeguindo: { backgroundColor: "#2d2d2d" },
  txtSeguir: { color: "#fff", fontSize: 12, fontWeight: "600" },

  caixaMapa: {
    marginTop: 18,
    alignSelf: "center",
    width: 170,
    height: 150,
    backgroundColor: "#e1e1e1",
    borderRadius: 6,
    overflow: "hidden",
  },
  enderecoLinha: {
    marginTop: 8,
    textAlign: "center",
    fontSize: 12,
    color: "#444",
  },

  linhaBotoes: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  botaoAção: {
    flex: 1,
    backgroundColor: "#111",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  txtBotaoAção: { color: "#fff", fontWeight: "600" },
});

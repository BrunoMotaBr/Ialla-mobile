import { StyleSheet } from "react-native";

export default StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#FFFFFF" },

  topo: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#e6e6e6",
  },
  botaoIcone: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    padding: 6,
    marginTop: 15
  },
  tituloApp: { fontSize: 18, fontWeight: "600", color: "#111", textAlign: "center", flex: 1 },
  iconesDireita: { flexDirection: "row", alignItems: "center", gap: 6 },

  conteudo: { padding: 16 },

  caixaImagem: {
    width: "100%",
    height: 180,
    backgroundColor: "#e1e1e1",
    borderRadius: 6,
    overflow: "hidden",
    marginBottom: 16,
  },
  placeholderCentro: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  txtPlaceholder: {
    textAlign: "center",
    fontWeight: "700",
    color: "#3d3d3d",
  },

  abasLinha: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#e6e6e6",
    marginBottom: 8,
  },
  aba: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  abaAtiva: {
    borderBottomWidth: 2,
    borderColor: "#111",
  },
  abaTxt: {
    fontSize: 14,
    color: "#777",
  },
  abaTxtAtiva: {
    color: "#111",
    fontWeight: "600",
  },

  itemCardapio: {
    flexDirection: "row",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#f0f0f0",
    alignItems: "center",
    gap: 12,
  },
  imagemCardapio: {
    width: 56,
    height: 56,
    backgroundColor: "#d9d9d9",
    borderRadius: 8,
  },
  infoItem: { flex: 1 },
  nomeItem: { fontSize: 14, fontWeight: "600", color: "#111" },
  descItem: { fontSize: 12, color: "#666", marginVertical: 2 },
  precoItem: { fontSize: 12, fontWeight: "500", color: "#222" },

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
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#D9D9D9",
    marginRight: 12,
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

  buscaBox: { paddingHorizontal: 16, paddingBottom: 8 },
  entrada: {
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E6E6E6",
    paddingHorizontal: 12,
    color: "#111",
    backgroundColor: "#FFF",
  },

  listaConteudo: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 24 },
  colCentro: { flex: 1 },
  nome: { fontSize: 16, color: "#111", fontWeight: "500" },

  badge: {
    paddingHorizontal: 10,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E9F9EE", // TODO(ui): mudar conforme status
  },
  badgeTxt: { fontSize: 12, color: "#3BB273", fontWeight: "600" },

  vazioBox: { paddingVertical: 32, alignItems: "center" },
  vazioTxt: { color: "#9E9E9E", textAlign: "center", marginTop: 16 },
});

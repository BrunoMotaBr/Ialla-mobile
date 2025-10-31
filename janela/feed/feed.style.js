// estilo/feed.style.js
import { StyleSheet } from "react-native";

/* ================== TOKENS / CONSTANTES ================== */
const RAD = 16;
const ESP = 12;
const TAM_FOTO_STORY = 64;     // avatar da bolha
const TAM_BOLHA_STORY = 70;    // diâmetro da bolha
const TAM_ICON_BTN = 35;

/* ================== ESTILOS ================== */
const estilo = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    alignItems: "center",
  },

  /* -------- Cabeçalho / Botões -------- */
  botao: {
    width: TAM_ICON_BTN,
    height: TAM_ICON_BTN,
    backgroundColor: "#FFFFFF",
    borderRadius: RAD,
    justifyContent: "center",
    alignItems: "center",
    opacity: 0.8,
    marginHorizontal: 10,
  },
  botaoCorAlt: {
    width: TAM_ICON_BTN,
    height: TAM_ICON_BTN,
    borderRadius: RAD,
    justifyContent: "center",
    alignItems: "center",
    opacity: 0.8,
    marginHorizontal: 10,
  },

  /* -------- Stories -------- */
  storyList: {
    paddingHorizontal: ESP,
    paddingVertical: 10,
  },
  storyItem: {
    alignItems: "center",
    marginRight: 12,
    width: TAM_BOLHA_STORY,
  },
  bordaBolha: {
    width: TAM_BOLHA_STORY,
    height: TAM_BOLHA_STORY,
    borderRadius: TAM_BOLHA_STORY / 2,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
    borderWidth: 2,
  },
  visto: { borderColor: "#E5E7EB" },
  naoVisto: { borderColor: "#FF7A59" },
  storyAvatar: {
    width: TAM_FOTO_STORY,
    height: TAM_FOTO_STORY,
    borderRadius: TAM_FOTO_STORY / 2,
  },
  storyAdd: {
    width: TAM_BOLHA_STORY,
    height: TAM_BOLHA_STORY,
    borderRadius: TAM_BOLHA_STORY / 2,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  storyAddTxt: {
    fontSize: 32,
    color: "#abb0bc",
    fontWeight: "700",
    lineHeight: 28,
  },
  storyNome: {
    fontSize: 12,
    color: "#374151",
    paddingBottom: 50,
  },

  /* -------- Feed -------- */
  feedList: {
    paddingHorizontal: ESP,
    paddingBottom: 20,
    backgroundColor: "#F5F7FA",
  },
  post: {
    backgroundColor: "#FFFFFF",
    marginBottom: 16,
    paddingBottom: 24,
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    width: "100%",
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: ESP,
    position: "relative",
  },
  postAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  postAutor: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  postTempo: {
    fontSize: 11,
    color: "#9CA3AF",
  },
  postImagem: {
    width: "80%",
    marginBottom: 25,
    marginTop: 5,
    aspectRatio: 1,
    backgroundColor: "#D1D5DB",
    zIndex: 0,
    elevation: 0
  },
  postTexto: {
    paddingTop: 8,
    paddingBottom: 12,
    fontSize: 13,
    width: '80%',
    color: "#1F2937",
  },

  /* -------- Sheet de comentários -------- */
  overlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#FFF",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: "70%",
    paddingBottom: 8,
  },
  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  sheetTitulo: { fontSize: 16, fontWeight: "600", color: "#111827" },
  sheetFechar: { fontSize: 20, color: "#111827" },

  comentItem: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  comentAvatar: { width: 34, height: 34, borderRadius: 17 },
  comentAutor: { fontSize: 13, fontWeight: "600", color: "#111827" },
  comentTempo: { fontSize: 11, color: "#9CA3AF", fontWeight: "400" },
  comentTexto: { fontSize: 13, color: "#1F2937" },

  /* -------- Notificações -------- */
  containerNot: { flex: 1, backgroundColor: "#fff", borderTopLeftRadius: 100, padding: 10},

  /* header preto arredondado no topo esquerdo */
  header: {
    backgroundColor: "#111",
    paddingTop: 28,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  titulo: { color: "#fff", fontSize: 18, fontWeight: "700", flex: 1 },

  lista: { paddingHorizontal: 14, paddingVertical: 10 },

  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    gap: 12,
  },
  itemNaoLido: {},

  avatarWrap: { width: 42, height: 42 },
  avatar: { width: 42, height: 42, borderRadius: 21 },
  dot: {
    position: "absolute",
    right: -2,
    top: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ff4757",
    borderWidth: 1.5,
    borderColor: "#fff",
  },

  conteudo: { flex: 1 },
  nomeLinha: { flexDirection: "row", alignItems: "baseline" },
  nome: { fontSize: 14, fontWeight: "700", color: "#111" },
  tempo: { fontSize: 12, color: "#9CA3AF", fontWeight: "500" },

  msg: { fontSize: 13, color: "#222", marginTop: 2 },
  msgSec: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 2,
    paddingLeft: 10,
    borderLeftWidth: 2,
    borderLeftColor: "#E5E7EB",
  },

  btnVer: {
    backgroundColor: "#111",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  btnVerTxt: { color: "#fff", fontSize: 12, fontWeight: "700" },

  thumb: { width: 44, height: 44, borderRadius: 6, backgroundColor: "#eee" },

  /* -------- Lista de chat -------- */
  listaChatChat:{
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingHorizontal: 16,
  },
  chatConversa:{
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#D1D5DB',
    marginRight: 12,
  },
  dropdownSugestoes: {
    position: "absolute",
    top: 48, // abaixo do TextInput
    left: 0,
    right: 0,
    backgroundColor: "#111", // ajuste ao seu tema
    borderRadius: 10,
    paddingVertical: 6,
    zIndex: 10,
    elevation: 6,
  },
  itemSugestao: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  avatarSugestao: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
    backgroundColor: "#222",
  },
  nomeSugestao: { color: "#fff", fontSize: 14, fontWeight: "600" },
  nomeSugestaoHit: { color: "#00d4ff" }, // destaque do match
  statusSugestao: { color: "#9E9E9E", fontSize: 12, marginTop: 2 },
  loadingSugestao: { padding: 12, alignItems: "center", justifyContent: "center" },
    
});

export default estilo;

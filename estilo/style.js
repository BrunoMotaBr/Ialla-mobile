// estilo/style.js
import { StyleSheet } from "react-native";

const AV = 86;      // avatar perfil
const AVT = 96;     // avatar edição

export default StyleSheet.create({
  /* --------- EXPLORAR --------- */
  titulo: { fontSize: 20, fontWeight: "700", marginBottom: 8 },
  input: {
    borderWidth: 1, borderColor: "#ddd", borderRadius: 10,
    paddingHorizontal: 12, height: 42, backgroundColor: "#fff",
  },
  card: {
    borderWidth: 1, borderColor: "#eee", borderRadius: 12,
    padding: 12, backgroundColor: "#fff", marginTop: 12,
  },
  cardTitulo: { fontWeight: "700", marginBottom: 8 },
  cardEvento: {
    borderWidth: 1, borderColor: "#eee", borderRadius: 12,
    padding: 12, backgroundColor: "#fff", marginTop: 12,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  rowWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 8 },
  chip: {
    borderWidth: 1, borderColor: "#ddd", borderRadius: 16,
    paddingVertical: 6, paddingHorizontal: 12, backgroundColor: "#fafafa",
  },
  chipAtivo: { backgroundColor: "#111", borderColor: "#111" },
  chipTexto: { fontSize: 12, color: "#333" },
  chipTextoAtivo: { color: "#fff" },
  sliderBox: { marginTop: 8, marginBottom: 12 },
  sliderHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  slider: { width: "100%", height: 40 },
  valor: { fontSize: 12, color: "#555" },
  toggleRow: { flexDirection: "row", gap: 8, marginTop: 12 },
  toggleBtn: {
    flex: 1, borderWidth: 1, borderColor: "#ddd", borderRadius: 10,
    paddingVertical: 10, alignItems: "center", backgroundColor: "#fff",
  },
  toggleBtnAtivo: { backgroundColor: "#111", borderColor: "#111" },
  toggleTxt: { color: "#333", fontWeight: "600" },
  toggleTxtAtivo: { color: "#fff" },
  eventoTitulo: { fontSize: 16, fontWeight: "700", flex: 1, marginRight: 8 },
  badgeCategoria: {
    fontSize: 12, paddingVertical: 2, paddingHorizontal: 8,
    borderRadius: 10, backgroundColor: "#f3f3f3",
  },
  eventoLocal: { marginTop: 4, color: "#444" },
  rowSpace: { marginTop: 6, flexDirection: "row", justifyContent: "space-between" },
  eventoInfo: { color: "#333" },
  eventoMeta: { color: "#666", fontSize: 12 },

  /* --------- FAVORITOS --------- */
  container: { flex: 1, padding: 16 },
  header: { fontSize: 20, fontWeight: "700", marginBottom: 8 },
  cardFav: {
    backgroundColor: "#fff", borderWidth: 1, borderColor: "#eee",
    borderRadius: 12, padding: 10, marginBottom: 12,
    flexDirection: "row", gap: 10, alignItems: "center",
  },
  img: { width: 72, height: 72, borderRadius: 8, backgroundColor: "#ddd" },
  info: { flex: 1 },
  // OBS: chave 'titulo' repetida propositalmente para compatibilidade com telas antigas
  titulo: { fontWeight: "700" },
  meta: { color: "#555", fontSize: 12, marginTop: 2 },
  unsave: {
    paddingVertical: 6, paddingHorizontal: 10,
    backgroundColor: "#111", borderRadius: 8,
  },
  unsaveTxt: { color: "#fff", fontWeight: "700", fontSize: 12 },
  empty: { textAlign: "center", marginTop: 24, color: "#666" },

  /* --------- MEUS EVENTOS --------- */
  tabs: { flexDirection: "row", gap: 8, marginBottom: 12 },
  tab: {
    flex: 1, borderWidth: 1, borderColor: "#ddd", borderRadius: 10,
    paddingVertical: 10, alignItems: "center", backgroundColor: "#fff",
  },
  tabAtiva: { backgroundColor: "#111", borderColor: "#111" },
  tabTxt: { fontWeight: "600", color: "#333" },
  tabTxtAtiva: { color: "#fff" },
  cardME: {
    backgroundColor: "#fff", borderWidth: 1, borderColor: "#eee",
    borderRadius: 12, padding: 12, marginBottom: 12,
  },
  tituloME: { fontSize: 16, fontWeight: "700", flex: 1, marginRight: 8 },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, fontSize: 12, overflow: "hidden" },
  badgeOk: { backgroundColor: "#e8f8ef", color: "#0a7f3f" },
  badgeUsed: { backgroundColor: "#eee", color: "#666" },
  btnSec: {
    borderWidth: 1, borderColor: "#ddd", borderRadius: 10,
    paddingVertical: 8, paddingHorizontal: 12, backgroundColor: "#fff", marginTop: 10,
  },
  btnSecTxt: { fontWeight: "600", color: "#333" },
  btnPrim: { borderRadius: 10, paddingVertical: 8, paddingHorizontal: 12, backgroundColor: "#111", marginTop: 10 },
  btnPrimTxt: { fontWeight: "700", color: "#fff" },

  /* --------- NOTIFICAÇÕES --------- */
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  markAll: { color: "#555" },
  cardNot: {
    backgroundColor: "#fff", borderWidth: 1, borderColor: "#eee",
    borderRadius: 12, padding: 12, marginBottom: 12,
  },
  cardUnseen: { borderColor: "#111" },
  tituloNot: { fontSize: 14, fontWeight: "700", flex: 1, marginRight: 8 },
  msg: { color: "#333", marginTop: 6 },
  time: { color: "#666", fontSize: 12, marginTop: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#111" },
  btnMini: {
    paddingVertical: 6, paddingHorizontal: 10,
    backgroundColor: "#111", borderRadius: 8, marginLeft: 8,
  },
  btnMiniTxt: { color: "#fff", fontWeight: "700", fontSize: 12 },

  /* --------- PERFIL --------- */
  headerPerfil: { paddingHorizontal: 12, paddingTop: 8, marginTop: 20 },
  topbar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  username: { fontSize: 16, fontWeight: "700" },
  iconBtn: { fontSize: 18 },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  avatar: { width: AV, height: AV, borderRadius: AV / 2, marginRight: 16, backgroundColor: "#eee" },
  statsBox: { flexDirection: "row", flex: 1, justifyContent: "space-around" },
  stat: { alignItems: "center" },
  statValue: { fontWeight: "700", fontSize: 16 },
  statLabel: { color: "#666", fontSize: 12 },
  nomePerfil: { fontWeight: "700" },
  bioLinha: { fontSize: 12, color: "#333" },
  actionsRow: { flexDirection: "row", gap: 8, marginTop: 8 },
  actionBtn: {
    flex: 1, borderWidth: 1, borderColor: "#ddd", backgroundColor: "#fff",
    paddingVertical: 8, borderRadius: 8, alignItems: "center",
  },
  actionTxt: { fontWeight: "600" },
  moreBtn: {
    width: 40, borderWidth: 1, borderColor: "#ddd",
    borderRadius: 8, alignItems: "center", justifyContent: "center",
  },
  destaquesRow: { flexDirection: "row", gap: 12, paddingVertical: 12 },
  destaqueCircle: {
    width: 64, height: 64, borderRadius: 32,
    borderWidth: 1, borderColor: "#ddd", alignItems: "center", justifyContent: "center",
  },
  tabsRow: {
    flexDirection: "row", justifyContent: "space-around",
    borderTopWidth: 1, borderBottomWidth: 1, borderColor: "#eee",
    paddingVertical: 8, marginTop: 8,
  },
  tabItem: { fontSize: 18, color: "#777" },
  tabActive: { color: "#111", fontWeight: "700" },
  gridItem: { width: "33.3333%", aspectRatio: 1, padding: 1 },
  gridImg: { flex: 1, borderRadius: 6, backgroundColor: "#ddd" },

  /* --------- PERFIL EDITAR --------- */
  containerEdit: { padding: 16, paddingBottom: 32 },
  cardEdit: {
    backgroundColor: "#fff", borderWidth: 1, borderColor: "#eee",
    borderRadius: 12, padding: 12, marginBottom: 12,
  },
  label: { fontSize: 12, color: "#666", marginBottom: 6, marginTop: 8 },
  // OBS: chave 'input' repetida propositalmente para compatibilidade com telas antigas
  input: {
    borderWidth: 1, borderColor: "#ddd", borderRadius: 10,
    paddingHorizontal: 12, height: 42, backgroundColor: "#fff",
  },
  inputMultiline: { height: 120 },
  avatarBox: { alignItems: "center", marginBottom: 12 },
  avatarBtn: { borderRadius: AVT / 2, overflow: "hidden" },
  avatarEdit: { width: AVT, height: AVT, borderRadius: AVT / 2 },
  avatarPlaceholder: {
    alignItems: "center", justifyContent: "center",
    backgroundColor: "#f2f2f2", borderWidth: 1, borderColor: "#e5e5e5",
  },
  avatarHint: { marginTop: 6, color: "#666", fontSize: 12 },
  cardTitle: { fontWeight: "700", marginBottom: 8 },
  // OBS: 'rowWrap' e 'chip' repetidos para reuso em múltiplas telas
  rowWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    borderWidth: 1, borderColor: "#ddd", borderRadius: 16,
    paddingVertical: 6, paddingHorizontal: 12, backgroundColor: "#fafafa",
  },
  chipAtivo: { backgroundColor: "#111", borderColor: "#111" },
  chipTxt: { fontSize: 12, color: "#333" },
  chipTxtAtivo: { color: "#fff" },
  btnSalvar: {
    height: 46, borderRadius: 10, alignItems: "center", justifyContent: "center",
    backgroundColor: "#111",
  },
  btnSalvarOff: { backgroundColor: "#ccc" },
  btnSalvarTxt: { color: "#fff", fontWeight: "700" },
  btnSalvarTxtOff: { color: "#666" },

  /* --------- CHAT (PlaceChat) --------- */
  lista: { padding: 12 },
  bubble: { padding: 10, borderRadius: 12, marginBottom: 10, maxWidth: "78%" },
  bubbleMeu: { backgroundColor: "#DCF8C6", alignSelf: "flex-end" },
  bubbleOutro: { backgroundColor: "#eee", alignSelf: "flex-start" },
  txt: { fontSize: 15 },
  hora: { fontSize: 10, color: "#666", marginTop: 4, alignSelf: "flex-end" },
  inputBar: {
    flexDirection: "row", alignItems: "center",
    padding: 10, borderTopWidth: 1, borderColor: "#ddd", backgroundColor: "#fff",
  },
  inputChat: {
    flex: 1, backgroundColor: "#fff",
    paddingHorizontal: 12, paddingVertical: 10,
    borderRadius: 8, borderWidth: 1, borderColor: "#ddd",
  },
  btn: {
    marginLeft: 10, paddingHorizontal: 14, paddingVertical: 10,
    backgroundColor: "#1e88e5", borderRadius: 8,
  },
  btnTxt: { color: "#fff", fontWeight: "600" },

  /* --------- STORY VIEWER --------- */
  wrapper: { flex: 1, backgroundColor: "black", height: "100%" },
  barras: { flexDirection: "row", gap: 4, paddingHorizontal: 8, marginTop: 8 },
  barraFundo: {
    flex: 1, height: 3, backgroundColor: "rgba(255,255,255,0.35)",
    borderRadius: 3, overflow: "hidden",
  },
  barraFrente: { height: 3, backgroundColor: "#ffffff", borderRadius: 3 },

  areaToque: { flex: 1, position: "relative" },

  midia: {
    position: "absolute", top: '3%', left: 0, right: 0, bottom: 0,
    width: "100%", height: "97%",
  },

  toqueEsq:   { position: "absolute", top: 0, bottom: 0, left: 0,     width: "25%", backgroundColor: "transparent", zIndex: 1 },
  toqueCentro:{ position: "absolute", top: 0, bottom: 0, left: "25%", width: "50%", backgroundColor: "transparent", zIndex: 1, alignItems: "stretch", justifyContent: "center" },
  toqueDir:   { position: "absolute", top: 0, bottom: 0, right: 0,    width: "25%", backgroundColor: "transparent", zIndex: 1 },
  fecharBotao: {color: "#fff", fontSize: 20, paddingHorizontal: 12, paddingVertical: 4},
  topInfo: {
    position: "absolute", top: 18, left: 12, right: 12,
  flexDirection: "row", alignItems: "center", justifyContent: "space-between",
  zIndex: 9999, 
  elevation: 9999,      
  },
  nomeStory: { color: "#fff", fontSize: 16, fontWeight: "600" },
  fechar: { color: "#fff", fontSize: 20, paddingHorizontal: 12, paddingVertical: 4 },

  /* --------- STORIES (PUBLICAR) --------- */
  storyContainer: { flex: 1, backgroundColor: "#0f0f0f" },
  storyScroll: { padding: 16 },
  storyTitulo: { color: "#fff", fontSize: 22, fontWeight: "700", marginBottom: 16 },
  storyBtnEscolher: {
    backgroundColor: "#1f1f1f", borderWidth: 1, borderColor: "#2a2a2a",
    borderRadius: 12, paddingVertical: 12, alignItems: "center", marginBottom: 16,
  },
  storyBtnEscolherTxt: { color: "#fff", fontSize: 16, fontWeight: "600" },
  storyPreviewBox: { marginBottom: 16 },
  storyLabel: { color: "#ccc", marginBottom: 8 },
  storyPreviewImg: { width: "100%", height: 360, borderRadius: 12, backgroundColor: "#111" },
  storyPreviewVazio: {
    height: 160, borderRadius: 12, borderWidth: 1, borderColor: "#2a2a2a",
    alignItems: "center", justifyContent: "center", marginBottom: 16, backgroundColor: "#121212",
  },
  storyPreviewVazioTxt: { color: "#666" },
  storyInput: {
    backgroundColor: "#1a1a1a", color: "#fff", borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 12, borderWidth: 1, borderColor: "#2a2a2a",
    marginBottom: 24, minHeight: 48, textAlignVertical: "top",
  },
  storyBtnPublicar: {
    backgroundColor: "#6c5ce7", paddingVertical: 14,
    borderRadius: 12, alignItems: "center", justifyContent: "center",
  },
  storyBtnPublicarDisabled: { backgroundColor: "#3a3a3a" },
  storyBtnPublicarTxt: { color: "#fff", fontSize: 16, fontWeight: "700" },
  storyDicaBox: { marginTop: 18 },
  storyDicaTxt: { color: "#888", fontSize: 12, lineHeight: 18 },

  /* --------- LOGIN --------- */
  loginContainer: { flex: 1, backgroundColor: "#0f0f0f", padding: 16, justifyContent: "center" },
  loginCard: {
    backgroundColor: "#151515", borderRadius: 12, padding: 16,
    borderWidth: 1, borderColor: "#252525",
  },
  loginTitulo: { color: "#fff", fontSize: 22, fontWeight: "700", marginBottom: 16 },
  loginLabel: { color: "#bbb", fontSize: 12, marginTop: 10, marginBottom: 6 },
  loginInput: {
    backgroundColor: "#1a1a1a", color: "#fff", borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 12,
    borderWidth: 1, borderColor: "#2a2a2a",
  },
  loginBtn: {
    backgroundColor: "#6c5ce7", paddingVertical: 14, borderRadius: 10,
    alignItems: "center", justifyContent: "center", marginTop: 16,
  },
  loginBtnDisabled: { backgroundColor: "#3a3a3a" },
  loginBtnTxt: { color: "#fff", fontWeight: "700", fontSize: 16 },
  loginHint: { color: "#888", fontSize: 12, textAlign: "center", marginTop: 12 },
  loginLink: { color: "#bbb", fontWeight: "700" },
});

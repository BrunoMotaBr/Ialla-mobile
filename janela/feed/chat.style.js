import { StyleSheet } from "react-native";

export default StyleSheet.create({
  centro: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#FFF" },
  lista: { paddingVertical: 8, paddingHorizontal: 12 },
  linha: { marginVertical: 6, maxWidth: "85%" },
  linhaDireita: { alignSelf: "flex-end" },
  linhaEsquerda: { alignSelf: "flex-start" },
  nome: { fontSize: 11, color: "#6B7280", marginBottom: 2 },
  bolha: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 14 },
  bolhaMinha: { backgroundColor: "#220085" },       // sua mensagem
  bolhaOutra: { backgroundColor: "#6f3dff" },       // do outro
  texto: { color: "#fff" },
  hora: { marginTop: 4, fontSize: 10, opacity: 0.8, color: "#fff", alignSelf: "flex-end" },
  caixaEnvio: { flexDirection: "row", alignItems: "flex-end", padding: 10, borderTopWidth: 1, borderTopColor: "#eee",marginBottom: 50},
  input: { flex: 1, minHeight: 40, maxHeight: 120, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: "#ddd", borderRadius: 12 },
  botaoEnviar: { marginLeft: 8, padding: 12, borderRadius: 12, backgroundColor: "#1c1c1c" },

});

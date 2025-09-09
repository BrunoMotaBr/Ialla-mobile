import { StyleSheet } from "react-native";

const estiloExplorar = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },

  topo: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 8,
  },

  inputBusca: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 12,
    fontSize: 14,
    color: "#111",
  },

  topBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },

  lista: {
    padding: 12,
    paddingBottom: 24,
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 12,
    overflow: "hidden",
  },

  thumb: {
    height: 140,
    backgroundColor: "#D1D5DB",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  thumbTitulo: {
    textAlign: "center",
    fontWeight: "800",
    color: "#111",
  },
  thumbBtn: {
    position: "absolute",
    right: 8,
    top: 8,
    backgroundColor: "#FFF",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  acoesLinha: {
    flexDirection: "row",
    justifyContent: "space-around",
    gap: 8,
    paddingHorizontal: 8,
    paddingVertical: 10,
  },

  btnResp: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 25,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
  },
  btnRespTxt: { fontSize: 12, color: "#111", fontWeight: "600" },

  btnIcon: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
  },
  btnIconTxt: { fontSize: 12, color: "#111", fontWeight: "600" },
});

export default estiloExplorar;

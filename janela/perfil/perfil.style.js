import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  lista: { paddingTop: 12, paddingBottom: 24 },

  /* topo */
  topoLinha: { flexDirection: "row", paddingHorizontal: 16, alignItems: "center", marginTop: 50 },
  avatar: { width: 125, height: 125, borderRadius: 100, backgroundColor: "#eee" },
  avatarVazio: { borderWidth: 1, borderColor: "#E5E7EB" },

  topoInfo: { flex: 1, marginLeft: 12 },
  nome: { fontWeight: "700", color: "#111", marginBottom: 6 },

  botoesLinha: { flexDirection: "row", gap: 8 },
  btEditar: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#1c1c1c",
    width: 151
  },
  btEditarTxt: { color: "#fff", fontWeight: "600", textAlign: 'center' },
  btMenu: {
    width: 36, height: 36, borderRadius: 10,
    alignItems: "center", justifyContent: "center",
    backgroundColor: "#F4F4F5", borderWidth: 1, borderColor: "#E5E7EB",
  },

  statusTxt: { marginTop: 8, paddingHorizontal: 16, color: "#444", fontWeight: '900' },

  /* métricas */
  metricasLinha: {
    marginTop: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  metrica: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#fff",
    marginHorizontal: 4,
  },
  metValor: { fontWeight: "800", color: "#111" },
  metRotulo: { color: "#666", marginTop: 2 },

  /* grid */
  gridItem: {
    marginTop: 8,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  gridRow: { justifyContent: "space-between" },
  gridImg: { width: "100%", height: "100%" },
  gridPlaceholder: { flex: 1, backgroundColor: "#E5E7EB" },

  /* util */
  gridGap: { gap: 8 },
});

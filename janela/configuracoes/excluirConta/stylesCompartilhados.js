import { StyleSheet } from "react-native";

const estilo = StyleSheet.create({
  alertBox: {
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 12,
    backgroundColor: "#fff",
    padding: 12,
    gap: 8,
  },
  alertTitle: { fontWeight: "700", color: "#1c1c1c" },
  alertText: { color: "#1c1c1c", fontSize: 13, lineHeight: 18 },

  sectionTitle: { marginTop: 12, fontWeight: "700", color: "#1c1c1c", fontSize: 14 },
  sectionHelp: { marginTop: 4, color: "#666", fontSize: 12 },

  radioRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 6 },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "#cfcfcf",
    backgroundColor: "#fff",
  },
  radioAtivo: { borderColor: "#000", backgroundColor: "#000" },
  radioLabel: { fontSize: 13, color: "#1c1c1c", flex: 1 },

  checkboxRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#cfcfcf",
    backgroundColor: "#fff",
  },
  checkboxOn: { borderColor: "#000", backgroundColor: "#000" },
  checkboxLabel: { fontSize: 13, color: "#1c1c1c", flex: 1 },

  h1: { fontSize: 24, fontWeight: "600", color: "#1c1c1c", textAlign: 'center' },
  helper: { marginTop: 6, fontSize: 16, color: "#6a6a6a", textAlign: 'center'  },
  grid: { marginTop: 14, flexDirection: "row", flexWrap: "wrap", gap: 12 },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    gap: 6,
    justifyContent: 'center',
    alignItems: 'center'
  },
  cardTitle: { fontSize: 16, fontWeight: "600", color: "#1c1c1c", textAlign: 'center' },
  cardDesc: { fontSize: 13, color: "#666", lineHeight: 16, textAlign: 'center' },
  footerMsg: { marginTop: 16, marginBottom: 8, fontSize: 12, color: "#6a6a6a", textAlign: "center" },
});

export default estilo;

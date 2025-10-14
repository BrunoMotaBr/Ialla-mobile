import { StyleSheet } from 'react-native';

const estilo = StyleSheet.create({
  textoClaro: {
    color: "#1c1c1c",
    fontSize: 14,
    fontWeight: "100",
    marginBottom: 6,
  },
  viewSuperior: {
    position: 'absolute',
    top: 80,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  viewInferior: {
    marginTop: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoDestaque: {
    fontSize: 24,
    textAlign: 'center',
    fontWeight: '600',
  },
  viewInferior3: {
    marginTop: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewInferior4: {
    marginTop: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 100
  },
});

export default estilo;

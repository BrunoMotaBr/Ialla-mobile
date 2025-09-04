import { StyleSheet } from 'react-native';

const estilo = StyleSheet.create({
  entradaDeTexto: {
    height: 40,
    width: 327,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    color: '#000000',
  },
  textoClaro: {
    margin: 10,
    fontSize: 15,
    color: '#888888',
  },
  viewSuperior: {
    position: 'absolute',
    top: 80,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  viewInferior: {
    marginTop: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoDestaque: {
    fontSize: 24,
    textAlign: 'center',
    fontWeight: '600',
  },
  viewInferior2: {
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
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
  },
});

export default estilo;

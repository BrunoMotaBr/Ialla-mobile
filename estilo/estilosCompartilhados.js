import { StyleSheet } from "react-native";

const estilosCompartilhados = StyleSheet.create({
    botaoPretoGrande:{
        width: 327,
        height: 40,
        backgroundColor: '#1C1C1C',
        gap: 8,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 12,
        marginBottom: 12
    },
    botaoBrancoGrande:{
        width: 327,
        height: 40,
        backgroundColor: '#EEEEEE',
        gap: 8,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 7.5,
        marginBottom: 7.5
    },
    textoBrancoPDBotoes:{
        color: '#FFFFFF',
        fontWeight: 500,
        fontSize: 14,

    },
    textoPretoPDBotoes:{
        color: '#000000',
        fontWeight: 500,
        fontSize: 14,

    },
    imagemLogo:{
        width: 150,
        height: 150,
        borderRadius: 90
    },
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
  botoesAcoesPosts:{
    height: 50,
    width: 250,
    alignContent: 'center',
    justifyContent: 'center'
  },
  textoAcoesPosts:{
    textAlign: 'center'
  },
  tituloIALLA: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 25,
    paddingVertical: 10
  },
  caixaCabecalho:{flexDirection: 'row', justifyContent: 'center', marginLeft: 20},
  barraPesquisa:{
    borderWidth: 0.5,
    borderColor: '#9F98AF',
    borderStyle: 'solid',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10, 
    marginHorizontal: 7,
    width: 240,
  },
})

export default estilosCompartilhados
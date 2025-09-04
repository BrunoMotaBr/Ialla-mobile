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
})

export default estilosCompartilhados
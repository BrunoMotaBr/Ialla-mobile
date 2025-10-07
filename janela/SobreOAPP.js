import { View, Text, StyleSheet } from "react-native";
import FundoInicial from '../componentes/FundoInicial';
import Logo from "../componentes/ui/logo";
import CabecalhoComSeta from "../componentes/ui/cabecalhoTituloComSeta";


const SobreOAPP = () => {
    return(
        <FundoInicial alturaTopo={170} raio={56}>
            <CabecalhoComSeta
                titulo="Sobre o aplicativo"
            />
             <View style={estilo.card}>
                <View style={estilo.logoVersao}>
                    <Logo />
                    <Text style={estilo.versao}>Versão 1.0.0</Text>
                </View>

                <View style={estilo.linha}>
                    <Text style={estilo.titulo}>Fabricante: </Text>
                    <Text style={estilo.valor}>Synthech</Text>
                </View>
                <View style={estilo.linha}>
                    <Text style={estilo.titulo}>CNPJ: </Text>
                    <Text style={estilo.valor}>11.111.111/0001-11</Text>
                </View>
                <View style={estilo.linha}>
                    <Text style={estilo.titulo}>Contato: </Text>
                    <Text style={estilo.valor}>Synthech.suporte@gmail.com</Text>
                </View>

                <View style={estilo.linha}>
                    <Text style={estilo.titulo}>Distribuição: </Text>
                    <Text style={estilo.valor}>Play Store e App Store</Text>
                </View>

                <View style={estilo.linha}>
                    <Text style={estilo.titulo}>Plataforma: </Text>
                    <Text style={estilo.valor}>Android e iOS</Text>
                </View>
            </View>
            

        </FundoInicial>
    )
}

const estilo = StyleSheet.create({
    card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 20,
    // sombra leve
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    marginBottom: 280
  },

  // bloco centralizado: logo + versão
  logoVersao: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
  },
  versao: {
    marginTop: 12,
    fontSize: 14,
    color: "#6b6b6b",
    textAlign: "center",
  },

  // cada linha "rótulo: valor"
  linha: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 14,
  },
  titulo: {
    fontWeight: "700",
    fontSize: 15,
    color: "#1c1c1c",
  },
  valor: {
    fontSize: 15,
    color: "#1c1c1c",
    flexShrink: 1, // evita quebrar estranho em telas estreitas
  },
})

export default SobreOAPP
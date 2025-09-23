import {View, TouchableOpacity, StyleSheet} from 'react-native';
import { FaPen } from "react-icons/fa6";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import {EntradaTexto} from "../../componentes/ui/entradaDeTextoLoginCad"
import { useState } from 'react';
import FundoInicial from '../../componentes/FundoInicial';

const DadosPessoais = ({ navigation}) => {
    const [emailAtual, setEmailAtual] = useState();    
    const [dtNascimento, setDtNascimento] = useState();    
    const [genero, setGenero] = useState();

    return(
        <FundoInicial alturaTopo={170} raio={56}>
            <CabecalhoComSeta
                titulo="Dados pessoais"
            />

            <View>
                <View style={estilo.container}>
                    <EntradaTexto
                        rotulo="E-mail"
                        valor={emailAtual}
                        aoMudarTexto={setEmailAtual}
                        disabled={true}
                    /> 
                    <TouchableOpacity style={estilo.botao} onPress={() => navigation.navigate("AltEmail")}>
                        <FaPen />
                    </TouchableOpacity>
                </View>
                <View style={estilo.container}>           
                    <EntradaTexto
                        rotulo="Data de nascimento"
                        valor={dtNascimento}
                        aoMudarTexto={setDtNascimento}
                        disabled={true}
                    />  
                    <TouchableOpacity style={estilo.botao} onPress={() => navigation.navigate("AltDataNascimento")}>
                        <FaPen />
                    </TouchableOpacity>
                </View>
                <View style={estilo.container}>
                    <EntradaTexto
                        rotulo ="Gênero"
                        valor = {genero}
                        aoMudarTexto = {setGenero}
                        disabled={true}
                    />
                    <TouchableOpacity style={estilo.botao} onPress={() => navigation.navigate("AltGenero")}>
                        <FaPen />
                    </TouchableOpacity>
                </View>
                
               
            </View>

        </FundoInicial>
    )
}

const estilo = StyleSheet.create({
  container: {flexDirection: 'row', alignItems: 'center'},
  botao: {borderColor: "#CCCCCC", borderRadius: 8, borderWidth: 1, padding: 16, marginTop: 22, marginLeft: 5},
})

export default DadosPessoais
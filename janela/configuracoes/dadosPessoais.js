import {View} from 'react-native';
import BotaoGrande from "../../componentes/ui/BotaoGrande";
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
                <View>
                    <EntradaTexto
                        rotulo="E-mail"
                        valor={emailAtual}
                        aoMudarTexto={setEmailAtual}
                        disabled={true}
                    /> 
                </View>
                <View>           
                    <EntradaTexto
                        rotulo="Data de nascimento"
                        valor={dtNascimento}
                        aoMudarTexto={setDtNascimento}
                        disabled={true}
                    />  
                </View>
                <View>
                    <EntradaTexto
                        rotulo ="Gênero"
                        valor = {genero}
                        aoMudarTexto = {setGenero}
                        disabled={true}
                    />
                </View>
                
               
            </View>

        </FundoInicial>
    )
}

export default DadosPessoais
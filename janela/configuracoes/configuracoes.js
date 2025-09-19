import {Text, TouchableOpacity, TextInput, View, Alert} from 'react-native';
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import {EntradaTexto, estilos} from "../../componentes/ui/entradaDeTextoLoginCad"
import { useState } from 'react';
import FundoInicial from '../../componentes/FundoInicial';
import AlertaEscolha from '../../componentes/ui/AlertaEscolha'

const Configuracoes = ({ navigation}) => {
    const [pesquisar, setPesquisar] = useState();
    const [open, setOpen] = useState(false);

    function enviarEmail(){
        setOpen(true);
    }

    return(
        <FundoInicial alturaTopo={170} raio={56}>
            <CabecalhoComSeta
                titulo="Configurações"
            />

            <View>
                <EntradaTexto
                    valor={pesquisar}
                    aoMudarTexto={setPesquisar}
                /> 
                           
                <View>
                    <Text>Conta</Text>
                    <TouchableOpacity>
                        <Text>
                            Alterar e-mail
                        </Text>
                    </TouchableOpacity>
                </View>
                
                <AlertaEscolha
                    visivel={open}
                    modo="ok"
                    linhas={[
                        "Enviamos um e-mail para:",
                        email,
                        "Acesse e redefina sua senha!",
                    ]}
                    onEscolha={(res) => {
                        // res === "ok"
                        setOpen(false);
                    }}
                />
            </View>

        </FundoInicial>
    )
}

export default Configuracoes
import {Text, TouchableOpacity, TextInput, View, Alert} from 'react-native';
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import {EntradaTexto, estilos} from "../../componentes/ui/entradaDeTextoLoginCad"
import { useState } from 'react';
import FundoInicial from '../../componentes/FundoInicial';
import AlertaEscolha from '../../componentes/ui/AlertaEscolha'

const Cadastro = ({ navigation}) => {
    const [email, setEmail] = useState();
    const [open, setOpen] = useState(false);

    function enviarEmail(){
        setOpen(true);
    }

    return(
        <FundoInicial alturaTopo={170} raio={56}>
            <CabecalhoComSeta
                titulo="Esqueceu a senha?"
            />

            <View style={{alignItems: 'center',top: "20%" ,marginBottom:"150%"}}>
                <Text>
                    Digite o e-mail cadastrado para enviarmos 
                    o link de redefinição.
                </Text>
                <EntradaTexto
                    rotulo="E-mail"
                    valor={email}
                    aoMudarTexto={setEmail}
                />           

                <BotaoGrande
                    titulo='Enviar'
                    onPress={enviarEmail}
                />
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

export default Cadastro
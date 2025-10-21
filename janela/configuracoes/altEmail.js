import {Text, View, ActivityIndicator} from 'react-native';
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import {EntradaTexto} from "../../componentes/ui/entradaDeTextoLoginCad"
import { useState } from 'react';
import { useAuth } from "../../context/AuthContext";
import FundoInicial from '../../componentes/FundoInicial';
import AlertaEscolha from '../../componentes/ui/AlertaEscolha'

const AltEmail = () => {
    const {usuario} = useAuth();
    const [emailAtual, setEmailAtual] = useState(usuario.email);
    const [novoEmail, setNovoEmail] = useState();
    const [senha, setSenha] = useState();
    const [open, setOpen] = useState(false);
    const [carregando, setCarregando] = useState(false);
    

    function enviarEmail(){
        setOpen(true);
        setCarregando(true);
    }

    return(
        <FundoInicial alturaTopo={170} raio={56}>
            <CabecalhoComSeta
                titulo="Alterar e-mail"
            />
            <View style={{marginBottom: 350, alignItems: "center"}}>
                <Text style={{
                    fontWeight: '500',
                    fontSize: 16,
                    textAlign: 'center'
                }}>
                    Altere o e-mail vinculado à sua conta. 
                    Você precisará confirmar o novo e-mail 
                    para concluir a alteração.
                </Text>
                <View>
                    <EntradaTexto
                        rotulo="E-mail atual"
                        valor={emailAtual}
                        aoMudarTexto={setEmailAtual}
                        disabled={true}
                    /> 
                            
                    <EntradaTexto
                        rotulo="Novo e-mail"
                        valor={novoEmail}
                        aoMudarTexto={setNovoEmail}
                    />  

                    <EntradaTexto
                        rotulo ="Senha"
                        seguro = {true}
                        valor = {senha}
                        aoMudarTexto = {setSenha}
                    />

                    <BotaoGrande
                        titulo={carregando ? <ActivityIndicator /> : <Text>Alterar</Text>}
                        onPress={enviarEmail}
                        disabled={carregando || !senha}
                    />
                    
                    
                    <AlertaEscolha
                        visivel={open}
                        modo="ok"
                        linhas={[
                            "Enviamos um link de confirmação para",
                            novoEmail,
                            "Verifique sua caixa de entrada",
                            "para concluir a alteração."]}
                        onEscolha={(res) => {
                            setOpen(false);
                            setCarregando(false);
                        }}
                    />
                </View>
            </View>
        </FundoInicial>
    )
}

export default AltEmail
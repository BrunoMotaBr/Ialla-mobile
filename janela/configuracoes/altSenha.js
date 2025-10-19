import {Text, View, ActivityIndicator} from 'react-native';
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import {EntradaTexto} from "../../componentes/ui/entradaDeTextoLoginCad"
import { useState } from 'react';
import FundoInicial from '../../componentes/FundoInicial';
import AlertaEscolha from '../../componentes/ui/AlertaEscolha'
import SenhaHint from '../../componentes/ui/SenhaHint';

const AltSenha = () => {
    const [senhaAtual, setSenhaAtual] = useState();
    const [novaSenha, setNovaSenha] = useState();
    const [senha, setSenha] = useState();
    const [open, setOpen] = useState(false);
    const [carregando, setCarregando] = useState(false);
    

    function enviarSenha(){
        setOpen(true);
    }

    return(
        <FundoInicial alturaTopo={170} raio={56}>
            <CabecalhoComSeta
                titulo="Alterar senha"
            />
            <View style={{marginBottom: 350, alignItems: 'center'}}>
                <Text style={{
                    fontWeight: '500',
                    fontSize: 16,
                    textAlign: 'center'
                }}>
                    Por segurança, você precisa informar sua 
                    senha atual antes de definir uma nova.
                    {'\n'}
                    Sua senha é pessoal e intransferível. 
                    Mantenha-a em sigilo para proteger sua conta.
                </Text>
                <View>
                    <EntradaTexto
                        rotulo="Senha atual"
                        valor={senhaAtual}
                        aoMudarTexto={setSenhaAtual}
                        seguro={true}
                        mostrarOlhoSenha
                    />

                    <View style={{position: 'relative'}}>
                        <EntradaTexto
                            rotulo="Nova senha"
                            valor={novaSenha}
                            aoMudarTexto={setNovaSenha}
                            seguro={true}
                            mostrarOlhoSenha
                            />
                        <SenhaHint
                            esquerda={75}
                            tamanhoBox={230}
                            topo={-3}
                        />
                    </View>

                    <EntradaTexto
                        rotulo ="Confirme a nova senha"
                        seguro = {true}
                        valor = {senha}
                        aoMudarTexto = {setSenha}
                        mostrarOlhoSenha
                    />

                    <BotaoGrande
                        titulo={carregando ? <ActivityIndicator /> : <Text>Alterar</Text>}
                        onPress={enviarSenha}
                        disabled={carregando || !senha}
                    />
                    
                    
                    <AlertaEscolha
                        visivel={open}
                        modo="ok"
                        linhas={[
                            "Sua senha foi alterada com sucesso.",
                            "Use a nova senha na próxima vez que fizer login."]}
                        onEscolha={(res) => {
                            // res === "ok"
                            setOpen(false);
                        }}
                    />
                </View>
            </View>
        </FundoInicial>
    )
}

export default AltSenha
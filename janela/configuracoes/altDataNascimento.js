import {Text, View, ActivityIndicator} from 'react-native';
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import {EntradaTexto} from "../../componentes/ui/entradaDeTextoLoginCad"
import { useState } from 'react';
import FundoInicial from '../../componentes/FundoInicial';
import AlertaEscolha from '../../componentes/ui/AlertaEscolha'

const AltDataNascimento = () => {
    const [dataNascimento, setDataNascimento] = useState();
    const [open, setOpen] = useState(false);
    const [carregando, setCarregando] = useState(false);
    

    function enviar(){
        setOpen(true);
    }

    return(
        <FundoInicial alturaTopo={170} raio={56}>
            <CabecalhoComSeta
                titulo="Alterar data de nascimento"
            />
            <View style={{marginBottom: 500}}>
                <Text style={{
                    fontWeight: '500',
                    fontSize: 16,
                    textAlign: 'center'
                }}>
                    Atualize sua data de nascimento. Isso nos ajuda a manter sua conta adequada 
                    à sua idade e segura para você.
                </Text>
                <View>
                    <EntradaTexto
                        rotulo="Data de nascimento"
                        valor={dataNascimento}
                        aoMudarTexto={setDataNascimento}
                    /> 
                            
                    <BotaoGrande
                        titulo={carregando ? <ActivityIndicator /> : <Text>Alterar</Text>}
                        onPress={enviar}
                        disabled={carregando || !dataNascimento}
                    />
                    
                    
                    <AlertaEscolha
                        visivel={open}
                        modo="ok"
                        linhas={[
                            "Sua data de nascimento foi alterada com sucesso."]}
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

export default AltDataNascimento
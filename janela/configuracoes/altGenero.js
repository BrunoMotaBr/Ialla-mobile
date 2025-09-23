import {Text, View, ActivityIndicator} from 'react-native';
import { RadioButton } from "react-native-paper";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import estilo from '../login-cadastro/login.style';
import { estilos } from '../../componentes/ui/entradaDeTextoLoginCad';
import { useState } from 'react';
import FundoInicial from '../../componentes/FundoInicial';
import AlertaEscolha from '../../componentes/ui/AlertaEscolha'

const AltGenero = () => {
    const [genero, setGenero] = useState();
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
            <View style={{marginBottom: 540}}>
                <Text style={{
                    fontWeight: '500',
                    fontSize: 16,
                    textAlign: 'center'
                }}>
                    Altere seu gênero.Essa informação ajuda a personalizar 
                    sua experiência no nosso aplicativo.
                </Text>
                <View>
                    <View>
                        <Text style={estilo.textoClaro}>Gênero</Text>
                        <RadioButton.Group
                        style={estilos.campo}
                        onValueChange={setGenero} value={genero}>
                            <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                <RadioButton value='f'/>
                                <Text style={{color: '#888888'}}>Feminino</Text>

                                <RadioButton value='m'/>
                                <Text style={{color: '#888888'}}>Masculino</Text>

                                <RadioButton value='o'/>
                                <Text style={{color: '#888888'}}>Prefiro não dizer</Text>
                            </View>
                        </RadioButton.Group>
                    </View>
                    
                            
                    <BotaoGrande
                        titulo={carregando ? <ActivityIndicator /> : <Text>Alterar</Text>}
                        onPress={enviar}
                        disabled={carregando || !genero}
                    />
                    
                    
                    <AlertaEscolha
                        visivel={open}
                        modo="ok"
                        linhas={[
                            "Seu gênero foi alteradao com sucesso."]}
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

export default AltGenero
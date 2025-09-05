import {Text, TouchableOpacity, TextInput, View, Alert} from 'react-native';
import { RadioButton } from "react-native-paper";
import DropDownPicker from "react-native-dropdown-picker";
import { useState } from 'react';
import FundoInicial from '../../componentes/FundoInicial';
import estilo from './login.style';
import estilosCompartilhados from '../../estilo/estilosCompartilhados';

const Cadastro = ({ navigation}) => {
    //const { email } = route.params;
    const [nome, setNome] = useState('');
    const [sobreNome, setSobreNome] = useState('');
    const [sexo, setSexo] = useState('');
    const [dtNascimento, setDtNascimento] = useState('');
    const [cidade, setCidade] = useState('');
    const [estado, setEstado] = useState('');
    const [senha, setSenha] = useState('');
    const [cSenha, setCSenha] = useState('');
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(null);
    const [estados, setEstados] = useState([
                                { label: "AC", value: "AC" },
                                { label: "AL", value: "AL" },
                                { label: "AP", value: "AP" },
                                { label: "AM", value: "AM" },
                                { label: "BA", value: "BA" },
                                { label: "CE", value: "CE" },
                                { label: "DF", value: "DF" },
                                { label: "ES", value: "ES" },
                                { label: "GO", value: "GO" },
                                { label: "MA", value: "MA" },
                                { label: "MT", value: "MT" },
                                { label: "MS", value: "MS" },
                                { label: "MG", value: "MG" },
                                { label: "PA", value: "PA" },
                                { label: "PB", value: "PB" },
                                { label: "PR", value: "PR" },
                                { label: "PE", value: "PE" },
                                { label: "PI", value: "PI" },
                                { label: "RJ", value: "RJ" },
                                { label: "RN", value: "RN" },
                                { label: "RS", value: "RS" },
                                { label: "RO", value: "RO" },
                                { label: "RR", value: "RR" },
                                { label: "SC", value: "SC" },
                                { label: "SP", value: "SP" },
                                { label: "SE", value: "SE" },
                                { label: "TO", value: "TO" },
                            ]);
    

    function formatarParaISO(dataBruta) {
        const dataSemBarra = dataBruta.split('/');
        return `${dataSemBarra[2]}-${dataSemBarra[1]}-${dataSemBarra[0]}`;
    }
    function voltarLogin(){
        navigation.navigate('Login');
    }

    async function irParaEstilosMusicais(){
        setEstado(value);
        const dataNova = formatarParaISO(dtNascimento)
        Alert.alert("Cadastro realizado", `Bem vindo ${nome}`)
        navigation.navigate('Estilos'/*, { idUsuario }*/);
    }

    function dtFormatacao(n){
        let dataLimpa = n.replace(/\D/g, '');
        let formatado = '';
        for(let i = 0; i < dataLimpa.length && i < 8; i++){
            if(i > 0 && i % 2 === 0 && i < 6){formatado += '/'}
            formatado += dataLimpa[i];
        }
        setDtNascimento(formatado)

    }


    return(
        <FundoInicial alturaTopo={70} raio={56}>

            <View style={estilo.viewInferior2}>

                <View>
                    <Text style={estilo.textoClaro}>Nome</Text>
                    <TextInput
                        placeholder=''
                        placeholderTextColor='#9E9E9E'
                        value={nome}
                        onChangeText={setNome}
                        style={estilosCompartilhados.entradaDeTexto}
                    />
                </View>
                <View>
                    <Text style={estilo.textoClaro}>Sobrenome</Text>
                    <TextInput
                        placeholder=''
                        placeholderTextColor='#9E9E9E'
                        value={sobreNome}
                        onChangeText={setSobreNome}
                        style={estilosCompartilhados.entradaDeTexto}
                    />
                </View>
                <View>
                    <Text style={estilo.textoClaro}>Sexo</Text>
                    <RadioButton.Group onValueChange={setSexo} value={sexo}>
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
                <View>
                    <Text style={estilo.textoClaro}>Data de Nascimento</Text>
                    <TextInput
                        placeholder='DD/ MM/ AAAA'
                        placeholderTextColor='#9E9E9E'
                        value={dtNascimento}
                        onChangeText={(n) => dtFormatacao(n)}
                        style={estilosCompartilhados.entradaDeTexto}
                    />
                </View>
                <View>
                    <Text style={estilo.textoClaro}>Cidade</Text>
                    <TextInput
                        placeholder=''
                        placeholderTextColor='#9E9E9E'
                        value={cidade}
                        onChangeText={setCidade}
                        style={estilosCompartilhados.entradaDeTexto}
                    />
                </View>
                <View>
                    <Text style={estilo.textoClaro}>Estado</Text>
                    <DropDownPicker
                        listMode="MODAL"
                        open={open}
                        value={value}
                        items={estados}
                        setOpen={setOpen}
                        setValue={setValue}
                        setItems={setEstados}
                        placeholder="Selecione a UF"
                        style={estilosCompartilhados.entradaDeTexto}
                        // modal
                        modalTitle="Escolha seu estado"
                        modalProps={{ animationType: "slide", transparent: true, presentationStyle: "overFullScreen"}}
                        modalContentContainerStyle={{ flex: 1,
                            backgroundColor: "rgba(255, 255, 255, 0.5)", // fundo semi-transparente
                            justifyContent: "center",
                            padding: 16,
                            top: 110,
                            borderTopLeftRadius: 56,
                            borderTopRightRadius: 0,}}
                        // lista do modal
                        listItemContainerStyle={{ paddingVertical: 6}}
                        listItemLabelStyle={{ fontSize: 16}}
                        /*dropDownContainerStyle={styles.dropdownContainer}*/
                    />
                </View>
                <View>
                    <Text style={estilo.textoClaro}>Senha</Text>
                    <TextInput
                        placeholder='* * * * * * *'
                        placeholderTextColor='#9E9E9E'
                        value={senha}
                        onChangeText={setSenha}
                        style={estilosCompartilhados.entradaDeTexto}
                        secureTextEntry
                    />
                </View>
                <View>
                    <Text style={estilo.textoClaro}>Confirmar senha</Text>
                    <TextInput
                        placeholder='* * * * * * *'
                        placeholderTextColor='#9E9E9E'
                        value={cSenha}
                        onChangeText={setCSenha}
                        style={estilosCompartilhados.entradaDeTexto}
                        secureTextEntry
                    />
                </View>
                <TouchableOpacity style={estilosCompartilhados.botaoPretoGrande} onPress={irParaEstilosMusicais}>
                    <Text style={estilosCompartilhados.textoBrancoPDBotoes}>Cadastrar</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={voltarLogin} style={{marginBottom: 50}}>
                    <Text style={estilo.textoClaro}>
                        Já possui uma conta? 
                        <Text style={{ fontWeight: "800" }}>
                            {' '}Entre
                        </Text>
                    </Text>
                </TouchableOpacity>
            </View>

        </FundoInicial>
    )
}

export default Cadastro
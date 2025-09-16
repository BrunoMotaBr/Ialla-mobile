import {Text, TouchableOpacity, TextInput, View, Alert, Image } from 'react-native';
import { useState } from 'react';
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import Logo from '../../componentes/ui/logo';
import {EntradaTexto} from "../../componentes/ui/entradaDeTextoLoginCad"
import {verificarEmailDisponivel} from '../../src/services/usuarios'; // (ok)
import {abrirLink} from './funcoes-login-cadastro'
import FundoInicial from '../../componentes/FundoInicial';
import estilo from './login.style';
import estilosCompartilhados from '../../estilo/estilosCompartilhados';

const CadastroEmail = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const paraOnde = 'Login';

  function voltarLogin(){
        navigation.navigate('Login');
  }

  async function verificarEmailContinuarCadastro() {
    navigation.navigate('Cadastro');
  }

  return (
    <FundoInicial>
      <View style={estilo.viewSuperior}>
        <Logo />
      </View>

      <View style={estilo.viewInferior}>
        <Text style={estilo.textoDestaque}>Criar uma conta</Text>

        <Text
          style={estilo.textoClaro}
        > <Text style={{fontSize: 14}}>
              Insira seu e-mail para se cadastrar neste aplicativo
          </Text>
        </Text>

        <EntradaTexto
          rotulo="E-mail"
          placeholder='Digite seu Email'
          valor={email}
          aoMudarTexto={setEmail}
        />

        <BotaoGrande 
          titulo='Continuar' 
          onPress={verificarEmailContinuarCadastro}/>

        <Text style={estilo.textoClaro}>ou</Text>

        <BotaoGrande 
          titulo="Continuar com o Google "
          onPress={() => Alert.alert("Google", "Em breve.")} 
          claro={true}   
        /> 
        
        <BotaoGrande 
          titulo="Continuar com a Apple "
          onPress={() => Alert.alert("Apple", "Em breve.")} 
          claro={true}   
        /> 

        <TouchableOpacity onPress={abrirLink} style={{marginVertical: 10}}>
          <View>
            <Text style={estilo.textoClaro}>
              <Text style={{textAlign: 'center', fontSize: 12}}>
                Ao clicar em continuar, você 
                concorda com os nossos 
                <Text style={{ fontWeight: "800" }}> 
                  {"\n"}Termos de Serviço 
                </Text>
                {" "}e com a{" "}
                <Text style={{ fontWeight: "800" }}>
                  Política de Privacidade
                </Text>
              </Text>
            </Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={voltarLogin} style={{marginBottom: 120}}>
          <Text style={estilo.textoClaro}>
            Já possui uma conta?  
            <Text style={{ fontWeight: "800" }}>
              {' '}Entre
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </FundoInicial>
  );
};

export default CadastroEmail;

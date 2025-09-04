// janela/cadastro/cadastroEmail.js
import {Text, TouchableOpacity, TextInput, View, Alert, Image } from 'react-native';
import { useState } from 'react';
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
    <FundoInicial alturaTopo={240} raio={56}>
      <View style={estilo.viewSuperior}>
        <Image />
        <Text>Logo Ialla</Text>
      </View>

      <View style={estilo.viewInferior3}>
        <Text style={estilo.textoDestaque}>Criar uma conta</Text>

        <Text
          style={estilo.textoClaro}
        > <Text style={{textAlign:'center'}}>
              Insira seu e-mail para se cadastrar neste aplicativo
          </Text>
        </Text>

        <View>
          <Text style={estilo.textoClaro}>E-mail</Text>
          <TextInput
            placeholder='Digite seu Email'
            placeholderTextColor='#9E9E9E'
            value={email}
            onChangeText={setEmail}
            style={estilo.entradaDeTexto}
          />
        </View>

        <TouchableOpacity style={estilosCompartilhados.botaoPretoGrande} onPress={verificarEmailContinuarCadastro}>
          <Text style={estilosCompartilhados.textoBrancoPDBotoes}>Continuar</Text>
        </TouchableOpacity>

        <Text style={estilo.textoClaro}>ou</Text>

        <TouchableOpacity
          style={estilosCompartilhados.botaoBrancoGrande}
          onPress={verificarEmailContinuarCadastro}
        >
          <Text style={estilosCompartilhados.textoPretoPDBotoes}>
            Continuar com o Google
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={estilosCompartilhados.botaoBrancoGrande}
          onPress={verificarEmailContinuarCadastro}
        >
          <Text style={estilosCompartilhados.textoPretoPDBotoes}>
            Continuar com a Apple
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={abrirLink} style={{marginVertical: 10}}>
          <View style={{ alignItems: 'center' }}>
            <Text style={estilo.textoClaro}>
              <Text style={{textAlign: 'center'}}>
                Ao clicar em continuar, você 
                concorda com os{'\n'} nossos 
                <Text style={{ fontWeight: "800" }}> 
                  Termos de Serviço 
                </Text>
                e com a 
                <Text style={{ fontWeight: "800" }}>
                  {'\n'}
                  Política de Privacidade
                </Text>
              </Text>
            </Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={voltarLogin} style={{marginBottom: 70}}>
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

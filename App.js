import {NavigationContainer} from '@react-navigation/native';
import { AuthProvider } from "./context/AuthContext";
import { LocationProvider } from "./context/LocationContext";
import {createStackNavigator} from '@react-navigation/stack';

import Menu from './janela/menu';
import TextoLegal from './janela/TextoLegal';
import SobreOAPP from './janela/SobreOAPP';
import PerguntasFrequentes from './janela/configuracoes/perguntasFrequentes';
import TelaLogin from './janela/login-cadastro/telalogin';
import CadastroEmail from './janela/login-cadastro/cadastroEmail';
import Cadastro from './janela/login-cadastro/cadastro'
import Estilos from './janela/login-cadastro/estilos';
import EsqueceuSenha from './janela/login-cadastro/esqueceuSenha';

const Stack = createStackNavigator();

const App = () =>{
  return(
    <AuthProvider>
      <LocationProvider>
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Login">
                <Stack.Screen name="Login" component={TelaLogin}
                options={{headerShown:false}}/>
                <Stack.Screen name="Menu" component={Menu}
                options={{headerShown:false}}/>
                <Stack.Screen name="CadastroEmail" component={CadastroEmail} 
                options={{headerShown:false}}/>
                <Stack.Screen name="Cadastro" component={Cadastro}
                  options={{headerShown:false}}/>
                <Stack.Screen name="Estilos" component={Estilos}
                options={{headerShown:false}}/>
                <Stack.Screen name="EsqueceuSenha" component={EsqueceuSenha}
                options={{headerShown:false}}/>
                <Stack.Screen name="SobreOAPP" component={SobreOAPP}
                options={{headerShown:false}}/>
                <Stack.Screen name="PerguntasFrequentes" component={PerguntasFrequentes}
                options={{headerShown:false}}/>
                <Stack.Screen
                  name="TextoLegal"
                  component={TextoLegal}
                  options={{headerShown:false}}
                />
            </Stack.Navigator>
        </NavigationContainer>
      </LocationProvider>
    </AuthProvider>
  )
}

export default App

import {NavigationContainer} from '@react-navigation/native';
import { AuthProvider } from "./context/AuthContext";
import {createStackNavigator} from '@react-navigation/stack';

import Menu from './janela/menu';
import TelaLogin from './janela/login-cadastro/telalogin';
import Configuracoes from './janela/configuracoes/configuracoes';
import CadastroEmail from './janela/login-cadastro/cadastroEmail';
import Cadastro from './janela/login-cadastro/cadastro'
import Estilos from './janela/login-cadastro/estilos';
import EsqueceuSenha from './janela/login-cadastro/esqueceuSenha';

const Stack = createStackNavigator();

const App = () =>{
  return(
    <AuthProvider>
      <NavigationContainer>
          <Stack.Navigator initialRouteName="Configuracoes">
            <Stack.Screen name="Configuracoes" component={Configuracoes}
              options={{headerShown:false}}/>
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
          </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  )
}

export default App

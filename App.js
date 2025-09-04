import {NavigationContainer} from '@react-navigation/native';
import { AuthProvider } from "./context/AuthContext";
import {createStackNavigator} from '@react-navigation/stack';

import Menu from './janela/menu';
import TelaLogin from './janela/login-cadastro/telalogin';
import CadastroEmail from './janela/login-cadastro/cadastroEmail';
import Cadastro from './janela/login-cadastro/cadastro'
import Estilos from './janela/login-cadastro/estilos';


const Stack = createStackNavigator();

const App = () =>{
  return(
    <AuthProvider>
    <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
            <Stack.Screen name="Login" component={TelaLogin}
            options={{headerShown:false}}/>
            <Stack.Screen name="Menu" component={Menu}
            options={{headerShown:false}}/>
            <Stack.Screen name="CadastroEmail" component={CadastroEmail} 
            options={{headerShown:true,
              title: "Cadastre-se", 
              headerStyle: { backgroundColor: "#1C1C1C",
                elevation: 0,       // Android (remove sombra)
                shadowOpacity: 0,   // iOS (remove sombra)
                borderBottomWidth: 0
              },
              headerTintColor: "#fff",
              headerTitleStyle: { fontWeight: "bold" },
              headerTitleAlign: "center", 
            
            }}/>
            <Stack.Screen name="Cadastro" component={Cadastro}
              options={{headerShown:true,
              title: "Cadastre-se", 
              headerStyle: { backgroundColor: "#1C1C1C",
                elevation: 0,       // Android (remove sombra)
                shadowOpacity: 0,   // iOS (remove sombra)
                borderBottomWidth: 0
              },
              headerTintColor: "#fff",
              headerTitleStyle: { fontWeight: "bold" },
              headerTitleAlign: "center", 
            
            }}/>
            <Stack.Screen name="Estilos" component={Estilos}
            options={{headerShown:false}}/>
        </Stack.Navigator>
    </NavigationContainer>
    </AuthProvider>
  )
}

export default App

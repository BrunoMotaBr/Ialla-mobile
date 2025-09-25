import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as NavigationBar from 'expo-navigation-bar';
import { StatusBar } from 'expo-status-bar';

import { AuthProvider } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';
import RouteGuard from './componentes/RouteGuard';

import AlterarAcesso from './janela/login-cadastro/AlterarAcesso';
import Menu from './janela/menu';
import TextoLegal from './janela/TextoLegal';
import SobreOAPP from './janela/SobreOAPP';
import PerguntasFrequentes from './janela/configuracoes/perguntasFrequentes';
import TelaLogin from './janela/login-cadastro/telalogin';
import CadastroEmail from './janela/login-cadastro/cadastroEmail';
import Cadastro from './janela/login-cadastro/cadastro';
import Estilos from './janela/login-cadastro/estilos';
import EsqueceuSenha from './janela/login-cadastro/esqueceuSenha';

const Stack = createStackNavigator();

// Deep link: ialla://alterar-acesso/senha/ABC123
const linking = {
  prefixes: ['ialla://', 'https://ialla.app'],
  config: {
    screens: {
      Login: 'login',
      Menu: 'app',
      AlterarAcesso: 'alterar-acesso/:modo?/:token?',
    },
  },
};

export default function App() {
  useEffect(() => {
    if (Platform.OS === 'android') {
      (async () => {
        try { await NavigationBar.setVisibilityAsync('immersive'); } catch {}
        try { await NavigationBar.setButtonStyleAsync('dark'); } catch {}
      })();
    }
  }, []);

  return (
    <AuthProvider>
      <LocationProvider>
        <StatusBar style="dark" />
        <NavigationContainer linking={linking}>
          <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Login" component={TelaLogin} />
            <Stack.Screen name="Menu" component={Menu}/>
              {/*() => (
                <RouteGuard>
                  <Menu />
                </RouteGuard>
              )*/}
            {/*</Stack.Screen>*/}

            <Stack.Screen name="CadastroEmail" component={CadastroEmail} />
            <Stack.Screen name="Cadastro" component={Cadastro} />
            <Stack.Screen name="Estilos" component={Estilos} />
            <Stack.Screen name="EsqueceuSenha" component={EsqueceuSenha} />
            <Stack.Screen name="SobreOAPP" component={SobreOAPP} />
            <Stack.Screen name="PerguntasFrequentes" component={PerguntasFrequentes} />
            <Stack.Screen name="TextoLegal" component={TextoLegal} />
            <Stack.Screen
              name="AlterarAcesso"
              component={AlterarAcesso}
              options={{ presentation: 'modal' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </LocationProvider>
    </AuthProvider>
  );
}

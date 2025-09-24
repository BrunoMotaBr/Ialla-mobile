import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as NavigationBar from 'expo-navigation-bar';
import { StatusBar } from 'expo-status-bar';

import { AuthProvider } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';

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

export default function App() {
  useEffect(() => {
    if (Platform.OS === 'android') {
      // Mantém apenas o que não gera warning em edge-to-edge
      (async () => {
        try {
          await NavigationBar.setVisibilityAsync('immersive');
        } catch {}
        try {
          await NavigationBar.setButtonStyleAsync('dark');
        } catch {}
        // Não chamar setBehaviorAsync / setBackgroundColorAsync para evitar WARNs em edge-to-edge
      })();
    }
  }, []);

  return (
    <AuthProvider>
      <LocationProvider>
        <StatusBar style="dark" />
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Login" component={TelaLogin} />
            <Stack.Screen name="Menu" component={Menu} />
            <Stack.Screen name="CadastroEmail" component={CadastroEmail} />
            <Stack.Screen name="Cadastro" component={Cadastro} />
            <Stack.Screen name="Estilos" component={Estilos} />
            <Stack.Screen name="EsqueceuSenha" component={EsqueceuSenha} />
            <Stack.Screen name="SobreOAPP" component={SobreOAPP} />
            <Stack.Screen name="PerguntasFrequentes" component={PerguntasFrequentes} />
            <Stack.Screen name="TextoLegal" component={TextoLegal} />
          </Stack.Navigator>
        </NavigationContainer>
      </LocationProvider>
    </AuthProvider>
  );
}

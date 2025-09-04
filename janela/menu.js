import React from "react";
import { NavigationIndependentTree } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";

import QRCode from "./qrcode";
import Home from "./feed/home";
import PlaceChat from "./PlaceChat";
import Notificacoes from "./Notificacoes";
import MeusEventos from "./MeusEventos";
import Favoritos from "./Favoritos";
import Explorar from "./explorar";
import DetalheEvento from "./DetalheEvento";
import Perfil from "./Perfil";
import PerfilEditar from "./perfilEditar";
import Stories from "./feed/stories";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function Tabs() {
  return (
    <Tab.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
      <Tab.Screen name="MeusEventos" component={MeusEventos} options={{ title: "Meus eventos" }} />
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="QRCode" component={QRCode} options={{ title: "QR Code" }} />
      <Tab.Screen name="Favoritos" component={Favoritos} />
      <Tab.Screen name="Notificacoes" component={Notificacoes} options={{ title: "Notificações" }} />
      <Tab.Screen
        name="Chat"
        component={PlaceChat}
        initialParams={{ roomId: "local_padrao", titulo: "Chat do Local" }}
      />
    </Tab.Navigator>
  );
}

export default function Menu() {
  return (
    <NavigationIndependentTree>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs" component={Tabs} />
        <Stack.Screen name="Perfil" component={Perfil} />
        <Stack.Screen name="PerfilEditar" component={PerfilEditar} />
        <Stack.Screen name="Explorar" component={Explorar} />
        <Stack.Screen name="DetalheEvento" component={DetalheEvento} />
        <Stack.Screen name="Stories" component={Stories} />
      </Stack.Navigator>
    </NavigationIndependentTree>
  );
}

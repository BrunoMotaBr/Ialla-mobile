import React from "react";
import { NavigationIndependentTree } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { Feather, MaterialIcons, AntDesign, MaterialCommunityIcons } from '@expo/vector-icons';

import QRCode from "./dentroDoEvento/qrcode";
import Home from "./feed/home";
import Eventos from "./eventos/eventos";
import ListaDeChat from "./feed/ListaDeChat";
import Chat from "./feed/Chat";
import NovoPost from "./novoPost/novoPost";
import NovoStory from "./feed/NovoStory";
import Notificacoes from "./feed/Notificacoes";
import DentroDoEvento from "./dentroDoEvento/dentroDoEvento"
import Configuracoes from "./configuracoes/configuracoes";
import AltEmail from "./configuracoes/altEmail";
import AltGenero from "./configuracoes/altGenero";
import AltDataNascimento from "./configuracoes/altDataNascimento";
import DadosPessoais from "./configuracoes/dadosPessoais";
import EditarPerfil from "./perfil/EditarPerfil";
import Explorar from "./explorar";
import DetalheDoEvento from "./detalhesDoEvento/DetalheEvento";
import Perfil from "./perfil/Perfil";
import Stories from "./feed/stories";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function Tabs() {
  return (
    <Tab.Navigator initialRouteName="Home" screenOptions={{ headerShown: false , tabBarShowLabel: false, }}>
      <Tab.Screen name="Home" component={Home} options={{
        tabBarIcon: ({ color }) => (
          <Feather name="home" size={30} color={color} />
        ),}}/>
      <Tab.Screen name="Eventos" component={Eventos} options={{
        tabBarIcon: ({ color}) => (
          <MaterialIcons name="my-location" size={30} color={color} />
        ),}}/>
      <Tab.Screen name="NovoPost" component={NovoPost} options={{
        tabBarIcon: ({ color}) => (
          <AntDesign name="plus" size={30} color={color} />
        ),}}/>
      <Tab.Screen name="DentroDoEvento" component={DentroDoEvento} options={{
        tabBarIcon: ({ color}) => (
          <MaterialCommunityIcons name="ticket-outline" size={30} color={color} />
        ),}}/>
      <Tab.Screen name="Perfil" component={Perfil} options={{
        tabBarIcon: ({ color}) => (
          <Feather name="user" size={30} color={color} />
        ),}}/>
    </Tab.Navigator>
  );
}

export default function Menu() {
  return (
    <NavigationIndependentTree>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs" component={Tabs} />
        <Stack.Screen name="AltEmail" component={AltEmail} />
        <Stack.Screen name="AltGenero" component={AltGenero} />
        <Stack.Screen name="AltDataNascimento" component={AltDataNascimento} />
        <Stack.Screen name="DadosPessoais" component={DadosPessoais} />
        <Stack.Screen name="Explorar" component={Explorar} />
        <Stack.Screen name="DetalheDoEvento" component={DetalheDoEvento} />
        <Stack.Screen name="Configuracoes" component={Configuracoes} />
        <Stack.Screen name="Stories" component={Stories} />
        <Stack.Screen name="EditarPerfil" component={EditarPerfil} />
        <Stack.Screen name="QRCode" component={QRCode} options={{headerShown:true, title: ""}}/>
        <Stack.Screen name="ListaDeChat" component={ListaDeChat}/>
        <Stack.Screen name="Chat" component={Chat}/>
        <Stack.Screen name="Notificacoes" component={Notificacoes} options={{headerShown:false}}/>
        <Stack.Screen name="NovoStory" component={NovoStory} options={{headerShown:false}}/>
      </Stack.Navigator>
    </NavigationIndependentTree>
  );
}

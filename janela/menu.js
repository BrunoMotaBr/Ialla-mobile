// janela/menu.js
import React from "react";
import { View } from "react-native";
import { NavigationIndependentTree } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import {
  AntDesign,
  Feather,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { SquareUser } from "lucide-react-native";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";

import QRCode from "./dentroDoEvento/qrcode";
import Home from "./feed/home";
import Eventos from "./eventos/eventos";
import ListaDeChat from "./feed/ListaDeChat";
import Chat from "./feed/Chat";
import NovoPost from "./novoPost/novoPost";
import NovoStory from "./feed/NovoStory";
import Notificacoes from "./feed/Notificacoes";
import DentroDoEvento from "./dentroDoEvento/dentroDoEvento";
import Configuracoes from "./configuracoes/configuracoes";
import AltEmail from "./configuracoes/altEmail";
import AltSenha from "./configuracoes/altSenha";
import AltGenero from "./configuracoes/altGenero";
import AltDataNascimento from "./configuracoes/altDataNascimento";
import Bloqueados from "./configuracoes/bloqueados";
import FaleConosco from "./configuracoes/faleConosco";
import AntesDePartir from "./configuracoes/excluirConta/antesDePartir";
import ExcluirConta from "./configuracoes/excluirConta/excluirConta";
import DadosPessoais from "./configuracoes/dadosPessoais";
import EditarPerfil from "./perfil/EditarPerfil";
import Explorar from "./explorar";
import DetalheDoEvento from "./detalhesDoEvento/DetalheEvento";
import Cardapio from "./detalhesDoEvento/cardapio";
import Confirmadas from "./detalhesDoEvento/confirmadas";
import Perfil from "./perfil/Perfil";
import Stories from "./feed/stories";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function GradientMask({ children, size = 30, focused }) {
  const colors = focused ? ["#FF7A00", "#FFD400"] : ["#BDBDBD", "#E0E0E0"];
  return (
    <MaskedView
      maskElement={
        <View style={{ alignItems: "center", justifyContent: "center" }}>
          {children}
        </View>
      }
    >
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ width: size, height: size }}
      />
    </MaskedView>
  );
}

function IconComTraco({ children, focused }) {
  return (
    <View
      style={{
        width: 60,
        height: "100%",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: 8,
      }}
    >
      {focused && (
        <LinearGradient
          colors={["#FF7A00", "#FFD400"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            position: "absolute",
            top: 2,
            width: 34,
            height: 3,
            borderRadius: 2,
          }}
        />
      )}
      {children}
    </View>
  );
}

function Tabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: { paddingVertical: 25 },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <IconComTraco focused={focused}>
              <GradientMask focused={focused} size={30}>
                <Ionicons name="home-outline" size={30} color="#000" />
              </GradientMask>
            </IconComTraco>
          ),
        }}
      />

      <Tab.Screen
        name="Eventos"
        component={Eventos}
        options={{
          tabBarIcon: ({ focused }) => (
            <IconComTraco focused={focused}>
              <GradientMask focused={focused} size={30}>
                <Feather name="search" size={30} color="#000" />
              </GradientMask>
            </IconComTraco>
          ),
        }}
      />

      <Tab.Screen
        name="NovoPost"
        component={NovoPost}
        options={{
          tabBarIcon: ({ focused }) => (
            <IconComTraco focused={focused}>
              <GradientMask focused={focused} size={32}>
                <AntDesign name="plus-square" size={32} color="#000" />
              </GradientMask>
            </IconComTraco>
          ),
        }}
      />

      <Tab.Screen
        name="DentroDoEvento"
        component={DentroDoEvento}
        options={{
          tabBarIcon: ({ focused }) => (
            <IconComTraco focused={focused}>
              <GradientMask focused={focused} size={30}>
                <Ionicons name="ticket-outline" size={30} color="#000" />
              </GradientMask>
            </IconComTraco>
          ),
        }}
      />

      <Tab.Screen
        name="Perfil"
        component={Perfil}
        options={{
          tabBarIcon: ({ focused }) => (
            <IconComTraco focused={focused}>
              <GradientMask focused={focused} size={30}>
                <SquareUser size={30} color="#000" />
              </GradientMask>
            </IconComTraco>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function Menu() {
  return (
    <NavigationIndependentTree>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs" component={Tabs} />
        <Stack.Screen name="AltEmail" component={AltEmail} />
        <Stack.Screen name="AltSenha" component={AltSenha} />
        <Stack.Screen name="AltGenero" component={AltGenero} />
        <Stack.Screen name="AltDataNascimento" component={AltDataNascimento} />
        <Stack.Screen name="Bloqueados" component={Bloqueados} />
        <Stack.Screen name="Cardapio" component={Cardapio} />
        <Stack.Screen name="ExcluirConta" component={ExcluirConta} />
        <Stack.Screen name="AntesDePartir" component={AntesDePartir} />
        <Stack.Screen name="FaleConosco" component={FaleConosco} />
        <Stack.Screen name="DadosPessoais" component={DadosPessoais} />
        <Stack.Screen name="Explorar" component={Explorar} />
        <Stack.Screen name="DetalheDoEvento" component={DetalheDoEvento} />
        <Stack.Screen name="Confirmadas" component={Confirmadas} />
        <Stack.Screen name="Configuracoes" component={Configuracoes} />
        <Stack.Screen name="Stories" component={Stories} />
        <Stack.Screen name="EditarPerfil" component={EditarPerfil} />
        <Stack.Screen name="QRCode" component={QRCode} options={{ headerShown: true, title: "" }} />
        <Stack.Screen name="ListaDeChat" component={ListaDeChat} />
        <Stack.Screen name="Chat" component={Chat} />
        <Stack.Screen name="Notificacoes" component={Notificacoes} />
        <Stack.Screen name="NovoStory" component={NovoStory} />
      </Stack.Navigator>
    </NavigationIndependentTree>
  );
}

import React, { useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import estilo from "./login.style";
import Logo from '../../componentes/ui/logo';
import AlertaEscolha from "../../componentes/ui/AlertaEscolha"
import {EntradaTexto, estilos} from "../../componentes/ui/entradaDeTextoLoginCad"
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import FundoInicial from "../../componentes/FundoInicial";
import { useAuth } from "../../context/AuthContext";
import {AntDesign}from "@expo/vector-icons";
//retirar depois
import * as Linking from 'expo-linking';


export default function TelaLogin({ navigation }) {
  let auth = null; try { auth = useAuth?.(); } catch {}

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [open, setOpen] = useState(false);
  const {login} = useAuth();

  function googleLogin(){
      Linking.openURL(Linking.createURL('alterar-acesso/senha/ABC123'));
    }
  function appleLogin(){
      Linking.openURL(Linking.createURL('alterar-acesso/email/ABC123'));
  }

  const entrar = async () => {
    try{
      if(!email || !senha) throw new Error("Email ou senha esta vazio!");
      setCarregando(true);
      await login({email, senha});
      navigation.replace("Menu") // Testa se o login funciona, se não lança um erro
    }catch (e){
      setOpen(true);
    }finally{
      setCarregando(false);
    }
    
  };

  return (
    <FundoInicial>
      <View style={estilo.viewSuperior}>
        <Logo/>
      </View>

      <View style={estilo.viewInferior}>
        <Text style={estilo.textoDestaque}>Entrar</Text>

        <EntradaTexto
          placeholder="email@dominio.com"
          aoMudarTexto={setEmail}
          valor={email}
          rotulo='E-mail'
        />

        
        <EntradaTexto
          placeholder="* * * * * * * * * "
          aoMudarTexto={setSenha}
          valor={senha}
          rotulo='Senha'
          seguro={true}
        />

        <TouchableOpacity style={{left: "32%", paddingTop: 5}} onPress={()=> navigation.navigate("EsqueceuSenha")}>
          <Text style={estilos.rotulo}>Esqueceu a senha?</Text>
        </TouchableOpacity>

        <AlertaEscolha
            visivel={open}
            modo="ok"
            linhas={[
              "Login:",
              "Falha no login!",
            ]}
            onEscolha={(res) => {
              // res === "ok"
              setOpen(false);}}
        />
        

        <BotaoGrande
          titulo={carregando ? <ActivityIndicator /> : <Text>Entrar</Text>}
          onPress={entrar}
          disabled={carregando}
        />

        <Text style={estilo.textoClaro}>ou</Text> 

        <BotaoGrande 
          titulo="Continuar com o Google"
          onPress={() => googleLogin()} 
          claro={true}   
          imagem={require("../../assets/google_g_32px.png")}
        /> 

        <BotaoGrande 
          titulo="Continuar com a Apple"
          iconeEsquerda={<AntDesign name="apple" size={28} color="#000" /> }
          onPress={() => appleLogin()} 
          claro={true}   
        /> 

        <TouchableOpacity 
          onPress={() => navigation.navigate("CadastroEmail")} 
          style={{ marginBottom: 160 }}> 
          <Text style={estilo.textoClaro}> 
            Ainda não tem uma conta?
          <Text style={{ fontWeight: "800"}}>
            {" "}Cadastre-se
          </Text> </Text>
        </TouchableOpacity>
        
      </View>
    </FundoInicial>
  );
}

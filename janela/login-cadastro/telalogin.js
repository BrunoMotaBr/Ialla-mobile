import React, { useState } from "react";
import { View, Text, Image, TextInput, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import estilo from "./login.style";
import Logo from '../../componentes/ui/logo';
import {EntradaTexto} from "../../componentes/ui/entradaDeTextoLoginCad"
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import FundoInicial from "../../componentes/FundoInicial";
import estilosCompartilhados from "../../estilo/estilosCompartilhados";
import { useAuth } from "../../context/AuthContext";

export default function TelaLogin({ navigation }) {
  let auth = null; try { auth = useAuth?.(); } catch {}

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const entrar = async () => {
    navigation.replace("Menu")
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
        

        <BotaoGrande
          titulo="Iniciar sessão"
          onPress={entrar}
        />

        <Text style={estilo.textoClaro}>ou</Text> 

        <BotaoGrande 
          titulo="Continuar com o Google "
          onPress={() => Alert.alert("Google", "Em breve.")} 
          claro={true}   
        /> 

        <BotaoGrande 
          titulo="Continuar com a Apple "
          onPress={() => Alert.alert("Apple", "Em breve.")} 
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

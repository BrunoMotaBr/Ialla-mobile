import React, { useState } from "react";
import { View, Text, Image, TextInput, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import estilo from "./login.style";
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
        <Image style={estilosCompartilhados.imagemLogo} source={require('../../assets/icon.png')}/>
      </View>

      <View style={estilo.viewInferior}>
        <Text style={estilo.textoDestaque}>Entrar</Text>

        <View>
          <Text style={estilo.textoClaro}>E-mail</Text>
          <TextInput
            placeholder="email@dominio.com"
            placeholderTextColor="#9E9E9E"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            style={estilosCompartilhados.entradaDeTexto}
          />
        </View>

        <View>
          <Text style={estilo.textoClaro}>Senha</Text>
          <TextInput
            placeholder="********"
            placeholderTextColor="#9E9E9E"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
            style={estilosCompartilhados.entradaDeTexto}
          />
        </View>

        <TouchableOpacity
          style={estilosCompartilhados.botaoPretoGrande}
          onPress={entrar}>
          <Text style={estilosCompartilhados.textoBrancoPDBotoes}>
            Iniciar sessão
          </Text>
        </TouchableOpacity>

        <Text style={estilo.textoClaro}>ou</Text> 

        <TouchableOpacity 
          style={estilosCompartilhados.botaoBrancoGrande} 
          onPress={() => Alert.alert("Google", "Em breve.")} >
          <Text style={estilosCompartilhados.textoPretoPDBotoes}> 
            Continuar com o Google 
          </Text> 
        </TouchableOpacity> 

        <TouchableOpacity 
          style={estilosCompartilhados.botaoBrancoGrande} 
          onPress={() => Alert.alert("Apple", "Em breve.")} > 
          <Text style={estilosCompartilhados.textoPretoPDBotoes}> 
            Continuar com a Apple 
          </Text> 
        </TouchableOpacity> 

        <TouchableOpacity 
          onPress={() => navigation.navigate("CadastroEmail")} 
          style={{ marginBottom: 100 }}> 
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

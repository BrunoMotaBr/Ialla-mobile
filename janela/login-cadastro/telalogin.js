import React, { useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator} from "react-native";
import estilo from "./login.style";
import Logo from "../../componentes/ui/logo";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import { EntradaTexto, estilos } from "../../componentes/ui/entradaDeTextoLoginCad";
import { useAuth } from "../../context/AuthContext";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import FundoInicial from "../../componentes/FundoInicial";
import { AntDesign} from "@expo/vector-icons";
import * as Linking from "expo-linking";

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v || "").trim());

export default function TelaLogin({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [open, setOpen] = useState(false);
  const [msgErro, setMsgErro] = useState();

  function googleLogin() {
    // TODO(auth): integrar Google Sign-In + troca por token no backend
    Linking.openURL(Linking.createURL("auth/google/mock"));
  }
  function appleLogin() {
    // TODO(auth): integrar Apple Sign-In + troca por token no backend
    Linking.openURL(Linking.createURL("auth/apple/mock"));
  }

  async function entrar() {
    if (carregando) return;
    const e = email.trim();

    if (!emailOk(e) || !senha) {
      setMsgErro(!emailOk(e) ? "E-mail ou Senha inválido." : "Informe a senha.");
      setOpen(true);
      return;
    }

    try {
      setCarregando(true);
      await login({ email: e, senha });
      navigation.reset({ index: 0, routes: [{ name:"Menu"}]});
    } catch (e) {
      let apiMsg = [];
      if(e?.erro === "credenciais_invalidas"){
        apiMsg = ["Erro", "E-mail ou senha inválidos."];
      }
      else if(e?.erro === "dados_obrigatorios"){
        apiMsg = ["Erro", "Preencha e-mail e senha."];
      }
      else{
        apiMsg = ["Erro", "Falha ao entrar. Tente novamente."];
      }
      setMsgErro(apiMsg);
      setOpen(true);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <FundoInicial>
      <View style={estilo.viewSuperior}>
        <Logo />
      </View>

      <View style={estilo.viewInferior}>
        <Text style={estilo.textoDestaque}>Entrar</Text>

        <EntradaTexto
          placeholder="email@dominio.com"
          aoMudarTexto={(t) => { setEmail(t); if (open) setOpen(false); }}
          valor={email}
          rotulo="E-mail"
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <EntradaTexto
          placeholder="* * * * * * * * * "
          aoMudarTexto={(t) => { setSenha(t); if (open) setOpen(false); }}
          valor={senha}
          rotulo="Senha"
          seguro
          autoCapitalize="none"
          mostrarOlhoSenha
        />
        <View style={{marginHorizontal: 'auto'}}>
          <TouchableOpacity
            style={{ alignSelf: "flex-end", paddingTop: 5, marginLeft: 220 }}
            onPress={() => navigation.navigate("EsqueceuSenha")}
          >
            <Text style={estilos.rotulo}>Esqueceu a senha?</Text>
          </TouchableOpacity>
        </View>
        <AlertaEscolha
          visivel={open}
          modo="ok"
          linhas={msgErro}
          onEscolha={() => setOpen(false)}
        />

        <BotaoGrande
          titulo={carregando ? <ActivityIndicator /> : <Text>Entrar</Text>}
          onPress={entrar}
          disabled={carregando}
        />

        <Text style={estilo.textoClaro}>ou</Text>

        <BotaoGrande
          titulo="Continuar com o Google"
          onPress={googleLogin}
          claro
          imagem={require("../../assets/google_g_32px.png")}
        />

        <BotaoGrande
          titulo="Continuar com a Apple"
          iconeEsquerda={<AntDesign name="apple" size={28} color="#000" />}
          onPress={appleLogin} 
          claro
        />

        <TouchableOpacity
          onPress={() => navigation.navigate("CadastroEmail")}
          style={{ marginBottom: 160 }}
        >
          <Text style={estilo.textoClaro}>
            Ainda não tem uma conta?
            <Text style={{ fontWeight: "800" }}> Cadastre-se</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </FundoInicial>
  );
}

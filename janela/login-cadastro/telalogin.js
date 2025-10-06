import React, { useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, Pressable } from "react-native";
import estilo from "./login.style";
import Logo from "../../componentes/ui/logo";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import { EntradaTexto, estilos } from "../../componentes/ui/entradaDeTextoLoginCad";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import FundoInicial from "../../componentes/FundoInicial";
import { useAuth } from "../../context/AuthContext";
import { AntDesign, Feather } from "@expo/vector-icons";
import * as Linking from "expo-linking";

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v || "").trim());

export default function TelaLogin({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [open, setOpen] = useState(false);
  const [msgErro, setMsgErro] = useState("Falha no login!");
  const [mostrarSenha, setMostrarSenha] = useState(false);

  function googleLogin() {
    Linking.openURL(Linking.createURL("alterar-acesso/senha/ABC123"));
  }
  function appleLogin() {
    Linking.openURL(Linking.createURL("alterar-acesso/email/ABC123"));
  }

  async function entrar() {
    if (carregando) return;
    const e = email.trim().toLowerCase();

    if (!emailOk(e) || !senha) {
      setMsgErro(!emailOk(e) ? "E-mail ou Senha inválido." : "Informe a senha.");
      setOpen(true);
      return;
    }

    try {
      setCarregando(true);
      await login({ email: e, senha });
      navigation.replace("Menu");
    } catch (err) {
      const apiMsg = err?.response?.data?.erro || err?.message || "Falha no login!";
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

        <View style={{ position: "relative", maxWidth: "100%", minWidth: '80%'}}>
          <EntradaTexto
            placeholder="* * * * * * * * * "
            aoMudarTexto={(t) => { setSenha(t); if (open) setOpen(false); }}
            valor={senha}
            rotulo="Senha"
            seguro={!mostrarSenha}
            autoCapitalize="none"
          />

          <Pressable
            onPress={() => setMostrarSenha((v) => !v)}
            hitSlop={10}
            style={{ position: "absolute", right: 16, top: 38 }}
          >
            <Feather name={mostrarSenha ? "eye-off" : "eye"} size={20} color="#666" />
          </Pressable>
        </View>

        <TouchableOpacity
          style={{ alignSelf: "flex-end", paddingTop: 5 }}
          onPress={() => navigation.navigate("EsqueceuSenha")}
        >
          <Text style={estilos.rotulo}>Esqueceu a senha?</Text>
        </TouchableOpacity>

        <AlertaEscolha
          visivel={open}
          modo="ok"
          linhas={["Login:", msgErro]}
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

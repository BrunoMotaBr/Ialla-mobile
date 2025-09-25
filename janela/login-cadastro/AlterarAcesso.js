import React, { useMemo, useState, useEffect } from "react";
import { View, Text, Alert, KeyboardAvoidingView, Platform, StyleSheet, ScrollView } from "react-native";
import Logo from "../../componentes/ui/logo";
import { EntradaTexto } from "../../componentes/ui/entradaDeTextoLoginCad";
import BotaoGrande from "../../componentes/ui/BotaoGrande";

export default function AlterarAcesso({ route, navigation }) {
  // varia entre 'senha' e 'email'
  const modo = route?.params?.modo === "email" ? "email" : "senha";

  const titulos = useMemo(
    () => ({
      senha: {
        instrucoes: "Insira o token recebido por e-mail e defina sua nova senha de acesso",
        campo1: "Token",
        campo2: "Nova senha",
        campo3: "Confirmar nova senha",
        botao: "Alterar",
      },
      email: {
        instrucoes: "Insira o token recebido e defina seu novo e-mail de acesso",
        campo1: "Token",
        campo2: "Novo e-mail",
        campo3: "Confirmar novo e-mail",
        botao: "Alterar",
      },
    }),
    []
  );

  const [token, setToken] = useState("");
  const [valor1, setValor1] = useState(""); // senha ou email
  const [valor2, setValor2] = useState(""); // confirmação
  const [carregando, setCarregando] = useState(false);

  // >>> Pré-preenche o token vindo do link (ialla://alterar-acesso/senha/ABC123)
  useEffect(() => {
    const t = route?.params?.token;
    if (t) setToken(String(t));
  }, [route?.params?.token]);

  const valido = useMemo(() => {
    if (!token || !valor1 || !valor2) return false;
    if (valor1 !== valor2) return false;
    if (modo === "senha") return valor1.length >= 6;
    if (modo === "email") return /\S+@\S+\.\S+/.test(valor1);
    return false;
  }, [token, valor1, valor2, modo]);

  async function enviar() {
    try {
      if (!valido) return;
      setCarregando(true);

      // TODO(api): implemente a chamada real
      // if (modo === 'senha')  => POST /auth/alterar-senha { token, novaSenha: valor1 }
      // if (modo === 'email')  => POST /auth/alterar-email { token, novoEmail: valor1 }
      await new Promise((r) => setTimeout(r, 700));

      Alert.alert("Pronto!", modo === "senha" ? "Senha alterada com sucesso." : "E-mail alterado com sucesso.");
      navigation.replace("Login");
    } catch (e) {
      Alert.alert("Erro", "Não foi possível concluir. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  }

  const t = titulos[modo];

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={estilo.fundo}>
        <View style={estilo.card}>
          <View style={estilo.logoArea}>
            <Logo />
          </View>

          <Text style={estilo.instrucoes}>{t.instrucoes}</Text>

          <EntradaTexto
            rotulo={t.campo1}
            valor={token}
            aoMudarTexto={setToken}
            placeholder="**********"
            seguro
          />

          {modo === "senha" ? (
            <>
              <EntradaTexto
                rotulo={t.campo2}
                valor={valor1}
                aoMudarTexto={setValor1}
                placeholder="********"
                seguro
              />
              <EntradaTexto
                rotulo={t.campo3}
                valor={valor2}
                aoMudarTexto={setValor2}
                placeholder="********"
                seguro
              />
            </>
          ) : (
            <>
              <EntradaTexto
                rotulo={t.campo2}
                valor={valor1}
                aoMudarTexto={setValor1}
                placeholder="seuemail@exemplo.com"
                teclado="email-address"
              />
              <EntradaTexto
                rotulo={t.campo3}
                valor={valor2}
                aoMudarTexto={setValor2}
                placeholder="seuemail@exemplo.com"
                teclado="email-address"
              />
            </>
          )}

          <View style={estilo.botaoArea}>
            <BotaoGrande
              titulo={t.botao}
              onPress={enviar}
              desabilitado={!valido || carregando}
              carregando={carregando}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const estilo =  StyleSheet.create({
  fundo: {
    flexGrow: 1,
    backgroundColor: "#F2F2F2",
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 3,
  },
  logoArea: { alignItems: "center", marginBottom: 12 },
  instrucoes: {
    color: "#1C1C1C",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  botaoArea: { marginTop: 16 },
});

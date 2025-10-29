// janela/acesso/AlterarAcesso.js
import React, { useMemo, useState, useEffect } from "react";
import { View, Text, KeyboardAvoidingView, Platform, StyleSheet, ScrollView } from "react-native";
import Logo from "../../componentes/ui/logo";
import { EntradaTexto } from "../../componentes/ui/entradaDeTextoLoginCad";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import { BASE_URL } from "../../src/services/api";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";

export default function AlterarAcesso({ route, navigation }) {
  const modoParam = route?.params?.modo || route?.params?.tipo;
  const modo = modoParam === "email" ? "email" : "senha";

  const titulos = useMemo(
    () => ({
      senha: {
        instrucoes: "Insira o token (6 dígitos) e defina sua nova senha de acesso",
        campo1: "Token (6 dígitos)",
        campo2: "Nova senha",
        campo3: "Confirmar nova senha",
        botao: "Alterar",
      },
      email: {
        instrucoes: "Insira o token (6 dígitos) para confirmar a troca de e-mail",
        campo1: "Token (6 dígitos)",
        botao: "Confirmar",
      },
    }),
    []
  );

  const [token, setToken] = useState("");
  const [valor1, setValor1] = useState("");
  const [valor2, setValor2] = useState("");
  const [carregando, setCarregando] = useState(false);

  // modais
  const [okModal, setOkModal] = useState(false);
  const [erroModal, setErroModal] = useState(false);
  const [msg, setMsg] = useState(["Atenção", ""]);

  useEffect(() => {
    const t = route?.params?.token;
    if (t) setToken(String(t).replace(/\D/g, "").slice(0, 6));
  }, [route?.params?.token]);

  const senhaForte = (s = "") =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(s);

  const tokenValido = /^\d{6}$/.test(token);

  const valido = useMemo(() => {
    if (!tokenValido) return false;
    if (modo === "senha") {
      if (!valor1 || !valor2) return false;
      if (valor1 !== valor2) return false;
      if (!senhaForte(valor1)) return false;
    }
    return true;
  }, [tokenValido, valor1, valor2, modo]);

  // máscara: apenas números e 6 chars
  function onChangeToken(n) {
    setToken(String(n || "").replace(/\D/g, "").slice(0, 6));
  }

  async function enviar() {
    if (!valido || carregando) return;
    try {
      setCarregando(true);

      if (modo === "email") {
        const resp = await fetch(`${BASE_URL}/confirmar-troca-email`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) {
          const m = data?.erro || "falha";
          if (m === "token_invalido_ou_expirado") {
            setMsg(["Código inválido/expirado", "Peça um novo código e tente novamente."]);
          } else if (m === "email_ja_em_uso") {
            setMsg(["E-mail em uso", "Esse e-mail já está vinculado a outra conta."]);
          } else {
            setMsg(["Erro", "Não foi possível confirmar. Tente novamente."]);
          }
          setErroModal(true);
          return;
        }
        setMsg(["Pronto!", "E-mail alterado com sucesso."]);
        setOkModal(true);
        return;
      }

      // modo senha
      const resp = await fetch(`${BASE_URL}/redefinir-senha`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, nova_senha: valor1 }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        const m = data?.erro || "falha";
        if (m === "token_invalido_ou_expirado") {
          setMsg(["Código inválido/expirado", "Peça um novo código e tente novamente."]);
        } else if (m === "senha_fraca") {
          setMsg(["Senha fraca", "Use 8+ com maiúscula, minúscula, número e símbolo."]);
        } else {
          setMsg(["Erro", "Não foi possível redefinir. Tente novamente."]);
        }
        setErroModal(true);
        return;
      }
      setMsg(["Sucesso", "Senha alterada com sucesso."]);
      setOkModal(true);
    } catch {
      setMsg(["Erro", "Falha de conexão. Tente novamente."]);
      setErroModal(true);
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
            aoMudarTexto={onChangeToken}
            placeholder="000000"
            teclado="number-pad"
            autoCapitalizar="none"
          />

          {modo === "senha" && (
            <>
              <EntradaTexto
                rotulo={t.campo2}
                valor={valor1}
                aoMudarTexto={setValor1}
                placeholder="********"
                seguro
                mostrarOlhoSenha
                autoCapitalizar="none"
              />
              <EntradaTexto
                rotulo={t.campo3}
                valor={valor2}
                aoMudarTexto={setValor2}
                placeholder="********"
                seguro
                mostrarOlhoSenha
                autoCapitalizar="none"
              />
            </>
          )}

          <View style={estilo.botaoArea}>
            <BotaoGrande
              titulo={t.botao}
              onPress={enviar}
              carregando={carregando}
              desabilitado={!valido || carregando}
            />
          </View>
        </View>
      </ScrollView>

      {/* sucesso */}
      <AlertaEscolha
        visivel={okModal}
        modo="ok"
        linhas={msg}
        onEscolha={() => {
          setOkModal(false);
          navigation.replace("Login");
        }}
      />
      {/* erro */}
      <AlertaEscolha
        visivel={erroModal}
        modo="ok"
        linhas={msg}
        onEscolha={() => setErroModal(false)}
      />
    </KeyboardAvoidingView>
  );
}

const estilo = StyleSheet.create({
  fundo: {
    flexGrow: 1,
    backgroundColor: "#FFFFFF",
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
    elevation: 3,
  },
  logoArea: { alignItems: "center", marginBottom: 12 },
  instrucoes: { color: "#1C1C1C", fontSize: 14, lineHeight: 20, marginBottom: 12 },
  botaoArea: { marginTop: 16 },
});

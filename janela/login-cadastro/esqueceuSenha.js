// janela/acesso/EsqueceuSenha.js
import { Text, View } from "react-native";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import { EntradaTexto } from "../../componentes/ui/entradaDeTextoLoginCad";
import { useState } from "react";
import FundoInicial from "../../componentes/FundoInicial";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import { pedirRedefinicaoSenha } from "../../src/services/esqueciSenha";

const EsqueceuSenha = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [enviadoOk, setEnviadoOk] = useState(false);
  const [erroVisivel, setErroVisivel] = useState(false);
  const [mensagem, setMensagem] = useState(["Atenção", ""]);
  const [carregando, setCarregando] = useState(false);

  const emailValido = (e) => /^\S+@\S+\.\S+$/.test(String(e).trim().toLowerCase());

  async function enviarEmail() {
    if (!emailValido(email)) {
      setMensagem(["Atenção", "Informe um e-mail válido."]);
      setErroVisivel(true);
      return;
    }
    try {
      setCarregando(true);
      const resp = await pedirRedefinicaoSenha(email);
      setEnviadoOk(true);
    } catch (e) {
      setMensagem(["Erro", e.message || "Falha ao enviar o e-mail."]);
      setErroVisivel(true);
    } finally {
      setCarregando(false);
    }
  }

  function irParaToken() {
    navigation.navigate("AlterarAcesso", { modo: "senha" });
  }

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Esqueceu a senha?" />

      <View style={{ alignItems: "center", paddingHorizontal: 16, paddingBottom: 48, marginBottom: 450 }}>
        <Text style={{ textAlign: "center", marginBottom: 12 }}>
          Digite o e-mail cadastrado para enviarmos o código (6 dígitos) de redefinição.
        </Text>

        <EntradaTexto
          rotulo="E-mail"
          valor={email}
          aoMudarTexto={setEmail}
          placeholder="seuemail@exemplo.com"
          teclado="email-address"
          autoCapitalizar="none"
          autoCorrect={false}
        />

        <View style={{ flexDirection: "row", gap: 16, marginTop: 8 }}>
          <BotaoGrande
            titulo="Enviar"
            onPress={enviarEmail}
            desabilitado={!email || carregando}
            carregando={carregando}
            tamanhoHorizontal={150}
          />
          <BotaoGrande
            titulo="Tenho Token"
            onPress={irParaToken}
            claro
            tamanhoHorizontal={150}
          />
        </View>

        <AlertaEscolha
          visivel={enviadoOk}
          modo="ok"
          linhas={[
            "Se o e-mail existir, enviamos o código de 6 dígitos.",
            String(email).trim(),
          ].filter(Boolean)}
          onEscolha={() => setEnviadoOk(false)}
        />

        <AlertaEscolha
          visivel={erroVisivel}
          modo="ok"
          linhas={mensagem}
          onEscolha={() => setErroVisivel(false)}
        />
      </View>
    </FundoInicial>
  );
};

export default EsqueceuSenha;

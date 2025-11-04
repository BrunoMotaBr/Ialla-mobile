import { Text, View, ActivityIndicator, Alert } from "react-native";
import { useState, useMemo } from "react";
import FundoInicial from "../../componentes/FundoInicial";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import { EntradaTexto } from "../../componentes/ui/entradaDeTextoLoginCad";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import { useAuth } from "../../context/AuthContext";
import { enviarToken, BASE_URL } from "../../src/services/api";

export default function AltEmail() {
  const { usuario, atualizarEmail } = useAuth();
  const id = usuario?._id || usuario?.id || "";
  const [emailAtual] = useState(String(usuario?.email || "").toLowerCase());
  const [novoEmail, setNovoEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [token, setToken] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [inputEmail, setInputEmail] = useState(false);
  const [aguardandoCodigo, setAguardandoCodigo] = useState(false);

  const [alerta, setAlerta] = useState({ visivel: false, linhas: [], modo: "ok" });
  const show = (linhas) => setAlerta({ visivel: true, linhas: Array.isArray(linhas) ? linhas : [String(linhas)], modo: "ok" });

  const emailValido = useMemo(
    () => /\S+@\S+\.\S+/.test(String(novoEmail).trim().toLowerCase()),
    [novoEmail]
  );

  async function pedirCodigo() {
    if (!emailValido) return show(["E-mail inválido.", "Informe um e-mail válido."]);
    if (!senha) return show(["Senha obrigatória.", "Informe sua senha atual."]);

    try {
      setCarregando(true);
      await enviarToken(id, novoEmail, senha);
      setAguardandoCodigo(true);
      show([
        "Enviamos um código de 6 dígitos para:",
        String(novoEmail || "").toLowerCase(),
        "Abra o e-mail no celular para abrir o app",
        "ou digite o código nesta tela.",
        "Dica: verifique o spam.",
        "O código expira em 30 minutos."
      ]);
    } catch (e) {
      const msg = String(e?.message || "");
      if (msg === "senha_incorreta") return show(["Senha incorreta.", "Tente novamente."]);
      if (msg === "E-mail já está em uso") return show(["E-mail em uso.", "Tente outro e-mail."]);
      if (msg === "Novo e-mail igual ao atual") return show(["E-mail igual ao atual.", "Informe um e-mail diferente."]);
      show(["Erro ao enviar o código.", "Tente novamente mais tarde."]);
    } finally {
      setCarregando(false);
      setInputEmail(true);
    }
  }

  async function verificarToken() {
    const cod = String(token || "").trim();
    if (cod.length !== 6) return show(["Código inválido.", "Digite os 6 dígitos."]);

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000); // 10s

    try {
      setCarregando(true);

      const resp = await fetch(`${BASE_URL}/confirmar-troca-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: cod }),
        signal: ctrl.signal,
      });

      const raw = await resp.text();            // evita erro se vier vazio
      let data = {};
      try { data = raw ? JSON.parse(raw) : {}; } catch { /* ignora */ }

      console.log("[CONFIRMAR] status:", resp.status, "body:", raw);

      if (!resp.ok) {
        const err = String(data?.erro || "falha");
        if (err === "token_invalido_ou_expirado")
          return show(["Código inválido/expirado.", "Peça um novo código. " + cod]);
        if (err === "email_ja_em_uso")
          return show(["E-mail em uso.", "Tente outro e-mail."]);
        return show(["Não foi possível confirmar.", "Tente novamente."]);
      }

      atualizarEmail(novoEmail);
      show(["Pronto!", "E-mail alterado com sucesso."]);
      navigation.canGoBack() ? navigation.goBack() : navigation.navigate("Menu");
    } catch (e) {
      console.log("[CONFIRMAR][erro]", e?.name, e?.message);
      if (e?.name === "AbortError") return show(["Conexão lenta.", "Tente novamente."]);
      return show(["Erro de conexão.", String(e?.message || "Tente novamente.")]);
    } finally {
      clearTimeout(timer);
      setCarregando(false);
    }
  }


  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Alterar e-mail" />

      <View style={{ marginBottom: 350, alignItems: "center" }}>
        <Text style={{ fontWeight: "500", fontSize: 16, textAlign: "center" }}>
          Altere o e-mail vinculado à sua conta. Você precisará confirmar o novo e-mail para concluir a alteração.
        </Text>

        <View>
          <EntradaTexto rotulo="E-mail atual" valor={emailAtual} aoMudarTexto={() => {}} editable={false} />

          <EntradaTexto
            rotulo="Novo e-mail"
            valor={novoEmail}
            aoMudarTexto={setNovoEmail}
            teclado="email-address"
            autoCapitalizar="none"
            disabled={inputEmail}
          />

          <EntradaTexto
            rotulo="Senha"
            valor={senha}
            aoMudarTexto={setSenha}
            seguro
            mostrarOlhoSenha
          />

          {aguardandoCodigo && (
            <EntradaTexto
              rotulo="Código (6 dígitos)"
              valor={token}
              aoMudarTexto={(v) => setToken(String(v).replace(/\D/g, "").slice(0, 6))}
              teclado="number-pad"
              placeholder="000000"
            />
          )}

          {!aguardandoCodigo ? (
            <BotaoGrande
              titulo={carregando ? <ActivityIndicator /> : <Text>Enviar código</Text>}
              onPress={pedirCodigo}
            />
          ) : (
            <BotaoGrande
              titulo={carregando ? <ActivityIndicator /> : <Text>Verificar código</Text>}
              onPress={verificarToken}
              desabilitado={carregando || token.length !== 6}
            />
          )}

          <AlertaEscolha
            visivel={alerta.visivel}
            modo="ok"
            linhas={alerta.linhas}
            onEscolha={() => setAlerta((a) => ({ ...a, visivel: false }))}
          />
        </View>
      </View>
    </FundoInicial>
  );
}

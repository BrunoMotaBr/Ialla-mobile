import { Text, View } from "react-native";
import { useMemo, useState } from "react";
import FundoInicial from "../../componentes/FundoInicial";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import { EntradaTexto } from "../../componentes/ui/entradaDeTextoLoginCad";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import SenhaHint from "../../componentes/ui/SenhaHint";
import ValidadorSenha from "../../componentes/ui/ValidadorSenha";
import { useAuth } from "../../context/AuthContext";
import { alterarSenha } from "../../src/services/api";
import { avaliarSenha } from "../../componentes/AvaliarSenha"; // <- você disse que coloca o import

export default function AltSenha() {
  const { usuario } = useAuth();
  const userId = usuario?._id || usuario?.id || "";

  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirma, setConfirma] = useState("");

  const [carregando, setCarregando] = useState(false);

  const [alerta, setAlerta] = useState({ visivel: false, linhas: [], modo: "ok" });
  const show = (linhas) =>
    setAlerta({ visivel: true, linhas: Array.isArray(linhas) ? linhas : [String(linhas)], modo: "ok" });

  const resultadoForca = useMemo(() => avaliarSenha(novaSenha), [novaSenha]); // { ok: boolean, ... }
  const senhaForte = !!resultadoForca?.ok;

  const confere = useMemo(() => !!confirma && novaSenha === confirma, [novaSenha, confirma]);
  const podeEnviar = useMemo(() => !!senhaAtual && senhaForte && confere, [senhaAtual, senhaForte, confere]);

  async function onAlterar() {
    if (!senhaAtual) return show(["Informe sua senha atual."]);
    if (!senhaForte) {
      return show([
        "Nova senha fraca.",
        "Use uma senha forte (mín. exigido pelo avaliador)."
      ]);
    }
    if (!confere) return show(["As senhas não conferem.", "Revise a confirmação."]);

    try {
      setCarregando(true);
      await alterarSenha(userId, senhaAtual, novaSenha);
      show(["Sua senha foi alterada com sucesso.", "Use a nova senha no próximo login."]);
      setSenhaAtual("");
      setNovaSenha("");
      setConfirma("");
    } catch (e) {
      const msg = String(e?.message || "");
      if (msg === "senha_incorreta") return show(["Senha atual incorreta.", "Tente novamente."]);
      if (msg === "senha_fraca")     return show(["Nova senha fraca.", "Use ao menos 6 caracteres."]);
      if (msg === "usuario_nao_encontrado") return show(["Usuário não encontrado."]);
      show(["Erro ao alterar a senha.", "Tente novamente mais tarde."]);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Alterar senha" />

      <View style={{ marginBottom: 350, alignItems: "center" }}>
        <Text style={{ fontWeight: "500", fontSize: 16, textAlign: "center" }}>
          Por segurança, você precisa informar sua senha atual antes de definir uma nova.{"\n"}
          Sua senha é pessoal e intransferível. Mantenha-a em sigilo para proteger sua conta.
        </Text>

        <View>
          <EntradaTexto
            rotulo="Senha atual"
            valor={senhaAtual}
            aoMudarTexto={setSenhaAtual}
            seguro
            mostrarOlhoSenha
            placeholder="********"
          />

          <View style={{ position: "relative" }}>
            <EntradaTexto
              rotulo="Nova senha"
              valor={novaSenha}
              aoMudarTexto={setNovaSenha}
              seguro
              mostrarOlhoSenha
              placeholder="********"
              autoCapitalizar="none"
            />
            <SenhaHint esquerda={75} tamanhoBox={230} topo={-3} />
          </View>

          <ValidadorSenha senha={novaSenha} />

          <EntradaTexto
            rotulo="Confirme a nova senha"
            valor={confirma}
            aoMudarTexto={setConfirma}
            seguro
            mostrarOlhoSenha
            placeholder="********"
            autoCapitalizar="none"
          />

          <BotaoGrande
            titulo="Alterar"
            onPress={onAlterar}
            desabilitado={carregando || !podeEnviar}
            carregando={carregando}
          />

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

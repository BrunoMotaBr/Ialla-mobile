// janela/conta/AltDataNascimento.js
import { Text, View } from "react-native";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import { EntradaTexto } from "../../componentes/ui/entradaDeTextoLoginCad";
import { useState } from "react";
import FundoInicial from "../../componentes/FundoInicial";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import { isoParaBR, brParaISO } from "../../src/uteis/uteis";
import { useAuth } from "../../context/AuthContext";
import { alterarDataDeNascimento } from "../../src/services/api";

const AltDataNascimento = ({ navigation }) => {
  const [alert1, setAlert1] = useState(false);
  const [open, setOpen] = useState(false);
  const [openMsg, setOpenMsg] = useState(["Atenção", "Data de nascimento inválida."]);
  const [carregando, setCarregando] = useState(false);

  const { usuario, atualizarUsuario, atualizarUsuarioLocal } = useAuth();

  const id = usuario?._id || usuario?.id;
  const dt = isoParaBR(usuario?.data_nascimento);
  const [dataNascimento, setDataNascimento] = useState(dt);

  function dtFormatacao(n) {
    const dataLimpa = String(n || "").replace(/\D/g, "");
    let formatado = "";
    for (let i = 0; i < dataLimpa.length && i < 8; i++) {
      if (i > 0 && i % 2 === 0 && i < 6) formatado += "/";
      formatado += dataLimpa[i];
    }
    setDataNascimento(formatado);
  }

  function dataValidaBR(s) {
    const [d, m, y] = s.split("/").map(Number);
    if (!d || !m || !y) return false;
    if (d < 1 || d > 31) return false;
    if (m < 1 || m > 12) return false;
    if (y < 1900 || y > 2100) return false;
    const dtTest = new Date(y, m - 1, d);
    return dtTest.getFullYear() === y && dtTest.getMonth() === m - 1 && dtTest.getDate() === d;
  }

  async function enviar() {
    if (dataNascimento === dt) return;

    if (!dataValidaBR(dataNascimento)) {
      setOpenMsg(["Atenção", "Data de nascimento inválida."]);
      setAlert1(true);
      return;
    }

    const novaDataISO = brParaISO(dataNascimento);

    try {
      setCarregando(true);
      await alterarDataDeNascimento(id, novaDataISO);
      if (typeof atualizarUsuarioLocal === "function") {
        await atualizarUsuarioLocal({ data_nascimento: novaDataISO });
      } else {
        atualizarUsuario({ data_nascimento: novaDataISO });
      }
      setOpen(true);
      navigation.navigate("Configuracoes")
    } catch (e) {
      setOpenMsg(["Erro", e?.message || "Falha ao atualizar."]);
      setAlert1(true);
      if (navigation) {
        navigation.canGoBack() ? navigation.goBack() : navigation.navigate("Menu");
      }
    } finally {
      setCarregando(false);
    }
  }

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Alterar data de nascimento" />
      <View style={{ marginBottom: 500, alignItems: "center" }}>
        <Text style={{ fontWeight: "500", fontSize: 16, textAlign: "center" }}>
          Atualize sua data de nascimento. Isso nos ajuda a manter sua conta adequada à sua idade e segura para você.
        </Text>

        <View>
          <EntradaTexto
            rotulo="Data de nascimento"
            valor={dataNascimento}
            aoMudarTexto={dtFormatacao}
            placeholder="dd/mm/aaaa"
            teclado="numeric"
            autoCapitalizar="none"
          />

          <BotaoGrande
            titulo="Alterar"
            onPress={enviar}
            desabilitado={carregando || !dataNascimento}
            carregando={carregando}
          />

          <AlertaEscolha
            visivel={alert1}
            modo="ok"
            linhas={openMsg}
            onEscolha={() => setAlert1(false)}
          />

          <AlertaEscolha
            visivel={open}
            modo="ok"
            linhas={["Sua data de nascimento foi alterada com sucesso."]}
            onEscolha={() => setOpen(false)}
          />
        </View>
      </View>
    </FundoInicial>
  );
};

export default AltDataNascimento;

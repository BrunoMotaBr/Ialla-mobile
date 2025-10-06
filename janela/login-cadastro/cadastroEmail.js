import { Text, TouchableOpacity, View, Alert, Keyboard } from 'react-native';
import { useCallback, useMemo, useState } from 'react';
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import Logo from '../../componentes/ui/logo';
import { EntradaTexto } from "../../componentes/ui/entradaDeTextoLoginCad";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import FundoInicial from '../../componentes/FundoInicial';
import estilo from './login.style';
import { AntDesign } from "@expo/vector-icons";
import { api } from "../../src/services/api";

const CadastroEmail = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [open, setOpen] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const emailNormalizado = useMemo(() => email.trim().toLowerCase(), [email]);
  const emailValido = useMemo(
    () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado),
    [emailNormalizado]
  );

  const voltarLogin = useCallback(() => {
    navigation.navigate('Login');
  }, [navigation]);

  const abrirTermos = useCallback(() => {
    navigation.navigate("TextoLegal", { chave: "termos" });
  }, [navigation]);

  const abrirPrivacidade = useCallback(() => {
    navigation.navigate("TextoLegal", { chave: "privacidade" });
  }, [navigation]);

  const verificarEmailContinuarCadastro = useCallback(async () => {
    if (!emailValido || carregando) return;
    try {
      setCarregando(true);
      Keyboard.dismiss();

      const { data } = await api.get("/usuarios/disponivel", {
        params: { email: emailNormalizado }
      });

      if (data?.disponivel) {
        navigation.navigate('Cadastro', { email: emailNormalizado });
      } else {
        setOpen(true);
      }
    } catch (e) {
      Alert.alert("Erro", e?.response?.data?.erro || e?.message || "Falha ao verificar e-mail.");
    } finally {
      setCarregando(false);
    }
  }, [emailValido, carregando, emailNormalizado, navigation]);

  return (
    <FundoInicial>
      <View style={estilo.viewSuperior}>
        <Logo />
      </View>

      <View style={estilo.viewInferior}>
        <Text style={estilo.textoDestaque}>Criar uma conta</Text>

        <Text style={estilo.textoClaro}>
          <Text style={{ fontSize: 14 }}>
            Insira seu e-mail para se cadastrar neste aplicativo
          </Text>
        </Text>

        <EntradaTexto
          rotulo="E-mail"
          placeholder="Digite seu Email"
          valor={email}
          aoMudarTexto={setEmail}
          autoCapitalizar="none"            // <- compatível com seu componente
          keyboardType="email-address"
          onSubmitEditing={verificarEmailContinuarCadastro}
          returnKeyType="go"
        />

        <BotaoGrande
          titulo="Continuar"
          onPress={verificarEmailContinuarCadastro}
          desabilitado={!emailValido || carregando}
          carregando={carregando}
        />

        <Text style={estilo.textoClaro}>ou</Text>

        <BotaoGrande
          titulo="Continuar com o Google"
          claro
          imagem={require("../../assets/google_g_32px.png")}
          desabilitado={carregando}
        />

        <BotaoGrande
          titulo="Continuar com a Apple"
          iconeEsquerda={<AntDesign name="apple" size={28} color="#000" />}
          claro
          desabilitado={carregando}
        />

        <View>
          <Text style={estilo.textoClaro}>
            <Text style={{ textAlign: 'center', fontSize: 12 }}>
              Ao clicar em continuar, você concorda com os nossos{" "}
            </Text>
            <TouchableOpacity onPress={abrirTermos}>
              {"\n"}
              <Text style={{ textAlign: 'center', fontSize: 12, fontWeight: "800" }}>
                Termos de Serviço
              </Text>
            </TouchableOpacity>
            <Text style={{ textAlign: 'center', fontSize: 12 }}> e com a{" "}</Text>
            <TouchableOpacity onPress={abrirPrivacidade}>
              <Text style={{ textAlign: 'center', fontSize: 12, fontWeight: "800" }}>
                Política de Privacidade
              </Text>
            </TouchableOpacity>
          </Text>
        </View>

        <TouchableOpacity onPress={voltarLogin} style={{ marginBottom: 120 }}>
          <Text style={estilo.textoClaro}>
            Já possui uma conta?
            <Text style={{ fontWeight: "800" }}> Entrar</Text>
          </Text>
        </TouchableOpacity>
      </View>

      <AlertaEscolha
        visivel={open}
        modo="ok"
        linhas={[
          "Cadastro:",
          "E-mail já possui cadastro!",
          "Volte e tente o login ou recuperação de senha!"
        ]}
        onEscolha={() => setOpen(false)}
      />
    </FundoInicial>
  );
};

export default CadastroEmail;

import { Text, TouchableOpacity, View, Alert } from 'react-native';
import { useState } from 'react';
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import Logo from '../../componentes/ui/logo';
import { EntradaTexto } from "../../componentes/ui/entradaDeTextoLoginCad";
import { abrirLink } from './funcoes-login-cadastro';
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import FundoInicial from '../../componentes/FundoInicial';
import estilo from './login.style';
import { AntDesign} from "@expo/vector-icons";

import { api } from "../../src/services/api";

const CadastroEmail = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [open, setOpen] = useState(false);

  function voltarLogin() {
    navigation.navigate('Login');
  }

  const emailValido = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); // opcional

  async function verificarEmailContinuarCadastro() {
    try {
      const e = email.trim().toLowerCase();
      if (!emailValido(e)) {
        Alert.alert("E-mail inválido", "Informe um e-mail válido.");
        return;
      }

      // FIX: params como objeto e desestruturação do response
      const { data } = await api.get("/usuarios/disponivel", { params: { email: e } });

      if (data?.disponivel) {
        navigation.navigate('Cadastro', { email: e });
      } else {
        setOpen(true);
      }
    } catch (e) {
      Alert.alert("Erro", e?.response?.data?.erro || e?.message || "Falha ao verificar e-mail.");
    }
  }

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
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <BotaoGrande
          titulo="Continuar"
          onPress={verificarEmailContinuarCadastro}
        />

        <Text style={estilo.textoClaro}>ou</Text>

        <BotaoGrande
          titulo="Continuar com o Google"
          claro
          imagem={require("../../assets/google_g_32px.png")}
        />
        
        <BotaoGrande
          titulo="Continuar com a Apple"
          iconeEsquerda={<AntDesign name="apple" size={28} color="#000" />}
          claro
        />

        <TouchableOpacity onPress={abrirLink} style={{ marginVertical: 10 }}>
          <View>
            <Text style={estilo.textoClaro}>
              <Text style={{ textAlign: 'center', fontSize: 12 }}>
                Ao clicar em continuar, você concorda com os nossos{" "}
                <Text style={{ fontWeight: "800" }}>{"\n"}Termos de Serviço</Text> e com a{" "}
                <Text style={{ fontWeight: "800" }}>Política de Privacidade</Text>
              </Text>
            </Text>
          </View>
        </TouchableOpacity>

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

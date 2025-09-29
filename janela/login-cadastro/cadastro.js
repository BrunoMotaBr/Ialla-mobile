import { Text, TouchableOpacity, View, Alert, Pressable, Platform } from "react-native";
import { RadioButton } from "react-native-paper";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import { EntradaTexto, estilos } from "../../componentes/ui/entradaDeTextoLoginCad";
import DropDownPicker from "react-native-dropdown-picker";
import { useState } from "react";
import FundoInicial from "../../componentes/FundoInicial";
import estilo from "./login.style";
import { Feather } from "@expo/vector-icons";

import { api } from "../../src/services/api"; 

function SenhaHint() {
  const [visivel, setVisivel] = useState(false);

  const show = () => setVisivel(true);
  const hide = () => setVisivel(false);
  const toggle = () => setVisivel((v) => !v);

  return (
    <View style={{ alignSelf: "flex-start", marginTop: 6, position: "absolute", top: 70 }}>
      <Pressable
        onHoverIn={show}
        onHoverOut={hide}
        onPress={Platform.OS === "web" ? undefined : toggle}
        hitSlop={8}
        style={{ flexDirection: "row", gap: 8 }}
      >
        <Feather name="info" size={16} color="#666" />
        {visivel && (
          <View
            style={{
              backgroundColor: "#111",
              paddingHorizontal: 10,
              paddingVertical: 8,
              borderRadius: 8,
              maxWidth: 300,
            }}
          >
            <Text style={{ color: "#fff", fontSize: 12, lineHeight: 16 }}>
              Sua senha deve conter no mínimo 8 caracteres, incluindo letras
              maiúsculas, minúsculas, números e caractere especial. Mantenha-a
              em sigilo.
            </Text>
          </View>
        )}
      </Pressable>
    </View>
  );
}

const Cadastro = ({ route, navigation }) => {
  const email = route?.params?.email ?? "";
  const [nome, setNome] = useState("");
  const [sobreNome, setSobreNome] = useState("");
  const [genero, setGenero] = useState("");
  const [dtNascimento, setDtNascimento] = useState("");
  const [cidade, setCidade] = useState("");
  const [cpf, setCpf] = useState("");
  const [estado, setEstado] = useState("");
  const [senha, setSenha] = useState("");
  const [cSenha, setCSenha] = useState("");
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null); 
  const [estados, setEstados] = useState([
    { label: "AC", value: "AC" },
    { label: "AL", value: "AL" },
    { label: "AP", value: "AP" },
    { label: "AM", value: "AM" },
    { label: "BA", value: "BA" },
    { label: "CE", value: "CE" },
    { label: "DF", value: "DF" },
    { label: "ES", value: "ES" },
    { label: "GO", value: "GO" },
    { label: "MA", value: "MA" },
    { label: "MT", value: "MT" },
    { label: "MS", value: "MS" },
    { label: "MG", value: "MG" },
    { label: "PA", value: "PA" },
    { label: "PB", value: "PB" },
    { label: "PR", value: "PR" },
    { label: "PE", value: "PE" },
    { label: "PI", value: "PI" },
    { label: "RJ", value: "RJ" },
    { label: "RN", value: "RN" },
    { label: "RS", value: "RS" },
    { label: "RO", value: "RO" },
    { label: "RR", value: "RR" },
    { label: "SC", value: "SC" },
    { label: "SP", value: "SP" },
    { label: "SE", value: "SE" },
    { label: "TO", value: "TO" },
  ]);

  function voltarLogin() {
    navigation.navigate("Login");
  }

  function dtFormatacao(n) {
    let dataLimpa = n.replace(/\D/g, "");
    let formatado = "";
    for (let i = 0; i < dataLimpa.length && i < 8; i++) {
      if (i > 0 && i % 2 === 0 && i < 6) {
        formatado += "/";
      }
      formatado += dataLimpa[i];
    }
    setDtNascimento(formatado);
  }

  async function irParaEstilosMusicais() {
    try {
      const uf = value;

      const form = {
        nome,
        sobreNome,
        genero,
        dtNascimento,   // "DD/MM/AAAA"
        cidade,
        cpf,
        estado: uf,
        senha,
        cSenha,
        email,
      };

      if (senha !== cSenha) {
        Alert.alert("Atenção", "As senhas não conferem.");
        return;
      }

      const { data } = await api.post("/usuarios", form);

      const usuarioId =
        data?.id || data?._id || data?.usuario?.id || data?.usuario?._id;

      Alert.alert("Cadastro realizado", `Bem-vindo, ${nome}!`);

      navigation.navigate("Estilos", { usuarioId });
    } catch (e) {
      const status = e?.response?.status;
      const payload = e?.response?.data;

      if (status === 400) {
        Alert.alert("Dados inválidos", (payload?.detalhes || []).join("\n"));
      } else if (status === 409) {
        Alert.alert(payload?.erro || "Conflito: já cadastrado.");
      } else {
        Alert.alert("Erro ao criar conta. Tente novamente.");
      }
    }
  }

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Cadastre-se" />

      <View style={{ alignItems: "center" }}>
        <EntradaTexto rotulo="Nome" valor={nome} aoMudarTexto={setNome} />

        <EntradaTexto rotulo="Sobrenome" valor={sobreNome} aoMudarTexto={setSobreNome} />

        <EntradaTexto rotulo="CPF" valor={cpf} aoMudarTexto={setCpf} />

        <View>
          <Text style={estilo.textoClaro}>Gênero</Text>
          <RadioButton.Group style={estilos.campo} onValueChange={setGenero} value={genero}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <RadioButton value="f" />
              <Text style={{ color: "#888888" }}>Feminino</Text>

              <RadioButton value="m" />
              <Text style={{ color: "#888888", marginLeft: 8 }}>Masculino</Text>

              <RadioButton value="o" />
              <Text style={{ color: "#888888", marginLeft: 8 }}>Prefiro não dizer</Text>
            </View>
          </RadioButton.Group>
        </View>

        <EntradaTexto
          rotulo="Data de Nascimento"
          placeholder="DD/ MM/ AAAA"
          valor={dtNascimento}
          aoMudarTexto={(n) => dtFormatacao(n)}
        />

        <EntradaTexto rotulo="Cidade" valor={cidade} aoMudarTexto={setCidade} />

        <View style={estilos.container}>
          <Text style={estilo.textoClaro}>Estado</Text>
          <DropDownPicker
            listMode="MODAL"
            open={open}
            value={value}
            items={estados}
            setOpen={setOpen}
            setValue={setValue}
            setItems={setEstados}
            placeholder="Selecione a UF"
            style={[estilos.campo, { marginBottom: 7 }]}
            modalTitle="Escolha seu estado"
            modalProps={{
              animationType: "slide",
              transparent: true,
              presentationStyle: "overFullScreen",
            }}
            modalContentContainerStyle={{
              flex: 1,
              backgroundColor: "rgba(255, 255, 255, 0.5)",
              justifyContent: "center",
              padding: 16,
              top: 110,
              borderTopLeftRadius: 56,
              borderTopRightRadius: 0,
            }}
            listItemContainerStyle={{ paddingVertical: 6 }}
            listItemLabelStyle={{ fontSize: 16 }}
          />
        </View>

        <View style={{ position: "relative", width: "100%", marginBottom: 40 }}>
          <EntradaTexto
            rotulo="Senha"
            placeholder="* * * * * * *"
            aoMudarTexto={setSenha}
            valor={senha}
            seguro               
            autoCapitalizar="none"
          />
          <SenhaHint />
        </View>

        <EntradaTexto
          rotulo="Confirmar senha"
          placeholder="* * * * * * *"
          aoMudarTexto={setCSenha}
          valor={cSenha}
          seguro            
          autoCapitalizar="none"
        />

        <BotaoGrande titulo="Cadastrar" onPress={irParaEstilosMusicais} />

        <TouchableOpacity onPress={voltarLogin} style={{ marginBottom: 85 }}>
          <Text style={estilo.textoClaro}>
            Já possui uma conta?
            <Text style={{ fontWeight: "800" }}> Entrar</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </FundoInicial>
  );
};

export default Cadastro;

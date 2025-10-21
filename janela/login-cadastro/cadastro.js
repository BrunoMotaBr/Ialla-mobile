import { Text, TouchableOpacity, View, Alert} from "react-native";
import { RadioButton } from "react-native-paper";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import { EntradaTexto, estilos } from "../../componentes/ui/entradaDeTextoLoginCad";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import ValidadorSenha from "../../componentes/ui/ValidadorSenha";
import { avaliarSenha } from "../../componentes/AvaliarSenha";
import DropDownPicker from "react-native-dropdown-picker";
import { useState } from "react";
import FundoInicial from "../../componentes/FundoInicial";
import estilo from "./login.style";
import SenhaHint from "../../componentes/ui/SenhaHint";
import { cadastrarUsuario } from "../../src/services/api";


const Cadastro = ({ route, navigation }) => {
  const email = route?.params?.email ?? "";

  const [alert0, setAlert0] = useState(false);
  const [alert1, setAlert1] = useState(false);
  const [alert2, setAlert2] = useState(false);
  const [alert3, setAlert3] = useState(false);
  const [alertSucesso, setAlertSucesso] = useState(false);
  const [alertErro, setAlertErro] = useState(false);
  const [alertErroMsg, setAlertErroMsg] = useState(["", ""]);

  const [nome, setNome] = useState("");
  const [sobreNome, setSobreNome] = useState("");
  const [genero, setGenero] = useState("");             
  const [dtNascimento, setDtNascimento] = useState("");
  const [cidade, setCidade] = useState("");
  const [cpf, setCpf] = useState("");
  const [fomCpf, setFomCpf] = useState("");
  const [estado, setEstado] = useState(null);            
  const [senha, setSenha] = useState("");
  const [cSenha, setCSenha] = useState("");

  const [open, setOpen] = useState(false);
  const [estados, setEstados] = useState([
    { label: "AC", value: "AC" }, { label: "AL", value: "AL" }, { label: "AP", value: "AP" },
    { label: "AM", value: "AM" }, { label: "BA", value: "BA" }, { label: "CE", value: "CE" },
    { label: "DF", value: "DF" }, { label: "ES", value: "ES" }, { label: "GO", value: "GO" },
    { label: "MA", value: "MA" }, { label: "MT", value: "MT" }, { label: "MS", value: "MS" },
    { label: "MG", value: "MG" }, { label: "PA", value: "PA" }, { label: "PB", value: "PB" },
    { label: "PR", value: "PR" }, { label: "PE", value: "PE" }, { label: "PI", value: "PI" },
    { label: "RJ", value: "RJ" }, { label: "RN", value: "RN" }, { label: "RS", value: "RS" },
    { label: "RO", value: "RO" }, { label: "RR", value: "RR" }, { label: "SC", value: "SC" },
    { label: "SP", value: "SP" }, { label: "SE", value: "SE" }, { label: "TO", value: "TO" },
  ]);

  function voltarLogin() {
    navigation.navigate("Login");
  }

  function dtFormatacao(n) {
    let dataLimpa = (n || "").replace(/\D/g, "");
    let formatado = "";
    for (let i = 0; i < dataLimpa.length && i < 8; i++) {
      if (i > 0 && i % 2 === 0 && i < 6) formatado += "/";
      formatado += dataLimpa[i];
    }
    setDtNascimento(formatado);
  }

  function formatarCPF(valor) {
    const dig = String(valor).replace(/\D/g, "").slice(0, 11);

    const p1 = dig.slice(0, 3);
    const p2 = dig.slice(3, 6);
    const p3 = dig.slice(6, 9);
    const p4 = dig.slice(9, 11);

    let out = p1;
    if (p2) out += "." + p2;
    if (p3) out += "." + p3;
    if (p4) out += "-" + p4;

    return out;
  }

  function handleCPFChange(texto) {
    const formatado = formatarCPF(texto);
    setFomCpf(formatado);                
    setCpf(formatado.replace(/\D/g, "")); 
  }

  function parseDataBR(ddmmyyyy){
    const t = String(ddmmyyyy || "").trim();
    const m = t.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if(!m) return null;
    const d = +m[1], mo = +m[2], y = +m[3];
    const dt = new Date(y, mo - 1, d);
    if(dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
    const hoje = new Date();
    if (dt > hoje) return null;
    return dt.toISOString();
  }

  async function irParaEstilosMusicais() {
    const v = avaliarSenha(senha);
    if (!v.ok) {setAlert2(true);return;}
    if (senha !== cSenha) {setAlert0(true);return;}

    const diaMesAno = dtNascimento.split('/')
    if(diaMesAno.length !== 3){setAlert1(true); return;}
    if(diaMesAno[0] > 31 || diaMesAno[1] > 12 || diaMesAno[2] > 2025){setAlert1(true);return}

    const dataISO = parseDataBR(dtNascimento);
    if(!dataISO){ setAlert1(true); return; }

    if(!nome?.trim() || !sobreNome?.trim() || !email?.trim() || !senha || !cSenha || !dtNascimento?.trim() || !estado || !cidade?.trim()){setAlert3(true);return;}

    const generoAPI = genero === "f" ? "feminino" : genero === "m" ? "masculino" :"nao_informado";

    const payload = {
      nome: nome.trim(),
      sobrenome: sobreNome.trim(),
      email: String(email).trim(),
      senha,
      cpf: cpf || null,
      genero: generoAPI,
      data_nascimento: dataISO,
      cidade: cidade.trim(),
      estado: String(estado).toUpperCase(),
      gostos: [],
      perfil: {foto_url: null, status: null, badges: []}
    };

    try
    {
      const novo = await cadastrarUsuario(payload); //Chamando API
      navigation.navigate("Estilos", { usuarioId: novo?._id });
    }
    catch (e)
    {
      if(e?.erro === "duplicado"){
        const k = Object.keys(e?.detalhe || {})[0] || "campo";
        setAlertErroMsg(["Já existe", `Este ${k} já está em uso.`]);
        setAlertErro(true);
      }else{
        setAlertErroMsg(["Erro", "Falha ao cadastrar. Tente novamente."])
        setAlertErro(true);
      }
    }
    
  }

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Cadastre-se" />

      <View style={{ alignItems: "center" }}>
        <EntradaTexto rotulo="Nome" valor={nome} aoMudarTexto={setNome} />
        <EntradaTexto rotulo="Sobrenome" valor={sobreNome} aoMudarTexto={setSobreNome} />
        <EntradaTexto rotulo="CPF" valor={fomCpf} aoMudarTexto={handleCPFChange} />
        
        <View>
          <Text style={estilo.textoClaro}>Gênero</Text>
          <RadioButton.Group style={estilos.campo} onValueChange={setGenero} value={genero}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <RadioButton value="f" /><Text style={{ color: "#888888", fontSize: 13.4  }}>Feminino</Text>
              <RadioButton value="m" /><Text style={{ color: "#888888", fontSize: 13.4 }}>Masculino</Text>
              <RadioButton value="o" /><Text style={{ color: "#888888", fontSize: 13.4 }}>Prefiro não dizer</Text>
            </View>
          </RadioButton.Group>
        </View>

        <AlertaEscolha
          visivel={alert2}
          modo="ok"
          linhas={["Senha fraca",
            "Sua senha deve conter no mínimo 8 caracteres",
            "incluindo letras maiúsculas, minúsculas, números e caractere especial."]}
          onEscolha={() => setAlert2(false)}
        />

        <AlertaEscolha
          visivel={alertSucesso}
          modo="ok"
          linhas={["Sucesso",
            `Bem-vindo, ${nome || "usuário"}!`]}
          onEscolha={() => setAlertSucesso(false)}
        />
        
        <AlertaEscolha
          visivel={alertErro}
          modo="ok"
          linhas={alertErroMsg}
          onEscolha={() => setAlertErro(false)}
        />

        <AlertaEscolha
          visivel={alert3}
          modo="ok"
          linhas={["Atenção",
            "Preencha todos os campos obrigatórios."]}
          onEscolha={() => setAlert3(false)}
        />

        <AlertaEscolha
          visivel={alert1}
          modo="ok"
          linhas={["Atenção",
            "Data de nascimento invalida."]}
          onEscolha={() => setAlert1(false)}
        />

        <AlertaEscolha
          visivel={alert0}
          modo="ok"
          linhas={["Atenção",
            "As senhas não conferem."
          ]}
          onEscolha={() => setAlert0(false)}
        />

        <EntradaTexto
          rotulo="Data de Nascimento"
          placeholder="DD/ MM/ AAAA"
          valor={dtNascimento}
          aoMudarTexto={dtFormatacao}
        />

        <EntradaTexto rotulo="Cidade" valor={cidade} aoMudarTexto={setCidade} />

        <View style={estilos.container}>
          <Text style={estilo.textoClaro}>Estado</Text>
          <DropDownPicker
            listMode="MODAL"
            open={open}
            value={estado}
            items={estados}
            setOpen={setOpen}
            setValue={setEstado}
            setItems={setEstados}
            placeholder="Selecione a UF"
            placeholderStyle={{color: '#888888'}}
            style={[estilos.campo, { marginBottom: 7}]}
            modalTitle="Escolha seu estado"
            modalProps={{ animationType: "slide", transparent: false, presentationStyle: "overFullScreen" }}
            modalContentContainerStyle={{
              flex: 1, backgroundColor: "rgba(255, 255, 255)", justifyContent: "center",
              padding: 16, top: 0, borderTopLeftRadius: 56, borderTopRightRadius: 0,
            }}
            listItemContainerStyle={{ paddingVertical: 6 }}
            listItemLabelStyle={{ fontSize: 16 }}
          />
        </View>

        <View style={{ position: "relative"}}>
          
          <EntradaTexto
            rotulo="Senha"
            placeholder="* * * * * * *"
            aoMudarTexto={setSenha}
            valor={senha}
            seguro
            autoCapitalizar="none"
            mostrarOlhoSenha
            />
          <SenhaHint/>
          <ValidadorSenha senha={senha} />
        </View>

        <EntradaTexto
          rotulo="Confirmar senha"
          placeholder="* * * * * * *"
          aoMudarTexto={setCSenha}
          valor={cSenha}
          seguro
          autoCapitalizar="none"
          mostrarOlhoSenha
        />

        <BotaoGrande titulo="Cadastrar" onPress={irParaEstilosMusicais} />

        <TouchableOpacity onPress={voltarLogin} style={{ marginBottom: 85 }}>
          <Text style={estilo.textoClaro}>
            Já possui uma conta?<Text style={{ fontWeight: "800" }}> Entrar</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </FundoInicial>
  );
};

export default Cadastro;

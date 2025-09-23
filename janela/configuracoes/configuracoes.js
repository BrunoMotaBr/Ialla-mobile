import {Text, Pressable, StyleSheet, View} from 'react-native';
import ConfigItem from '../../componentes/ui/ConfigItem';
import { useAuth } from '../../context/AuthContext';
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import {EntradaTexto} from "../../componentes/ui/entradaDeTextoLoginCad"
import { useState } from 'react';
import FundoInicial from '../../componentes/FundoInicial';
import AlertaEscolha from '../../componentes/ui/AlertaEscolha';
import { MaterialCommunityIcons } from "@expo/vector-icons";


const Configuracoes = ({ navigation}) => {
  const [pesquisar, setPesquisar] = useState();
  const [open, setOpen] = useState(false);
  const [permitir, setPermitir] = useState(true);
  const [permitirLoca, setPermitirLoca] = useState(true);
  const [modoEscuro, setModoEscuro] = useState(false);
  const [forma, setForma] = useState(null);          // 'app' | 'email'
  const [frequencia, setFrequencia] = useState(null); // 'diario' | 'evento'
  const {logout} = useAuth();

  const sair = () =>
    Alert.alert("Sair da conta", "Deseja realmente sair?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Sair",
        style: "destructive",
        onPress: async () => {
          await logout(); // limpa token/sessão
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }], // nome da sua tela de login
          });
        },
      },
    ]);

  const desabilitado = !permitir;

  function enviarEmail(){
    setOpen(true);
  }

  return(
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Configurações" />

      <View>
        <EntradaTexto
          valor={pesquisar}
          aoMudarTexto={setPesquisar}
          placeholder='Pesquisar'
        />

        <AlertaEscolha
          visivel={open}
          modo="ok"
          linhas={[
            "Enviamos um e-mail para:",
            "Acesse e redefina sua senha!",
          ]}
          onEscolha={(res) => {
            // res === "ok"
            setOpen(false);
          }}
        />

        <Text style={estilo.tituloSessao}>Conta</Text>
        <View style={estilo.sessao}>
          <ConfigItem titulo="Dados pessoais" onPress={() => {navigation.navigate('DadosPessoais')}} />
          <ConfigItem titulo="Alterar senha" onPress={() => {/* TODO(navegação) */}} />
          <ConfigItem titulo="Bloqueados" onPress={() => {}} />
          <ConfigItem titulo="Excluir conta" onPress={() => {/* TODO(navegação) */}}/>
        </View>

        <Text style={[estilo.tituloSessao, { marginTop: 12 }]}>Notificações</Text>
        <View style={estilo.linhaTopo}>
          <Text style={estilo.subtitulo}>Permitir</Text>
          <Pressable
            onPress={() => setPermitir((v) => !v)}
            style={[estilo.checkbox, permitir && estilo.checkboxOn]}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: permitir }}
          >
            <MaterialCommunityIcons
              name={permitir ? "checkbox-marked" : "checkbox-blank-outline"}
              size={24}
              color={permitir ? "#1c1c1c" : "#cfcfcf"}
            />
          </Pressable>
        </View>

        <Text style={estilo.subtitulo}>Forma de notificação</Text>
        <Text style={estilo.ajuda}>Escolha como prefere receber as notificações:</Text>
        <View style={estilo.linha}>
          <Pressable
            disabled={desabilitado}
            onPress={() => setForma("app")}
            style={estilo.opcao}
          >
            <View style={[
              estilo.radio,
              forma === "app" && estilo.radioAtivo,
              desabilitado && estilo.off
            ]}/>
            <Text style={[estilo.txtOpcao, desabilitado && estilo.off]}>Pelo app</Text>
          </Pressable>

          <Pressable
            disabled={desabilitado}
            onPress={() => setForma("email")}
            style={estilo.opcao}
          >
            <View style={[
              estilo.radio,
              forma === "email" && estilo.radioAtivo,
              desabilitado && estilo.off
            ]}/>
            <Text style={[estilo.txtOpcao, desabilitado && estilo.off]}>Por e-mail</Text>
          </Pressable>
        </View>

        <Text style={[estilo.subtitulo, { marginTop: 8 }]}>Frequência:</Text>
        <View style={estilo.linha}>
          <Pressable
            disabled={desabilitado}
            onPress={() => setFrequencia("diario")}
            style={estilo.opcao}
          >
            <View style={[
              estilo.radio,
              frequencia === "diario" && estilo.radioAtivo,
              desabilitado && estilo.off
            ]}/>
            <Text style={[estilo.txtOpcao, desabilitado && estilo.off]}>Diário</Text>
          </Pressable>

          <Pressable
            disabled={desabilitado}
            onPress={() => setFrequencia("evento")}
            style={estilo.opcao}
          >
            <View style={[
              estilo.radio,
              frequencia === "evento" && estilo.radioAtivo,
              desabilitado && estilo.off
            ]}/>
            <Text style={[estilo.txtOpcao, desabilitado && estilo.off]}>Por evento</Text>
          </Pressable>
        </View>

        <Text style={estilo.subtitulo}>Localização em tempo real:</Text>
        <View style={[estilo.sessao, {flexDirection: 'row', justifyContent: 'space-between', padding: 5, paddingVertical: 10}]}>
          <Text>Permitir: </Text>
          <Pressable
            onPress={() => setPermitirLoca((v) => !v)}
            style={[estilo.checkbox, permitirLoca && estilo.checkboxOn]}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: permitirLoca }}
          >
            <MaterialCommunityIcons
              name={permitirLoca ? "checkbox-marked" : "checkbox-blank-outline"}
              size={24}
              color={permitirLoca ? "#1c1c1c" : "#cfcfcf"}
            />
          </Pressable>
        </View>
        
        <Text style={estilo.subtitulo}>Localização em tempo real:</Text>
        <View style={[estilo.sessao, {flexDirection: 'row', justifyContent: 'space-between', padding: 5, paddingVertical: 10}]}>
          <Text>{modoEscuro ? 'Ativado' : 'Desativado'}</Text>
          <Pressable
            onPress={() => setModoEscuro((v) => !v)}
            style={[estilo.checkbox, modoEscuro && estilo.checkboxOn]}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: modoEscuro }}
          >
            <MaterialCommunityIcons
              name={modoEscuro ? "checkbox-marked" : "checkbox-blank-outline"}
              size={24}
              color={modoEscuro ? "#1c1c1c" : "#cfcfcf"}
            />
          </Pressable>
        </View>

        <Text style={estilo.tituloSessao}>Suporte</Text>
        <View style={estilo.sessao}>
            <ConfigItem titulo="Fale conosco" onPress={() => {}}/>
            <ConfigItem titulo="Perguntas frequentes" onPress={() => {navigation.navigate("PerguntasFrequentes")}} />
        </View>
        
        <Text style={estilo.tituloSessao}>Informações</Text>
        <View style={estilo.sessao}>
            <ConfigItem titulo="Sobre o aplicativo" onPress={() => {navigation.navigate("SobreOAPP")}}/>
        </View>
        
        <Text style={estilo.tituloSessao}>Informações</Text>
        <View style={estilo.sessao}>
            <ConfigItem titulo="Termos de uso" onPress={() => {navigation.navigate("TextoLegal", { chave: "termos" });}}/>
            <ConfigItem titulo="Política de privacidade" onPress={() => {navigation.navigate("TextoLegal", { chave: "privacidade" });}} />
            <ConfigItem titulo="Conformidade e LGPD" onPress={() => {navigation.navigate("TextoLegal", { chave: "conformidade" });}} />
        </View>
        
        <ConfigItem titulo="Sair da conta" perigo onPress={sair} />
      </View>
    </FundoInicial> 
  )
}

export default Configuracoes

const estilo = StyleSheet.create({
  tituloSessao: { fontWeight: '700', fontSize: 15, color: '#1c1c1c', marginTop: 8 },
  sessao: { borderWidth: 1, borderColor: "#eee", borderRadius: 12, overflow: 'hidden', marginTop: 6 },

  linhaTopo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 },

  checkbox: {
    width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: "#cfcfcf",
    alignItems: "center", justifyContent: "center", backgroundColor: "#fff",
  },
  checkboxOn: { borderColor: "#fff", backgroundColor: "#fff" },
  checkboxMarca: { width: 10, height: 10, backgroundColor: "#1c1c1c", borderRadius: 2 },

  subtitulo: { fontSize: 14, fontWeight: '700', color: '#1c1c1c', marginTop: 10 },
  ajuda: { fontSize: 12, color: '#666', marginBottom: 6, marginTop: 2 },

  linha: { flexDirection: "row", alignItems: "center", gap: 18, flexWrap: "wrap", marginBottom: 4 },
  opcao: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 6, paddingRight: 10 },

  radio: {
    width: 18, height: 18, borderRadius: 18, borderWidth: 2,
    borderColor: "#cfcfcf", backgroundColor: "#fff",
  },
  radioAtivo: { borderColor: "#fff", backgroundColor: "#000", borderWidth: 5 },
  txtOpcao: { fontSize: 13, color: "#1c1c1c" },

  off: { opacity: 0.45 },
});

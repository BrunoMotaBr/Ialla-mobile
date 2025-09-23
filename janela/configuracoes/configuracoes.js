// src/janela/configuracoes/Configuracoes.js
import React, { useMemo, useState } from "react";
import {
  Text,
  Pressable,
  StyleSheet,
  View,
  Platform,
  Linking,
  Alert,
} from "react-native";
import * as Notifications from "expo-notifications";
import * as IntentLauncher from "expo-intent-launcher";
import Constants from "expo-constants";

import ConfigItem from "../../componentes/ui/ConfigItem";
import { useAuth } from "../../context/AuthContext";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import { EntradaTexto } from "../../componentes/ui/entradaDeTextoLoginCad";
import FundoInicial from "../../componentes/FundoInicial";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useLocation } from "../../context/LocationContext";

function normalizar(txt = "") {
  return txt
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

async function abrirConfigNotificacoes() {
  if (Platform.OS === "ios") {
    await Linking.openSettings();
  } else {
    try {
      await IntentLauncher.startActivityAsync(
        IntentLauncher.ActivityAction.APP_NOTIFICATION_SETTINGS,
        {
          extra: {
            "android.provider.extra.APP_PACKAGE":
              Constants.expoConfig?.android?.package || Constants.easConfig?.projectId,
          },
        }
      );
    } catch {
      await IntentLauncher.startActivityAsync(
        IntentLauncher.ActivityAction.APPLICATION_DETAILS_SETTINGS
      );
    }
  }
}

async function abrirConfigLocalizacao() {
  if (Platform.OS === "ios") {
    await Linking.openSettings();
  } else {
    try {
      await IntentLauncher.startActivityAsync(
        IntentLauncher.ActivityAction.LOCATION_SOURCE_SETTINGS
      );
    } catch {
      await IntentLauncher.startActivityAsync(
        IntentLauncher.ActivityAction.APPLICATION_DETAILS_SETTINGS
      );
    }
  }
}

const Configuracoes = ({ navigation }) => {
  const [pesquisar, setPesquisar] = useState("");
  const [open, setOpen] = useState(false);

  const [modoEscuro, setModoEscuro] = useState(false);
  const [forma, setForma] = useState(null);
  const [frequencia, setFrequencia] = useState(null); 

  const { logout } = useAuth();

  const {
    temPermissao: temPermLoc,
    posicao,
    pedirPermissao,
    obterAtual,
    iniciarWatch,
    pararWatch,
  } = useLocation();

  const [permNotificacoes, setPermNotificacoes] = useState(false);

  const sair = () =>
    Alert.alert("Sair da conta", "Deseja realmente sair?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Sair",
        style: "destructive",
        onPress: async () => {
          await logout();
          navigation.reset({ index: 0, routes: [{ name: "Login" }] });
        },
      },
    ]);

  const query = normalizar(pesquisar);

  const secoes = useMemo(
    () => [
      {
        titulo: "Conta",
        itens: [
          { titulo: "Dados pessoais", onPress: () => navigation.navigate("DadosPessoais") },
          { titulo: "Alterar senha", onPress: () => {/* TODO(navegação) */} },
          { titulo: "Bloqueados", onPress: () => {} },
          { titulo: "Excluir conta", onPress: () => {/* TODO(navegação) */} },
        ],
      },
      {
        titulo: "Suporte",
        itens: [
          { titulo: "Fale conosco", onPress: () => {} },
          { titulo: "Perguntas frequentes", onPress: () => navigation.navigate("PerguntasFrequentes") },
        ],
      },
      {
        titulo: "Informações",
        itens: [
          { titulo: "Sobre o aplicativo", onPress: () => navigation.navigate("SobreOAPP") },
        ],
      },
      {
        titulo: "Informações",
        itens: [
          { titulo: "Termos de uso", onPress: () => navigation.navigate("TextoLegal", { chave: "termos" }) },
          { titulo: "Política de privacidade", onPress: () => navigation.navigate("TextoLegal", { chave: "privacidade" }) },
          { titulo: "Conformidade e LGPD", onPress: () => navigation.navigate("TextoLegal", { chave: "conformidade" }) },
        ],
      },
    ],
    [navigation]
  );

  const secoesFiltradas = useMemo(() => {
    if (!query) return secoes;
    return secoes
      .map((sec) => ({
        ...sec,
        itens: sec.itens.filter((i) => normalizar(i.titulo).includes(query)),
      }))
      .filter((sec) => sec.itens.length > 0);
  }, [query, secoes]);


  const onPermitirNotificacoes = async () => {
    try {
      const cur = await Notifications.getPermissionsAsync();
      if (cur.status !== "granted") {
        const req = await Notifications.requestPermissionsAsync();
        if (req.status !== "granted") {
          await abrirConfigNotificacoes();
        }
      }
    } catch {
      await abrirConfigNotificacoes();
    } finally {
      const final = await Notifications.getPermissionsAsync();
      setPermNotificacoes(final.status === "granted");
    }
  };

  const onPermitirLocalizacao = async () => {
    try {
      const ok = await pedirPermissao();
      if (!ok) {
        await abrirConfigLocalizacao();
      }
    } catch {
      await abrirConfigLocalizacao();
    }
  };

  const testarLocalizacao = async () => {
    const pos = await obterAtual();
    if (!pos) {
      Alert.alert("Permissão necessária", "Ative a permissão de localização para continuar.");
      return;
    }
    Alert.alert(
      "Sua localização",
      `Lat: ${pos.coords.latitude.toFixed(6)}\nLng: ${pos.coords.longitude.toFixed(6)}`
    );
  };

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Configurações" />

      <View style={{ marginBottom: 50 }}>
        <EntradaTexto
          valor={pesquisar}
          aoMudarTexto={setPesquisar}
          placeholder="Pesquisar"
        />

        <AlertaEscolha
          visivel={open}
          modo="ok"
          linhas={["Enviamos um e-mail para:", "Acesse e redefina sua senha!"]}
          onEscolha={() => setOpen(false)}
        />

        {!query && (
          <>
            <Text style={[estilo.tituloSessao, { marginTop: 12 }]}>Notificações</Text>
            <View style={estilo.linhaTopo}>
              <Text style={estilo.subtitulo}>Permitir</Text>
              <Pressable
                onPress={onPermitirNotificacoes}
                style={[estilo.checkbox, permNotificacoes && estilo.checkboxOn]}
                accessibilityRole="button"
                accessibilityLabel="Permitir notificações"
              >
                <MaterialCommunityIcons
                  name={permNotificacoes ? "checkbox-marked" : "checkbox-blank-outline"}
                  size={24}
                  color={permNotificacoes ? "#1c1c1c" : "#cfcfcf"}
                />
              </Pressable>
            </View>

            <Text style={estilo.subtitulo}>Forma de notificação</Text>
            <Text style={estilo.ajuda}>Escolha como prefere receber as notificações:</Text>
            <View style={estilo.linha}>
              <Pressable
                disabled={!permNotificacoes}
                onPress={() => setForma("app")}
                style={estilo.opcao}
              >
                <View
                  style={[
                    estilo.radio,
                    forma === "app" && estilo.radioAtivo,
                    !permNotificacoes && estilo.off,
                  ]}
                />
                <Text style={[estilo.txtOpcao, !permNotificacoes && estilo.off]}>Pelo app</Text>
              </Pressable>

              <Pressable
                disabled={!permNotificacoes}
                onPress={() => setForma("email")}
                style={estilo.opcao}
              >
                <View
                  style={[
                    estilo.radio,
                    forma === "email" && estilo.radioAtivo,
                    !permNotificacoes && estilo.off,
                  ]}
                />
                <Text style={[estilo.txtOpcao, !permNotificacoes && estilo.off]}>Por e-mail</Text>
              </Pressable>
            </View>

            <Text style={[estilo.subtitulo, { marginTop: 8 }]}>Frequência:</Text>
            <View style={estilo.linha}>
              <Pressable
                disabled={!permNotificacoes}
                onPress={() => setFrequencia("diario")}
                style={estilo.opcao}
              >
                <View
                  style={[
                    estilo.radio,
                    frequencia === "diario" && estilo.radioAtivo,
                    !permNotificacoes && estilo.off,
                  ]}
                />
                <Text style={[estilo.txtOpcao, !permNotificacoes && estilo.off]}>Diário</Text>
              </Pressable>

              <Pressable
                disabled={!permNotificacoes}
                onPress={() => setFrequencia("evento")}
                style={estilo.opcao}
              >
                <View
                  style={[
                    estilo.radio,
                    frequencia === "evento" && estilo.radioAtivo,
                    !permNotificacoes && estilo.off,
                  ]}
                />
                <Text style={[estilo.txtOpcao, !permNotificacoes && estilo.off]}>Por evento</Text>
              </Pressable>
            </View>

            <Text style={estilo.subtitulo}>Localização em tempo real:</Text>
            <View
              style={[
                estilo.sessao,
                {
                  flexDirection: "row",
                  justifyContent: "space-between",
                  padding: 5,
                  paddingVertical: 10,
                },
              ]}
            >
              <Text>{temPermLoc ? "Ativado" : "Desativado"}</Text>
              <Pressable
                onPress={onPermitirLocalizacao}
                style={[estilo.checkbox, temPermLoc && estilo.checkboxOn]}
                accessibilityRole="button"
                accessibilityLabel="Permitir localização em tempo real"
              >
                <MaterialCommunityIcons
                  name={temPermLoc ? "checkbox-marked" : "checkbox-blank-outline"}
                  size={24}
                  color={temPermLoc ? "#1c1c1c" : "#cfcfcf"}
                />
              </Pressable>
            </View>

            <Pressable
              onPress={testarLocalizacao}
              style={{
                marginTop: 8,
                alignSelf: "flex-start",
                backgroundColor: "#1c1c1c",
                paddingHorizontal: 12,
                paddingVertical: 8,
                borderRadius: 8,
              }}
            >
              <Text style={{ color: "#fff" }}>Testar localização (foreground)</Text>
            </Pressable>
          </>
        )}

        <View style={{ marginTop: !query ? 12 : 0 }}>
          {(query ? secoesFiltradas : secoes).map((sec, idx) => (
            <View key={`${sec.titulo}-${idx}`}>
              <Text style={estilo.tituloSessao}>{sec.titulo}</Text>
              <View style={estilo.sessao}>
                {sec.itens.map((i) => (
                  <ConfigItem key={i.titulo} titulo={i.titulo} onPress={i.onPress} />
                ))}
              </View>
            </View>
          ))}
        </View>

        <ConfigItem titulo="Sair da conta" perigo onPress={sair} />
      </View>
    </FundoInicial>
  );
};

export default Configuracoes;

const estilo = StyleSheet.create({
  tituloSessao: { fontWeight: "700", fontSize: 15, color: "#1c1c1c", marginTop: 8 },
  sessao: { borderWidth: 1, borderColor: "#eee", borderRadius: 12, overflow: "hidden", marginTop: 6 },

  linhaTopo: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 12 },

  checkbox: {
    width: 30,
    height: 30,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#cfcfcf",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  checkboxOn: { borderColor: "#fff", backgroundColor: "#fff" },

  subtitulo: { fontSize: 14, fontWeight: "700", color: "#1c1c1c", marginTop: 10 },
  ajuda: { fontSize: 12, color: "#666", marginBottom: 6, marginTop: 2 },

  linha: { flexDirection: "row", alignItems: "center", gap: 18, flexWrap: "wrap", marginBottom: 4 },
  opcao: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 6, paddingRight: 10 },

  radio: {
    width: 18,
    height: 18,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "#cfcfcf",
    backgroundColor: "#fff",
  },
  radioAtivo: { borderColor: "#fff", backgroundColor: "#000", borderWidth: 5 },
  txtOpcao: { fontSize: 13, color: "#1c1c1c" },

  off: { opacity: 0.45 },
});

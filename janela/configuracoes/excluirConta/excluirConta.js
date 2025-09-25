import React, { useMemo, useState } from "react";
import { Text, View, Pressable, ActivityIndicator, Alert } from "react-native";
import FundoInicial from "../../../componentes/FundoInicial";
import CabecalhoComSeta from "../../../componentes/ui/cabecalhoTituloComSeta";
import { EntradaTexto } from "../../../componentes/ui/entradaDeTextoLoginCad";
import BotaoGrande from "../../../componentes/ui/BotaoGrande";
import AlertaEscolha from "../../../componentes/ui/AlertaEscolha";
import { FontAwesome6 } from "@expo/vector-icons";
import s from "./stylesCompartilhados";

const MOTIVOS = [
  { id: "frequencia", label: "Não estou usando o app com frequência" },
  { id: "tecnico", label: "Tive problemas técnicos" },
  { id: "experiencia", label: "Tive uma experiência ruim com um evento" },
  { id: "outro", label: "Outro motivo:" },
];

export default function ExcluirConta() {
  const [motivo, setMotivo] = useState("");
  const [outro, setOutro] = useState("");
  const [senha, setSenha] = useState("");
  const [aceite, setAceite] = useState(false);
  const [abrirAlerta, setAbrirAlerta] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const enviar = async () => {
    // TODO(api): enviar { motivo, outro, senha } para endpoint de exclusão
    if(senha && aceite){
      setAbrirAlerta(true);
    }else if(!aceite){
      Alert.alert('Ialla', "Precisa aceitar a caixa!")
    }else{
      Alert.alert('Ialla', "Precisa digitar a senha!")
    }
  };

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Excluir conta" />

      <View style={{ paddingBottom: 48, marginBottom: 165}}>
        <View style={s.alertBox}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <FontAwesome6 name="triangle-exclamation" size={18} color="#1c1c1c" />
            <Text style={s.alertTitle}>Aviso importante</Text>
          </View>
          <Text style={s.alertText}>
            Ao excluir sua conta, todas as suas informações, ingressos, eventos e dados pessoais
            serão <Text style={{ fontWeight: "700" }}>permanentemente removidos</Text>.{"\n"}
            Essa ação não poderá ser desfeita.
          </Text>
        </View>

        <Text style={s.sectionTitle}>Motivo da exclusão</Text>
        <Text style={s.sectionHelp}>Por que você está excluindo sua conta?</Text>

        <View style={{ marginTop: 6 }}>
          {MOTIVOS.map((m) => {
            const ativo = motivo === m.id;
            return (
              <Pressable
                key={m.id}
                onPress={() => setMotivo(m.id)}
                style={s.radioRow}
                accessibilityRole="radio"
                accessibilityState={{ selected: ativo }}
              >
                <View style={[s.radio, ativo && s.radioAtivo]} />
                <Text style={s.radioLabel}>{m.label}</Text>
              </Pressable>
            );
          })}
        </View>

        {motivo === "outro" && (
          <EntradaTexto
            rotulo="Outro motivo"
            valor={outro}
            aoMudarTexto={setOutro}
            placeholder="Descreva brevemente"
          />
        )}

        <EntradaTexto
          rotulo="Confirme sua senha para continuar"
          seguro
          valor={senha}
          aoMudarTexto={setSenha}
        />

        <Pressable
          onPress={() => setAceite((v) => !v)}
          style={[s.checkboxRow, { marginTop: 8 }]}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: aceite }}
        >
          <View style={[s.checkbox, aceite && s.checkboxOn]} />
          <Text style={s.checkboxLabel}>Eu entendo que esta ação é irreversível.</Text>
        </Pressable>

        <View style={{ marginTop: 12 }}>
          <BotaoGrande
            titulo={carregando ? <ActivityIndicator /> : <Text>Excluir conta</Text>}
            onPress={enviar}
            disabled={carregando}
            vermelho={true}
          />
        </View>

        <AlertaEscolha
          visivel={abrirAlerta}
          modo="ok"
          linhas={[
            "Solicitação registrada.",
            "Sua conta será excluída conforme os termos.",
          ]}
          onEscolha={() => setAbrirAlerta(false)}
        />
      </View>
    </FundoInicial>
  );
}

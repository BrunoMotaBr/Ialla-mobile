import React, { useState } from "react";
import { Text, View, Pressable, ActivityIndicator, Alert } from "react-native";
import FundoInicial from "../../componentes/FundoInicial";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import { EntradaTexto } from "../../componentes/ui/entradaDeTextoLoginCad";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import s from "./excluirConta/stylesCompartilhados";

const MOTIVOS = [
  {
    id: "conteudo_improprio",
    titulo: "Conteúdo impróprio",
    descricao: "Violência, nudez ou linguagem ofensiva.",
  },
  {
    id: "odio",
    titulo: "Discurso de ódio",
    descricao: "Ataques a raça, gênero, religião, etc.",
  },
  {
    id: "falso",
    titulo: "Informação falsa",
    descricao: "Fake news ou conteúdo enganoso.",
  },
  {
    id: "privacidade",
    titulo: "Violação de privacidade",
    descricao: "Dados pessoais ou imagens de alguém sem consentimento.",
  },
  {
    id: "assedio",
    titulo: "Assédio ou abuso",
    descricao: "Comportamento ofensivo ou intimidador.",
  },
  {
    id: "outro",
    titulo: "Outro motivo:",
    descricao: "",
  },
];

export default function DenunciarConteudo({navigation}) {
  const [motivo, setMotivo] = useState("");
  const [outro, setOutro] = useState("");
  const [abrirAlerta, setAbrirAlerta] = useState(false);
  const [carregando, setCarregando] = useState(false);

  function voltar(){
    setAbrirAlerta(false);
    navigation.reset({
        index: 0,
        routes: [{ name: "Menu" }],
    });
  }

  const enviar = async () => {
    if (!motivo) {
      Alert.alert("Ialla", "Escolha um motivo para a denúncia.");
      return;
    }
    if (motivo === "outro" && !outro.trim()) {
      Alert.alert("Ialla", "Descreva o motivo da denúncia em \"Outro motivo\".");
      return;
    }

    try {
      setCarregando(true);
      // TODO(api): enviar { motivo, outro } para endpoint de denúncia de conteúdo
      // await api.denunciarConteudo({ motivo, outro });

      setAbrirAlerta(true);
    } catch (e) {
      Alert.alert(
        "Ialla",
        "Não foi possível registrar sua denúncia. Tente novamente."
      );
    } finally {
      setCarregando(false);
    }
  };

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Reportar conteúdo" />

      <View style={{ paddingBottom: 48, marginBottom: 165 }}>
        {/* Texto de instrução, como na imagem */}
        <Text style={[s.sectionHelp, { marginBottom: 12 }]}>
          Informe o que há de errado com este conteúdo.
        </Text>

        {/* Lista de motivos (radios) */}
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
                <View style={{ flex: 1 }}>
                  <Text style={s.radioLabel}>{m.titulo}</Text>
                  {!!m.descricao && (
                    <Text
                      style={{
                        fontSize: 12,
                        color: "#777",
                        marginTop: 2,
                      }}
                    >
                      {m.descricao}
                    </Text>
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Campo "Outro motivo" igual ao da imagem */}
        {motivo === "outro" && (
          <EntradaTexto
            rotulo="Outro motivo"
            valor={outro}
            aoMudarTexto={setOutro}
            placeholder="Descreva brevemente"
          />
        )}

        <View style={{ marginTop: 16 }}>
          <BotaoGrande
            titulo={
              carregando ? <ActivityIndicator /> : <Text>Denunciar</Text>
            }
            onPress={enviar}
            disabled={carregando}
          />
        </View>

        <AlertaEscolha
          visivel={abrirAlerta}
          modo="ok"
          linhas={[
            "Denúncia enviada.",
            "Obrigado por nos ajudar a manter o Ialla mais seguro.",
          ]}
          onEscolha={voltar}
        />
      </View>
    </FundoInicial>
  );
}

import React, { useMemo, useState } from "react";
import { View, Text, Pressable, TextInput, StyleSheet, ActivityIndicator } from "react-native";
import FundoInicial from "../../componentes/FundoInicial";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";

const DATASETS = {
  contato: {
    titulo: "Fale conosco",
    helper: "Estamos aqui para ajudar. Selecione o motivo do contato e descreva o problema.",
    opcoes: [
      { id: "problema", label: "Problema técnico" },
      { id: "duvida", label: "Dúvida sobre funcionalidades" },
      { id: "sugestao", label: "Sugestão de melhoria" },
      { id: "feedback", label: "Feedback sobre o app" },
      { id: "outro", label: "Outro" },
    ],
    botao: "Enviar mensagem",
    mostraDescricaoLonga: true,
  },
  report: {
    titulo: "Reportar conteúdo",
    helper: "Informe o que há de errado com este conteúdo.",
    opcoes: [
      { id: "improprio", label: "Conteúdo impróprio", sub: "Violência, nudez ou linguagem ofensiva." },
      { id: "odio", label: "Discurso de ódio", sub: "Ataques a raça, gênero, religião, etc." },
      { id: "falso", label: "Informação falsa", sub: "Fake news ou conteúdo enganoso." },
      { id: "privacidade", label: "Violação de privacidade", sub: "Informações pessoais ou imagens de alguém sem consentimento." },
      { id: "assedio", label: "Assédio ou abuso", sub: "Comportamento ofensivo ou intimidante." },
      { id: "outro", label: "Outro" },
    ],
    botao: "Denunciar",
    mostraOutroMotivo: true,
  },
};

export default function FaleConosco({ route }) {
  const tipo = route?.params?.tipo === "report" ? "report" : "contato";
  const cfg = DATASETS[tipo];

  const [selected, setSelected] = useState("");
  const [descricao, setDescricao] = useState("");
  const [outro, setOutro] = useState("");
  const [open, setOpen] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const botaoDesabilitado = useMemo(() => {
    if (!selected) return true;
    if (tipo === "contato") return !descricao.trim();
    if (tipo === "report" && selected === "outro") return !outro.trim();
    return false;
  }, [selected, descricao, outro, tipo]);

  function enviar() {
    // TODO(api): enviar { tipo, motivo: selected, descricao, outro }
    setOpen(true);
  }

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo={cfg.titulo} />

      <View style={{ marginBottom: 240 }}>
        <Text style={s.helper}>{cfg.helper}</Text>

        <View style={{ gap: 10, marginTop: 10 }}>
          {cfg.opcoes.map((m) => {
            const ativo = selected === m.id;
            return (
              <Pressable
                key={m.id}
                onPress={() => setSelected(m.id)}
                style={s.radioRow}
                accessibilityRole="radio"
                accessibilityState={{ selected: ativo }}
              >
                <View style={[s.radio, ativo && s.radioAtivo]} />
                <View style={{ flex: 1 }}>
                  <Text style={s.radioLabel}>{m.label}</Text>
                  {m.sub ? <Text style={s.radioSub}>{m.sub}</Text> : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        {cfg.mostraDescricaoLonga ? (
          <>
            <Text style={[s.label, { marginTop: 14 }]}>Descreva sua solicitação:</Text>
            <TextInput
              value={descricao}
              onChangeText={setDescricao}
              style={s.textarea}
              placeholder="Digite aqui..."
              placeholderTextColor="#9E9E9E"
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />
          </>
        ) : null}

        {cfg.mostraOutroMotivo ? (
          <>
            <Text style={[s.label, { marginTop: 14 }]}>Outro motivo:</Text>
            <TextInput
              value={outro}
              onChangeText={setOutro}
              style={s.input}
              placeholder="Escreva aqui..."
              placeholderTextColor="#9E9E9E"
            />
          </>
        ) : null}

        <BotaoGrande
          titulo={carregando ? <ActivityIndicator /> : <Text>{cfg.botao}</Text>}
          onPress={enviar}
          disabled={carregando || botaoDesabilitado}
        />

        <AlertaEscolha
          visivel={open}
          modo="ok"
          linhas={tipo === "report" ? ["Obrigado!", "Seu reporte foi enviado."] : ["Obrigado!", "Recebemos sua mensagem."]}
          onEscolha={() => setOpen(false)}
        />
      </View>
    </FundoInicial>
  );
}

const s = StyleSheet.create({
  helper: { fontSize: 13, color: "#1c1c1c", textAlign: "left" },
  radioRow: { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "#cfcfcf",
    backgroundColor: "#fff",
    marginTop: 2,
  },
  radioAtivo: { borderColor: "#fff", backgroundColor: "#000", borderWidth: 5 },
  radioLabel: { fontSize: 13, color: "#1c1c1c" },
  radioSub: { fontSize: 11.5, color: "#6a6a6a", marginTop: 2 },
  label: { fontSize: 13, fontWeight: "600", color: "#1c1c1c" },
  textarea: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 120,
    fontSize: 13,
    color: "#1c1c1c",
    backgroundColor: "#fff",
  },
  input: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: "#1c1c1c",
    backgroundColor: "#fff",
  },
});

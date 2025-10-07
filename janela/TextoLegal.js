import React, { useEffect, useMemo } from "react";
import { Text, StyleSheet, View, ScrollView } from "react-native";
import FundoInicial from "../componentes/FundoInicial";
import CabecalhoComSeta from "../componentes/ui/cabecalhoTituloComSeta";

const TEXTOS_FIXOS = {
  conformidade: {
    titulo: "Conformidade e LGPD",
    conteudo: `
O IALLA está em total conformidade com a Lei Geral de Proteção de Dados (LGPD). Garantimos:
- Consentimento: solicitamos sua permissão antes de coletar ou usar qualquer dado.
- Transparência: explicamos claramente como seus dados são usados.
- Controle: você pode revisar, corrigir ou excluir seus dados a qualquer momento.
- Segurança: protegemos seus dados com rigor.

📩 DPO – Encarregado de Proteção de Dados
Nome: [Bruno Mota ou outro responsável]
E-mail: privacidade@ialla.com.br
Prazo de resposta: até 15 dias úteis

⚙️ Permissões no Dispositivo
Permissão | Finalidade
- Localização — Mostrar eventos próximos e check‑in geolocalizado
- Câmera — Escanear QR Codes, registrar stories e fotos
- Microfone — Enviar áudios e participar de interações futuras
- Notificações Push — Receber avisos de eventos, ingressos e mensagens
- Armazenamento — Salvar arquivos de mídia e capturas temporárias
`.trim(),
  },
  termos: {
    titulo: "Termos de Uso",
    conteudo: `
1. Aceitação
Ao usar o IALLA, você concorda com estes Termos. Se não concordar, não utilize a plataforma.

2. Regras de Uso
- Não é permitido conteúdo ofensivo, discriminatório, ilegal ou que infrinja direitos autorais.
- A criação de eventos deve seguir leis locais e diretrizes do IALLA.
- Cada conta é pessoal e intransferível.
- O uso indevido pode resultar em suspensão ou exclusão da conta.

3. Propriedade Intelectual
A marca IALLA, o logo, o design do app e funcionalidades são protegidos por direitos autorais. É proibida a reprodução sem autorização.
`.trim(),
  },
  privacidade: {
    titulo: "Política de Privacidade",
    conteudo: `
A privacidade dos nossos usuários é prioridade no IALLA. Esta Política explica como tratamos seus dados pessoais, em conformidade com a LGPD (Lei nº 13.709/2018).

1. Dados Coletados
a) Dados Pessoais — nome, e‑mail, telefone, CPF/CNPJ, data de nascimento, gênero, foto de perfil.
b) Interações — curtidas, comentários, eventos confirmados, check‑ins, stories assistidos, mensagens.
c) Geolocalização — com consentimento, para sugerir eventos próximos e mostrar pessoas na região.
d) Câmera e Microfone — para QR Codes, stories, foto de perfil e futuras interações (vídeo/áudio).
e) Cookies — lembrar preferências, sessões e otimizar uso na web.
f) Push — eventos, mensagens, check‑ins e promoções (com consentimento).

2. Finalidades
- Criar e gerenciar sua conta;
- Personalizar feed e recomendações;
- Processar ingressos e check‑ins;
- Notificar atividades importantes;
- Prevenir fraudes e cumprir obrigações legais.

3. Compartilhamento
- Organizadores dos eventos que você interage;
- Plataformas de pagamento;
- Serviços de hospedagem, autenticação, notificações e analytics;
- Autoridades legais, quando exigido.

4. Segurança
Dados em servidores seguros, com criptografia, controles de acesso e backups.
`.trim(),
  },
};

export default function TextoLegal({ route, navigation }) {
  const { chave, titulo, conteudo } = route?.params ?? {};
  const dados = useMemo(() => {
    if (chave && TEXTOS_FIXOS[chave]) return TEXTOS_FIXOS[chave];
    return { titulo: titulo ?? "Informações", conteudo: (conteudo || "Nenhum conteúdo informado.").trim() };
  }, [chave, titulo, conteudo]);

  useEffect(() => {
    navigation.setOptions({ title: dados.titulo });
  }, [navigation, dados.titulo]);

  const renderConteudo = (txt) => {
    const linhas = (txt || "").split("\n");
    return linhas.map((ln, i) => {
      const t = ln.trim();
      if (!t) return <View key={`sp-${i}`} style={estilo.spacer} />;
      // bullet quando começa com -, • ou número.
      const bullet = /^(-|•|\d+\.)\s*/.test(t);
      const limpo = t.replace(/^(-|•|\d+\.)\s*/, "");
      // subtítulo quando termina com ":" ou linha com emojis/seções
      const subtitulo = /[:：]$/.test(t) || /^[📩⚙️]/.test(t);
      return (
        <View key={`ln-${i}`} style={[estilo.linha, bullet && estilo.linhaBullet, subtitulo && estilo.linhaSubtitulo]}>
          {bullet && <Text style={estilo.bullet}>•</Text>}
          <Text style={[estilo.texto, subtitulo && estilo.subtitulo]}>
            {limpo || t}
          </Text>
        </View>
      );
    });
  };

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <View style={estilo.wrap}>
        <CabecalhoComSeta titulo={dados.titulo} margemBaixa={60} />
        <View style={estilo.card}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={estilo.cardConteudo}>
            {renderConteudo(dados.conteudo)}
          </ScrollView>
        </View>
      </View>
    </FundoInicial>
  );
}

const estilo = StyleSheet.create({
  wrap: { paddingHorizontal: 16, paddingBottom: 24, marginBottom: 200 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: 14,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  cardConteudo: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  linha: { flexDirection: "row", alignItems: "flex-start", marginBottom: 8 },
  linhaBullet: { paddingLeft: 4 },
  bullet: { marginRight: 8, lineHeight: 22, fontSize: 12, color: "#1c1c1c" },
  linhaSubtitulo: { marginTop: 12 },
  texto: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: "#1c1c1c",
  },
  subtitulo: {
    fontWeight: "600",
    color: "#0f172a",
  },
  spacer: { height: 6 },
});

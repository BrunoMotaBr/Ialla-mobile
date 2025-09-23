import React, { useEffect, useMemo } from "react";
import { Text, StyleSheet } from "react-native";
import FundoInicial from '../componentes/FundoInicial';
import CabecalhoComSeta from "../componentes/ui/cabecalhoTituloComSeta";

const TEXTOS_FIXOS = {
  conformidade: {
    titulo: "Conformidade e LGPD",
    conteudo:
      "Esta aplicação observa os princípios e bases legais da Lei Geral de Proteção de Dados (LGPD). " +
      "Coletamos dados mínimos necessários para prestação do serviço, com finalidades claras e legítimas. " +
      "Direitos do titular: confirmação de tratamento, acesso, correção, anonimização, portabilidade e exclusão, quando aplicável. " +
      "\n\nMedidas de segurança: controles de acesso, criptografia em repouso e em trânsito, revisão periódica de permissões e treinamento da equipe. " +
      "Em caso de dúvidas ou solicitações, entre em contato pelo nosso canal de privacidade.",
  },
  termos: {
    titulo: "Termos de Uso",
    conteudo:
      "Ao utilizar este aplicativo, você concorda com estes Termos de Uso. " +
      "O usuário compromete-se a fornecer informações verdadeiras, não violar direitos de terceiros e respeitar as leis vigentes. " +
      "Reservamo-nos o direito de suspender contas por uso indevido ou fraude. " +
      "\n\nLimitação de responsabilidade: não garantimos disponibilidade ininterrupta do serviço e não nos responsabilizamos por danos indiretos. " +
      "Atualizações destes termos podem ocorrer a qualquer momento, com comunicação apropriada.",
  },
  privacidade: {
    titulo: "Política de Privacidade",
    conteudo:
      "Descrevemos aqui como coletamos, utilizamos e armazenamos seus dados. " +
      "Categorias coletadas: dados de conta, uso do app e, quando autorizado, dados de localização para melhorar recomendações. " +
      "Compartilhamento: apenas com operadores contratados, sob obrigações de confidencialidade e segurança. " +
      "\n\nRetenção: mantemos dados pelo tempo necessário às finalidades e exigências legais. " +
      "Você pode gerenciar consentimentos nas configurações e solicitar remoção dos dados conforme a lei.",
  },
};

export default function TextoLegal({ route, navigation }) {
  // lê os parâmetros vindos pela navegação
  const { chave, titulo, conteudo } = route?.params ?? {};
  const dados = useMemo(() => {
        if (chave && TEXTOS_FIXOS[chave]) return TEXTOS_FIXOS[chave];
        return {
        titulo: titulo ?? "Informações",
        conteudo: conteudo ?? "Nenhum conteúdo informado.",
        };
    }, [chave, titulo, conteudo]);

    // atualiza o título do header do Stack
    useEffect(() => {
        navigation.setOptions({ title: dados.titulo });
    }, [navigation, dados.titulo]);


    return(
        <FundoInicial alturaTopo={170} raio={56}>
            <CabecalhoComSeta
                titulo={dados.titulo}
            />
            <Text style={estilo.texto}>{dados.conteudo}</Text>
        </FundoInicial>
    )
}

const estilo = StyleSheet.create({
    texto: {
        fontSize: 16,
        lineHeight: 22,
        color: "#1c1c1c",
  },
})
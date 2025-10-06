import React, { useEffect, useMemo } from "react";
import { Text, StyleSheet } from "react-native";
import FundoInicial from '../componentes/FundoInicial';
import CabecalhoComSeta from "../componentes/ui/cabecalhoTituloComSeta";

const TEXTOS_FIXOS = {
  conformidade: {
    titulo: "Conformidade e LGPD",
    conteudo:
    `
    
      O IALLA está em total conformidade com a Lei Geral de Proteção de Dados (LGPD). Garantimos:
      Consentimento: solicitamos sua permissão antes de coletar ou usar qualquer dado.
      Transparência: explicamos claramente como seus dados são usados.
      Controle: você pode revisar, corrigir ou excluir seus dados a qualquer momento.
      Segurança: protegemos seus dados com rigor.
      📩 DPO – Encarregado de Proteção de Dados
      Se quiser exercer seus direitos de acesso, correção ou exclusão de dados, entre em contato com nosso Encarregado:
      Nome: [Bruno Mota ou outro responsável]
      E-mail: privacidade@ialla.com.br
      Prazo de resposta: até 15 dias úteis
      ⚙️ Permissões no Dispositivo
      Ao instalar o aplicativo IALLA, você poderá ser solicitado a autorizar:
      Permissão	Finalidade
      Localização	Mostrar eventos próximos e check-in geolocalizado
      Câmera	Escanear QR Codes, registrar stories e fotos
      Microfone	Enviar áudios e participar de interações futuras
      Notificações Push	Receber avisos de eventos, ingressos e mensagens
      Armazenamento	Salvar arquivos de mídia e capturas temporárias
    
    `
      ,
  },
  termos: {
    titulo: "Termos de Uso",
    conteudo:
      `
      
        1. Aceitação
        Ao usar o IALLA, você concorda com estes Termos. Se não concordar, não utilize a plataforma.
        2. Regras de Uso
        Não é permitido conteúdo ofensivo, discriminatório, ilegal ou que infrinja direitos autorais.
        A criação de eventos deve seguir leis locais e diretrizes do IALLA.
        Cada conta é pessoal e intransferível.
        O uso indevido pode resultar em suspensão ou exclusão da conta.
        3. Propriedade Intelectual
        A marca IALLA, o logo, o design do app e funcionalidades são protegidos por direitos autorais. É proibida a reprodução sem autorização.

      `,
  },
  privacidade: {
    titulo: "Política de Privacidade",
    conteudo:
      `
      A privacidade dos nossos usuários é prioridade no IALLA, uma plataforma que conecta pessoas e empresas em experiências sociais e eventos. Esta Política de Privacidade explica como tratamos seus dados pessoais, em conformidade com a LGPD (Lei nº 13.709/2018).
      1. Dados Coletados
      O IALLA coleta os seguintes dados:
      a) Dados Pessoais
      Nome, e-mail, telefone, CPF/CNPJ, data de nascimento, gênero, foto de perfil.
      b) Dados de Interação
      Curtidas, comentários, eventos confirmados, check-ins, stories assistidos, mensagens enviadas.
      c) Geolocalização
      Coletamos sua localização com seu consentimento, para sugerir eventos próximos e mostrar pessoas na sua região.
      d) Câmera e Microfone
      Solicitamos acesso para:
      Escanear QR Codes de eventos;
      Registrar stories e fotos de perfil;
      Enviar mensagens em vídeo ou áudio (futuras funcionalidades);
      Participar de lives e interações com organizadores.
      e) Cookies e Tecnologias de Rastreamento
      Usamos cookies para lembrar preferências, armazenar sessões e otimizar seu uso na plataforma web.
      f) Push Notifications
      Enviamos notificações sobre eventos, mensagens, alertas de check-in e promoções, sempre com seu consentimento.
      2. Finalidade do Uso dos Dados
      Usamos os dados coletados para:
      Criar e gerenciar sua conta;
      Personalizar o feed e recomendações de eventos;
      Mostrar interações sociais relevantes;
      Processar compra de ingressos e check-ins;
      Notificar sobre atividades importantes;
      Prevenir fraudes, spam e uso indevido;
      Cumprir obrigações legais.
      3. Compartilhamento de Dados
      Seus dados só são compartilhados com:
      Organizadores dos eventos que você interage;
      Plataformas de pagamento;
      Serviços de hospedagem, autenticação, notificações, analytics;
      Autoridades legais, quando exigido.
      4. Armazenamento e Segurança
      Os dados são armazenados em servidores seguros e criptografados.
      Seguimos padrões rigorosos de segurança, controle de acesso e backups regulares.  

      `,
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
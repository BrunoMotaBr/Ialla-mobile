import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import FundoInicial from '../../componentes/FundoInicial';
import AccordionFAQ from "../../componentes/faq/AccordionFAQ";
import {View} from "react-native";


const PerguntasFrequentes = () => {
    
    return(
        <FundoInicial alturaTopo={170} raio={56}>
            <CabecalhoComSeta
                titulo="Perguntas frequentes"
            />
            <View style={{marginBottom: 150}}>
                <AccordionFAQ
                    pergunta='Como posso encontrar eventos perto de mim?'
                    resposta='Abra a aba "Explorar" e use os filtros de localização, data e categoria para ver os eventos próximos.'
                />
                <AccordionFAQ
                    pergunta='Como faço para confirmar presença em um evento?'
                    resposta='Ao comprar ou resgatar um ingresso, use o QR Code no dia do evento para confirmar sua presença.'
                />
                <AccordionFAQ
                    pergunta='Onde vejo meus ingressos?'
                    resposta='Acesse a aba “Ingressos” no menu. Lá você encontra seus ingressos ativos, passados e usados.'
                />
                <AccordionFAQ
                    pergunta='É possível interagir com outros participantes do evento?'
                    resposta='Sim, após confirmar presença, você entra no grupo exclusivo do evento para conversar com os outros participantes.'
                />
                <AccordionFAQ
                    pergunta='Como edito meus dados pessoais?'
                    resposta='Vá em “Perfil” > “Editar Perfil” e atualize as informações que desejar.'
                />
                <AccordionFAQ
                    pergunta='Minhas informações estão protegidas?'
                    resposta='Sim! Seguimos a LGPD (Lei Geral de Proteção de Dados) e usamos criptografia para proteger seus dados.'
                />
                <AccordionFAQ
                    pergunta='Como recebo notificações sobre eventos?'
                    resposta='Ative as notificações em “Configurações” e escolha se deseja ser avisado por app, e-mail ou WhatsApp.'
                />
                <AccordionFAQ
                    pergunta='Como recebo recomendações personalizadas?'
                    resposta='O IALLA usa seus interesses e histórico de eventos para sugerir opções que combinam com seu perfil.'
                />
            </View>
        </FundoInicial>
    )
}

export default PerguntasFrequentes
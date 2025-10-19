import React, { useState } from "react";
import { View, Text, Image } from "react-native";
import FundoInicial from "../../../componentes/FundoInicial";
import CabecalhoComSeta from "../../../componentes/ui/cabecalhoTituloComSeta";
import BotaoGrande from "../../../componentes/ui/BotaoGrande";
import s from "./stylesCompartilhados";

const ITENS = [
  { id: "explorar",  icon: require('../../../assets/icons/localizacao.png'), title: "Explorar eventos",  desc: "Descubra os melhores eventos da sua região", size: 64 },
  { id: "ingressos", icon: require('../../../assets/icons/carrinhoDeCompra.png'),    title: "Comprar ingressos", desc: "Garanta seu lugar com segurança", size: 64 },
  { id: "conquistas",icon: require('../../../assets/icons/medalha.png'),           title: "Ganhar conquistas", desc: "Complete desafios nos check-ins", size: 64 },
  { id: "postar",    icon: require('../../../assets/icons/camera.png'),           title: "Postar fotos e vídeos", desc: "Compartilhe momentos no app", size: 64 },
  { id: "companhia", icon: require('../../../assets/icons/dupla.png'),            title: "Companhia garantida", desc: "Conecte-se com quem também vai", size: 64 },
  { id: "lembretes", icon: require('../../../assets/icons/notificacao.png'),             title: "Receber lembretes",  desc: "Não perca o início dos eventos", size: 64 },
];

export default function AntesDePartir({ navigation }) {
  const [carregando] = useState(false);

  const irParaExcluir = () => {
    navigation.navigate("ExcluirConta");
  };

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Antes de parttir" />

      <View style={{ paddingBottom: 36, marginBottom: 60}}>
        <Text style={s.h1}>Você vai sentir falta do IALLA!</Text>
        <Text style={s.helper}>
          Ao excluir sua conta você perderá acesso a todas essas funcionalidades:
        </Text>

        <View style={s.grid}>
          {ITENS.map((i) => (
            <View key={i.id} style={s.card}>
              <Image source={i.icon} style={{width: 56, height: i.size}}/>
              <Text style={s.cardTitle}>{i.title}</Text>
              <Text style={s.cardDesc}>{i.desc}</Text>
            </View>
          ))}
        </View>

        <Text style={s.footerMsg}>
          Antes de sair, que tal explorar tudo o que o app pode oferecer?
        </Text>

        <BotaoGrande
          titulo={<Text>Excluir conta mesmo assim</Text>}
          onPress={irParaExcluir}
          disabled={carregando}
          vermelho={true}
        />
      </View>
    </FundoInicial>
  );
}

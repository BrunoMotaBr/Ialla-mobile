import React, { useState } from "react";
import { View, Text } from "react-native";
import FundoInicial from "../../../componentes/FundoInicial";
import CabecalhoComSeta from "../../../componentes/ui/cabecalhoTituloComSeta";
import BotaoGrande from "../../../componentes/ui/BotaoGrande";
import { FontAwesome6 } from "@expo/vector-icons";
import s from "./stylesCompartilhados";

const ITENS = [
  { id: "explorar",  icon: "map-location-dot", title: "Explorar eventos",  desc: "Descubra os melhores eventos da sua região" },
  { id: "ingressos", icon: "ticket-simple",    title: "Comprar ingressos", desc: "Garanta seu lugar com segurança" },
  { id: "conquistas",icon: "trophy",           title: "Ganhar conquistas", desc: "Complete desafios nos check-ins" },
  { id: "postar",    icon: "camera",           title: "Postar fotos e vídeos", desc: "Compartilhe momentos no app" },
  { id: "companhia", icon: "users",            title: "Companhia garantida", desc: "Conecte-se com quem também vai" },
  { id: "lembretes", icon: "bell",             title: "Receber lembretes",  desc: "Não perca o início dos eventos" },
];

export default function AntesDePartir({ navigation }) {
  const [carregando] = useState(false);

  const irParaExcluir = () => {
    // TODO(navegação): ajustar para o nome correto da rota de exclusão, se necessário.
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
              <FontAwesome6 name={i.icon} size={22} color="#1c1c1c" />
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

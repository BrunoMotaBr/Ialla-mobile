import React from "react";
import { View, StyleSheet, Platform, ScrollView } from "react-native";

export default function FundoInicial({
  usarScroll = true,
  children,
  alturaTopo = 350,     // altura do bloco preto
  raio = 48,            // raio do canto arredondado do bloco branco
  corTopo = "#1C1C1C",  // preto do topo
  corBase = "#FFFFFF",  // branco da base
  estiloContainer,      // estilos extras
}) {
  const ConteudoBase = usarScroll ? ScrollView : View;

  return (
    <ConteudoBase
      showsHorizontalScrollIndicator={false}
      style={[styles.container, estiloContainer]}
    >
      <View>
        {/* topo preto */}
        <View
          style={[styles.topo, { height: alturaTopo, backgroundColor: corTopo }]}
        />

        {/* base branca com canto arredondado à esquerda */}
        <View
          style={[
            styles.base,
            {
              top: alturaTopo - raio, // sobreposição para formar a curva
              backgroundColor: corBase,
              borderTopLeftRadius: raio,
              borderTopRightRadius: 0,
            },
          ]}
        />

        {/* conteúdo por cima do fundo */}
        <View style={styles.conteudo}>{children}</View>
      </View>
    </ConteudoBase>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  topo: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
  },
  base: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: -2 },
      },
      android: { elevation: 2 },
    }),
  },
  conteudo: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
  },
});

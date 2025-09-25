// componentes/FundoInicial.js
import React from "react";
import { View, StyleSheet, Platform, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function FundoInicial({
  usarScroll = true,
  children,
  alturaTopo = 350,
  raio = 48,
  corTopo = "#1C1C1C",          // usado se usarGradienteTopo=false
  corBase = "#FFFFFF",
  usarGradienteTopo = true,      // <-- novo
  coresTopo = ["#FF7A00", "#FFD400"], // <-- novo (imagem enviada)
  inicioTopo = { x: 0, y: 0 },   // <-- novo (esq→dir)
  fimTopo = { x: 1, y: 0 },      // <-- novo
  estiloContainer,
}) {
  const ConteudoBase = usarScroll ? ScrollView : View;

  return (
    <ConteudoBase showsHorizontalScrollIndicator={false} style={[styles.container, estiloContainer]}>
      <View>
        {/* topo com degradê ou cor sólida */}
        {usarGradienteTopo ? (
          <LinearGradient
            colors={coresTopo}
            start={inicioTopo}
            end={fimTopo}
            style={[styles.topo, { height: alturaTopo }]}
          />
        ) : (
          <View style={[styles.topo, { height: alturaTopo, backgroundColor: corTopo }]} />
        )}

        {/* base branca com canto arredondado à esquerda */}
        <View
          style={[
            styles.base,
            {
              top: alturaTopo - raio,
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
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  topo: { position: "absolute", left: 0, right: 0, top: 0 },
  base: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: -2 } },
      android: { elevation: 2 },
    }),
  },
  conteudo: { flex: 1, paddingHorizontal: 16, paddingTop: 24 },
});

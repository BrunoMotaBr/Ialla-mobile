// componentes/BotaoGrande.js
import React from "react";
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View, Image } from "react-native";

export default function BotaoGrande({
  titulo = "Iniciar sessão",
  onPress,
  claro = false,
  desabilitado = false,
  carregando = false,
  imagem,
  posicaoImagem = "esquerda",
  tamanhoImagem = 20,
  iconeEsquerda,       
  iconeDireita,        
  estiloBotao,
  estiloTexto,
  estiloImagem,
  ...rest
}) {
  const fundo = claro ? "#F5F5F5" : "#1c1c1c";
  const corTexto = claro ? "#1c1c1c" : "#FFFFFF";
  const opacidade = desabilitado || carregando ? 0.6 : 1;

  const BlocoImagem = () =>
    imagem ? (
      <Image source={imagem} style={[{ width: tamanhoImagem, height: tamanhoImagem }, estilos.img, estiloImagem]} />
    ) : null;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={desabilitado || carregando}
      style={[estilos.botao, { backgroundColor: fundo, opacity: opacidade }, estiloBotao]}
      {...rest}
    >
      {carregando ? (
        <ActivityIndicator />
      ) : (
        <View style={estilos.conteudo}>
          {iconeEsquerda || (posicaoImagem === "esquerda" && imagem) ? (
            <View style={estilos.lado}>
              {iconeEsquerda ? iconeEsquerda : <BlocoImagem />}
            </View>
          ) : (
            <View style={estilos.lado} />
          )}

          <Text style={[estilos.texto, { color: corTexto }, estiloTexto]} numberOfLines={1}>
            {titulo}
          </Text>

          {iconeDireita || (posicaoImagem === "direita" && imagem) ? (
            <View style={estilos.lado}>
              {iconeDireita ? iconeDireita : <BlocoImagem />}
            </View>
          ) : (
            <View style={estilos.lado} />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}


const estilos = StyleSheet.create({
  botao: {
    width: '100%',
    height: 40,
    gap: 8,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 12
  },
  conteudo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    width: "100%",
    justifyContent: "space-between",
  },
  texto: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    flexShrink: 1,
  },
  lado: {
    width: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  img: { resizeMode: "contain" },
});

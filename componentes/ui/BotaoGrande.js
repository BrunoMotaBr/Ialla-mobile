// componentes/BotaoGrande.js
import React from "react";
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function BotaoGrande({
  titulo = "Iniciar sessão",
  onPress,
  claro = false,           // fundo cinza claro
  preto = false,           // novo: força fundo preto
  vermelho = false,        // fundo vermelho
  desabilitado = false,
  carregando = false,

  imagem,                  // require(...) | { uri }
  posicaoImagem = "esquerda",
  tamanhoImagem = 20,

  iconeEsquerda,           // <AntDesign .../>
  iconeDireita,
  tamanhoIcone = 24,

  coresGradiente = ["#FF7A00", "#FFD400"],
  inicioGradiente = { x: 0, y: 0 },
  fimGradiente = { x: 1, y: 0 },

  estiloBotao,
  estiloTexto,
  estiloImagem,
  ...rest
}) {
  // regra: se NÃO for claro, nem vermelho, nem preto => usa gradiente
  const usarGradiente = !claro && !vermelho && !preto;

  const corTexto =
    claro ? "#1c1c1c" :
    (preto || vermelho) ? "#FFFFFF" :
    "#FFFFFF"; // gradiente: texto escuro para melhor contraste

  const fundoSólido = vermelho ? "#FF0000" : (claro ? "#F5F5F5" : "#1c1c1c");
  const opacidade = desabilitado || carregando ? 0.6 : 1;
  const ladoLargura = Math.max(28, tamanhoIcone, tamanhoImagem);

  const BlocoImagem = () =>
    imagem ? (
      <Image
        source={imagem}
        style={[{ width: tamanhoImagem, height: tamanhoImagem }, estilos.img, estiloImagem]}
      />
    ) : null;

  const Lado = ({ children }) => (
    <View style={[estilos.lado, { width: ladoLargura }]}>{children}</View>
  );

  const renderEsquerda = () =>
    iconeEsquerda ? iconeEsquerda :
    (posicaoImagem === "esquerda" && imagem ? <BlocoImagem /> : null);

  const renderDireita = () =>
    iconeDireita ? iconeDireita :
    (posicaoImagem === "direita" && imagem ? <BlocoImagem /> : null);

  const Conteudo = (
    <View style={estilos.conteudo}>
      <Lado>{renderEsquerda()}</Lado>
      <View style={estilos.centro}>
        <Text style={[estilos.texto, { color: corTexto }, estiloTexto]} numberOfLines={1}>
          {titulo}
        </Text>
      </View>
      <Lado>{renderDireita()}</Lado>
    </View>
  );

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={desabilitado || carregando}
      style={[estilos.botao, { opacity: opacidade }, estiloBotao]}
      {...rest}
    >
      {carregando ? (
        <ActivityIndicator color={corTexto} />
      ) : usarGradiente ? (
        <LinearGradient
          colors={coresGradiente}
          start={inicioGradiente}
          end={fimGradiente}
          style={estilos.fundo}
        >
          {Conteudo}
        </LinearGradient>
      ) : (
        <View style={[estilos.fundo, { backgroundColor: fundoSólido }]}>
          {Conteudo}
        </View>
      )}
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  botao: {
    width: "100%",
    height: 44,
    borderRadius: 10,
    overflow: "hidden",         // garante borda no gradiente
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
    marginBottom: 12,
  },
  fundo: {
    flex: 1,
    width: "100%",
    height: "100%",
    borderRadius: 10,
    paddingHorizontal: 8,
    justifyContent: "center",
  },
  conteudo: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  centro: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 20,
  },
  texto: {
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
  },
  lado: {
    alignItems: "center",
    justifyContent: "center",
    right: -50
  },
  img: { resizeMode: "contain" },
});

// janela/PagamentoPix.js
import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation, useRoute } from "@react-navigation/native";

function formatarValor(valor) {
  const n = Number(valor) || 0;
  return `R$ ${n.toFixed(2).replace(".", ",")}`;
}

export default function PagamentoPix() {
  const navigation = useNavigation();
  const route = useRoute();

  const { idEvento, tituloEvento, total = 0, itens = [] } = route.params || {};

  const totalFormatado = useMemo(() => formatarValor(total), [total]);

  // mock de linha digitável (pode vir da API depois)
  const linhaDigitavel = useMemo(() => {
    return `CNWNFNUNUF${String(Date.now()).slice(-10)}RGWE4`;
  }, []);

  function voltar() {
    navigation.goBack();
  }

  function concluirPedido() {
    // TODO(api): aqui você vai chamar o backend para registrar o pedido pago via Pix

    Alert.alert(
      "Ialla",
      "Pedido gerado com sucesso!\nO pagamento será confirmado após a leitura do QR Code."
    );

    // exemplo simples: volta para a tela anterior ou para a home
    navigation.popToTop();
  }

  return (
    <View style={estilos.tela}>
      {/* Cabeçalho */}
      <View style={estilos.cabecalho}>
        <TouchableOpacity onPress={voltar} style={estilos.botaoVoltar}>
          <Feather name="arrow-left" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={estilos.tituloCabecalho}>Pix</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Linha digitável */}
      <Text style={estilos.label}>Linha digitável</Text>
      <TextInput
        style={estilos.input}
        value={linhaDigitavel}
        editable={false}
        selectTextOnFocus
      />

      {/* QR Code (mock visual) */}
      <Text style={[estilos.label, { marginTop: 16 }]}>QR CODE</Text>
      <View style={estilos.cardQr}>
        {/* TODO(ui/api): substituir por componente de QR real (ex: react-native-qrcode-svg) */}
        <View style={estilos.qrFake}>
          <View style={estilos.qrLinha}>
            <View style={estilos.qrBloco} />
            <View style={estilos.qrBlocoMenor} />
            <View style={estilos.qrBloco} />
          </View>
          <View style={estilos.qrLinha}>
            <View style={estilos.qrBlocoMenor} />
            <View style={estilos.qrBloco} />
            <View style={estilos.qrBlocoMenor} />
          </View>
          <View style={estilos.qrLinha}>
            <View style={estilos.qrBloco} />
            <View style={estilos.qrBlocoMenor} />
            <View style={estilos.qrBloco} />
          </View>
        </View>

        <Text style={estilos.textoTotalPix}>
          Total: <Text style={estilos.textoTotalValor}>{totalFormatado}</Text>
        </Text>
      </View>

      {/* Botão Concluir pedido */}
      <LinearGradient
        colors={["#FF7A00", "#FFD400"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={estilos.botaoGradient}
      >
        <TouchableOpacity
          style={estilos.botaoToque}
          onPress={concluirPedido}
          activeOpacity={0.9}
        >
          <Text style={estilos.botaoTxt}>Concluir pedido</Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  botaoVoltar: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  tituloCabecalho: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "600",
    color: "#111",
  },
  label: {
    fontSize: 13,
    color: "#444",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    color: "#111",
  },
  cardQr: {
    marginTop: 4,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  qrFake: {
    width: 180,
    height: 180,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 12,
    justifyContent: "space-between",
  },
  qrLinha: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  qrBloco: {
    width: 46,
    height: 46,
    backgroundColor: "#111",
  },
  qrBlocoMenor: {
    width: 32,
    height: 32,
    backgroundColor: "#111",
    alignSelf: "center",
  },
  textoTotalPix: {
    marginTop: 12,
    fontSize: 14,
    color: "#444",
  },
  textoTotalValor: {
    fontWeight: "600",
    color: "#111",
  },
  botaoGradient: {
    borderRadius: 999,
    overflow: "hidden",
    marginTop: 24,
  },
  botaoToque: {
    paddingVertical: 12,
    alignItems: "center",
  },
  botaoTxt: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFF",
  },
});

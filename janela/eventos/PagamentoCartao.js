import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation, useRoute } from "@react-navigation/native";

function formatarValor(valor) {
  const n = Number(valor) || 0;
  return `R$ ${n.toFixed(2).replace(".", ",")}`;
}

export default function PagamentoCartao() {
  const navigation = useNavigation();
  const route = useRoute();

  const { idEvento, tituloEvento, total = 0, itens = [] } = route.params || {};

  const opcoesParcelamento = useMemo(() => {
    const base = Number(total) || 0;

    if (!base) return [];

    const opcoes = [];

    opcoes.push({
      id: "1x",
      labelPrincipal: `À vista ${formatarValor(base)}`,
      labelSecundario: "",
      valorTotal: base,
      parcelas: 1,
    });

    const maxParcelas = 10;
    for (let n = 2; n <= maxParcelas; n++) {
      const fatorJuros = 1 + 0.02 * (n - 1); // 2% por parcela adicional (mock)
      const valorComJuros = base * fatorJuros;
      const valorParcela = valorComJuros / n;

      opcoes.push({
        id: `${n}x`,
        labelPrincipal: `${n}x de ${formatarValor(valorParcela)}`,
        labelSecundario: `${formatarValor(valorComJuros)} com juros`,
        valorTotal: valorComJuros,
        parcelas: n,
      });
    }

    return opcoes;
  }, [total]);

  const [opcaoSelecionada, setOpcaoSelecionada] = useState(
    opcoesParcelamento[0]?.id || null
  );

  function voltar() {
    navigation.goBack();
  }

  function concluirPedido() {
    if (!opcaoSelecionada) {
      Alert.alert("Ialla", "Selecione uma opção de parcelamento.");
      return;
    }

    const plano = opcoesParcelamento.find((o) => o.id === opcaoSelecionada);

    console.log("Pedido em cartão:", {
      idEvento,
      tituloEvento,
      totalOriginal: total,
      planoSelecionado: plano,
      itens,
    });

    Alert.alert(
      "Ialla",
      "Pedido realizado com sucesso! O pagamento no cartão será processado."
    );

    navigation.popToTop();
  }

  return (
    <View style={estilos.tela}>
      <View style={estilos.cabecalho}>
        <TouchableOpacity onPress={voltar} style={estilos.botaoVoltar}>
          <Feather name="arrow-left" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={estilos.tituloCabecalho}>Cartão de crédito</Text>
        <View style={{ width: 32 }} />
      </View>

      <Text style={estilos.label}>Parcelamento</Text>

      <View style={estilos.cardParcelas}>
        {opcoesParcelamento.map((opcao) => {
          const selecionado = opcao.id === opcaoSelecionada;
          return (
            <TouchableOpacity
              key={opcao.id}
              style={estilos.linhaParcela}
              onPress={() => setOpcaoSelecionada(opcao.id)}
              activeOpacity={0.8}
            >
              <View style={estilos.radioOuter}>
                {selecionado && <View style={estilos.radioInner} />}
              </View>

              <View style={{ flex: 1 }}>
                <Text style={estilos.parcelaPrincipal}>
                  {opcao.labelPrincipal}
                </Text>
                {!!opcao.labelSecundario && (
                  <Text style={estilos.parcelaSecundaria}>
                    {opcao.labelSecundario}
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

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
  cardParcelas: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  linhaParcela: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#FF7A00",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#FF7A00",
  },
  parcelaPrincipal: {
    fontSize: 14,
    color: "#111",
    fontWeight: "500",
  },
  parcelaSecundaria: {
    fontSize: 12,
    color: "#777",
    marginTop: 2,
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

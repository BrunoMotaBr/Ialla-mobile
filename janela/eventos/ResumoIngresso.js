import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation, useRoute } from "@react-navigation/native";

function formatarValor(valor) {
  const n = Number(valor) || 0;
  return `R$ ${n.toFixed(2).replace(".", ",")}`;
}

export default function ResumoIngresso() {
  const navigation = useNavigation();
  const route = useRoute();

  // params esperados vindos da tela de Ingressos
  const {
    idEvento,
    tituloEvento,
    itens = [], // [{ id, nome, quantidade, preco, taxa }]
    total: totalParam,
  } = route.params || {};

  const total = useMemo(() => {
    if (typeof totalParam === "number") return totalParam;

    // calcula se não vier pronto
    return itens.reduce((acc, item) => {
      const qtd = Number(item.quantidade || 0);
      const preco = Number(item.preco || 0);
      const taxa = Number(item.taxa || 0);
      return acc + qtd * (preco + taxa);
    }, 0);
  }, [itens, totalParam]);

  function voltar() {
    navigation.goBack();
  }

  function irParaPagamento() {
    navigation.navigate("Pagamento", {
      idEvento,
      tituloEvento,
      itens,
      total,
    });
  }

  return (
    <View style={estilos.tela}>
      <View style={estilos.cabecalho}>
        <TouchableOpacity onPress={voltar} style={estilos.botaoVoltar}>
          <Feather name="arrow-left" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={estilos.tituloCabecalho}>Resumo da compra</Text>
        <View style={{ width: 32 }} />
      </View>

      <View style={estilos.card}>
        <Text style={estilos.nomeEvento} numberOfLines={2}>
          {tituloEvento || "Evento"}
        </Text>

        {itens
          .filter((it) => (it.quantidade || 0) > 0)
          .map((item) => {
            const qtd = Number(item.quantidade || 0);
            const unitario = Number(item.preco || 0) + Number(item.taxa || 0);
            const subtotal = qtd * unitario;

            return (
              <View key={item.id} style={estilos.linhaItem}>
                <Text style={estilos.itemNome}>
                  {qtd} x {item.nome}
                </Text>
                <Text style={estilos.itemValor}>{formatarValor(subtotal)}</Text>
              </View>
            );
          })}

        <View style={[estilos.linhaItem, { marginTop: 12 }]}>
          <Text style={[estilos.itemNome, { fontWeight: "700" }]}>Total</Text>
          <Text style={[estilos.itemValor, { fontWeight: "700" }]}>
            {formatarValor(total)}
          </Text>
        </View>
      </View>

      <LinearGradient
        colors={["#FF7A00", "#FFD400"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={estilos.botaoGradient}
      >
        <TouchableOpacity
          style={estilos.botaoToque}
          onPress={irParaPagamento}
          activeOpacity={0.9}
        >
          <Text style={estilos.botaoTxt}>Concluir compra</Text>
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
  card: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 24,
  },
  nomeEvento: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
    marginBottom: 12,
  },
  linhaItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
  itemNome: {
    fontSize: 14,
    color: "#111",
  },
  itemValor: {
    fontSize: 14,
    color: "#111",
  },
  botaoGradient: {
    borderRadius: 999,
    overflow: "hidden",
    marginTop: 8,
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

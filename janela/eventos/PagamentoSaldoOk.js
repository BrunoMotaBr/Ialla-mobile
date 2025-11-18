import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useAuth } from "../../context/AuthContext";
import { useNavigation, useRoute } from "@react-navigation/native";
import { BASE_URL_SQL } from "./carteira";

function formatarValor(valor) {
  const n = Number(valor) || 0;
  return `R$ ${n.toFixed(2).replace(".", ",")}`;
}

export default function PagamentoSaldoOk() {
  const navigation = useNavigation();
  const route = useRoute();
  const { usuario } = useAuth();
  const email = usuario?.email;

  const {
    idEvento,
    tituloEvento,
    total = 0,
    saldoAtual = 0,
    itens = [],
  } = route.params || {};

  const saldoRestante = useMemo(
    () => Math.max(0, Number(saldoAtual) - Number(total)),
    [saldoAtual, total]
  );

  const saldoAtualFmt = useMemo(() => formatarValor(saldoAtual), [saldoAtual]);
  const totalFmt = useMemo(() => formatarValor(total), [total]);
  const saldoRestanteFmt = useMemo(
    () => formatarValor(saldoRestante),
    [saldoRestante]
  );

  function voltar() {
    navigation.goBack();
  }

  async function concluirPedido() {
    try {
        const resp = await fetch(`${BASE_URL_SQL}/debitarSaldoCarteira`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                email: email,
                saldo: total,
            }),
        });

        const json = await resp.json();

        if (!json.resposta) {
            Alert.alert("Ialla", json.mensagem || "Erro ao debitar saldo.");
            return;
        }

        Alert.alert("Ialla", "Compra concluída com sucesso utilizando o saldo da carteira!");

        navigation.popToTop();

    } catch (e) {
        console.error("Erro ao debitar saldo:", e);
        Alert.alert("Ialla", "Erro interno ao processar pagamento.");
    }
    }


  return (
    <View style={estilos.tela}>
      <View style={estilos.cabecalho}>
        <TouchableOpacity onPress={voltar} style={estilos.botaoVoltar}>
          <Feather name="arrow-left" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={estilos.tituloCabecalho}>Saldo</Text>
        <View style={{ width: 32 }} />
      </View>

      <View style={estilos.card}>
        <Text style={estilos.linha}>
          <Text style={estilos.label}>Saldo atual: </Text>
          <Text style={estilos.valor}>{saldoAtualFmt}</Text>
        </Text>

        <Text style={estilos.linha}>
          <Text style={estilos.label}>Valor da compra: </Text>
          <Text style={estilos.valor}>{totalFmt}</Text>
        </Text>

        <View style={estilos.divisor} />

        <Text style={estilos.linha}>
          <Text style={estilos.label}>Saldo restante após pagamento: </Text>
          <Text style={[estilos.valor, { fontWeight: "700" }]}>
            {saldoRestanteFmt}
          </Text>
        </Text>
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
  card: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 24,
  },
  linha: {
    fontSize: 14,
    color: "#111",
    marginBottom: 6,
  },
  label: {
    fontWeight: "400",
    color: "#444",
  },
  valor: {
    fontWeight: "600",
    color: "#111",
  },
  divisor: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 8,
  },
  botaoGradient: {
    borderRadius: 999,
    overflow: "hidden",
    marginTop: 4,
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

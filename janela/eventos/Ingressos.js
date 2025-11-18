import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRoute, useNavigation } from "@react-navigation/native";

export default function Ingressos() {
  const route = useRoute();
  const navigation = useNavigation();
  const titulo = route.params.titulo

  const { ingressos = [], idEvento } = route.params || {};

  const [quantidades, setQuantidades] = useState(
    ingressos.map(() => 0)
  );

  function voltar() {
    navigation.goBack();
  }

  function alterarQuantidade(indice, delta) {
    setQuantidades((anterior) => {
      const copia = [...anterior];
      const novaQtd = (copia[indice] || 0) + delta;
      copia[indice] = Math.max(0, novaQtd);
      return copia;
    });
  }

  const temAlgumSelecionado = useMemo(
    () => quantidades.some((qtd) => qtd > 0),
    [quantidades]
  );

  const total = useMemo(() => {
    return ingressos.reduce((acc, ing, indice) => {
      const qtd = quantidades[indice] || 0;
      const valorUnitario = Number(ing.preco || 0) + Number(ing.taxa || 0);
      return acc + qtd * valorUnitario;
    }, 0);
  }, [ingressos, quantidades]);

  function continuar() {
    if (!temAlgumSelecionado) {
        Alert.alert("Ialla", "Selecione pelo menos um ingresso para continuar.");
        return;
    }

    const itensSelecionados = ingressos
        .map((ing, indice) => ({
            id: ing.id,
            nome: ing.nome,
            quantidade: quantidades[indice] || 0,
            preco: ing.preco,
            taxa: ing.taxa,
        }))
        .filter((it) => it.quantidade > 0);

    const total = itensSelecionados.reduce((acc, item) => {
        const unitario = Number(item.preco || 0) + Number(item.taxa || 0);
        return acc + item.quantidade * unitario;
    }, 0);

    navigation.navigate("ResumoIngresso", {
        idEvento,
        tituloEvento: titulo,
        itens: itensSelecionados,
        total,
    });
    }

  return (
    <View style={estilos.tela}>
      <View style={estilos.cabecalho}>
        <TouchableOpacity onPress={voltar} style={estilos.botaoVoltar}>
          <Feather name="arrow-left" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={estilos.tituloCabecalho}>Ingressos</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={estilos.conteudo}
        showsVerticalScrollIndicator={false}
      >
        {ingressos.map((ing, indice) => {
          const preco = Number(ing.preco || 0);
          const taxa = Number(ing.taxa || 0);
          const textoPreco = `R$ ${preco.toFixed(2).replace(".", ",")}`;
          const textoTaxa = `(+ R$ ${taxa.toFixed(2).replace(".", ",")} de taxa)`;
          const quantidade = quantidades[indice] || 0;

          return (
            <View key={ing.id || indice} style={estilos.cardIngresso}>
              <Text style={estilos.nomeIngresso}>{ing.nome}</Text>

              <View style={{ marginTop: 8 }}>
                <Text style={estilos.precoIngresso}>{textoPreco}</Text>
                <Text style={estilos.taxaIngresso}>{textoTaxa}</Text>
              </View>

              <View style={estilos.linhaQuantidade}>
                <TouchableOpacity
                  style={estilos.botaoMenos}
                  onPress={() => alterarQuantidade(indice, -1)}
                >
                  <Text style={estilos.textoBotaoSimples}>-</Text>
                </TouchableOpacity>

                <Text style={estilos.qtdTexto}>{quantidade}</Text>

                <LinearGradient
                  colors={["#FF7A00", "#FFD400"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={estilos.botaoMaisGradient}
                >
                  <TouchableOpacity
                    style={estilos.botaoMaisToque}
                    onPress={() => alterarQuantidade(indice, 1)}
                    activeOpacity={0.8}
                  >
                    <Text style={estilos.textoBotaoMais}>+</Text>
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            </View>
          );
        })}

        {/* Botão Continuar */}
        <LinearGradient
          colors={["#FF7A00", "#FFD400"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={estilos.botaoContinuarGradient}
        >
          <TouchableOpacity
            style={estilos.botaoContinuarToque}
            onPress={continuar}
            activeOpacity={0.9}
          >
            <Text style={estilos.textoBotaoContinuar}>Continuar</Text>
          </TouchableOpacity>
        </LinearGradient>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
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
    color: "#111111",
  },
  conteudo: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  cardIngresso: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 16,
  },
  nomeIngresso: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111111",
  },
  precoIngresso: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111111",
  },
  taxaIngresso: {
    fontSize: 12,
    color: "#777777",
    marginTop: 2,
  },
  linhaQuantidade: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  botaoMenos: {
    width: 44,
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  textoBotaoSimples: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111111",
  },
  qtdTexto: {
    width: 40,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "500",
    color: "#111111",
  },
  botaoMaisGradient: {
    width: 44,
    height: 40,
    borderRadius: 8,
    overflow: "hidden",
  },
  botaoMaisToque: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  textoBotaoMais: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  botaoContinuarGradient: {
    marginTop: 12,
    borderRadius: 999,
    overflow: "hidden",
  },
  botaoContinuarToque: {
    paddingVertical: 12,
    alignItems: "center",
  },
  textoBotaoContinuar: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});

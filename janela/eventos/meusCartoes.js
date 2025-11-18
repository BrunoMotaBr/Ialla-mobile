import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import FundoInicial from "../../componentes/FundoInicial";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";

// TODO(api): substituir MOCK_CARTOES por busca real na API
const MOCK_CARTOES = [
  {
    id: "1",
    bandeira: "mastercard",
    banco: "Santander",
    final: "1111",
  },
];

export default function MeusCartoes({ navigation }) {
  const [cartoes, setCartoes] = useState([]);

  useEffect(() => {
    // TODO(api): carregar cartões da API
    setCartoes(MOCK_CARTOES);
  }, []);

  function abrirCartao(cartao) {
    // TODO(nav/api): abrir detalhe do cartão, opções de remover, definir como padrão etc.
    Alert.alert(
      "Cartão",
      `${cartao.banco} **** ${cartao.final} (bandeira: ${cartao.bandeira})`
    );
  }

  function cadastrarNovoCartao() {
    navigation.navigate("cadNovoCartao");
  }

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Meus cartões" />

      <View style={{ paddingBottom: 48, marginBottom: 165, paddingHorizontal: 20 }}>
        {/* Lista de cartões cadastrados */}
        {cartoes.map((c) => (
          <TouchableOpacity
            key={c.id}
            style={estilos.card}
            onPress={() => abrirCartao(c)}
          >
            <View style={estilos.row}>
              <MaterialCommunityIcons
                name="credit-card-outline"
                size={24}
                color="#E63946"
              />
              <Text style={estilos.cardTexto}>
                {c.banco} **** {c.final}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Botão: cadastrar novo cartão */}
        <TouchableOpacity style={[estilos.card, estilos.cardNovo]} onPress={cadastrarNovoCartao}>
          <View style={estilos.row}>
            <MaterialCommunityIcons
              name="credit-card-plus-outline"
              size={24}
              color="#111"
            />
            <Text style={estilos.cardTexto}>Cadastrar novo cartão</Text>
          </View>
        </TouchableOpacity>
      </View>
    </FundoInicial>
  );
}

const estilos = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginTop: 16,
  },
  cardNovo: {
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  cardTexto: {
    fontSize: 16,
    fontWeight: "500",
    color: "#111",
  },
});

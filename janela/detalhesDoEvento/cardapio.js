import React, { useCallback, useEffect, useState, useMemo } from "react";
import { View, Text, TouchableOpacity, FlatList, Image, ScrollView } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import estilo from "./detalheDoEvento.style"; // você pode ajustar o caminho depois

export default function Cardapio() {
  const navigation = useNavigation();
  const { idEvento } = useRoute().params || {};

  const [aba, setAba] = useState("comidas"); // comidas | bebidas
  const [itens, setItens] = useState([]);

  const carregar = useCallback(async () => {
    // TODO(api): buscar cardápio do evento por idEvento
    setItens([]);
  }, [idEvento, aba]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const renderItem = useCallback(({ item }) => (
    <View style={estilo.itemCardapio}>
      <View style={estilo.imagemCardapio} />
      <View style={estilo.infoItem}>
        <Text style={estilo.nomeItem}>{item.nome}</Text>
        <Text style={estilo.descItem}>{item.descricao}</Text>
        <Text style={estilo.precoItem}>{item.preco}</Text>
      </View>
    </View>
  ), []);

  const categorias = useMemo(() => [
    { id: "comidas", nome: "Comidas" },
    { id: "bebidas", nome: "Bebidas" },
  ], []);

  return (
    <View style={estilo.tela}>
      <View style={estilo.topo}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={estilo.botaoIcone}>
          <Feather name="arrow-left" size={20} color="#111" />
        </TouchableOpacity>
        <Text style={estilo.tituloApp}>IALLA</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={estilo.conteudo}>
        <View style={estilo.caixaImagem}>
          {/* TODO(ui): carregar imagem real do evento */}
          <View style={estilo.placeholderCentro}>
            <Text style={estilo.txtPlaceholder}>FOTO DO EVENTO{"\n"}LUGAR E HORÁRIO</Text>
          </View>
        </View>

        <View style={estilo.abasLinha}>
          {categorias.map((c) => (
            <TouchableOpacity
              key={c.id}
              onPress={() => setAba(c.id)}
              style={[estilo.aba, aba === c.id && estilo.abaAtiva]}
            >
              <Text style={[estilo.abaTxt, aba === c.id && estilo.abaTxtAtiva]}>{c.nome}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <FlatList
          data={itens}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={estilo.listaCardapio}
          ListEmptyComponent={<Text style={estilo.vazioTxt}>Nenhum item nesta categoria.</Text>}
        />
      </ScrollView>
    </View>
  );
}

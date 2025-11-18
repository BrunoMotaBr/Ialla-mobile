import React, { useCallback, useEffect, useState, useMemo } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import estilo from "./detalheDoEvento.style";
import { obterCardapioMock } from "../../src/constants/cardapioMock";
import { LogoPequena } from "../../componentes/ui/logo";

export default function Cardapio() {
  const navigation = useNavigation();
  const params = useRoute().params || {};
  const { idEvento = "ing_9" } = params;

  console.log(idEvento)

  const [aba, setAba] = useState("comidas");
  const [itens, setItens] = useState([]);
  const [cabecalho, setCabecalho] = useState(null);

  const categorias = useMemo(
    () => [
      { id: "comidas", nome: "Comidas" },
      { id: "bebidas", nome: "Bebidas" },
    ],
    []
  );

  const carregar = useCallback(async () => {
    // TODO(api): substituir obterCardapioMock por chamada real na API:
    // const resp = await api.buscarCardapioEvento(idEvento, aba);
    // setCabecalho(resp.cabecalho);
    // setItens(resp.itens);

    const { cabecalho: cab, itens: lista } = obterCardapioMock({
      idEvento,
      categoria: aba,
    });
    setCabecalho(cab);
    setItens(lista);
  }, [idEvento, aba]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const renderItem = useCallback(
    ({ item }) => (
      <View style={estilo.itemCardapio}>
        {item.imagemUrl ? (
          <Image
            source={{ uri: item.imagemUrl }}
            style={estilo.imagemCardapio}
          />
        ) : (
          <View style={estilo.imagemCardapio} />
        )}

        <View style={estilo.infoItem}>
          <Text style={estilo.nomeItem}>{item.nome}</Text>
          <Text style={estilo.descItem}>{item.descricao}</Text>
          <Text style={estilo.precoItem}>{item.preco}</Text>
        </View>
      </View>
    ),
    []
  );

  return (
    <View style={estilo.tela}>
      <View style={estilo.topo}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={estilo.botaoIcone}
        >
          <Feather name="arrow-left" size={20} color="#111" />
        </TouchableOpacity>
        <LogoPequena />
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={estilo.conteudo}>
        <View style={estilo.caixaImagem}>
          {cabecalho?.capaUrl ? (
            <Image
              source={{ uri: cabecalho.capaUrl }}
              style={{ width: "100%", height: 160, borderRadius: 12 }}
            />
          ) : (
            <View style={estilo.placeholderCentro}>
              <Text style={estilo.txtPlaceholder}>FOTO DO EVENTO{"\n"}LUGAR E HORÁRIO</Text>
            </View>
          )}

          {cabecalho && (
            <View style={{ marginTop: -100, marginLeft: 50, backgroundColor: "#FFF", padding: 15, width: 150 }}>
              <Text style={estilo.tituloEvento}>{cabecalho.titulo}</Text>
              <Text style={estilo.subInfo}>{cabecalho.local}</Text>
              <Text style={estilo.subInfo}>{cabecalho.quandoTexto}</Text>
            </View>
          )}
        </View>

        <View style={estilo.abasLinha}>
          {categorias.map((c) => (
            <TouchableOpacity
              key={c.id}
              onPress={() => setAba(c.id)}
              style={[estilo.aba, aba === c.id && estilo.abaAtiva]}
            >
              <Text
                style={[
                  estilo.abaTxt,
                  aba === c.id && estilo.abaTxtAtiva,
                ]}
              >
                {c.nome}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <FlatList
          data={itens}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={estilo.listaCardapio}
          ListEmptyComponent={
            <Text style={estilo.vazioTxt}>
              Nenhum item nesta categoria.
            </Text>
          }
        />
      </ScrollView>
    </View>
  );
}

import React, { useMemo, useState } from "react";
import { View, Text, TouchableOpacity, Image, FlatList } from "react-native";
import styles from "../estilo/style";

// MOCK inicial (substituir por GET /me/favorites)
const MOCK = [
  { id: "evt_1", titulo: "Show no Bar do João", thumb: "https://picsum.photos/400/400?1", dataISO: "2025-09-01T20:00:00-03:00", local: "Bar do João" },
  { id: "evt_2", titulo: "Feira Geek",          thumb: "https://picsum.photos/400/400?2", dataISO: "2025-09-03T10:00:00-03:00", local: "Parque Municipal" },
];

export default function Favoritos({ navigation }) {
  const [itens, setItens] = useState(MOCK);

  const remover = (id) => {
    setItens((prev) => prev.filter((x) => x.id !== id));
    // TODO(API): DELETE /me/favorites/:id
  };

  const abrir = (evt) => navigation.navigate("DetalheEvento", { eventoId: evt.id });

  const Item = ({ item }) => (
    <TouchableOpacity style={styles.cardFav} onPress={() => abrir(item)}>
      <Image source={{ uri: item.thumb }} style={styles.img} />
      <View style={styles.info}>
        <Text numberOfLines={1} style={styles.titulo}>{item.titulo}</Text>
        <Text numberOfLines={1} style={styles.meta}>{item.local}</Text>
        <Text style={styles.meta}>{new Date(item.dataISO).toLocaleString()}</Text>
      </View>
      <TouchableOpacity style={styles.unsave} onPress={() => remover(item.id)}>
        <Text style={styles.unsaveTxt}>Remover</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Favoritos</Text>
      <FlatList
        data={itens}
        keyExtractor={(it) => it.id}
        renderItem={Item}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={<Text style={styles.empty}>Você ainda não salvou eventos.</Text>}
      />
    </View>
  );
}

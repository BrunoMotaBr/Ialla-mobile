import React from "react";
import { View, Text, FlatList, Image, TextInput, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import estilo from "../../janela/feed/feed.style";
import estilosCompartilhados from "../../estilo/estilosCompartilhados"; 
import FotoDePerfil from "./FotoDePerfil";

export default function CommentsSheet({
  visivel,
  comentarios,
  comentarioTexto,
  setComentarioTexto,
  onFechar,
  onEnviar,
}) {
  if (!visivel) return null;

  return (
    <View style={estilo.overlay}>
      <View style={estilo.sheet}>
        <View style={estilo.sheetHeader}>
          <Text style={estilo.sheetTitulo}>Comentários</Text>
          <TouchableOpacity onPress={onFechar}>
            <Text style={estilo.sheetFechar}>✕</Text>
          </TouchableOpacity>
        </View>

        {(!comentarios || comentarios.length === 0) ? (
          <Text style={{ padding: 12, color: "#6B7280" }}>Ainda não há comentários.</Text>
        ) : (
          <FlatList
            data={comentarios}
            keyExtractor={(c) => c.id}
            renderItem={({ item }) => (
              <View style={estilo.comentItem}>
                {item?.avatar ? (
                  <Image source={{ uri: item.avatar }} style={estilo.avatar} />
                ) : (
                  <View style={[estilo.comentAvatar, { backgroundColor: "#e5e7eb" }]} />
                )}
                <View style={{ flex: 1 }}>
                  <Text style={estilo.comentAutor}>
                    {item?.autor ?? ""} <Text style={estilo.comentTempo}>{item?.tempo ?? ""}</Text>
                  </Text>
                  <Text style={estilo.comentTexto}>{item?.texto ?? ""}</Text>
                </View>
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 12 }}
            showsVerticalScrollIndicator={false}
          />
        )}

        <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
          <TextInput
            value={comentarioTexto}
            onChangeText={setComentarioTexto}
            style={estilosCompartilhados.entradaDeTexto}
            placeholder="Escreva um comentário..."
          />
          <TouchableOpacity onPress={onEnviar}>
            <MaterialIcons
              name="send"
              size={24}
              color="#000"
              style={{ padding: 5, backgroundColor: "#d4af37", marginLeft: 5, borderRadius: 6 }}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

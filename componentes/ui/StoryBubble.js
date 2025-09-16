import React from "react";
import { TouchableOpacity, View, Image, Text } from "react-native";
import estilo from "../../janela/feed/feed.style";

export default function StoryBubble({ item, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={estilo.storyItem}>
      {item?.id === "add" ? (
        <View style={estilo.storyAdd}>
          <Text style={estilo.storyAddTxt}>+</Text>
        </View>
      ) : (
        <View style={[estilo.bordaBolha, item?.visto ? estilo.visto : estilo.naoVisto]}>
          {item?.avatar ? (
            <Image source={{ uri: item.avatar }} style={estilo.storyAvatar} />
          ) : (
            <View style={[estilo.storyAvatar, { backgroundColor: "#e5e7eb" }]} />
          )}
        </View>
      )}
      <Text style={estilo.storyNome} numberOfLines={1}>
        {item?.nome ?? ""}
      </Text>
    </TouchableOpacity>
  );
}

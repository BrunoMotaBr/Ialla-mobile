import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function CabecalhoComSeta({ titulo }) {
  const navigation = useNavigation();

  return (
    <View style={{ marginBottom: 80, flexDirection: "row", paddingTop: 30, justifyContent: "space-between", alignItems: "center" }}>
      <TouchableOpacity
        onPress={() => (navigation.canGoBack() ? navigation.goBack() : navigation.navigate("Menu"))}
        style={{ padding: 8 }}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Feather name="arrow-left" size={24} color="#FFF" />
      </TouchableOpacity>

      <Text style={{ color: "#FFF", fontWeight: "500", fontSize: 24 }}>{titulo}</Text>

      <View style={{ width: 24 }} /> 
    </View>
  );
}

import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function CabecalhoComSeta({ titulo, margemBaixa=80, margemAlta=0, corDoTexto="#FFF" }) {
  const navigation = useNavigation();

  return (
    <View style={{marginTop:margemAlta, marginBottom: margemBaixa, flexDirection: "row", paddingTop: 30, justifyContent: "space-between", alignItems: "center" }}>
      <TouchableOpacity
        onPress={() => (navigation.canGoBack() ? navigation.goBack() : navigation.navigate("Menu"))}
        style={{ padding: 8 }}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Feather name="arrow-left" size={24} color={corDoTexto} />
      </TouchableOpacity>

      <Text style={{ color: corDoTexto, fontWeight: "500", fontSize: 24 }}>{titulo}</Text>

      <View style={{ width: 24 }} /> 
    </View>
  );
}

import React, { useMemo } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";
import QRCode from "react-native-qrcode-svg";
import estilo from "./dentroDoEvento.style";

export default function QrCodeScreen({ navigation, route }) {
  const evento = route?.params?.evento ?? {};
  const idEvento =
    route?.params?.idEvento ??
    route?.params?.id ??
    evento?.id ??
    "";

  const usuarioNome = route?.params?.usuarioNome ?? "Usuário";

  const titulo = evento?.titulo ?? route?.params?.titulo ?? "";
  const local = evento?.local ?? route?.params?.local ?? "";
  const dataTexto = evento?.dataTexto ?? route?.params?.dataTexto ?? "";

  const valorQR = useMemo(() => {
    const token = route?.params?.qrToken ?? evento?.qrToken;
    return token
      ? String(token)
      : JSON.stringify({ e: String(idEvento), u: String(usuarioNome) });
  }, [route?.params?.qrToken, evento?.qrToken, idEvento, usuarioNome]);

  return (
    <View style={estilo.container}>
      <ScrollView contentContainerStyle={estilo.content}>
        <Text style={estilo.titulo}>{titulo}</Text>
        <Text style={estilo.sub}>{local}</Text>
        <Text style={estilo.sub}>{dataTexto}</Text>

        <View style={estilo.qrCard}>
          <QRCode value={valorQR} size={220} />
        </View>
      </ScrollView>
    </View>
  );
}

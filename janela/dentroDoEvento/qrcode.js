import React, { useMemo } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import QRCode from "react-native-qrcode-svg";
import estilo from "./dentroDoEvento.style";
import { LogoPequena } from "../../componentes/ui/logo";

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

  const voltar = () => {
    navigation.goBack();
  };

  return (
    <View style={[estilo.container, { paddingHorizontal: 0 }]}>
      {/* Cabeçalho */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 12,
          paddingTop: 8,
          paddingBottom: 4,
        }}
      >
        <TouchableOpacity onPress={voltar} style={{ padding: 6 }}>
          <Feather name="arrow-left" size={22} color="#111" />
        </TouchableOpacity>

        <LogoPequena />

        {/* espaço fake pra balancear o header */}
        <View style={{ width: 28 }} />
      </View>

      <ScrollView
        contentContainerStyle={[
          estilo.content,
          { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 32 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Card do evento (resumo) */}
        <View>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              marginBottom: 4,
            }}
            numberOfLines={2}
          >
            {titulo || "Seu ingresso"}
          </Text>
          {!!dataTexto && (
            <Text
              style={{
                color: "#1c1c1c",
                fontSize: 14,
                marginBottom: 2,
              }}
            >
              {dataTexto}
            </Text>
          )}
          {!!local && (
            <Text
              style={{
                color: "#5c5c5c",
                fontSize: 13,
              }}
              numberOfLines={1}
            >
              {local}
            </Text>
          )}
        </View>

        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 20,
            paddingVertical: 24,
            paddingHorizontal: 24,
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.18,
            shadowRadius: 10,
            elevation: 6,
          }}
        >
          <View
            style={{
              padding: 12,
              borderRadius: 16,
              backgroundColor: "#f5f5f5",
              marginBottom: 16,
            }}
          >
            <QRCode value={valorQR} size={220} />
          </View>

          <Text
            style={{
              fontSize: 14,
              color: "#111",
              fontWeight: "600",
              marginBottom: 4,
              textAlign: "center",
            }}
          >
            Apresente este QRCode na entrada
          </Text>
          <Text
            style={{
              fontSize: 12,
              color: "#666",
              textAlign: "center",
            }}
          >
            Mantenha a tela em brilho máximo e não compartilhe este código com
            desconhecidos.
          </Text>

          {!!usuarioNome && (
            <Text
              style={{
                fontSize: 12,
                color: "#999",
                marginTop: 10,
              }}
            >
              Ingresso para: <Text style={{ fontWeight: "600" }}>{usuarioNome}</Text>
            </Text>
          )}
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

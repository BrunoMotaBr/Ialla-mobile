import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";

export function EntradaTexto({
  rotulo,
  subRotulo,
  valor,
  aoMudarTexto,
  placeholder = "",
  teclado = "default",
  seguro = false,
  autoCapitalizar = "none",
  erro,
  dica,
  iconeEsquerda,
  iconeDireita,
  onPressIconeDireita,
  mostrarOlhoSenha = false,         // << novo: ativa o olho quando for campo de senha
  corOlho = "#666",
  tamOlho = 20,
  estiloContainer,
  estiloRotulo,
  estiloEntrada,
  ...propsInput
}) {
  const [oculto, setOculto] = useState(seguro);
  useEffect(() => setOculto(seguro), [seguro]);

  const renderDireita = () => {
    if (mostrarOlhoSenha && seguro) {
      return (
        <TouchableOpacity
          onPress={() => setOculto((v) => !v)}
          activeOpacity={0.7}
          style={estilos.iconeDir}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          accessibilityRole="button"
          accessibilityLabel={oculto ? "Mostrar senha" : "Ocultar senha"}
        >
          <Feather name={oculto ? "eye" : "eye-off"} size={tamOlho} color={corOlho} />
        </TouchableOpacity>
      );
    }

    return !!iconeDireita ? (
      <TouchableOpacity onPress={onPressIconeDireita} activeOpacity={0.7} style={estilos.iconeDir}>
        {iconeDireita}
      </TouchableOpacity>
    ) : null;
  };

  return (
    <View style={[estilos.container, estiloContainer]}>
      {!!rotulo && <Text style={[estilos.rotulo, estiloRotulo]}>{rotulo}</Text>}
      {!!subRotulo && <Text style={[estilos.subRotulo, estiloRotulo]}>{subRotulo}</Text>}

      <View style={estilos.campo}>
        {!!iconeEsquerda && <View style={estilos.iconeEsq}>{iconeEsquerda}</View>}

        <TextInput
          value={valor}
          onChangeText={aoMudarTexto}
          placeholder={placeholder}
          placeholderTextColor="#9E9E9E"
          keyboardType={teclado}
          secureTextEntry={oculto}
          autoCapitalize={autoCapitalizar}
          style={[estilos.entrada, estiloEntrada]}
          {...propsInput}
        />

        {renderDireita()}
      </View>

      {!!erro ? (
        <Text style={estilos.msgErro}>{erro}</Text>
      ) : !!dica ? (
        <Text style={estilos.msgDica}>{dica}</Text>
      ) : null}
    </View>
  );
}

export const estilos = StyleSheet.create({
  container: { maxWidth: 327, minWidth: 327, zIndex: 0 },
  rotulo: {
    color: "#1c1c1c",
    fontSize: 14,
    fontWeight: "200",
    marginBottom: 6,
  },
  subRotulo: {
    color: "#1c1c1c",
    fontSize: 14,
    fontWeight: "200",
    marginBottom: 6,
  },
  campo: {
    minHeight: 40,
    maxHeight: 40,
    width: "100%",
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CCCCCC",
    flexDirection: "row",
    alignItems: "center",
  },
  entrada: {
    flex: 1,
    fontSize: 16,
    color: "#1C1C1C",
    paddingVertical: Platform.OS === "ios" ? 12 : 0,
    includeFontPadding: false,
    textAlignVertical: "center",
    zIndex: 0
  },
  iconeEsq: { marginRight: 8 },
  iconeDir: { marginLeft: 8 },
  msgErro: { marginTop: 6, color: "#D32F2F", fontSize: 12 },
  msgDica: { marginTop: 6, color: "#757575", fontSize: 12 },
});

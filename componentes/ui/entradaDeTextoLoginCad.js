import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform } from "react-native";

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
  estiloContainer,
  estiloRotulo,
  estiloEntrada,
  ...propsInput
}) {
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
          secureTextEntry={seguro}
          autoCapitalize={autoCapitalizar}
          style={[estilos.entrada, estiloEntrada]}
          {...propsInput}
        />

        {!!iconeDireita && (
          <TouchableOpacity onPress={onPressIconeDireita} activeOpacity={0.7} style={estilos.iconeDir}>
            {iconeDireita}
          </TouchableOpacity>
        )}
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
  container: { maxWidth: "100%", minWidth: "95%"},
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
    minHeight: 48,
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
  },
  iconeEsq: { marginRight: 8 },
  iconeDir: { marginLeft: 8 },
  msgErro: { marginTop: 6, color: "#D32F2F", fontSize: 12 },
  msgDica: { marginTop: 6, color: "#757575", fontSize: 12 },
});

import React from "react";
import { Pressable, View, Text } from "react-native";
import { Feather } from "@expo/vector-icons";
import estilos from "./ConfigItem.style";

export default function ConfigItem({
  titulo,
  descricao,
  onPress,
  perigo = false,
  desabilitado = false,
  mostrarSeta = true,
  badgeTexto,            // ex: "Novo"
  direitaCustom,         // opcional: conteúdo à direita (substitui a seta)
  semBorda = false,
  acessibilidadeLabel,
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={desabilitado}
      accessibilityRole="button"
      accessibilityLabel={acessibilidadeLabel || titulo}
      style={({ pressed }) => [
        estilos.container,
        semBorda && estilos.semBorda,
        desabilitado && estilos.desabilitado,
        pressed && !desabilitado && estilos.pressed,
      ]}
    >
      <View style={estilos.esquerda}>
        <Text
          style={[
            estilos.titulo,
            perigo && estilos.perigo,
            desabilitado && estilos.tituloDesabilitado,
          ]}
          numberOfLines={1}
        >
          {titulo}
        </Text>

        {!!descricao && (
          <Text style={[estilos.descricao, desabilitado && estilos.tituloDesabilitado]} numberOfLines={2}>
            {descricao}
          </Text>
        )}
      </View>

      <View style={estilos.direita}>
        {!!badgeTexto && <View style={estilos.badge}><Text style={estilos.badgeTxt}>{badgeTexto}</Text></View>}

        {direitaCustom ? (
          direitaCustom
        ) : (
          mostrarSeta && <Feather name="chevron-right" size={20} color="#9e9e9e" />
        )}
      </View>
    </Pressable>
  );
}

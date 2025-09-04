import React from 'react';
import { View, Text, Button } from 'react-native';
import styles from "../estilo/style";

export default function DetalheEvento({ route, navigation }) {
  const { eventoId } = route.params || {};

  // TODO: buscar detalhes reais do evento por eventoId via API
  // TODO: exibir endereço, horário, organizador, descrição, fotos
  // TODO: botão "Confirmar presença" (gera QR / check-in)
  // TODO: exibir participantes e abrir chat após check-in
  // TODO: botão "Ver rota no mapa"

  return (
    <View>
      <Text>Detalhe do Evento</Text>
      <Text>ID: {String(eventoId || '')}</Text>
      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
}

import React from 'react';
import { View, Text } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { gerarPayloadCheckin } from '../lib/qrcode';

export default function QrCodeScreen() {
  const evento = { id: 1, nome: 'Evento teste' };
  const usuario = { id: 123, nome: 'Bruno' };

  const payload = gerarPayloadCheckin(evento, usuario);

  return (
    <View>
      <Text>Mostre este QR para validar o check-in</Text>
      <QRCode
        value={JSON.stringify(payload)}
        size={220}
        backgroundColor="white"
        color="black"
      />
    </View>
  );
}

// src/components/QrCodeCard.js
import { View, Text } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

export default function QrCodeCard({ valor, titulo = 'Meu QR de Check-in' }) {
  if (!valor) {
    return (
      <View style={{ padding: 16, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: 'red' }}>Valor do QR ausente</Text>
      </View>
    );
  }

  return (
    <View style={{ alignItems: 'center', gap: 12 }}>
      <Text style={{ fontSize: 16, fontWeight: '600' }}>{titulo}</Text>
      <QRCode
        value={valor}
        size={220}      // tamanho do QR
        backgroundColor="white"
      />
    </View>
  );
}

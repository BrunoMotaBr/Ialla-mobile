// src/components/QrScannerView.js
// Componente que só mostra a câmera e emite o dado lido para o pai

import { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { pedirPermissaoCamera } from '../lib/leitorQr';

export default function QrScannerView({ onLeitura }) {
  const [status, setStatus] = useState(null);   // 'granted' | 'denied' | null
  const [bloquear, setBloquear] = useState(false); // evita leituras duplas

  useEffect(() => {
    (async () => {
      const st = await pedirPermissaoCamera();
      setStatus(st);
    })();
  }, []);

  if (status !== 'granted') {
    return (
      <View style={{ flex:1, alignItems:'center', justifyContent:'center', padding:16 }}>
        <Text>Conceda acesso à câmera para ler o QR Code.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex:1 }}>
      <BarCodeScanner
        style={{ flex:1 }}
        onBarCodeScanned={({ data }) => {
          if (bloquear) return;
          setBloquear(true);
          // envia o texto lido para o pai decidir o que fazer
          onLeitura?.(data);
          // se quiser liberar nova leitura depois de 1s:
          setTimeout(() => setBloquear(false), 1000);
        }}
      />
    </View>
  );
}

// src/screens/LerQr.js
// Tela que junta o componente de câmera com a validação do payload

import { useState } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import QrScannerView from '../src/components/QrScannerView';
import { processarQrLido } from '../src/lib/leitorQr';

export default function LerQr() {
  const [ultimoResultado, setUltimoResultado] = useState(null);

  function handleLeitura(textoQr) {
    const resultado = processarQrLido(textoQr);
    setUltimoResultado(resultado);

    if (resultado.ok) {
      const { id_evento, id_usuario, exp } = resultado.dados || {};
      // aqui você pode chamar sua API de presença
      // ex: confirmarPresenca(id_evento, id_usuario)
      Alert.alert('QR válido ✅', `Evento: ${id_evento}\nUsuário: ${id_usuario}\nexp: ${exp}`);
    } else {
      Alert.alert('QR inválido ❌', `Motivo: ${resultado.motivo}`);
    }
  }

  return (
    <View style={{ flex:1 }}>
      <QrScannerView onLeitura={handleLeitura} />

      {/* área informativa opcional */}
      <View style={{ padding:12, borderTopWidth:1 }}>
        <Text style={{ fontWeight:'600', marginBottom:4 }}>Último status:</Text>
        <Text>{ultimoResultado ? JSON.stringify(ultimoResultado) : 'Aguardando leitura...'}</Text>
        <View style={{ height:8 }} />
        <Button title="Limpar status" onPress={() => setUltimoResultado(null)} />
      </View>
    </View>
  );
}

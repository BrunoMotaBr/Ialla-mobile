import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { validarPayloadCheckin } from '../src/lib/qrcode';

export default function LerQrCodeScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission]);

  const handleBarCodeScanned = ({ data }) => {
    if (scanned) return;
    setScanned(true);

    try {
      const payload = JSON.parse(data);
      const valido = validarPayloadCheckin(payload);

      if (valido) {
        Alert.alert('✅ Check-in válido!', `Bem-vindo ${payload.usuario.nome}`);
      } else {
        Alert.alert('❌ QR Code inválido ou expirado');
      }
    } catch (e) {
      Alert.alert('Erro ao ler QR Code', e.message);
    }

    // 🔹 Permite ler novamente após 3 segundos
    setTimeout(() => setScanned(false), 3000);
  };

  if (!permission) {
    return <Text>Solicitando permissão da câmera...</Text>;
  }

  if (!permission.granted) {
    return <Text>Permissão da câmera não concedida.</Text>;
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        onBarcodeScanned={handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
      />
      <View style={styles.overlay}>
        <Text style={styles.text}>Aponte a câmera para o QR Code</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 40,
  },
  text: {
    fontSize: 18,
    backgroundColor: 'rgba(0,0,0,0.6)',
    color: 'white',
    padding: 10,
    borderRadius: 8,
  },
});

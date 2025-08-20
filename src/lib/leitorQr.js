// src/lib/leitorQr.js
// Lógica do leitor de QR: permissão de câmera + validação do payload

import { BarCodeScanner } from 'expo-barcode-scanner';
import { validarPayloadCheckin } from './qrcode';

// pede permissão da câmera; retorna 'granted' | 'denied'
export async function pedirPermissaoCamera() {
  const { status } = await BarCodeScanner.requestPermissionsAsync();
  return status;
}

// processa o texto lido do QR e valida
export function processarQrLido(textoQr) {
  // aqui você pode decidir se aceita só JSON (nosso formato)
  const resultado = validarPayloadCheckin(textoQr);
  return resultado; // { ok: boolean, dados?, motivo? }
}

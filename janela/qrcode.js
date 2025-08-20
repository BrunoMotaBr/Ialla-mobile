// src/screens/MeuQr.js
import { useMemo } from 'react';
import { View, Button } from 'react-native';
import QrCodeCard from '../src/components/QrCodeCard';
import { gerarPayloadCheckin } from '../src/lib/qrcode';

export default function MeuQr() {
  // Exemplo: id do usuário/evento; pode vir do seu estado global/autenticação
  const idUsuario = 'u_42';
  const idEvento  = 'ev_123';

  // memoiza a geração do QR para não recalcular em todo render
  const valorQr = useMemo(() => {
    return gerarPayloadCheckin({
      idEvento,
      idUsuario,
      expiracaoSegundos: 300, // 5min
    });
  }, [idEvento, idUsuario]);

  return (
    <View style={{ flex: 1, padding: 16, alignItems: 'center', justifyContent: 'center', gap: 16 }}>
      <QrCodeCard valor={valorQr} titulo="Check-in do Evento" />

      {/* Exemplo: botão para regenerar um novo QR com nova expiração */}
      {/* Em um caso real, você poderia usar um estado e disparar setState para refazer o useMemo */}
      <Button title="Regenerar (exemplo)" onPress={() => { /* TODO: setState e refazer payload */ }} />
    </View>
  );
}

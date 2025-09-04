// screens/Notificacoes.js
import React, { useMemo, useState, useCallback } from 'react';
import {
  View, Text, TouchableOpacity, FlatList, RefreshControl,
} from 'react-native';
import styles from "../estilo/style";


const MOCK = [
  { id: 'n1', tipo: 'checkin', titulo: 'Check‑in confirmado', msg: 'Você confirmou presença em "Show no Bar do João".', ts: '2025-08-21T19:10:00-03:00', lida: false, eventoId: 'evt_1' },
  { id: 'n2', tipo: 'mensagem', titulo: 'Nova mensagem', msg: 'Bar do João respondeu no chat.', ts: '2025-08-21T18:30:00-03:00', lida: false, roomId: 'lugar_123' },
  { id: 'n3', tipo: 'promo', titulo: 'Promo relâmpago', msg: '50% off até às 22h.', ts: '2025-08-20T20:00:00-03:00', lida: true },
  { id: 'n4', tipo: 'lembrete', titulo: 'Seu evento é amanhã', msg: 'Feira Geek às 10:00.', ts: '2025-08-20T09:00:00-03:00', lida: true, eventoId: 'evt_2' },
];

export default function Notificacoes({ navigation }) {
  const [aba, setAba] = useState('naolidas'); // 'naolidas' | 'todas'
  const [items, setItems] = useState(MOCK);
  const [refreshing, setRefreshing] = useState(false);

  const data = useMemo(
    () => (aba === 'naolidas' ? items.filter(i => !i.lida) : items),
    [aba, items]
  );

  const marcarTudoComoLido = () => {
    setItems(prev => prev.map(n => ({ ...n, lida: true })));
    // TODO(API): POST /notifications/read-all
  };

  const abrir = (n) => {
    // marca como lida ao abrir
    setItems(prev => prev.map(x => (x.id === n.id ? { ...x, lida: true } : x)));
    // rotas sugeridas
    if (n.eventoId) navigation.navigate('DetalheEvento', { eventoId: n.eventoId });
    else if (n.roomId) navigation.navigate('Chat', { roomId: n.roomId });
    // TODO: outras ações por tipo
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // TODO(API): GET /notifications
    setTimeout(() => setRefreshing(false), 800);
  }, []);

  const Item = ({ n }) => (
    <TouchableOpacity onPress={() => abrir(n)} style={[styles.cardNot, !n.lida && styles.cardUnseen]}>
      <View style={styles.rowSpace}>
        <Text style={styles.tituloNot} numberOfLines={1}>{n.titulo}</Text>
        {!n.lida && <View style={styles.dot} />}
      </View>
      <Text style={styles.msg} numberOfLines={2}>{n.msg}</Text>
      <View style={styles.rowSpace}>
        <Text style={styles.time}>{new Date(n.ts).toLocaleString()}</Text>

        {/* Ações rápidas por tipo (mock) */}
        {n.tipo === 'checkin' && (
          <TouchableOpacity style={styles.btnMini} onPress={() => navigation.navigate('QR Code')}>
            <Text style={styles.btnMiniTxt}>Ver QR</Text>
          </TouchableOpacity>
        )}
        {n.tipo === 'mensagem' && (
          <TouchableOpacity style={styles.btnMini} onPress={() => navigation.navigate('Chat', { roomId: n.roomId })}>
            <Text style={styles.btnMiniTxt}>Abrir chat</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Notificações</Text>
        <TouchableOpacity onPress={marcarTudoComoLido}>
          <Text style={styles.markAll}>Marcar tudo como lido</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity style={[styles.tab, aba==='naolidas' && styles.tabAtiva]} onPress={()=>setAba('naolidas')}>
          <Text style={[styles.tabTxt, aba==='naolidas' && styles.tabTxtAtiva]}>Não lidas</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, aba==='todas' && styles.tabAtiva]} onPress={()=>setAba('todas')}>
          <Text style={[styles.tabTxt, aba==='todas' && styles.tabTxtAtiva]}>Todas</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        keyExtractor={(it) => it.id}
        renderItem={({ item }) => <Item n={item} />}
        contentContainerStyle={{ paddingBottom: 24 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={<Text style={styles.empty}>Sem notificações {aba==='naolidas' ? 'não lidas' : ''}.</Text>}
      />
    </View>
  );
}

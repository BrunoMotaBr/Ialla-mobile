import React, { useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import styles from "../estilo/style";

const MOCK = [
  { id: 't1', titulo: 'Show no Bar do João', dataISO: '2025-09-01T20:00:00-03:00', local: 'Bar do João', status: 'confirmado' },
  { id: 't2', titulo: 'Feira Geek',          dataISO: '2025-08-01T10:00:00-03:00', local: 'Parque Municipal', status: 'usado' },
  { id: 't3', titulo: 'Sertanejo Uni',        dataISO: '2025-09-05T22:00:00-03:00', local: 'Arena Norte', status: 'confirmado' },
];

export default function MeusEventos({ navigation }) {
  const [aba, setAba] = useState('proximos'); // 'proximos' | 'passados'

  const agora = Date.now();
  const { proximos, passados } = useMemo(() => {
    const prox = [];
    const past = [];
    for (const t of MOCK) {
      const tms = new Date(t.dataISO).getTime();
      (tms >= agora ? prox : past).push(t);
    }
    // ordena: próximos por data asc; passados por data desc
    prox.sort((a,b)=> new Date(a.dataISO)-new Date(b.dataISO));
    past.sort((a,b)=> new Date(b.dataISO)-new Date(a.dataISO));
    return { proximos: prox, passados: past };
  }, []);

  const data = aba === 'proximos' ? proximos : passados;

  const abrirQR = () => {
    // TODO: navegar para o QR do ingresso específico (se tiver)
    navigation.navigate('QR Code');
  };

  const Item = ({ item }) => (
    <View style={styles.cardME}>
      <View style={styles.rowSpace}>
        <Text style={styles.tituloME}>{item.titulo}</Text>
        <Text style={[styles.badge, item.status === 'confirmado' ? styles.badgeOk : styles.badgeUsed]}>
          {item.status === 'confirmado' ? 'Confirmado' : 'Usado'}
        </Text>
      </View>
      <Text style={styles.meta}>{item.local}</Text>
      <Text style={styles.meta}>{new Date(item.dataISO).toLocaleString()}</Text>

      <View style={styles.rowSpace}>
        <TouchableOpacity style={styles.btnSec} onPress={() => navigation.navigate('DetalheEvento', { eventoId: item.id })}>
          <Text style={styles.btnSecTxt}>Detalhes</Text>
        </TouchableOpacity>

        {aba === 'proximos' && (
          <TouchableOpacity style={styles.btnPrim} onPress={() => abrirQR()}>
            <Text style={styles.btnPrimTxt}>Mostrar QR</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Meus eventos</Text>

      <View style={styles.tabs}>
        <TouchableOpacity style={[styles.tab, aba==='proximos' && styles.tabAtiva]} onPress={()=>setAba('proximos')}>
          <Text style={[styles.tabTxt, aba==='proximos' && styles.tabTxtAtiva]}>Próximos</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, aba==='passados' && styles.tabAtiva]} onPress={()=>setAba('passados')}>
          <Text style={[styles.tabTxt, aba==='passados' && styles.tabTxtAtiva]}>Passados</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        keyExtractor={(it) => it.id}
        renderItem={Item}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={<Text style={{ textAlign:'center', marginTop: 24, color:'#666' }}>Nada por aqui.</Text>}
      />
    </View>
  );
}

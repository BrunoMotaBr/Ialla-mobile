import React, { useMemo, useState } from 'react';
import styles from "../estilo/style";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import Slider from '@react-native-community/slider';
//import { normalizar } from '../lib/uteis/uteis';

const DADOS_MOCK = [
  { id: 'evt_1', titulo: 'Show no Bar do João', local: 'Bar do João - Centro', dataISO: '2025-09-01T20:00:00-03:00', preco: 0,  categoria: 'música', distanciaKm: 1.2, lotacaoPct: 65 },
  { id: 'evt_2', titulo: 'Feira Geek',           local: 'Parque Municipal',    dataISO: '2025-09-03T10:00:00-03:00', preco: 25, categoria: 'feira',  distanciaKm: 3.5, lotacaoPct: 40 },
  { id: 'evt_3', titulo: 'Sertanejo Universitário', local: 'Arena Norte',      dataISO: '2025-09-05T22:00:00-03:00', preco: 60, categoria: 'música', distanciaKm: 8.1, lotacaoPct: 78 },
  { id: 'evt_4', titulo: 'Sertanejo', local: 'Arena Sul',      dataISO: '2025-09-05T22:00:00-03:00', preco: 60, categoria: 'música', distanciaKm: 5.1, lotacaoPct: 80 },
];

export default function Explorar({ navigation }) {
  const [modo, setModo] = useState('lista'); // 'lista' | 'mapa' (placeholder)
  const [busca, setBusca] = useState('');
  const [filtros, setFiltros] = useState({
    categoria: '',
    distanciaMaxKm: 10,
    precoMax: 999999,
    dataMinISO: '',
    dataMaxISO: '',
  });

  const eventosFiltrados = useMemo(() => {
    //const buscaNorm = normalizar(busca);
    return DADOS_MOCK.filter((e) => {
      //const tituloNorm = normalizar(e.titulo);
      //const localNorm = normalizar(e.local);

      const passaBusca = !buscaNorm || tituloNorm.includes(buscaNorm) || localNorm.includes(buscaNorm);
      const passaCategoria = !filtros.categoria || e.categoria === filtros.categoria;
      const passaDistancia = e.distanciaKm <= filtros.distanciaMaxKm;
      const precoNum = e.preco === 'gratuito' ? 0 : e.preco;
      const passaPreco = precoNum <= filtros.precoMax;

      const t = new Date(e.dataISO).getTime();
      const min = filtros.dataMinISO ? new Date(filtros.dataMinISO).getTime() : -Infinity;
      const max = filtros.dataMaxISO ? new Date(filtros.dataMaxISO).getTime() : Infinity;
      const passaData = t >= min && t <= max;

      return passaBusca && passaCategoria && passaDistancia && passaPreco && passaData;
    });
  }, [busca, filtros]);

  const abrirDetalhe = (evt) => navigation.navigate('DetalheDoEvento', { eventoId: evt.id });

  const Chip = ({ label, value }) => (
    <TouchableOpacity
      style={[styles.chip, filtros.categoria === value && styles.chipAtivo]}
      onPress={() => setFiltros((f) => ({ ...f, categoria: f.categoria === value ? '' : value }))}
    >
      <Text style={[styles.chipTexto, filtros.categoria === value && styles.chipTextoAtivo]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const renderEvento = ({ item }) => (
    <TouchableOpacity onPress={() => abrirDetalhe(item)} style={styles.cardEvento}>
      <View style={styles.cardHeader}>
        <Text style={styles.eventoTitulo}>{item.titulo}</Text>
        <Text style={styles.badgeCategoria}>{item.categoria}</Text>
      </View>

      <Text style={styles.eventoLocal}>{item.local}</Text>

      <View style={styles.rowSpace}>
        <Text style={styles.eventoInfo}>{new Date(item.dataISO).toLocaleString()}</Text>
        <Text style={styles.eventoInfo}>
          {item.preco === 0 || item.preco === 'gratuito' ? 'Gratuito' : `R$ ${item.preco}`}
        </Text>
      </View>

      <View style={styles.rowSpace}>
        <Text style={styles.eventoMeta}>Distância: {item.distanciaKm} km</Text>
        <Text style={styles.eventoMeta}>Lotação: {item.lotacaoPct}%</Text>
      </View>
    </TouchableOpacity>
  );

  const Header = (
    <View>
      {/* Título */}
      <Text style={styles.titulo}>Explorar eventos</Text>

      {/* Busca */}
      <TextInput
        style={styles.input}
        placeholder="Buscar por nome ou local"
        value={busca}
        onChangeText={setBusca}
      />

      {/* Filtros */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>Filtros</Text>

        {/* Categoria */}
        <Text style={styles.label}>Categoria</Text>
        <View style={styles.rowWrap}>
          <Chip label="Todas" value="" />
          <Chip label="Música" value="música" />
          <Chip label="Feira" value="feira" />
          <Chip label="Balada" value="balada" />
        </View>

        {/* Distância com Slider */}
        <View style={styles.sliderBox}>
          <View style={styles.sliderHeader}>
            <Text style={styles.label}>Distância máxima (km)</Text>
            <Text style={styles.valor}>{filtros.distanciaMaxKm.toFixed(1)} km</Text>
          </View>
          <Slider
            style={styles.slider}
            minimumValue={1}
            maximumValue={30}
            step={0.5}
            value={filtros.distanciaMaxKm}
            onValueChange={(v) => setFiltros((f) => ({ ...f, distanciaMaxKm: v }))}
          />
        </View>

        {/* Preço máximo */}
        <Text style={styles.label}>Preço máximo</Text>
        <View style={styles.rowWrap}>
          {[
            { label: 'Gratuito', val: 0 },
            { label: 'R$ 30', val: 30 },
            { label: 'R$ 60', val: 60 },
            { label: 'Sem limite', val: 999999 },
          ].map((opt) => (
            <TouchableOpacity
              key={opt.label}
              style={[styles.chip, filtros.precoMax === opt.val && styles.chipAtivo]}
              onPress={() => setFiltros((f) => ({ ...f, precoMax: opt.val }))}
            >
              <Text style={[styles.chipTexto, filtros.precoMax === opt.val && styles.chipTextoAtivo]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Toggle Lista/Mapa (mapa é só placeholder por enquanto) */}
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleBtn, modo === 'lista' && styles.toggleBtnAtivo]}
          onPress={() => setModo('lista')}
        >
          <Text style={[styles.toggleTxt, modo === 'lista' && styles.toggleTxtAtivo]}>Lista</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleBtn, modo === 'mapa' && styles.toggleBtnAtivo]}
          onPress={() => setModo('mapa')}
        >
          <Text style={[styles.toggleTxt, modo === 'mapa' && styles.toggleTxtAtivo]}>Mapa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <FlatList
      data={modo === 'lista' ? eventosFiltrados : []}
      keyExtractor={(item) => item.id}
      renderItem={renderEvento}
      ListHeaderComponent={Header}
      ListEmptyComponent={
        modo === 'mapa' ? (
          <View style={[styles.card, { alignItems: 'center' }]}>
            <Text>Mapa (placeholder)</Text>
          </View>
        ) : null
      }
      contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
    />
  );
}

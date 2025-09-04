// screens/Perfil.js
import React, { useMemo } from 'react';
import {
  View, Text, Image, TouchableOpacity, FlatList,
} from 'react-native';
import styles from "../estilo/style";

const MOCK_USER = {
  usuario: 'seudouser',
  nome: 'Seu Nome',
  avatar: 'https://i.pravatar.cc/150?img=12',
  bioLinhas: ['Rio de Janeiro', '24 anos', 'Jornalista', 'Editora Globo'],
  stats: { posts: 1145, seguidores: 1743, seguindo: 1549 },
};

const MOCK_POSTS = Array.from({ length: 12 }).map((_, i) => ({
  id: `post_${i}`,
  thumb: `https://picsum.photos/400/400?blur=0&random=${i + 1}`,
}));

export default function Perfil({ navigation }) {
  const { usuario, nome, avatar, bioLinhas, stats } = MOCK_USER;

  const Header = useMemo(() => (
    <View style={styles.headerPerfil}>
      {/* Topbar: voltar (opcional) + @usuario + menu */}
      <View style={styles.topbar}>
        <Text style={styles.username}>@{usuario}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('PerfilEditar')}>
          <Text style={styles.iconBtn}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Avatar + Stats */}
      <View style={styles.row}>
        <Image source={{ uri: avatar }} style={styles.avatar} />
        <View style={styles.statsBox}>
          <Stat label="Publicações" value={stats.posts} />
          <Stat label="Seguidores" value={stats.seguidores} />
          <Stat label="Seguindo" value={stats.seguindo} />
        </View>
      </View>

      {/* Nome + Bio */}
      <Text style={styles.nomePerfil}>{nome}</Text>
      <View style={{ gap: 2, marginTop: 2 }}>
        {bioLinhas.map((t, i) => (
          <Text key={i} style={styles.bioLinha}>• {t}</Text>
        ))}
      </View>

      {/* Ações */}
      <View style={styles.actionsRow}>
        <ActionBtn label="Seguindo" /> 
        <ActionBtn label="Mensagem" />
        <ActionBtn label="Contato" />
        <TouchableOpacity style={styles.moreBtn}><Text>⋯</Text></TouchableOpacity>
      </View>

      {/* Destaques/Stories do perfil – placeholder simples */}
      <View style={styles.destaquesRow}>
        <View style={styles.destaqueCircle}><Text style={{ fontSize: 12 }}>LUMIAR</Text></View>
      </View>

      {/* Tabs – por enquanto só “grade” */}
      <View style={styles.tabsRow}>
        <Text style={[styles.tabItem, styles.tabActive]}>▦</Text>
        <Text style={styles.tabItem}>👤</Text>
      </View>
    </View>
  ), [navigation]);

  return (
    <FlatList
      data={MOCK_POSTS}
      keyExtractor={(it) => it.id}
      numColumns={3}
      ListHeaderComponent={Header}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.gridItem}>
          <Image source={{ uri: item.thumb }} style={styles.gridImg} />
        </TouchableOpacity>
      )}
      contentContainerStyle={{ paddingBottom: 32 }}
    />
  );
}

function Stat({ label, value }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function ActionBtn({ label, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.actionBtn}>
      <Text style={styles.actionTxt}>{label}</Text>
    </TouchableOpacity>
  );
}

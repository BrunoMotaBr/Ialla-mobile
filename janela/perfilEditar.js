import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from 'react-native';
import styles from "../estilo/style";

const INTERESSES_BASE = ['Música', 'Feira', 'Balada', 'Stand-up', 'Gastronomia', 'Tech', 'Esportes'];

export default function PerfilEditar() {
  // MOCK inicial (TODO: carregar da API)
  const [form, setForm] = useState({
    nome: 'Seu Nome',
    usuario: 'seudouser',
    email: 'email@exemplo.com', // TODO: bloquear edição? depende da regra
    telefone: '',
    bio: '',
    avatarUrl: null, // 'https://i.pravatar.cc/150?img=12'
    interesses: ['Música'],
  });

  const [dirty, setDirty] = useState(false);
  const setField = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setDirty(true);
  };

  const alternarInteresse = (tag) => {
    setForm((f) => {
      const jaTem = f.interesses.includes(tag);
      const interesses = jaTem ? f.interesses.filter((t) => t !== tag) : [...f.interesses, tag];
      return { ...f, interesses };
    });
    setDirty(true);
  };

  const valido = useMemo(() => {
    const nomeOk = (form.nome || '').trim().length >= 2;
    const emailOk = /\S+@\S+\.\S+/.test(form.email || '');
    return nomeOk && emailOk;
  }, [form]);

  const salvar = () => {
    if (!valido) {
      Alert.alert('Atenção', 'Preencha um nome válido e um e-mail válido.');
      return;
    }
    // TODO(API): POST /me (nome, usuario, telefone, bio, interesses, avatar)
    // TODO(LOCAL): persistir rascunho no AsyncStorage enquanto offline
    setDirty(false);
    Alert.alert('Pronto', 'Perfil atualizado com sucesso (mock).');
  };

  const selecionarAvatar = async () => {
    // TODO: usar expo-image-picker (expo-first)
    // npx expo install expo-image-picker
    // depois abrir picker e setField('avatarUrl', result.assets[0].uri)
    Alert.alert('Em breve', 'Troca de foto será habilitada com expo-image-picker.');
  };

  const Chip = ({ label, ativo, onPress }) => (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.chip, ativo && styles.chipAtivo]}
    >
      <Text style={[styles.chipTxt, ativo && styles.chipTxtAtivo]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView contentContainerStyle={styles.containerEdit}>
      {/* Avatar */}
      <View style={styles.avatarBox}>
        <TouchableOpacity onPress={selecionarAvatar} style={styles.avatarBtn}>
          {form.avatarUrl ? (
            <Image source={{ uri: form.avatarUrl }} style={styles.avatarEdit} />
          ) : (
            <View style={[styles.avatarEdit, styles.avatarPlaceholder]}>
              <Text style={{ fontWeight: '700' }}>Adicionar foto</Text>
            </View>
          )}
        </TouchableOpacity>
        <Text style={styles.avatarHint}>Toque para alterar foto</Text>
      </View>

      {/* Campos */}
      <View style={styles.cardEdit}>
        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          value={form.nome}
          onChangeText={(t) => setField('nome', t)}
          placeholder="Seu nome"
        />

        <Text style={styles.label}>Usuário</Text>
        <TextInput
          style={styles.input}
          value={form.usuario}
          onChangeText={(t) => setField('usuario', t)}
          placeholder="seudouser"
          autoCapitalize="none"
        />

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          value={form.email}
          onChangeText={(t) => setField('email', t)}
          placeholder="email@exemplo.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Telefone</Text>
        <TextInput
          style={styles.input}
          value={form.telefone}
          onChangeText={(t) => setField('telefone', t)}
          placeholder="(00) 00000-0000"
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>Bio</Text>
        <TextInput
          style={[styles.input, styles.inputMultiline]}
          value={form.bio}
          onChangeText={(t) => setField('bio', t)}
          placeholder="Fale um pouco sobre você"
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
      </View>

      {/* Interesses */}
      <View style={styles.cardEdit}>
        <Text style={styles.cardTitle}>Interesses</Text>
        <View style={styles.rowWrap}>
          {INTERESSES_BASE.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              ativo={form.interesses.includes(tag)}
              onPress={() => alternarInteresse(tag)}
            />
          ))}
        </View>
      </View>

      {/* Ações */}
      <TouchableOpacity
        onPress={salvar}
        disabled={!dirty || !valido}
        style={[styles.btnSalvar, (!dirty || !valido) && styles.btnSalvarOff]}
      >
        <Text style={[styles.btnSalvarTxt, (!dirty || !valido) && styles.btnSalvarTxtOff]}>
          Salvar
        </Text>
      </TouchableOpacity>

      {/* TODO: botão "Sair" (logout) aqui se fizer sentido */}
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

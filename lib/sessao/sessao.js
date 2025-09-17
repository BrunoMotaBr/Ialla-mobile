import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE = '@sessao';

export async function salvarSessao(sessao) {
  await AsyncStorage.setItem(CHAVE, JSON.stringify(sessao));
}

export async function lerSessao() {
  const raw = await AsyncStorage.getItem(CHAVE);
  return raw ? JSON.parse(raw) : null;
}

export async function limparSessao() {
  await AsyncStorage.removeItem(CHAVE);
}
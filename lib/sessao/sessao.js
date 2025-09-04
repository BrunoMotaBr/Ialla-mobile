import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE = '@sessao_ialla';

export async function salvarSessao(dados) {
  await AsyncStorage.setItem(CHAVE, JSON.stringify(dados));
}
export async function lerSessao() {
  const v = await AsyncStorage.getItem(CHAVE);
  return v ? JSON.parse(v) : null;
}
export async function limparSessao() {
  await AsyncStorage.removeItem(CHAVE);
}

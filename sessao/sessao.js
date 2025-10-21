import AsyncStorage from "@react-native-async-storage/async-storage";

const SESSAO_KEY = "@ialla/sessao:v1"

export async function lerSessao() {
    try
    {
        const raw = await AsyncStorage.getItem(SESSAO_KEY);
        if(!raw)return null;
        const data = JSON.parse(raw);
        const token = typeof data?.token === "string" ? data.token : null;
        const usuario = data?.usuario && typeof data.usuario === "object" ? data.usuario : null;
        if(!token && !usuario) return null;
        return {token, usuario};
    }
    catch
    {
        return null
    }
}

export async function salvarSessao({token = null, usuario = null} = {}) {
    try
    {
        const payload = JSON.stringify({token, usuario});
        await AsyncStorage.setItem(SESSAO_KEY, payload);
        return true;
    }
    catch
    {
        return false;
    }
}

export async function limparSessao() {
    try
    {
        await AsyncStorage.removeItem(SESSAO_KEY);
        return true;
    }
    catch
    {
        return false;
    }
}
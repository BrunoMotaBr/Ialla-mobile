import {Linking} from 'react-native';

export const abrirLink = async () => {
    const url = "https://google.com";
    const ok = await Linking.canOpenURL(url);
    if (ok) Linking.openURL(url);
    else Alert.alert("Não foi possível abrir o link.");
};
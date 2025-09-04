import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { lerSessao } from '../lib/sessao/sessao';

export default function RouteGuard({ children, navigation }) {
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const verificar = async () => {
      const usuarioId = await lerSessao();
      if (!usuarioId) {
        navigation.replace('Login');
      } else {
        setCarregando(false);
      }
    };
    verificar();
  }, []);

  if (carregando) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return children;
}

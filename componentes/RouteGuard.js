import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { lerSessao } from "../lib/sessao/sessao";
import { useAuth } from "../context/AuthContext"; // deve existir no projeto

export default function RouteGuard({ children }) {
  const navigation = useNavigation();

  // tenta usar o contexto; se não houver provider, ficará undefined
  const ctx = (() => {
    try {
      return useAuth();
    } catch {
      return undefined;
    }
  })();

  const tokenCtx = ctx?.token;
  const carregandoCtx = ctx?.carregando;

  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;

    const verificar = async () => {
      try {
        // 1) Se estamos dentro do AuthProvider, seguimos pelo contexto
        if (typeof carregandoCtx === "boolean") {
          if (!carregandoCtx) {
            if (!tokenCtx) {
              navigation.replace("Login"); // sem token, manda logar
            } else if (ativo) {
              setCarregando(false);
            }
          }
          return;
        }

        // 2) Fallback: sem provider, valida lendo a sessão persistida
        const sessao = await lerSessao(); // esperado: { token, usuario }
        if (!sessao?.token) {
          navigation.replace("Login");
        } else if (ativo) {
          setCarregando(false);
        }
      } catch {
        navigation.replace("Login");
      }
    };

    verificar();
    return () => {
      ativo = false;
    };
  }, [carregandoCtx, tokenCtx, navigation]);

  if (carregando) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <>{children}</>;
}

import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { lerSessao } from "../lib/sessao/sessao";
import { useAuth } from "../context/AuthContext";

export default function RouteGuard({ children }) {
  const navigation = useNavigation();

  const ctx = (() => {
    try {
      return useAuth();
    } catch {
      return undefined;
    }
  })();

  const usuarioCtx = ctx?.usuario;
  const carregandoCtx = ctx?.carregando;

  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;

    const temCtx = typeof carregandoCtx === "boolean";
    if (temCtx) {
      
      if (!carregandoCtx) {
        if (!usuarioCtx) {
          navigation.replace("Login");
        } else if (ativo) {
          setCarregando(false);
        }
      }
      return; 
    }

    
    const verificarSemContexto = async () => {
      try {
        const sessao = await lerSessao(); 
        if (!sessao?.token) {
          navigation.replace("Login");
        } else if (ativo) {
          setCarregando(false);
        }
      } catch {
        navigation.replace("Login");
      }
    };

    verificarSemContexto();
    return () => {
      ativo = false;
    };
    
  }, [carregandoCtx, usuarioCtx, navigation]);

  if (carregando) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <>{children}</>;
}

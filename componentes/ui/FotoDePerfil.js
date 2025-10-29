import React, { useMemo, useState } from "react";
import { Image } from "react-native";
import { useAuth } from "../../context/AuthContext";
import avatarLocal from "../../assets/avatar_transparente.png";
import { BASE_URL } from "../../src/services/api";

function resolverUri(v) {
  if (!v) return null;
  if (/^(https?:|file:|content:)/.test(v)) return v;
  return `${BASE_URL}${v.startsWith("/") ? v : `/${v}`}`;
}

export default function FotoDePerfil({ style }) {
  const { usuario } = useAuth();
  const [falhou, setFalhou] = useState(false);

  const uri = useMemo(() => {
    if (falhou) return null;
    return resolverUri(usuario?.perfil?.foto_url ?? usuario?.avatar_url ?? null);
  }, [falhou, usuario?.perfil?.foto_url, usuario?.avatar_url]);

  return (
    <Image
      source={uri ? { uri } : avatarLocal}
      onError={() => setFalhou(true)}
      style={[
        { width: 56, height: 56, borderRadius: 28 },
        style,
      ]}
    />
  );
}

// contexto de localização (foreground) com Expo Location
import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import * as Location from "expo-location";

const LocationContext = createContext(null);

export function LocationProvider({ children }) {
  // estado de permissão e última posição
  const [temPermissao, setTemPermissao] = useState(false);
  const [posicao, setPosicao] = useState(null); // { coords: { latitude, longitude, ... }, timestamp }
  const watchRef = useRef(null); // assinatura do watchPosition

  // checar permissão ao montar
  useEffect(() => {
    (async () => {
      const p = await Location.getForegroundPermissionsAsync();
      setTemPermissao(p.status === "granted");
    })();
    return () => {
      // limpar watcher se existir
      if (watchRef.current) {
        watchRef.current.remove();
        watchRef.current = null;
      }
    };
  }, []);

  // pedir permissão (foreground)
  async function pedirPermissao() {
    const p = await Location.requestForegroundPermissionsAsync();
    const ok = p.status === "granted";
    setTemPermissao(ok);
    return ok;
  }

  // pegar posição atual uma vez
  async function obterAtual(opts = { accuracy: Location.Accuracy.Balanced }) {
    if (!temPermissao) {
      const ok = await pedirPermissao();
      if (!ok) return null;
    }
    const pos = await Location.getCurrentPositionAsync(opts);
    setPosicao(pos);
    return pos;
  }

  // iniciar/pausar acompanhamento em tempo real
  async function iniciarWatch(opts = { accuracy: Location.Accuracy.Balanced, timeInterval: 3000, distanceInterval: 5 }) {
    if (watchRef.current) return; // já está rodando
    if (!temPermissao) {
      const ok = await pedirPermissao();
      if (!ok) return;
    }
    watchRef.current = await Location.watchPositionAsync(opts, (p) => setPosicao(p));
  }

  function pararWatch() {
    if (watchRef.current) {
      watchRef.current.remove();
      watchRef.current = null;
    }
  }

  return (
    <LocationContext.Provider value={{ temPermissao, posicao, pedirPermissao, obterAtual, iniciarWatch, pararWatch }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error("useLocation deve ser usado dentro de <LocationProvider />");
  return ctx;
}

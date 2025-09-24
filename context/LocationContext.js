import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import * as Location from "expo-location";

const LocationContext = createContext(null);

export function LocationProvider({ children }) {
  const [temPermissao, setTemPermissao] = useState(false);
  const [posicao, setPosicao] = useState(null); 
  const watchRef = useRef(null);


  useEffect(() => {
    (async () => {
      const p = await Location.getForegroundPermissionsAsync();
      setTemPermissao(p.status === "granted");
    })();
    return () => {
      if (watchRef.current) {
        watchRef.current.remove();
        watchRef.current = null;
      }
    };
  }, []);

  async function pedirPermissao() {
    const p = await Location.requestForegroundPermissionsAsync();
    const ok = p.status === "granted";
    setTemPermissao(ok);
    return ok;
  }

  async function obterAtual(opts = { accuracy: Location.Accuracy.Balanced }) {
    if (!temPermissao) {
      const ok = await pedirPermissao();
      if (!ok) return null;
    }
    const pos = await Location.getCurrentPositionAsync(opts);
    setPosicao(pos);
    return pos;
  }

  async function iniciarWatch(opts = { accuracy: Location.Accuracy.Balanced, timeInterval: 3000, distanceInterval: 5 }) {
    if (watchRef.current) return; 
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

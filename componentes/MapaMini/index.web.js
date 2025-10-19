// componentes/MapaMini/index.web.js
import React, { useMemo } from "react";

export default function MapaMini({ coords, local, estiloCaixa }) {
  const src = useMemo(() => {
    if (coords?.latitude && coords?.longitude) {
      const { latitude, longitude } = coords;
      // Centraliza no ponto (sem precisar de API key)
      return `https://www.google.com/maps?ll=${latitude},${longitude}&z=16&t=m&output=embed&q=${latitude},${longitude}`;
    }
    // Fallback por endereço
    const q = encodeURIComponent(local || "");
    return `https://www.google.com/maps?q=${q}&z=16&output=embed`;
  }, [coords, local]);

  return (
    <div style={{ ...estiloCaixa, overflow: "hidden", borderRadius: 12 }}>
      <iframe
        title="mapa"
        src={src}
        style={{ width: "100%", height: "100%", border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

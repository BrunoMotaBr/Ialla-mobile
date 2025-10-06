import React, { useEffect, useMemo, useRef, useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { Video } from "expo-video";
import { useAuth } from "../../context/AuthContext";
import { storyMarcarVisto } from "../../src/services/api";

const { width } = Dimensions.get("window");
const DURA_IMAGEM_MS = 5000; // 5s por imagem

export default function Storys({ route, navigation }) {
  const { usuario: autor, segmentos: segs = [] } = route.params || {};
  const { usuario: viewer } = useAuth();

  const viewerId = useMemo(
    () => String(viewer?.usuario || viewer?.id || viewer?.email || "anon").trim().toLowerCase(),
    [viewer]
  );

  const [index, setIndex] = useState(0);
  const segmentos = Array.isArray(segs) ? segs : [];
  const atual = segmentos[index] || null;

  const timerRef = useRef(null);

  // Marca visto ao trocar de segmento
  useEffect(() => {
    if (!atual?._id) return;
    storyMarcarVisto(atual._id, viewerId).catch(() => {});
  }, [atual?._id, viewerId]);

  // Auto-avança imagens
  useEffect(() => {
    if (!atual) return;
    if (atual.tipo === "image") {
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => next(), DURA_IMAGEM_MS);
    }
    return () => clearTimeout(timerRef.current);
  }, [atual?.tipo, atual?.imagem_url]);

  const next = () => {
    if (index < segmentos.length - 1) setIndex((i) => i + 1);
    else navigation.goBack();
  };
  const prev = () => {
    if (index > 0) setIndex((i) => i - 1);
    else navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* Barra superior com avatar/nome e fechar */}
      <View style={styles.topBar}>
        <View style={styles.userRow}>
          {autor?.avatar ? (
            <Image source={{ uri: autor.avatar }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, { backgroundColor: "#333" }]} />
          )}
          <Text style={styles.nome}>{autor?.nome || autor?.autor_nome || "Usuário"}</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.fechar}>
          <Text style={styles.fecharTexto}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Barrinhas de progresso simples */}
      <View style={styles.progressWrap}>
        {segmentos.map((_, i) => (
          <View
            key={String(i)}
            style={[
              styles.progressItem,
              i < index ? styles.progressDone : i === index ? styles.progressActive : styles.progressPending,
            ]}
          />
        ))}
      </View>

      {/* Área de mídia */}
      <View style={styles.mediaArea}>
        {atual?.tipo === "video" && atual?.video_url ? (
          <Video
            source={{ uri: atual.video_url }}
            style={styles.media}
            shouldPlay
            isLooping={false}
            isMuted={false}
            resizeMode="cover"
            onPlaybackStatusUpdate={(s) => {
              if (s && s.didJustFinish) next();
            }}
          />
        ) : atual?.tipo === "image" && atual?.imagem_url ? (
          <Image source={{ uri: atual.imagem_url }} style={styles.media} resizeMode="cover" />
        ) : (
          <View style={[styles.media, { alignItems: "center", justifyContent: "center" }]}>
            <Text style={{ color: "#bbb" }}>Sem mídia</Text>
          </View>
        )}

        {/* Zonas de toque (esquerda = anterior, direita = próximo) */}
        <TouchableOpacity style={styles.touchLeft} activeOpacity={0.7} onPress={prev} />
        <TouchableOpacity style={styles.touchRight} activeOpacity={0.7} onPress={next} />
      </View>
    </View>
  );
}

const BAR_H = 3;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  topBar: {
    paddingTop: 40,
    paddingHorizontal: 12,
    height: 90,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  userRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  avatar: { width: 36, height: 36, borderRadius: 18 },
  nome: { color: "#fff", fontSize: 16, fontWeight: "600" },
  fechar: { padding: 8 },
  fecharTexto: { fontSize: 24, color: "#fff" },

  progressWrap: {
    flexDirection: "row",
    gap: 4,
    paddingHorizontal: 8,
    marginBottom: 8,
  },
  progressItem: { flex: 1, height: BAR_H, borderRadius: BAR_H / 2, backgroundColor: "#333" },
  progressDone: { backgroundColor: "#fff" },
  progressActive: { backgroundColor: "#ddd" },
  progressPending: { backgroundColor: "#333" },

  mediaArea: { flex: 1, position: "relative" },
  media: { width, height: "100%" },

  touchLeft: { position: "absolute", left: 0, top: 0, bottom: 0, width: width * 0.33 },
  touchRight: { position: "absolute", right: 0, top: 0, bottom: 0, width: width * 0.33 },
});

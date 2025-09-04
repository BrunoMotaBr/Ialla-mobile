import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Modal, View, Image, Text, Pressable, Animated, SafeAreaView,
} from "react-native";
import styles from "../estilo/style";


const DURACAO_MS = 5000; // duração de cada segmento (story) em ms

/**
 * Props esperadas:
 * - visible: boolean → controla abertura do viewer
 * - stories: [{ id, nome, avatar, visto, seg: [{id, imagem, visto}] }]
 * - startIndex: number → índice da PESSOA inicial
 * - onClose: () => void
 * - onSegmentSeen: (pessoaId, segId) => void
 * - onPersonSeen: (pessoaId) => void
 */
export default function StoryViewer({
  visible,
  stories,
  startIndex = 0,
  onClose,
  onSegmentSeen,
  onPersonSeen,
}) {
  // Índices atuais: pessoa (usuário) e segmento (midia) dentro da pessoa
  const [idxPessoa, setIdxPessoa] = useState(startIndex);
  const [idxSeg, setIdxSeg] = useState(0);

  // Controle de pausa (pressionar e segurar)
  const [pausado, setPausado] = useState(false);

  // Animação de progresso por segmento
  const prog = useRef(new Animated.Value(0)).current;

  // Derivados
  const pessoa = stories?.[idxPessoa];
  const segs = pessoa?.seg ?? [];
  const atual = segs[idxSeg];

  // Quando abrir ou mudar startIndex, reinicia viewer na pessoa certa
  useEffect(() => {
    if (!visible) return;
    setIdxPessoa(startIndex);
    setIdxSeg(0);
  }, [visible, startIndex]);

  // Pré-carregamento simples
  useEffect(() => {
    if (!visible) return;
    if (atual?.imagem) Image.prefetch(atual.imagem).catch(() => {});
    const proxSeg = segs[idxSeg + 1];
    if (proxSeg?.imagem) Image.prefetch(proxSeg.imagem).catch(() => {});
    const proxPessoa = stories[idxPessoa + 1];
    if (proxPessoa?.seg?.[0]?.imagem) Image.prefetch(proxPessoa.seg[0].imagem).catch(() => {});
  }, [visible, idxPessoa, idxSeg, segs, stories, atual]);

  // Inicia/recicla a animação sempre que muda pessoa/segmento
  const startAnim = () => {
    prog.stopAnimation();
    prog.setValue(0);
    Animated.timing(prog, {
      toValue: 1,
      duration: DURACAO_MS,
      useNativeDriver: false, // largura animada
    }).start(({ finished }) => {
      if (finished && !pausado) {
        marcarVistoAtualEAvancar();
      }
    });
  };

  useEffect(() => {
    if (visible) startAnim();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idxPessoa, idxSeg, visible, pausado]);

  // Marca visto e navega
  const marcarVistoAtualEAvancar = () => {
    if (pessoa?.id && atual?.id) onSegmentSeen?.(pessoa.id, atual.id);
    const ultimoSegDaPessoa = idxSeg >= segs.length - 1;
    if (ultimoSegDaPessoa && pessoa?.id) onPersonSeen?.(pessoa.id);
    proximo();
  };

  // Avança segmento/pessoa
  const proximo = () => {
    if (idxSeg < segs.length - 1) {
      setIdxSeg((v) => v + 1);
    } else if (idxPessoa < stories.length - 1) {
      setIdxPessoa((v) => v + 1);
      setIdxSeg(0);
    } else {
      onClose && onClose();
    }
  };

  // Volta segmento/pessoa
  const anterior = () => {
    if (idxSeg > 0) {
      setIdxSeg((v) => v - 1);
    } else if (idxPessoa > 0) {
      const novoIdxPessoa = idxPessoa - 1;
      const ultSeg = (stories[novoIdxPessoa]?.seg?.length ?? 1) - 1;
      setIdxPessoa(novoIdxPessoa);
      setIdxSeg(Math.max(ultSeg, 0));
    } else {
      onClose && onClose();
    }
  };

  // Toque no centro: conta como visto e avança
  const toqueCentro = () => marcarVistoAtualEAvancar();

  // Barras de progresso — APENAS para os segmentos da pessoa atual
  const barras = useMemo(() => {
    return (segs || []).map((_, i) => {
      if (i < idxSeg) return 1;      // já visto
      if (i === idxSeg) return prog; // em progresso
      return 0;                      // não visto
    });
  }, [segs, idxSeg, prog]);

  if (!visible) return null;

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.wrapper}>
        <SafeAreaView />

        {/* BARRAS DE PROGRESSO */}
        <View style={styles.barras}>
          {barras.map((valor, i) => (
            <View key={i} style={styles.barraFundo}>
              <Animated.View
                style={[
                  styles.barraFrente,
                  {
                    width:
                      valor instanceof Animated.Value
                        ? valor.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] })
                        : `${valor * 100}%`,
                  },
                ]}
              />
            </View>
          ))}
        </View>

        {/* ÁREA DE INTERAÇÃO */}
        <View style={styles.areaToque}>
          <Pressable style={styles.toqueEsq} onPress={anterior} />

          <Pressable
            style={styles.toqueCentro}
            onLongPress={() => setPausado(true)}
            onPressOut={() => setPausado(false)}
            onPress={toqueCentro}
          >
            {/* Mídia */}
            {atual?.imagem ? (
              <Image source={{ uri: atual.imagem }} style={styles.midia} resizeMode="cover" />
            ) : (
              <View style={[styles.midia, { alignItems: "center", justifyContent: "center" }]}>
                <Text style={{ color: "#fff" }}>Sem mídia</Text>
              </View>
            )}

            {/* Top bar com nome e fechar */}
            <View style={styles.topInfo}>
              <Text style={styles.nomeStory}>{pessoa?.nome ?? ""}</Text>
              <Pressable onPress={onClose}><Text style={styles.fechar}>✕</Text></Pressable>
            </View>
          </Pressable>

          <Pressable style={styles.toqueDir} onPress={toqueCentro} />
        </View>
      </View>
    </Modal>
  );
}

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Modal, View, Image, Text, Pressable, Animated, SafeAreaView,
} from "react-native";
import styles from "../../estilo/style";

const DURACAO_MS = 5000;

export default function StoryViewer({
  visible,
  stories,
  startIndex = 0,
  onClose,
  onSegmentSeen,
  onPersonSeen,
}) {
  const [idxPessoa, setIdxPessoa] = useState(startIndex);
  const [idxSeg, setIdxSeg] = useState(0);
  const [pausado, setPausado] = useState(false);
  const prog = useRef(new Animated.Value(0)).current;

  const pessoa = stories?.[idxPessoa];
  const segs = pessoa?.seg ?? [];
  const atual = segs[idxSeg];

  useEffect(() => {
    if (!visible) return;
    setIdxPessoa(startIndex);
    setIdxSeg(0);
  }, [visible, startIndex]);

  useEffect(() => {
    if (!visible) return;
    if (atual?.imagem) Image.prefetch(atual.imagem).catch(() => {});
    const proxSeg = segs[idxSeg + 1];
    if (proxSeg?.imagem) Image.prefetch(proxSeg.imagem).catch(() => {});
    const proxPessoa = stories?.[idxPessoa + 1];
    if (proxPessoa?.seg?.[0]?.imagem) Image.prefetch(proxPessoa.seg[0].imagem).catch(() => {});
  }, [visible, idxPessoa, idxSeg, segs, stories, atual]);

  const startAnim = () => {
    prog.stopAnimation();
    prog.setValue(0);
    Animated.timing(prog, {
      toValue: 1,
      duration: DURACAO_MS,
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished && !pausado) {
        marcarVistoAtualEAvancar();
      }
    });
  };

  useEffect(() => {
    if (visible) startAnim();
  }, [idxPessoa, idxSeg, visible, pausado]);

  const marcarVistoAtualEAvancar = () => {
    if (pessoa?.id && atual?.id) onSegmentSeen?.(pessoa.id, atual.id);
    const ultimoSegDaPessoa = idxSeg >= segs.length - 1;
    if (ultimoSegDaPessoa && pessoa?.id) onPersonSeen?.(pessoa.id);
    proximo();
  };

  const proximo = () => {
    if (idxSeg < segs.length - 1) {
      setIdxSeg((v) => v + 1);
    } else if (idxPessoa < (stories?.length ?? 0) - 1) {
      setIdxPessoa((v) => v + 1);
      setIdxSeg(0);
    } else {
      onClose && onClose();
    }
  };

  const anterior = () => {
    if (idxSeg > 0) {
      setIdxSeg((v) => v - 1);
    } else if (idxPessoa > 0) {
      const novoIdxPessoa = idxPessoa - 1;
      const ultSeg = (stories?.[novoIdxPessoa]?.seg?.length ?? 1) - 1;
      setIdxPessoa(novoIdxPessoa);
      setIdxSeg(Math.max(ultSeg, 0));
    } else {
      onClose && onClose();
    }
  };

  const toqueCentro = () => marcarVistoAtualEAvancar();

  const barras = useMemo(() => {
    return (segs || []).map((_, i) => {
      if (i < idxSeg) return 1;                
      if (i === idxSeg) return prog;            
      return 0;                                 
    });
  }, [segs, idxSeg, prog]);

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="fade" transparent={false} onRequestClose={onClose}>
      <View style={styles.wrapper}>
        <SafeAreaView />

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

        <View style={styles.areaToque}>
          {atual?.imagem ? (
            <Image source={{ uri: atual.imagem }} style={styles.midia} resizeMode="cover" />
          ) : (
            <View style={[styles.midia, { alignItems: "center", justifyContent: "center" }]}>
              <Text style={{ color: "#fff" }}>Sem mídia</Text>
            </View>
          )}

          <Pressable style={styles.toqueEsq} onPress={anterior} />

          <Pressable
            style={styles.toqueCentro}
            onLongPress={() => setPausado(true)}
            onPressOut={() => setPausado(false)}
            onPress={toqueCentro}
          />

          <Pressable style={styles.toqueDir} onPress={toqueCentro} />

          <View style={styles.topInfo}>
            <Text style={styles.nomeStory}>{pessoa?.nome ?? ""}</Text>
            <Pressable onPress={onClose} style={styles.fecharBotao}>
              <Text style={styles.fechar}>✕</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

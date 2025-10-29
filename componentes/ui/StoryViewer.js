// componentes/ui/StoryViewer.js
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Modal, View, Image, Text, Pressable, Animated, SafeAreaView } from "react-native";
import styles from "../../estilo/style";

const DURACAO_MS_PADRAO = 5000;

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

  const prog = useRef(new Animated.Value(0)).current; // 0..1
  const animRef = useRef(null);
  const duracaoTotalRef = useRef(DURACAO_MS_PADRAO);
  const pausadoEmRef = useRef(0);

  const pessoa = stories?.[idxPessoa];
  const segs = Array.isArray(pessoa?.seg) ? pessoa.seg : [];
  const atual = segs[idxSeg];

  const pararAnim = () => {
    if (animRef.current) {
      animRef.current.stop();
      animRef.current = null;
    } else {
      prog.stopAnimation();
    }
  };

  const iniciarAnim = (from = 0, totalMs = DURACAO_MS_PADRAO) => {
    const restanteMs = Math.max(0, totalMs * (1 - from));
    prog.stopAnimation();
    prog.setValue(from);

    animRef.current = Animated.timing(prog, {
      toValue: 1,
      duration: restanteMs,
      useNativeDriver: false,
    });

    animRef.current.start(({ finished }) => {
      if (finished && !pausado) marcarVistoAtualEAvancar();
    });
  };

  const resetarEIniciar = () => {
    const dur = Number(atual?.duracao_ms) > 0 ? Number(atual.duracao_ms) : DURACAO_MS_PADRAO;
    duracaoTotalRef.current = dur;
    pausadoEmRef.current = 0;
    iniciarAnim(0, dur);
  };

  // Reset ao abrir / mudar startIndex
  useEffect(() => {
    if (!visible) return;
    setIdxPessoa(startIndex);
    setIdxSeg(0);
  }, [visible, startIndex]);

  // Se a lista de stories muda enquanto está aberto, mantém idxPessoa válido
  useEffect(() => {
    if (!visible) return;
    if (!stories || !stories.length) return;
    if (idxPessoa > stories.length - 1) {
      setIdxPessoa(Math.max(0, stories.length - 1));
      setIdxSeg(0);
    }
  }, [stories, visible, idxPessoa]);

  // Prefetch imagens atual / próxima / próxima pessoa
  useEffect(() => {
    if (!visible) return;

    const urlAtual = atual?.imagem || atual?.url;
    if (urlAtual) Image.prefetch(String(urlAtual)).catch(() => {});
    const proxSeg = segs[idxSeg + 1];
    const urlProxSeg = proxSeg?.imagem || proxSeg?.url;
    if (urlProxSeg) Image.prefetch(String(urlProxSeg)).catch(() => {});
    const proxPessoa = stories?.[idxPessoa + 1];
    const urlPrimeiroProx = proxPessoa?.seg?.[0]?.imagem || proxPessoa?.seg?.[0]?.url;
    if (urlPrimeiroProx) Image.prefetch(String(urlPrimeiroProx)).catch(() => {});
  }, [visible, idxPessoa, idxSeg, segs, stories, atual]);

  // (Re)inicia animação quando muda pessoa/segmento/visibilidade
  useEffect(() => {
    if (!visible) return;
    pararAnim();
    if (segs.length > 0) resetarEIniciar();
  }, [idxPessoa, idxSeg, visible, segs.length]);

  // Pausa/retoma mantendo o progresso
  useEffect(() => {
    if (!visible) return;
    if (pausado) {
      prog.stopAnimation((valor) => {
        pausadoEmRef.current = typeof valor === "number" ? valor : 0;
      });
    } else {
      iniciarAnim(pausadoEmRef.current, duracaoTotalRef.current);
    }
  }, [pausado, visible]);

  // Limpeza ao fechar
  useEffect(() => {
    if (!visible) {
      pararAnim();
      prog.setValue(0);
    }
  }, [visible]);

  const marcarVistoAtualEAvancar = () => {
    if (pessoa?.id && atual?.id) onSegmentSeen?.(pessoa.id, String(atual.id));
    const ultimoSegDaPessoa = idxSeg >= segs.length - 1;
    if (ultimoSegDaPessoa && pessoa?.id) onPersonSeen?.(pessoa.id);
    proximo();
  };

  const proximo = () => {
    if (segs.length === 0) {
      onClose && onClose();
      return;
    }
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
    if (segs.length === 0) {
      onClose && onClose();
      return;
    }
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

  const urlAtual = atual?.imagem || atual?.url;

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
          {urlAtual ? (
            <Image source={{ uri: urlAtual }} style={styles.midia} resizeMode="cover" />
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

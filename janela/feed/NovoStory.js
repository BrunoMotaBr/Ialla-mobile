import React, { useEffect, useRef, useState, useCallback } from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ActivityIndicator, Alert, Image } from "react-native";
import { Camera as LegacyCamera, CameraView } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { Video } from "expo-video";
import { Feather, Ionicons } from "@expo/vector-icons";

// Constantes da API antiga (Legacy)
const TYPE_BACK  = LegacyCamera?.Constants?.Type?.back  ?? LegacyCamera?.Type?.back  ?? "back";
const TYPE_FRONT = LegacyCamera?.Constants?.Type?.front ?? LegacyCamera?.Type?.front ?? "front";
const VIDEO_720P = LegacyCamera?.Constants?.VideoQuality?.["720p"];

// Detecta qual camera usar
const isCameraView = !!CameraView;                 // nova API disponível?
const CameraComp = isCameraView ? CameraView : LegacyCamera;

export default function NovoStory() {
  const cameraRef = useRef(null);
  const recordPromiseRef = useRef(null);

  const [temPermissaoCam, setTemPermissaoCam] = useState(null);
  const [temPermissaoAudio, setTemPermissaoAudio] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const [facing, setFacing] = useState("back");    // "back" | "front"
  const [gravando, setGravando] = useState(false);

  const [midiaSelecionada, setMidiaSelecionada] = useState(null);
  const [previewVisivel, setPreviewVisivel] = useState(false);

  useEffect(() => {
    (async () => {
      const cam = await LegacyCamera.requestCameraPermissionsAsync();
      const mic = await LegacyCamera.requestMicrophonePermissionsAsync();
      setTemPermissaoCam(cam.status === "granted");
      setTemPermissaoAudio(mic.status === "granted");
      setCarregando(false);
    })();
  }, []);

  const alternarCamera = () => setFacing((t) => (t === "back" ? "front" : "back"));

  const carregarDaGaleria = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      quality: 1,
      videoMaxDuration: 60,
      allowsEditing: false,
    });
    if (!res.canceled) {
      const a = res.assets?.[0];
      setMidiaSelecionada(a);
      setPreviewVisivel(true);
    }
  };

  const tirarFoto = async () => {
    if (!cameraRef.current) return;
    try {
      const foto = await cameraRef.current.takePictureAsync?.({ quality: 1, skipProcessing: false });
      if (foto?.uri) {
        setMidiaSelecionada({ uri: foto.uri, type: "image" });
        setPreviewVisivel(true);
      }
    } catch {
      Alert.alert("Erro ao capturar foto");
    }
  };

  const iniciarGravacao = useCallback(async () => {
    if (!cameraRef.current || !temPermissaoAudio || gravando) return;
    try {
      setGravando(true);
      recordPromiseRef.current = cameraRef.current
        .recordAsync?.({
          maxDuration: 60,
          mute: false,
          quality: isCameraView ? "720p" : VIDEO_720P,
        })
        .then((video) => {
          if (video?.uri) {
            setMidiaSelecionada({ uri: video.uri, type: "video" });
            setPreviewVisivel(true);
          }
          setGravando(false);
        })
        .catch(() => setGravando(false));
    } catch {
      setGravando(false);
      Alert.alert("Erro ao gravar vídeo");
    }
  }, [gravando, temPermissaoAudio]);

  const pararGravacao = async () => {
    if (!cameraRef.current || !gravando) return;
    try {
      if (cameraRef.current.stopRecording) {
        cameraRef.current.stopRecording();
      } else if (cameraRef.current.stopAsync) {
        await cameraRef.current.stopAsync();
      }
    } catch {}
  };

  if (carregando) {
    return (
      <View style={estilos.center}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!temPermissaoCam) {
    return (
      <View style={estilos.center}>
        <Text style={{ color: "#fff" }}>Permissão de câmera negada</Text>
      </View>
    );
  }

  return (
    <View style={estilos.container}>
      <SafeAreaView />

      <View style={estilos.wrapperCamera}>
        <CameraComp
          ref={cameraRef}
          style={StyleSheet.absoluteFill}
          {...(isCameraView
            ? { facing, ratio: "16:9" }                                 // API nova: usa 'facing'
            : { type: facing === "back" ? TYPE_BACK : TYPE_FRONT, ratio: "16:9" } // API antiga: usa 'type'
          )}
        />
      </View>

      <View style={estilos.barraInferior}>
        <TouchableOpacity style={estilos.botaoCircularMenor} onPress={carregarDaGaleria}>
          <Ionicons name="images-outline" size={22} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[estilos.botaoCaptura, gravando ? estilos.botaoCapturaAtivo : null]}
          onPress={tirarFoto}
          onLongPress={iniciarGravacao}
          delayLongPress={120}
          onPressOut={pararGravacao}
        >
          <View style={estilos.nucleo} />
        </TouchableOpacity>

        <TouchableOpacity style={estilos.botaoCircularMenor} onPress={alternarCamera}>
          <Feather name="refresh-ccw" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      {previewVisivel && midiaSelecionada?.uri && (
        <View style={estilos.previewOverlay}>
          {midiaSelecionada.type === "video" ? (
            <Video
              source={{ uri: midiaSelecionada.uri }}
              style={estilos.previewMidia}
              shouldPlay
              isLooping
              useNativeControls
              resizeMode="contain"
            />
          ) : (
            <Image source={{ uri: midiaSelecionada.uri }} style={estilos.previewMidia} resizeMode="contain" />
          )}

          <View style={estilos.previewAcoes}>
            <TouchableOpacity
              style={estilos.previewBtnDescartar}
              onPress={() => {
                setPreviewVisivel(false);
                setMidiaSelecionada(null);
              }}
            >
              <Text style={estilos.previewBtnTexto}>Descartar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={estilos.previewBtnProximo}
              onPress={() => {
                /* TODO: avançar para publicar */
              }}
            >
              <Text style={estilos.previewBtnTexto}>Próximo</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  wrapperCamera: { flex: 1, backgroundColor: "#000" },
  barraInferior: {
    height: 120,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingBottom: 24,
    paddingTop: 8,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  botaoCircularMenor: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  botaoCaptura: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 4,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  botaoCapturaAtivo: { borderColor: "#d4af37" },
  nucleo: { width: 58, height: 58, borderRadius: 29, backgroundColor: "#fff" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#000" },

  previewOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.95)",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
  },
  previewMidia: { width: "100%", height: "75%" },
  previewAcoes: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  previewBtnDescartar: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 8,
    backgroundColor: "#374151",
  },
  previewBtnProximo: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 8,
    backgroundColor: "#d4af37",
  },
  previewBtnTexto: { color: "#fff", fontWeight: "600" },
});

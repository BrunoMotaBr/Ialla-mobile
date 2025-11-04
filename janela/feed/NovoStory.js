// componentes/ui/NovoStory.js
import React, { useEffect, useRef, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ActivityIndicator, Alert, Image } from "react-native";
import { Camera as LegacyCamera, CameraView } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../context/AuthContext";
import { BASE_URL } from "../../src/services/api";

const TYPE_BACK  = LegacyCamera?.Constants?.Type?.back  ?? LegacyCamera?.Type?.back  ?? "back";
const TYPE_FRONT = LegacyCamera?.Constants?.Type?.front ?? LegacyCamera?.Type?.front ?? "front";

const isCameraView = !!CameraView;
const CameraComp = isCameraView ? CameraView : LegacyCamera;

function guessImageMime(uri, fallback = "image/jpeg") {
  try {
    const u = (uri || "").split("?")[0].toLowerCase();
    if (u.endsWith(".jpg") || u.endsWith(".jpeg")) return "image/jpeg";
    if (u.endsWith(".png")) return "image/png";
    if (u.endsWith(".webp")) return "image/webp";
  } catch {}
  return fallback;
}

/* ========================= API helpers (SEM middleware) ========================= */
// Envia o arquivo bruto; o servidor compacta com sharp.
async function uploadImagem({ uri, mime, userId }) {
  const fd = new FormData();
  fd.append("user_id", String(userId || ""));
  fd.append("foto", { uri, name: "story", type: mime || "application/octet-stream" });

  const resp = await fetch(`${BASE_URL}/perfil/foto`, { method: "POST", body: fd });
  const raw = await resp.text();
  let json; try { json = JSON.parse(raw); } catch { json = null; }
  if (!resp.ok) throw new Error(`[UPLOAD] ${resp.status} ${resp.statusText} • ${raw?.slice(0,200)}`);

  const urlDireta = json?.url || json?.foto_url || json?.fileUrl;
  const fotoId = json?.id || json?.foto_id || json?.fileId || json?.data?.id;
  if (urlDireta) return urlDireta;
  if (fotoId) return `${BASE_URL}/media/foto/${fotoId}`;
  throw new Error("[UPLOAD] retorno inválido");
}

async function criarStoryAPI({ userId, segmentos }) {
  const resp = await fetch(`${BASE_URL}/api/stories`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-user-id": String(userId || ""),
    },
    body: JSON.stringify({ user_id: String(userId || ""), seg: segmentos }),
  });
  const raw = await resp.text();
  let json; try { json = JSON.parse(raw); } catch { json = null; }
  if (!resp.ok) throw new Error(`[STORY] ${resp.status} ${resp.statusText} • ${raw?.slice(0,200)}`);
  if (!json?.ok) throw new Error("[STORY] resposta inesperada");
  return json;
}
/* ============================================================================ */

export default function NovoStory({ navigation }) {
  const { usuario } = useAuth();
  const cameraRef = useRef(null);

  const [temPermissaoCam, setTemPermissaoCam] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const [facing, setFacing] = useState("back");
  const [midiaSelecionada, setMidiaSelecionada] = useState(null); // { uri, mime }
  const [previewVisivel, setPreviewVisivel] = useState(false);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    (async () => {
      const cam = await LegacyCamera.requestCameraPermissionsAsync();
      setTemPermissaoCam(cam.status === "granted");
      setCarregando(false);
    })();
  }, []);

  const alternarCamera = () => setFacing((t) => (t === "back" ? "front" : "back"));

  const carregarDaGaleria = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      allowsEditing: false,
    });
    if (!res.canceled) {
      const a = res.assets?.[0];
      if (!a?.uri) return;
      const mime = a.mimeType || guessImageMime(a.uri);
      setMidiaSelecionada({ uri: a.uri, mime });
      setPreviewVisivel(true);
    }
  };

  const tirarFoto = async () => {
    if (!cameraRef.current) return;
    try {
      const foto = cameraRef.current.takePictureAsync
        ? await cameraRef.current.takePictureAsync({ quality: 1, skipProcessing: false })
        : (cameraRef.current.takePicture
            ? await cameraRef.current.takePicture({ quality: 1 })
            : null);

      if (foto?.uri) {
        setMidiaSelecionada({ uri: foto.uri, mime: "image/jpeg" });
        setPreviewVisivel(true);
      }
    } catch {
      Alert.alert("Erro ao capturar foto");
    }
  };

  const publicar = async () => {
    try {
      if (!midiaSelecionada?.uri || enviando) return;
      setEnviando(true);

      const userId = String(
        usuario?.usuario || usuario?.id || usuario?._id || usuario?.email || "anon"
      ).trim().toLowerCase();
      
      const fd = new FormData();
      fd.append("user_id", String(userId));
      fd.append("duracao_ms", "5000");
      fd.append("foto", { uri: midiaSelecionada.uri, name: "story.jpg", type: midiaSelecionada.mime || "image/jpeg" });
      const resp = await fetch(`${BASE_URL}/api/stories/novo`, { method: "POST", body: fd });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data?.ok) throw new Error(data?.erro || "falha_criar_story");
      

      Alert.alert("Pronto!", "Story publicado.");
      setPreviewVisivel(false);
      setMidiaSelecionada(null);
      navigation.goBack();
    } catch (e) {
      Alert.alert("Erro", String(e?.message || "Não foi possível publicar o story."));
    } finally {
      setEnviando(false);
    }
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
            ? { facing, ratio: "16:9" }
            : { type: facing === "back" ? TYPE_BACK : TYPE_FRONT, ratio: "16:9" }
          )}
        />
      </View>

      <View style={estilos.barraInferior}>
        <TouchableOpacity style={estilos.botaoCircularMenor} onPress={carregarDaGaleria}>
          <Ionicons name="images-outline" size={22} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={estilos.botaoCaptura} onPress={tirarFoto}>
          <View style={estilos.nucleo} />
        </TouchableOpacity>

        <TouchableOpacity style={estilos.botaoCircularMenor} onPress={alternarCamera}>
          <Feather name="refresh-ccw" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      {previewVisivel && midiaSelecionada?.uri && (
        <View style={estilos.previewOverlay}>
          <Image source={{ uri: midiaSelecionada.uri }} style={estilos.previewMidia} resizeMode="contain" />

          <View style={estilos.previewAcoes}>
            <TouchableOpacity
              style={estilos.previewBtnDescartar}
              onPress={() => {
                setPreviewVisivel(false);
                setMidiaSelecionada(null);
              }}
              disabled={enviando}
            >
              <Text style={estilos.previewBtnTexto}>Descartar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={estilos.previewBtnProximo}
              onPress={publicar}
              disabled={enviando}
            >
              {enviando ? <ActivityIndicator color="#fff" /> : <Text style={estilos.previewBtnTexto}>Postar</Text>}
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

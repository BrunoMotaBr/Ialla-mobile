import React, { useState, useMemo, useCallback } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, Alert, ActivityIndicator, ScrollView, Platform } from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { Feather } from "@expo/vector-icons";
import estilo from "./novoPost.style";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../src/services/api";
import { useLocation } from "../../context/LocationContext";

const OPCOES_VISIBILIDADE = ["Público", "Amigos", "Privado", "Personalizado"];

function guessImageMime(uri) {
  const u = (uri || "").split("?")[0].toLowerCase();
  if (u.endsWith(".jpg") || u.endsWith(".jpeg")) return "image/jpeg";
  if (u.endsWith(".png")) return "image/png";
  if (u.endsWith(".webp")) return "image/webp";
  if (u.endsWith(".heic") || u.endsWith(".heif")) return "image/jpeg";
  return "image/jpeg";
}

export default function NovoPost({ navigation }) {
  const { usuario } = useAuth();
  const { obterAtual, pedirPermissao } = useLocation();

  const [texto, setTexto] = useState("");
  const [visibilidade, setVisibilidade] = useState("Público");
  const [imagens, setImagens] = useState([]); // [{ uri, mime }]
  const [localizacao, setLocalizacao] = useState(null);
  const [mencoes, setMencoes] = useState([]);
  const [enviando, setEnviando] = useState(false);

  const podeEnviar = useMemo(() => texto.trim().length > 0 || imagens.length > 0, [texto, imagens]);

  const abrirGaleria = useCallback(async () => {
    try {
      // Mobile precisa de permissão
      if (Platform.OS !== "web") {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (perm.status !== "granted") {
          Alert.alert("Permissão negada", "Conceda acesso à galeria para anexar imagens.");
          return;
        }
      }

      // Fallback entre API nova e antiga (evita TypeError)
      const MEDIA_IMAGES =
        (ImagePicker?.MediaType && (ImagePicker.MediaType.Images || ImagePicker.MediaType.images)) ||
        (ImagePicker?.MediaTypeOptions && (ImagePicker.MediaTypeOptions.Images || ImagePicker.MediaTypeOptions.images)) ||
        "images"; // último recurso

      const isAndroid = Platform.OS === "android";

      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: MEDIA_IMAGES,               // <— aqui está o fallback
        quality: 1,
        allowsMultipleSelection: !isAndroid,    // Android normalmente não suporta múltipla seleção
        selectionLimit: isAndroid ? 1 : 6,
      });

      if (res.canceled) return;

      const novos = (res.assets || [])
        .filter(a => a?.uri)
        .map(a => ({ uri: a.uri, mime: a.mimeType || guessImageMime(a.uri) }));

      setImagens(prev => [...prev, ...novos]);
    } catch (err) {
      console.log("[ImagePicker] erro:", err);
      Alert.alert("Erro", `Não foi possível abrir a galeria.\n${err?.message || ""}`.trim());
    }
  }, []);

  const pegarLocalizacao = useCallback(async () => {
    try {
      const ok = await pedirPermissao();
      if (!ok) {
        Alert.alert("Permissão negada", "Conceda acesso à localização para anexar sua posição.");
        return;
      }
      const pos = await obterAtual({ accuracy: Location.Accuracy.Balanced });
      if (!pos) return;

      const { latitude, longitude, accuracy } = pos.coords || {};
      let label = null;
      try {
        const rev = await Location.reverseGeocodeAsync({ latitude, longitude });
        if (Array.isArray(rev) && rev.length) {
          const r = rev[0];
          label = [r.street, r.subregion, r.city, r.region].filter(Boolean).join(", ");
        }
      } catch {}

      setLocalizacao({
        lat: latitude,
        lng: longitude,
        accuracy: accuracy != null ? Math.round(accuracy) : null,
        label: label || null,
      });

      Alert.alert("Localização adicionada", label || `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
    } catch {
      Alert.alert("Erro", "Não foi possível obter sua localização.");
    }
  }, [pedirPermissao, obterAtual]);

  const abrirMencionar = useCallback(() => {
    Alert.alert("Mencionar", "TODO: abrir seletor de usuários (@).");
  }, []);

  // Anexa imagem corretamente em cada plataforma
  async function appendImagem(fd, img, idx) {
    const mime = img.mime || guessImageMime(img.uri);
    const ext = (mime.split("/")[1] || "jpg").replace("jpeg", "jpg");
    const name = `img_${Date.now()}_${idx}.${ext}`;

    if (Platform.OS === "web") {
      // No web, precisamos de Blob/File
      const resp = await fetch(img.uri);
      const blob = await resp.blob();
      const file = new File([blob], name, { type: mime });
      fd.append("arquivos", file);
    } else {
      // No mobile (iOS/Android), o objeto { uri, name, type } funciona
      fd.append("arquivos", { uri: img.uri, name, type: mime });
    }
  }

  const onEnviar = useCallback(async () => {
    if (!podeEnviar || enviando) return;
    try {
      setEnviando(true);

      const autor_id = String(
        usuario?.usuario || usuario?.id || usuario?.email || "anon"
      ).trim().toLowerCase();
      const autor_nome = usuario?.nome || usuario?.usuario || "Anônimo";
      const avatar_url = usuario?.avatar_url || usuario?.avatarUrl || null;

      const fd = new FormData();
      fd.append("autor_id", autor_id);
      fd.append("autor_nome", autor_nome);
      if (avatar_url) fd.append("avatar_url", avatar_url);
      if (texto.trim()) fd.append("texto", texto.trim());
      fd.append("visibilidade", visibilidade);
      if (mencoes?.length) fd.append("mencoes", JSON.stringify(mencoes));
      if (localizacao) fd.append("localizacao", JSON.stringify(localizacao));

      // Anexa todas as imagens
      for (let i = 0; i < imagens.length; i++) {
        await appendImagem(fd, imagens[i], i);
      }

      // Não force "multipart/form-data" no web (deixe o axios definir o boundary)
      const headers =
        Platform.OS === "web" ? {} : { "Content-Type": "multipart/form-data" };

      await api.post("/posts", fd, { headers });

      // limpar e voltar
      setTexto("");
      setImagens([]);
      setLocalizacao(null);
      setMencoes([]);
      setVisibilidade("Público");
      navigation?.goBack?.();
    } catch (e) {
      const status = e?.response?.status;
      const payload = e?.response?.data;
      if (status === 400 && payload?.erro) {
        Alert.alert("Atenção", payload.erro);
      } else {
        Alert.alert("Erro", "Não foi possível enviar o post.");
      }
    } finally {
      setEnviando(false);
    }
  }, [podeEnviar, enviando, usuario, texto, visibilidade, mencoes, localizacao, imagens, navigation]);

  return (
    <View style={estilo.container}>
      <View style={estilo.header}>
        <TouchableOpacity style={estilo.backBtn} onPress={() => navigation?.goBack?.()}>
          <Feather name="arrow-left" size={20} color="#111" />
        </TouchableOpacity>
        <Text style={estilo.headerTitulo}>Novo post</Text>
      </View>

      <ScrollView contentContainerStyle={estilo.content}>
        <View style={estilo.usuarioLinha}>
          {usuario?.avatar_url || usuario?.avatarUrl ? (
            <Image source={{ uri: usuario.avatar_url || usuario.avatarUrl }} style={estilo.avatar} />
          ) : (
            <View style={[estilo.avatar, estilo.avatarVazio]} />
          )}
          <Text style={estilo.usuarioNome}>{usuario?.nome || usuario?.usuario || "Usuário"}</Text>
        </View>

        <TextInput
          style={estilo.textarea}
          multiline
          placeholder="O que você tá vivendo agora?"
          placeholderTextColor="#9E9E9E"
          value={texto}
          onChangeText={setTexto}
          maxLength={1000}
        />

        <View style={estilo.acoesLinha}>
          <TouchableOpacity style={estilo.acaoChip} onPress={abrirGaleria}>
            <Feather name="image" size={16} color="#111" />
            <Text style={estilo.acaoTxt}>Galeria</Text>
          </TouchableOpacity>

          <TouchableOpacity style={estilo.acaoChip} onPress={pegarLocalizacao}>
            <Feather name="map-pin" size={16} color="#111" />
            <Text style={estilo.acaoTxt}>Localização</Text>
          </TouchableOpacity>

          <TouchableOpacity style={estilo.acaoChip} onPress={abrirMencionar}>
            <Feather name="at-sign" size={16} color="#111" />
            <Text style={estilo.acaoTxt}>Mencionar</Text>
          </TouchableOpacity>
        </View>

        {imagens.length > 0 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={estilo.previewBar}>
            {imagens.map((img, idx) => (
              <Image key={idx} source={{ uri: img.uri }} style={estilo.previewImg} />
            ))}
          </ScrollView>
        )}

        {localizacao && (
          <View style={{ marginTop: 10 }}>
            <Text style={{ color: "#555" }}>
              Local: {localizacao.label || `${localizacao.lat.toFixed(5)}, ${localizacao.lng.toFixed(5)}`}
              {localizacao.accuracy ? ` • ±${localizacao.accuracy}m` : ""}
            </Text>
          </View>
        )}

        <Text style={estilo.labelSecao}>Visibilidade do post</Text>
        <View style={estilo.visiLinha}>
          {OPCOES_VISIBILIDADE.map((op) => {
            const ativo = visibilidade === op;
            return (
              <TouchableOpacity
                key={op}
                style={[estilo.visiChip, ativo && estilo.visiChipAtivo]}
                onPress={() => setVisibilidade(op)}
              >
                <Text style={[estilo.visiTxt, ativo && estilo.visiTxtAtivo]}>{op}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={[estilo.enviarBtn, (!podeEnviar || enviando) && estilo.enviarBtnDesabilitado]}
          onPress={onEnviar}
          disabled={!podeEnviar || enviando}
        >
          {enviando ? <ActivityIndicator /> : <Text style={estilo.enviarTxt}>Enviar</Text>}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

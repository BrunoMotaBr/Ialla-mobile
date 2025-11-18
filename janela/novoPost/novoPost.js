import React, { useState, useMemo, useCallback } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, ActivityIndicator, ScrollView, Platform } from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { Feather } from "@expo/vector-icons";
import estilo from "./novoPost.style";
import { useAuth } from "../../context/AuthContext";
import { useLocation } from "../../context/LocationContext";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import FotoDePerfil from "../../componentes/ui/FotoDePerfil";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import { criarPost, perfilDoUsuario } from "../../src/services/posts";
import { uploadImagens } from "../../src/services/upload";

const OPCOES_VISIBILIDADE = ["Público", "Amigos", "Privado", "Personalizado"];

function guessImageMime(uri) {
  const u = (uri || "").split("?")[0].toLowerCase();
  if (u.endsWith(".png")) return "image/png";
  if (u.endsWith(".webp")) return "image/webp";
  if (u.endsWith(".heic") || u.endsWith(".heif")) return "image/heic";
  if (u.endsWith(".jpg") || u.endsWith(".jpeg")) return "image/jpeg";
  return "image/jpeg";
}

export default function NovoPost({ navigation }) {
  const { usuario } = useAuth();
  const { obterAtual, pedirPermissao } = useLocation();

  const [texto, setTexto] = useState("");
  const [visibilidade, setVisibilidade] = useState("Público");
  const [imagens, setImagens] = useState([]);
  const [localizacao, setLocalizacao] = useState(null);
  const [mencoes, setMencoes] = useState([]);
  const [enviando, setEnviando] = useState(false);

  const [alerta, setAlerta] = useState({ visivel: false, linhas: [], modo: "ok" });
  const show = (linhas, modo = "ok") =>
    setAlerta({ visivel: true, linhas: Array.isArray(linhas) ? linhas : [String(linhas)], modo });

  const podeEnviar = useMemo(() => texto.trim().length > 0 || imagens.length > 0, [texto, imagens]);

  const abrirGaleria = useCallback(async () => {
    try {
      if (Platform.OS !== "web") {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (perm.status !== "granted") return show(["Permissão negada", "Conceda acesso à galeria para anexar imagens."]);
      }
      const mediaTypes = ImagePicker?.MediaTypeOptions?.Images ?? ImagePicker?.MediaTypeOptions?.All ?? "images";
      const isAndroid = Platform.OS === "android";
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes,
        quality: 1,
        allowsMultipleSelection: !isAndroid,
        selectionLimit: isAndroid ? 1 : 6,
      });
      if (res.canceled) return;

      const novos = (res.assets || [])
        .filter((a) => a?.uri)
        .map((a) => ({ uri: a.uri, mime: a.mimeType || guessImageMime(a.uri) }));

      setImagens((prev) => [...prev, ...novos]);
    } catch (err) {
      show(["Erro", `Não foi possível abrir a galeria.\n${err?.message || ""}`.trim()]);
    }
  }, []);

  const pegarLocalizacao = useCallback(async () => {
    try {
      const ok = await pedirPermissao();
      if (!ok) return show(["Permissão negada", "Conceda acesso à localização para anexar sua posição."]);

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

      show(["Localização adicionada", label || `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`]);
    } catch {
      show(["Erro", "Não foi possível obter sua localização."]);
    }
  }, [pedirPermissao, obterAtual]);

  const abrirMencionar = useCallback(() => {
    show(["Mencionar", "TODO(ui): abrir seletor de usuários (@)."]);
  }, []);

  const onEnviar = useCallback(async () => {
    if (!podeEnviar || enviando) return;
    try {
      setEnviando(true);

      const autor_id = usuario?._id || usuario?.id;
      const perfil = perfilDoUsuario(usuario);

      const urls = await uploadImagens(imagens, autor_id);

      const post = await criarPost({
        autor_id,
        perfil,
        texto,
        imagens: urls,       
        localizacao,         
      });

      setTexto("");
      setImagens([]);
      setLocalizacao(null);
      setMencoes([]);
      setVisibilidade("Público");
      show(["Post enviado!"]);
      navigation?.goBack?.();
    } catch (e) {
      console.log(e)
      show([`Erro`, String(e?.message || "Não foi possível enviar o post.")]);
    } finally {
      setEnviando(false);
    }
  }, [podeEnviar, enviando, usuario, texto, imagens, localizacao, navigation]);


  return (
    <View style={estilo.container}>
      <CabecalhoComSeta titulo="Novo post" corDoTexto="#1c1c1c" margemBaixa={10} />

      <ScrollView contentContainerStyle={estilo.content}>
        <View style={estilo.usuarioLinha}>
          <FotoDePerfil style={estilo.avatar} uri={usuario?.perfil?.foto_url || usuario?.avatar_url || null}/>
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

      <AlertaEscolha
        visivel={alerta.visivel}
        modo={alerta.modo}
        linhas={alerta.linhas}
        onEscolha={() => setAlerta((a) => ({ ...a, visivel: false }))}
      />
    </View>
  );
}

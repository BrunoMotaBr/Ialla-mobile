import React, { useState, useMemo, useCallback } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, Alert, ActivityIndicator, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";
import estilo from "./novoPost.style";
import { useAuth } from "../../context/AuthContext";

const OPCOES_VISIBILIDADE = ["Público", "Amigos", "Privado", "Personalizado"];

export default function NovoPost({ navigation }) {
  const { usuario } = useAuth(); // TODO(api): garantir que AuthContext preencha usuario com { nome, avatarUrl? }
  const [texto, setTexto] = useState("");
  const [visibilidade, setVisibilidade] = useState("Público");
  const [imagens, setImagens] = useState([]); // TODO(midia): preencher via ImagePicker
  const [localizacao, setLocalizacao] = useState(null); // TODO(geo): preencher via Expo Location
  const [mencoes, setMencoes] = useState([]); // TODO(typeahead): buscar /usuarios?query=
  const [enviando, setEnviando] = useState(false);

  const podeEnviar = useMemo(() => texto.trim().length > 0 || imagens.length > 0, [texto, imagens]);

  const abrirGaleria = useCallback(async () => {
    // TODO(midia): usar expo-image-picker
    Alert.alert("Galeria", "TODO(midia): integrar expo-image-picker");
  }, [imagens]);

  const pegarLocalizacao = useCallback(async () => {
    // TODO(geo): usar expo-location
    Alert.alert("Localização", "TODO(geo): integrar expo-location");
  }, []);

  const abrirMencionar = useCallback(() => {
    // TODO(typeahead): abrir seletor de usuários
    Alert.alert("Mencionar", "TODO(typeahead): abrir seletor de usuários (@)");
  }, []);

  const onEnviar = useCallback(async () => {
    if (!podeEnviar || enviando) return;
    try {
      setEnviando(true);
      // TODO(upload): enviar imagens e obter URLs
      // TODO(api): enviar post via POST /posts
      Alert.alert("Sucesso", "Post enviado (TODO api).");
      setTexto("");
      setImagens([]);
      setLocalizacao(null);
      setMencoes([]);
      setVisibilidade("Público");
    } catch (e) {
      Alert.alert("Erro", "Não foi possível enviar o post.");
    } finally {
      setEnviando(false);
    }
  }, [podeEnviar, enviando, texto, visibilidade, mencoes, localizacao, imagens]);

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
          {usuario?.avatarUrl ? (
            <Image source={{ uri: usuario.avatarUrl }} style={estilo.avatar} />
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

        <Text style={estilo.labelSecao}>Visibilidade do post</Text>
        <View style={estilo.visiLinha}>
          {OPCOES_VISIBILIDADE.map((op) => {
            const ativo = visibilidade === op;
            return (
              <TouchableOpacity
                key={op}
                style={[estilo.visiChip, ativo && estilo.visiChipAtivo]}
                onPress={() => {
                  setVisibilidade(op);
                  // TODO(ui): se "Personalizado", abrir seletor de amigos/grupos
                }}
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

        {/* TODO(valid): exibir mensagens de erro de validação quando necessário */}
      </ScrollView>
    </View>
  );
}

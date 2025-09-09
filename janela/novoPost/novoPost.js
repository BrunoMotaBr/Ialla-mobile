import React, { useState, useMemo, useCallback } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, Alert, ActivityIndicator, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";
import estilo from "./novoPost.style";

const OPCOES_VISIBILIDADE = ["Público", "Amigos", "Privado", "Personalizado"];

export default function NovoPost({ navigation }) {
  // estado principal
  const [usuario] = useState({ nome: "Helena_Lopes", avatarUrl: "" }); // TODO(api): trocar pelo usuário logado
  const [texto, setTexto] = useState("");
  const [visibilidade, setVisibilidade] = useState("Público");
  const [imagens, setImagens] = useState([]);      // [{uri, width, height}]  // TODO(midia): preencher via ImagePicker
  const [localizacao, setLocalizacao] = useState(null); // {lat, lng, nome}   // TODO(geo): preencher via Expo Location
  const [mencoes, setMencoes] = useState([]);      // ["@bruno", ...]         // TODO(typeahead): buscar /usuarios?query=
  const [enviando, setEnviando] = useState(false);

  const podeEnviar = useMemo(() => texto.trim().length > 0 || imagens.length > 0, [texto, imagens]);

  // ações
  const abrirGaleria = useCallback(async () => {
    // TODO(midia): usar expo-image-picker
    // const res = await ImagePicker.launchImageLibraryAsync({ allowsMultipleSelection: true, quality: 0.8 });
    // if (!res.canceled) setImagens([...imagens, ...res.assets]);
    Alert.alert("Galeria", "TODO(midia): integrar expo-image-picker");
  }, [imagens]);

  const pegarLocalizacao = useCallback(async () => {
    // TODO(geo): usar expo-location (permissões + Location.getCurrentPositionAsync)
    // depois converter para endereço com Location.reverseGeocodeAsync
    Alert.alert("Localização", "TODO(geo): integrar expo-location");
  }, []);

  const abrirMencionar = useCallback(() => {
    // TODO(typeahead): abrir modal com busca de usuários e adicionar no array `mencoes`
    Alert.alert("Mencionar", "TODO(typeahead): abrir seletor de usuários (@)");
  }, []);

  const onEnviar = useCallback(async () => {
    if (!podeEnviar || enviando) return;
    try {
      setEnviando(true);

      // TODO(upload): se houver imagens, enviar primeiro para /arquivos e obter urls
      // const urlsMidias = await enviarImagens(imagens);

      // TODO(api): POST /posts
      // const payload = {
      //   texto,
      //   visibilidade: visibilidade.toLowerCase(), // "público" -> "público" (ou mapear)
      //   mencoes,
      //   localizacao,   // {lat,lng,nome}
      //   midias: urlsMidias, // []
      // };
      // await api.post("/posts", payload);

      Alert.alert("Sucesso", "Post enviado (TODO api).");
      // limpar tudo
      setTexto(""); setImagens([]); setLocalizacao(null); setMencoes([]); setVisibilidade("Público");
      // opcional: voltar
      // navigation?.goBack?.();
    } catch (e) {
      Alert.alert("Erro", "Não foi possível enviar o post.");
    } finally {
      setEnviando(false);
    }
  }, [podeEnviar, enviando, texto, visibilidade, mencoes, localizacao, imagens]);

  return (
    <View style={estilo.container}>
      {/* Cabeçalho */}
      <View style={estilo.header}>
        <TouchableOpacity style={estilo.backBtn} onPress={() => navigation?.goBack?.()}>
          <Feather name="arrow-left" size={20} color="#111" />
        </TouchableOpacity>
        <Text style={estilo.headerTitulo}>Novo post</Text>
      </View>

      <ScrollView contentContainerStyle={estilo.content}>
        {/* Usuário */}
        <View style={estilo.usuarioLinha}>
          {usuario.avatarUrl ? (
            <Image source={{ uri: usuario.avatarUrl }} style={estilo.avatar} />
          ) : (
            <View style={[estilo.avatar, estilo.avatarVazio]} />
          )}
          <Text style={estilo.usuarioNome}>{usuario.nome}</Text>
        </View>

        {/* Caixa de texto */}
        <TextInput
          style={estilo.textarea}
          multiline
          placeholder="O que você tá vivendo agora?"
          placeholderTextColor="#9E9E9E"
          value={texto}
          onChangeText={setTexto}
          maxLength={1000}
        />

        {/* Ações rápidas */}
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

        {/* Prévia simples das imagens (se houver) */}
        {imagens.length > 0 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={estilo.previewBar}>
            {imagens.map((img, idx) => (
              <Image key={idx} source={{ uri: img.uri }} style={estilo.previewImg} />
            ))}
          </ScrollView>
        )}

        {/* Visibilidade */}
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

        {/* Enviar */}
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

import React, { useEffect, useMemo, useState, useCallback } from "react";
import { View, Text, ScrollView, Platform, TouchableOpacity } from "react-native";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import { EntradaTexto } from "../../componentes/ui/entradaDeTextoLoginCad";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import { Feather } from "@expo/vector-icons";
import estilos from "./editarPerfil.style";
import { useAuth } from "../../context/AuthContext";
import { LinearGradient } from "expo-linear-gradient";
import * as ImagePicker from "expo-image-picker";
import AlertaEscolha from "../../componentes/ui/AlertaEscolha";
import FotoDePerfil from "../../componentes/ui/FotoDePerfil";
import { uploadFotoPerfil, inferirMime, alterarStatus, alterarNome } from "../../src/services/perfil";

const coresTopo = ["#FF7A00", "#FFD400"];
const inicioTopo = { x: 0, y: 0 };
const fimTopo = { x: 1, y: 0 };

export default function EditarPerfil({navigation}) {
  const { usuario, token, atualizarUsuarioLocal } = useAuth();
  const user_id = usuario?.id || usuario?._id
  const [alerta, setAlerta] = useState({ visivel: false, linhas: [], modo: "ok" });
  const show = (linhas) =>
    setAlerta({ visivel: true, linhas: Array.isArray(linhas) ? linhas : [String(linhas)], modo: "ok" });

  const usuarioHandleSemArroba = useMemo(() => {
    const h = usuario?.usuario || "";
    return h.startsWith("@") ? h.slice(1) : h;
  }, [usuario?.usuario]);

  const [form, setForm] = useState({
    nome: "",
    usuario: "",
    status: "",
    avatarUrl: null,
  });

  useEffect(() => {
    setForm({
      nome: usuario?.nome || usuarioHandleSemArroba || "Usuário",
      usuario: usuarioHandleSemArroba,
      status: usuario?.status || "",
      avatarUrl:
        usuario?.perfil?.foto_url ||
        usuario?.avatar_url ||
        usuario?.avatarUrl ||
        null,
    });
  }, [
    usuario?.nome,
    usuarioHandleSemArroba,
    usuario?.status,
    usuario?.perfil?.foto_url,
    usuario?.avatar_url,
    usuario?.avatarUrl,
  ]);

  const setCampo = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const trocarAvatar = useCallback(async () => {
    try {
      const userId = usuario?._id || usuario?.id || "";
      if (!userId) return show(["Erro", "Usuário inválido. Faça login novamente."]);

      const perm =
        Platform.OS === "web"
          ? { status: "granted" }
          : await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (perm.status !== "granted") {
        return show(["Permissão negada", "Conceda acesso à galeria para escolher uma foto."]);
      }

      const res = await ImagePicker.launchImageLibraryAsync({
         mediaTypes: ImagePicker.MediaTypeOptions.Images,
         quality: 0.9,
         allowsMultipleSelection: false,
      });
      if (res.canceled) return;

      const asset = res.assets?.[0];
      if (!asset?.uri) return;

      const mime = asset?.mimeType || inferirMime(asset.uri);

      const url = await uploadFotoPerfil({
        userId,
        assetUri: asset.uri,
        mime,
        token, // usa Authorization: Bearer <token> se a rota exigir
      });

      setForm((f) => ({ ...f, avatarUrl: url }));

      await atualizarUsuarioLocal({
        perfil: { ...(usuario?.perfil || {}), foto_url: url },
        avatar_url: url, // legado
      });

      show(["Pronto!", "Foto de perfil atualizada."]);
    } catch (e) {
      show(["Erro", String(e?.message || "Não foi possível atualizar a foto agora.")]);
    }
  }, [usuario?._id, usuario?.id, usuario?.perfil, token, atualizarUsuarioLocal]);

  const salvar = async () => {
    const i = usuario?.perfil || {};
    try
    {
      if(i.status !== form.status){alterarStatus(user_id, form.status)}
      if(i.nome !== form.nome){alterarNome(user_id, form.nome)}
      await atualizarUsuarioLocal({
        nome: form.nome,
        usuario: form.usuario,
        status: form.status,
        avatar_url: form.avatarUrl || null,
        perfil: {
          ...(usuario?.perfil || {}),
          foto_url: form.avatarUrl || usuario?.perfil?.foto_url || null,
        },
      });
      show(["Pronto!", "Perfil atualizado."]);
      navigation.canGoBack() ? navigation.goBack() : navigation.navigate("Menu")
    }
    catch (e)
    {
      show(["Erro!", "Tente novamente mais tarde.", e?.message]);
    }
  };

  return (
    <View style={estilos.tela}>
      <View style={estilos.topo}>
        <LinearGradient
          colors={coresTopo}
          start={inicioTopo}
          end={fimTopo}
          style={[estilos.topo, { height: 120, paddingHorizontal: 16 }]}
        >
          <CabecalhoComSeta margemBaixa={20} margemAlta={10} titulo="Editar perfil" />
        </LinearGradient>
      </View>

      <ScrollView contentContainerStyle={estilos.scrollConteudo} showsVerticalScrollIndicator={false}>
        <View style={estilos.avatarArea}>
          <FotoDePerfil style={estilos.avatar} />

          <TouchableOpacity style={estilos.linkAlterar} onPress={trocarAvatar}>
            <Text style={estilos.linkAlterarTxt}>Alterar foto</Text>
            <Feather name="edit-2" size={14} color="#1c1c1c" />
          </TouchableOpacity>
        </View>

        <View style={estilos.formCard}>
          <EntradaTexto
            rotulo="Novo nome"
            valor={form.nome}
            aoMudarTexto={(t) => setCampo("nome", t)}
            placeholder="Seu nome"
          />
          <EntradaTexto
            rotulo="Novo nome de usuário"
            valor={form.usuario}
            aoMudarTexto={(t) => setCampo("usuario", t)}
            placeholder="Seu Id"
            autoCapitalizar="none"
            disabled={true}
          />
        </View>

        <EntradaTexto
          rotulo="Novo status"
          valor={form.status}
          aoMudarTexto={(t) => setCampo("status", t)}
          placeholder="Escreva seu status"
        />

        <BotaoGrande titulo="Salvar" onPress={salvar} estiloBotao={estilos.btnSalvar} />

        <View style={{ height: 24 }} />
      </ScrollView>

      <AlertaEscolha
        visivel={alerta.visivel}
        modo="ok"
        linhas={alerta.linhas}
        onEscolha={() => setAlerta((a) => ({ ...a, visivel: false }))}
      />
    </View>
  );
}

import React, { useEffect, useMemo, useState } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView, Alert } from "react-native";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import { EntradaTexto } from "../../componentes/ui/entradaDeTextoLoginCad";
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import { Feather } from "@expo/vector-icons";
import estilos from "./editarPerfil.style";
import { useAuth } from "../../context/AuthContext";
import { LinearGradient } from "expo-linear-gradient";

const coresTopo = ["#FF7A00", "#FFD400"];
const inicioTopo = { x: 0, y: 0 };
const fimTopo = { x: 1, y: 0 };


// Mocks simples
const ITENS_EVENTOS = [
  { id: "e1", uri: null }, { id: "e2", uri: null }, { id: "e3", uri: null },
  { id: "e4", uri: null }, { id: "e5", uri: null }, { id: "e6", uri: null },
];
const ITENS_BADGES = [
  { id: "b1" }, { id: "b2" }, { id: "b3" }, { id: "b4" },
  { id: "b5" }, { id: "b6" }, { id: "b7" }, { id: "b8" },
];

export default function EditarPerfil() {
  const { usuario, setUsuario } = useAuth();

  // Preenche o form a partir do useAuth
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
      avatarUrl: usuario?.avatar_url || usuario?.avatarUrl || null,
    });
  }, [usuario?.nome, usuarioHandleSemArroba, usuario?.status, usuario?.avatar_url, usuario?.avatarUrl]);

  const [selecionadosEventos, setSelecionadosEventos] = useState([]);
  const [selecionadosBadges, setSelecionadosBadges] = useState([]);

  const podeSalvar = useMemo(() => {
    const nomeOk = (form.nome || "").trim().length >= 2;
    const usuarioOk = (form.usuario || "").trim().length >= 2;
    return nomeOk && usuarioOk;
  }, [form]);

  const setCampo = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const trocarAvatar = async () => {
    // TODO(picker): abrir galeria/câmera e setar avatarUrl
    // Mock rápido: alterna para um avatar aleatório
    const seed = Math.floor(Math.random() * 70) + 1;
    setForm((f) => ({ ...f, avatarUrl: `https://i.pravatar.cc/200?img=${seed}` }));
  };

  const toggleEvento = (id) => {
    setSelecionadosEventos((atual) =>
      atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id]
    );
  };

  const toggleBadge = (id) => {
    setSelecionadosBadges((atual) =>
      atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id]
    );
  };

  const salvar = async () => {
    // TODO(api): salvar perfil, eventos selecionados e badges no backend
    // Mock: atualiza contexto localmente
    if (typeof setUsuario === "function") {
      setUsuario((prev) => ({
        ...(prev || {}),
        nome: form.nome,
        usuario: form.usuario, // manter sem '@' no contexto
        status: form.status,
        avatar_url: form.avatarUrl || null,
      }));
    }
    Alert.alert("Pronto!", "Perfil atualizado (modo offline).");
  };

  const CartaoRetangular = ({ item, selecionado, onPress }) => (
    <TouchableOpacity activeOpacity={0.8} style={estilos.cardRet} onPress={onPress}>
      {item.uri ? (
        <Image source={{ uri: item.uri }} style={estilos.cardImg} />
      ) : (
        <View style={estilos.cardCinza} />
      )}
      {selecionado && (
        <View style={estilos.marcaWrap}>
          <Feather name="check" size={12} color="#fff" />
        </View>
      )}
    </TouchableOpacity>
  );

  const CartaoQuadrado = ({ id, selecionado, onPress }) => (
    <TouchableOpacity activeOpacity={0.8} style={estilos.cardQuad} onPress={onPress}>
      <View style={estilos.cardCinza} />
      {selecionado && (
        <View style={estilos.marcaWrap}>
          <Feather name="check" size={12} color="#fff" />
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={estilos.tela}>
      <View style={estilos.topo}>
        <LinearGradient
          colors={coresTopo}
          start={inicioTopo}
          end={fimTopo}
          style={[estilos.topo, { height: 120, paddingHorizontal: 16 }]} // ajuste altura/padding
        >
         <CabecalhoComSeta 
          margemBaixa={20} 
          margemAlta={10} 
          titulo="Editar perfil" />
 
      </LinearGradient>
       
      </View>

      <ScrollView contentContainerStyle={estilos.scrollConteudo} showsVerticalScrollIndicator={false}>
        <View style={estilos.avatarArea}>
          {form.avatarUrl ? (
            <Image source={{ uri: form.avatarUrl }} style={estilos.avatar} />
          ) : (
            <View style={[estilos.avatar, estilos.avatarVazio]} />
          )}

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
            placeholder="seudouser"
            autoCapitalizar="none"
          />
          <EntradaTexto
            rotulo="Novo status"
            valor={form.status}
            aoMudarTexto={(t) => setCampo("status", t)}
            placeholder="Escreva seu status"
          />
        </View>

        <Text style={estilos.subtitulo}>Eventos</Text>
        <View style={estilos.gridEventos}>
          {ITENS_EVENTOS.map((ev) => (
            <CartaoRetangular
              key={ev.id}
              item={ev}
              selecionado={selecionadosEventos.includes(ev.id)}
              onPress={() => toggleEvento(ev.id)}
            />
          ))}
        </View>

        <Text style={estilos.subtitulo2}>Conquistas</Text>
        <Text style={estilos.legenda}>BADGES DE CONQUISTAS SELECIONÁVEIS</Text>

        <View style={estilos.gridBadges}>
          {ITENS_BADGES.map((b) => (
            <CartaoQuadrado
              key={b.id}
              id={b.id}
              selecionado={selecionadosBadges.includes(b.id)}
              onPress={() => toggleBadge(b.id)}
            />
          ))}
        </View>

        <BotaoGrande
          titulo="Salvar"
          onPress={salvar}
          desabilitado={!podeSalvar}
          estiloBotao={estilos.btnSalvar}
        />

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

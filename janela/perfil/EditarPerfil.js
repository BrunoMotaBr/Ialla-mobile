import React, { useMemo, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, FlatList, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import estilo from "./editarPerfil.style";

const MOCK_EVENTOS = Array.from({ length: 12 }).map((_, i) => ({
  id: `ev${i + 1}`,
  capa: null,
  confirmado: [1, 2, 5, 7, 10].includes(i),
}));

const MOCK_BADGES = [
  { id: "b1", nome: "Pioneiro" },
  { id: "b2", nome: "Explorador" },
  { id: "b3", nome: "Popular" },
  { id: "b4", nome: "Maratonista" },
  { id: "b5", nome: "Host" },
  { id: "b6", nome: "VIP" },
  { id: "b7", nome: "Novo" },
  { id: "b8", nome: "Top 10" },
  { id: "b9", nome: "Colecionador" },
];

export default function EditarPerfil({ navigation }) {
  const [nome, setNome] = useState("");
  const [usuario, setUsuario] = useState("");
  const [status, setStatus] = useState("");
  const [selecionados, setSelecionados] = useState(new Set(["b2", "b6"]));

  const eventos = useMemo(() => MOCK_EVENTOS, []);
  const badges = useMemo(() => MOCK_BADGES, []);

  function alternarBadge(id) {
    setSelecionados((prev) => {
      const novo = new Set(prev);
      novo.has(id) ? novo.delete(id) : novo.add(id);
      return novo;
    });
  }

  return (
    <View style={estilo.tela}>
      <View style={estilo.header}>
        <View style={estilo.headerCut} />
        <TouchableOpacity onPress={() => navigation?.goBack?.()} style={estilo.botaoVoltar}>
          <Feather name="arrow-left" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={estilo.titulo}>Editar perfil</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={eventos}
        numColumns={3}
        keyExtractor={(item) => item.id}
        contentContainerStyle={estilo.container}
        ListHeaderComponent={
          <>
            <View style={estilo.boxAvatar}>
              <View style={estilo.avatar} />
              <TouchableOpacity style={estilo.btnAlterarFoto}>
                <Text style={estilo.txtAlterarFoto}>Alterar foto</Text>
                <Feather name="edit-2" size={14} style={{ marginLeft: 6 }} />
              </TouchableOpacity>
            </View>

            <View style={estilo.campo}>
              <Text style={estilo.label}>Novo nome</Text>
              <TextInput value={nome} onChangeText={setNome} placeholder="Seu nome" style={estilo.input} />
            </View>

            <View style={estilo.campo}>
              <Text style={estilo.label}>Novo nome de usuário</Text>
              <TextInput
                value={usuario}
                onChangeText={setUsuario}
                placeholder="@usuario"
                autoCapitalize="none"
                style={estilo.input}
              />
            </View>

            <View style={estilo.campo}>
              <Text style={estilo.label}>Novo status</Text>
              <TextInput
                value={status}
                onChangeText={setStatus}
                placeholder="Escreva um status curto"
                style={estilo.input}
              />
            </View>

            <Text style={estilo.subtitulo}>Eventos</Text>
          </>
        }
        renderItem={({ item }) => (
          <Pressable style={estilo.card}>
            {item.capa ? <Image source={item.capa} style={estilo.img} /> : <View style={estilo.imgPlaceholder} />}
            {item.confirmado && (
              <View style={estilo.badgeOk}>
                <Feather name="check-circle" size={16} color="#fff" />
              </View>
            )}
          </Pressable>
        )}
        ListFooterComponent={
          <>
            <Text style={[estilo.subtitulo, { marginTop: 8 }]}>Conquistas</Text>
            <Text style={estilo.legenda}>BADGES DE CONQUISTAS SELECIONÁVEIS</Text>

            <View style={estilo.gridBadges}>
              {badges.map((b) => {
                const ativo = selecionados.has(b.id);
                return (
                  <Pressable key={b.id} onPress={() => alternarBadge(b.id)} style={[estilo.badge, ativo && estilo.badgeAtivo]}>
                    <Text style={[estilo.badgeTexto, ativo && estilo.badgeTextoAtivo]} numberOfLines={1}>
                      {b.nome}
                    </Text>
                    {ativo && (
                      <View style={estilo.badgeCheck}>
                        <Feather name="check" size={14} color="#fff" />
                      </View>
                    )}
                  </Pressable>
                );
              })}
            </View>

            <View style={{ height: 24 }} />
          </>
        }
        showsVerticalScrollIndicator={false}
      />

      <View style={estilo.footerAcoes}>
        <TouchableOpacity style={[estilo.btn, estilo.btnCancelar]} onPress={() => navigation?.goBack?.()}>
          <Text style={estilo.txtBtnCancelar}>Cancelar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[estilo.btn, estilo.btnSalvar]}>
          <Text style={estilo.txtBtnSalvar}>Salvar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

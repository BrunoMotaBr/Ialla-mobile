import React, { useEffect, useMemo, useState } from "react";
import { Text, View, Pressable, Image, StyleSheet } from "react-native";
import FundoInicial from "../../componentes/FundoInicial";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import { EntradaTexto } from "../../componentes/ui/entradaDeTextoLoginCad";

function normalizar(txt = "") {
  return txt.toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

const Bloqueados = () => {
  const [pesquisa, setPesquisa] = useState("");
  const [lista, setLista] = useState([]);

  useEffect(() => {
    // TODO(api): carregar lista de bloqueados -> setLista([{ id, username, avatarUrl }])
  }, []);

  const filtrados = useMemo(() => {
    const q = normalizar(pesquisa);
    if (!q) return lista;
    return lista.filter((u) => normalizar(u.username).includes(q));
  }, [lista, pesquisa]);

  const desbloquear = async (id) => {
    // TODO(api): desbloquear usuário id
    // TODO(ux): remover da lista local após sucesso
  };

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Gerenciar bloqueados" />

      <View style={{ paddingBottom: 24 }}>
        <EntradaTexto
          placeholder="Pesquisar"
          valor={pesquisa}
          aoMudarTexto={setPesquisa}
        />

        <View style={{ paddingTop: 10, paddingBottom: 32 }}>
          {filtrados.length === 0 ? (
            <View style={{ paddingVertical: 32, alignItems: "center" }}>
              <Text style={{ color: "#6a6a6a", fontSize: 13 }}>
                Nenhum usuário bloqueado.
              </Text>
            </View>
          ) : (
            filtrados.map((item) => (
              <View key={String(item.id)} style={s.row}>
                {item.avatarUrl ? (
                  <Image source={{ uri: item.avatarUrl }} style={s.avatar} />
                ) : (
                  <View style={[s.avatar, s.avatarFallback]}>
                    <Text style={s.avatarFallbackTxt}>
                      {(item.username?.[0] || "?").toUpperCase()}
                    </Text>
                  </View>
                )}

                <Text style={s.user}>{item.username}</Text>

                <Pressable onPress={() => desbloquear(item.id)} style={s.btn}>
                  <Text style={s.btnTxt}>Desbloquear</Text>
                </Pressable>
              </View>
            ))
          )}
        </View>
      </View>
    </FundoInicial>
  );
};

export default Bloqueados;

const s = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 8,
    paddingHorizontal: 2,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#e9e9e9",
  },
  avatarFallback: {
    alignItems: "center",
    justifyContent: "center",
  },
  avatarFallbackTxt: {
    fontWeight: "700",
    color: "#1c1c1c",
  },
  user: {
    flex: 1,
    fontSize: 14,
    color: "#1c1c1c",
  },
  btn: {
    backgroundColor: "#1c1c1c",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  btnTxt: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});

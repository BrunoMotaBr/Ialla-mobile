import React, { useEffect, useMemo, useState, useCallback } from "react";
import { useIsFocused, useRoute, useNavigation } from "@react-navigation/native";
import {
  View,
  Text,
  TouchableOpacity,
  Share,
  Alert,
  Linking,
  ScrollView,
  Image,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import MapaMini from "../../componentes/MapaMini";
import estilo from "./detalheDoEvento.style";
import { LogoPequena } from "../../componentes/ui/logo";
import GradientMask from "../../componentes/GradientMask";
import { gerarMockEvento } from "../../src/constants/eventosMock";

const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));

export default function DetalheDoEvento() {
  const navigation = useNavigation();
  const route = useRoute();
  const focused = useIsFocused();

  const params = route?.params || {};
  const eventoParam = params.evento || null;

  const idEvento = params.idEvento || params.eventoId || eventoParam?.id || "ev_1";
  const idOrigem = params.idOrigem || null;

  const [evento, setEvento] = useState(eventoParam || null);
  const [seguindo, setSeguindo] = useState(false);
  const [carregando, setCarregando] = useState(!eventoParam);
  const [bell, setBell] = useState("bell");

  const [coords, setCoords] = useState(null); // { latitude, longitude }
  const [geolocando, setGeolocando] = useState(false);

  useEffect(() => {
    let ativo = true;
    (async () => {
      if (eventoParam) {
        setEvento(eventoParam);
        setCarregando(false);
        return;
      }

      try {
        setCarregando(true);
        await delay();
        const dados = gerarMockEvento(idEvento);
        if (ativo) setEvento(dados);
      } catch (e) {
        Alert.alert("Erro", "Falha ao carregar evento (modo offline).");
      } finally {
        if (ativo) setCarregando(false);
      }
    })();
    return () => {
      ativo = false;
    };
  }, [idEvento, eventoParam]);

  const titulo = useMemo(() => evento?.titulo || "", [evento]);
  const local = useMemo(() => evento?.local || "", [evento]);
  const quando = useMemo(
    () =>
      evento?.dataTexto ||
      (evento?.dataISO ? new Date(evento.dataISO).toLocaleString("pt-BR") : ""),
    [evento]
  );
  const capaUrl = useMemo(() => evento?.capaUrl || null, [evento]);
  const produtor = useMemo(() => evento?.produtor || null, [evento]);

  const avatarUrl = useMemo(() => {
    if (produtor?.avatar){ 
      return produtor.avatar;
    }
    if (produtor?.nome) {
      const nomeEncoded = encodeURIComponent(produtor.nome);
      console.log(`https://ui-avatars.com/api/?name=${nomeEncoded}&background=FF7A00&color=ffffff`)
      return `https://ui-avatars.com/api/?name=${nomeEncoded}&background=FF7A00&color=ffffff`;
    }
    return null;
  }, [produtor]);

  const voltar = useCallback(() => {
    navigation.goBack();
  }, [navigation, idOrigem]);

  const abrirMaps = useCallback(async () => {
    try {
      const q = encodeURIComponent(local || "");
      if (!q) return;
      const url = `https://www.google.com/maps/search/?api=1&query=${q}`;
      const suportado = await Linking.canOpenURL(url);
      if (suportado) Linking.openURL(url);
      else Alert.alert("Erro", "Não foi possível abrir o Maps.");
    } catch {
      Alert.alert("Erro", "Falha ao abrir o Maps.");
    }
  }, [local]);

  const compartilhar = useCallback(async () => {
    try {
      await Share.share({
        message: `Bora pro ${titulo}? Quando: ${quando}. Onde: ${local}.`,
      });
    } catch {}
  }, [titulo, quando, local]);

  const acessarCardapio = useCallback(() => {
    if (evento?.cardapio) {
      navigation.navigate("Cardapio", {idEvento: idEvento})
    } else {
      Alert.alert("Indisponível", "Este evento não possui cardápio publicado.");
    }
  }, [evento]);

  useEffect(() => {
    let ativo = true;
    (async () => {
      if (!local) {
        setCoords(null);
        return;
      }
      try {
        setGeolocando(true);
        const resultados = await Location.geocodeAsync(local);
        if (!ativo) return;
        if (resultados?.length) {
          const { latitude, longitude } = resultados[0];
          setCoords({ latitude, longitude });
        } else {
          setCoords(null);
        }
      } catch {
        setCoords(null);
      } finally {
        if (ativo) setGeolocando(false);
      }
    })();
    return () => {
      ativo = false;
    };
  }, [local]);

  return (
    <View style={estilo.tela}>
      {/* Cabeçalho com voltar, logo e ícones */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 5,
        }}
      >
        <TouchableOpacity onPress={voltar} style={estilo.botaoIcone}>
          <Feather name="arrow-left" size={22} />
        </TouchableOpacity>
        <LogoPequena />

        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity
            style={estilo.botaoIcone}
            onPress={() => {
              if (bell === "bell-off") {
                Alert.alert("Notificação desativada");
                setBell("bell");
                return;
              }
              Alert.alert("Notificação ativada");
              setBell("bell-off");
            }}
          >
            <GradientMask focused={focused} size={22}>
              <Feather name={bell} size={22} color="#dee1e7" />
            </GradientMask>
          </TouchableOpacity>
          <TouchableOpacity
            style={estilo.botaoIcone}
            onPress={() => navigation.navigate("Confirmadas", { idEvento })}
          >
            <GradientMask focused={focused} size={22}>
              <MaterialCommunityIcons name="account-group-outline" size={22} />
            </GradientMask>
          </TouchableOpacity>
        </View>
      </View>

      {carregando ? (
        <ActivityIndicator style={{ marginTop: 24 }} />
      ) : (
        <ScrollView contentContainerStyle={estilo.conteudo} showsVerticalScrollIndicator={false}>
          {/* CARD DA CAPA COM GRADIENTE E TÍTULO/DATA */}
          <View
            style={{
              width: "100%",
              borderRadius: 20,
              overflow: "hidden",
              marginBottom: 18,
              backgroundColor: "#111",
            }}
          >
            {capaUrl ? (
              <Image
                source={{ uri: capaUrl }}
                style={{ width: "100%", height: 240 }}
              />
            ) : (
              <View
                style={{
                  width: "100%",
                  height: 240,
                  backgroundColor: "#333",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ color: "#fff" }}>Sem imagem de capa</Text>
              </View>
            )}

            <LinearGradient
              colors={["rgba(0,0,0,0.05)", "rgba(0,0,0,0.8)"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                paddingHorizontal: 16,
                paddingVertical: 12,
              }}
            >
              <Text
                style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}
                numberOfLines={2}
              >
                {titulo}
              </Text>
              <Text style={{ color: "#f5f5f5", fontSize: 14, marginTop: 2 }}>
                {quando}
              </Text>
            </LinearGradient>
          </View>

          {/* BLOCO COM PRODUTOR + BOTÃO SEGUIR */}
          <View style={estilo.blocoInfo}>
            <View style={estilo.linhaProdutor}>
              <View style={estilo.avatar}>
                {avatarUrl ? (
                  <Image
                    source={{ uri: avatarUrl }}
                    style={{ width: "100%", height: "100%" }}
                  />
                ) : (
                  <Feather name="user" size={18} color="#fff" />
                )}
              </View>

              <View style={{ flex: 1 }}>
                <Text style={estilo.txtProdutor}>
                  {produtor?.nome || "Produtor"}
                </Text>
                <Text style={{ fontSize: 12, color: "#777" }}>
                  Organizando este evento
                </Text>
              </View>

              <LinearGradient
                colors={["#FF7A00", "#FFD400"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={estilo.botaoSeguir}
              >
                <TouchableOpacity
                  onPress={() => setSeguindo((s) => !s)}
                  style={estilo.botaoSeguir}
                >
                  <Text style={estilo.txtSeguir}>
                    {seguindo ? "Seguindo" : "Seguir"}
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </View>

          {/* MAPA + ENDEREÇO */}
          <View style={estilo.caixaMapa}>
            {geolocando && (
              <ActivityIndicator
                style={{ position: "absolute", top: 8, right: 8, zIndex: 10 }}
              />
            )}

            <MapaMini
              coords={coords}
              titulo={titulo}
              local={local}
              onPress={abrirMaps}
            />
          </View>

          <Text style={estilo.enderecoLinha}>{local}</Text>

          {/* BOTÕES DE AÇÃO */}
          <View style={estilo.linhaBotoes}>
            <TouchableOpacity style={estilo.botaoAção} onPress={acessarCardapio}>
              <Text style={estilo.txtBotaoAção}>Acessar cardápio</Text>
            </TouchableOpacity>

            <TouchableOpacity style={estilo.botaoAção} onPress={compartilhar}>
              <Text style={estilo.txtBotaoAção}>Compartilhar evento</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 20 }} />
        </ScrollView>
      )}
    </View>
  );
}

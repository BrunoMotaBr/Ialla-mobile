import React, { useState, useEffect, useRef, useCallback } from "react";
import { View, Text, Image, TouchableOpacity, Modal, Pressable } from "react-native";
import { FontAwesome, MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import estilo from "../../janela/feed/feed.style";
import estilosCompartilhados from "../../estilo/estilosCompartilhados";
import { BASE_URL } from "../../src/services/api";
import AlertaEscolha from "./AlertaEscolha";
import { useNavigation } from "@react-navigation/native";


const abs = (u) => (!u ? null : u.startsWith("http") ? u : `${BASE_URL}${u}`);

export default function PostCard({
  item,
  menuAbertoId,
  onToggleMenu,
  onAbrirComentarios,
  onCurtir,
}) {
  const navigation = useNavigation();
  const [corBotao, setCorBotao] = useState("#1c1c1c");
  const [menuPos, setMenuPos] = useState({ top: 0 });

  // ✅ estado simples para o alerta
  const [alertVisivel, setAlertVisivel] = useState(false);
  const [alertLinhas, setAlertLinhas] = useState([]);

  const anchorRef = useRef(null);

  const avatarUrl = abs(item?.avatar);
  const imagemUrl = abs(item?.imagem);
  const autor = item?.autor ?? "essa pessoa";

  useEffect(() => {
    setCorBotao(item?._curtiuLocal ? "#FF0000" : "#1c1c1c");
  }, [item?._curtiuLocal]);

  const curtida = useCallback(() => {
    const vaiCurtir = corBotao === "#1c1c1c";
    setCorBotao(vaiCurtir ? "#FF5555" : "#1c1c1c");
    onCurtir?.(item.uid);
  }, [corBotao, item?.uid, onCurtir]);

  const abrirOuFecharMenu = useCallback(() => {
    if (anchorRef.current?.measureInWindow) {
      anchorRef.current.measureInWindow((x, y, w, h) => {
        setMenuPos({ top: Math.max(0, (y || 0) + (h || 0) + 6) });
        onToggleMenu?.(item?.uid);
      });
    } else {
      onToggleMenu?.(item?.uid);
    }
  }, [onToggleMenu, item?.uid]);

  const fecharMenu = useCallback(() => {
    onToggleMenu?.(item?.uid);
  }, [onToggleMenu, item?.uid]);

  const menuVisivel = menuAbertoId === item?.uid;

  // ✅ lógica simples: cada ação monta um texto diferente
  const abrirAlertaAcao = useCallback(
    (tipo) => {
      let linhas = [];

      switch (tipo) {
        case 1: // Deixar de seguir
          linhas = [
            `Você não verá mais as postagens de ${autor} com prioridade no seu feed.`,
            `${autor} não será notificado(a) sobre isso.`,
            `Você deixou de seguir ${autor}.`,
          ];
          break;

        case 2: // Silenciar
          linhas = [
            `Você não verá mais as postagens de ${autor} no seu feed.`,
            `${autor} não será notificado(a) que foi silenciado(a).`,
            `Você silenciou ${autor}.`,
          ];
          break;

        case 3: // Silenciar post
          linhas = [
            `Você não verá mais este post no seu feed.`,
            `Você também não receberá notificações relacionadas a este conteúdo.`,
            `Você silenciou este post.`,
          ];
          break;

        case 4: // Bloquear
          linhas = [
            `Você não verá mais nada de ${autor}.`,
            `${autor} não poderá interagir com você (curtir, comentar ou enviar mensagens).`,
            `Você bloqueou ${autor}.`,
          ];
          break;

        case 5: // Denunciar post
          linhas = [
            `Você está prestes a denunciar o conteúdo de ${autor}.`,
            `Nossa equipe poderá analisar este post e tomar as medidas necessárias.`,
            `Confirme para enviar sua denúncia.`,
          ];
          break;

        default:
          linhas = [
            "Algo deu errado ao processar essa ação.",
            "Tente novamente mais tarde.",
          ];
      }

      setAlertLinhas(linhas);
      setAlertVisivel(true);
      fecharMenu();
    },
    [autor, fecharMenu]
  );

  return (
    <View style={estilo.post}>
      <View style={estilo.postHeader}>
        {avatarUrl ? (
          <Image source={{ uri: avatarUrl }} style={estilo.postAvatar} />
        ) : (
          <Image
            source={require("../../assets/avatar_transparente.png")}
            style={estilo.postAvatar}
          />
        )}

        <View style={{ flex: 1 }}>
          <Text style={estilo.postAutor}>{item?.autor ?? ""}</Text>
          <Text style={estilo.postTempo}>
            {item?.tempo ? new Date(item.tempo).toLocaleString("pt-BR") : ""}
          </Text>
        </View>

        <View ref={anchorRef} collapsable={false}>
          <TouchableOpacity
            onPress={abrirOuFecharMenu}
            hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
          >
            <MaterialCommunityIcons
              name="dots-horizontal"
              size={24}
              color="black"
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ minWidth: "100%", marginLeft: 37 }}>
        {!!imagemUrl && (
          <Image source={{ uri: imagemUrl }} style={estilo.postImagem} />
        )}
        {!!item?.texto && <Text style={estilo.postTexto}>{item.texto}</Text>}

        <View style={{ flexDirection: "row", gap: 20 }}>
          <TouchableOpacity
            style={{ flexDirection: "row", alignItems: "center" }}
            onPress={curtida}
          >
            <FontAwesome
              name={item?._curtiuLocal ? "heart" : "heart-o"}
              size={24}
              color={item?._curtiuLocal ? "#FF5555" : "#1c1c1c"}
            />
            <Text style={{ paddingHorizontal: 5 }}>
              {item?.curtidas ?? 0} curtidas
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{ flexDirection: "row", alignItems: "center" }}
            onPress={onAbrirComentarios}
          >
            <MaterialIcons name="chat-bubble-outline" size={24} color="#000" />
            <Text style={{ paddingHorizontal: 5 }}>
              {(item?.comentarios_count ??
                item?.comentarios?.length ??
                0)}{" "}
              comentários
            </Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <MaterialIcons name="share" size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View>

      {/* MENU + ALERTA */}
      <Modal
        visible={menuVisivel}
        animationType="fade"
        transparent
        statusBarTranslucent
      >
        <View
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
            zIndex: 10000,
          }}
          pointerEvents="box-none"
        >
          <Pressable
            style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }}
            onPress={fecharMenu}
          />

          <View
            style={{
              position: "absolute",
              left: "44%",
              top: menuPos.top,
              width: 250,
              backgroundColor: "#FFFFFF",
              borderRadius: 8,
              borderWidth: 1,
              borderColor: "#E5E7EB",
              shadowColor: "#000",
              shadowOpacity: 0.12,
              shadowRadius: 8,
              shadowOffset: { width: 0, height: 4 },
              elevation: 12,
            }}
          >
            <TouchableOpacity
              style={estilosCompartilhados.botoesAcoesPosts}
              onPress={() => abrirAlertaAcao(1)}
            >
              <Text style={estilosCompartilhados.textoAcoesPosts}>
                Deixar de seguir
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilosCompartilhados.botoesAcoesPosts}
              onPress={() => abrirAlertaAcao(2)}
            >
              <Text style={estilosCompartilhados.textoAcoesPosts}>
                Silenciar
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilosCompartilhados.botoesAcoesPosts}
              onPress={() => abrirAlertaAcao(3)}
            >
              <Text style={estilosCompartilhados.textoAcoesPosts}>
                Silenciar post
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilosCompartilhados.botoesAcoesPosts}
              onPress={() => abrirAlertaAcao(4)}
            >
              <Text style={estilosCompartilhados.textoAcoesPosts}>
                Bloquear
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilosCompartilhados.botoesAcoesPosts}
              onPress={() => {
                fecharMenu();
                navigation.navigate("DenunciarConteudo");
              }}
            >
              <Text style={estilosCompartilhados.textoAcoesPosts}>Denunciar post</Text>
            </TouchableOpacity>
          </View>
        </View>

        <AlertaEscolha
          modo="simnao"
          visivel={alertVisivel}
          linhas={alertLinhas}
          onEscolha={(resposta) => {
            setAlertVisivel(false);
            // ex: if (resposta === "sim") { TODO(api): chamar backend }
          }}
        />
      </Modal>
    </View>
  );
}

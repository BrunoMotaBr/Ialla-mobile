import React, { useState, useEffect, useRef, useCallback } from "react";
import { View, Text, Image, TouchableOpacity, Modal, Pressable, Platform } from "react-native";
import { FontAwesome, MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import estilo from "../../janela/feed/feed.style";
import estilosCompartilhados from "../../estilo/estilosCompartilhados";
import AlertaEscolha from "./AlertaEscolha";

export default function PostCard({
  item,
  menuAbertoId,
  onToggleMenu,         
  onAbrirComentarios,
  onCurtir,
}) {
  const [corBotao, setCorBotao] = useState("#1c1c1c");
  const [menuPos, setMenuPos] = useState({ top: 0 });
  const [visivel, setVisivel] = useState(false);
  const anchorRef = useRef(null);   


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

  return (
    <View style={estilo.post}>
      <AlertaEscolha
        onEscolha={true}
        linhas={[

        ]}
        visivel={visivel}
      />
      <View style={estilo.postHeader}>
        {item?.avatar ? (
          <Image source={{ uri: item.avatar }} style={estilo.postAvatar} />
        ) : (
          <View style={[estilo.postAvatar, { backgroundColor: "#e5e7eb" }]} />
        )}

        <View style={{ flex: 1 }}>
          <Text style={estilo.postAutor}>{item?.autor ?? ""}</Text>
          <Text style={estilo.postTempo}>{item?.tempo ?? ""}</Text>
        </View>

        <View ref={anchorRef} collapsable={false}>
          <TouchableOpacity
            onPress={abrirOuFecharMenu}
            hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
          >
            <MaterialCommunityIcons name="dots-horizontal" size={24} color="black" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ minWidth: "100%", marginLeft: 37 }}>
        {!!item?.imagem && <Image source={{ uri: item.imagem }} style={estilo.postImagem} />}
        {!!item?.texto && <Text style={estilo.postTexto}>{item.texto}</Text>}

        <View style={{ flexDirection: "row", gap: 20 }}>
          <TouchableOpacity style={{ flexDirection: "row", alignItems: "center" }} onPress={curtida}>
            <FontAwesome name="heart-o" size={24} color={corBotao} />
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
              {(item?.comentarios?.length ?? 0)} comentários
            </Text>
          </TouchableOpacity>

          <TouchableOpacity>
            {/* TODO(action): compartilhar post */}
            <MaterialIcons name="share" size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View>

      <Modal visible={menuVisivel} animationType="fade" transparent statusBarTranslucent>
        <View
          style={{
            position: "absolute",
            left: 0, right: 0, top: 0, bottom: 0,
            zIndex: 10000,
          }}
          pointerEvents="box-none"
        >
          <Pressable
            style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }}
            onPress={fecharMenu}
          />

          <View
            style={[
              {
                position: "absolute",
                left: "49%",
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
              },
            ]}
          >
            {/* TODO(ui): ligar ações do menu quando integrar */}
            <TouchableOpacity style={estilosCompartilhados.botoesAcoesPosts} onPress={fecharMenu}>
              <Text style={estilosCompartilhados.textoAcoesPosts}>Deixar de seguir</Text>
            </TouchableOpacity>
            <TouchableOpacity style={estilosCompartilhados.botoesAcoesPosts} onPress={fecharMenu}>
              <Text style={estilosCompartilhados.textoAcoesPosts}>Silenciar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={estilosCompartilhados.botoesAcoesPosts} onPress={fecharMenu}>
              <Text style={estilosCompartilhados.textoAcoesPosts}>Silenciar post</Text>
            </TouchableOpacity>
            <TouchableOpacity style={estilosCompartilhados.botoesAcoesPosts} onPress={fecharMenu}>
              <Text style={estilosCompartilhados.textoAcoesPosts}>Bloquear</Text>
            </TouchableOpacity>
            <TouchableOpacity style={estilosCompartilhados.botoesAcoesPosts} onPress={fecharMenu}>
              <Text style={estilosCompartilhados.textoAcoesPosts}>Denunciar post</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

import React, { useState, useEffect } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { FontAwesome, MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import estilo from "../../janela/feed/feed.style";
import estilosCompartilhados from "../../estilo/estilosCompartilhados";

// REMOVIDO: import da API e useAuth
// import { api } from "../../src/services/api";
// import { useAuth } from "../../context/AuthContext";

export default function PostCard({
  item,
  menuAbertoId,
  onToggleMenu,
  onAbrirComentarios,
  onCurtir,
}) {
  const [corBotao, setCorBotao] = useState("#1c1c1c");

  useEffect(() => {
    setCorBotao(item?._curtiuLocal ? "#FF0000" : "#1c1c1c");
  }, [item?._curtiuLocal]);

  async function curtida() {
    const vaiCurtir = corBotao === "#1c1c1c";
    // Otimista no UI
    setCorBotao(vaiCurtir ? "#FF5555" : "#1c1c1c");
    onCurtir?.(item.uid);

    // TODO(api): sincronizar like/unlike no backend
    // endpoint sugerido: POST /posts/:id/like | /posts/:id/unlike
    // body sugerido: { user_id }
    // Em caso de erro, desfazer otimista:
    // try { ... } catch { setCorBotao(vaiCurtir ? "#1c1c1c" : "#FF5555"); onCurtir?.(item.uid); }
  }

  return (
    <View style={estilo.post}>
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

        <TouchableOpacity onPress={onToggleMenu} hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}>
          <MaterialCommunityIcons name="dots-horizontal" size={24} color="black" />
        </TouchableOpacity>

        {menuAbertoId === item?.uid && (
          <View style={estilo.menuAcoesPost}>
            {/* TODO(ui): ligar ações do menu quando integrar */}
            <TouchableOpacity style={estilosCompartilhados.botoesAcoesPosts}>
              <Text style={estilosCompartilhados.textoAcoesPosts}>Deixar de seguir</Text>
            </TouchableOpacity>
            <TouchableOpacity style={estilosCompartilhados.botoesAcoesPosts}>
              <Text style={estilosCompartilhados.textoAcoesPosts}>Silenciar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={estilosCompartilhados.botoesAcoesPosts}>
              <Text style={estilosCompartilhados.textoAcoesPosts}>Silenciar post</Text>
            </TouchableOpacity>
            <TouchableOpacity style={estilosCompartilhados.botoesAcoesPosts}>
              <Text style={estilosCompartilhados.textoAcoesPosts}>Bloquear</Text>
            </TouchableOpacity>
            <TouchableOpacity style={estilosCompartilhados.botoesAcoesPosts}>
              <Text style={estilosCompartilhados.textoAcoesPosts}>Denunciar post</Text>
            </TouchableOpacity>
          </View>
        )}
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

          <TouchableOpacity style={{ flexDirection: "row", alignItems: "center" }} onPress={onAbrirComentarios}>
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
    </View>
  );
}

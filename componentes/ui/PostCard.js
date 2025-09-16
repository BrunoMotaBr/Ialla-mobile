import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { FontAwesome, MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import estilo from "../../janela/feed/feed.style"; 
import estilosCompartilhados from "../../estilo/estilosCompartilhados"; 

export default function PostCard({
  item,
  menuAbertoId,
  onToggleMenu,
  onAbrirComentarios,
  onCurtir,
}) {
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
            {/* TODO(nav): ações de menu (deixar de seguir, silenciar, bloquear, denunciar) */}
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
          <TouchableOpacity style={{ flexDirection: "row", alignItems: "center" }} onPress={onCurtir}>
            <FontAwesome name="heart-o" size={24} color="#000" />
            <Text style={{ paddingHorizontal: 5 }}>
              {/* TODO(ui): refletir contagem localmente após curtir */}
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
            {/* TODO(compartilhar): ação para compartilhar post */}
            <MaterialIcons name="share" size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

import React, { useState, useMemo, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Pressable,
  TextInput,
  StyleSheet,
  Alert,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import FundoInicial from "../../componentes/FundoInicial";
import { useAuth } from "../../context/AuthContext";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";

export const BASE_URL_SQL = "https://apiiallas.onrender.com";

export default function Carteira({ navigation }) {
  const [saldo, setSaldo] = useState(0);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [metodo, setMetodo] = useState("pix"); // "pix" | "credito"
  const [valorTexto, setValorTexto] = useState("");
  const { usuario } = useAuth();
  const email = usuario?.email;

  const saldoFormatado = useMemo(() => {
    return `R$ ${saldo.toFixed(2).replace(".", ",")}`;
  }, [saldo]);

  // 🔹 Buscar saldo assim que a tela abrir
  useEffect(() => {
    async function buscarSaldoInicial() {
      try {
        if (!email) return;

        const resp = await fetch(
          `${BASE_URL_SQL}/pegarSaldo?email=${encodeURIComponent(email)}`
        );

        if (!resp.ok) {
          console.log("Erro HTTP ao buscar saldo:", resp.status);
          return;
        }

        const dados = await resp.json();
        // dados.saldo vem do backend (0 se não existir carteira)
        const saldoNumero = Number(dados.saldo) || 0;
        setSaldo(saldoNumero);
      } catch (e) {
        console.error("Erro ao buscar saldo inicial:", e);
      }
    }

    buscarSaldoInicial();
  }, [email]);

  function abrirModalAdicionar() {
    setMetodo("pix");
    setValorTexto("");
    setModalVisivel(true);
  }

  function fecharModal() {
    setModalVisivel(false);
  }

  async function confirmarAdicionar() {
    const limpo = valorTexto
      .replace("R", "")
      .replace("$", "")
      .replace(" ", "")
      .replace(",", ".");
    const valorNum = Number(limpo);

    if (!valorTexto || isNaN(valorNum) || valorNum <= 0) {
      Alert.alert("Ialla", "Informe um valor válido para adicionar.");
      return;
    }

    try {
      const resp = await fetch(`${BASE_URL_SQL}/adicionarSaldoCarteira`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email: email, saldo: valorNum }),
      });

      const dados = await resp.json();

      if (resp.ok && dados.resposta) {
        // só atualiza o saldo se a API confirmou
        setSaldo((antigo) => antigo + valorNum);
        Alert.alert(
          "Ialla",
          `Saldo adicionado via ${metodo === "pix" ? "PIX" : "crédito"}!`
        );
      } else {
        console.log("Resposta da API ao adicionar saldo:", dados);
        Alert.alert("Ialla", "Houve um erro ao adicionar o saldo!");
      }
    } catch (e) {
      console.error("Erro ao adicionar saldo:", e);
      Alert.alert("Ialla", "Erro de conexão ao adicionar saldo.");
    }

    fecharModal();
  }

  function abrirMeusCartoes() {
    navigation.navigate("MeusCartoes");
  }

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Método de pagamento" />

      <View style={{ paddingBottom: 48, marginBottom: 165, paddingHorizontal: 20 }}>
        {/* Card de saldo */}
        <View style={estilos.card}>
          <Text style={estilos.cardTitulo}>Saldo disponível:</Text>
          <Text style={estilos.cardSaldo}>{saldoFormatado}</Text>

          <TouchableOpacity style={estilos.botaoAdicionar} onPress={abrirModalAdicionar}>
            <Text style={estilos.botaoAdicionarTxt}>+ Adicionar saldo</Text>
          </TouchableOpacity>
        </View>

        {/* Card Meus cartões */}
        <TouchableOpacity style={[estilos.card, estilos.cardSimples]} onPress={abrirMeusCartoes}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <MaterialCommunityIcons
              name="credit-card-multiple-outline"
              size={24}
              color="#111"
            />
            <Text style={estilos.cardSimplesTxt}>Meus cartões</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Modal de adicionar saldo */}
      <Modal
        visible={modalVisivel}
        animationType="fade"
        transparent
        statusBarTranslucent
      >
        <View style={estilos.modalOverlay}>
          <Pressable style={estilos.modalOverlay} onPress={fecharModal} />

          <View style={estilos.modalConteudo}>
            <Text style={estilos.modalTitulo}>Adicionar saldo</Text>
            <Text style={estilos.modalSub}>
              Escolha o método de pagamento e informe o valor.
            </Text>

            {/* Escolha de método */}
            <View style={estilos.metodosLinha}>
              <TouchableOpacity
                style={[
                  estilos.metodoChip,
                  metodo === "pix" && estilos.metodoChipAtivo,
                ]}
                onPress={() => setMetodo("pix")}
              >
                <Text
                  style={[
                    estilos.metodoChipTxt,
                    metodo === "pix" && estilos.metodoChipTxtAtivo,
                  ]}
                >
                  PIX
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  estilos.metodoChip,
                  metodo === "credito" && estilos.metodoChipAtivo,
                ]}
                onPress={() => setMetodo("credito")}
              >
                <Text
                  style={[
                    estilos.metodoChipTxt,
                    metodo === "credito" && estilos.metodoChipTxtAtivo,
                  ]}
                >
                  Crédito
                </Text>
              </TouchableOpacity>
            </View>

            {/* Campo de valor */}
            <Text style={estilos.label}>Valor a adicionar (R$)</Text>
            <TextInput
              style={estilos.input}
              value={valorTexto}
              onChangeText={setValorTexto}
              placeholder="Ex: 50,00"
              keyboardType="numeric"
            />

            {/* Botões */}
            <View style={estilos.linhaBotoes}>
              <TouchableOpacity style={estilos.btnSec} onPress={fecharModal}>
                <Text style={estilos.btnSecTxt}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={estilos.btnPrim} onPress={confirmarAdicionar}>
                <Text style={estilos.btnPrimTxt}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </FundoInicial>
  );
}

const estilos = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginTop: 16,
  },
  cardTitulo: {
    fontSize: 14,
    color: "#555",
    marginBottom: 4,
  },
  cardSaldo: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111",
    marginBottom: 12,
  },
  botaoAdicionar: {
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#FF8A00",
  },
  botaoAdicionarTxt: {
    color: "#FF8A00",
    fontWeight: "600",
    fontSize: 14,
  },
  cardSimples: {
    justifyContent: "center",
  },
  cardSimplesTxt: {
    fontSize: 16,
    fontWeight: "500",
    color: "#111",
  },

  // Modal
  modalOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalConteudo: {
    width: "88%",
    backgroundColor: "#FFF",
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 16,
  },
  modalTitulo: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
    marginBottom: 4,
  },
  modalSub: {
    fontSize: 13,
    color: "#666",
    marginBottom: 14,
  },
  metodosLinha: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  metodoChip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
  },
  metodoChipAtivo: {
    borderColor: "#FF8A00",
    backgroundColor: "#FFF4E5",
  },
  metodoChipTxt: {
    fontSize: 14,
    color: "#444",
  },
  metodoChipTxtAtivo: {
    color: "#FF8A00",
    fontWeight: "600",
  },
  label: {
    fontSize: 13,
    color: "#444",
    marginBottom: 4,
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    marginBottom: 16,
  },
  linhaBotoes: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 4,
  },
  btnSec: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  btnSecTxt: {
    color: "#555",
    fontSize: 14,
  },
  btnPrim: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#FF8A00",
  },
  btnPrimTxt: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 14,
  },
});

//744396400
//08007487848
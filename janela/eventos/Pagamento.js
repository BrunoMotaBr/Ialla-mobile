// janela/Pagamento.js
import React, { useEffect, useMemo, useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,Image
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useAuth } from "../../context/AuthContext";
import { BASE_URL_SQL } from "./carteira";

function formatarValor(valor) {
  const n = Number(valor) || 0;
  return `R$ ${n.toFixed(2).replace(".", ",")}`;
}

export default function Pagamento() {
  const navigation = useNavigation();
  const route = useRoute();
  const { usuario } = useAuth();

  const { total = 0, idEvento, tituloEvento, itens = [] } = route.params || {};
  const email = usuario?.email;

  const [saldo, setSaldo] = useState(0);
  const [carregandoSaldo, setCarregandoSaldo] = useState(false);
  const [modalSaldoInsuficiente, setModalSaldoInsuficiente] = useState(false);

  useEffect(() => {
    async function buscarSaldo() {
      try {
        if (!email) return;
        setCarregandoSaldo(true);

        const resp = await fetch(
          `${BASE_URL_SQL}/pegarSaldo?email=${encodeURIComponent(email)}`
        );

        if (!resp.ok) {
          console.log("Erro HTTP ao buscar saldo:", resp.status);
          return;
        }

        const dados = await resp.json();
        const saldoNumero = Number(dados.saldo) || 0;
        setSaldo(saldoNumero);
      } catch (e) {
        console.error("Erro ao buscar saldo na tela de pagamento:", e);
      } finally {
        setCarregandoSaldo(false);
      }
    }

    buscarSaldo();
  }, [email]);

  const saldoFormatado = useMemo(() => formatarValor(saldo), [saldo]);
  const totalFormatado = useMemo(() => formatarValor(total), [total]);

  const voltar = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const pagarComSaldo = useCallback(() => {
    if (saldo >= total) {
      navigation.navigate("PagamentoSaldoOk", {
        idEvento,
        tituloEvento,
        total,
        saldoAtual: saldo,
        itens,
      });
    } else {
      setModalSaldoInsuficiente(true);
    }
  }, [saldo, total, navigation, idEvento, tituloEvento, itens]);

  const pagarComCartao = useCallback(() => {
    navigation.navigate("PagamentoCartao", {
      idEvento,
      tituloEvento,
      total,
      itens,
    });
  }, [navigation, idEvento, tituloEvento, total, itens]);

  const pagarComPix = useCallback(() => {
    navigation.navigate("PagamentoPix", {
      idEvento,
      tituloEvento,
      total,
      itens,
    });
  }, [navigation, idEvento, tituloEvento, total, itens]);

  function irParaCarteira() {
    setModalSaldoInsuficiente(false);
    navigation.navigate("Carteira");
  }

  return (
    <View style={estilos.tela}>
      <View style={estilos.cabecalho}>
        <TouchableOpacity onPress={voltar} style={estilos.botaoVoltar}>
          <Feather name="arrow-left" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={estilos.tituloCabecalho}>Pagamento</Text>
        <View style={{ width: 32 }} />
      </View>

      <Text style={estilos.textoTotal}>
        Valor da compra: <Text style={estilos.textoTotalValor}>{totalFormatado}</Text>
      </Text>

      <TouchableOpacity style={estilos.cardOpcao} onPress={pagarComSaldo}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View style={estilos.bolinhaSaldo} />
          <View>
            <Text style={estilos.cardTituloLinha}>
              {carregandoSaldo ? "Carregando saldo..." : saldoFormatado}
            </Text>
            <Text style={estilos.cardSubtitulo}>Saldo disponível</Text>
          </View>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={estilos.cardOpcao} onPress={pagarComCartao}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View style={estilos.iconeCartao}>
            <View style={[estilos.bolinhaBand, { marginRight: -6 }]} />
            <View style={estilos.bolinhaBand} />
          </View>
          <Text style={estilos.cardTituloLinha}>Santander **** 1111</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={estilos.cardOpcao} onPress={pagarComPix}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View style={estilos.iconePix}>
            <Image style={{width: 30, height: 30}} source={require("../../assets/icons/icons8-pix.svg")} />
          </View>
          <Text style={estilos.cardTituloLinha}>Pix</Text>
        </View>
      </TouchableOpacity>

      <Modal
        transparent
        visible={modalSaldoInsuficiente}
        animationType="fade"
        statusBarTranslucent
      >
        <View style={estilos.modalOverlay}>
          <Pressable
            style={estilos.modalOverlay}
            onPress={() => setModalSaldoInsuficiente(false)}
          />

          <View style={estilos.modalConteudo}>
            <Text style={estilos.modalTitulo}>Saldo insuficiente</Text>
            <Text style={estilos.modalTexto}>
              O seu saldo atual não cobre o valor dessa compra ({totalFormatado}).{"\n"}
              Deseja recarregar agora?
            </Text>

            <View style={estilos.modalLinhaBotoes}>
              <TouchableOpacity
                style={estilos.btnModalSec}
                onPress={() => setModalSaldoInsuficiente(false)}
              >
                <Text style={estilos.btnModalSecTxt}>Agora não</Text>
              </TouchableOpacity>

              <LinearGradient
                colors={["#FF7A00", "#FFD400"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={estilos.btnModalPrim}
              >
                <TouchableOpacity
                  style={estilos.btnModalPrimToque}
                  onPress={irParaCarteira}
                  activeOpacity={0.9}
                >
                  <Text style={estilos.btnModalPrimTxt}>Sim</Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  botaoVoltar: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  tituloCabecalho: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "600",
    color: "#111",
  },
  textoTotal: {
    fontSize: 14,
    color: "#555",
    marginBottom: 12,
  },
  textoTotalValor: {
    fontWeight: "600",
    color: "#111",
  },
  cardOpcao: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
  },
  cardTituloLinha: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111",
  },
  cardSubtitulo: {
    fontSize: 12,
    color: "#777",
    marginTop: 2,
  },
  bolinhaSaldo: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#FF7A00",
  },
  iconeCartao: {
    width: 32,
    height: 22,
    borderRadius: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  bolinhaBand: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#FF7A00",
    opacity: 0.9,
  },
  iconePix: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    alignItems: "center",
    justifyContent: "center",
  },
  quadradoPix: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#00A7C0",
    transform: [{ rotate: "45deg" }],
  },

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
    width: "84%",
    backgroundColor: "#FFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
  modalTitulo: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
    marginBottom: 8,
  },
  modalTexto: {
    fontSize: 13,
    color: "#444",
    marginBottom: 16,
  },
  modalLinhaBotoes: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  btnModalSec: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  btnModalSecTxt: {
    color: "#555",
    fontSize: 14,
  },
  btnModalPrim: {
    borderRadius: 999,
    overflow: "hidden",
  },
  btnModalPrimToque: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    alignItems: "center",
  },
  btnModalPrimTxt: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 14,
  },
});

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import FundoInicial from "../../componentes/FundoInicial";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import BotaoGrande from "../../componentes/ui/BotaoGrande";

export default function cadNovoCartao({ navigation }) {
  const [tipo, setTipo] = useState("credito"); // "credito" | "debito"
  const [numero, setNumero] = useState("");
  const [nome, setNome] = useState("");
  const [mes, setMes] = useState("");
  const [ano, setAno] = useState("");
  const [cvv, setCvv] = useState("");
  const [carregando, setCarregando] = useState(false);

  function validar() {
    if (!numero.trim() || numero.replace(/\s/g, "").length < 13) {
      Alert.alert("Ialla", "Informe um número de cartão válido.");
      return false;
    }
    if (!nome.trim()) {
      Alert.alert("Ialla", "Informe o nome do titular.");
      return false;
    }
    if (!mes || !ano) {
      Alert.alert("Ialla", "Informe a data de expiração (mês e ano).");
      return false;
    }
    if (!cvv || cvv.length < 3) {
      Alert.alert("Ialla", "Informe um CVV válido.");
      return false;
    }
    return true;
  }

  async function cadastrar() {
    if (!validar()) {return;}

    try {
      setCarregando(true);
      // TODO(api): enviar cartão para backend / provedor de pagamento
      // await api.cadastrarCartao({ tipo, numero, nome, mes, ano, cvv });
      Alert.alert("Ialla", "Cartão cadastrado com sucesso!");
      navigation.goBack(); // volta para "Meus cartões"
    } catch (e) {
      Alert.alert(
        "Ialla",
        "Não foi possível cadastrar o cartão. Tente novamente."
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Cadastrar cartão" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={estilos.container}>
          {/* Ícone grande de cartão */}
          <View style={estilos.areaImagem}>
            <MaterialCommunityIcons
              name="credit-card-multiple-outline"
              size={120}
              color="#111"
            />
          </View>

          {/* Tipo de cartão */}
          <View style={estilos.linhaRadios}>
            <TouchableOpacity
              style={estilos.radioRow}
              onPress={() => setTipo("credito")}
            >
              <View
                style={[
                  estilos.radio,
                  tipo === "credito" && estilos.radioAtivo,
                ]}
              />
              <Text style={estilos.radioLabel}>Crédito</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilos.radioRow}
              onPress={() => setTipo("debito")}
            >
              <View
                style={[
                  estilos.radio,
                  tipo === "debito" && estilos.radioAtivo,
                ]}
              />
              <Text style={estilos.radioLabel}>Débito</Text>
            </TouchableOpacity>
          </View>

          {/* Número do cartão */}
          <Text style={estilos.label}>Número do cartão</Text>
          <TextInput
            style={estilos.input}
            value={numero}
            onChangeText={setNumero}
            keyboardType="number-pad"
            placeholder="0000 0000 0000 0000"
          />

          {/* Nome do titular */}
          <Text style={estilos.label}>Nome do titular</Text>
          <TextInput
            style={estilos.input}
            value={nome}
            onChangeText={setNome}
            autoCapitalize="words"
            placeholder="Como está no cartão"
          />

          {/* Linha: validade + CVV */}
          <View style={estilos.linhaValidade}>
            <View style={{ flex: 1 }}>
              <Text style={estilos.label}>Data de expiração</Text>
              <View style={estilos.row}>
                <TextInput
                  style={[estilos.input, estilos.inputPequeno]}
                  value={mes}
                  onChangeText={setMes}
                  keyboardType="number-pad"
                  maxLength={2}
                  placeholder="Mês"
                />
                <TextInput
                  style={[estilos.input, estilos.inputPequeno]}
                  value={ano}
                  onChangeText={setAno}
                  keyboardType="number-pad"
                  maxLength={4}
                  placeholder="Ano"
                />
              </View>
            </View>

            <View style={{ width: 80, marginLeft: 8 }}>
              <Text style={estilos.label}>CVV</Text>
              <TextInput
                style={estilos.input}
                value={cvv}
                onChangeText={setCvv}
                keyboardType="number-pad"
                maxLength={4}
                placeholder="000"
                secureTextEntry
              />
            </View>
          </View>

          {/* Botão cadastrar */}
          <View style={{ marginTop: 16 }}>
            <BotaoGrande
              titulo={
                carregando ? (
                  <Text style={{ color: "#FFF" }}>Carregando...</Text>
                ) : (
                  <Text style={{ color: "#FFF" }}>Cadastrar</Text>
                )
              }
              onPress={cadastrar}
              disabled={carregando}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </FundoInicial>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  areaImagem: {
    alignItems: "center",
    marginTop: 12,
    marginBottom: 18,
  },
  linhaRadios: {
    flexDirection: "row",
    gap: 24,
    marginBottom: 16,
  },
  radioRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  radio: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#999",
  },
  radioAtivo: {
    borderColor: "#FF8A00",
    backgroundColor: "#FF8A00",
  },
  radioLabel: {
    fontSize: 14,
    color: "#333",
  },
  label: {
    fontSize: 13,
    color: "#444",
    marginBottom: 4,
    marginTop: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    backgroundColor: "#FFF",
  },
  linhaValidade: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: 4,
  },
  row: {
    flexDirection: "row",
    gap: 8,
  },
  inputPequeno: {
    flex: 1,
  },
});

// src/janela/conta/DadosPessoais.js
import React, { useState } from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons"; // ✅ ícones nativos
import FundoInicial from "../../componentes/FundoInicial";
import CabecalhoComSeta from "../../componentes/ui/cabecalhoTituloComSeta";
import { EntradaTexto } from "../../componentes/ui/entradaDeTextoLoginCad";

const DadosPessoais = ({ navigation }) => {
  // estados (TODO: carregar da API)
  const [emailAtual, setEmailAtual] = useState("");
  const [dtNascimento, setDtNascimento] = useState("");
  const [genero, setGenero] = useState("");

  return (
    <FundoInicial alturaTopo={170} raio={56}>
      <CabecalhoComSeta titulo="Dados pessoais" />

      <View style={{marginBottom: 470}}>
        <View style={estilo.linha}>
          <EntradaTexto
            rotulo="E-mail"
            valor={emailAtual}
            aoMudarTexto={setEmailAtual}
            disabled={true}
            estiloContainer={{ flex: 1 }}
          />
          <TouchableOpacity
            style={estilo.botao}
            onPress={() => navigation.navigate("AltEmail")}
            accessibilityRole="button"
            accessibilityLabel="Editar e-mail"
          >
            <Feather name="edit-2" size={18} color="#1c1c1c" />
          </TouchableOpacity>
        </View>

        <View style={estilo.linha}>
          <EntradaTexto
            rotulo="Data de nascimento"
            valor={dtNascimento}
            aoMudarTexto={setDtNascimento}
            disabled={true}
            estiloContainer={{ flex: 1 }}
          />
          <TouchableOpacity
            style={estilo.botao}
            onPress={() => navigation.navigate("AltDataNascimento")}
            accessibilityRole="button"
            accessibilityLabel="Editar data de nascimento"
          >
            <Feather name="calendar" size={18} color="#1c1c1c" />
          </TouchableOpacity>
        </View>

        <View style={estilo.linha}>
          <EntradaTexto
            rotulo="Gênero"
            valor={genero}
            aoMudarTexto={setGenero}
            disabled={true}
            estiloContainer={{ flex: 1 }}
          />
          <TouchableOpacity
            style={estilo.botao}
            onPress={() => navigation.navigate("AltGenero")}
            accessibilityRole="button"
            accessibilityLabel="Editar gênero"
          >
            <Feather name="chevron-right" size={18} color="#1c1c1c" />
          </TouchableOpacity>
        </View>
      </View>
    </FundoInicial>
  );
};

const estilo = StyleSheet.create({
  linha: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
  },
  botao: {
    borderColor: "#CCCCCC",
    borderRadius: 8,
    borderWidth: 1,
    padding: 14,
    marginTop: 22,
  },
});

export default DadosPessoais;

// src/componentes/FiltroEventosModal.js
import React, { useMemo, useState } from "react";
import { Modal, View, Text, TextInput, Pressable, ScrollView } from "react-native";
import Slider from "@react-native-community/slider";
import estilo from "./filtroEventos.style";

const TODAS_CATEGORIAS = [
  "Shows e festivais","Teatro e arte","Negócios e networking","Esportes",
  "Educação e palestras","Gastronomia","Eventos infantis e família",
  "Tecnologia","Gospel",
];

function Chip({ texto, ativo, onPress }) {
  return (
    <Pressable onPress={onPress} style={[estilo.chip, ativo && estilo.chipAtivo]}>
      <Text style={[estilo.chipTxt, ativo && estilo.chipTxtAtivo]} numberOfLines={1}>
        {texto}
      </Text>
    </Pressable>
  );
}

export default function FiltroEventosModal({ visivel, valoresIniciais, onFechar, onAplicar }) {
  const [categorias, setCategorias] = useState(valoresIniciais?.categorias || []);
  const [distanciaKm, setDistanciaKm] = useState(valoresIniciais?.distanciaKm ?? 20);
  const [precoMin, setPrecoMin] = useState(valoresIniciais?.precoMin ?? "");
  const [precoMax, setPrecoMax] = useState(valoresIniciais?.precoMax ?? "");
  const [dataDe, setDataDe] = useState(valoresIniciais?.dataDe ?? "");
  const [dataAte, setDataAte] = useState(valoresIniciais?.dataAte ?? "");
  const [turno, setTurno] = useState(valoresIniciais?.turno || []);           // ["manha","tarde","noite"]
  const [modalidade, setModalidade] = useState(valoresIniciais?.modalidade || []); // ["presencial","online","hibrido"]

  const toggle = (lista, setLista, valor) => {
    setLista(lista.includes(valor) ? lista.filter(v => v !== valor) : [...lista, valor]);
  };

  const podeAplicar = useMemo(() => true, []);

  return (
    <Modal visible={visivel} transparent animationType="slide" onRequestClose={onFechar}>
      <View style={estilo.backdrop}>
        <View style={estilo.sheet}>
          <View style={estilo.header}>
            <Text style={estilo.titulo}>Filtros</Text>
            <Pressable onPress={onFechar} style={estilo.btFechar}>
              <Text style={estilo.btFecharTxt}>✕</Text>
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={estilo.conteudo} showsVerticalScrollIndicator={false}>
            <Text style={estilo.label}>Categoria</Text>
            <View style={estilo.linhaChips}>
              {TODAS_CATEGORIAS.map((c) => (
                <Chip key={c} texto={c} ativo={categorias.includes(c)} onPress={() => toggle(categorias, setCategorias, c)} />
              ))}
            </View>

            <Text style={estilo.label}>Distância máxima (km)</Text>
            <View style={estilo.sliderLinha}>
              <Slider
                minimumValue={1}
                maximumValue={50}
                step={1}
                value={distanciaKm}
                onValueChange={(v) => setDistanciaKm(v)}
                style={{ flex: 1 }}
              />
              <Text style={estilo.sliderValor}>{distanciaKm} km</Text>
            </View>

            <Text style={estilo.label}>Preço</Text>
            <View style={estilo.row2}>
              <View style={estilo.campo}>
                <Text style={estilo.prefix}>De R$</Text>
                <TextInput
                  keyboardType="numeric"
                  placeholder="0"
                  placeholderTextColor="#9E9E9E"
                  value={precoMin}
                  onChangeText={setPrecoMin}
                  style={estilo.input}
                />
              </View>
              <View style={estilo.campo}>
                <Text style={estilo.prefix}>até R$</Text>
                <TextInput
                  keyboardType="numeric"
                  placeholder="0"
                  placeholderTextColor="#9E9E9E"
                  value={precoMax}
                  onChangeText={setPrecoMax}
                  style={estilo.input}
                />
              </View>
            </View>

            <Text style={estilo.label}>Data</Text>
            <View style={estilo.row2}>
              <TextInput
                placeholder="De  DD/MM/AAAA"
                placeholderTextColor="#9E9E9E"
                value={dataDe}
                onChangeText={setDataDe}
                style={estilo.inputFull}
              />
              <TextInput
                placeholder="até  DD/MM/AAAA"
                placeholderTextColor="#9E9E9E"
                value={dataAte}
                onChangeText={setDataAte}
                style={estilo.inputFull}
              />
            </View>

            <Text style={estilo.label}>Horário</Text>
            <View style={estilo.linhaChips}>
              <Chip texto="Manhã" ativo={turno.includes("manha")} onPress={() => toggle(turno, setTurno, "manha")} />
              <Chip texto="Tarde" ativo={turno.includes("tarde")} onPress={() => toggle(turno, setTurno, "tarde")} />
              <Chip texto="Noite" ativo={turno.includes("noite")} onPress={() => toggle(turno, setTurno, "noite")} />
            </View>

            <Text style={estilo.label}>Modalidade</Text>
            <View style={estilo.linhaChips}>
              <Chip texto="Presencial" ativo={modalidade.includes("presencial")} onPress={() => toggle(modalidade, setModalidade, "presencial")} />
              <Chip texto="Online" ativo={modalidade.includes("online")} onPress={() => toggle(modalidade, setModalidade, "online")} />
              <Chip texto="Híbrido" ativo={modalidade.includes("hibrido")} onPress={() => toggle(modalidade, setModalidade, "hibrido")} />
            </View>
          </ScrollView>

          <View style={estilo.footer}>
            <Pressable style={estilo.btLimpar} onPress={() => {
              setCategorias([]); setDistanciaKm(20); setPrecoMin(""); setPrecoMax("");
              setDataDe(""); setDataAte(""); setTurno([]); setModalidade([]);
            }}>
              <Text style={estilo.btLimparTxt}>Limpar</Text>
            </Pressable>

            <Pressable
              disabled={!podeAplicar}
              style={[estilo.btFiltrar]}
              onPress={() => onAplicar({ categorias, distanciaKm, precoMin, precoMax, dataDe, dataAte, turno, modalidade })}
            >
              <Text style={estilo.btFiltrarTxt}>Filtrar</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

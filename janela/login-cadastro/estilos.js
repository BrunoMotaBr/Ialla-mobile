import {Text, View, Alert, Image, Pressable, StyleSheet} from 'react-native';
import { useState, useMemo } from 'react';
import BotaoGrande from "../../componentes/ui/BotaoGrande";
import { api } from "../../src/services/api";
import FundoInicial from '../../componentes/FundoInicial';
import estilo from './login.style';

const DADOS_CATEGORIAS = [
  { id: "shows", nome: "Shows e festivais", imagem: { uri: "https://via.placeholder.com/80" } },
  { id: "arte", nome: "Teatro e arte", imagem: { uri: "https://via.placeholder.com/80" } },
  { id: "negocios", nome: "Negócios e networking", imagem: { uri: "https://via.placeholder.com/80" } },
  { id: "esportes", nome: "Esportes", imagem: { uri: "https://via.placeholder.com/80" } },
  { id: "educacao", nome: "Educação e palestras", imagem: { uri: "https://via.placeholder.com/80" } },
  { id: "gastronomia", nome: "Gastronomia", imagem: { uri: "https://via.placeholder.com/80" } },
  { id: "infantil", nome: "Eventos infantis e família", imagem: { uri: "https://via.placeholder.com/80" } },
  { id: "tecnologia", nome: "Tecnologia", imagem: { uri: "https://via.placeholder.com/80" } },
  { id: "gospel", nome: "Gospel", imagem: { uri: "https://via.placeholder.com/80" } },
];

const MIN_SELECOES = 3;
const MAX_SELECOES = 5;
const TAM_BOLA = 92;

const Estilos = ({ navigation, route }) => {
  const [selecionadas, setSelecionadas] = useState([]);
  const usuarioId = route?.params?.usuarioId;
  const alternarSelecao = (id) => {
    setSelecionadas((ant) =>
      ant.includes(id)
        ? ant.filter((x) => x !== id)
        : ant.length < MAX_SELECOES
          ? [...ant, id]
          : ant
    );
  };

  const podeContinuar = selecionadas.length >= MIN_SELECOES;

  const itensSelecionados = useMemo(
    () => DADOS_CATEGORIAS.filter((c) => selecionadas.includes(c.id)),
    [selecionadas]
  );


  const aoConfirmar = async () => {
    try {
      const estilos = podeContinuar ? selecionadas : [];

      const userIdParam =
        typeof usuarioId === "string"
          ? usuarioId
          : usuarioId?.id || usuarioId?._id || usuarioId?.$oid;

      if (userIdParam) {
        await api.put(`/usuarios/${userIdParam}/estilos`, { estilos });
      }

      navigation.navigate("Menu");
    } catch (erro) {
      console.log("Salvar estilos ERRO:", erro?.response?.data || erro?.message);
      Alert.alert("Erro ao salvar preferências", erro?.response?.data?.erro || erro.message);
    }
  };

  return (
    <FundoInicial alturaTopo={200} raio={56}>
      <Text style={{color: "#fff", textAlign: 'center', top: 50, fontWeight: '600', fontSize: 24}}>IALLA</Text>
      <View style={estilo.viewInferior4}>
        <Text style={s.textoInstrucao}>
          Escolha de {MIN_SELECOES} a {MAX_SELECOES} categorias de eventos
          que mais combinam com você.
        </Text>

        <View style={s.grade}>
          {DADOS_CATEGORIAS.map((item) => {
            const ativa = selecionadas.includes(item.id);
            return (
              <Pressable key={item.id} style={s.celula} onPress={() => alternarSelecao(item.id)}>
                <View style={[s.bola, ativa && s.bolaAtiva]}>
                  <Image source={item.imagem} style={s.imagem} />
                  {ativa && (
                    <View style={s.selo}>
                      <Text style={s.seloTexto}>✓</Text>
                    </View>
                  )}
                </View>
                <Text style={s.rotulo} numberOfLines={2}>{item.nome}</Text>
              </Pressable>
            );
          })}
        </View>
        <View style={{marginBottom: 100}}>
          <BotaoGrande
            onPress={aoConfirmar}
            titulo={
              podeContinuar
                ? `Continuar (${selecionadas.length}/${MAX_SELECOES})`
                : `Pular`
            }
          />
        </View>
      </View>
    </FundoInicial>
  );
};

const s = StyleSheet.create({
  textoInstrucao: {
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
    paddingHorizontal: 40,
    marginBottom: 10,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 4,
    minHeight: 30,
  },
  ajuda: {
    color: '#757575',
    fontSize: 12,
  },
  chip: {
    backgroundColor: '#111',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  chipTexto: {
    color: '#fff',
    fontSize: 12,
  },
  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 8,
    
  },
  celula: {
    width: '32%',
    alignItems: 'center',
    marginBottom: 18,
  },
  bola: {
    width: TAM_BOLA,
    height: TAM_BOLA,
    borderRadius: TAM_BOLA / 2,
    backgroundColor: '#e5e5e5',
    borderWidth: 2,
    borderColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  bolaAtiva: {
    borderColor: '#111',
  },
  imagem: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  selo: {
    position: 'absolute',
    right: 11,
    bottom: 7,
    backgroundColor: '#111',
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seloTexto: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  rotulo: {
    marginTop: 8,
    textAlign: 'center',
    fontSize: 12,
  },
  botaoDesabilitado: {
    backgroundColor: '#bdbdbd',
  },
  botaoPular: {
    marginTop: 10,
    marginBottom: 60,
    backgroundColor: '#333',
  },
});

export default Estilos;

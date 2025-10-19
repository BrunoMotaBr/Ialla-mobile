import React from "react";
import { View, ActivityIndicator, StyleSheet, Pressable } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

export default function MapaMini({ coords, titulo, local, onPress }) {
  // Contêiner com bordas e overflow hidden (MÁSCARA)
  return (
    <View style={styles.caixa}>
      {!coords ? (
        <View style={styles.loadingArea}>
          <ActivityIndicator />
        </View>
      ) : (
        <>
          <MapView
            provider={PROVIDER_GOOGLE}       // se der problema, remova esta linha para usar o provider padrão
            style={StyleSheet.absoluteFillObject} // preenche todo o contêiner
            initialRegion={{
              latitude: coords.latitude,
              longitude: coords.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            // Se o ScrollView “brigar” com o mapa, você pode desativar alguns gestos:
            // scrollEnabled={false}
            // zoomEnabled={true}
            // rotateEnabled={false}
            // pitchEnabled={false}
          >
            <Marker coordinate={coords} title={titulo} description={local} />
          </MapView>

          {/* Camada clicável por cima (opcional) para abrir o app de mapas */}
          {onPress && <Pressable style={StyleSheet.absoluteFillObject} onPress={onPress} />}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  caixa: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",         // IMPORTANTE no Android para “mascarar” o MapView
    backgroundColor: "#e9ecef", // evita flicker enquanto carrega
  },
  loadingArea: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
});

import React from "react";
import { Image, StyleSheet, View } from 'react-native';

export default function Logo () {
    return(
       <Image style={estilo.imagemLogo} source={require('../../assets/icon.png')}/>
    )
}

export function LogoPequena () {
    return(
        <View style={estilo.containerLogoPequena}>
            <Image style={estilo.imagemLogoPequena} source={require('../../assets/logoPequena.png')}/>
        </View>
    )
}

const estilo = StyleSheet.create({
    imagemLogo:{
            width: 150,
            height: 150,
            borderRadius: 90
        },
    containerLogoPequena:{
        justifyContent:'center',
        alignItems: 'center'
    },
    imagemLogoPequena:{
        width: 88,
        height: 42,
        marginTop: 40,
        marginBottom: 20
    }
})
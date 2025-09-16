import React from "react";
import { Image, StyleSheet } from 'react-native';

export default function Logo () {
    return(
       <Image style={estilo.imagemLogo} source={require('../../assets/icon.png')}/>
    )
}

const estilo = StyleSheet.create({
    imagemLogo:{
            width: 150,
            height: 150,
            borderRadius: 90
        },
})
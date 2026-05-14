import React from "react";

import { View, Text, StyleSheet } from 'react-native';

import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../types/navigations";



type Props = NativeStackScreenProps<RootStackParamList, 'OngDetalhes'>;



export default function Detalhes({ route }: Props) {

    const { nomeOng } = route.params;



    return (

        <View style={styles.container}>

            <Text style={styles.text}>Você está vendo os detalhes de : {nomeOng}</Text>

        </View>

    );

}



const styles = StyleSheet.create({

    container: {

        flex: 1,

        justifyContent: 'center',

        alignItems: 'center'

    },

    text: {

        fontSize: 18

    }

})


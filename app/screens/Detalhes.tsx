import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Button, KeyboardAvoidingView, Platform, StatusBar } from 'react-native';
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigations";

type Props = NativeStackScreenProps<RootStackParamList, 'OngDetalhes'>;

type Detalhes = {
    id: string;
    nome: string;
    causa: string;
    fundacao: string;
    cidade: string;
    cor: string;
    emoji: string;
};

const ONGS_DETALHES: Detalhes[] = [
    { id: '1', nome: 'Patas Amigas', causa: 'Proteção Animal', fundacao: '2015', cidade: 'Curitiba, PR', cor: '#E3F2FD', emoji: '🐾' },
    { id: '2', nome: 'Mente Sã', causa: 'Saúde Mental', fundacao: '2018', cidade: 'Rio de Janeiro, RJ', cor: '#F3E5F5', emoji: '🧠' },
    { id: '3', nome: 'EcoHorizonte', causa: 'Reflorestamento', fundacao: '2010', cidade: 'Manaus, AM', cor: '#E8F5E9', emoji: '🌳' },
    { id: '4', nome: 'Prato Cheio', causa: 'Combate à Fome', fundacao: '2020', cidade: 'Salvador, BA', cor: '#FFF3E0', emoji: '🍲' },
    {
        id: '5', nome: 'Código do Futuro', causa: 'Educação Tecnológica', fundacao: '2022', cidade: 'Recife, PE', cor: '#E0F7FA', emoji: '💻'
    },
];

export default function Detalhes({ route, navigation }: Props) {
    const { ongId, nomeOng } = route.params;

    const ongInfo = ONGS_DETALHES.find(ong => ong.id === ongId);

    return (


        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.root}
        >
            { }
            <StatusBar barStyle="dark-content" backgroundColor="#FDF6EE" />
            { }
            <View style={styles.blob1} />
            <View style={styles.blob2} />
            { }


            <View style={styles.modalBody}>
                <View style={[styles.modalContent, { borderTopColor: ongInfo?.cor || '#fff', borderTopWidth: 8 }]}>

                    <View style={styles.headerRow}>
                        <Text style={styles.emoji}>{ongInfo?.emoji}</Text>
                        <Text style={styles.title}>{nomeOng}</Text>
                    </View>

                    <Text style={styles.desc}>
                        📌 <Text style={{ fontWeight: 'bold' }}>Causa:</Text> {ongInfo?.causa}
                    </Text>
                    <Text style={styles.desc}>
                        📍 <Text style={{ fontWeight: 'bold' }}>Cidade:</Text> {ongInfo?.cidade}
                    </Text>
                    <Text style={styles.desc}>
                        📅 <Text style={{ fontWeight: 'bold' }}>Fundação:</Text> {ongInfo?.fundacao}
                    </Text>

                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.closeButtonText}>Fechar Detalhes</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#ecf3ea',
    },

    blob1: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: '#a3f984',
        opacity: 0.25,
        top: -80,
        right: -80,
    },

    blob2: {
        position: 'absolute',
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: '#76d255',
        opacity: 0.2,
        bottom: 80,
        left: -60,
    },

    modalBody: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        padding: 24
    },
    modalContent: {
        backgroundColor: '#fff',
        padding: 24,
        borderRadius: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 10,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    emoji: {
        fontSize: 32,
        marginRight: 12,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#3D2314',
        flex: 1,
    },
    desc: {
        fontSize: 16,
        color: '#5A3A2A',
        marginBottom: 12,
    },
    closeButton: {
        backgroundColor: '#3D2314',
        paddingVertical: 14,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 20,
    },
    closeButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    }
});


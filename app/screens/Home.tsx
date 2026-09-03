import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Animated,
  StatusBar,
  Alert,
  Platform,
} from 'react-native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TabParamList, RootStackParamList } from '../types/navigations';
import { Accelerometer } from 'expo-sensors';
import NetInfo from '@react-native-community/netinfo';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Explorar'>,
  NativeStackScreenProps<RootStackParamList>
>;

type Ong = {
  id: string;
  nome: string;
  causa: string;
  fundacao: string;
  cidade: string;
  cor: string;
  emoji: string;
};

const ONGS_DATA: Ong[] = [
  { id: '1', nome: 'Patas Amigas', causa: 'Proteção Animal', fundacao: '2015', cidade: 'Curitiba, PR', cor: '#E3F2FD', emoji: '🐾' },
  { id: '2', nome: 'Mente Sã', causa: 'Saúde Mental', fundacao: '2018', cidade: 'Rio de Janeiro, RJ', cor: '#F3E5F5', emoji: '🧠' },
  { id: '3', nome: 'EcoHorizonte', causa: 'Reflorestamento', fundacao: '2010', cidade: 'Manaus, AM', cor: '#E8F5E9', emoji: '🌳' },
  { id: '4', nome: 'Prato Cheio', causa: 'Combate à Fome', fundacao: '2020', cidade: 'Salvador, BA', cor: '#FFF3E0', emoji: '🍲' },
  { id: '5', nome: 'Código do Futuro', causa: 'Educação Tecnológica', fundacao: '2022', cidade: 'Recife, PE', cor: '#E0F7FA', emoji: '💻' },
];

export default function Home({ route, navigation }: Props) {
  const usuario = route.params?.usuario || 'Visitante';
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [isConnected, setIsConnected] = useState<boolean | null>(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected && state.isInternetReachable !== false);
    });

    return unsubscribe;
  }, []);

  // 🔄 REQUISITO 2: Shake to Refresh no Dashboard
  useEffect(() => {
    if (Platform.OS === 'web') return;

    Accelerometer.setUpdateInterval(100);

    const subscription = Accelerometer.addListener(({ x, y, z }) => {
      const totalForce = Math.abs(x) + Math.abs(y) + Math.abs(z);
      if (totalForce > 3.5) {
        // Alerta que simula sincronização com o servidor
        Alert.alert(
          '🔄 Sincronizando...',
          'Buscando por novas doações e causas sociais no servidor!'
        );
      }
    });

    return () => subscription.remove();
  }, []);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const renderOngItem = ({ item }: { item: Ong }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: item.cor }]}
      activeOpacity={0.8}
      onPress={() =>
        navigation.navigate('OngDetalhes', {
          ongId: item.id,
          nomeOng: item.nome,
        })
      }
    >
      <View style={styles.cardEmoji}>
        <Text style={styles.emojiText}>{item.emoji}</Text>
      </View>

      <View style={styles.cardInfo}>
        <Text style={styles.ongNome}>{item.nome}</Text>
        <Text style={styles.ongDetails}>
          {item.causa} • {item.fundacao}
        </Text>
        <Text style={styles.ongCity}>📍 {item.cidade}</Text>
      </View>

      <View style={styles.arrowBtn}>
        <Text style={styles.arrowText}>→</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
        <FlatList
          data={ONGS_DATA}
          keyExtractor={(item) => item.id}
          renderItem={renderOngItem}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.welcome}>Olá, {usuario}! 👋</Text>
              <Text style={styles.title}>
                Ajude o próximo e aumente seu bem-estar
              </Text>
              <View style={styles.networkStatus}>
                <View
                  style={[
                    styles.networkDot,
                    isConnected === true
                      ? styles.networkOnline
                      : isConnected === false
                        ? styles.networkOffline
                        : styles.networkChecking,
                  ]}
                />
                <Text style={styles.networkText}>
                  {isConnected === null
                    ? 'Verificando conexão...'
                    : isConnected
                      ? 'Online'
                      : 'Offline'}
                </Text>
              </View>
              <Text style={styles.hintText}>
                📳 Dica: Chacoalhe o celular para sincronizar!
              </Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf3ea',
  },
  listContent: {
    padding: 24,
    paddingTop: 60,
  },
  header: {
    marginBottom: 24,
  },
  welcome: {
    fontSize: 16,
    color: '#3D2314',
    fontWeight: '500',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#3D2314',
    marginTop: 4,
  },
  hintText: {
    fontSize: 12,
    color: '#439245',
    marginTop: 8,
    fontWeight: '600',
  },
  networkStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  networkDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    marginRight: 7,
  },
  networkOnline: {
    backgroundColor: '#439245',
  },
  networkOffline: {
    backgroundColor: '#C0392B',
  },
  networkChecking: {
    backgroundColor: '#B38B35',
  },
  networkText: {
    fontSize: 13,
    color: '#5A3A2A',
    fontWeight: '700',
  },
  card: {
    flexDirection: 'row',
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#3D2314',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardEmoji: {
    width: 70,
    height: 70,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emojiText: {
    fontSize: 35,
  },
  cardInfo: {
    flex: 1,
    marginLeft: 16,
  },
  ongNome: {
    fontSize: 20,
    fontWeight: '800',
    color: '#3D2314',
  },
  ongDetails: {
    fontSize: 14,
    color: '#5A3A2A',
    marginTop: 2,
  },
  ongCity: {
    fontSize: 12,
    color: '#9A7A6A',
    marginTop: 6,
  },
  arrowBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3D2314',
  },
});
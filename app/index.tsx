import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ong, OngContext, RootStackParamList, TabParamList } from './types/navigations';

import Login from './screens/Login';
import Home from './screens/Home';
import Perfil from './screens/Perfil';
import Detalhes from './screens/Detalhes';
import Cadastro from './screens/Cadastro';

const initialOngs: Ong[] = [
  { id: '1', nome: 'Patas Amigas', causa: 'Proteção Animal', objetivo: 'Promover o cuidado e a adoção responsável de animais.', fundacao: '2015', cidade: 'Curitiba, PR', cor: '#E3F2FD', emoji: '🐾' },
  { id: '2', nome: 'Mente Sã', causa: 'Saúde Mental', objetivo: 'Oferecer acolhimento e apoio para a saúde mental.', fundacao: '2018', cidade: 'Rio de Janeiro, RJ', cor: '#F3E5F5', emoji: '🧠' },
  { id: '3', nome: 'EcoHorizonte', causa: 'Reflorestamento', objetivo: 'Recuperar áreas verdes e proteger a biodiversidade.', fundacao: '2010', cidade: 'Manaus, AM', cor: '#E8F5E9', emoji: '🌳' },
  { id: '4', nome: 'Prato Cheio', causa: 'Combate à Fome', objetivo: 'Levar alimentação de qualidade a quem precisa.', fundacao: '2020', cidade: 'Salvador, BA', cor: '#FFF3E0', emoji: '🍲' },
  { id: '5', nome: 'Código do Futuro', causa: 'Educação Tecnológica', objetivo: 'Ampliar o acesso de jovens à tecnologia.', fundacao: '2022', cidade: 'Recife, PE', cor: '#E0F7FA', emoji: '💻' },
];

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function TabIcon({ emoji, label, focused }: { emoji: string; label: string; focused: boolean }) {
  return (
    <View style={[tabStyles.iconWrap, focused && tabStyles.iconWrapActive]}>
      <Text style={tabStyles.emoji}>{emoji}</Text>
      {focused && <Text style={tabStyles.label}>{label}</Text>}
    </View>
  );
}

const tabStyles = StyleSheet.create({
  iconWrap: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 25, gap: 8 },
  iconWrapActive: { backgroundColor: '#3D2314' },
  emoji: { fontSize: 26 },
  label: { fontSize: 16, fontWeight: '700', color: '#FFF' },
});

function TabNavigator({ route }: any) {
  const usuario = route?.params?.usuario || 'Visitante';
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarShowLabel: false, tabBarStyle: { height: Platform.OS === 'ios' ? 100 : 80 } }}>
      <Tab.Screen name="Explorar" component={Home} initialParams={{ usuario }} options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🔍" label="Explorar" focused={focused} /> }} />
      <Tab.Screen name="Cadastro" component={Cadastro} initialParams={{ usuario }} options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="➕" label="Cadastro" focused={focused} /> }} />
      <Tab.Screen name="Perfil" component={Perfil} initialParams={{ usuario }} options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="👤" label="Perfil" focused={focused} /> }} />
    </Tab.Navigator>
  );
}

export default function AppNavigation() {
  const [ongs, setOngs] = useState<Ong[]>(initialOngs);

  return (
    <OngContext.Provider value={{ ongs, adicionarOng: (ong) => setOngs((current) => [ong, ...current]) }}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="MainTabs" component={TabNavigator} />
        <Stack.Screen name="OngDetalhes" component={Detalhes} options={{ headerShown: true, headerTitle: '', headerStyle: { backgroundColor: '#FDF6EE' }, headerShadowVisible: false }} />
      </Stack.Navigator>
    </OngContext.Provider>
  );
}



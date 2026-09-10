import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ong, RootStackParamList, TabParamList, useOngs } from '../types/navigations';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Cadastro'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function Cadastro({ navigation }: Props) {
  const { adicionarOng } = useOngs();
  const [nome, setNome] = useState('');
  const [objetivo, setObjetivo] = useState('');
  const [causa, setCausa] = useState('');
  const [fundacao, setFundacao] = useState('');
  const [cidade, setCidade] = useState('');

  const cadastrarOng = () => {
    if (!nome.trim() || !objetivo.trim() || !causa.trim() || !fundacao.trim() || !cidade.trim()) {
      Alert.alert('Preencha os campos', 'Informe todos os dados da ONG para continuar.');
      return;
    }

    const novaOng: Ong = {
      id: Date.now().toString(),
      nome: nome.trim(),
      objetivo: objetivo.trim(),
      causa: causa.trim(),
      fundacao: fundacao.trim(),
      cidade: cidade.trim(),
      cor: '#E8F5E9',
      emoji: '🤝',
    };

    adicionarOng(novaOng);
    Alert.alert('ONG cadastrada!', `${novaOng.nome} já está disponível em Explorar.`, [
      { text: 'Ver ONG', onPress: () => navigation.navigate('Explorar') },
    ]);
    setNome('');
    setObjetivo('');
    setCausa('');
    setFundacao('');
    setCidade('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>NOVA CAUSA</Text>
        <Text style={styles.title}>Cadastre uma ONG</Text>
        <Text style={styles.subtitle}>
          Apresente uma organização para que mais pessoas possam conhecer e apoiar essa causa.
        </Text>

        <View style={styles.form}>
          <Field label="Nome da ONG" value={nome} onChangeText={setNome} placeholder="Ex.: Patas do Bem" />
          <Field label="Objetivo" value={objetivo} onChangeText={setObjetivo} placeholder="O que a ONG realiza?" multiline />
          <Field label="Tipo de causa" value={causa} onChangeText={setCausa} placeholder="Ex.: Saúde animal" />
          <Field label="Ano de criação" value={fundacao} onChangeText={setFundacao} placeholder="Ex.: 2024" keyboardType="numeric" />
          <Field label="Local" value={cidade} onChangeText={setCidade} placeholder="Ex.: São Paulo, SP" />
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={cadastrarOng} activeOpacity={0.85}>
          <Text style={styles.submitText}>Cadastrar ONG</Text>
          <Text style={styles.submitArrow}>→</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  multiline,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  multiline?: boolean;
  keyboardType?: 'default' | 'numeric';
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.multilineInput]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#A99486"
        multiline={multiline}
        keyboardType={keyboardType}
        maxLength={multiline ? 180 : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#ecf3ea' },
  content: { padding: 24, paddingTop: 60, paddingBottom: 40 },
  eyebrow: { color: '#439245', fontSize: 12, fontWeight: '800', letterSpacing: 1.5 },
  title: { color: '#3D2314', fontSize: 30, fontWeight: '800', marginTop: 6 },
  subtitle: { color: '#6E6E6E', fontSize: 15, lineHeight: 22, marginTop: 8, marginBottom: 24 },
  form: { backgroundColor: '#FFF', borderRadius: 22, padding: 18, elevation: 3 },
  field: { marginBottom: 16 },
  label: { color: '#3D2314', fontSize: 13, fontWeight: '700', marginBottom: 7 },
  input: { height: 48, borderWidth: 1, borderColor: '#E5DCD4', borderRadius: 12, color: '#3D2314', paddingHorizontal: 14, fontSize: 15, backgroundColor: '#FFFCF9' },
  multilineInput: { height: 82, paddingTop: 13, textAlignVertical: 'top' },
  submitButton: { backgroundColor: '#3D2314', borderRadius: 15, height: 54, marginTop: 20, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  submitText: { color: '#FFF', fontSize: 16, fontWeight: '800' },
  submitArrow: { color: '#FFF', fontSize: 24, fontWeight: '700' },
});

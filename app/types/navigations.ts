import { createContext, useContext } from 'react';

export type Ong = {
  id: string;
  nome: string;
  causa: string;
  objetivo: string;
  fundacao: string;
  cidade: string;
  cor: string;
  emoji: string;
};

export type OngContextValue = {
  ongs: Ong[];
  adicionarOng: (ong: Ong) => void;
};

export const OngContext = createContext<OngContextValue | null>(null);

export function useOngs() {
  const context = useContext(OngContext);
  if (!context) throw new Error('useOngs deve ser usado dentro de OngProvider');
  return context;
}

export type RootStackParamList = {
  Login: undefined;
  MainTabs: { usuario: string };
  OngDetalhes: { ongId: string; nomeOng: string };
};

export type TabParamList = {
  Explorar: { usuario: string };
  Cadastro: { usuario: string };
  Perfil: { usuario: string };
};


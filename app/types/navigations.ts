export type RootStackParamList = {
  Login: undefined;
  MainTabs: { usuario: string };
  OngDetalhes: { ongId: string; nomeOng: string };
};

export type TabParamList = {
  Dashboard: { usuario: string };
  Explorar: { usuario: string };
  Perfil: { usuario: string };
};


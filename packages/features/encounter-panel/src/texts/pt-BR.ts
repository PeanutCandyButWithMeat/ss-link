import type { Texts } from './es';

export const ptBR: Texts = {
  wildMon: (species) => `${species} selvagem`,
  level: (n) => `Lv. ${n}`,
  trainer: 'Treinador',
  settings: {
    title: 'Rival em batalha',
    help: "Quais detalhes do rival serão mostrados no painel durante a batalha.",
    wild: { title: 'Pokémon selvagem', fields: 'Detalhes dos Pokémon selvagens' },
    trainers: { title: 'Treinadores', fields: 'Detalhes dos treinadores' },
    show: 'Mostrá-los',
    all: 'Selecionar todos',
    none: 'Limpar tudo',
    hideUnseen: "Ocultar os que ainda não foram vistos",
    evYields: 'Mostrar os EVs que ganha ao derrotá-lo (também para Pokémon selvagem)',
  },
};

import type { Texts } from './es';

export const ptBR: Texts = {
  unsupported: "Não há suporte para o compartilhamento de Pontos de Exp. nesse jogo",
  capFailed: (reason) => `Não foi possível aplicar o limite de nível. ${reason}`,
  capReached: (nickname, level) => `${nickname} chegou ao limite de nível (Nv. ${level})`,
  title: 'Seu time',
  share: 'Pontos de Exp. para o restante do time',
  off: 'Desativado',
  percent: (n) => `${n}%`,
  help: "Os Pokémon que não participam da batalha também recebem essa parcela dos pontos de experiência obtidos pelos que batalharam, inclusive nas batalhas cooperativas. Os Pokémon que batalham não perdem nenhuma experiência. Os EVs são concedidos integralmente e, enquanto essa opção estiver ativada, o item Exp. Share não produz nenhum efeito adicional.",
  cap: {
    label: 'Limite de nível',
    offset: 'Diferença',
    next: (leader, level, limit) => `Próximo líder: ${leader}, Nv. ${level} · ${limit === null ? 'Sem limite' : `Seu limite: Nv. ${limit}`}`,
    help: 'Ao atingir o limite de nível, seu Pokémon deixa de ganhar Pontos de Exp. nas batalhas. O limite acompanha suas insígnias e só é aplicado ao seu jogo.',
  },
};

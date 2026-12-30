import type { Texts } from './es';

export const ptBR: Texts = {
  badCode: "O código da sala é inválido: deve ser composto por 6 letras ou números, sem O, 0, I, 1 ou L",
  badName: (max) => `Esse nome é inválido: deve estar entre 1 e ${max} caracteres, sem caracteres invisíveis (ou combinação de emojis)`,
};

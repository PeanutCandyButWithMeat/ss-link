import type { Texts } from './es';

export const ptBR: Texts = {
  cannotLoad: (rom) => `O emulador não pôde carregar a ROM: ${rom}`,
  noVulkan: "Esse PC não consegue rodar jogos de 3DS: é necessário uma placa de vídeo com Vulkan 1.1. Se a sua possui isso, atualize o driver e tente novamente.",
};

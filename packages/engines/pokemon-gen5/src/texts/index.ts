import type { Locale } from '@ss-link/core';
import { en } from './en';
import { ptBR } from './pt-BR';
import { es, type Texts } from './es';

export type { StoryTexts, Texts } from './es';
export const texts: Record<Locale, Texts> = { es, en, 'pt-BR': ptBR };

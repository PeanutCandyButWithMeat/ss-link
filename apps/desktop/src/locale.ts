// En qué idioma va la app (ADR 0075): el que elige el jugador en Ajustes → Aspecto o, sin elegir, el del sistema.
import type { Locale } from '@ss-link/core';
import { texts } from './texts';

/** El de quien no tiene el sistema en ningún idioma de la app. */
export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALES = Object.keys(texts) as Locale[];

/** Lo elegido (null: como el sistema) y el idioma que sale de ello. */
export interface LanguageState {
  choice: Locale | null;
  locale: Locale;
}

/** El primer idioma del sistema (`es-ES`, `en-GB`…, por orden de preferencia) que tenga la app. */
export function systemLocale(system: readonly string[]): Locale {
  for (const tag of system) {
    const full = LOCALES.find((l) => l.toLowerCase() === tag.toLowerCase().replace('_', '-'));
    if (full) return full;
    const base = LOCALES.find((l) => l.toLowerCase() === tag.toLowerCase().split(/[-_]/)[0]);
    if (base) return base;
    if (tag.toLowerCase().startsWith('pt')) return 'pt-BR';
  }
  return DEFAULT_LOCALE;
}

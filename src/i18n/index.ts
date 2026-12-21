import { es, type Dictionary } from './es';

export type Locale = 'es';

const dictionaries: Record<Locale, Dictionary> = { es };

export function useTranslations(locale: Locale = 'es'): Dictionary {
  return dictionaries[locale];
}

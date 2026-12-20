import en from '../../../data/translations/en.json';
import type { Translations } from '../../types/translations';

/**
 * The site ships English only. The catalog is imported statically and typed as
 * Translations, so a structural drift fails `tsc` instead of surfacing at runtime.
 * The async signature keeps the route a plain async server component, so adding a
 * second locale later stays an additive change.
 */
const catalog: Translations = en;

export const loadTranslations = async (): Promise<Translations> => catalog;

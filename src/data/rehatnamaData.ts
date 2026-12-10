import { Language } from '../types';

export type RehatnamaCategoryId =
  | 'sumiran-bhakti'
  | 'ahar-shuddhi'
  | 'vani-vyavahar'
  | 'daya-ahimsa'
  | 'guru-maryada';

export interface RehatnamaRule {
  id: string;
  ruleNumber: number;
  orderNumber: number;
  category: RehatnamaCategoryId;
  title: Record<Language, string>;
  ruleText: Record<Language, string>;
  commentary: Record<Language, string>;
}

export const REHATNAMA_CATEGORIES: Record<RehatnamaCategoryId, Record<Language, string>> = {
  'sumiran-bhakti': {
    hi: 'सत्यनाम एवं भक्ति नियम',
    pb: 'ਸਤਯਨਾਮ ਅਤੇ ਭਗਤੀ ਨਿਯਮ',
    en: 'Satyanaam & Devotion',
  },
  'ahar-shuddhi': {
    hi: 'सात्विक आहार एवं शुद्धि',
    pb: 'ਸਾਤਵਿਕ ਆਹਾਰ ਅਤੇ ਸ਼ੁੱਧੀ',
    en: 'Satvik Diet & Purity',
  },
  'vani-vyavahar': {
    hi: 'सत्य वाणी एवं व्यवहार संयम',
    pb: 'ਸੱਚੀ ਬਾਣੀ ਅਤੇ ਵਿਵਹਾਰ ਸੰਜਮ',
    en: 'Truthful Speech & Conduct',
  },
  'daya-ahimsa': {
    hi: 'दया, अहिंसा एवं सेवा',
    pb: 'ਦਇਆ, ਅਹਿੰਸਾ ਅਤੇ ਸੇਵਾ',
    en: 'Compassion & Service',
  },
  'guru-maryada': {
    hi: 'गुरु मर्यादा एवं पंथ नियम',
    pb: 'ਗੁਰੂ ਮਰਿਆਦਾ ਅਤੇ ਪੰਥ ਨਿਯਮ',
    en: 'Guru Maryada & Panth Discipline',
  },
};

export const REHATNAMA_50_RULES: RehatnamaRule[] = [];

import { Language } from '../types';

export interface SatyanaamSacredDoha {
  id: string;
  label: Record<Language, string>;
  lines: Record<Language, readonly [string, string]>;
  meaningEn: string;
}

export const SATYANAAM_SACRED_DOHAS: readonly SatyanaamSacredDoha[] = [
  {
    id: 'satyanaam-doha-1',
    label: {
      hi: 'पावन दोहा १',
      pb: 'ਪਾਵਨ ਦੋਹਾ ੧',
      en: 'Sacred Doha 1',
    },
    lines: {
      hi: [
        'सत्यनाम सुन भागे सारे, ज्यों दीपक देख पतंगा।',
        'कहैं कबीर सुनो भाई साधो, घट में बहती गंगा॥',
      ],
      pb: [
        'ਸਤਯਨਾਮ ਸੁਨ ਭਾਗੇ ਸਾਰੇ, ਜ੍ਯੋਂ ਦੀਪਕ ਦੇਖ ਪਤੰਗਾ।',
        'ਕਹੈਂ ਕਬੀਰ ਸੁਨੋ ਭਾਈ ਸਾਧੋ, ਘਟ ਮੇਂ ਬਹਤੀ ਗੰਗਾ॥',
      ],
      en: [
        'Satyanaam sun bhaage saare, jyon deepak dekh patangaa.',
        'Kahain Kabeer suno bhaaee saadho, ghat mein bahatee Gangaa.',
      ],
    },
    meaningEn:
      'Hearing the Supreme Name Satyanaam, all negative forces flee like moths before a glowing lamp. Satguru Kabir Saheb proclaims: Listen, O seekers, the sacred Ganga of immortality flows within your own heart.',
  },
  {
    id: 'satyanaam-doha-2',
    label: {
      hi: 'पावन दोहा २',
      pb: 'ਪਾਵਨ ਦੋਹਾ ੨',
      en: 'Sacred Doha 2',
    },
    lines: {
      hi: [
        'सत्यनाम सुन भागे सारे, यम के दूत निशानी।',
        'कहैं कबीर सुनो भाई साधो, अमरलोक की बानी॥',
      ],
      pb: [
        'ਸਤਯਨਾਮ ਸੁਨ ਭਾਗੇ ਸਾਰੇ, ਯਮ ਕੇ ਦੂਤ ਨਿਸ਼ਾਨੀ।',
        'ਕਹੈਂ ਕਬੀਰ ਸੁਨੋ ਭਾਈ ਸਾਧੋ, ਅਮਰਲੋਕ ਕੀ ਬਾਨੀ॥',
      ],
      en: [
        'Satyanaam sun bhaage saare, Yam ke doot nishaanee.',
        'Kahain Kabeer suno bhaaee saadho, Amarlok kee baanee.',
      ],
    },
    meaningEn:
      'Hearing the Supreme Name Satyanaam, even the messengers of Yama retreat at its sacred mark. Satguru Kabir Saheb proclaims: Listen, O seekers, this is the divine speech of the Immortal Abode (Amarlok).',
  },
] as const;

export const getSatyanaamCombinedDohasText = (language: Language = 'hi'): string =>
  SATYANAAM_SACRED_DOHAS.map((doha) => {
    const couplet = `${doha.lines[language][0]}\n${doha.lines[language][1]}`;
    return language === 'en' ? `${couplet}\n(${doha.meaningEn})` : couplet;
  }).join('\n\n');

export const SATYANAAM_COMBINED_DOHAS_TEXT = getSatyanaamCombinedDohasText('hi');

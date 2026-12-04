import { Language } from '../types';

export interface SatyanaamSacredDoha {
  id: string;
  label: Record<Language, string>;
  lines: Record<Language, readonly [string, string]>;
  bhavarth: Record<Language, string>;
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
    bhavarth: {
      hi: 'सत्यनाम का पावन नाम सुनते ही समस्त अज्ञान, भय और नकारात्मक विकार उसी प्रकार भाग जाते हैं, जैसे जलते हुए दीपक को देखकर पतंगा दूर भागता है। सतगुरु कबीर साहेब कहते हैं कि हे साधु भाई, सुनो—सत्यनाम के सुमिरन से हमारे अपने ही हृदय (घट) के भीतर अमृत रूपी पावन गंगा प्रवाहित होने लगती है।',
      pb: 'ਸਤਯਨਾਮ ਦਾ ਪਾਵਨ ਨਾਮ ਸੁਣਦਿਆਂ ਹੀ ਸਾਰੇ ਅਗਿਆਨ, ਭੈਅ ਅਤੇ ਨਕਾਰਾਤਮਕ ਵਿਕਾਰ ਉਸੇ ਤਰ੍ਹਾਂ ਭੱਜ ਜਾਂਦੇ ਹਨ, ਜਿਵੇਂ ਜਗਦੇ ਦੀਪਕ ਨੂੰ ਵੇਖ ਕੇ ਪਤੰਗਾ ਦੂਰ ਭੱਜ ਜਾਂਦਾ ਹੈ। ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਫ਼ਰਮਾਉਂਦੇ ਹਨ ਕਿ ਹੇ ਸਾਧੋ ਭਾਈ ਸੁਣੋ, ਨਾਮ-ਸਿਮਰਨ ਨਾਲ ਆਪਣੇ ਹੀ ਹਿਰਦੇ (ਘਟ) ਵਿੱਚ ਅੰਮ੍ਰਿਤ ਰੂਪੀ ਪਾਵਨ ਗੰਗਾ ਵਹਿਣ ਲੱਗਦੀ ਹੈ।',
      en: 'Hearing the Supreme Name Satyanaam, all negative forces flee like moths before a glowing lamp. Satguru Kabir Saheb proclaims: Listen, O seekers, the sacred Ganga of immortality flows within your own heart.',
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
    bhavarth: {
      hi: 'सत्यनाम का सुमिरन एवं नाम सुनते ही यमदूत तथा काल के बंधन अपनी निशानी छोड़कर दूर भाग जाते हैं। सतगुरु कबीर साहेब कहते हैं कि हे साधु भाई, सुनो—यह सत्यनाम अमरलोक (सतलोक) की पावन अमर वाणी है, जो जीव को आवागमन के चक्र से मुक्त कर देती है।',
      pb: 'ਸਤਯਨਾਮ ਦਾ ਸਿਮਰਨ ਸੁਣਦਿਆਂ ਹੀ ਯਮ ਦੇ ਦੂਤ ਅਤੇ ਕਾਲ ਦੇ ਬੰਧਨ ਆਪਣੀ ਨਿਸ਼ਾਨੀ ਛੱਡ ਕੇ ਦੂਰ ਭੱਜ ਜਾਂਦੇ ਹਨ। ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਫ਼ਰਮਾਉਂਦੇ ਹਨ ਕਿ ਹੇ ਸਾਧੋ ਭਾਈ ਸੁਣੋ, ਇਹ ਪਾਵਨ ਬਾਣੀ ਅਮਰਲੋਕ (ਸਤਿਲੋਕ) ਦੀ ਅਮਰ ਬਾਣੀ ਹੈ ਜੋ ਜੀਵ ਨੂੰ ਭਵਸਾਗਰ ਤੋਂ ਪਾਰ ਉਤਾਰਦੀ ਹੈ।',
      en: 'Hearing the Supreme Name Satyanaam, even the messengers of Yama retreat at its sacred mark. Satguru Kabir Saheb proclaims: Listen, O seekers, this is the divine speech of the Immortal Abode (Amarlok).',
    },
    meaningEn:
      'Hearing the Supreme Name Satyanaam, even the messengers of Yama retreat at its sacred mark. Satguru Kabir Saheb proclaims: Listen, O seekers, this is the divine speech of the Immortal Abode (Amarlok).',
  },
  {
    id: 'satyanaam-doha-3',
    label: {
      hi: 'पावन दोहा ३',
      pb: 'ਪਾਵਨ ਦੋਹਾ ੩',
      en: 'Sacred Doha 3',
    },
    lines: {
      hi: [
        'कबीर सब जग निर्धन, धनवंता नाहिं कोय ।',
        'धनवंता सोइ जानिये, सत्यनाम धन होय ॥',
      ],
      pb: [
        'ਕਬੀਰ ਸਬ ਜਗ ਨਿਰਧਨ, ਧਨਵੰਤਾ ਨਾਹਿਂ ਕੋਇ ।',
        'ਧਨਵੰਤਾ ਸੋਇ ਜਾਨਿਯੇ, ਸਤਯਨਾਮ ਧਨ ਹੋਇ ॥',
      ],
      en: [
        'Kabir sab jag nirdhan, dhanwanta naahin koy |',
        'Dhanwanta soi jaaniye, Satyanaam dhan hoy ||',
      ],
    },
    bhavarth: {
      hi: 'सतगुरु कबीर साहेब कहते हैं कि बाहरी माया-संपत्ति के रहते हुए भी यह संपूर्ण संसार वास्तव में निर्धन है, क्योंकि सांसारिक धन अंत समय में साथ नहीं चलता। सच्चा धनवान केवल वही मनुष्य है, जिसके हृदय में सत्यनाम रूपी अविनाशी आध्यात्मिक धन संचित है।',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਫ਼ਰਮਾਉਂਦੇ ਹਨ ਕਿ ਸੰਸਾਰਕ ਮਾਇਆ-ਦੌਲਤ ਦੇ ਹੁੰਦਿਆਂ ਵੀ ਸਾਰਾ ਜਗਤ ਅਸਲ ਵਿੱਚ ਨਿਰਧਨ (ਕੰਗਾਲ) ਹੈ, ਕਿਉਂਕਿ ਦੁਨਿਆਵੀ ਧਨ ਅੰਤ ਵੇਲੇ ਨਾਲ ਨਹੀਂ ਨਿਭਦਾ। ਅਸਲ ਧਨਵਾਨ ਕੇਵਲ ਉਹੀ ਪ੍ਰਾਣੀ ਹੈ, ਜਿਸ ਦੇ ਹਿਰਦੇ ਵਿੱਚ ਸਤਯਨਾਮ ਰੂਪੀ ਅਮੁੱਲ ਤੇ ਅਵਿਨਾਸ਼ੀ ਧਨ ਵੱਸਦਾ ਹੈ।',
      en: 'Satguru Kabir Saheb declares that the entire world is truly poor despite material wealth, for worldly riches perish at the end. Only that soul is genuinely wealthy who possesses the eternal spiritual treasure of Satyanaam.',
    },
    meaningEn:
      'Satguru Kabir Saheb declares that the entire world is truly poor despite material wealth, for worldly riches perish at the end. Only that soul is genuinely wealthy who possesses the eternal spiritual treasure of Satyanaam.',
  },
] as const;

export const getSatyanaamCombinedDohasText = (
  language: Language = 'hi',
  includeBhavarth: boolean = true
): string =>
  SATYANAAM_SACRED_DOHAS.map((doha) => {
    const couplet = `${doha.lines[language][0]}\n${doha.lines[language][1]}`;
    if (!includeBhavarth) return couplet;
    const bhavarthHeading =
      language === 'pb' ? 'ਭਾਵਾਰਥ' : language === 'en' ? 'Spiritual Meaning' : 'भावार्थ';
    return `${couplet}\n(${bhavarthHeading}: ${doha.bhavarth[language]})`;
  }).join('\n\n');

export const SATYANAAM_COMBINED_DOHAS_TEXT = getSatyanaamCombinedDohasText('hi');

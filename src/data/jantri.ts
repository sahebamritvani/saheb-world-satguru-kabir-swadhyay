import { Language } from '../types';

export type EventType = 'purnima' | 'amavasya' | 'sangrand' | 'jayanti' | 'nirvan' | 'festival';

export interface JantriEvent {
  date: string; // ISO string or YYYY-MM-DD
  type: EventType;
  title: Record<Language, string>;
  description?: Record<Language, string>;
  isMain?: boolean;
  isInjected?: boolean;
}

export interface KabirFestivalHighlight {
  id: string;
  dateLabel: Record<Language, string>;
  badge: Record<Language, string>;
  title: Record<Language, string>;
  significance: Record<Language, string>;
  accent: 'amber' | 'indigo' | 'emerald' | 'rose';
}

export const MAJOR_KABIR_FESTIVALS: KabirFestivalHighlight[] = [
  {
    id: 'prakatya-divas',
    dateLabel: {
      hi: '३० मई २०२६ (ज्येष्ठ शुक्ल पूर्णिमा)',
      pb: '੩੦ ਮਈ ੨੦੨੬ (ਜੇਠ ਪੂਰਨਮਾਸ਼ੀ)',
      en: '30 May 2026 (Jyeshtha Purnima)',
    },
    badge: { hi: 'परम प्राकट्य पर्व', pb: 'ਪਰਮ ਪ੍ਰਗਟ ਪੁਰਬ', en: 'Manifestation Day' },
    title: {
      hi: 'सतगुरु कबीर प्राकट्य दिवस',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਪ੍ਰਗਟ ਦਿਵਸ',
      en: 'Satguru Kabir Prakatya Divas',
    },
    significance: {
      hi: 'काशी के पावन लहरतारा सरोवर में नीले कमल पुष्प पर सतगुरु कबीर साहेब के दिव्य प्राकट्य का महापर्व एवं विशेष चौका-आरती।',
      pb: 'ਕਾਸ਼ੀ ਦੇ ਪਾਵਨ ਲਹਿਰਤਾਰਾ ਸਰੋਵਰ ਵਿੱਚ ਨੀਲੇ ਕੰਵਲ ਫੁੱਲ ਉੱਤੇ ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੇ ਦਿਵਯ ਪ੍ਰਗਟ ਹੋਣ ਦਾ ਮਹਾਪੁਰਬ।',
      en: 'Celebrates Satguru Kabir Saheb’s sacred manifestation upon the lotus of Lahartara Pond in Kashi with Chauka-Aarti and Satsang.',
    },
    accent: 'amber',
  },
  {
    id: 'maghar-nirvan',
    dateLabel: {
      hi: '४ फरवरी २०२६ (माघ शुक्ल एकादशी / माघ मास)',
      pb: '੪ ਫ਼ਰਵਰੀ ੨੦੨੬ (ਮਾਘ ਸ਼ੁਕਲ)',
      en: '4 February 2026 (Magh Shukla)',
    },
    badge: { hi: 'मगहर निर्वाण पर्व', pb: 'ਮਗਹਰ ਨਿਰਵਾਣ ਪੁਰਬ', en: 'Nirvana Mahotsav' },
    title: {
      hi: 'सतगुरु कबीर साहेब निर्वाण दिवस (मगहर उत्सव)',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨਿਰਵਾਣ ਦਿਵਸ (ਮਗਹਰ ਉਤਸਵ)',
      en: 'Satguru Kabir Saheb Nirvana Day (Maghar)',
    },
    significance: {
      hi: 'मगहर धाम से सशरीर अमरलोक प्रयाण और चादर के नीचे सुगंधित पुष्पों के अलौकिक दर्शन तथा सर्वधर्म समभाव का पावन उत्सव।',
      pb: 'ਮਗਹਰ ਧਾਮ ਤੋਂ ਅਮਰਲੋਕ ਪ੍ਰਯਾਣ ਅਤੇ ਚਾਦਰ ਹੇਠਾਂ ਸੁਗੰਧਿਤ ਪੁਸ਼ਪਾਂ ਦੇ ਅਲੌਕਿਕ ਦਰਸ਼ਨ ਤੇ ਭਾਈਚਾਰੇ ਦਾ ਪਾਵਨ ਪੁਰਬ।',
      en: 'Commemorates Satguru’s ascension from Maghar to Amar Lok, leaving fragrant flowers beneath the sacred sheet as a symbol of unity.',
    },
    accent: 'indigo',
  },
  {
    id: 'purnima-chauka',
    dateLabel: {
      hi: 'प्रत्येक माह शुक्ल पूर्णिमा',
      pb: 'ਹਰ ਮਹੀਨੇ ਦੀ ਪੂਰਨਮਾਸ਼ੀ',
      en: 'Every Monthly Purnima',
    },
    badge: { hi: 'पूनो महात्म्य', pb: 'ਪੂਨੋ ਮਹਾਤਮਯ', en: 'Chauka-Aarti Day' },
    title: {
      hi: 'पूनो महात्म्य / पूर्णिमा (चौका-आरती दिवस)',
      pb: 'ਪੂਨੋ ਮਹਾਤਮਯ / ਪੂਰਨਮਾਸ਼ੀ (ਚੌਕਾ-ਆਰਤੀ ਦਿਵਸ)',
      en: 'Poono Mahatmya / Purnima (Chauka-Aarti Day)',
    },
    significance: {
      hi: 'प्रत्येक पूर्णिमा को पूनो महात्म्य पाठ, सात्विक चौका-आरती, सत्यनाम सिमरन एवं संगत प्रसाद की कबीर पंथ की प्रमुख मर्यादा।',
      pb: 'ਹਰ ਪੂਰਨਮਾਸ਼ੀ ਨੂੰ ਪੂਨੋ ਮਹਾਤਮਯ ਪਾਠ, ਸਾਤਵਿਕ ਚੌਕਾ-ਆਰਤੀ, ਸਤਯਨਾਮ ਸਿਮਰਨ ਅਤੇ ਸੰਗਤ ਸੇਵਾ ਦੀ ਪਾਵਨ ਮਰਯਾਦਾ।',
      en: 'Sacred monthly observance of Poono Mahatmya Path, Chauka-Aarti, Satyanaam Simran, and community Satsang.',
    },
    accent: 'emerald',
  },
  {
    id: 'amavasya-sangrand',
    dateLabel: {
      hi: 'प्रत्येक माह अमावस्या एवं संक्रांति (संग्रांद)',
      pb: 'ਹਰ ਮਹੀਨੇ ਮੱਸਿਆ ਤੇ ਸੰਗਰਾਂਦ',
      en: 'Monthly Amavasya & Sangrand',
    },
    badge: { hi: 'स्वाध्याय व आत्मचिंतन', pb: 'ਸਵਾਧਿਆਏ ਤੇ ਆਤਮ-ਚਿੰਤਨ', en: 'Self-Reflection' },
    title: {
      hi: 'अमावस्या एवं संक्रांति संग्रांद सत्संग',
      pb: 'ਮੱਸਿਆ ਅਤੇ ਸੰਗਰਾਂਦ ਸਤਿਸੰਗ',
      en: 'Amavasya & Sangrand Satsang',
    },
    significance: {
      hi: 'प्रत्येक अमावस्या व संक्रांति पर बीजक-साखी स्वाध्याय, मौन ध्यान और विकारों के त्याग के संकल्प का पावन अवसर।',
      pb: 'ਹਰ ਮੱਸਿਆ ਅਤੇ ਸੰਗਰਾਂਦ ਉੱਤੇ ਬੀਜਕ-ਸਾਖੀ ਸਵਾਧਿਆਏ, ਮੌਨ ਧਿਆਨ ਅਤੇ ਸ਼ੁੱਧ ਜੀਵਨ ਦੇ ਸੰਕਲਪ ਦਾ ਪਾਵਨ ਅਵਸਰ।',
      en: 'Dedicated days for Bijak and Sakhi contemplation, inward silence, and renewing Satvik daily discipline.',
    },
    accent: 'rose',
  },
];

// 2026 Sacred Dates for Satguru Kabir Saheb Jantri
export const jantriEvents2026: JantriEvent[] = [
  { date: '2026-01-03', type: 'purnima', title: { hi: 'पौष पूर्णिमा (चौका-आरती)', pb: 'ਪੋਹ ਪੂਰਨਮਾਸ਼ੀ (ਚੌਕਾ-ਆਰਤੀ)', en: 'Paush Purnima (Chauka-Aarti)' } },
  { date: '2026-01-14', type: 'sangrand', title: { hi: 'माघ संग्रांद', pb: 'ਮਾਘ ਸੰਗਰਾਂਦ', en: 'Magh Sangrand' } },
  { date: '2026-01-18', type: 'amavasya', title: { hi: 'माघ अमावस्या', pb: 'ਮਾਘ ਮੱਸਿਆ', en: 'Magh Amavasya' } },
  { date: '2026-02-01', type: 'purnima', title: { hi: 'माघ पूर्णिमा (दामाखेड़ा संत समागम)', pb: 'ਮਾਘ ਪੂਰਨਮਾਸ਼ੀ (ਦਾਮਾਖੇੜਾ ਮੇਲਾ)', en: 'Magh Purnima (Damakheda Samagam)' } },
  { date: '2026-02-04', type: 'nirvan', isMain: true, title: { hi: 'सतगुरु कबीर साहेब निर्वाण दिवस (मगहर उत्सव)', pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨਿਰਵਾਣ ਦਿਵਸ (ਮਗਹਰ ਉਤਸਵ)', en: 'Satguru Kabir Saheb Nirvana Day (Maghar)' } },
  { date: '2026-02-13', type: 'sangrand', title: { hi: 'फाल्गुन संग्रांद', pb: 'ਫੱਗਣ ਸੰਗਰਾਂਦ', en: 'Phalguna Sangrand' } },
  { date: '2026-02-17', type: 'amavasya', title: { hi: 'फाल्गुन अमावस्या', pb: 'ਫੱਗਣ ਮੱਸਿਆ', en: 'Phalguna Amavasya' } },
  { date: '2026-03-03', type: 'purnima', title: { hi: 'फाल्गुन पूर्णिमा (होली पर्व)', pb: 'ਫੱਗਣ ਪੂਰਨਮਾਸ਼ੀ (ਹੋਲੀ)', en: 'Phalguna Purnima (Holi)' } },
  { date: '2026-03-14', type: 'sangrand', title: { hi: 'चैत्र संग्रांद', pb: 'ਚੇਤ ਸੰਗਰਾਂਦ', en: 'Chaitra Sangrand' } },
  { date: '2026-03-18', type: 'amavasya', title: { hi: 'चैत्र अमावस्या', pb: 'ਚੇਤ ਮੱਸਿਆ', en: 'Chaitra Amavasya' } },
  { date: '2026-04-01', type: 'purnima', title: { hi: 'चैत्र पूर्णिमा (चौका-आरती)', pb: 'ਚੇਤ ਪੂਰਨਮਾਸ਼ੀ (ਚੌਕਾ-ਆਰਤੀ)', en: 'Chaitra Purnima (Chauka-Aarti)' } },
  { date: '2026-04-14', type: 'sangrand', title: { hi: 'वैशाख संग्रांद (बैसाखी)', pb: 'ਵਿਸਾਖ ਸੰਗਰਾਂਦ (ਵਿਸਾਖੀ)', en: 'Vaisakh Sangrand (Baisakhi)' } },
  { date: '2026-04-17', type: 'amavasya', title: { hi: 'वैशाख अमावस्या', pb: 'ਵਿਸਾਖ ਮੱਸਿਆ', en: 'Vaisakh Amavasya' } },
  { date: '2026-05-01', type: 'purnima', title: { hi: 'वैशाख पूर्णिमा (चौका-आरती)', pb: 'ਵਿਸਾਖ ਪੂਰਨਮਾਸ਼ੀ (ਚੌਕਾ-ਆਰਤੀ)', en: 'Vaisakh Purnima (Chauka-Aarti)' } },
  { date: '2026-05-14', type: 'sangrand', title: { hi: 'ज्येष्ठ संग्रांद', pb: 'ਜੇਠ ਸੰਗਰਾਂਦ', en: 'Jyeshtha Sangrand' } },
  { date: '2026-05-16', type: 'amavasya', title: { hi: 'ज्येष्ठ अमावस्या', pb: 'ਜੇਠ ਮੱਸਿਆ', en: 'Jyeshtha Amavasya' } },
  { date: '2026-05-30', type: 'jayanti', isMain: true, title: { hi: 'सतगुरु कबीर प्राकट्य दिवस (ज्येष्ठ पूर्णिमा)', pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਪ੍ਰਗਟ ਦਿਵਸ (ਜੇਠ ਪੂਰਨਮਾਸ਼ੀ)', en: 'Satguru Kabir Prakatya Divas (Jyeshtha Purnima)' } },
  { date: '2026-06-15', type: 'sangrand', title: { hi: 'आषाढ़ संग्रांद', pb: 'ਹਾੜ ਸੰਗਰਾਂਦ', en: 'Ashadha Sangrand' } },
  { date: '2026-06-15', type: 'amavasya', title: { hi: 'आषाढ़ अमावस्या', pb: 'ਹਾੜ ਮੱਸਿਆ', en: 'Ashadha Amavasya' } },
  { date: '2026-06-29', type: 'purnima', title: { hi: 'आषाढ़ पूर्णिमा (चौका-आरती)', pb: 'ਹਾੜ ਪੂਰਨਮਾਸ਼ੀ (ਚੌਕਾ-ਆਰਤੀ)', en: 'Ashadha Purnima (Chauka-Aarti)' } },
  { date: '2026-07-14', type: 'amavasya', title: { hi: 'श्रावण अमावस्या', pb: 'ਸਾਵਣ ਮੱਸਿਆ', en: 'Shravana Amavasya' } },
  { date: '2026-07-16', type: 'sangrand', title: { hi: 'श्रावण संग्रांद', pb: 'ਸਾਵਣ ਸੰਗਰਾਂਦ', en: 'Shravana Sangrand' } },
  { date: '2026-07-29', type: 'purnima', title: { hi: 'श्रावण पूर्णिमा (गुरु पूर्णिमा)', pb: 'ਸਾਵਣ ਪੂਰਨਮਾਸ਼ੀ (ਗੁਰੂ ਪੂਰਨਮਾਸ਼ੀ)', en: 'Shravana Purnima (Guru Purnima)' } },
  { date: '2026-08-12', type: 'amavasya', title: { hi: 'भाद्रपद अमावस्या', pb: 'ਭਾਦੋਂ ਮੱਸਿਆ', en: 'Bhadrapada Amavasya' } },
  { date: '2026-08-16', type: 'sangrand', title: { hi: 'भाद्रपद संग्रांद', pb: 'ਭਾਦੋਂ ਸੰਗਰਾਂਦ', en: 'Bhadrapada Sangrand' } },
  { date: '2026-08-28', type: 'purnima', title: { hi: 'भाद्रपद पूर्णिमा (चौका-आरती)', pb: 'ਭਾਦੋਂ ਪੂਰਨਮਾਸ਼ੀ (ਚੌਕਾ-ਆਰਤੀ)', en: 'Bhadrapada Purnima (Chauka-Aarti)' } },
  { date: '2026-09-11', type: 'amavasya', title: { hi: 'आश्विन अमावस्या', pb: 'ਅੱਸੂ ਮੱਸਿਆ', en: 'Ashwin Amavasya' } },
  { date: '2026-09-17', type: 'sangrand', title: { hi: 'आश्विन संग्रांद', pb: 'ਅੱਸੂ ਸੰਗਰਾਂਦ', en: 'Ashwin Sangrand' } },
  { date: '2026-09-26', type: 'purnima', title: { hi: 'आश्विन पूर्णिमा (शरद पूर्णिमा)', pb: 'ਅੱਸੂ ਪੂਰਨਮਾਸ਼ੀ (ਸ਼ਰਦ ਪੂਰਨਮਾਸ਼ੀ)', en: 'Ashwin Purnima (Sharad Purnima)' } },
  { date: '2026-10-10', type: 'amavasya', title: { hi: 'कार्तिक अमावस्या (दीपावली)', pb: 'ਕੱਤਕ ਮੱਸਿਆ (ਦੀਵਾਲੀ)', en: 'Kartik Amavasya (Deepavali)' } },
  { date: '2026-10-17', type: 'sangrand', title: { hi: 'कार्तिक संग्रांद', pb: 'ਕੱਤਕ ਸੰਗਰਾਂਦ', en: 'Kartik Sangrand' } },
  { date: '2026-10-25', type: 'purnima', title: { hi: 'कार्तिक पूर्णिमा (चौका-आरती)', pb: 'ਕੱਤਕ ਪੂਰਨਮਾਸ਼ੀ (ਚੌਕਾ-ਆਰਤੀ)', en: 'Kartik Purnima (Chauka-Aarti)' } },
  { date: '2026-11-09', type: 'amavasya', title: { hi: 'मार्गशीर्ष अमावस्या', pb: 'ਮੱਘਰ ਮੱਸਿਆ', en: 'Margashirsha Amavasya' } },
  { date: '2026-11-16', type: 'sangrand', title: { hi: 'मार्गशीर्ष संग्रांद', pb: 'ਮੱਘਰ ਸੰਗਰਾਂਦ', en: 'Margashirsha Sangrand' } },
  { date: '2026-11-24', type: 'purnima', title: { hi: 'मार्गशीर्ष पूर्णिमा (चौका-आरती)', pb: 'ਮੱਘਰ ਪੂਰਨਮਾਸ਼ੀ (ਚੌਕਾ-ਆਰਤੀ)', en: 'Margashirsha Purnima (Chauka-Aarti)' } },
  { date: '2026-12-09', type: 'amavasya', title: { hi: 'पौष अमावस्या', pb: 'ਪੋਹ ਮੱਸਿਆ', en: 'Paush Amavasya' } },
  { date: '2026-12-15', type: 'sangrand', title: { hi: 'पौष संग्रांद', pb: 'ਪੋਹ ਸੰਗਰਾਂਦ', en: 'Paush Sangrand' } },
  { date: '2026-12-24', type: 'purnima', title: { hi: 'पौष पूर्णिमा (चौका-आरती)', pb: 'ਪੋਹ ਪੂਰਨਮਾਸ਼ੀ (ਚੌਕਾ-ਆਰਤੀ)', en: 'Paush Purnima (Chauka-Aarti)' } },
];

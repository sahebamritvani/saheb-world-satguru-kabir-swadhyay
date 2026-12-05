import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Language } from '../types';
import { useAppTheme } from '../theme/ThemeContext';
import { speechReciter } from '../services/audioDhun';
import { sacredHaptics } from '../services/haptics';
import {
  ADMIN_SLOTS_UPDATED_EVENT,
  SAHEB_DATA_UPDATED_EVENT,
  getInjectedGranthChapters,
} from '../services/adminSlotInjectorStore';
import { buildStandardShareText } from '../services/shareTemplate';

interface AmritvaniSangrahViewProps {
  language: Language;
  onClose?: () => void;
}

interface AmritvaniEntry {
  id: string;
  order: number;
  title: { hi: string; pb: string; en: string };
  lines: { hi: string[]; pb: string[]; en: string[] };
  shabdarth: Array<{ word: string; meaning: { hi: string; pb: string; en: string } }>;
  bhavarth: { hi: string; pb: string; en: string };
  chintan: { hi: string; pb: string; en: string };
  acharana: { hi: string; pb: string; en: string };
  samarpan: { hi: string; pb: string; en: string };
  isInjected?: boolean;
}

const BUILTIN_AMRITVANI_ENTRIES: AmritvaniEntry[] = [
  {
    id: 'amritvani-1',
    order: 1,
    title: {
      hi: '१. सत्यनाम सार अमृतवाणी — गुरु गोविंद दोऊ खड़े',
      pb: '੧. ਸਤਯਨਾਮ ਸਾਰ ਅੰਮ੍ਰਿਤਬਾਣੀ — ਗੁਰੂ ਗੋਬਿੰਦ ਦੋਊ ਖੜੇ',
      en: '1. Satyanaam Essence — The Satguru Reveals the Supreme',
    },
    lines: {
      hi: [
        'गुरु गोविन्द दोऊ खड़े, काके लागूँ पाँय ।',
        'बलिहारी गुरु आपने, जिन गोविन्द दियो बताय ॥',
      ],
      pb: [
        'ਗੁਰੂ ਗੋਬਿੰਦ ਦੋਊ ਖੜੇ, ਕਾਕੇ ਲਾਗੂੰ ਪਾਂਯ ।',
        'ਬਲਿਹਾਰੀ ਗੁਰੂ ਆਪਨੇ, ਜਿਨ ਗੋਬਿੰਦ ਦਿਯੋ ਬਤਾਯ ॥',
      ],
      en: [
        'Guru Govind dou khade, kaake laagoon paany |',
        'Balihaari Guru aapne, jin Govind diyo bataay ||',
      ],
    },
    shabdarth: [
      { word: 'गुरु / सतगुरु', meaning: { hi: 'सत्य का बोध कराने वाले समर्थ सतगुरु', pb: 'ਸੱਚ ਦਾ ਬੋਧ ਕਰਾਉਣ ਵਾਲੇ ਸਮਰੱਥ ਸਤਿਗੁਰੂ', en: 'The Enlightened Master revealing Truth' } },
      { word: 'बलिहारी', meaning: { hi: 'समर्पण व अनंत कृतज्ञता', pb: 'ਸਮਰਪਣ ਤੇ ਬੇਅੰਤ ਸ਼ੁਕਰਾਨਾ', en: 'Heartfelt gratitude and surrender' } },
      { word: 'गोविन्द', meaning: { hi: 'परमात्मा / सत्यनाम का दिव्य अनुभव', pb: 'ਪਰਮਾਤਮਾ / ਸਤਯਨਾਮ ਦਾ ਦਿਵਯ ਅਨੁਭਵ', en: 'The Supreme Lord / Satyanaam' } },
    ],
    bhavarth: {
      hi: 'जब सतगुरु और परमात्मा दोनों समक्ष हों, तो सर्वप्रथम सतगुरु के चरणों में वंदना करनी चाहिए, क्योंकि सतगुरु की कृपा और ज्ञान-चक्षु से ही जीव को परमात्मा व सत्यनाम का साक्षात्कार होता है।',
      pb: 'ਜਦੋਂ ਸਤਿਗੁਰੂ ਅਤੇ ਪਰਮਾਤਮਾ ਦੋਵੇਂ ਸਾਹਮਣੇ ਹੋਣ, ਤਾਂ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਸਤਿਗੁਰੂ ਦੇ ਚਰਨਾਂ ਵਿੱਚ ਬੰਦਨਾ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ, ਕਿਉਂਕਿ ਸਤਿਗੁਰੂ ਦੀ ਕਿਰਪਾ ਨਾਲ ਹੀ ਪਰਮਾਤਮਾ ਤੇ ਸਤਯਨਾਮ ਦੀ ਪਛਾਣ ਹੁੰਦੀ ਹੈ।',
      en: 'When both the Satguru and the Supreme stand before the seeker, one bows first to the Satguru, for it is through the Satguru’s grace and guidance that the Divine and Satyanaam are revealed.',
    },
    chintan: {
      hi: 'क्या हम अपने जीवन में प्राप्त ज्ञान और मार्गदर्शन के प्रति विनम्र कृतज्ञता रखते हैं?',
      pb: 'ਕੀ ਅਸੀਂ ਆਪਣੇ ਜੀਵਨ ਵਿੱਚ ਪ੍ਰਾਪਤ ਗਿਆਨ ਅਤੇ ਮਾਰਗਦਰਸ਼ਨ ਪ੍ਰਤੀ ਨਿਮਰ ਸ਼ੁਕਰਾਨਾ ਰੱਖਦੇ ਹਾਂ?',
      en: 'Do we cultivate humble gratitude toward the spiritual light that guides our life?',
    },
    acharana: {
      hi: 'आज हम प्रातःकाल उठकर सतगुरु वंदना करें और अहंकार त्यागकर हर कार्य सेवा व विनम्रता से करें।',
      pb: 'ਅੱਜ ਅਸੀਂ ਸਵੇਰੇ ਉੱਠ ਕੇ ਸਤਿਗੁਰੂ ਬੰਦਨਾ ਕਰੀਏ ਅਤੇ ਹੰਕਾਰ ਛੱਡ ਕੇ ਹਰ ਕੰਮ ਨਿਮਰਤਾ ਤੇ ਸੇਵਾ ਨਾਲ ਕਰੀਏ।',
      en: 'Begin today with respectful remembrance of the Satguru, letting go of pride in every interaction.',
    },
    samarpan: {
      hi: 'हे सतगुरु कबीर साहेब! हमारे हृदय में सदा आपकी पावन कृपा और सत्यनाम का प्रकाश बना रहे।',
      pb: 'ਹੇ ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ! ਸਾਡੇ ਹਿਰਦੇ ਵਿੱਚ ਸਦਾ ਤੁਹਾਡੀ ਪਾਵਨ ਕਿਰਪਾ ਅਤੇ ਸਤਯਨਾਮ ਦਾ ਪ੍ਰਕਾਸ਼ ਬਣਿਆ ਰਹੇ।',
      en: 'O Satguru Kabir Saheb! May Your gracious wisdom and the light of Satyanaam ever shine in our hearts.',
    },
  },
  {
    id: 'amritvani-2',
    order: 2,
    title: {
      hi: '२. प्रेम व करुणा की अमृतवाणी — ऐसी वाणी बोलिए',
      pb: '੨. ਪ੍ਰੇਮ ਤੇ ਦਇਆ ਦੀ ਅੰਮ੍ਰਿਤਬਾਣੀ — ਐਸੀ ਬਾਣੀ ਬੋਲੀਏ',
      en: '2. Nectar of Gentle Speech — Aisi Vaani Boliye',
    },
    lines: {
      hi: [
        'ऐसी वाणी बोलिए, मन का आपा खोय ।',
        'औरन को शीतल करै, आपहु शीतल होय ॥',
      ],
      pb: [
        'ਐਸੀ ਬਾਣੀ ਬੋਲੀਏ, ਮਨ ਕਾ ਆਪਾ ਖੋਯ ।',
        'ਔਰਨ ਕੋ ਸ਼ੀਤਲ ਕਰੈ, ਆਪਹੁ ਸ਼ੀਤਲ ਹੋਯ ॥',
      ],
      en: [
        'Aisi vaani boliye, man ka aapaa khoy |',
        'Auran ko sheetal karai, aapahu sheetal hoy ||',
      ],
    },
    shabdarth: [
      { word: 'मन का आपा', meaning: { hi: 'अहंकार, क्रोध व कड़वाहट', pb: 'ਹੰਕਾਰ, ਕ੍ਰੋਧ ਤੇ ਕੁੜੱਤਣ', en: 'Ego, pride, and harshness' } },
      { word: 'शीतल', meaning: { hi: 'शांत, मधुर व सुखदायी', pb: 'ਸ਼ਾਂਤ, ਮਿੱਠਾ ਤੇ ਸੁਖਦਾਈ', en: 'Cool, peaceful, and soothing' } },
    ],
    bhavarth: {
      hi: 'हमें अपने मन के अहंकार को त्यागकर ऐसी मधुर, विनम्र और प्रेमपूर्ण वाणी बोलनी चाहिए कि सुनने वालों के हृदय को शांति व शीतलता मिले और हमारा स्वयं का अंतःकरण भी शांत हो जाए।',
      pb: 'ਸਾਨੂੰ ਆਪਣੇ ਮਨ ਦਾ ਹੰਕਾਰ ਤਿਆਗ ਕੇ ਅਜਿਹੀ ਮਿੱਠੀ ਤੇ ਨਿਮਰ ਬਾਣੀ ਬੋਲਣੀ ਚਾਹੀਦੀ ਹੈ ਕਿ ਸੁਣਨ ਵਾਲਿਆਂ ਦੇ ਹਿਰਦੇ ਨੂੰ ਸ਼ਾਂਤੀ ਮਿਲੇ ਅਤੇ ਸਾਡਾ ਆਪਣਾ ਮਨ ਵੀ ਸ਼ੀਤਲ ਹੋ ਜਾਵੇ।',
      en: 'Setting aside ego, we should speak words so gentle and loving that they bring peace to others while cooling and calming our own heart as well.',
    },
    chintan: {
      hi: 'क्या हमारे शब्दों से किसी का मन शांत होता है या आहत? बोलने से पहले एक क्षण विचार करें।',
      pb: 'ਕੀ ਸਾਡੇ ਬੋਲਾਂ ਨਾਲ ਕਿਸੇ ਦਾ ਮਨ ਸ਼ਾਂਤ ਹੁੰਦਾ ਹੈ ਜਾਂ ਦੁਖੀ? ਬੋਲਣ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ ਪਲ ਸੋਚੀਏ।',
      en: 'Do our words bring calm or distress to others? Pause for a breath before speaking.',
    },
    acharana: {
      hi: 'आज हम परिवार, सहकर्मियों और परिचितों से अत्यंत विनम्र, धैर्यपूर्ण व मधुर स्वर में संवाद करें।',
      pb: 'ਅੱਜ ਅਸੀਂ ਪਰਿਵਾਰ ਅਤੇ ਸਭਨਾਂ ਨਾਲ ਬਹੁਤ ਨਿਮਰ, ਧੀਰਜਵਾਨ ਤੇ ਮਿੱਠੇ ਬੋਲਾਂ ਵਿੱਚ ਗੱਲਬਾਤ ਕਰੀਏ।',
      en: 'Practice soft, patient, and uplifting speech in every conversation today.',
    },
    samarpan: {
      hi: 'हे सत्यनाम दाता साहेब! हमारी रसना पर सदा सत्य, प्रेम और शीतलता का वास हो।',
      pb: 'ਹੇ ਸਤਯਨਾਮ ਦਾਤਾ ਸਾਹੇਬ! ਸਾਡੀ ਜ਼ੁਬਾਨ ਉੱਤੇ ਸਦਾ ਸੱਚ, ਪ੍ਰੇਮ ਅਤੇ ਸ਼ੀਤਲਤਾ ਦਾ ਵਾਸ ਹੋਵੇ।',
      en: 'O Giver of Satyanaam! May truth, love, and serenity always grace our speech.',
    },
  },
  {
    id: 'amritvani-3',
    order: 3,
    title: {
      hi: '३. अंतर-खोज अमृतवाणी — कस्तूरी कुंडल बसै',
      pb: '੩. ਅੰਤਰ-ਖੋਜ ਅੰਮ੍ਰਿਤਬਾਣੀ — ਕਸਤੂਰੀ ਕੁੰਡਲ ਬਸੈ',
      en: '3. Seeking Within — Kasturi Kundal Basai',
    },
    lines: {
      hi: [
        'कस्तूरी कुंडल बसै, मृग ढूँढै बन माँहि ।',
        'ऐसे घट घट साहेब है, दुनिया देखे नाँहि ॥',
      ],
      pb: [
        'ਕਸਤੂਰੀ ਕੁੰਡਲ ਬਸੈ, ਮ੍ਰਿਗ ਢੂੰਢੈ ਬਨ ਮਾਂਹਿ ।',
        'ਐਸੇ ਘਟ ਘਟ ਸਾਹੇਬ ਹੈ, ਦੁਨੀਆ ਦੇਖੇ ਨਾਂਹਿ ॥',
      ],
      en: [
        'Kasturi kundal basai, mrig dhoondhai ban maanhi |',
        'Aise ghat ghat Saheb hai, duniya dekhe naanhi ||',
      ],
    },
    shabdarth: [
      { word: 'कुंडल', meaning: { hi: 'नाभि (भीतर का केंद्र)', pb: 'ਨਾਭੀ (ਅੰਦਰੂਨੀ ਕੇਂਦਰ)', en: 'The inner navel / core within' } },
      { word: 'घट घट', meaning: { hi: 'प्रत्येक हृदय व प्राण के भीतर', pb: 'ਹਰ ਹਿਰਦੇ ਤੇ ਪ੍ਰਾਣ ਦੇ ਅੰਦਰ', en: 'Within every heart and being' } },
    ],
    bhavarth: {
      hi: 'जिस प्रकार कस्तूरी मृग की नाभि में ही सुगंध होती है, किंतु वह भ्रमवश उसे जंगल में खोजता फिरता है; ठीक उसी प्रकार अविनाशी साहेब (सत्यनाम) हर हृदय के भीतर विराजमान हैं, पर अज्ञान के कारण मनुष्य बाहर भटकता है।',
      pb: 'ਜਿਵੇਂ ਕਸਤੂਰੀ ਹਿਰਨ ਦੀ ਨਾਭੀ ਵਿੱਚ ਹੀ ਸੁਗੰਧ ਹੁੰਦੀ ਹੈ, ਪਰ ਉਹ ਭਰਮ ਕਰਕੇ ਜੰਗਲ ਵਿੱਚ ਲੱਭਦਾ ਫਿਰਦਾ ਹੈ; ਉਸੇ ਤਰ੍ਹਾਂ ਸਾਹੇਬ ਹਰ ਹਿਰਦੇ ਵਿੱਚ ਵੱਸਦੇ ਹਨ, ਪਰ ਮਨੁੱਖ ਬਾਹਰ ਭਟਕਦਾ ਹੈ।',
      en: 'Just as the musk fragrance resides within the deer itself yet it searches the forest in confusion, the Eternal Saheb dwells within every heart while humanity searches outwardly.',
    },
    chintan: {
      hi: 'हम सच्चे सुख और शांति की खोज बाहरी वस्तुओं में कर रहे हैं या अपने अंतःकरण में?',
      pb: 'ਅਸੀਂ ਸੱਚੇ ਸੁੱਖ ਅਤੇ ਸ਼ਾਂਤੀ ਦੀ ਖੋਜ ਬਾਹਰੀ ਵਸਤੂਆਂ ਵਿੱਚ ਕਰ ਰਹੇ ਹਾਂ ਜਾਂ ਆਪਣੇ ਹਿਰਦੇ ਵਿੱਚ?',
      en: 'Are we looking for lasting peace in outer possessions or cultivating it in stillness within?',
    },
    acharana: {
      hi: 'आज कम से कम १० मिनट आँखें मूँदकर मौन में बैठें और श्वास-श्वास में सत्यनाम का अनुभव करें।',
      pb: 'ਅੱਜ ਘੱਟੋ-ਘੱਟ ੧੦ ਮਿੰਟ ਅੱਖਾਂ ਬੰਦ ਕਰਕੇ ਮੌਨ ਵਿੱਚ ਬੈਠੋ ਅਤੇ ਹਰ ਸੁਆਸ ਵਿੱਚ ਸਤਯਨਾਮ ਦਾ ਸਿਮਰਨ ਕਰੋ।',
      en: 'Spend at least 10 quiet minutes in stillness today, tuning inward to the breath and Satyanaam.',
    },
    samarpan: {
      hi: 'हे घट-घट वासी सतगुरु कबीर साहेब! हमें अंतर्मुखी दृष्टि और सत्यनाम की जागृति प्रदान करें।',
      pb: 'ਹੇ ਘਟ-ਘਟ ਵਾਸੀ ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ! ਸਾਨੂੰ ਅੰਤਰਮੁਖੀ ਦ੍ਰਿਸ਼ਟੀ ਅਤੇ ਸਤਯਨਾਮ ਦੀ ਜਾਗ੍ਰਿਤੀ ਬਖਸ਼ੋ।',
      en: 'O Indwelling Satguru Kabir Saheb! Grant us inner vision and living awakening in Satyanaam.',
    },
  },
  {
    id: 'amritvani-4',
    order: 4,
    title: {
      hi: '४. सुमिरन अमृतवाणी — दुःख में सुमिरन सब करै',
      pb: '੪. ਸਿਮਰਨ ਅੰਮ੍ਰਿਤਬਾਣੀ — ਦੁੱਖ ਮੇਂ ਸੁਮਿਰਨ ਸਬ ਕਰੈ',
      en: '4. Constant Remembrance — Dukh Mein Sumiran',
    },
    lines: {
      hi: [
        'दुःख में सुमिरन सब करै, सुख में करै न कोय ।',
        'जो सुख में सुमिरन करै, तो दुःख काहे को होय ॥',
      ],
      pb: [
        'ਦੁੱਖ ਮੇਂ ਸੁਮਿਰਨ ਸਬ ਕਰੈ, ਸੁੱਖ ਮੇਂ ਕਰੈ ਨ ਕੋਯ ।',
        'ਜੋ ਸੁੱਖ ਮੇਂ ਸੁਮਿਰਨ ਕਰੈ, ਤੋ ਦੁੱਖ ਕਾਹੇ ਕੋ ਹੋਯ ॥',
      ],
      en: [
        'Dukh mein sumiran sab karai, sukh mein karai na koy |',
        'Jo sukh mein sumiran karai, to dukh kaahe ko hoy ||',
      ],
    },
    shabdarth: [
      { word: 'सुमिरन', meaning: { hi: 'सत्यनाम का निरंतर प्रेमपूर्ण स्मरण', pb: 'ਸਤਯਨਾਮ ਦਾ ਨਿਰੰਤਰ ਪ੍ਰੇਮਪੂਰਣ ਸਿਮਰਨ', en: 'Constant loving remembrance of Satyanaam' } },
      { word: 'काहे को', meaning: { hi: 'किस कारण से / फिर क्लेश नहीं रहता', pb: 'ਕਿਸ ਕਾਰਨ / ਫਿਰ ਦੁੱਖ ਨਹੀਂ ਰਹਿੰਦਾ', en: 'Why would sorrow ever arise' } },
    ],
    bhavarth: {
      hi: 'विपत्ति आने पर तो सभी परमात्मा और सतगुरु को याद करते हैं, किंतु सुख के समय भूल जाते हैं। यदि हम सुख और शांति के दिनों में भी सत्यनाम का सुमिरन बनाए रखें, तो दुःख और भय कभी हमें विचलित नहीं कर सकते।',
      pb: 'ਮੁਸੀਬਤ ਵੇਲੇ ਤਾਂ ਹਰ ਕੋਈ ਪਰਮਾਤਮਾ ਨੂੰ ਯਾਦ ਕਰਦਾ ਹੈ, ਪਰ ਸੁੱਖ ਵੇਲੇ ਭੁੱਲ ਜਾਂਦਾ ਹੈ। ਜੇਕਰ ਅਸੀਂ ਸੁੱਖ ਵਿੱਚ ਵੀ ਸਤਯਨਾਮ ਦਾ ਸਿਮਰਨ ਬਣਾਈ ਰੱਖੀਏ, ਤਾਂ ਦੁੱਖ ਕਦੇ ਨਹੀਂ ਸਤਾਉਂਦਾ।',
      en: 'In hardship everyone remembers the Divine, yet in comfort they forget. If we remain anchored in Satyanaam during times of joy and ease, sorrow loses its power over us.',
    },
    chintan: {
      hi: 'क्या हमारा सुमिरन केवल किसी इच्छा या संकट पर आधारित है, या यह हमारा सहज स्वभाव बन रहा है?',
      pb: 'ਕੀ ਸਾਡਾ ਸਿਮਰਨ ਕੇਵਲ ਕਿਸੇ ਮੁਸ਼ਕਲ ਤੇ ਨਿਰਭਰ ਹੈ, ਜਾਂ ਇਹ ਸਾਡਾ ਸਹਿਜ ਸੁਭਾਅ ਬਣ ਰਿਹਾ ਹੈ?',
      en: 'Is our remembrance tied only to crisis, or becoming our calm natural breath in joy as well?',
    },
    acharana: {
      hi: 'आज हर शुभ और सामान्य क्षण में मन ही मन "सत्यनाम साहेब" कहकर कृतज्ञता व्यक्त करें।',
      pb: 'ਅੱਜ ਹਰ ਚੰਗੇ ਅਤੇ ਸਧਾਰਨ ਪਲ ਵਿੱਚ ਮਨ ਹੀ ਮਨ "ਸਤਯਨਾਮ ਸਾਹੇਬ" ਕਹਿ ਕੇ ਸ਼ੁਕਰਾਨਾ ਕਰੋ।',
      en: 'Offer quiet gratitude with "Satyanaam Saheb" during ordinary happy moments throughout today.',
    },
    samarpan: {
      hi: 'हे करुणानिधान सतगुरु साहेब! सुख हो या दुःख, हमारी सुरति सदा आपके चरणों में लगी रहे।',
      pb: 'ਹੇ ਕਰੁਣਾਨਿਧਾਨ ਸਤਿਗੁਰੂ ਸਾਹੇਬ! ਸੁੱਖ ਹੋਵੇ ਜਾਂ ਦੁੱਖ, ਸਾਡੀ ਸੁਰਤਿ ਸਦਾ ਤੁਹਾਡੇ ਚਰਨਾਂ ਨਾਲ ਜੁੜੀ ਰਹੇ।',
      en: 'O Compassionate Satguru Saheb! In joy and trial alike, keep our awareness anchored at Your feet.',
    },
  },
  {
    id: 'amritvani-5',
    order: 5,
    title: {
      hi: '५. सात्विक संतोष अमृतवाणी — साईं इतना दीजिए',
      pb: '੫. ਸਾਤਵਿਕ ਸੰਤੋਖ ਅੰਮ੍ਰਿਤਬਾਣੀ — ਸਾਈਂ ਇਤਨਾ ਦੀਜੀਏ',
      en: '5. Contentment & Hospitality — Saai Itna Dijiye',
    },
    lines: {
      hi: [
        'साईं इतना दीजिए, जा में कुटुम समाय ।',
        'मैं भी भूखा ना रहूँ, साधु न भूखा जाय ॥',
      ],
      pb: [
        'ਸਾਈਂ ਇਤਨਾ ਦੀਜੀਏ, ਜਾ ਮੇਂ ਕੁਟੁੰਬ ਸਮਾਯ ।',
        'ਮੈਂ ਭੀ ਭੂਖਾ ਨਾ ਰਹੂੰ, ਸਾਧੂ ਨ ਭੂਖਾ ਜਾਯ ॥',
      ],
      en: [
        'Saai itnaa dijiye, jaa mein kutumb samaay |',
        'Main bhi bhookhaa naa rahoon, saadhu na bhookhaa jaay ||',
      ],
    },
    shabdarth: [
      { word: 'कुटुम', meaning: { hi: 'परिवार और आश्रित जन', pb: 'ਪਰਿਵਾਰ ਤੇ ਆਸ਼ਰਿਤ ਜੀਅ', en: 'Family and dependents' } },
      { word: 'साधु', meaning: { hi: 'संत, अतिथि एवं जरूरतमंद', pb: 'ਸੰਤ, ਮਹਿਮਾਨ ਅਤੇ ਲੋੜਵੰਦ', en: 'Saint, guest, and needy seeker' } },
    ],
    bhavarth: {
      hi: 'सतगुरु कबीर साहेब संतोष और सेवा की आदर्श प्रार्थना सिखाते हैं — हे प्रभु! हमें परिश्रम से इतना सात्विक निर्वाह दें कि परिवार का पोषण हो सके, हमारा मन तृष्णा से मुक्त रहे और द्वार पर आया कोई भी संत या अतिथि भूखा न लौटे।',
      pb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਸੰਤੋਖ ਤੇ ਸੇਵਾ ਦੀ ਆਦਰਸ਼ ਅਰਦਾਸ ਸਿਖਾਉਂਦੇ ਹਨ ਕਿ ਹੇ ਪ੍ਰਭੂ, ਸਾਨੂੰ ਇੰਨੀ ਕੁ ਸੁਖ-ਰੋਜ਼ੀ ਬਖਸ਼ੋ ਕਿ ਪਰਿਵਾਰ ਦਾ ਗੁਜ਼ਾਰਾ ਹੋਵੇ ਤੇ ਦਰ ਤੇ ਆਇਆ ਕੋਈ ਸੰਤ-ਲੋੜਵੰਦ ਭੁੱਖਾ ਨਾ ਜਾਵੇ।',
      en: 'Satguru Kabir Saheb teaches the ideal prayer of contentment and generosity: grant honest sustenance enough for family, so neither we nor any saint or guest at our door goes hungry.',
    },
    chintan: {
      hi: 'क्या हमारी आवश्यकताएँ सरल हैं और हम अपनी कमाई का एक अंश सेवा व परोपकार में बाँटते हैं?',
      pb: 'ਕੀ ਸਾਡੀਆਂ ਲੋੜਾਂ ਸਰਲ ਹਨ ਅਤੇ ਅਸੀਂ ਆਪਣੀ ਕਮਾਈ ਦਾ ਹਿੱਸਾ ਸੇਵਾ ਤੇ ਪਰਉਪਕਾਰ ਵਿੱਚ ਵੰਡਦੇ ਹਾਂ?',
      en: 'Are our daily needs simple, leaving room to share kindness and sustenance with others?',
    },
    acharana: {
      hi: 'आज किसी जरूरतमंद व्यक्ति, पक्षी या प्राणी को भोजन-जल अर्पित कर सात्विक सेवा का अभ्यास करें।',
      pb: 'ਅੱਜ ਕਿਸੇ ਲੋੜਵੰਦ ਵਿਅਕਤੀ, ਪੰਛੀ ਜਾਂ ਜੀਵ ਨੂੰ ਭੋਜਨ-ਜਲ ਅਰਪਣ ਕਰਕੇ ਸਾਤਵਿਕ ਸੇਵਾ ਕਰੋ।',
      en: 'Practice selfless service today by offering clean food or water to someone in need or to birds.',
    },
    samarpan: {
      hi: 'हे सत्यनाम दाता! हमें लोभ से बचाकर संतोष, दया और सेवा का अनमोल धन प्रदान करें।',
      pb: 'ਹੇ ਸਤਯਨਾਮ ਦਾਤਾ! ਸਾਨੂੰ ਲਾਲਚ ਤੋਂ ਬਚਾ ਕੇ ਸੰਤੋਖ, ਦਇਆ ਅਤੇ ਸੇਵਾ ਦਾ ਅਮੁੱਲ ਧਨ ਬਖਸ਼ੋ।',
      en: 'O Bestower of Satyanaam! Guard us from greed and bless us with contentment, mercy, and service.',
    },
  },
];

export const AmritvaniSangrahView: React.FC<AmritvaniSangrahViewProps> = ({ language }) => {
  const { theme, isDarkMode } = useAppTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [syncVersion, setSyncVersion] = useState(0);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedStageById, setExpandedStageById] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const refresh = () => setSyncVersion((v) => v + 1);
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key.includes('saheb_world_injected_data') || e.key.includes('sahebworld_admin_slot')) {
        refresh();
      }
    };
    window.addEventListener(SAHEB_DATA_UPDATED_EVENT, refresh);
    window.addEventListener(ADMIN_SLOTS_UPDATED_EVENT, refresh);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(SAHEB_DATA_UPDATED_EVENT, refresh);
      window.removeEventListener(ADMIN_SLOTS_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', onStorage);
      speechReciter.stop();
    };
  }, []);

  const allEntries = useMemo<AmritvaniEntry[]>(() => {
    const injectedChapters = getInjectedGranthChapters('slot-12-master-granth') || [];
    const injectedList: AmritvaniEntry[] = [];
    let seq = 1;
    injectedChapters.forEach((ch) => {
      ch.verses.forEach((v, vIdx) => {
        const defaultChintan = {
          hi: 'इस पावन अमृतवाणी पर शांत अंतर्मन से चिंतन करें और सत्यनाम सुमिरन बढ़ाएं।',
          pb: 'ਇਸ ਪਾਵਨ ਅੰਮ੍ਰਿਤਬਾਣੀ ਉੱਤੇ ਸ਼ਾਂਤ ਮਨ ਨਾਲ ਚਿੰਤਨ ਕਰੋ ਅਤੇ ਸਤਯਨਾਮ ਸਿਮਰਨ ਵਧਾਓ।',
          en: 'Contemplate peacefully on this sacred Amritvani and deepen your Satyanaam remembrance.',
        };
        const defaultAcharan = {
          hi: 'आज हम विनम्रता, सत्य और सात्विक आचरण के साथ अपना प्रत्येक कर्तव्य निभाएं।',
          pb: 'ਅੱਜ ਅਸੀਂ ਨਿਮਰਤਾ, ਸੱਚ ਅਤੇ ਸਾਤਵਿਕ ਆਚਰਣ ਨਾਲ ਆਪਣਾ ਹਰ ਫ਼ਰਜ਼ ਨਿਭਾਈਏ।',
          en: 'Practice humility, truthfulness, and pure conduct in every duty today.',
        };
        const defaultSamarpan = {
          hi: 'हे सतगुरु कबीर साहेब! हमें सदा सत्यनाम के पावन प्रकाश में स्थिर रखें।',
          pb: 'ਹੇ ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ! ਸਾਨੂੰ ਸਦਾ ਸਤਯਨਾਮ ਦੇ ਪਾਵਨ ਪ੍ਰਕਾਸ਼ ਵਿੱਚ ਸਥਿਰ ਰੱਖੋ।',
          en: 'O Satguru Kabir Saheb! Keep us steadfast in the luminous grace of Satyanaam.',
        };
        const bhavarthHi = v.saralBhavarth?.hi || v.bhavarth?.hi || ch.description.hi || '';
        const bhavarthPb = v.saralBhavarth?.pb || v.bhavarth?.pb || bhavarthHi;
        const bhavarthEn = v.englishTranslation || v.saralBhavarth?.en || v.bhavarth?.en || bhavarthHi;

        const shabdarthHi = v.shabdarth?.hi || [];
        const shabdarth = shabdarthHi.map((pair, sIdx) => ({
          word: pair.word,
          meaning: {
            hi: pair.meaning,
            pb: v.shabdarth?.pb?.[sIdx]?.meaning || pair.meaning,
            en: v.shabdarth?.en?.[sIdx]?.meaning || pair.meaning,
          },
        }));

        injectedList.push({
          id: `inj-amritvani-${ch.id}-${v.id}-${vIdx}`,
          order: seq++,
          title: ch.verses.length > 1
            ? {
                hi: `${ch.title.hi} (${vIdx + 1})`,
                pb: `${ch.title.pb} (${vIdx + 1})`,
                en: `${ch.title.en} (${vIdx + 1})`,
              }
            : ch.title,
          lines: v.lines,
          shabdarth,
          bhavarth: { hi: bhavarthHi, pb: bhavarthPb, en: bhavarthEn },
          chintan: v.contemplation || defaultChintan,
          acharana: v.practicalApplication || defaultAcharan,
          samarpan: v.samarpanPrayer || defaultSamarpan,
          isInjected: true,
        });
      });
    });

    return [...injectedList, ...BUILTIN_AMRITVANI_ENTRIES];
  }, [syncVersion]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allEntries;
    return allEntries.filter((entry) => {
      const hay = [
        entry.title.hi,
        entry.title.pb,
        entry.title.en,
        ...entry.lines.hi,
        ...entry.lines.pb,
        ...entry.lines.en,
        entry.bhavarth.hi,
        entry.bhavarth.pb,
        entry.bhavarth.en,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [allEntries, searchQuery]);

  const handleToggleAudio = (entry: AmritvaniEntry) => {
    sacredHaptics.lightTap();
    if (speakingId === entry.id) {
      speechReciter.stop();
      setSpeakingId(null);
      return;
    }
    const verseText = (entry.lines[language]?.length ? entry.lines[language] : entry.lines.hi).join('\n');
    const meaningText = entry.bhavarth[language] || entry.bhavarth.hi;
    const textToSpeak = `${verseText}\n\n${meaningText}`;
    setSpeakingId(entry.id);
    speechReciter.speak(
      textToSpeak,
      language,
      () => setSpeakingId(null),
      () => setSpeakingId(null)
    );
  };

  const handleCopyEntry = async (entry: AmritvaniEntry) => {
    sacredHaptics.lightTap();
    const lines = (entry.lines[language]?.length ? entry.lines[language] : entry.lines.hi).join('\n');
    const bhavarth = entry.bhavarth[language] || entry.bhavarth.hi;
    const formatted = buildStandardShareText({
      text: `${lines}\n\n${bhavarth}`,
      language,
      source:
        language === 'pb'
          ? 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਅੰਮ੍ਰਿਤਬਾਣੀ ਸੰਗ੍ਰਹਿ'
          : language === 'en'
          ? 'Satguru Kabir Amritvani Sangrah'
          : 'सतगुरु कबीर अमृतवाणी संग्रह',
    });
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedId(entry.id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {}
  };

  const toggleFiveStep = (id: string) => {
    setExpandedStageById((prev) => ({
      ...prev,
      [id]: !(prev[id] ?? true),
    }));
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-5 pb-10 animate-fadeIn">
      {/* Sacred Banner */}
      <div
        style={{
          background: isDarkMode
            ? 'linear-gradient(135deg, rgba(139,37,0,0.28), rgba(217,119,6,0.14))'
            : 'linear-gradient(135deg, #FFFDF7, #FEF3C7)',
          borderColor: theme.accentGold,
          color: theme.textPrimary,
        }}
        className="rounded-3xl border-2 p-5 sm:p-7 shadow-lg space-y-3 text-center"
      >
        <div
          style={{ color: theme.sacredMaroon }}
          className="text-xs sm:text-sm font-black font-serif tracking-wide"
        >
          {language === 'pb' ? '🌹 ।। ਸਤਯਨਾਮ ।। 🌹' : language === 'en' ? '🌹 || Satyanaam || 🌹' : '🌹 ।। सत्यनाम ।। 🌹'}
        </div>
        <h2
          style={{ color: theme.sacredMaroon }}
          className="text-xl sm:text-3xl font-black font-serif leading-tight"
        >
          {language === 'pb'
            ? 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਅੰਮ੍ਰਿਤਬਾਣੀ ਸੰਗ੍ਰਹਿ'
            : language === 'en'
            ? 'Satguru Kabir Amritvani Sangrah'
            : 'सतगुरु कबीर अमृतवाणी संग्रह'}
        </h2>
        <p className="text-xs sm:text-sm font-serif opacity-90 max-w-2xl mx-auto leading-relaxed">
          {language === 'pb'
            ? 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀਆਂ ਅਮਰ ਅੰਮ੍ਰਿਤ ਬਾਣੀਆਂ — ੫-ਪੜਾਵੀ ਵਿਆਖਿਆ (ਸ਼ਬਦਾਰਥ, ਭਾਵਾਰਥ, ਚਿੰਤਨ, ਆਚਰਣ, ਸਮਰਪਣ) ਅਤੇ ਪਾਵਨ ਆਡੀਓ ਪਾਠ ਸਹਿਤ।'
            : language === 'en'
            ? 'Sacred collection of Satguru Kabir Saheb’s nectar verses with 5-stage commentary (Word Meanings, Bhavarth, Contemplation, Practice, Prayer) and audio recitation.'
            : 'सतगुरु कबीर साहेब की पावन अमृतवाणियाँ — ५-चरणीय पावन व्याख्या (शब्दार्थ, भावार्थ, चिंतन, आचरण, समर्पण प्रार्थना) एवं मधुर श्रवण पाठ सहित।'}
        </p>

        {/* Search Filter */}
        <div className="max-w-xl mx-auto pt-2 relative">
          <Search className="w-4 h-4 opacity-60 absolute left-3.5 top-1/2 -translate-y-1/2 mt-1 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              language === 'pb'
                ? 'ਅੰਮ੍ਰਿਤਬਾਣੀ, ਸ਼ਬਦ ਜਾਂ ਭਾਵਾਰਥ ਖੋਜੋ...'
                : language === 'en'
                ? 'Search Amritvani verses or meanings...'
                : 'अमृतवाणी, शब्द या भावार्थ खोजें...'
            }
            style={{
              backgroundColor: isDarkMode ? '#14110E' : '#FFFFFF',
              borderColor: theme.cardBorder,
              color: theme.textPrimary,
            }}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-serif outline-none focus:ring-2 focus:ring-amber-500/40"
          />
        </div>
      </div>

      {/* Verses List */}
      <div className="space-y-5">
        {filteredEntries.map((entry, idx) => {
          const isSpeaking = speakingId === entry.id;
          const isCopied = copiedId === entry.id;
          const isExpanded = expandedStageById[entry.id] ?? true;
          const verseLines = entry.lines[language]?.length ? entry.lines[language] : entry.lines.hi;

          return (
            <article
              key={entry.id}
              style={{
                backgroundColor: theme.cardBg,
                borderColor: entry.isInjected ? theme.accentGold : theme.cardBorder,
                color: theme.textPrimary,
              }}
              className="rounded-3xl border-2 p-5 sm:p-7 shadow-md space-y-4"
            >
              {/* Title Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3" style={{ borderColor: theme.cardBorder }}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    style={{ backgroundColor: theme.accentGoldLight, color: theme.sacredMaroon }}
                    className="px-2.5 py-1 rounded-xl text-xs font-mono font-bold shrink-0"
                  >
                    #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3
                    style={{ color: theme.sacredMaroon }}
                    className="text-base sm:text-lg font-black font-serif leading-snug"
                  >
                    {entry.title[language] || entry.title.hi}
                  </h3>
                  {entry.isInjected && (
                    <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 shrink-0">
                      <Sparkles className="w-3 h-3 inline mr-0.5" />
                      {language === 'pb' ? 'ਨਵੀਂ ਬਾਣੀ' : language === 'en' ? 'Added Vani' : 'नई प्रविष्टि'}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleAudio(entry)}
                    style={{
                      backgroundColor: isSpeaking ? theme.buttonPrimaryBg : theme.stepActiveBg,
                      borderColor: theme.accentGold,
                      color: isSpeaking ? theme.buttonPrimaryText : theme.sacredMaroon,
                    }}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold font-serif inline-flex items-center gap-1.5 cursor-pointer transition hover:opacity-90"
                  >
                    {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span>
                      {isSpeaking
                        ? language === 'pb'
                          ? 'ਰੋਕੋ'
                          : language === 'en'
                          ? 'Stop'
                          : 'रोकें'
                        : language === 'pb'
                        ? 'ਸੁਣੋ'
                        : language === 'en'
                        ? 'Listen'
                        : 'सुनें'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyEntry(entry)}
                    style={{
                      backgroundColor: theme.bgSecondary,
                      borderColor: theme.cardBorder,
                      color: theme.textPrimary,
                    }}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold font-serif inline-flex items-center gap-1.5 cursor-pointer transition hover:opacity-90"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>
                      {isCopied
                        ? language === 'pb'
                          ? 'ਕਾਪੀ ਹੋਇਆ'
                          : language === 'en'
                          ? 'Copied'
                          : 'कॉपी हुआ'
                        : language === 'pb'
                        ? 'ਕਾਪੀ'
                        : language === 'en'
                        ? 'Copy'
                        : 'कॉपी'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Sacred Verse Box */}
              <div
                style={{
                  backgroundColor: isDarkMode ? 'rgba(217,119,6,0.08)' : '#FFFDF5',
                  borderColor: theme.accentGold,
                }}
                className="p-4 sm:p-5 rounded-2xl border text-center space-y-1.5"
              >
                {verseLines.map((line, lIdx) => (
                  <p
                    key={lIdx}
                    style={{ color: theme.sacredMaroon }}
                    className="text-base sm:text-xl font-bold font-serif leading-relaxed"
                  >
                    {line}
                  </p>
                ))}
              </div>

              {/* Toggle 5-Step Explanation */}
              <button
                type="button"
                onClick={() => toggleFiveStep(entry.id)}
                className="flex items-center gap-1.5 text-xs font-bold font-serif text-amber-800 dark:text-amber-300 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>
                  {language === 'pb'
                    ? '੫-ਪੜਾਵੀ ਪਾਵਨ ਵਿਆਖਿਆ'
                    : language === 'en'
                    ? '5-Stage Sacred Commentary'
                    : '५-चरणीय पावन व्याख्या'}
                </span>
                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {isExpanded && (
                <div className="grid grid-cols-1 gap-3 pt-1">
                  {entry.shabdarth.length > 0 && (
                    <div
                      style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder }}
                      className="p-3.5 rounded-2xl border space-y-1.5"
                    >
                      <h4 className="text-xs font-black font-serif text-amber-800 dark:text-amber-300">
                        {language === 'pb' ? '१. ਸ਼ਬਦਾਰਥ' : language === 'en' ? '1. Word Meanings (Shabdarth)' : '१. शब्दार्थ'}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {entry.shabdarth.map((item, sIdx) => (
                          <span
                            key={sIdx}
                            style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder }}
                            className="px-2.5 py-1 rounded-xl border text-xs font-serif"
                          >
                            <b style={{ color: theme.sacredMaroon }}>{item.word}:</b>{' '}
                            {item.meaning[language] || item.meaning.hi}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {Boolean(entry.bhavarth[language] || entry.bhavarth.hi) && (
                    <div
                      style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder }}
                      className="p-3.5 rounded-2xl border space-y-1"
                    >
                      <h4 className="text-xs font-black font-serif text-amber-800 dark:text-amber-300">
                        {language === 'pb' ? '२. ਸਰਲ ਭਾਵਾਰਥ' : language === 'en' ? '2. Spiritual Meaning (Bhavarth)' : '२. सरल भावार्थ'}
                      </h4>
                      <p className="text-xs sm:text-sm font-serif leading-relaxed">
                        {entry.bhavarth[language] || entry.bhavarth.hi}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div
                      style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder }}
                      className="p-3.5 rounded-2xl border space-y-1"
                    >
                      <h4 className="text-xs font-black font-serif text-amber-800 dark:text-amber-300">
                        {language === 'pb' ? '३. ਦੈਨਿਕ ਚਿੰਤਨ' : language === 'en' ? '3. Daily Contemplation' : '३. दैनिक चिंतन'}
                      </h4>
                      <p className="text-xs font-serif leading-relaxed opacity-90">
                        {entry.chintan[language] || entry.chintan.hi}
                      </p>
                    </div>

                    <div
                      style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder }}
                      className="p-3.5 rounded-2xl border space-y-1"
                    >
                      <h4 className="text-xs font-black font-serif text-amber-800 dark:text-amber-300">
                        {language === 'pb' ? '४. ਵਿਵਹਾਰਿਕ ਆਚਰਣ' : language === 'en' ? '4. Practical Conduct' : '४. व्यावहारिक आचरण'}
                      </h4>
                      <p className="text-xs font-serif leading-relaxed opacity-90">
                        {entry.acharana[language] || entry.acharana.hi}
                      </p>
                    </div>

                    <div
                      style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder }}
                      className="p-3.5 rounded-2xl border space-y-1"
                    >
                      <h4 className="text-xs font-black font-serif text-amber-800 dark:text-amber-300">
                        {language === 'pb' ? '५. ਸਮਰਪਣ ਪ੍ਰਾਰਥਨਾ' : language === 'en' ? '5. Surrender Prayer' : '५. समर्पण प्रार्थना'}
                      </h4>
                      <p className="text-xs font-serif leading-relaxed opacity-90">
                        {entry.samarpan[language] || entry.samarpan.hi}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}

        {filteredEntries.length === 0 && (
          <div
            style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder }}
            className="p-8 rounded-3xl border text-center font-serif text-sm opacity-80"
          >
            {language === 'pb'
              ? 'ਕੋਈ ਮੇਲ ਖਾਂਦੀ ਅੰਮ੍ਰਿਤਬਾਣੀ ਨਹੀਂ ਮਿਲੀ।'
              : language === 'en'
              ? 'No matching Amritvani verses found.'
              : 'कोई मेल खाती अमृतवाणी नहीं मिली।'}
          </div>
        )}
      </div>

      {/* Bottom Sacred Bandagi Footer */}
      <div className="text-center pt-2 text-xs sm:text-sm font-black font-serif" style={{ color: theme.sacredMaroon }}>
        {language === 'pb' ? '।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।।' : language === 'en' ? '|| Saheb Bandagi Saheb ||' : '।। साहेब बंदगी साहेब ।।'}
      </div>
    </div>
  );
};

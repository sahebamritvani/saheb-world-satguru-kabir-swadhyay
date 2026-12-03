import React, { useState, useEffect, useRef } from 'react';
import {
  Award,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ChevronRight,
  Download,
  User,
  BookOpen,
} from 'lucide-react';
import { AppView, Language, SACRED_BRANDING } from '../types';
import { useAppTheme } from '../theme/ThemeContext';
import { sacredHaptics } from '../services/haptics';


interface KabirGyanQuizProps {
  language: Language;
  onSelectLanguage?: (lang: Language) => void;
  onNavigateView: (view: AppView) => void;
  onClose: () => void;
}

interface QuizQuestionItem {
  id: string;
  question: Record<Language, string>;
  options: Record<Language, string[]>;
  correctIndex: number;
  explanation: Record<Language, string>;
}

const QUIZ_QUESTIONS: QuizQuestionItem[] = [
  {
    id: 'q1-lahartara',
    question: {
      hi: 'सतगुरु कबीर साहेब का पावन प्राकट्य किस सरोवर में हुआ था?',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦਾ ਪਾਵਨ ਪ੍ਰਕਾਸ਼ ਕਿਸ ਸਰੋਵਰ ਵਿੱਚ ਹੋਇਆ ਸੀ?',
      en: 'In which sacred pond did Satguru Kabir Saheb manifest?',
    },
    options: {
      hi: ['लहरतारा (काशी)', 'मानसरोवर', 'पुष्कर', 'त्रिवेणी'],
      pb: ['ਲਹਿਰਤਾਰਾ (ਕਾਸ਼ੀ)', 'ਮਾਨਸਰੋਵਰ', 'ਪੁਸ਼ਕਰ', 'ਤ੍ਰਿਵੇਣੀ'],
      en: ['Lahartara (Kashi)', 'Mansarovar', 'Pushkar', 'Triveni'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'ज्येष्ठ शुक्ल पूर्णिमा, संवत १४५५ (सन् १३९८) को काशी के पावन लहरतारा तालाब में कमल पुष्प पर सतगुरु कबीर साहेब का प्राकट्य हुआ था।',
      pb: 'ਜੇਠ ਸੁਦੀ ਪੂਰਨਮਾਸ਼ੀ, ਸੰਮਤ ੧੪੫੫ (੧੩੯੮ ਈ.) ਨੂੰ ਕਾਸ਼ੀ ਦੇ ਪਾਵਨ ਲਹਿਰਤਾਰਾ ਸਰੋਵਰ ਵਿੱਚ ਕਮਲ ਫੁੱਲ ਉੱਤੇ ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਪ੍ਰਗਟ ਹੋਏ ਸਨ।',
      en: 'On Jyeshtha Shukla Purnima in 1398 CE, Satguru Kabir Saheb manifested upon a blooming lotus in the sacred Lahartara pond in Kashi.',
    },
  },
  {
    id: 'q2-dharmadas',
    question: {
      hi: "सतगुरु कबीर साहेब ने किस शिष्य को 'वंश बयालीस' का वरदान दिया था?",
      pb: "ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਕਿਸ ਸ਼ਿਸ਼ ਨੂੰ 'ਵੰਸ਼ ਬਿਆਲੀ' ਦਾ ਵਰਦਾਨ ਦਿੱਤਾ ਸੀ?",
      en: "Which disciple did Satguru Kabir Saheb bless with the 'Vansh Bayalis' lineage?",
    },
    options: {
      hi: ['धनी धर्मदास साहेब जी', 'कमाल साहेब जी', 'सुरति गोपाल साहेब जी', 'भगवानदास साहेब जी'],
      pb: ['ਧਨੀ ਧਰਮਦਾਸ ਸਾਹੇਬ ਜੀ', 'ਕਮਾਲ ਸਾਹੇਬ ਜੀ', 'ਸੁਰਤਿ ਗੋਪਾਲ ਸਾਹੇਬ ਜੀ', 'ਭਗਵਾਨਦਾਸ ਸਾਹੇਬ ਜੀ'],
      en: ['Dhani Dharmadas Saheb Ji', 'Kamal Saheb Ji', 'Surati Gopal Saheb Ji', 'Bhagwandas Saheb Ji'],
    },
    correctIndex: 0,
    explanation: {
      hi: "सतगुरु कबीर साहेब ने अपने परम शिष्य धनी धर्मदास साहेब जी और माता आमिनी देवी की अनन्य भक्ति से प्रसन्न होकर ४२ पीढ़ियों के 'वंश बयालीस' का वरदान दिया था।",
      pb: "ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਧਨੀ ਧਰਮਦਾਸ ਸਾਹੇਬ ਜੀ ਅਤੇ ਮਾਤਾ ਆਮਿਨੀ ਦੇਵੀ ਦੀ ਭਗਤੀ ਤੋਂ ਪ੍ਰਸੰਨ ਹੋ ਕੇ ੪੨ ਪੀੜ੍ਹੀਆਂ ਦੇ 'ਵੰਸ਼ ਬਿਆਲੀ' ਦਾ ਵਰਦਾਨ ਦਿੱਤਾ ਸੀ।",
      en: "Pleased with the supreme devotion of Dhani Dharmadas Saheb Ji and Mata Amini Devi, Satguru Kabir Saheb granted the boon of the 42-generation 'Vansh Bayalis' lineage.",
    },
  },
  {
    id: 'q3-damakheda-founder',
    question: {
      hi: 'कबीर धर्मनगर दामाखेड़ा गद्दी की स्थापना किस वंशाचार्य ने की थी?',
      pb: 'ਕਬੀਰ ਧਰਮਨਗਰ ਦਾਮਾਖੇੜਾ ਗੱਦੀ ਦੀ ਸਥਾਪਨਾ ਕਿਸ ਵੰਸ਼ਾਚਾਰੀਆ ਨੇ ਕੀਤੀ ਸੀ?',
      en: 'Which Vanshacharya founded the Kabir Dharmanagar Damakheda Gaddi?',
    },
    options: {
      hi: [
        '१२वें वंशाचार्य उग्र नाम साहेब जी',
        'प्रथम वंशाचार्य चूड़ामणि नाम साहेब जी',
        '८वें वंशाचार्य हक़ नाम साहेब जी',
        '४थे वंशाचार्य प्रमोदगुरु साहेब जी',
      ],
      pb: [
        '੧੨ਵੇਂ ਵੰਸ਼ਾਚਾਰੀਆ ਉਗਰ ਨਾਮ ਸਾਹੇਬ ਜੀ',
        'ਪਹਿਲੇ ਵੰਸ਼ਾਚਾਰੀਆ ਚੂੜਾਮਣੀ ਨਾਮ ਸਾਹੇਬ ਜੀ',
        '੮ਵੇਂ ਵੰਸ਼ਾਚਾਰੀਆ ਹੱਕ ਨਾਮ ਸਾਹੇਬ ਜੀ',
        '੪ਥੇ ਵੰਸ਼ਾਚਾਰੀਆ ਪ੍ਰਮੋਦਗੁਰੂ ਸਾਹੇਬ ਜੀ',
      ],
      en: [
        '12th Vanshacharya Ugra Naam Saheb Ji',
        '1st Vanshacharya Chudamani Naam Saheb Ji',
        '8th Vanshacharya Haq Naam Saheb Ji',
        '4th Vanshacharya Pramodguru Saheb Ji',
      ],
    },
    correctIndex: 0,
    explanation: {
      hi: 'कबीर धर्मनगर दामाखेड़ा की पावन मुख्य गद्दी की स्थापना १२वें वंशाचार्य पंथ श्री उग्र नाम साहेब जी द्वारा की गई थी।',
      pb: 'ਕਬੀਰ ਧਰਮਨਗਰ ਦਾਮਾਖੇੜਾ ਦੀ ਪਾਵਨ ਮੁੱਖ ਗੱਦੀ ਦੀ ਸਥਾਪਨਾ ੧੨ਵੇਂ ਵੰਸ਼ਾਚਾਰੀਆ ਪੰਥ ਸ੍ਰੀ ਉਗਰ ਨਾਮ ਸਾਹੇਬ ਜੀ ਨੇ ਕੀਤੀ ਸੀ।',
      en: 'The sacred seat at Kabir Dharmanagar Damakheda was established by the 12th Vanshacharya, Panth Shri Ugra Naam Saheb Ji.',
    },
  },
  {
    id: 'q4-present-acharya',
    question: {
      hi: 'कबीर धर्मनगर दामाखेड़ा के वर्तमान १५वें वंशाचार्य कौन हैं?',
      pb: 'ਕਬੀਰ ਧਰਮਨਗਰ ਦਾਮਾਖੇੜਾ ਦੇ ਵਰਤਮਾਨ ੧੫ਵੇਂ ਵੰਸ਼ਾਚਾਰੀਆ ਕੌਣ ਹਨ?',
      en: 'Who is the present 15th Vanshacharya of Kabir Dharmanagar Damakheda?',
    },
    options: {
      hi: [
        'पंथ श्री हुजूर प्रकाशमुनि नाम साहेब जी',
        'पंथ श्री हुजूर उदितमुनि नाम साहेब जी',
        'गृन्धमुनि नाम साहेब जी',
        'दया नाम साहेब जी',
      ],
      pb: [
        'ਪੰਥ ਸ੍ਰੀ ਹਜ਼ੂਰ ਪ੍ਰਕਾਸ਼ਮੁਨੀ ਨਾਮ ਸਾਹੇਬ ਜੀ',
        'ਪੰਥ ਸ੍ਰੀ ਹਜ਼ੂਰ ਉਦਿਤਮੁਨੀ ਨਾਮ ਸਾਹੇਬ ਜੀ',
        'ਗ੍ਰਿੰਧਮੁਨੀ ਨਾਮ ਸਾਹੇਬ ਜੀ',
        'ਦਯਾ ਨਾਮ ਸਾਹੇਬ ਜੀ',
      ],
      en: [
        'Panth Shri Huzoor Prakashmuni Naam Saheb Ji',
        'Panth Shri Huzoor Uditmuni Naam Saheb Ji',
        'Grindhmuni Naam Saheb Ji',
        'Daya Naam Saheb Ji',
      ],
    },
    correctIndex: 0,
    explanation: {
      hi: 'पंथ श्री हुजूर प्रकाशमुनि नाम साहेब जी वर्तमान १५वें वंशाचार्य हैं, जो दामाखेड़ा गद्दी से संपूर्ण विश्व में सत्यनाम एवं नशामुक्ति का संदेश दे रहे हैं।',
      pb: 'ਪੰਥ ਸ੍ਰੀ ਹਜ਼ੂਰ ਪ੍ਰਕਾਸ਼ਮੁਨੀ ਨਾਮ ਸਾਹੇਬ ਜੀ ਵਰਤਮਾਨ ੧੫ਵੇਂ ਵੰਸ਼ਾਚਾਰੀਆ ਹਨ, ਜੋ ਦਾਮਾਖੇੜਾ ਗੱਦੀ ਤੋਂ ਸਤਯਨਾਮ ਅਤੇ ਨਸ਼ਾ-ਮੁਕਤੀ ਦਾ ਸੰਦੇਸ਼ ਦੇ ਰਹੇ ਹਨ।',
      en: 'Panth Shri Huzoor Prakashmuni Naam Saheb Ji is the current 15th Vanshacharya guiding the global Kabir Panth from Damakheda.',
    },
  },
  {
    id: 'q5-chauka-aarti',
    question: {
      hi: "कबीर पंथ के 'सात्विक यज्ञ' को किस नाम से जाना जाता है?",
      pb: "ਕਬੀਰ ਪੰਥ ਦੇ 'ਸਾਤਵਿਕ ਯੱਗ' ਨੂੰ ਕਿਸ ਨਾਮ ਨਾਲ ਜਾਣਿਆ ਜਾਂਦਾ ਹੈ?",
      en: "By what name is the non-violent 'Satvik Yagya' of Kabir Panth known?",
    },
    options: {
      hi: ['चौका-आरती', 'हवन यज्ञ', 'दीपदान', 'अभिषेक'],
      pb: ['ਚੌਕਾ-ਆਰਤੀ', 'ਹਵਨ ਯੱਗ', 'ਦੀਪਦਾਨ', 'ਅਭਿਸ਼ੇਕ'],
      en: ['Chauka-Aarti', 'Havan Yagya', 'Deepdaan', 'Abhishek'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'कबीर पंथ में चौका-आरती को अहिंसक सात्विक यज्ञ कहा गया है, जो आत्मा की शुद्धि और सतगुरु के प्रति कृतज्ञता का पावन अनुष्ठान है।',
      pb: 'ਕਬੀਰ ਪੰਥ ਵਿੱਚ ਚੌਕਾ-ਆਰਤੀ ਨੂੰ ਅਹਿੰਸਕ ਸਾਤਵਿਕ ਯੱਗ ਕਿਹਾ ਜਾਂਦਾ ਹੈ, ਜੋ ਆਤਮਾ ਦੀ ਸ਼ੁੱਧੀ ਅਤੇ ਸਤਗੁਰੂ ਪ੍ਰਤੀ ਸ਼ਰਧਾ ਦਾ ਪਵਿੱਤਰ ਅਨੁਸ਼ਠਾਨ ਹੈ।',
      en: 'In Kabir Panth, Chauka-Aarti is celebrated as the non-violent Satvik Yagya for spiritual purification and gratitude to Satguru.',
    },
  },
  {
    id: 'q6-first-vanshacharya',
    question: {
      hi: "'वंश बयालीस' परंपरा के प्रथम वंशाचार्य और धनी धर्मदास साहेब जी के सुपुत्र कौन थे?",
      pb: "'ਵੰਸ਼ ਬਿਆਲੀ' ਪਰੰਪਰਾ ਦੇ ਪਹਿਲੇ ਵੰਸ਼ਾਚਾਰੀਆ ਅਤੇ ਧਨੀ ਧਰਮਦਾਸ ਸਾਹੇਬ ਜੀ ਦੇ ਸਪੁੱਤਰ ਕੌਣ ਸਨ?",
      en: "Who was the 1st Vanshacharya of the 'Vansh Bayalis' lineage and son of Dhani Dharmadas Saheb Ji?",
    },
    options: {
      hi: [
        'पंथ श्री चूड़ामणि (मुक्तामणि) नाम साहेब जी',
        'सुदर्शन नाम साहेब जी',
        'कुलपति नाम साहेब जी',
        'उग्र नाम साहेब जी',
      ],
      pb: [
        'ਪੰਥ ਸ੍ਰੀ ਚੂੜਾਮਣੀ (ਮੁਕਤਾਮਣੀ) ਨਾਮ ਸਾਹੇਬ ਜੀ',
        'ਸੁਦਰਸ਼ਨ ਨਾਮ ਸਾਹੇਬ ਜੀ',
        'ਕੁਲਪਤੀ ਨਾਮ ਸਾਹੇਬ ਜੀ',
        'ਉਗਰ ਨਾਮ ਸਾਹੇਬ ਜੀ',
      ],
      en: [
        'Panth Shri Chudamani (Muktamani) Naam Saheb Ji',
        'Sudarshan Naam Saheb Ji',
        'Kulpati Naam Saheb Ji',
        'Ugra Naam Saheb Ji',
      ],
    },
    correctIndex: 0,
    explanation: {
      hi: 'धनी धर्मदास साहेब जी एवं माता आमिनी देवी के सुपुत्र पंथ श्री चूड़ामणि (मुक्तामणि) नाम साहेब जी वंश बयालीस परंपरा के प्रथम वंशाचार्य थे।',
      pb: 'ਧਨੀ ਧਰਮਦਾਸ ਸਾਹੇਬ ਜੀ ਅਤੇ ਮਾਤਾ ਆਮਿਨੀ ਦੇਵੀ ਦੇ ਸਪੁੱਤਰ ਪੰਥ ਸ੍ਰੀ ਚੂੜਾਮਣੀ (ਮੁਕਤਾਮਣੀ) ਨਾਮ ਸਾਹੇਬ ਜੀ ਵੰਸ਼ ਬਿਆਲੀ ਪਰੰਪਰਾ ਦੇ ਪਹਿਲੇ ਵੰਸ਼ਾਚਾਰੀਆ ਸਨ।',
      en: 'Panth Shri Chudamani (Muktamani) Naam Saheb Ji, son of Dhani Dharmadas Saheb Ji and Mata Amini Devi, was the 1st Vanshacharya.',
    },
  },
  {
    id: 'q7-maghar-leela',
    question: {
      hi: 'सतगुरु कबीर साहेब ने किस स्थान पर सशरीर अंतर्ध्यान होकर अंधविश्वास का खंडन किया था?',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਕਿਸ ਅਸਥਾਨ ਉੱਤੇ ਸਸ਼ਰੀਰ ਅੰਤਰਧਿਆਨ ਹੋ ਕੇ ਵਹਿਮ-ਭਰਮ ਦਾ ਖੰਡਨ ਕੀਤਾ ਸੀ?',
      en: 'At which sacred place did Satguru Kabir Saheb depart physically to dispel superstition?',
    },
    options: {
      hi: ['मगहर (संत कबीर नगर)', 'प्रयागराज', 'मथुरा', 'द्वारका'],
      pb: ['ਮਗਹਰ (ਸੰਤ ਕਬੀਰ ਨਗਰ)', 'ਪ੍ਰਯਾਗਰਾਜ', 'ਮਥੁਰਾ', 'ਦੁਆਰਕਾ'],
      en: ['Maghar (Sant Kabir Nagar)', 'Prayagraj', 'Mathura', 'Dwarka'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'लोगों का भ्रम मिटाने के लिए सतगुरु कबीर साहेब संवत १५७५ (सन् १५१८) में मगहर पधारे, जहाँ शरीर के स्थान पर सुगंधित पुष्प प्राप्त हुए।',
      pb: 'ਲੋਕਾਂ ਦਾ ਭਰਮ ਮਿਟਾਉਣ ਲਈ ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਸੰਮਤ ੧੫੭੫ (੧੫੧੮ ਈ.) ਵਿੱਚ ਮਗਹਰ ਪਧਾਰੇ, ਜਿੱਥੇ ਸਰੀਰ ਦੀ ਥਾਂ ਸੁਗੰਧਿਤ ਫੁੱਲ ਮਿਲੇ।',
      en: 'To break blind superstition, Satguru Kabir Saheb travelled to Maghar in 1518 CE, leaving behind fragrant blossoms.',
    },
  },
  {
    id: 'q8-neeru-neema',
    question: {
      hi: 'लहरतारा सरोवर से कमल पुष्प पर विराजमान शिशु रूप कबीर साहेब को घर लाकर लालन-पालन किसने किया?',
      pb: 'ਲਹਿਰਤਾਰਾ ਸਰੋਵਰ ਤੋਂ ਕਮਲ ਫੁੱਲ ਉੱਤੇ ਬਿਰਾਜਮਾਨ ਬਾਲ ਕਬੀਰ ਸਾਹੇਬ ਦਾ ਪਾਲਣ-ਪੋਸ਼ਣ ਕਿਸ ਨੇ ਕੀਤਾ?',
      en: 'Who lovingly brought infant Kabir Saheb from the lotus at Lahartara and raised Him?',
    },
    options: {
      hi: ['नीरू और नीमा जी', 'नंद और यशोदा जी', 'दशरथ और कौशल्या जी', 'लोई और कमाल जी'],
      pb: ['ਨੀਰੂ ਅਤੇ ਨੀਮਾ ਜੀ', 'ਨੰਦ ਅਤੇ ਯਸ਼ੋਦਾ ਜੀ', 'ਦਸ਼ਰਥ ਅਤੇ ਕੌਸ਼ੱਲਿਆ ਜੀ', 'ਲੋਈ ਅਤੇ ਕਮਾਲ ਜੀ'],
      en: ['Neeru and Neema Ji', 'Nanda and Yashoda Ji', 'Dasharatha and Kaushalya Ji', 'Loi and Kamal Ji'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'काशी के बुनकर दंपत्ति नीरू और नीमा जी ने लहरतारा तालाब से कमल पर प्रकट बालक को गोद लिया था।',
      pb: 'ਕਾਸ਼ੀ ਦੇ ਜੁਲਾਹਾ ਦੰਪਤੀ ਨੀਰੂ ਅਤੇ ਨੀਮਾ ਜੀ ਨੇ ਲਹਿਰਤਾਰਾ ਤਲਾਬ ਤੋਂ ਕਮਲ ਉੱਤੇ ਪ੍ਰਗਟ ਬਾਲਕ ਨੂੰ ਘਰ ਲਿਆਂਦਾ ਸੀ।',
      en: 'The devout weaver couple Neeru and Neema Ji brought the luminous child from Lahartara pond home.',
    },
  },
  {
    id: 'q9-ramanand',
    question: {
      hi: 'काशी में लोक व्यवहार की मर्यादा हेतु सतगुरु कबीर साहेब ने किन्हें गुरु के रूप में स्वीकार किया?',
      pb: 'ਕਾਸ਼ੀ ਵਿੱਚ ਲੋਕ ਵਿਵਹਾਰ ਦੀ ਮਰਿਆਦਾ ਲਈ ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਕਿਸ ਨੂੰ ਗੁਰੂ ਰੂਪ ਵਿੱਚ ਸਵੀਕਾਰ ਕੀਤਾ?',
      en: 'Whom did Satguru Kabir Saheb honor as His formal Guru in Kashi to exemplify humility?',
    },
    options: {
      hi: ['स्वामी रामानंद जी', 'संत रैदास जी', 'गोस्वामी तुलसीदास जी', 'संत पीपा जी'],
      pb: ['ਸਵਾਮੀ ਰਾਮਾਨੰਦ ਜੀ', 'ਸੰਤ ਰਵਿਦਾਸ ਜੀ', 'ਗੋਸਵਾਮੀ ਤੁਲਸੀਦਾਸ ਜੀ', 'ਸੰਤ ਪੀਪਾ ਜੀ'],
      en: ['Swami Ramananda Ji', 'Sant Ravidas Ji', 'Goswami Tulsidas Ji', 'Sant Pipa Ji'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'पंचगंगा घाट की सीढ़ियों पर स्वामी रामानंद जी से "राम-राम" महामंत्र ग्रहण कर कबीर साहेब ने गुरु-परंपरा का मान बढ़ाया।',
      pb: 'ਪੰਚਗੰਗਾ ਘਾਟ ਦੀਆਂ ਪੌੜੀਆਂ ਤੇ ਸਵਾਮੀ ਰਾਮਾਨੰਦ ਜੀ ਤੋਂ ਉਪਦੇਸ਼ ਲੈ ਕੇ ਸਤਗੁਰੂ ਜੀ ਨੇ ਗੁਰੂ-ਪਰੰਪਰਾ ਦਾ ਸਤਿਕਾਰ ਵਧਾਇਆ।',
      en: 'At Panchganga Ghat steps in Kashi, Satguru Kabir Saheb honored Swami Ramananda Ji as a formal Guru.',
    },
  },
  {
    id: 'q10-satyug-name',
    question: {
      hi: 'सतयुग में सतगुरु कबीर साहेब किस पावन नाम से प्रकट हुए थे?',
      pb: 'ਸਤਯੁਗ ਵਿੱਚ ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਕਿਸ ਪਾਵਨ ਨਾਮ ਨਾਲ ਪ੍ਰਗਟ ਹੋਏ ਸਨ?',
      en: 'By which sacred name did Satguru Kabir Saheb manifest during Satya Yuga?',
    },
    options: {
      hi: ['सत्सुकृत (सत्य सुकृत)', 'मुनींद्र', 'करुणामय', 'मंगलकारी'],
      pb: ['ਸਤਸੁਕ੍ਰਿਤ (ਸਤਯ ਸੁਕ੍ਰਿਤ)', 'ਮੁਨੀਂਦਰ', 'ਕਰੁਣਾਮਯ', 'ਮੰਗਲਕਾਰੀ'],
      en: ['Satsukrit (Satya Sukrit)', 'Munindra', 'Karunamaya', 'Mangalkari'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'चारों युगों में प्राकट्य कथा के अनुसार सतयुग में "सत्सुकृत", त्रेता में "मुनींद्र", द्वापर में "करुणामय" और कलयुग में "कबीर" नाम से प्रकट हुए।',
      pb: 'ਚਾਰੇ ਜੁੱਗਾਂ ਅਨੁਸਾਰ ਸਤਯੁਗ ਵਿੱਚ "ਸਤਸੁਕ੍ਰਿਤ", ਤ੍ਰੇਤਾ ਵਿੱਚ "ਮੁਨੀਂਦਰ", ਦੁਆਪਰ ਵਿੱਚ "ਕਰੁਣਾਮਯ" ਅਤੇ ਕਲਯੁਗ ਵਿੱਚ "ਕਬੀਰ" ਨਾਮ ਪ੍ਰਸਿੱਧ ਹੋਏ।',
      en: 'Across the four Yugas, Satguru manifested as Satsukrit (Satya), Munindra (Treta), Karunamaya (Dvapara), and Kabir (Kali).',
    },
  },
  {
    id: 'q11-treta-name',
    question: {
      hi: 'त्रेतायुग में सतगुरु कबीर साहेब का पावन प्राकट्य नाम क्या था?',
      pb: 'ਤ੍ਰੇਤਾਯੁਗ ਵਿੱਚ ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦਾ ਪਾਵਨ ਪ੍ਰਕਾਸ਼ ਨਾਮ ਕੀ ਸੀ?',
      en: 'What was Satguru Kabir Saheb’s manifestation name in Treta Yuga?',
    },
    options: {
      hi: ['मुनींद्र साहेब', 'सत्सुकृत साहेब', 'करुणामय साहेब', 'गौरखनाथ'],
      pb: ['ਮੁਨੀਂਦਰ ਸਾਹੇਬ', 'ਸਤਸੁਕ੍ਰਿਤ ਸਾਹੇਬ', 'ਕਰੁਣਾਮਯ ਸਾਹੇਬ', 'ਗੋਰਖਨਾਥ'],
      en: ['Munindra Saheb', 'Satsukrit Saheb', 'Karunamaya Saheb', 'Gorakhnath'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'त्रेतायुग में वे "मुनींद्र" नाम से प्रकट होकर सत्यनाम एवं अमरलोक का संदेश देते हैं।',
      pb: 'ਤ੍ਰੇਤਾਯੁਗ ਵਿੱਚ ਆਪ ਜੀ "ਮੁਨੀਂਦਰ" ਨਾਮ ਨਾਲ ਪ੍ਰਗਟ ਹੋ ਕੇ ਸਤਯਨਾਮ ਦਾ ਸੰਦੇਸ਼ ਦਿੰਦੇ ਹਨ।',
      en: 'In Treta Yuga, He appeared as Munindra Saheb to impart the path of Satyanaam.',
    },
  },
  {
    id: 'q12-bijak-chapters',
    question: {
      hi: 'कबीर पंथ के मूल एवं प्रामाणिक ग्रन्थ "श्री कबीर बीजक" के प्रमुख अंग कौन-से हैं?',
      pb: 'ਕਬੀਰ ਪੰਥ ਦੇ ਮੂਲ ਗ੍ਰੰਥ "ਸ਼੍ਰੀ ਕਬੀਰ ਬੀਜਕ" ਦੇ ਮੁੱਖ ਅੰਗ ਕਿਹੜੇ ਹਨ?',
      en: 'Which of these are the core canonical sections of "Sri Kabir Bijak"?',
    },
    options: {
      hi: ['रमैनी, सबद एवं साखी', 'ऋग्वेद एवं यजुर्वेद', 'गीता व महाभारत', 'रामायण व सुंदरकांड'],
      pb: ['ਰਮੈਣੀ, ਸਬਦ ਅਤੇ ਸਾਖੀ', 'ਰਿਗਵੇਦ ਤੇ ਯਜੁਰਵੇਦ', 'ਗੀਤਾ ਤੇ ਮਹਾਭਾਰਤ', 'ਰਾਮਾਇਣ ਤੇ ਸੁੰਦਰਕਾਂਡ'],
      en: ['Ramaini, Shabad & Sakhi', 'Rigveda & Yajurveda', 'Gita & Mahabharata', 'Ramayana & Sundarkand'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'श्री कबीर बीजक में मुख्यतः रमैनी, सबद, ज्ञान चौंतीसा, विप्रमतीसी, कहरा, बसंत, साखी आदि ११ पावन अंग संकलित हैं।',
      pb: 'ਸ਼੍ਰੀ ਕਬੀਰ ਬੀਜਕ ਵਿੱਚ ਰਮੈਣੀ, ਸਬਦ, ਗਿਆਨ ਚੌਂਤੀਸਾ, ਵਿਪ੍ਰਮਤੀਸੀ, ਕਹਰਾ, ਬਸੰਤ ਤੇ ਸਾਖੀ ਆਦਿ ੧੧ ਅੰਗ ਹਨ।',
      en: 'Sri Kabir Bijak preserves 11 canonical sections anchored by Ramaini, Shabad, and Sakhi.',
    },
  },
  {
    id: 'q13-sggs-bani',
    question: {
      hi: 'श्री गुरु ग्रंथ साहिब जी में भक्त (सतगुरु) कबीर साहेब के कितने शबद एवं सलोक संकलित हैं?',
      pb: 'ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਵਿੱਚ ਭਗਤ (ਸਤਗੁਰੂ) ਕਬੀਰ ਸਾਹੇਬ ਜੀ ਦੇ ਕਿੰਨੇ ਸ਼ਬਦ ਤੇ ਸਲੋਕ ਦਰਜ ਹਨ?',
      en: 'How many Shabads and Saloks of Kabir Saheb are enshrined in Sri Guru Granth Sahib Ji?',
    },
    options: {
      hi: ['२२७ शबद एवं २४३ सलोक', '५० शबद एवं १० सलोक', '१० शबद एवं २० सलोक', '५०० शबद एवं १०० सलोक'],
      pb: ['੨੨੭ ਸ਼ਬਦ ਅਤੇ ੨੪੩ ਸਲੋਕ', '੫੦ ਸ਼ਬਦ ਅਤੇ ੧੦ ਸਲੋਕ', '੧੦ ਸ਼ਬਦ ਅਤੇ ੨੦ ਸਲੋਕ', '੫੦੦ ਸ਼ਬਦ ਅਤੇ ੧੦੦ ਸਲੋਕ'],
      en: ['227 Shabads and 243 Saloks', '50 Shabads and 10 Saloks', '10 Shabads and 20 Saloks', '500 Shabads and 100 Saloks'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'श्री गुरु ग्रंथ साहिब जी के १७ पावन रागों में कबीर साहेब जी के २२७ शबद तथा २४३ सलोक (और बावन अखरी) सुशोभित हैं।',
      pb: 'ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਦੇ ੧੭ ਰਾਗਾਂ ਵਿੱਚ ਕਬੀਰ ਸਾਹੇਬ ਜੀ ਦੇ ੨੨੭ ਸ਼ਬਦ ਤੇ ੨੪੩ ਸਲੋਕ ਦਰਜ ਹਨ।',
      en: 'Sri Guru Granth Sahib Ji preserves 227 Shabads across 17 Raags along with 243 Saloks and Bavan Akhari.',
    },
  },
  {
    id: 'q14-saheb-bandagi',
    question: {
      hi: 'कबीर पंथ में साधक-साधु परस्पर मिलने पर कौन-सा पावन अभिवादन करते हैं?',
      pb: 'ਕਬੀਰ ਪੰਥ ਵਿੱਚ ਸਾਧਕ ਆਪਸ ਵਿੱਚ ਮਿਲਣ ਤੇ ਕਿਹੜਾ ਪਾਵਨ ਸਤਿਕਾਰ ਬੋਲਦੇ ਹਨ?',
      en: 'What is the sacred greeting exchanged among devotees in the Kabir Panth?',
    },
    options: {
      hi: ['साहेब बंदगी साहेब (सत्यनाम)', 'शुभ रात्रि', 'अलविदा', 'नमो नारायण केवल'],
      pb: ['ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ (ਸਤਯਨਾਮ)', 'ਸ਼ੁਭ ਰਾਤਰੀ', 'ਅਲਵਿਦਾ', 'ਕੇਵਲ ਨਮਸਤੇ'],
      en: ['Saheb Bandagi Saheb (Satyanaam)', 'Good Night', 'Farewell', 'Only Greetings'],
    },
    correctIndex: 0,
    explanation: {
      hi: '"सत्यनाम" और "साहेब बंदगी साहेब" प्रत्येक घट में विराजमान सत्यपुरुष परमात्मा के प्रति विनम्र वंदना है।',
      pb: '"ਸਤਯਨਾਮ" ਅਤੇ "ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ" ਹਰ ਘਟ ਵਿੱਚ ਵੱਸਦੇ ਸਤਪੁਰਸ਼ ਪਰਮਾਤਮਾ ਨੂੰ ਨਿਮਰ ਵੰਦਨਾ ਹੈ।',
      en: '"Satyanaam" and "Saheb Bandagi Saheb" honor the indwelling Supreme Spirit in every being.',
    },
  },
  {
    id: 'q15-anurag-sagar',
    question: {
      hi: 'श्री कबीर सागर का कौन-सा प्रसिद्ध ग्रंथ सृष्टि रचना और अमरलोक संवाद पर केंद्रित है?',
      pb: 'ਸ਼੍ਰੀ ਕਬੀਰ ਸਾਗਰ ਦਾ ਕਿਹੜਾ ਪ੍ਰਸਿੱਧ ਭਾਗ ਸ੍ਰਿਸ਼ਟੀ ਰਚਨਾ ਤੇ ਅਮਰਲੋਕ ਸੰਵਾਦ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ?',
      en: 'Which celebrated text of Sri Kabir Sagar focuses on creation and Amar Lok dialogues?',
    },
    options: {
      hi: ['अनुराग सागर', 'मेघदूत', 'पंचतंत्र', 'अर्थशास्त्र'],
      pb: ['ਅਨੁਰਾਗ ਸਾਗਰ', 'ਮੇਘਦੂਤ', 'ਪੰਚਤੰਤਰ', 'ਅਰਥਸ਼ਾਸਤਰ'],
      en: ['Anurag Sagar', 'Meghaduta', 'Panchatantra', 'Arthashastra'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'अनुराग सागर में धनी धर्मदास साहेब जी के प्रश्नों के उत्तर में सतगुरु कबीर साहेब ने सत्यलोक व सृष्टि रचना का गूढ़ रहस्य बताया है।',
      pb: 'ਅਨੁਰਾਗ ਸਾਗਰ ਵਿੱਚ ਧਨੀ ਧਰਮਦਾਸ ਸਾਹੇਬ ਜੀ ਦੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਵਿੱਚ ਸਤਗੁਰੂ ਜੀ ਨੇ ਸਤਲੋਕ ਤੇ ਸ੍ਰਿਸ਼ਟੀ ਦਾ ਰਹੱਸ ਸਮਝਾਇਆ ਹੈ।',
      en: 'Anurag Sagar records the profound dialogue with Dhani Dharmadas Ji on cosmology and Satyalok.',
    },
  },
  {
    id: 'q16-sakhi-sangrah-angs',
    question: {
      hi: 'सतगुरु कबीर साखी संग्रह के प्रथम अंग (अध्याय १) का पावन नाम क्या है?',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਖੀ ਸੰਗ੍ਰਹਿ ਦੇ ਪਹਿਲੇ ਅੰਗ (ਅਧਿਆਏ ੧) ਦਾ ਪਾਵਨ ਨਾਮ ਕੀ ਹੈ?',
      en: 'What is the opening chapter (Anga 1) of Satguru Kabir Sakhi Sangrah?',
    },
    options: {
      hi: ['गुरुदेव को अंग', 'माया को अंग', 'क्रोध को अंग', 'भेष को अंग'],
      pb: ['ਗੁਰਦੇਵ ਕੋ ਅੰਗ', 'ਮਾਇਆ ਕੋ ਅੰਗ', 'ਕ੍ਰੋਧ ਕੋ ਅੰਗ', 'ਭੇਖ ਕੋ ਅੰਗ'],
      en: ['Gurudev Ko Ang', 'Maya Ko Ang', 'Krodh Ko Ang', 'Bhesh Ko Ang'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'साखी संग्रह का आरंभ "१. गुरुदेव को अंग" से होता है क्योंकि गुरु-कृपा के बिना आत्मज्ञान संभव नहीं।',
      pb: 'ਸਾਖੀ ਸੰਗ੍ਰਹਿ ਦੀ ਸ਼ੁਰੂਆਤ "੧. ਗੁਰਦੇਵ ਕੋ ਅੰਗ" ਤੋਂ ਹੁੰਦੀ ਹੈ ਕਿਉਂਕਿ ਗੁਰੂ ਕਿਰਪਾ ਬਿਨਾਂ ਆਤਮ-ਗਿਆਨ ਨਹੀਂ ਮਿਲਦਾ।',
      en: 'Sakhi Sangrah opens with "Gurudev Ko Ang", emphasizing that inner awakening begins with Satguru grace.',
    },
  },
  {
    id: 'q17-sixteenth-acharya',
    question: {
      hi: 'दामाखेड़ा धर्मनगर गद्दी के १६वें भावी वंशाचार्य युवराज कौन हैं?',
      pb: 'ਦਾਮਾਖੇੜਾ ਧਰਮਨਗਰ ਗੱਦੀ ਦੇ ੧੬ਵੇਂ ਭਾਵੀ ਵੰਸ਼ਾਚਾਰੀਆ ਯੁਵਰਾਜ ਕੌਣ ਹਨ?',
      en: 'Who is the 16th prospective Vanshacharya Yuvraj of Damakheda Dharmanagar?',
    },
    options: {
      hi: [
        'युवराज श्री उदितमुनि नाम साहेब जी',
        'उग्र नाम साहेब जी',
        'गृन्धमुनि नाम साहेब जी',
        'चूड़ामणि नाम साहेब जी',
      ],
      pb: [
        'ਯੁਵਰਾਜ ਸ੍ਰੀ ਉਦਿਤਮੁਨੀ ਨਾਮ ਸਾਹੇਬ ਜੀ',
        'ਉਗਰ ਨਾਮ ਸਾਹੇਬ ਜੀ',
        'ਗ੍ਰਿੰਧਮੁਨੀ ਨਾਮ ਸਾਹੇਬ ਜੀ',
        'ਚੂੜਾਮਣੀ ਨਾਮ ਸਾਹੇਬ ਜੀ',
      ],
      en: [
        'Yuvraj Shri Uditmuni Naam Saheb Ji',
        'Ugra Naam Saheb Ji',
        'Grindhmuni Naam Saheb Ji',
        'Chudamani Naam Saheb Ji',
      ],
    },
    correctIndex: 0,
    explanation: {
      hi: '१६वें भावी वंशाचार्य युवराज श्री उदितमुनि नाम साहेब जी वर्तमान आचार्य श्री के मार्गदर्शन में पंथ की सेवा कर रहे हैं।',
      pb: '੧੬ਵੇਂ ਭਾਵੀ ਵੰਸ਼ਾਚਾਰੀਆ ਯੁਵਰਾਜ ਸ੍ਰੀ ਉਦਿਤਮੁਨੀ ਨਾਮ ਸਾਹੇਬ ਜੀ ਵਰਤਮਾਨ ਆਚਾਰਯ ਸ੍ਰੀ ਦੀ ਅਗਵਾਈ ਵਿੱਚ ਸੇਵਾ ਨਿਭਾ ਰਹੇ ਹਨ।',
      en: 'Yuvraj Shri Uditmuni Naam Saheb Ji serves as the 16th prospective Vanshacharya at Damakheda.',
    },
  },
  {
    id: 'q18-panchamrit-neem',
    question: {
      hi: 'कबीर पंथ की सात्विक जीवन-शैली के "पंचामृत नेम / मुख्य नियमों" में क्या अनिवार्य है?',
      pb: 'ਕਬੀਰ ਪੰਥ ਦੀ ਸਾਤਵਿਕ ਜੀਵਨ-ਸ਼ੈਲੀ ਦੇ ਮੁੱਖ ਨਿਯਮਾਂ ਵਿੱਚ ਕੀ ਲਾਜ਼ਮੀ ਹੈ?',
      en: 'Which core principle is essential in Kabir Panth’s Satvik Panchamrit discipline?',
    },
    options: {
      hi: [
        'पूर्ण शाकाहार, नशामुक्ति, सत्य, दया एवं अहिंसा',
        'रात्रि जागरण केवल भोज के लिए',
        'बाहरी आडंबर एवं दिखावा',
        'पशु बलि व तामसिक भोजन',
      ],
      pb: [
        'ਪੂਰਨ ਸ਼ਾਕਾਹਾਰ, ਨਸ਼ਾਮੁਕਤੀ, ਸੱਚ, ਦਇਆ ਤੇ ਅਹਿੰਸਾ',
        'ਕੇਵਲ ਬਾਹਰੀ ਦਿਖਾਵਾ',
        'ਪਸ਼ੂ ਬਲੀ',
        'ਤਾਮਸਿਕ ਭੋਜਨ',
      ],
      en: [
        'Pure vegetarianism, de-addiction, truth, compassion & non-violence',
        'External show without inner purity',
        'Animal sacrifice',
        'Tamasic habits',
      ],
    },
    correctIndex: 0,
    explanation: {
      hi: 'सतगुरु कबीर साहेब ने जीव-हिंसा व नशे का कठोर निषेध कर सात्विक आहार, दया, सत्य और नाम-सिमरन को अनिवार्य बताया है।',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਜੀਵ-ਹਿੰਸਾ ਅਤੇ ਨਸ਼ੇ ਦਾ ਤਿਆਗ ਕਰਕੇ ਸਾਤਵਿਕ ਆਹਾਰ, ਦਇਆ, ਸੱਚ ਅਤੇ ਸਿਮਰਨ ਦਾ ਉਪਦੇਸ਼ ਦਿੱਤਾ ਹੈ।',
      en: 'Satguru Kabir Saheb strictly forbade violence and intoxicants, teaching pure vegetarianism, compassion, and Simran.',
    },
  },
  {
    id: 'q19-kabir-chaura-kashi',
    question: {
      hi: 'वाराणसी में सतगुरु कबीर साहेब की पावन साधना एवं उपदेश स्थली कौन-सी है?',
      pb: 'ਵਾਰਾਣਸੀ ਵਿੱਚ ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦਾ ਪਾਵਨ ਸਾਧਨਾ ਤੇ ਉਪਦੇਸ਼ ਅਸਥਾਨ ਕਿਹੜਾ ਹੈ?',
      en: 'Which historic Math in Varanasi marks Satguru Kabir Saheb’s sacred meditation and teaching seat?',
    },
    options: {
      hi: ['कबीर चौरा मूलगादी मठ (काशी)', 'सारनाथ स्तूप', 'कोणार्क मंदिर', 'खजुराहो'],
      pb: ['ਕਬੀਰ ਚੌਰਾ ਮੂਲਗਾਦੀ ਮਠ (ਕਾਸ਼ੀ)', 'ਸਾਰਨਾਥ ਸਤੂਪ', 'ਕੋਣਾਰਕ ਮੰਦਰ', 'ਖਜੁਰਾਹੋ'],
      en: ['Kabir Chaura Moolgadi Math (Kashi)', 'Sarnath Stupa', 'Konark Temple', 'Khajuraho'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'कबीर चौरा मूलगादी मठ (वाराणसी) वह पावन स्थली है जहाँ सतगुरु कबीर साहेब ने जीवन भर साधना एवं सत्य-उपदेश दिया।',
      pb: 'ਕਬੀਰ ਚੌਰਾ ਮੂਲਗਾਦੀ ਮਠ (ਵਾਰਾਣਸੀ) ਉਹ ਪਾਵਨ ਅਸਥਾਨ ਹੈ ਜਿੱਥੇ ਸਤਗੁਰੂ ਜੀ ਨੇ ਸਾਧਨਾ ਤੇ ਸੱਚ ਦਾ ਉਪਦੇਸ਼ ਦਿੱਤਾ।',
      en: 'Kabir Chaura Moolgadi Math in Kashi is the revered historic site of Satguru’s lifelong preaching.',
    },
  },
  {
    id: 'q20-jagannath-puri',
    question: {
      hi: 'समुद्र की लहरों को शांत कर मानव कल्याण की लीला सतगुरु कबीर साहेब ने किस मठ स्थान पर रची थी?',
      pb: 'ਸਮੁੰਦਰ ਦੀਆਂ ਲਹਿਰਾਂ ਨੂੰ ਸ਼ਾਂਤ ਕਰਕੇ ਕਲਿਆਣ ਦੀ ਲੀਲ੍ਹਾ ਸਤਗੁਰੂ ਜੀ ਨੇ ਕਿਸ ਮਠ ਅਸਥਾਨ ਤੇ ਰਚੀ ਸੀ?',
      en: 'At which seaside Math did Satguru Kabir Saheb miraculously calm the ocean waves?',
    },
    options: {
      hi: ['कबीर चौरा मठ, जगन्नाथ पुरी (ओडिशा)', 'हल्दीघाटी', 'कुरुक्षेत्र', 'नालंदा'],
      pb: ['ਕਬੀਰ ਚੌਰਾ ਮਠ, ਜਗਨਨਾਥ ਪੁਰੀ (ਓਡੀਸ਼ਾ)', 'ਹਲਦੀਘਾਟੀ', 'ਕੁਰੂਕਸ਼ੇਤਰ', 'ਨਾਲੰਦਾ'],
      en: ['Kabir Chaura Math, Jagannath Puri (Odisha)', 'Haldighati', 'Kurukshetra', 'Nalanda'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'जगन्नाथ पुरी में समुद्र के प्रकोप से मंदिर और नगर की रक्षा हेतु सतगुरु कबीर साहेब ने कबीर चौरा मठ (स्वर्गद्वार के निकट) में दिव्य लीला की थी।',
      pb: 'ਜਗਨਨਾਥ ਪੁਰੀ ਵਿੱਚ ਸਮੁੰਦਰ ਦੇ ਪ੍ਰਕੋਪ ਤੋਂ ਰਕਸ਼ਾ ਲਈ ਸਤਗੁਰੂ ਜੀ ਨੇ ਕਬੀਰ ਚੌਰਾ ਮਠ ਵਿਖੇ ਦਿਵਯ ਲੀਲ੍ਹਾ ਕੀਤੀ ਸੀ।',
      en: 'At Kabir Chaura Math in Jagannath Puri, Satguru halted the surging ocean to protect the shrine and town.',
    },
  },
  {
    id: 'q21-purnima-divas',
    question: {
      hi: 'प्रतिवर्ष किस पावन तिथि को "सतगुरु कबीर प्रकट दिवस" विश्व भर में मनाया जाता है?',
      pb: 'ਹਰ ਸਾਲ ਕਿਸ ਪਾਵਨ ਤਿਥੀ ਨੂੰ "ਸਤਗੁਰੂ ਕਬੀਰ ਪ੍ਰਗਟ ਦਿਵਸ" ਮਨਾਇਆ ਜਾਂਦਾ ਹੈ?',
      en: 'On which sacred lunar day is "Satguru Kabir Prakatya Divas" celebrated annually?',
    },
    options: {
      hi: ['ज्येष्ठ शुक्ल पूर्णिमा', 'कार्तिक अमावस्या', 'माघ कृष्ण चतुर्थी', 'चैत्र प्रतिपदा'],
      pb: ['ਜੇਠ ਸੁਦੀ ਪੂਰਨਮਾਸ਼ੀ', 'ਕੱਤਕ ਮੱਸਿਆ', 'ਮਾਘ ਕ੍ਰਿਸ਼ਨ ਚੌਥ', 'ਚੇਤ ਏਕਮ'],
      en: ['Jyeshtha Shukla Purnima', 'Kartik Amavasya', 'Magha Krishna Chaturthi', 'Chaitra Pratipada'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'ज्येष्ठ शुक्ल पूर्णिमा को लहरतारा सरोवर में सतगुरु कबीर साहेब का प्राकट्य हुआ था।',
      pb: 'ਜੇਠ ਸੁਦੀ ਪੂਰਨਮਾਸ਼ੀ ਨੂੰ ਲਹਿਰਤਾਰਾ ਸਰੋਵਰ ਵਿਖੇ ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਪ੍ਰਗਟ ਹੋਏ ਸਨ।',
      en: 'Jyeshtha Shukla Purnima commemorates Satguru Kabir Saheb’s manifestation on a lotus at Lahartara.',
    },
  },
  {
    id: 'q22-bandhavgarh',
    question: {
      hi: 'सतगुरु कबीर साहेब ने धनी धर्मदास साहेब जी को प्रथम दर्शन व तत्वोपदेश किस क्षेत्र में दिया था?',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਧਨੀ ਧਰਮਦਾਸ ਸਾਹੇਬ ਜੀ ਨੂੰ ਪਹਿਲੇ ਦਰਸ਼ਨ ਤੇ ਉਪਦੇਸ਼ ਕਿਸ ਖੇਤਰ ਵਿੱਚ ਦਿੱਤੇ?',
      en: 'In which historic region did Satguru Kabir Saheb reveal supreme truth to Dhani Dharmadas Saheb Ji?',
    },
    options: {
      hi: ['बांधवगढ़ एवं अमरकंटक क्षेत्र', 'कामरूप', 'बद्रिकाश्रम', 'रामेश्वरम'],
      pb: ['ਬਾਂਧਵਗੜ੍ਹ ਅਤੇ ਅਮਰਕੰਟਕ ਖੇਤਰ', 'ਕਾਮਰੂਪ', 'ਬਦ੍ਰਿਕਾਸ਼੍ਰਮ', 'ਰਾਮੇਸ਼ਵਰਮ'],
      en: ['Bandhavgarh & Amarkantak Region', 'Kamrup', 'Badrikashram', 'Rameswaram'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'बांधवगढ़ (मध्य प्रदेश) धनी धर्मदास साहेब जी की कर्मभूमि और कबीर पंथ की प्रारंभिक गद्दी रही है।',
      pb: 'ਬਾਂਧਵਗੜ੍ਹ (ਮੱਧ ਪ੍ਰਦੇਸ਼) ਧਨੀ ਧਰਮਦਾਸ ਸਾਹੇਬ ਜੀ ਦੀ ਕਰਮਭੂਮੀ ਅਤੇ ਮੁੱਢਲੀ ਗੱਦੀ ਰਹੀ ਹੈ।',
      en: 'Bandhavgarh in Madhya Pradesh was the sacred seat of Dhani Dharmadas Saheb Ji.',
    },
  },
  {
    id: 'q23-kawardha',
    question: {
      hi: 'छत्तीसगढ़ की किस पावन स्थली में गुरु गद्दी कवर्धा का ऐतिहासिक आश्रम स्थापित है?',
      pb: 'ਛੱਤੀਸਗੜ੍ਹ ਦੇ ਕਿਸ ਪਾਵਨ ਅਸਥਾਨ ਤੇ ਗੁਰੂ ਗੱਦੀ ਕਵਰਧਾ ਦਾ ਇਤਿਹਾਸਕ ਆਸ਼ਰਮ ਹੈ?',
      en: 'Which historic town in Chhattisgarh served as a major Vanshacharya seat before Damakheda?',
    },
    options: {
      hi: ['कवर्धा (कबीरधाम)', 'बस्तर', 'कोरबा', 'रायगढ़'],
      pb: ['ਕਵਰਧਾ (ਕਬੀਰਧਾਮ)', 'ਬਸਤਰ', 'ਕੋਰਬਾ', 'ਰਾਏਗੜ੍ਹ'],
      en: ['Kawardha (Kabirdham)', 'Bastar', 'Korba', 'Raigarh'],
    },
    correctIndex: 0,
    explanation: {
      hi: 'कवर्धा (कबीरधाम) कई पीढ़ियों तक वंश बयालीस की पावन आचार्य गद्दी रहा, जिसके उपरांत १२वें वंशाचार्य दामाखेड़ा पधारे।',
      pb: 'ਕਵਰਧਾ (ਕਬੀਰਧਾਮ) ਕਈ ਪੀੜ੍ਹੀਆਂ ਤੱਕ ਵੰਸ਼ ਬਿਆਲੀ ਦੀ ਗੱਦੀ ਰਿਹਾ, ਜਿਸ ਤੋਂ ਬਾਅਦ ੧੨ਵੇਂ ਵੰਸ਼ਾਚਾਰੀਆ ਦਾਮਾਖੇੜਾ ਪਧਾਰੇ।',
      en: 'Kawardha (Kabirdham) served as the revered Acharya seat prior to Damakheda.',
    },
  },
  {
    id: 'q24-doha-guru-govind',
    question: {
      hi: '"गुरु गोबिंद दोऊ खड़े, काके लागू पाँय। बलिहारी गुरु आपने..." साखी का मुख्य भाव क्या है?',
      pb: '"ਗੁਰੂ ਗੋਬਿੰਦ ਦੋਊ ਖੜੇ, ਕਾਕੇ ਲਾਗੂ ਪਾਂਇ..." ਸਾਖੀ ਦਾ ਮੁੱਖ ਭਾਵ ਕੀ ਹੈ?',
      en: 'What is the core lesson of the couplet "Guru Gobind dou khade..."?',
    },
    options: {
      hi: [
        'सतगुरु का स्थान सर्वोपरि है क्योंकि वे ही परमात्मा का परिचय कराते हैं',
        'दोनों से दूरी बनाए रखना चाहिए',
        'केवल धन संग्रह करना श्रेष्ठ है',
        'गुरु और शास्त्र व्यर्थ हैं',
      ],
      pb: [
        'ਸਤਗੁਰੂ ਦਾ ਦਰਜਾ ਸਭ ਤੋਂ ਉੱਚਾ ਹੈ ਕਿਉਂਕਿ ਉਹੀ ਪਰਮਾਤਮਾ ਨਾਲ ਮਿਲਾਉਂਦੇ ਹਨ',
        'ਦੋਵਾਂ ਤੋਂ ਦੂਰ ਰਹਿਣਾ ਚਾਹੀਦਾ ਹੈ',
        'ਕੇਵਲ ਧਨ ਜੋੜਨਾ ਸ਼੍ਰੇਸ਼ਠ ਹੈ',
        'ਗੁਰੂ ਦੀ ਲੋੜ ਨਹੀਂ',
      ],
      en: [
        'Satguru holds the highest reverence for revealing the Divine Truth',
        'One should avoid both',
        'Wealth is higher than wisdom',
        'Teachers are unnecessary',
      ],
    },
    correctIndex: 0,
    explanation: {
      hi: 'सच्चे सतगुरु ही अज्ञान का अंधकार मिटाकर सत्यपुरुष का मार्ग दिखाते हैं, अतः वे प्रथम वंदनीय हैं।',
      pb: 'ਸੱਚੇ ਸਤਗੁਰੂ ਹੀ ਅਗਿਆਨ ਮਿਟਾ ਕੇ ਸਤਪੁਰਸ਼ ਦਾ ਰਾਹ ਦਿਖਾਉਂਦੇ ਹਨ, ਇਸ ਲਈ ਉਹ ਪਹਿਲਾਂ ਵੰਦਨੀਕ ਹਨ।',
      en: 'The true Satguru dispels ignorance and points the soul to God, earning foremost reverence.',
    },
  },
  {
    id: 'q25-bura-jo-dekhan',
    question: {
      hi: '"बुरा जो देखन मैं चला, बुरा न मिलिया कोय" साखी साधक को किस आत्म-निरीक्षण की सीख देती है?',
      pb: '"ਬੁਰਾ ਜੋ ਦੇਖਨ ਮੈਂ ਚਲਾ, ਬੁਰਾ ਨ ਮਿਲਿਆ ਕੋਇ" ਸਾਖੀ ਕਿਸ ਆਤਮ-ਨਿਰੀਖਣ ਦੀ ਸਿੱਖਿਆ ਦਿੰਦੀ ਹੈ?',
      en: 'What self-reflection does "Bura jo dekhan main chala..." teach every seeker?',
    },
    options: {
      hi: [
        'दूसरों के दोष देखने के बजाय स्वयं के मन की शुद्धि करना',
        'संसार की निरंतर निंदा करना',
        'केवल बाहरी यात्रा करना',
        'क्रोध को बढ़ावा देना',
      ],
      pb: [
        'ਦੂਜਿਆਂ ਦੇ ਔਗੁਣ ਵੇਖਣ ਦੀ ਬਜਾਏ ਆਪਣੇ ਮਨ ਨੂੰ ਸ਼ੁੱਧ ਕਰਨਾ',
        'ਸੰਸਾਰ ਦੀ ਨਿੰਦਾ ਕਰਨਾ',
        'ਬਾਹਰੀ ਯਾਤਰਾ ਕਰਨਾ',
        'ਕ੍ਰੋਧ ਵਧਾਉਣਾ',
      ],
      en: [
        'Purify your own mind instead of judging faults in others',
        'Constantly criticize the world',
        'Only travel externally',
        'Nurture anger',
      ],
    },
    correctIndex: 0,
    explanation: {
      hi: 'जब साधक अपने भीतर झाँकता है तो पाता है कि समस्त सुधार की शुरुआत अपने ही मन को शुद्ध करने से होती है।',
      pb: 'ਜਦੋਂ ਸਾਧਕ ਆਪਣੇ ਅੰਦਰ ਝਾਤੀ ਮਾਰਦਾ ਹੈ ਤਾਂ ਸਮਝਦਾ ਹੈ ਕਿ ਸੁਧਾਰ ਦੀ ਸ਼ੁਰੂਆਤ ਆਪਣੇ ਮਨ ਦੀ ਸ਼ੁੱਧੀ ਤੋਂ ਹੁੰਦੀ ਹੈ।',
      en: 'Looking inward reveals that true transformation starts by purifying one’s own heart.',
    },
  },
  {
    id: 'q26-ulatbaasi-kambal',
    question: {
      hi: 'उलटबांसी वाणी "बरसे कंबल, भींजे पानी" में "कंबल" और "पानी" किसके प्रतीक हैं?',
      pb: 'ਉਲਟਬਾਂਸੀ ਬਾਣੀ "ਬਰਸੇ ਕੰਬਲ, ਭੀਂਜੇ ਪਾਣੀ" ਵਿੱਚ "ਕੰਬਲ" ਤੇ "ਪਾਣੀ" ਕਿਸ ਦੇ ਪ੍ਰਤੀਕ ਹਨ?',
      en: 'In the Ulatbaasi verse "Barse kambal, bheenje paani", what do Blanket and Water symbolize?',
    },
    options: {
      hi: [
        'कंबल = परमात्मा की कृपा-वर्षा, पानी = शांत मन व बुद्धि',
        'कंबल = ठंड, पानी = बाढ़',
        'कंबल = ऊन का व्यापार, पानी = समुद्र',
        'कोई रहस्य नहीं, केवल मौसम का वर्णन',
      ],
      pb: [
        'ਕੰਬਲ = ਪਰਮਾਤਮਾ ਦੀ ਕਿਰਪਾ, ਪਾਣੀ = ਸ਼ਾਂਤ ਮਨ ਤੇ ਬੁੱਧੀ',
        'ਕੰਬਲ = ਸਰਦੀ, ਪਾਣੀ = ਹੜ੍ਹ',
        'ਕੰਬਲ = ਵਪਾਰ, ਪਾਣੀ = ਸਮੁੰਦਰ',
        'ਕੇਵਲ ਮੌਸਮ ਦਾ ਵਰਣਨ',
      ],
      en: [
        'Blanket = Divine Grace, Water = Calm receptive mind',
        'Woollen garment and floodwater',
        'Textile trade and ocean',
        'Plain weather forecast',
      ],
    },
    correctIndex: 0,
    explanation: {
      hi: 'उलटबांसी गूढ़ प्रतीकात्मक शैली है जहाँ सतगुरु आध्यात्मिक सत्य को उल्टे लौकिक दृष्टांतों में व्यक्त करते हैं।',
      pb: 'ਉਲਟਬਾਂਸੀ ਗੂੜ੍ਹ ਪ੍ਰਤੀਕ ਸ਼ੈਲੀ ਹੈ ਜਿੱਥੇ ਸਤਗੁਰੂ ਰੂਹਾਨੀ ਸੱਚ ਨੂੰ ਉਲਟੇ ਦ੍ਰਿਸ਼ਟਾਂਤਾਂ ਰਾਹੀਂ ਸਮਝਾਉਂਦੇ ਹਨ।',
      en: 'Ulatbaasi uses striking paradoxes to express inner realization beyond literal logic.',
    },
  },
  {
    id: 'q27-kasturi-kundal',
    question: {
      hi: '"कस्तूरी कुंडल बसे, मृग ढूँढे बन माहि" साखी का सार क्या है?',
      pb: '"ਕਸਤੂਰੀ ਕੁੰਡਲ ਬਸੇ, ਮ੍ਰਿਗ ਢੂੰਢੇ ਬਨ ਮਾਹਿ" ਸਾਖੀ ਦਾ ਸਾਰ ਕੀ ਹੈ?',
      en: 'What is the essence of "Kasturi kundal base, mrig dhoondhe ban maahi"?',
    },
    options: {
      hi: [
        'परमात्मा हमारे ही घट के भीतर विराजमान हैं, उन्हें बाहर खोजना व्यर्थ है',
        'हिरण जंगल में भोजन खोजता है',
        'वन में इत्र की खेती होती है',
        'केवल तीर्थयात्रा ही पर्याप्त है',
      ],
      pb: [
        'ਪਰਮਾਤਮਾ ਸਾਡੇ ਹੀ ਹਿਰਦੇ ਅੰਦਰ ਵੱਸਦਾ ਹੈ, ਬਾਹਰ ਭਟਕਣਾ ਵਿਅਰਥ ਹੈ',
        'ਹਿਰਨ ਜੰਗਲ ਵਿੱਚ ਭੋਜਨ ਲੱਭਦਾ ਹੈ',
        'ਜੰਗਲ ਵਿੱਚ ਖੁਸ਼ਬੂ ਉਗਦੀ ਹੈ',
        'ਕੇਵਲ ਬਾਹਰੀ ਯਾਤਰਾ ਕਾਫ਼ੀ ਹੈ',
      ],
      en: [
        'The Divine resides within your own heart; outward wandering is futile',
        'Deer search for food in forests',
        'Perfume grows in trees',
        'External travel alone suffices',
      ],
    },
    correctIndex: 0,
    explanation: {
      hi: 'जैसे कस्तूरी मृग की नाभि में ही होती है, वैसे ही सत्यपुरुष परमात्मा प्रत्येक जीव के घट के भीतर वास करते हैं।',
      pb: 'ਜਿਵੇਂ ਕਸਤੂਰੀ ਹਿਰਨ ਦੀ ਨਾਭੀ ਵਿੱਚ ਹੁੰਦੀ ਹੈ, ਤਿਵੇਂ ਹੀ ਪਰਮਾਤਮਾ ਹਰ ਜੀਵ ਦੇ ਅੰਦਰ ਵੱਸਦਾ ਹੈ।',
      en: 'Just as musk lies within the deer’s own navel, the Supreme Spirit dwells inside every heart.',
    },
  },
  {
    id: 'q28-amarlok-goal',
    question: {
      hi: 'सतगुरु कबीर साहेब के अनुसार जीवात्मा का परम लक्ष्य "अमरलोक (सत्यलोक)" कैसे प्राप्त होता है?',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਅਨੁਸਾਰ ਜੀਵਾਤਮਾ ਦਾ ਪਰਮ ਲਕਸ਼ "ਅਮਰਲੋਕ (ਸਤਲੋਕ)" ਕਿਵੇਂ ਪ੍ਰਾਪਤ ਹੁੰਦਾ ਹੈ?',
      en: 'According to Satguru Kabir Saheb, how does the soul attain the eternal realm "Amar Lok (Satyalok)"?',
    },
    options: {
      hi: [
        'सच्चे सतगुरु की शरण, सत्यनाम-सारशब्द सुमिरन एवं सात्विक जीवन से',
        'केवल अहंकार और धन बढ़ाने से',
        'कर्मकांड और जीव-हिंसा से',
        'संसार से नफरत करने से',
      ],
      pb: [
        'ਸੱਚੇ ਸਤਗੁਰੂ ਦੀ ਸ਼ਰਨ, ਸਤਯਨਾਮ-ਸਾਰਸ਼ਬਦ ਸਿਮਰਨ ਅਤੇ ਸਾਤਵਿਕ ਜੀਵਨ ਨਾਲ',
        'ਕੇਵਲ ਹੰਕਾਰ ਅਤੇ ਧਨ ਵਧਾਉਣ ਨਾਲ',
        'ਕਰਮਕਾਂਡ ਤੇ ਜੀਵ-ਹਿੰਸਾ ਨਾਲ',
        'ਦੁਨੀਆ ਨਾਲ ਨਫ਼ਰਤ ਕਰਨ ਨਾਲ',
      ],
      en: [
        'Through refuge in a true Satguru, Satyanaam Simran, and pure Satvik living',
        'By increasing ego and material wealth',
        'Through empty rituals and harm',
        'By hating fellow beings',
      ],
    },
    correctIndex: 0,
    explanation: {
      hi: 'समर्थ सतगुरु द्वारा प्रदत्त सत्यनाम-सारशब्द की निष्काम भक्ति और सात्विक आचरण ही अमरलोक का सीधा राजमार्ग है।',
      pb: 'ਸਮਰੱਥ ਸਤਗੁਰੂ ਵੱਲੋਂ ਬਖ਼ਸ਼ੇ ਸਤਯਨਾਮ-ਸਾਰਸ਼ਬਦ ਦੇ ਸਿਮਰਨ ਅਤੇ ਸਾਤਵਿਕ ਆਚਰਣ ਨਾਲ ਹੀ ਅਮਰਲੋਕ ਪ੍ਰਾਪਤ ਹੁੰਦਾ ਹੈ।',
      en: 'Sincere Satyanaam devotion under Satguru grace and pure living form the highway to Amar Lok.',
    },
  },
];

const SESSION_QUESTION_COUNT = 25;

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildRandomizedQuizSession(): QuizQuestionItem[] {
  const picked = shuffleArray(QUIZ_QUESTIONS).slice(0, Math.min(SESSION_QUESTION_COUNT, QUIZ_QUESTIONS.length));
  return picked.map((q) => {
    const indices = shuffleArray([0, 1, 2, 3]);
    const newCorrectIndex = indices.indexOf(q.correctIndex);
    return {
      ...q,
      options: {
        hi: indices.map((i) => q.options.hi[i]),
        pb: indices.map((i) => q.options.pb[i]),
        en: indices.map((i) => q.options.en[i]),
      },
      correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : 0,
    };
  });
}

const QUIZ_STORAGE_KEY = 'sahebworld_kabir_gyan_quiz_stats_v1';

interface QuizStats {
  seekerName: string;
  bestScore: number;
  attempts: number;
  lastScore: number | null;
}

export const KabirGyanQuiz: React.FC<KabirGyanQuizProps> = ({
  language,
  onSelectLanguage,
  onNavigateView,
  onClose,
}) => {
  const { theme, isDarkMode } = useAppTheme();

  const [stats, setStats] = useState<QuizStats>(() => {
    try {
      const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          seekerName: typeof parsed.seekerName === 'string' ? parsed.seekerName : '',
          bestScore: Number(parsed.bestScore) || 0,
          attempts: Number(parsed.attempts) || 0,
          lastScore: typeof parsed.lastScore === 'number' ? parsed.lastScore : null,
        };
      }
    } catch {}
    return { seekerName: '', bestScore: 0, attempts: 0, lastScore: null };
  });

  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestionItem[]>(() =>
    buildRandomizedQuizSession()
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const certCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(stats));
    } catch {}
  }, [stats]);

  const currentQuestion = sessionQuestions[currentIdx] || sessionQuestions[0];

  const ui = {
    hi: {
      title: 'कबीर ज्ञान प्रश्नोत्तरी',
      subtitle: 'सतगुरु कबीर साहेब, ग्रन्थों एवं वंश बयालीस परंपरा से जुड़े २५+ रैंडम प्रामाणिक प्रश्न।',
      questionLabel: 'प्रश्न',
      of: '/',
      bestScore: 'सर्वश्रेष्ठ स्कोर:',
      attempts: 'प्रयास:',
      correctFeedback: 'सही उत्तर!',
      wrongFeedback: 'सही उत्तर है:',
      nextBtn: 'अगला प्रश्न',
      finishBtn: 'परिणाम एवं प्रमाण-पत्र देखें',
      certTitle: 'कबीर ज्ञान प्रमाण-पत्र',
      certSubtitle: 'Certificate of Appreciation',
      certBody: 'को कबीर ज्ञान प्रश्नोत्तरी सफलतापूर्वक पूर्ण करने पर सादर प्रदान किया जाता है।',
      scoreLabel: 'प्राप्तांक:',
      nameLabel: 'प्रमाण-पत्र हेतु आपका नाम:',
      namePlaceholder: 'अपना शुभ नाम लिखें...',
      downloadCert: 'प्रमाण-पत्र डाउनलोड करें (PNG)',
      retakeBtn: 'नए प्रश्नों के साथ पुनः खेलें',
      defaultSeeker: 'श्रद्धालु साधक',
    },
    pb: {
      title: 'ਕਬੀਰ ਗਿਆਨ ਪ੍ਰਸ਼ਨੋਤਰੀ',
      subtitle: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ, ਗ੍ਰੰਥਾਂ ਅਤੇ ਵੰਸ਼ ਬਿਆਲੀ ਪਰੰਪਰਾ ਨਾਲ ਜੁੜੇ ੨੫+ ਰੈਂਡਮ ਪ੍ਰਮਾਣਿਕ ਪ੍ਰਸ਼ਨ।',
      questionLabel: 'ਪ੍ਰਸ਼ਨ',
      of: '/',
      bestScore: 'ਵਧੀਆ ਸਕੋਰ:',
      attempts: 'ਕੋਸ਼ਿਸ਼ਾਂ:',
      correctFeedback: 'ਸਹੀ ਜਵਾਬ!',
      wrongFeedback: 'ਸਹੀ ਜਵਾਬ ਹੈ:',
      nextBtn: 'ਅਗਲਾ ਪ੍ਰਸ਼ਨ',
      finishBtn: 'ਨਤੀਜਾ ਅਤੇ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਵੇਖੋ',
      certTitle: 'ਕਬੀਰ ਗਿਆਨ ਪ੍ਰਮਾਣ-ਪੱਤਰ',
      certSubtitle: 'Certificate of Appreciation',
      certBody: 'ਨੂੰ ਕਬੀਰ ਗਿਆਨ ਪ੍ਰਸ਼ਨੋਤਰੀ ਸਫਲਤਾਪੂਰਵਕ ਪੂਰੀ ਕਰਨ ਤੇ ਸਤਿਕਾਰ ਸਹਿਤ ਭੇਂਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।',
      scoreLabel: 'ਪ੍ਰਾਪਤ ਅੰਕ:',
      nameLabel: 'ਪ੍ਰਮਾਣ-ਪੱਤਰ ਲਈ ਤੁਹਾਡਾ ਨਾਮ:',
      namePlaceholder: 'ਆਪਣਾ ਸ਼ੁਭ ਨਾਮ ਲਿਖੋ...',
      downloadCert: 'ਪ੍ਰਮਾਣ-ਪੱਤਰ ਡਾਊਨਲੋਡ ਕਰੋ (PNG)',
      retakeBtn: 'ਨਵੇਂ ਪ੍ਰਸ਼ਨਾਂ ਨਾਲ ਦੁਬਾਰਾ ਖੇਡੋ',
      defaultSeeker: 'ਸ਼ਰਧਾਲੂ ਸਾਧਕ',
    },
    en: {
      title: 'Kabir Gyan Spiritual Quiz',
      subtitle: '25+ randomized authentic questions on Satguru Kabir Saheb, scriptures, and the Vansh Bayalis lineage.',
      questionLabel: 'Question',
      of: '/',
      bestScore: 'Best Score:',
      attempts: 'Attempts:',
      correctFeedback: 'Correct Answer!',
      wrongFeedback: 'Correct Answer:',
      nextBtn: 'Next Question',
      finishBtn: 'View Score & Certificate',
      certTitle: 'Certificate of Appreciation',
      certSubtitle: 'कबीर ज्ञान प्रमाण-पत्र',
      certBody: 'is hereby honored for successfully completing the Kabir Gyan Spiritual Quiz.',
      scoreLabel: 'Final Score:',
      nameLabel: 'Your Name on Certificate:',
      namePlaceholder: 'Enter your name...',
      downloadCert: 'Download Certificate (PNG)',
      retakeBtn: 'Retake with Shuffled Questions',
      defaultSeeker: 'Devoted Seeker',
    },
  }[language];

  const handleSelectOption = (optIdx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(optIdx);
    if (optIdx === currentQuestion.correctIndex) {
      sacredHaptics.divineBlessing();
      setScore((prev) => prev + 1);
    } else {
      sacredHaptics.lightTap();
    }
  };

  const handleNext = () => {
    sacredHaptics.lightTap();
    if (currentIdx + 1 < sessionQuestions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedIdx(null);
    } else {
      setIsCompleted(true);
      setStats((prev) => ({
        ...prev,
        attempts: prev.attempts + 1,
        lastScore: score,
        bestScore: Math.max(prev.bestScore, score),
      }));
    }
  };

  const handleRestart = () => {
    sacredHaptics.mediumTap();
    setSessionQuestions(buildRandomizedQuizSession());
    setCurrentIdx(0);
    setSelectedIdx(null);
    setScore(0);
    setIsCompleted(false);
  };

  const handleDownloadCertificate = () => {
    sacredHaptics.mediumTap();
    const canvas = certCanvasRef.current || document.createElement('canvas');
    const w = 1200;
    const h = 850;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Cream spiritual parchment background
    ctx.fillStyle = '#FDF8EE';
    ctx.fillRect(0, 0, w, h);

    // Outer royal maroon border
    ctx.strokeStyle = '#6B1D1D';
    ctx.lineWidth = 18;
    ctx.strokeRect(32, 32, w - 64, h - 64);

    // Inner gold border
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 5;
    ctx.strokeRect(56, 56, w - 112, h - 112);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#D97706';
    ctx.font = 'bold 28px Georgia, "Noto Sans Devanagari", "Noto Sans Gurmukhi", serif';
    ctx.fillText(SACRED_BRANDING.header[language], w / 2, 130);

    ctx.fillStyle = '#6B1D1D';
    ctx.font = 'bold 48px Georgia, "Noto Sans Devanagari", "Noto Sans Gurmukhi", serif';
    ctx.fillText(ui.certTitle, w / 2, 210);

    ctx.fillStyle = '#B45309';
    ctx.font = '600 24px Georgia, serif';
    ctx.fillText(ui.certSubtitle, w / 2, 255);

    // Divider
    ctx.strokeStyle = 'rgba(217, 119, 6, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(260, 290);
    ctx.lineTo(w - 260, 290);
    ctx.stroke();

    const recipient = stats.seekerName.trim() || ui.defaultSeeker;
    ctx.fillStyle = '#1F1610';
    ctx.font = 'bold 52px Georgia, "Noto Sans Devanagari", "Noto Sans Gurmukhi", serif';
    ctx.fillText(recipient, w / 2, 385);

    ctx.fillStyle = '#4A3728';
    ctx.font = '26px Georgia, "Noto Sans Devanagari", "Noto Sans Gurmukhi", serif';
    ctx.fillText(ui.certBody, w / 2, 460);

    // Score box
    ctx.fillStyle = '#6B1D1D';
    ctx.fillRect(w / 2 - 190, 515, 380, 92);
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 3;
    ctx.strokeRect(w / 2 - 190, 515, 380, 92);

    ctx.fillStyle = '#FDE68A';
    ctx.font = 'bold 38px Georgia, "Noto Sans Devanagari", "Noto Sans Gurmukhi", serif';
    ctx.fillText(`${ui.scoreLabel} ${score} / ${sessionQuestions.length}`, w / 2, 575);

    const dateStr = new Date().toLocaleDateString(
      language === 'hi' ? 'hi-IN' : language === 'pb' ? 'pa-IN' : 'en-US'
    );
    ctx.fillStyle = '#6B1D1D';
    ctx.font = 'bold 24px Georgia, "Noto Sans Devanagari", "Noto Sans Gurmukhi", serif';
    ctx.fillText(`${SACRED_BRANDING.footer[language]}  ·  ${dateStr}`, w / 2, 715);

    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = url;
    link.download = `kabir-gyan-certificate-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-5 animate-fadeIn">


      {/* Header */}
      <div
        style={{
          backgroundColor: isDarkMode ? '#231812' : '#FDF8EE',
          borderColor: '#D97706',
        }}
        className="rounded-3xl border-2 p-5 sm:p-7 shadow-md space-y-2"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1
            style={{ color: isDarkMode ? '#FDE68A' : '#6B1D1D' }}
            className="text-xl sm:text-3xl font-serif font-black tracking-tight"
          >
            {ui.title}
          </h1>
          <div
            style={{ color: theme.textSecondary }}
            className="text-xs font-serif font-bold tabular-nums flex items-center gap-3"
          >
            <span>
              {ui.bestScore} {stats.bestScore}/{sessionQuestions.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {ui.attempts} {stats.attempts}
            </span>
          </div>
        </div>
        <p style={{ color: theme.textSecondary }} className="text-xs sm:text-sm font-serif leading-relaxed">
          {ui.subtitle}
        </p>
      </div>

      {!isCompleted ? (
        <div
          style={{
            backgroundColor: isDarkMode ? '#1C1612' : '#FFFFFF',
            borderColor: theme.cardBorder,
          }}
          className="rounded-3xl border p-5 sm:p-7 shadow-sm space-y-5"
        >
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-serif font-bold tabular-nums">
              <span style={{ color: isDarkMode ? '#FDE68A' : '#6B1D1D' }}>
                {ui.questionLabel} {currentIdx + 1} {ui.of} {sessionQuestions.length}
              </span>
              <span style={{ color: theme.textSecondary }}>
                {score} / {sessionQuestions.length}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#D97706] rounded-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / sessionQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <h2
            style={{ color: isDarkMode ? '#FEF3C7' : '#3B0A0A' }}
            className="text-lg sm:text-xl font-serif font-black leading-snug"
          >
            {currentQuestion.question[language]}
          </h2>

          {/* Options */}
          <div className="space-y-2.5">
            {currentQuestion.options[language].map((optionText, idx) => {
              const isAnswered = selectedIdx !== null;
              const isChosen = selectedIdx === idx;
              const isCorrect = idx === currentQuestion.correctIndex;

              let borderColor = theme.cardBorder;
              let bgColor = theme.bgSecondary;
              let textColor = theme.textPrimary;

              if (isAnswered) {
                if (isCorrect) {
                  borderColor = '#15803D';
                  bgColor = isDarkMode ? 'rgba(21, 128, 61, 0.25)' : '#ECFDF5';
                  textColor = isDarkMode ? '#BBF7D0' : '#14532D';
                } else if (isChosen) {
                  borderColor = '#B91C1C';
                  bgColor = isDarkMode ? 'rgba(185, 28, 28, 0.25)' : '#FEF2F2';
                  textColor = isDarkMode ? '#FECACA' : '#7F1D1D';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  style={{
                    backgroundColor: bgColor,
                    borderColor,
                    color: textColor,
                  }}
                  className="w-full min-h-[50px] p-3.5 rounded-2xl border-2 text-left text-sm sm:text-base font-serif font-bold flex items-center justify-between gap-3 transition cursor-pointer disabled:cursor-default hover:border-amber-500/70"
                >
                  <span>{optionText}</span>
                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                  {isAnswered && isChosen && !isCorrect && (
                    <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback & Explanation */}
          {selectedIdx !== null && (
            <div
              style={{
                backgroundColor: isDarkMode ? '#231812' : '#FDF8EE',
                borderColor: '#D97706',
              }}
              className="p-4 rounded-2xl border space-y-2 animate-fadeIn"
            >
              <div className="flex items-center gap-2 text-sm font-serif font-black">
                {selectedIdx === currentQuestion.correctIndex ? (
                  <span className="text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    {ui.correctFeedback}
                  </span>
                ) : (
                  <span className="text-red-700 dark:text-red-300 flex items-center gap-1.5">
                    <XCircle className="w-4 h-4" />
                    {ui.wrongFeedback} {currentQuestion.options[language][currentQuestion.correctIndex]}
                  </span>
                )}
              </div>
              <p style={{ color: theme.textSecondary }} className="text-xs sm:text-sm font-serif leading-relaxed flex items-start gap-2">
                <BookOpen className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                <span>{currentQuestion.explanation[language]}</span>
              </p>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6B1D1D] hover:bg-[#541515] text-white text-xs sm:text-sm font-serif font-bold flex items-center gap-2 shadow-sm transition cursor-pointer"
                >
                  <span>
                    {currentIdx + 1 < sessionQuestions.length ? ui.nextBtn : ui.finishBtn}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Certificate of Appreciation */
        <div className="space-y-5 animate-fadeIn">
          {/* Name Input for Certificate */}
          <div
            style={{
              backgroundColor: isDarkMode ? '#1C1612' : '#FFFFFF',
              borderColor: theme.cardBorder,
            }}
            className="rounded-2xl border p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <label
              htmlFor="quiz-certificate-name"
              style={{ color: isDarkMode ? '#FDE68A' : '#6B1D1D' }}
              className="text-xs sm:text-sm font-serif font-black flex items-center gap-2 shrink-0"
            >
              <User className="w-4 h-4 text-[#D97706]" />
              <span>{ui.nameLabel}</span>
            </label>
            <input
              id="quiz-certificate-name"
              type="text"
              value={stats.seekerName}
              onChange={(e) => setStats((prev) => ({ ...prev, seekerName: e.target.value }))}
              placeholder={ui.namePlaceholder}
              style={{
                backgroundColor: theme.bgSecondary,
                borderColor: theme.cardBorder,
                color: theme.textPrimary,
              }}
              className="flex-1 min-h-[42px] px-3.5 py-2 rounded-xl border text-sm font-serif focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>

          {/* Visual Certificate Card */}
          <div
            className="rounded-3xl p-6 sm:p-10 text-center space-y-5 shadow-xl relative"
            style={{
              backgroundColor: '#FDF8EE',
              border: '6px solid #6B1D1D',
              boxShadow: 'inset 0 0 0 6px #FDF8EE, inset 0 0 0 8px #D97706',
              color: '#3B0A0A',
            }}
          >
            <p className="text-sm font-serif font-black text-[#D97706]">
              {SACRED_BRANDING.header[language]}
            </p>

            <div className="flex justify-center">
              <div className="w-16 h-16 rounded-full bg-[#6B1D1D] text-amber-300 flex items-center justify-center shadow-md">
                <Award className="w-9 h-9" />
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl sm:text-4xl font-serif font-black text-[#6B1D1D]">
                {ui.certTitle}
              </h2>
              <p className="text-xs sm:text-sm font-serif font-bold text-[#B45309]">
                {ui.certSubtitle}
              </p>
            </div>

            <div className="py-2 space-y-2">
              <p className="text-2xl sm:text-3xl font-serif font-black text-[#1F1610]">
                {stats.seekerName.trim() || ui.defaultSeeker}
              </p>
              <p className="text-sm sm:text-base font-serif text-[#4A3728] max-w-xl mx-auto">
                {ui.certBody}
              </p>
            </div>

            <div className="inline-block px-6 py-3 rounded-2xl bg-[#6B1D1D] border-2 border-[#D97706] text-amber-200 font-serif font-black text-xl sm:text-2xl tabular-nums">
              {ui.scoreLabel} {score} / {sessionQuestions.length}
            </div>

            <p className="text-xs font-serif font-bold text-[#6B1D1D] pt-2">
              {SACRED_BRANDING.footer[language]} · Saheb World
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={handleDownloadCertificate}
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#6B1D1D] hover:bg-[#541515] text-white text-sm font-serif font-bold flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{ui.downloadCert}</span>
            </button>
            <button
              type="button"
              onClick={handleRestart}
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-serif font-bold flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{ui.retakeBtn}</span>
            </button>
          </div>

          <canvas ref={certCanvasRef} className="hidden" aria-hidden="true" />
        </div>
      )}
    </div>
  );
};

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

export const REHATNAMA_50_RULES: RehatnamaRule[] = [
  // 1-10: Sumiran & Bhakti
  {
    id: '58_rehatnama_0_1',
    ruleNumber: 1,
    orderNumber: 1,
    category: 'sumiran-bhakti',
    title: { hi: 'अमृतवेला जागरण एवं सत्यनाम सुमिरन', pb: 'ਅੰਮ੍ਰਿਤਵੇਲਾ ਜਾਗਰਣ ਅਤੇ ਸਤਯਨਾਮ ਸਿਮਰਨ', en: 'Awaken at Amritvela for Satyanaam Simran' },
    ruleText: {
      hi: 'सूर्योदय से पूर्व ब्रह्ममुहूर्त (अमृतवेला) में उठकर स्नान पश्चात सत्यनाम का सुमिरन करें।',
      pb: 'ਸੂਰਜ ਚੜ੍ਹਨ ਤੋਂ ਪਹਿਲਾਂ ਅੰਮ੍ਰਿਤਵੇਲੇ ਉੱਠ ਕੇ ਇਸ਼ਨਾਨ ਉਪਰੰਤ ਸਤਯਨਾਮ ਦਾ ਸਿਮਰਨ ਕਰੋ।',
      en: 'Rise before sunrise during Amritvela, bathe, and engage in peaceful remembrance of Satyanaam.',
    },
    commentary: {
      hi: 'प्रातःकाल का शांत समय मन को एकाग्र कर सतगुरु चरणों से जोड़ने का सर्वोत्तम अवसर है।',
      pb: 'ਸਵੇਰ ਦਾ ਸ਼ਾਂਤ ਸਮਾਂ ਮਨ ਨੂੰ ਇਕਾਗਰ ਕਰਕੇ ਸਤਗੁਰੂ ਚਰਨਾਂ ਨਾਲ ਜੋੜਨ ਦਾ ਸਭ ਤੋਂ ਉੱਤਮ ਸਮਾਂ ਹੈ।',
      en: 'The calm early morning hour is ideal to center the mind and connect with Satguru.',
    },
  },
  {
    id: '58_rehatnama_0_2',
    ruleNumber: 2,
    orderNumber: 2,
    category: 'sumiran-bhakti',
    title: { hi: 'नित्य प्रभात व संध्या पाठ (नितनेम)', pb: 'ਨਿੱਤ ਪ੍ਰਭਾਤ ਅਤੇ ਸੰਧਿਆ ਪਾਠ (ਨਿਤਨੇਮ)', en: 'Daily Morning & Evening Nitnem' },
    ruleText: {
      hi: 'प्रातः प्रभात पाठ और सायंकाल संध्या आरती का नियम बिना नागा निभाएं।',
      pb: 'ਸਵੇਰੇ ਪ੍ਰਭਾਤ ਪਾਠ ਅਤੇ ਸ਼ਾਮ ਵੇਲੇ ਸੰਧਿਆ ਆਰਤੀ ਦਾ ਨਿਯਮ ਬਿਨਾਂ ਨਾਗਾ ਨਿਭਾਓ।',
      en: 'Observe daily morning Prabhat Path and evening Sandhya Aarti without fail.',
    },
    commentary: {
      hi: 'नित्य नियम साधक के जीवन में आध्यात्मिक अनुशासन और मानसिक शांति का आधार बनता है।',
      pb: 'ਨਿੱਤ ਨਿਯਮ ਸਾਧਕ ਦੇ ਜੀਵਨ ਵਿੱਚ ਅਧਿਆਤਮਿਕ ਅਨੁਸ਼ਾਸਨ ਅਤੇ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਦਾ ਆਧਾਰ ਬਣਦਾ ਹੈ।',
      en: 'Consistent daily prayer builds spiritual discipline and deep inner stillness.',
    },
  },
  {
    id: '58_rehatnama_0_3',
    ruleNumber: 3,
    orderNumber: 3,
    category: 'sumiran-bhakti',
    title: { hi: 'निराकार एक सत्यनाम में अटूट विश्वास', pb: 'ਨਿਰਾਕਾਰ ਇੱਕ ਸਤਯਨਾਮ ਵਿੱਚ ਅਟੁੱਟ ਵਿਸ਼ਵਾਸ', en: 'Steadfast Faith in One Formless Satyanaam' },
    ruleText: {
      hi: 'एक अविनाशी सतगुरु कबीर साहेब एवं सत्यनाम पर अडिग निष्ठा रखें।',
      pb: 'ਇੱਕ ਅਵਿਨਾਸ਼ੀ ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਅਤੇ ਸਤਯਨਾਮ ਉੱਤੇ ਅਟੱਲ ਸ਼ਰਧਾ ਰੱਖੋ।',
      en: 'Maintain unwavering devotion in the one eternal Satguru Kabir Saheb and Satyanaam.',
    },
    commentary: {
      hi: 'अनेक भ्रमों को छोड़कर एक सत्यनाम में मन टिकाना ही सच्ची भक्ति है।',
      pb: 'ਅਨੇਕਾਂ ਭਰਮਾਂ ਨੂੰ ਛੱਡ ਕੇ ਇੱਕ ਸਤਯਨਾਮ ਵਿੱਚ ਮਨ ਟਿਕਾਉਣਾ ਹੀ ਸੱਚੀ ਭਗਤੀ ਹੈ।',
      en: 'Leaving behind scattered illusions to anchor the heart in Satyanaam is true devotion.',
    },
  },
  {
    id: '58_rehatnama_0_4',
    ruleNumber: 4,
    orderNumber: 4,
    category: 'sumiran-bhakti',
    title: { hi: 'सूरत-शब्द योग व श्वास-श्वास सुमिरन', pb: 'ਸੁਰਤਿ-ਸ਼ਬਦ ਯੋਗ ਤੇ ਸੁਆਸ-ਸੁਆਸ ਸਿਮਰਨ', en: 'Breath-by-Breath Inner Simran' },
    ruleText: {
      hi: 'दैनिक कार्य करते हुए भी श्वास-श्वास में सत्यनाम का अजपा जप बनाए रखें।',
      pb: 'ਰੋਜ਼ਾਨਾ ਕੰਮ-ਕਾਰ ਕਰਦਿਆਂ ਵੀ ਸੁਆਸ-ਸੁਆਸ ਸਤਯਨਾਮ ਦਾ ਅੰਦਰੂਨੀ ਸਿਮਰਨ ਜਾਰੀ ਰੱਖੋ।',
      en: 'Maintain continuous silent remembrance of Satyanaam with every breath even amid daily duties.',
    },
    commentary: {
      hi: 'हाथ से कर्तव्य कर्म और हृदय में सतगुरु का ध्यान — यही सहज योग है।',
      pb: 'ਹੱਥਾਂ ਨਾਲ ਕਰਤੱਵ-ਕਰਮ ਅਤੇ ਹਿਰਦੇ ਵਿੱਚ ਸਤਗੁਰੂ ਦਾ ਧਿਆਨ — ਇਹੀ ਸਹਿਜ ਯੋਗ ਹੈ।',
      en: 'Working dutifully with hands while holding Satguru in the heart is Sahaj Yoga.',
    },
  },
  {
    id: '58_rehatnama_0_5',
    ruleNumber: 5,
    orderNumber: 5,
    category: 'sumiran-bhakti',
    title: { hi: 'पाखंड और अंधविश्वास का पूर्ण त्याग', pb: 'ਪਾਖੰਡ ਅਤੇ ਅੰਧਵਿਸ਼ਵਾਸ ਦਾ ਪੂਰਨ ਤਿਆਗ', en: 'Renounce Superstition & Empty Ritualism' },
    ruleText: {
      hi: 'जादू-टोना, तंत्र-मंत्र, बाहरी आडंबर और अंधविश्वास से सर्वथा दूर रहें।',
      pb: 'ਜਾਦੂ-ਟੋਣਾ, ਵਹਿਮ-ਭਰਮ ਅਤੇ ਬਾਹਰੀ ਦਿਖਾਵੇ ਤੋਂ ਸਦਾ ਦੂਰ ਰਹੋ।',
      en: 'Stay completely away from superstition, sorcery, omens, and empty outward show.',
    },
    commentary: {
      hi: 'सतगुरु कबीर साहेब ने विवेक और सत्य अनुभव को ही धर्म का कसौटी बताया है।',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਵਿਵੇਕ ਅਤੇ ਸੱਚੇ ਅਨੁਭਵ ਨੂੰ ਹੀ ਧਰਮ ਦੀ ਕਸੌਟੀ ਦੱਸਿਆ ਹੈ।',
      en: 'Satguru Kabir Saheb established wisdom and direct truth as the measure of spirituality.',
    },
  },
  {
    id: '58_rehatnama_0_6',
    ruleNumber: 6,
    orderNumber: 6,
    category: 'sumiran-bhakti',
    title: { hi: 'साखी व बीजक वाणी का नित्य स्वाध्याय', pb: 'ਸਾਖੀ ਅਤੇ ਬੀਜਕ ਬਾਣੀ ਦਾ ਨਿੱਤ ਸਵਾਧਿਆਏ', en: 'Daily Contemplative Study of Sacred Vani' },
    ruleText: {
      hi: 'प्रतिदिन कम से कम एक साखी या पद अर्थ सहित पढ़कर जीवन में उतारें।',
      pb: 'ਹਰ ਰੋਜ਼ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਸਾਖੀ ਜਾਂ ਪਦ ਅਰਥਾਂ ਸਮੇਤ ਪੜ੍ਹ ਕੇ ਜੀਵਨ ਵਿੱਚ ਧਾਰਨ ਕਰੋ।',
      en: 'Read and reflect on at least one Sakhi or Shabad daily with its inner meaning.',
    },
    commentary: {
      hi: 'केवल पाठ ही नहीं, वाणी के मर्म को समझकर आचरण करना सच्चा स्वाध्याय है।',
      pb: 'ਕੇਵਲ ਪਾਠ ਹੀ ਨਹੀਂ, ਬਾਣੀ ਦੇ ਮਰਮ ਨੂੰ ਸਮਝ ਕੇ ਆਚਰਣ ਕਰਨਾ ਹੀ ਸੱਚਾ ਸਵਾਧਿਆਏ ਹੈ।',
      en: 'True Swadhyay means understanding the essence of the Vani and living by it.',
    },
  },
  {
    id: '58_rehatnama_0_7',
    ruleNumber: 7,
    orderNumber: 7,
    category: 'sumiran-bhakti',
    title: { hi: 'मौन ध्यान एवं आत्म-निरीक्षण', pb: 'ਮੌਨ ਧਿਆਨ ਅਤੇ ਆਤਮ-ਨਿਰੀਖਣ', en: 'Silent Meditation & Self-Reflection' },
    ruleText: {
      hi: 'रात्रि शयन से पूर्व १० मिनट मौन बैठकर दिन भर के कर्मों का आत्म-निरीक्षण करें।',
      pb: 'ਰਾਤ ਨੂੰ ਸੌਣ ਤੋਂ ਪਹਿਲਾਂ ੧੦ ਮਿੰਟ ਮੌਨ ਬੈਠ ਕੇ ਦਿਨ ਭਰ ਦੇ ਕਰਮਾਂ ਦਾ ਆਤਮ-ਨਿਰੀਖਣ ਕਰੋ।',
      en: 'Sit silently for 10 minutes before sleep to review your thoughts and deeds of the day.',
    },
    commentary: {
      hi: 'दिन की त्रुटियों के लिए सतगुरु से क्षमा व सुधार की प्रार्थना करें।',
      pb: 'ਦਿਨ ਦੀਆਂ ਭੁੱਲਾਂ ਲਈ ਸਤਗੁਰੂ ਪਾਸੋਂ ਖਿਮਾ ਅਤੇ ਸੁਧਾਰ ਦੀ ਅਰਦਾਸ ਕਰੋ।',
      en: 'Offer humble prayer to Satguru for correction and inner clarity.',
    },
  },
  {
    id: '58_rehatnama_0_8',
    ruleNumber: 8,
    orderNumber: 8,
    category: 'sumiran-bhakti',
    title: { hi: 'पूर्णिमा एवं सत्संग पर्व पर विशेष भक्ति', pb: 'ਪੂਰਨਮਾਸ਼ੀ ਅਤੇ ਸਤਿਸੰਗ ਪੁਰਬ ਉੱਤੇ ਵਿਸ਼ੇਸ਼ ਭਗਤੀ', en: 'Special Devotion on Purnima & Satsang Days' },
    ruleText: {
      hi: 'प्रत्येक पूर्णिमा व कबीर प्रकट दिवस पर चौका-आरती, नाम सुमिरन व सत्संग में भाग लें।',
      pb: 'ਹਰੇਕ ਪੂਰਨਮਾਸ਼ੀ ਅਤੇ ਕਬੀਰ ਪ੍ਰਗਟ ਦਿਵਸ ਉੱਤੇ ਚੌਕਾ-ਆਰਤੀ, ਸਿਮਰਨ ਤੇ ਸਤਿਸੰਗ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ।',
      en: 'Participate in Chouka-Aarti, Simran, and Satsang on every Purnima and Kabir Prakat Diwas.',
    },
    commentary: {
      hi: 'सत्संग पर्व साधकों के हृदय में भक्ति व सात्विक संकल्प को नवजीवन देते हैं।',
      pb: 'ਸਤਿਸੰਗ ਪੁਰਬ ਸਾਧਕਾਂ ਦੇ ਹਿਰਦੇ ਵਿੱਚ ਭਗਤੀ ਅਤੇ ਸਾਤਵਿਕ ਸੰਕਲਪ ਨੂੰ ਨਵੀਂ ਊਰਜਾ ਦਿੰਦੇ ਹਨ।',
      en: 'Sacred Purnima gatherings renew devotion and pure resolves in every seeker.',
    },
  },
  {
    id: '58_rehatnama_0_9',
    ruleNumber: 9,
    orderNumber: 9,
    category: 'sumiran-bhakti',
    title: { hi: 'संत-सत्संग को प्रथम प्राथमिकता', pb: 'ਸੰਤ-ਸਤਿਸੰਗ ਨੂੰ ਪਹਿਲੀ ਤਰਜੀਹ', en: 'Prioritize True Satsang & Virtuous Company' },
    ruleText: {
      hi: 'कुसंग से बचकर नित्य संतों, गुरुभाइयों व ज्ञानवान साधकों की संगति करें।',
      pb: 'ਕੁਸੰਗਤ ਤੋਂ ਬਚ ਕੇ ਸਦਾ ਸੰਤਾਂ, ਗੁਰੂਭਾਈਆਂ ਅਤੇ ਗਿਆਨਵਾਨ ਸਾਧਕਾਂ ਦੀ ਸੰਗਤ ਕਰੋ।',
      en: 'Avoid corrupting company and seek the fellowship of saints and sincere devotees.',
    },
    commentary: {
      hi: 'संगति से ही बुद्धि और संस्कारों का निर्माण होता है; सत्संग पारस के समान है।',
      pb: 'ਸੰਗਤ ਨਾਲ ਹੀ ਬੁੱਧੀ ਅਤੇ ਸੰਸਕਾਰਾਂ ਦਾ ਨਿਰਮਾਣ ਹੁੰਦਾ ਹੈ; ਸਤਿਸੰਗ ਪਾਰਸ ਦੇ ਸਮਾਨ ਹੈ।',
      en: 'Association shapes consciousness; noble Satsang transforms the seeker like the philosopher’s stone.',
    },
  },
  {
    id: '58_rehatnama_0_10',
    ruleNumber: 10,
    orderNumber: 10,
    category: 'sumiran-bhakti',
    title: { hi: 'अहंकार-शून्य होकर साहेब बंदगी करना', pb: 'ਹੰਕਾਰ-ਰਹਿਤ ਹੋ ਕੇ ਸਾਹੇਬ ਬੰਦਗੀ ਕਰਨਾ', en: 'Humble Salutation with Saheb Bandagi Saheb' },
    ruleText: {
      hi: 'परस्पर मिलने पर विनयपूर्वक "साहेब बंदगी साहेब" कहकर अभिवादन करें।',
      pb: 'ਆਪਸ ਵਿੱਚ ਮਿਲਣ ਵੇਲੇ ਨਿਮਰਤਾ ਸਹਿਤ "ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ" ਕਹਿ ਕੇ ਬੰਦਗੀ ਕਰੋ।',
      en: 'Greet everyone humbly with "Saheb Bandagi Saheb", recognizing the Divine in all.',
    },
    commentary: {
      hi: 'बंदगी का अर्थ है प्रत्येक घट में विराजमान साहेब के प्रति विनम्र समर्पण।',
      pb: 'ਬੰਦਗੀ ਦਾ ਅਰਥ ਹੈ ਹਰੇਕ ਘਟ ਵਿੱਚ ਵੱਸਦੇ ਸਾਹੇਬ ਪ੍ਰਤੀ ਨਿਮਰ ਸਮਰਪਣ।',
      en: 'Bandagi means humble reverence toward the Supreme Presence dwelling in every heart.',
    },
  },

  // 11-20: Ahar & Shuddhi
  {
    id: '58_rehatnama_0_11',
    ruleNumber: 11,
    orderNumber: 11,
    category: 'ahar-shuddhi',
    title: { hi: 'मांस और जीव-हत्या का सर्वथा त्याग', pb: 'ਮਾਸ ਅਤੇ ਜੀਵ-ਹੱਤਿਆ ਦਾ ਸਦਾ ਲਈ ਤਿਆਗ', en: 'Complete Abstinence from Meat & Flesh' },
    ruleText: {
      hi: 'किसी भी रूप में मांस, मछली, अंडा व मांसाहारी पदार्थों का सेवन कभी न करें।',
      pb: 'ਕਿਸੇ ਵੀ ਰੂਪ ਵਿੱਚ ਮਾਸ, ਮੱਛੀ, ਆਂਡਾ ਜਾਂ ਮਾਸਾਹਾਰੀ ਭੋਜਨ ਦਾ ਸੇਵਨ ਕਦੇ ਨਾ ਕਰੋ।',
      en: 'Completely abstain from meat, fish, eggs, and all flesh foods in every form.',
    },
    commentary: {
      hi: 'सब जीवों में साहेब का वास है; दया धर्म का मूल है और मांसाहार कबीर पंथ में सर्वथा वर्जित है।',
      pb: 'ਸਭ ਜੀਵਾਂ ਵਿੱਚ ਸਾਹੇਬ ਦਾ ਵਾਸ ਹੈ; ਦਇਆ ਧਰਮ ਦਾ ਮੂਲ ਹੈ ਅਤੇ ਮਾਸਾਹਾਰ ਕਬੀਰ ਪੰਥ ਵਿੱਚ ਪੂਰੀ ਤਰ੍ਹਾਂ ਵਰਜਿਤ ਹੈ।',
      en: 'The Creator dwells in all beings; mercy is the root of dharma and meat is strictly forbidden.',
    },
  },
  {
    id: '58_rehatnama_0_12',
    ruleNumber: 12,
    orderNumber: 12,
    category: 'ahar-shuddhi',
    title: { hi: 'मदिरा व सर्व नशीले पदार्थों से निवृत्ति', pb: 'ਸ਼ਰਾਬ ਅਤੇ ਸਾਰੇ ਨਸ਼ੀਲੇ ਪਦਾਰਥਾਂ ਤੋਂ ਤਿਆਗ', en: 'Zero Tolerance for Alcohol & Intoxicants' },
    ruleText: {
      hi: 'शराब, तंबाकू, बीड़ी, सिगरेट, भांग, अफीम आदि किसी भी नशे का सेवन न करें।',
      pb: 'ਸ਼ਰਾਬ, ਤੰਬਾਕੂ, ਬੀੜੀ, ਸਿਗਰਟ, ਭੰਗ, ਅਫੀਮ ਆਦਿ ਕਿਸੇ ਵੀ ਨਸ਼ੇ ਦਾ ਸੇਵਨ ਨਾ ਕਰੋ।',
      en: 'Abstain completely from alcohol, tobacco, smoking, and all intoxicants or drugs.',
    },
    commentary: {
      hi: 'नशा विवेक का नाश करता है; कबीर पंथ का साधक केवल सत्यनाम के प्रेम-रस का पान करता है।',
      pb: 'ਨਸ਼ਾ ਵਿਵੇਕ ਦਾ ਨਾਸ਼ ਕਰਦਾ ਹੈ; ਕਬੀਰ ਪੰਥ ਦਾ ਸਾਧਕ ਕੇਵਲ ਸਤਯਨਾਮ ਦੇ ਪ੍ਰੇਮ-ਰਸ ਦਾ ਪਾਨ ਕਰਦਾ ਹੈ।',
      en: 'Intoxication clouds discernment; a seeker drinks solely the nectar of Satyanaam.',
    },
  },
  {
    id: '58_rehatnama_0_13',
    ruleNumber: 13,
    orderNumber: 13,
    category: 'ahar-shuddhi',
    title: { hi: 'शुद्ध शाकाहारी एवं सात्विक भोजन', pb: 'ਸ਼ੁੱਧ ਸ਼ਾਕਾਹਾਰੀ ਅਤੇ ਸਾਤਵਿਕ ਭੋਜਨ', en: 'Pure Vegetarian & Satvik Diet' },
    ruleText: {
      hi: 'परिश्रम की शुद्ध कमाई से बना सादा, सात्विक और शाकाहारी भोजन ही ग्रहण करें।',
      pb: 'ਮਿਹਨਤ ਦੀ ਸ਼ੁੱਧ ਕਮਾਈ ਨਾਲ ਬਣਿਆ ਸਾਦਾ, ਸਾਤਵਿਕ ਅਤੇ ਸ਼ਾਕਾਹਾਰੀ ਭੋਜਨ ਹੀ ਛਕੋ।',
      en: 'Consume simple, fresh, vegetarian, and Satvik food earned through honest labor.',
    },
    commentary: {
      hi: 'जैसा खावे अन्न वैसा होवे मन — सात्विक अन्न से विचार भी निर्मल रहते हैं।',
      pb: 'ਜਿਹਾ ਖਾਵੇ ਅੰਨ ਤਿਹਾ ਹੋਵੇ ਮਨ — ਸਾਤਵਿਕ ਭੋਜਨ ਨਾਲ ਵਿਚਾਰ ਵੀ ਨਿਰਮਲ ਰਹਿੰਦੇ ਹਨ।',
      en: 'As is the food, so becomes the mind; pure food sustains clarity and serenity.',
    },
  },
  {
    id: '58_rehatnama_0_14',
    ruleNumber: 14,
    orderNumber: 14,
    category: 'ahar-shuddhi',
    title: { hi: 'भोजन से पूर्व सतगुरु स्मरण व कृतज्ञता', pb: 'ਭੋਜਨ ਤੋਂ ਪਹਿਲਾਂ ਸਤਗੁਰੂ ਸਿਮਰਨ ਤੇ ਸ਼ੁਕਰਾਨਾ', en: 'Gratitude & Remembrance Before Meals' },
    ruleText: {
      hi: 'भोजन ग्रहण करने से पहले अन्नदाता सतगुरु साहेब को अर्पण कर सत्यनाम का स्मरण करें।',
      pb: 'ਭੋਜਨ ਛਕਣ ਤੋਂ ਪਹਿਲਾਂ ਅੰਨਦਾਤਾ ਸਤਗੁਰੂ ਸਾਹੇਬ ਨੂੰ ਅਰਪਣ ਕਰਕੇ ਸਤਯਨਾਮ ਦਾ ਸਿਮਰਨ ਕਰੋ।',
      en: 'Offer gratitude to Satguru Saheb and remember Satyanaam before partaking of any meal.',
    },
    commentary: {
      hi: 'कृतज्ञता पूर्वक ग्रहण किया गया भोजन प्रसाद बन जाता है और अहंकार मिटाता है।',
      pb: 'ਸ਼ੁਕਰਾਨੇ ਨਾਲ ਛਕਿਆ ਹੋਇਆ ਭੋਜਨ ਪ੍ਰਸ਼ਾਦ ਬਣ ਜਾਂਦਾ ਹੈ ਅਤੇ ਹੰਕਾਰ ਮਿਟਾਉਂਦਾ ਹੈ।',
      en: 'Food received in gratitude becomes sacred Prasad and nurtures humility.',
    },
  },
  {
    id: '58_rehatnama_0_15',
    ruleNumber: 15,
    orderNumber: 15,
    category: 'ahar-shuddhi',
    title: { hi: 'तामसिक एवं अनैतिक आहार का परिहार', pb: 'ਤਾਮਸਿਕ ਅਤੇ ਅਨੈਤਿਕ ਆਹਾਰ ਤੋਂ ਪਰਹੇਜ਼', en: 'Avoid Tamasic & Unclean Foods' },
    ruleText: {
      hi: 'अति उत्तेजक, बासी या अनैतिक ढंग से प्राप्त भोजन का त्याग करें।',
      pb: 'ਬਹੁਤ ਜ਼ਿਆਦਾ ਤਾਮਸਿਕ, ਬੇਹਾ ਜਾਂ ਅਨੈਤਿਕ ਢੰਗ ਨਾਲ ਪ੍ਰਾਪਤ ਭੋਜਨ ਦਾ ਤਿਆਗ ਕਰੋ।',
      en: 'Avoid stale, overly stimulating tamasic food or anything obtained dishonestly.',
    },
    commentary: {
      hi: 'संयमित आहार मन में शांति, स्वास्थ्य और भक्ति की स्थिरता देता है।',
      pb: 'ਸੰਜਮੀ ਆਹਾਰ ਮਨ ਵਿੱਚ ਸ਼ਾਂਤੀ, ਸਿਹਤ ਅਤੇ ਭਗਤੀ ਦੀ ਸਥਿਰਤਾ ਦਿੰਦਾ ਹੈ।',
      en: 'Balanced, clean eating preserves vitality and steadiness in devotion.',
    },
  },
  {
    id: '58_rehatnama_0_16',
    ruleNumber: 16,
    orderNumber: 16,
    category: 'ahar-shuddhi',
    title: { hi: 'शरीर, वस्त्र एवं आसन की स्वच्छता', pb: 'ਸਰੀਰ, ਕੱਪੜਿਆਂ ਅਤੇ ਆਸਣ ਦੀ ਸਫਾਈ', en: 'Cleanliness of Body, Garments & Sanctum' },
    ruleText: {
      hi: 'तन, वस्त्र, घर और पूजा-आसन को प्रतिदिन स्वच्छ एवं पवित्र रखें।',
      pb: 'ਸਰੀਰ, ਕੱਪੜੇ, ਘਰ ਅਤੇ ਪਾਠ-ਆਸਣ ਨੂੰ ਹਰ ਰੋਜ਼ ਸਾਫ਼ ਅਤੇ ਪਵਿੱਤਰ ਰੱਖੋ।',
      en: 'Keep your body, clothing, home, and meditation seat clean and pure each day.',
    },
    commentary: {
      hi: 'बाह्य स्वच्छता आंतरिक पवित्रता और भक्ति के प्रति आदर का प्रतीक है।',
      pb: 'ਬਾਹਰੀ ਸਫਾਈ ਅੰਦਰੂਨੀ ਪਵਿੱਤਰਤਾ ਅਤੇ ਭਗਤੀ ਪ੍ਰਤੀ ਸਤਿਕਾਰ ਦਾ ਪ੍ਰਤੀਕ ਹੈ।',
      en: 'Outer cleanliness reflects inner purity and respect for sacred practice.',
    },
  },
  {
    id: '58_rehatnama_0_17',
    ruleNumber: 17,
    orderNumber: 17,
    category: 'ahar-shuddhi',
    title: { hi: 'जल व अन्न का सम्मान (छान-शुद्धि)', pb: 'ਜਲ ਅਤੇ ਅੰਨ ਦਾ ਸਤਿਕਾਰ (ਸ਼ੁੱਧਤਾ)', en: 'Respect for Water & Food' },
    ruleText: {
      hi: 'जल को छानकर व स्वच्छ रखकर उपयोग करें तथा अन्न का दाना कभी व्यर्थ न फेंकें।',
      pb: 'ਜਲ ਨੂੰ ਛਾਣ ਕੇ ਤੇ ਸਾਫ਼ ਰੱਖ ਕੇ ਵਰਤੋ ਅਤੇ ਅੰਨ ਦਾ ਦਾਣਾ ਕਦੇ ਬਰਬਾਦ ਨਾ ਕਰੋ।',
      en: 'Use clean, filtered water thoughtfully and never waste a single grain of food.',
    },
    commentary: {
      hi: 'सूक्ष्म जीवों की रक्षा और प्राकृतिक संसाधनों का आदर कबीर पंथ की मूल मर्यादा है।',
      pb: 'ਸੂਖਮ ਜੀਵਾਂ ਦੀ ਰੱਖਿਆ ਅਤੇ ਕੁਦਰਤੀ ਸਾਧਨਾਂ ਦਾ ਸਤਿਕਾਰ ਕਬੀਰ ਪੰਥ ਦੀ ਮੂਲ ਮਰਿਆਦਾ ਹੈ।',
      en: 'Protecting tiny life and honoring nature’s gifts are core Kabir Panth values.',
    },
  },
  {
    id: '58_rehatnama_0_18',
    ruleNumber: 18,
    orderNumber: 18,
    category: 'ahar-shuddhi',
    title: { hi: 'युक्ताहार — न अति भोग, न शरीर कष्ट', pb: 'ਸੰਜਮੀ ਆਹਾਰ — ਨਾ ਅਤਿ ਭੋਗ, ਨਾ ਸਰੀਰਕ ਕਸ਼ਟ', en: 'Moderation in Eating & Fasting' },
    ruleText: {
      hi: 'न आवश्यकता से अधिक खाएं और न ही व्यर्थ के कठोर उपवास से देह को क्लेश दें।',
      pb: 'ਨਾ ਲੋੜ ਤੋਂ ਵੱਧ ਖਾਓ ਅਤੇ ਨਾ ਹੀ ਵਿਅਰਥ ਦੇ ਕਠੋਰ ਵਰਤਾਂ ਨਾਲ ਸਰੀਰ ਨੂੰ ਕਸ਼ਟ ਦਿਓ।',
      en: 'Practice moderation: neither overindulge nor torment the body with extreme fasting.',
    },
    commentary: {
      hi: 'कबीर साहेब का मार्ग मध्यम व सहज मार्ग है — शरीर साधन है, इसे स्वस्थ रखें।',
      pb: 'ਕਬੀਰ ਸਾਹੇਬ ਦਾ ਮਾਰਗ ਮੱਧਮ ਅਤੇ ਸਹਿਜ ਮਾਰਗ ਹੈ — ਸਰੀਰ ਸਾਧਨ ਹੈ, ਇਸਨੂੰ ਤੰਦਰੁਸਤ ਰੱਖੋ।',
      en: 'Kabir Saheb teaches the balanced middle path; care for the body as a vessel of Sadhana.',
    },
  },
  {
    id: '58_rehatnama_0_19',
    ruleNumber: 19,
    orderNumber: 19,
    category: 'ahar-shuddhi',
    title: { hi: 'जुआ, सट्टा व अनीति की कमाई से दूर रहना', pb: 'ਜੂਆ, ਸੱਟਾ ਤੇ ਅਨੀਤੀ ਦੀ ਕਮਾਈ ਤੋਂ ਦੂਰ ਰਹਿਣਾ', en: 'Refrain from Gambling & Dishonest Earnings' },
    ruleText: {
      hi: 'जुआ, सट्टा, लॉटरी, घूस या किसी के शोषण से प्राप्त धन को घर में न लाएं।',
      pb: 'ਜੂਆ, ਸੱਟਾ, ਰਿਸ਼ਵਤ ਜਾਂ ਕਿਸੇ ਦੇ ਸ਼ੋਸ਼ਣ ਨਾਲ ਕਮਾਇਆ ਧਨ ਘਰ ਵਿੱਚ ਨਾ ਲਿਆਓ।',
      en: 'Refrain strictly from gambling, bribery, fraud, or wealth gained by exploiting others.',
    },
    commentary: {
      hi: 'ईमानदारी की रूखी-सूखी रोटी भी अमृत समान सुख और निर्भयता प्रदान करती है।',
      pb: 'ਇਮਾਨਦਾਰੀ ਦੀ ਰੁੱਖੀ-ਸੁੱਖੀ ਰੋਟੀ ਵੀ ਅੰਮ੍ਰਿਤ ਸਮਾਨ ਸੁੱਖ ਅਤੇ ਨਿਰਭੈਤਾ ਦਿੰਦੀ ਹੈ।',
      en: 'Even simple bread earned honestly grants peace and fearlessness.',
    },
  },
  {
    id: '58_rehatnama_0_20',
    ruleNumber: 20,
    orderNumber: 20,
    category: 'ahar-shuddhi',
    title: { hi: 'दशांश दान — परिश्रम की कमाई का सदुपयोग', pb: 'ਦਸਵੰਧ ਦਾਨ — ਮਿਹਨਤ ਦੀ ਕਮਾਈ ਦੀ ਸਦਵਰਤੋਂ', en: 'Charitable Sharing from Honest Income' },
    ruleText: {
      hi: 'अपनी न्यायपूर्ण कमाई का एक हिस्सा दीन-दुखियों, सेवा व सत्संग कार्यों में लगाएं।',
      pb: 'ਆਪਣੀ ਹੱਕ-ਹਲਾਲ ਦੀ ਕਮਾਈ ਦਾ ਇੱਕ ਹਿੱਸਾ ਲੋੜਵੰਦਾਂ, ਸੇਵਾ ਅਤੇ ਸਤਿਸੰਗ ਕਾਰਜਾਂ ਵਿੱਚ ਲਗਾਓ।',
      en: 'Dedicate a portion of your honest earnings to charity, relief of suffering, and Satsang.',
    },
    commentary: {
      hi: 'दान से धन की शुद्धि होती है और हृदय में लोभ का बंधन ढीला पड़ता है।',
      pb: 'ਦਾਨ ਨਾਲ ਧਨ ਦੀ ਸ਼ੁੱਧੀ ਹੁੰਦੀ ਹੈ ਅਤੇ ਹਿਰਦੇ ਵਿੱਚੋਂ ਲੋਭ ਦਾ ਬੰਧਨ ਖੁੱਲ੍ਹਦਾ ਹੈ।',
      en: 'Generous giving purifies wealth and loosens greed from the heart.',
    },
  },

  // 21-30: Vani & Vyavahar
  {
    id: '58_rehatnama_0_21',
    ruleNumber: 21,
    orderNumber: 21,
    category: 'vani-vyavahar',
    title: { hi: 'सत्य वचन — झूठ और छल का त्याग', pb: 'ਸੱਚੇ ਬਚਨ — ਝੂਠ ਅਤੇ ਛਲ ਦਾ ਤਿਆਗ', en: 'Always Speak Truth without Deceit' },
    ruleText: {
      hi: 'व्यवहार में सदैव सत्य बोलें; स्वार्थ व भय के कारण असत्य व कपट न करें।',
      pb: 'ਵਿਵਹਾਰ ਵਿੱਚ ਸਦਾ ਸੱਚ ਬੋਲੋ; ਸੁਆਰਥ ਜਾਂ ਡਰ ਕਾਰਨ ਝੂਠ ਅਤੇ ਕਪਟ ਨਾ ਕਰੋ।',
      en: 'Speak the truth consistently; never resort to falsehood or deception out of selfishness or fear.',
    },
    commentary: {
      hi: '"सांच बराबर तप नहीं, झूठ बराबर पाप" — सत्य ही सतगुरु प्राप्ति का सीधा मार्ग है।',
      pb: '"ਸਾਂਚ ਬਰਾਬਰ ਤਪ ਨਹੀਂ, ਝੂਠ ਬਰਾਬਰ ਪਾਪ" — ਸੱਚ ਹੀ ਸਤਗੁਰੂ ਪ੍ਰਾਪਤੀ ਦਾ ਸਿੱਧਾ ਮਾਰਗ ਹੈ।',
      en: 'Truth is the highest austerity and the direct path to Satguru.',
    },
  },
  {
    id: '58_rehatnama_0_22',
    ruleNumber: 22,
    orderNumber: 22,
    category: 'vani-vyavahar',
    title: { hi: 'मीठी, विनम्र व शीतल वाणी', pb: 'ਮਿੱਠੀ, ਨਿਮਰ ਅਤੇ ਸ਼ੀਤਲ ਬਾਣੀ', en: 'Sweet, Gentle & Humble Speech' },
    ruleText: {
      hi: 'क्रोध व अहंकार को त्यागकर सदा मधुर, सभ्य और शीतल वाणी का प्रयोग करें।',
      pb: 'ਕ੍ਰੋਧ ਅਤੇ ਹੰਕਾਰ ਨੂੰ ਤਿਆਗ ਕੇ ਸਦਾ ਮਿੱਠੇ, ਸੱਭਿਅਕ ਅਤੇ ਸ਼ੀਤਲ ਬੋਲ ਬੋਲੋ।',
      en: 'Renounce harshness and pride; speak softly, politely, and compassionately to all.',
    },
    commentary: {
      hi: 'मीठे वचन दूसरों को शीतलता देते हैं और बोलने वाले के हृदय को भी शांत रखते हैं।',
      pb: 'ਮਿੱਠੇ ਬੋਲ ਦੂਜਿਆਂ ਨੂੰ ਠੰਡਕ ਦਿੰਦੇ ਹਨ ਅਤੇ ਬੋਲਣ ਵਾਲੇ ਦੇ ਹਿਰਦੇ ਨੂੰ ਵੀ ਸ਼ਾਂਤ ਰੱਖਦੇ ਹਨ।',
      en: 'Gentle speech cools other hearts and keeps the speaker peaceful within.',
    },
  },
  {
    id: '58_rehatnama_0_23',
    ruleNumber: 23,
    orderNumber: 23,
    category: 'vani-vyavahar',
    title: { hi: 'पर-निंदा और चुगली से बचना', pb: 'ਪਰ-ਨਿੰਦਿਆ ਅਤੇ ਚੁਗਲੀ ਤੋਂ ਬਚਣਾ', en: 'Abstain from Backbiting & Gossip' },
    ruleText: {
      hi: 'किसी की पीठ पीछे बुराई, चुगली या व्यर्थ के वाद-विवाद में न पड़ें।',
      pb: 'ਕਿਸੇ ਦੀ ਪਿੱਠ ਪਿੱਛੇ ਨਿੰਦਿਆ, ਚੁਗਲੀ ਜਾਂ ਵਿਅਰਥ ਦੇ ਝਗੜਿਆਂ ਵਿੱਚ ਨਾ ਪਵੋ।',
      en: 'Never indulge in slander, gossip behind someone’s back, or fruitless quarrels.',
    },
    commentary: {
      hi: 'दुर्गुण पर-निंदा में नहीं, स्वयं के दोष सुधारने में ध्यान लगाना साधु लक्षण है।',
      pb: 'ਦੂਜਿਆਂ ਦੇ ਔਗੁਣ ਲੱਭਣ ਦੀ ਥਾਂ ਆਪਣੇ ਦੋਸ਼ ਸੁਧਾਰਨ ਵਿੱਚ ਧਿਆਨ ਲਗਾਉਣਾ ਸਾਧੂ ਲੱਛਣ ਹੈ।',
      en: 'Examining one’s own faults rather than criticizing others is the mark of a true seeker.',
    },
  },
  {
    id: '58_rehatnama_0_24',
    ruleNumber: 24,
    orderNumber: 24,
    category: 'vani-vyavahar',
    title: { hi: 'क्रोध पर क्षमा से विजय', pb: 'ਕ੍ਰੋਧ ਉੱਤੇ ਖਿਮਾ ਨਾਲ ਜਿੱਤ', en: 'Conquer Anger with Forgiveness' },
    ruleText: {
      hi: 'अकारण क्रोध न करें; अपमान या कटु वचन सुनकर भी क्षमा व धैर्य धारण करें।',
      pb: 'ਬੇਵਜ੍ਹਾ ਕ੍ਰੋਧ ਨਾ ਕਰੋ; ਕੌੜੇ ਬੋਲ ਸੁਣ ਕੇ ਵੀ ਖਿਮਾ ਅਤੇ ਧੀਰਜ ਧਾਰਨ ਕਰੋ।',
      en: 'Restrain anger; respond to harshness or provocation with patience and forgiveness.',
    },
    commentary: {
      hi: 'जहाँ क्षमा है वहाँ सतगुरु का वास होता है; क्रोध अपनी ही साधना को भस्म करता है।',
      pb: 'ਜਿੱਥੇ ਖਿਮਾ ਹੈ ਉੱਥੇ ਸਤਗੁਰੂ ਦਾ ਵਾਸ ਹੁੰਦਾ ਹੈ; ਕ੍ਰੋਧ ਆਪਣੀ ਹੀ ਸਾਧਨਾ ਨੂੰ ਸਾੜ ਦਿੰਦਾ ਹੈ।',
      en: 'Where forgiveness abides, Satguru dwells; anger burns one’s own spiritual merit.',
    },
  },
  {
    id: '58_rehatnama_0_25',
    ruleNumber: 25,
    orderNumber: 25,
    category: 'vani-vyavahar',
    title: { hi: 'पर-स्त्री एवं पर-पुरुष दृष्टि शुद्धि (चरित्र बल)', pb: 'ਪਵਿੱਤਰ ਨਜ਼ਰ ਅਤੇ ਉੱਚ ਚਰਿੱਤਰ', en: 'Purity of Gaze & Moral Integrity' },
    ruleText: {
      hi: 'पर-स्त्री को माता-बहन तथा पर-पुरुष को पिता-भाई के समान पवित्र दृष्टि से देखें।',
      pb: 'ਪਰ-ਇਸਤਰੀ ਨੂੰ ਮਾਂ-ਭੈਣ ਅਤੇ ਪਰ-ਪੁਰਸ਼ ਨੂੰ ਪਿਤਾ-ਭਰਾ ਸਮਾਨ ਪਵਿੱਤਰ ਨਜ਼ਰ ਨਾਲ ਵੇਖੋ।',
      en: 'Look upon others with sacred respect as mother, sister, father, or brother.',
    },
    commentary: {
      hi: 'शालीनता और चरित्र की पवित्रता ही साधक का सबसे बड़ा आभूषण है।',
      pb: 'ਸ਼ਾਲੀਨਤਾ ਅਤੇ ਚਰਿੱਤਰ ਦੀ ਪਵਿੱਤਰਤਾ ਹੀ ਸਾਧਕ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਗਹਿਣਾ ਹੈ।',
      en: 'Moral purity and respectful conduct are the highest ornaments of a devotee.',
    },
  },
  {
    id: '58_rehatnama_0_26',
    ruleNumber: 26,
    orderNumber: 26,
    category: 'vani-vyavahar',
    title: { hi: 'ईमानदारी — चोरी व अमानत में खयानत न करना', pb: 'ਇਮਾਨਦਾਰੀ — ਚੋਰੀ ਤੇ ਬੇਈਮਾਨੀ ਤੋਂ ਦੂਰ ਰਹਿਣਾ', en: 'Strict Honesty in All Dealings' },
    ruleText: {
      hi: 'किसी की रखी अमानत या पराये धन पर कभी कुदृष्टि न डालें और चोरी से दूर रहें।',
      pb: 'ਕਿਸੇ ਦੀ ਅਮਾਨਤ ਜਾਂ ਪਰਾਏ ਧਨ ਉੱਤੇ ਕਦੇ ਮਾੜੀ ਨਜ਼ਰ ਨਾ ਰੱਖੋ ਅਤੇ ਚੋਰੀ ਤੋਂ ਦੂਰ ਰਹੋ।',
      en: 'Never covet another’s property or betray any trust placed in you.',
    },
    commentary: {
      hi: 'न्याय और ईमानदारी से कमाया गया जीवन ही निर्भय सुमिरन का अधिकारी बनता है।',
      pb: 'ਨਿਆਂ ਅਤੇ ਇਮਾਨਦਾਰੀ ਨਾਲ ਜੀਵਿਆ ਜੀਵਨ ਹੀ ਨਿਰਭੈ ਸਿਮਰਨ ਦਾ ਅਧਿਕਾਰੀ ਬਣਦਾ ਹੈ।',
      en: 'An upright, honest life prepares the soul for fearless remembrance of Satyanaam.',
    },
  },
  {
    id: '58_rehatnama_0_27',
    ruleNumber: 27,
    orderNumber: 27,
    category: 'vani-vyavahar',
    title: { hi: 'संतोष धन का संग्रह', pb: 'ਸੰਤੋਖ ਧਨ ਦਾ ਸੰਗ੍ਰਹਿ', en: 'Cultivate Contentment (Santosh)' },
    ruleText: {
      hi: 'ईर्ष्या व तृष्णा छोड़कर परिश्रम से जो प्राप्त हो उसमें संतोष व आनंद मानें।',
      pb: 'ਈਰਖਾ ਤੇ ਤ੍ਰਿਸ਼ਨਾ ਛੱਡ ਕੇ ਮਿਹਨਤ ਨਾਲ ਜੋ ਪ੍ਰਾਪਤ ਹੋਵੇ ਉਸ ਵਿੱਚ ਸੰਤੋਖ ਤੇ ਅਨੰਦ ਮੰਨੋ।',
      en: 'Release envy and endless craving; rejoice with contentment in what honest effort brings.',
    },
    commentary: {
      hi: 'संतोष सबसे बड़ा धन है, जिसके उदय होते ही सभी चिंताएं शांत हो जाती हैं।',
      pb: 'ਸੰਤੋਖ ਸਭ ਤੋਂ ਵੱਡਾ ਧਨ ਹੈ, ਜਿਸ ਦੇ ਆਉਣ ਨਾਲ ਸਾਰੀਆਂ ਚਿੰਤਾਵਾਂ ਸ਼ਾਂਤ ਹੋ ਜਾਂਦੀਆਂ ਹਨ।',
      en: 'Contentment is supreme wealth, quieting restless anxiety the moment it dawns.',
    },
  },
  {
    id: '58_rehatnama_0_28',
    ruleNumber: 28,
    orderNumber: 28,
    category: 'vani-vyavahar',
    title: { hi: 'वचन व प्रतिज्ञा का पालन', pb: 'ਬਚਨ ਅਤੇ ਇਕਰਾਰ ਦੀ ਪਾਲਣਾ', en: 'Honor Your Word & Promises' },
    ruleText: {
      hi: 'सोच-समझकर वचन दें और दिया हुआ वचन प्राणपण से निभाएं।',
      pb: 'ਸੋਚ-ਸਮਝ ਕੇ ਬਚਨ ਦਿਓ ਅਤੇ ਦਿੱਤਾ ਹੋਇਆ ਬਚਨ ਪੂਰੀ ਨਿਸ਼ਠਾ ਨਾਲ ਨਿਭਾਓ।',
      en: 'Give your word thoughtfully and uphold every promise you make with integrity.',
    },
    commentary: {
      hi: 'सज्जन का वचन अटल होता है, जिससे समाज में विश्वास और मर्यादा बनी रहती है।',
      pb: 'ਸੱਜਣ ਦਾ ਬਚਨ ਅਟੱਲ ਹੁੰਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਸਮਾਜ ਵਿੱਚ ਵਿਸ਼ਵਾਸ ਅਤੇ ਮਰਿਆਦਾ ਬਣੀ ਰਹਿੰਦੀ ਹੈ।',
      en: 'Faithfulness to one’s word upholds trust and righteousness in society.',
    },
  },
  {
    id: '58_rehatnama_0_29',
    ruleNumber: 29,
    orderNumber: 29,
    category: 'vani-vyavahar',
    title: { hi: 'विनम्रता व अभिमान का नाश', pb: 'ਨਿਮਰਤਾ ਅਤੇ ਹੰਕਾਰ ਦਾ ਨਾਸ਼', en: 'Walk Humbly Without Boasting' },
    ruleText: {
      hi: 'पद, धन, बल या ज्ञान का कभी घमंड न करें; सदा सेवक भाव से रहें।',
      pb: 'ਪਦਵੀ, ਧਨ, ਬਲ ਜਾਂ ਗਿਆਨ ਦਾ ਕਦੇ ਘੁਮੰਡ ਨਾ ਕਰੋ; ਸਦਾ ਸੇਵਕ ਭਾਵ ਵਿੱਚ ਰਹੋ।',
      en: 'Never boast of wealth, status, strength, or learning; live in the spirit of humble service.',
    },
    commentary: {
      hi: 'जैसे फलदार वृक्ष झुकता है, वैसे ही सच्चा ज्ञान साधक को और अधिक विनम्र बनाता है।',
      pb: 'ਜਿਵੇਂ ਫਲਾਂ ਵਾਲਾ ਰੁੱਖ ਝੁਕਦਾ ਹੈ, ਤਿਵੇਂ ਸੱਚਾ ਗਿਆਨ ਸਾਧਕ ਨੂੰ ਹੋਰ ਨਿਮਰ ਬਣਾਉਂਦਾ ਹੈ।',
      en: 'Like a fruit-laden tree, genuine wisdom always bows down in humility.',
    },
  },
  {
    id: '58_rehatnama_0_30',
    ruleNumber: 30,
    orderNumber: 30,
    category: 'vani-vyavahar',
    title: { hi: 'कठिन समय में धैर्य व सतगुरु भरोसा', pb: 'ਔਖੇ ਸਮੇਂ ਵਿੱਚ ਧੀਰਜ ਅਤੇ ਸਤਗੁਰੂ ਭਰੋਸਾ', en: 'Patience & Trust in Satguru During Trials' },
    ruleText: {
      hi: 'विपत्ति आने पर घबराएं नहीं, बल्कि धैर्यपूर्वक सतगुरु कबीर साहेब पर भरोसा रखें।',
      pb: 'ਮੁਸੀਬਤ ਆਉਣ ਉੱਤੇ ਘਬਰਾਓ ਨਾ, ਸਗੋਂ ਧੀਰਜ ਨਾਲ ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਉੱਤੇ ਭਰੋਸਾ ਰੱਖੋ।',
      en: 'Do not panic in adversity; remain patient and trust Satguru Kabir Saheb steadfastly.',
    },
    commentary: {
      hi: 'सुख-दुख जीवन के दो पहलू हैं; समता भाव से दोनों को पार करना ही विवेक है।',
      pb: 'ਸੁੱਖ-ਦੁੱਖ ਜੀਵਨ ਦੇ ਦੋ ਪਹਿਲੂ ਹਨ; ਸਮਤਾ ਭਾਵ ਨਾਲ ਦੋਵਾਂ ਨੂੰ ਪਾਰ ਕਰਨਾ ਹੀ ਵਿਵੇਕ ਹੈ।',
      en: 'Joy and trial both pass; navigating both with equanimity is true wisdom.',
    },
  },

  // 31-40: Daya, Ahimsa & Seva
  {
    id: '58_rehatnama_0_31',
    ruleNumber: 31,
    orderNumber: 31,
    category: 'daya-ahimsa',
    title: { hi: 'मन, वचन और कर्म से पूर्ण अहिंसा', pb: 'ਮਨ, ਬਚਨ ਅਤੇ ਕਰਮ ਨਾਲ ਪੂਰਨ ਅਹਿੰਸਾ', en: 'Non-Violence in Thought, Word & Deed' },
    ruleText: {
      hi: 'मन, वाणी और शरीर से किसी भी निर्दोष प्राणी को कष्ट न पहुँचाएं।',
      pb: 'ਮਨ, ਬਾਣੀ ਅਤੇ ਸਰੀਰ ਨਾਲ ਕਿਸੇ ਵੀ ਨਿਰਦੋਸ਼ ਜੀਵ ਨੂੰ ਦੁੱਖ ਨਾ ਪਹੁੰਚਾਓ।',
      en: 'Cause no harm to any innocent creature in thought, speech, or physical action.',
    },
    commentary: {
      hi: 'अहिंसा और करुणा ही कबीर पंथ का सबसे ऊँचा धर्म और पहचान है।',
      pb: 'ਅਹਿੰਸਾ ਅਤੇ ਕਰੁਣਾ ਹੀ ਕਬੀਰ ਪੰਥ ਦਾ ਸਭ ਤੋਂ ਉੱਚਾ ਧਰਮ ਅਤੇ ਪਛਾਣ ਹੈ।',
      en: 'Non-violence and compassion are the hallmark and highest dharma of Kabir Panth.',
    },
  },
  {
    id: '58_rehatnama_0_32',
    ruleNumber: 32,
    orderNumber: 32,
    category: 'daya-ahimsa',
    title: { hi: 'जाति-पाँति व ऊँच-नीच भेदभाव से मुक्ति', pb: 'ਜਾਤ-ਪਾਤ ਅਤੇ ਊਚ-ਨੀਚ ਦੇ ਭੇਦਭਾਵ ਤੋਂ ਮੁਕਤੀ', en: 'Reject Caste & Social Discrimination' },
    ruleText: {
      hi: 'जाति, वर्ण, ऊँच-नीच और छुआछूत के भेदभाव को त्यागकर सबमें एक आत्मा देखें।',
      pb: 'ਜਾਤ, ਵਰਣ, ਊਚ-ਨੀਚ ਅਤੇ ਭੇਦਭਾਵ ਨੂੰ ਤਿਆਗ ਕੇ ਸਭ ਵਿੱਚ ਇੱਕ ਆਤਮਾ ਵੇਖੋ।',
      en: 'Reject caste, class, and status prejudices; see one equal spiritual essence in every person.',
    },
    commentary: {
      hi: '"जात न पूछो साधु की, पूछ लीजिए ज्ञान" — सतगुरु की दृष्टि में सभी हंस समान हैं।',
      pb: '"ਜਾਤ ਨਾ ਪੂਛੋ ਸਾਧੂ ਕੀ, ਪੂਛ ਲੀਜੀਏ ਗਿਆਨ" — ਸਤਗੁਰੂ ਦੀ ਨਜ਼ਰ ਵਿੱਚ ਸਭ ਹੰਸ ਬਰਾਬਰ ਹਨ।',
      en: 'In Satguru’s eyes, character and wisdom matter—all souls are equal.',
    },
  },
  {
    id: '58_rehatnama_0_33',
    ruleNumber: 33,
    orderNumber: 33,
    category: 'daya-ahimsa',
    title: { hi: 'माता-पिता व वृद्धजनों की सेवा-सत्कार', pb: 'ਮਾਤਾ-ਪਿਤਾ ਅਤੇ ਬਜ਼ੁਰਗਾਂ ਦੀ ਸੇਵਾ-ਸਤਿਕਾਰ', en: 'Serve & Respect Parents and Elders' },
    ruleText: {
      hi: 'माता-पिता व परिवार के बड़े-बुजुर्गों की सेवा, आदर और देखभाल श्रद्धा से करें।',
      pb: 'ਮਾਤਾ-ਪਿਤਾ ਅਤੇ ਪਰਿਵਾਰ ਦੇ ਬਜ਼ੁਰਗਾਂ ਦੀ ਸੇਵਾ, ਸਤਿਕਾਰ ਅਤੇ ਸੰਭਾਲ ਸ਼ਰਧਾ ਨਾਲ ਕਰੋ।',
      en: 'Serve, honor, and care lovingly for your parents and elders.',
    },
    commentary: {
      hi: 'घर में बड़ों का आशीर्वाद साधना को सफल बनाने वाला साक्षात तीर्थ है।',
      pb: 'ਘਰ ਵਿੱਚ ਬਜ਼ੁਰਗਾਂ ਦਾ ਆਸ਼ੀਰਵਾਦ ਸਾਧਨਾ ਨੂੰ ਸਫਲ ਬਣਾਉਣ ਵਾਲਾ ਸਾਖਸ਼ਾਤ ਤੀਰਥ ਹੈ।',
      en: 'The blessings of honored parents and elders are a living sanctuary in the home.',
    },
  },
  {
    id: '58_rehatnama_0_34',
    ruleNumber: 34,
    orderNumber: 34,
    category: 'daya-ahimsa',
    title: { hi: 'अतिथि व साधु-संत का प्रेमपूर्वक सत्कार', pb: 'ਮਹਿਮਾਨ ਅਤੇ ਸਾਧੂ-ਸੰਤ ਦਾ ਪ੍ਰੇਮ ਸਹਿਤ ਸਤਿਕਾਰ', en: 'Welcome Guests & Saints with Love' },
    ruleText: {
      hi: 'घर पधारे साधु, संत व अतिथि का यथाशक्ति आदर व सात्विक भोजन से सत्कार करें।',
      pb: 'ਘਰ ਆਏ ਸਾਧੂ, ਸੰਤ ਅਤੇ ਮਹਿਮਾਨ ਦਾ ਯਥਾਸ਼ਕਤੀ ਸਤਿਕਾਰ ਤੇ ਸਾਤਵਿਕ ਭੋਜਨ ਨਾਲ ਆਦਰ ਕਰੋ।',
      en: 'Hospitality toward visiting saints, seekers, and guests should be offered joyfully.',
    },
    commentary: {
      hi: 'साधु सेवा से घर में पवित्रता, शांति और सतगुरु की कृपा का संचार होता है।',
      pb: 'ਸਾਧੂ ਸੇਵਾ ਨਾਲ ਘਰ ਵਿੱਚ ਪਵਿੱਤਰਤਾ, ਸ਼ਾਂਤੀ ਅਤੇ ਸਤਗੁਰੂ ਦੀ ਕਿਰਪਾ ਦਾ ਸੰਚਾਰ ਹੁੰਦਾ ਹੈ।',
      en: 'Serving noble guests invites peace, harmony, and Satguru’s grace into the home.',
    },
  },
  {
    id: '58_rehatnama_0_35',
    ruleNumber: 35,
    orderNumber: 35,
    category: 'daya-ahimsa',
    title: { hi: 'दीन-दुखियों व रोगियों की सहायता', pb: 'ਲੋੜਵੰਦਾਂ ਅਤੇ ਰੋਗੀਆਂ ਦੀ ਸਹਾਇਤਾ', en: 'Help the Needy, Sick & Helpless' },
    ruleText: {
      hi: 'असहाय, निर्धन, रोगी व पीड़ित व्यक्तियों की यथासंभव सेवा और सहायता करें।',
      pb: 'ਬੇਸਹਾਰਾ, ਗਰੀਬ, ਰੋਗੀ ਅਤੇ ਦੁਖੀ ਲੋਕਾਂ ਦੀ ਹਰ ਸੰਭਵ ਸੇਵਾ ਅਤੇ ਮਦਦ ਕਰੋ।',
      en: 'Extend practical help and kindness to the poor, sick, and vulnerable.',
    },
    commentary: {
      hi: 'परहित से बड़ा कोई धर्म नहीं; पीड़ित के आँसू पोंछना सच्ची बंदगी है।',
      pb: 'ਪਰਉਪਕਾਰ ਤੋਂ ਵੱਡਾ ਕੋਈ ਧਰਮ ਨਹੀਂ; ਦੁਖੀ ਦੇ ਹੰਝੂ ਪੂੰਝਣਾ ਸੱਚੀ ਬੰਦਗੀ ਹੈ।',
      en: 'Selfless compassion in action—wiping another’s tears—is true worship.',
    },
  },
  {
    id: '58_rehatnama_0_36',
    ruleNumber: 36,
    orderNumber: 36,
    category: 'daya-ahimsa',
    title: { hi: 'पशु-पक्षियों व प्रकृति का संरक्षण', pb: 'ਪਸ਼ੂ-ਪੰਛੀਆਂ ਅਤੇ ਕੁਦਰਤ ਦੀ ਰੱਖਿਆ', en: 'Protect Animals, Birds & Nature' },
    ruleText: {
      hi: 'पशु-पक्षियों के लिए जल-दाना रखें तथा वृक्षों व पर्यावरण की रक्षा करें।',
      pb: 'ਪਸ਼ੂ-ਪੰਛੀਆਂ ਲਈ ਪਾਣੀ-ਦਾਣਾ ਰੱਖੋ ਅਤੇ ਰੁੱਖਾਂ ਤੇ ਵਾਤਾਵਰਣ ਦੀ ਰੱਖਿਆ ਕਰੋ।',
      en: 'Provide food and water for birds and animals, and protect trees and the environment.',
    },
    commentary: {
      hi: 'प्रकृति और समस्त प्राणियों के साथ सह-अस्तित्व सात्विक जीवन का अभिन्न अंग है।',
      pb: 'ਕੁਦਰਤ ਅਤੇ ਸਾਰੇ ਜੀਵਾਂ ਨਾਲ ਸਹਿ-ਹੋਂਦ ਸਾਤਵਿਕ ਜੀਵਨ ਦਾ ਅਨਿੱਖੜਵਾਂ ਅੰਗ ਹੈ।',
      en: 'Harmony with nature and gentle care for all creatures is essential to Satvik life.',
    },
  },
  {
    id: '58_rehatnama_0_37',
    ruleNumber: 37,
    orderNumber: 37,
    category: 'daya-ahimsa',
    title: { hi: 'बलि प्रथा एवं कर्मकांड हिंसा का विरोध', pb: 'ਬਲੀ ਪ੍ਰਥਾ ਅਤੇ ਹਿੰਸਾ ਦਾ ਵਿਰੋਧ', en: 'Reject Animal Sacrifice Completely' },
    ruleText: {
      hi: 'किसी भी पूजा या उत्सव में जीव-बलि न दें और न ही उसका समर्थन करें।',
      pb: 'ਕਿਸੇ ਵੀ ਪੂਜਾ ਜਾਂ ਉਤਸਵ ਵਿੱਚ ਜੀਵ-ਬਲੀ ਨਾ ਦਿਓ ਅਤੇ ਨਾ ਹੀ ਉਸਦਾ ਸਮਰਥਨ ਕਰੋ।',
      en: 'Never perform, attend, or endorse animal sacrifice in the name of any ritual.',
    },
    commentary: {
      hi: 'परमात्मा रक्त से नहीं, शुद्ध प्रेम, करुणा और सत्यनाम से प्रसन्न होते हैं।',
      pb: 'ਪਰਮਾਤਮਾ ਖੂਨ ਨਾਲ ਨਹੀਂ, ਸਗੋਂ ਸ਼ੁੱਧ ਪ੍ਰੇਮ, ਦਇਆ ਅਤੇ ਸਤਯਨਾਮ ਨਾਲ ਪ੍ਰਸੰਨ ਹੁੰਦੇ ਹਨ।',
      en: 'The Divine delights in love, mercy, and Satyanaam—never in bloodshed.',
    },
  },
  {
    id: '58_rehatnama_0_38',
    ruleNumber: 38,
    orderNumber: 38,
    category: 'daya-ahimsa',
    title: { hi: 'परिवार में प्रेम, शांति व सामंजस्य', pb: 'ਪਰਿਵਾਰ ਵਿੱਚ ਪ੍ਰੇਮ, ਸ਼ਾਂਤੀ ਅਤੇ ਸਦਭਾਵਨਾ', en: 'Cultivate Peace & Harmony at Home' },
    ruleText: {
      hi: 'गृहस्थ जीवन में प्रेम, विश्वास, सम्मान और एकमत से निवास करें।',
      pb: 'ਗ੍ਰਹਿਸਥ ਜੀਵਨ ਵਿੱਚ ਪ੍ਰੇਮ, ਵਿਸ਼ਵਾਸ, ਸਤਿਕਾਰ ਅਤੇ ਏਕਤਾ ਨਾਲ ਰਹੋ।',
      en: 'Foster mutual respect, patience, and harmony within your household.',
    },
    commentary: {
      hi: 'शांत एवं सात्विक गृहस्थ जीवन ही सुदृढ़ भक्ति और सद्संस्कारों की पाठशाला है।',
      pb: 'ਸ਼ਾਂਤ ਅਤੇ ਸਾਤਵਿਕ ਗ੍ਰਹਿਸਥ ਜੀਵਨ ਹੀ ਮਜ਼ਬੂਤ ਭਗਤੀ ਅਤੇ ਚੰਗੇ ਸੰਸਕਾਰਾਂ ਦੀ ਪਾਠਸ਼ਾਲਾ ਹੈ।',
      en: 'A peaceful, loving household nurtures strong character and steady devotion.',
    },
  },
  {
    id: '58_rehatnama_0_39',
    ruleNumber: 39,
    orderNumber: 39,
    category: 'daya-ahimsa',
    title: { hi: 'निष्काम कर्म एवं परिश्रम का सम्मान', pb: 'ਨਿਸ਼ਕਾਮ ਕਰਮ ਅਤੇ ਮਿਹਨਤ ਦਾ ਸਤਿਕਾਰ', en: 'Work Diligently in Selfless Spirit' },
    ruleText: {
      hi: 'आलस्य त्यागकर अपना कर्तव्य व व्यवसाय पूर्ण परिश्रम और निष्काम भाव से करें।',
      pb: 'ਆਲਸ ਤਿਆਗ ਕੇ ਆਪਣਾ ਕਰਤੱਵ ਅਤੇ ਕਿਰਤ ਪੂਰੀ ਮਿਹਨਤ ਅਤੇ ਨਿਸ਼ਕਾਮ ਭਾਵ ਨਾਲ ਕਰੋ।',
      en: 'Give up laziness and fulfill your daily work diligently with a selfless heart.',
    },
    commentary: {
      hi: 'कबीर साहेब स्वयं करघे पर परिश्रम कर संसार को "किरत और भक्ति" का संगम सिखाते थे।',
      pb: 'ਕਬੀਰ ਸਾਹੇਬ ਆਪ ਖੱਡੀ ਉੱਤੇ ਮਿਹਨਤ ਕਰਕੇ ਸੰਸਾਰ ਨੂੰ "ਕਿਰਤ ਅਤੇ ਭਗਤੀ" ਦਾ ਸੁਮੇਲ ਸਿਖਾਉਂਦੇ ਸਨ।',
      en: 'Satguru Kabir Saheb worked at the loom Himself, uniting honest labor with remembrance.',
    },
  },
  {
    id: '58_rehatnama_0_40',
    ruleNumber: 40,
    orderNumber: 40,
    category: 'daya-ahimsa',
    title: { hi: 'सबके कल्याण (सर्वे भवन्तु सुखिनः) की प्रार्थना', pb: 'ਸਰਬੱਤ ਦੇ ਭਲੇ ਦੀ ਅਰਦਾਸ', en: 'Pray Daily for Universal Well-Being' },
    ruleText: {
      hi: 'प्रतिदिन सुमिरन के अंत में समस्त विश्व व प्राणिमात्र के कल्याण की प्रार्थना करें।',
      pb: 'ਹਰ ਰੋਜ਼ ਸਿਮਰਨ ਦੇ ਅੰਤ ਵਿੱਚ ਸਾਰੇ ਸੰਸਾਰ ਅਤੇ ਸਰਬ ਜੀਵਾਂ ਦੇ ਭਲੇ ਦੀ ਅਰਦਾਸ ਕਰੋ।',
      en: 'Conclude daily Simran with a heartfelt prayer for the peace and welfare of all beings.',
    },
    commentary: {
      hi: '"कबिरा खड़ा बाजार में, मांगे सबकी खैर" — सबका हित चाहना ही साधक का स्वभाव है।',
      pb: '"ਕਬੀਰਾ ਖੜਾ ਬਾਜ਼ਾਰ ਮੇਂ, ਮਾਂਗੇ ਸਭ ਕੀ ਖੈਰ" — ਸਭ ਦਾ ਭਲਾ ਮੰਗਣਾ ਹੀ ਸਾਧਕ ਦਾ ਸੁਭਾਅ ਹੈ।',
      en: 'Wishing goodwill for every soul without enmity is the nature of Kabir’s path.',
    },
  },

  // 41-50: Guru Maryada & Panth Discipline
  {
    id: '58_rehatnama_0_41',
    ruleNumber: 41,
    orderNumber: 41,
    category: 'guru-maryada',
    title: { hi: 'सदगुरु से विधिवत नाम-दीक्षा एवं आज्ञा पालन', pb: 'ਸਤਗੁਰੂ ਤੋਂ ਵਿਧੀਪੂਰਵਕ ਨਾਮ-ਦੀਖਿਆ ਅਤੇ ਆਗਿਆ ਪਾਲਣਾ', en: 'Honor Diksha & Satguru Instructions' },
    ruleText: {
      hi: 'तत्त्वदर्शी सदगुरु से नाम-दीक्षा (कंठी-तिलक मर्यादा) लेकर उनकी पावन आज्ञा में चलें।',
      pb: 'ਤੱਤਦਰਸ਼ੀ ਸਤਗੁਰੂ ਤੋਂ ਨਾਮ-ਦੀਖਿਆ (ਕੰਠੀ-ਤਿਲਕ ਮਰਿਆਦਾ) ਲੈ ਕੇ ਉਨ੍ਹਾਂ ਦੀ ਆਗਿਆ ਅਨੁਸਾਰ ਚੱਲੋ।',
      en: 'Receive initiation with sincerity and walk faithfully in the guidance of the Satguru.',
    },
    commentary: {
      hi: 'दीक्षा केवल बाह्य चिन्ह नहीं, बल्कि सत्य, संयम और गुरु-भक्ति के जीवन का संकल्प है।',
      pb: 'ਦੀਖਿਆ ਕੇਵਲ ਬਾਹਰੀ ਚਿੰਨ੍ਹ ਨਹੀਂ, ਸਗੋਂ ਸੱਚ, ਸੰਜਮ ਅਤੇ ਗੁਰੂ-ਭਗਤੀ ਦੇ ਜੀਵਨ ਦਾ ਸੰਕਲਪ ਹੈ।',
      en: 'Initiation is a living vow of truth, restraint, and faithful discipleship.',
    },
  },
  {
    id: '58_rehatnama_0_42',
    ruleNumber: 42,
    orderNumber: 42,
    category: 'guru-maryada',
    title: { hi: 'कंठी (तुलसी/काष्ठ माला) और ऊर्ध्व तिलक मर्यादा', pb: 'ਕੰਠੀ ਅਤੇ ਭਾਲ ਊਰਧਵ ਤਿਲਕ ਮਰਿਆਦਾ', en: 'Uphold Kanthi & Vertical White Tilak' },
    ruleText: {
      hi: 'पंथ मर्यादा अनुसार कंठी धारण करें और मस्तक पर सीधा श्वेत चंदन ऊर्ध्व तिलक लगाएं।',
      pb: 'ਪੰਥ ਮਰਿਆਦਾ ਅਨੁਸਾਰ ਕੰਠੀ ਧਾਰਨ ਕਰੋ ਅਤੇ ਮੱਥੇ ਉੱਤੇ ਸਿੱਧਾ ਸਫੈਦ ਚੰਦਨ ਊਰਧਵ ਤਿਲਕ ਲਗਾਓ।',
      en: 'Wear the sacred Kanthi respectfully and apply the straight vertical white sandalwood Tilak.',
    },
    commentary: {
      hi: 'कंठी व सीधा तिलक साधक को प्रत्येक क्षण अपने सात्विक व्रतों व सत्यनाम की याद दिलाते हैं।',
      pb: 'ਕੰਠੀ ਅਤੇ ਸਿੱਧਾ ਤਿਲਕ ਸਾਧਕ ਨੂੰ ਹਰ ਪਲ ਆਪਣੇ ਸਾਤਵਿਕ ਨੇਮਾਂ ਅਤੇ ਸਤਯਨਾਮ ਦੀ ਯਾਦ ਦਿਵਾਉਂਦੇ ਹਨ।',
      en: 'These sacred emblems constantly remind the seeker of purity, straightness, and Satyanaam.',
    },
  },
  {
    id: '58_rehatnama_0_43',
    ruleNumber: 43,
    orderNumber: 43,
    category: 'guru-maryada',
    title: { hi: 'चौका-आरती अनुष्ठान की शुद्ध सात्विक विधि', pb: 'ਚੌਕਾ-ਆਰਤੀ ਅਨੁਸ਼ਠਾਨ ਦੀ ਸ਼ੁੱਧ ਸਾਤਵਿਕ ਵਿਧੀ', en: 'Perform Chouka-Aarti with Sacred Purity' },
    ruleText: {
      hi: 'चौका-आरती में स्थान-शुद्धि, श्रीफल, नौ पान व पूर्ण भक्ति-अनुशासन का पालन करें।',
      pb: 'ਚੌਕਾ-ਆਰਤੀ ਵਿੱਚ ਸਥਾਨ-ਸ਼ੁੱਧੀ, ਨਾਰੀਅਲ, ਨੌਂ ਪਾਨ ਅਤੇ ਪੂਰਨ ਭਗਤੀ-ਅਨੁਸ਼ਾਸਨ ਦੀ ਪਾਲਣਾ ਕਰੋ।',
      en: 'Observe full cleanliness, Shrifal, nine betel leaves, and calm devotion during Chouka-Aarti.',
    },
    commentary: {
      hi: 'चौका-आरती सात्विक यज्ञ है जो अहंकार समर्पण कर अमरलोक का स्मरण कराता है।',
      pb: 'ਚੌਕਾ-ਆਰਤੀ ਸਾਤਵਿਕ ਯੱਗ ਹੈ ਜੋ ਹੰਕਾਰ ਸਮਰਪਣ ਕਰਕੇ ਅਮਰਲੋਕ ਦਾ ਸਿਮਰਨ ਕਰਵਾਉਂਦਾ ਹੈ।',
      en: 'Chouka-Aarti is a pure Satvik offering symbolizing surrender of ego at Satguru’s feet.',
    },
  },
  {
    id: '58_rehatnama_0_44',
    ruleNumber: 44,
    orderNumber: 44,
    category: 'guru-maryada',
    title: { hi: 'गुरु-मर्यादा व वंश बयालीस परंपरा का आदर', pb: 'ਗੁਰੂ-ਮਰਿਆਦਾ ਅਤੇ ਵੰਸ਼ ਬਿਆਲੀ ਪਰੰਪਰਾ ਦਾ ਸਤਿਕਾਰ', en: 'Honor Guru Lineage & Vansh Bayalis' },
    ruleText: {
      hi: 'धनी धर्मदास साहेब जी की अटल वंश बयालीस आचार्य परंपरा के प्रति श्रद्धा व आदर रखें।',
      pb: 'ਧਨੀ ਧਰਮਦਾਸ ਸਾਹੇਬ ਜੀ ਦੀ ਅਟੱਲ ਵੰਸ਼ ਬਿਆਲੀ ਆਚਾਰੀਆ ਪਰੰਪਰਾ ਪ੍ਰਤੀ ਸ਼ਰਧਾ ਅਤੇ ਸਤਿਕਾਰ ਰੱਖੋ।',
      en: 'Hold deep reverence for the unbroken Vansh Bayalis lineage established through Dhani Dharmadas Saheb Ji.',
    },
    commentary: {
      hi: 'आचार्य परंपरा सत्यनाम व चौका-आरती की मर्यादा को युगों से जीवित रखे हुए है।',
      pb: 'ਆਚਾਰੀਆ ਪਰੰਪਰਾ ਸਤਯਨਾਮ ਅਤੇ ਚੌਕਾ-ਆਰਤੀ ਦੀ ਮਰਿਆਦਾ ਨੂੰ ਯੁੱਗਾਂ ਤੋਂ ਜੀਵੰਤ ਰੱਖਦੀ ਆਈ ਹੈ।',
      en: 'The Acharya lineage safeguards the authentic transmission of Satyanaam and Panthic maryada.',
    },
  },
  {
    id: '58_rehatnama_0_45',
    ruleNumber: 45,
    orderNumber: 45,
    category: 'guru-maryada',
    title: { hi: 'पाठ व वाणी श्रवण में शीश ढकना व आदर', pb: 'ਪਾਠ ਅਤੇ ਬਾਣੀ ਸਰਵਣ ਵਿੱਚ ਸਿਰ ਢੱਕਣਾ ਤੇ ਸਤਿਕਾਰ', en: 'Cover Head & Maintain Decorum During Path' },
    ruleText: {
      hi: 'पावन ग्रंथ व नितनेम पाठ करते समय जूते-चप्पल बाहर रखकर, हाथ-पैर धोकर व शीश ढककर बैठें।',
      pb: 'ਪਾਵਨ ਗ੍ਰੰਥ ਅਤੇ ਨਿਤਨੇਮ ਪਾਠ ਵੇਲੇ ਜੁੱਤੀਆਂ ਬਾਹਰ ਰੱਖ ਕੇ, ਹੱਥ-ਪੈਰ ਧੋ ਕੇ ਅਤੇ ਸਿਰ ਢੱਕ ਕੇ ਬੈਠੋ।',
      en: 'Remove footwear, wash hands and feet, and cover your head humbly before reciting scripture.',
    },
    commentary: {
      hi: 'गुरुवाणी के प्रति शारीरिक व मानसिक विनय से वाणी का गहरा प्रभाव हृदय में उतरता है।',
      pb: 'ਗੁਰੂਬਾਣੀ ਪ੍ਰਤੀ ਸਰੀਰਕ ਤੇ ਮਾਨਸਿਕ ਨਿਮਰਤਾ ਨਾਲ ਬਾਣੀ ਦਾ ਗਹਿਰਾ ਅਸਰ ਹਿਰਦੇ ਵਿੱਚ ਉਤਰਦਾ ਹੈ।',
      en: 'Physical and mental reverence allows sacred words to sink deeply into the heart.',
    },
  },
  {
    id: '58_rehatnama_0_46',
    ruleNumber: 46,
    orderNumber: 46,
    category: 'guru-maryada',
    title: { hi: 'अन्य धर्मों व संतों के प्रति सहिष्णुता', pb: 'ਹੋਰ ਧਰਮਾਂ ਅਤੇ ਸੰਤਾਂ ਪ੍ਰਤੀ ਸਹਿਣਸ਼ੀਲਤਾ', en: 'Respect All Sincere Paths & Saints' },
    ruleText: {
      hi: 'किसी भी धर्म, ग्रंथ या सच्चे संत की निंदा न करें; सबमें सत्य के अंश का सम्मान करें।',
      pb: 'ਕਿਸੇ ਵੀ ਧਰਮ, ਗ੍ਰੰਥ ਜਾਂ ਸੱਚੇ ਸੰਤ ਦੀ ਨਿੰਦਿਆ ਨਾ ਕਰੋ; ਸਭ ਵਿੱਚ ਸੱਚ ਦੇ ਅੰਸ਼ ਦਾ ਸਤਿਕਾਰ ਕਰੋ।',
      en: 'Never disparage other faiths, scriptures, or sincere saints; honor truth wherever found.',
    },
    commentary: {
      hi: 'कबीर साहेब का संदेश किसी संकीर्णता का नहीं, अपितु समस्त मानवता की एकता का है।',
      pb: 'ਕਬੀਰ ਸਾਹੇਬ ਦਾ ਸੰਦੇਸ਼ ਕਿਸੇ ਤੰਗਦਿਲੀ ਦਾ ਨਹੀਂ, ਸਗੋਂ ਸਮੁੱਚੀ ਮਨੁੱਖਤਾ ਦੀ ਏਕਤਾ ਦਾ ਹੈ।',
      en: 'Satguru Kabir Saheb’s message embraces universal brotherhood beyond sectarian narrowness.',
    },
  },
  {
    id: '58_rehatnama_0_47',
    ruleNumber: 47,
    orderNumber: 47,
    category: 'guru-maryada',
    title: { hi: 'कबीरपंथी संस्कार (नामकरण, विवाह व अंतिम संस्कार)', pb: 'ਕਬੀਰਪੰਥੀ ਸੰਸਕਾਰ (ਨਾਮਕਰਣ, ਵਿਆਹ ਤੇ ਅੰਤਿਮ ਸੰਸਕਾਰ)', en: 'Observe Life Ceremonies by Satvik Maryada' },
    ruleText: {
      hi: 'जन्म, विवाह व अन्य संस्कारों में दहेज, दिखावा, फिजूलखर्ची व व्यसन से रहित सात्विक विधि अपनाएं।',
      pb: 'ਜਨਮ, ਵਿਆਹ ਅਤੇ ਹੋਰ ਸੰਸਕਾਰਾਂ ਵਿੱਚ ਦਾਜ, ਦਿਖਾਵਾ, ਫਜ਼ੂਲਖਰਚੀ ਤੇ ਨਸ਼ਿਆਂ ਤੋਂ ਰਹਿਤ ਸਾਤਵਿਕ ਵਿਧੀ ਅਪਣਾਓ।',
      en: 'Conduct family ceremonies simply and purely without dowry, intoxication, or ostentation.',
    },
    commentary: {
      hi: 'सात्विक रमैनी-विवाह और सादा संस्कार समाज में नशामुक्ति और एकता का आदर्श रखते हैं।',
      pb: 'ਸਾਤਵਿਕ ਰਮੈਨੀ-ਵਿਆਹ ਅਤੇ ਸਾਦੇ ਸੰਸਕਾਰ ਸਮਾਜ ਵਿੱਚ ਨਸ਼ਾ-ਮੁਕਤੀ ਤੇ ਏਕਤਾ ਦਾ ਆਦਰਸ਼ ਰੱਖਦੇ ਹਨ।',
      en: 'Simple Satvik ceremonies uphold equality, sobriety, and dignity for all families.',
    },
  },
  {
    id: '58_rehatnama_0_48',
    ruleNumber: 48,
    orderNumber: 48,
    category: 'guru-maryada',
    title: { hi: 'ज्ञान व सत्यनाम संदेश का नम्र प्रसार', pb: 'ਗਿਆਨ ਅਤੇ ਸਤਯਨਾਮ ਸੰਦੇਸ਼ ਦਾ ਨਿਮਰ ਪ੍ਰਚਾਰ', en: 'Share Knowledge & Satsang Humbly' },
    ruleText: {
      hi: 'जिज्ञासु जनों तक सतगुरु कबीर साहेब की साखियाँ व सात्विक जीवन मूल्य प्रेमपूर्वक पहुँचाएं।',
      pb: 'ਜਿਗਿਆਸੂ ਲੋਕਾਂ ਤੱਕ ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀਆਂ ਸਾਖੀਆਂ ਅਤੇ ਸਾਤਵਿਕ ਜੀਵਨ ਮੁੱਲ ਪ੍ਰੇਮ ਨਾਲ ਪਹੁੰਚਾਓ।',
      en: 'Share Satguru Kabir Saheb’s teachings and Satvik values gently with sincere seekers.',
    },
    commentary: {
      hi: 'वाद-विवाद नहीं, बल्कि स्वयं का शांत आचरण और मधुर वाणी ही सबसे उत्तम प्रचार है।',
      pb: 'ਬਹਿਸਬਾਜ਼ੀ ਨਹੀਂ, ਸਗੋਂ ਆਪਣਾ ਸ਼ਾਂਤ ਆਚਰਣ ਅਤੇ ਮਿੱਠੇ ਬੋਲ ਹੀ ਸਭ ਤੋਂ ਉੱਤਮ ਪ੍ਰਚਾਰ ਹਨ।',
      en: 'A serene character and gentle words inspire others far more than debate.',
    },
  },
  {
    id: '58_rehatnama_0_49',
    ruleNumber: 49,
    orderNumber: 49,
    category: 'guru-maryada',
    title: { hi: 'निरंतर साधना एवं काल-भय से मुक्ति', pb: 'ਨਿਰੰਤਰ ਸਾਧਨਾ ਅਤੇ ਕਾਲ-ਡਰ ਤੋਂ ਮੁਕਤੀ', en: 'Persevere Daily Beyond Fear of Kaal' },
    ruleText: {
      hi: 'जीवन भर सत्यनाम सुमिरन में अडिग रहकर मृत्यु व काल के भय से निर्भय रहें।',
      pb: 'ਜੀਵਨ ਭਰ ਸਤਯਨਾਮ ਸਿਮਰਨ ਵਿੱਚ ਅਟੱਲ ਰਹਿ ਕੇ ਮੌਤ ਤੇ ਕਾਲ ਦੇ ਡਰ ਤੋਂ ਨਿਰਭੈ ਰਹੋ।',
      en: 'Remain steadfast in Satyanaam throughout life, dwelling free from fear of mortality.',
    },
    commentary: {
      hi: 'सतगुरु की शरण में रहने वाला हंस जीवन और मरण दोनों में शांत व सुरक्षित रहता है।',
      pb: 'ਸਤਗੁਰੂ ਦੀ ਸ਼ਰਨ ਵਿੱਚ ਰਹਿਣ ਵਾਲਾ ਹੰਸ ਜੀਵਨ ਅਤੇ ਮਰਨ ਦੋਵਾਂ ਵਿੱਚ ਸ਼ਾਂਤ ਤੇ ਸੁਰੱਖਿਅਤ ਰਹਿੰਦਾ ਹੈ।',
      en: 'The soul sheltered in Satguru remains serene and fearless in life and beyond.',
    },
  },
  {
    id: '58_rehatnama_0_50',
    ruleNumber: 50,
    orderNumber: 50,
    category: 'guru-maryada',
    title: { hi: 'साधना का अंतिम लक्ष्य — अमरलोक व एक सत्यनाम', pb: 'ਸਾਧਨਾ ਦਾ ਅੰਤਿਮ ਟੀਚਾ — ਅਮਰਲੋਕ ਤੇ ਇੱਕ ਸਤਯਨਾਮ', en: 'Ultimate Goal — Amarlok & Satguru Surrender' },
    ruleText: {
      hi: 'सब कर्मों का फल सतगुरु कबीर साहेब के चरणों में अर्पित कर अमरलोक प्राप्ति का लक्ष्य रखें।',
      pb: 'ਸਾਰੇ ਕਰਮਾਂ ਦਾ ਫਲ ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੇ ਚਰਨਾਂ ਵਿੱਚ ਅਰਪਣ ਕਰਕੇ ਅਮਰਲੋਕ ਪ੍ਰਾਪਤੀ ਦਾ ਟੀਚਾ ਰੱਖੋ।',
      en: 'Dedicate the fruits of all deeds at Satguru Kabir Saheb’s feet, aiming for eternal Amarlok.',
    },
    commentary: {
      hi: 'इन पचास रहतनामा नियमों का सार यही है — शुद्ध हृदय, सात्विक कर्म और अखंड सत्यनाम सुमिरन।',
      pb: 'ਇਨ੍ਹਾਂ ਪੰਜਾਹ ਰਹਿਤਨਾਮਾ ਨਿਯਮਾਂ ਦਾ ਸਾਰ ਇਹੀ ਹੈ — ਸ਼ੁੱਧ ਹਿਰਦਾ, ਸਾਤਵਿਕ ਕਰਮ ਅਤੇ ਅਖੰਡ ਸਤਯਨਾਮ ਸਿਮਰਨ।',
      en: 'The essence of all 50 Rehatnama rules is a pure heart, virtuous living, and unbroken Satyanaam.',
    },
  },
];

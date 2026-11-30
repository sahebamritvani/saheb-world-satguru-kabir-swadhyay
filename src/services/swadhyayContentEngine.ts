import { Sakhi, Language, WordMeaning } from '../types';
import { hindiToPunjabiWordConverter } from './transliteration';
import { ensureSatguruKabirSaheb } from '../utils/textSanitizer';

export interface CuratedStepDepth {
  step1Concise: { hi: string; pb: string; en: string };
  step4WhyTaught: { hi: string; pb: string; en: string };
  step4Drishtant: { hi: string; pb: string; en: string };
  step4MindAnalysis: { hi: string; pb: string; en: string };
  step6EsotericSymbols: { hi: string; pb: string; en: string };
  step6TattvaGyan: { hi: string; pb: string; en: string };
}

type ThemeKey =
  | 'shabd'
  | 'sweet-speech'
  | 'ego-inner'
  | 'guru'
  | 'naam'
  | 'maya'
  | 'chetavani'
  | 'satya-hypocrisy'
  | 'satsang'
  | 'prem-bhakti'
  | 'compassion'
  | 'mind-control'
  | 'yoga-ghat';

/**
 * Handcrafted, spiritually rich content for featured Sakhis (e.g., Sakhi #1106)
 * guaranteeing zero overlap between Step 1, Step 4, and Step 6.
 */
const CURATED_SAKHI_DEPTH: Record<number, CuratedStepDepth> = {
  1106: {
    step1Concise: {
      hi: 'अपने मुख से सदा शीतल, मधुर और विनम्र वचन बोलने चाहिए तथा मन में कभी अहंकार नहीं लाना चाहिए। सतगुरु कबीर साहेब समझाते हैं कि तुम्हारा सच्चा प्रीतम (परमात्मा) भी तुम्हारे भीतर ही बसता है और तुम्हारा सबसे बड़ा शत्रु (अहंकार और कटु मन) भी तुम्हारे ही अंतःकरण में रहता है।',
      pb: 'ਆਪਣੇ ਮੁੱਖ ਤੋਂ ਸਦਾ ਸ਼ੀਤਲ, ਮਿੱਠੇ ਅਤੇ ਨਿਮਰ ਬਚਨ ਬੋਲਣੇ ਚਾਹੀਦੇ ਹਨ ਅਤੇ ਮਨ ਵਿੱਚ ਕਦੇ ਹੰਕਾਰ ਨਹੀਂ ਲਿਆਉਣਾ ਚਾਹੀਦਾ। ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਸਮਝਾਉਂਦੇ ਹਨ ਕਿ ਤੁਹਾਡਾ ਸੱਚਾ ਪ੍ਰੀਤਮ (ਪਰਮਾਤਮਾ) ਵੀ ਤੁਹਾਡੇ ਅੰਦਰ ਹੀ ਵਸਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡਾ ਸਭ ਤੋਂ ਵੱਡਾ ਦੁਸ਼ਮਣ (ਹੰਕਾਰ ਤੇ ਕੌੜਾ ਮਨ) ਵੀ ਤੁਹਾਡੇ ਆਪਣੇ ਹਿਰਦੇ ਵਿੱਚ ਹੀ ਰਹਿੰਦਾ ਹੈ।',
      en: 'Always speak cooling, gentle, and humble words, and never allow ego or arrogance to enter your heart. Satguru Kabir Saheb reveals that your Beloved Divine Friend and your greatest inner enemy (ego) both reside within your own self.',
    },
    step4WhyTaught: {
      hi: 'सतगुरु कबीर साहेब ने यह उपदेश इसलिए दिया क्योंकि मनुष्य प्रायः अपने दुख, अशांति और कलह का कारण बाहर के लोगों या परिस्थितियों को मान बैठता है। वे हमें बाहरी दोषारोपण से हटाकर अपने ही भीतर झाँकने की कला सिखाते हैं—जब हमारी वाणी में शीतलता और हृदय में निरहंकारता आती है, तभी भीतर छिपा शत्रु शांत होता है और अंतर्यामी साहेब का साक्षात्कार सुलभ होता है।',
      pb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਇਹ ਉਪਦੇਸ਼ ਇਸ ਲਈ ਦਿੱਤਾ ਕਿਉਂਕਿ ਮਨੁੱਖ ਅਕਸਰ ਆਪਣੇ ਦੁੱਖਾਂ ਤੇ ਕਲੇਸ਼ ਦਾ ਕਾਰਨ ਬਾਹਰਲੇ ਲੋਕਾਂ ਨੂੰ ਮੰਨ ਲੈਂਦਾ ਹੈ। ਆਪ ਸਾਨੂੰ ਬਾਹਰਲੇ ਦੋਸ਼ ਕੱਢਣ ਦੀ ਬਜਾਏ ਆਪਣੇ ਅੰਦਰ ਝਾਕਣ ਦੀ ਜਾਚ ਸਿਖਾਉਂਦੇ ਹਨ—ਜਦੋਂ ਬੋਲੀ ਵਿੱਚ ਸ਼ੀਤਲਤਾ ਅਤੇ ਹਿਰਦੇ ਵਿੱਚ ਨਿਮਰਤਾ ਆਉਂਦੀ ਹੈ, ਤਦ ਹੀ ਅੰਦਰਲਾ ਦੁਸ਼ਮਣ ਸ਼ਾਂਤ ਹੁੰਦਾ ਹੈ ਅਤੇ ਅਕਾਲ ਪੁਰਖ ਦਾ ਮਿਲਾਪ ਹੁੰਦਾ ਹੈ।',
      en: 'Satguru Kabir Saheb gave this teaching because human beings habitually blame outsiders or circumstances for their turmoil. He turns our gaze inward: only when our speech becomes cooling and our heart drops arrogance does the inner adversary quiet down, opening the door to the Indwelling Beloved.',
    },
    step4Drishtant: {
      hi: 'दैनिक जीवन का दृष्टांत: मान लीजिए किसी घर या कार्यालय में किसी बात पर तीखी बहस छिड़ जाए। यदि एक व्यक्ति क्रोध और "मैं ही सही हूँ" के अहं से कड़वा उत्तर दे, तो छोटी-सी चिंगारी भड़ककर संबंधों को जला देती है। किंतु यदि वही व्यक्ति क्षणभर रुककर शीतल और विनम्र शब्द बोले, तो सामने वाले का क्रोध भी पिघल जाता है। जैसे एक ही गिलास के भीतर आग बुझाने वाला शीतल जल भी हो सकता है और गंदगी भी—उसी प्रकार हमारे अपने मन रूपी घर में प्रेम रूपी अमृत भी है और अहंकार रूपी विष भी। चुनाव हमारा है कि हम किसे सींचते हैं।',
      pb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਮੰਨ ਲਓ ਘਰ ਜਾਂ ਕੰਮਕਾਜ ਵਿੱਚ ਕਿਸੇ ਗੱਲ ਉੱਤੇ ਤਿੱਖੀ ਬਹਿਸ ਸ਼ੁਰੂ ਹੋ ਜਾਵੇ। ਜੇਕਰ ਇੱਕ ਵਿਅਕਤੀ ਗੁੱਸੇ ਅਤੇ "ਮੈਂ ਹੀ ਸਹੀ ਹਾਂ" ਦੇ ਹੰਕਾਰ ਨਾਲ ਕੌੜਾ ਜਵਾਬ ਦੇਵੇ, ਤਾਂ ਨਿੱਕੀ ਜਿਹੀ ਚੰਗਿਆੜੀ ਭੜਕ ਕੇ ਰਿਸ਼ਤਿਆਂ ਨੂੰ ਸਾੜ ਦਿੰਦੀ ਹੈ। ਪਰ ਜੇਕਰ ਉਹੀ ਵਿਅਕਤੀ ਰੁਕ ਕੇ ਸ਼ੀਤਲ ਤੇ ਨਿਮਰ ਬੋਲ ਬੋਲੇ, ਤਾਂ ਦੂਜੇ ਦਾ ਗੁੱਸਾ ਵੀ ਪਿਘਲ ਜਾਂਦਾ ਹੈ। ਜਿਵੇਂ ਇੱਕੋ ਭਾਂਡੇ ਵਿੱਚ ਠੰਢਾ ਜਲ ਵੀ ਹੋ ਸਕਦਾ ਹੈ ਤੇ ਮੈਲ ਵੀ—ਇਵੇਂ ਹੀ ਸਾਡੇ ਮਨ ਵਿੱਚ ਪ੍ਰੇਮ ਰੂਪੀ ਅੰਮ੍ਰਿਤ ਵੀ ਹੈ ਅਤੇ ਹੰਕਾਰ ਰੂਪੀ ਜ਼ਹਿਰ ਵੀ।',
      en: 'Everyday Example: Imagine a tense disagreement at home or work. If one person replies harshly out of pride ("I am right"), a small spark burns the entire relationship. Yet if that same person pauses and responds with calm, respectful words, the other person’s anger melts away. Like one vessel capable of holding either cool water or poison, our own inner heart holds both ego (the enemy) and love (the Beloved)—the choice of what we nourish is ours.',
    },
    step4MindAnalysis: {
      hi: 'मन एवं अहंकार का विश्लेषण: कटु वाणी तभी निकलती है जब भीतर "अहं" घायल होता है। जब साधक किसी की बात पर तुरंत प्रतिक्रिया देने से पहले अपने श्वास और अभिमान को देख लेता है, तो वह भीतर बैठे "दुसमन" (अहंकार) को पहचानकर वहीं निष्क्रिय कर देता है।',
      pb: 'ਮਨ ਤੇ ਹੰਕਾਰ ਦੀ ਪਰਖ: ਕੌੜੇ ਬੋਲ ਉਦੋਂ ਹੀ ਨਿਕਲਦੇ ਹਨ ਜਦੋਂ ਅੰਦਰਲਾ "ਹੰਕਾਰ" ਜ਼ਖ਼ਮੀ ਹੁੰਦਾ ਹੈ। ਜਦੋਂ ਸਾਧਕ ਪ੍ਰਤੀਕਿਰਿਆ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੇ ਅਭਿਮਾਨ ਨੂੰ ਪਛਾਣ ਲੈਂਦਾ ਹੈ, ਤਾਂ ਉਹ ਅੰਦਰ ਬੈਠੇ "ਦੁਸ਼ਮਣ" ਨੂੰ ਉੱਥੇ ਹੀ ਸ਼ਾਂਤ ਕਰ ਦਿੰਦਾ ਹੈ।',
      en: 'Mind & Ego Insight: Harsh words erupt only when inner ego feels threatened. Pausing to notice pride before reacting disarms the inner "enemy" on the spot.',
    },
    step6EsotericSymbols: {
      hi: '• "शीतल शब्द": यह केवल मीठी सांसारिक बोली ही नहीं, बल्कि सतगुरु से प्राप्त वह "सार-शब्द" और अनहद अमृतमयी वाणी है जो काम, क्रोध, लोभ, मोह और अहंकार रूपी पंचाग्नि को शांत कर घट को शीतल करती है।\n• "अहं" तथा "दुसमन भी तुझ माहिं": कबीर पंथ के तत्वज्ञान में "दुसमन" कोई बाहरी व्यक्ति नहीं, अपितु घट के भीतर बैठा अहंकार, चंचल मन और काल-माया की वृत्ति है जो जीवात्मा (सुरति) को सत्य से भटकाती है।\n• "तेरा प्रीतम तुझहि में": परम प्रियतम सतपुरुष और सतगुरु साहेब कहीं बाहर तीर्थ या आकाश में नहीं, बल्कि स्वयं साधक के अपने घट-मंदिर (हृदय तथा दसवें द्वार) में निरंतर विराजमान हैं।',
      pb: '• "ਸ਼ੀਤਲ ਸ਼ਬਦ": ਇਹ ਕੇਵਲ ਦੁਨਿਆਵੀ ਮਿੱਠੀ ਬੋਲੀ ਹੀ ਨਹੀਂ, ਸਗੋਂ ਸਤਿਗੁਰੂ ਤੋਂ ਪ੍ਰਾਪਤ ਉਹ "ਸਾਰ-ਸ਼ਬਦ" ਅਤੇ ਅੰਮ੍ਰਿਤ ਬਾਣੀ ਹੈ ਜੋ ਕਾਮ, ਕ੍ਰੋਧ, ਲੋਭ, ਮੋਹ ਤੇ ਹੰਕਾਰ ਦੀ ਅੱਗ ਨੂੰ ਬੁਝਾ ਕੇ ਹਿਰਦੇ ਨੂੰ ਠੰਢਕ ਦਿੰਦੀ ਹੈ।\n• "ਅਹੰ" ਅਤੇ "ਦੁਸਮਨ ਭੀ ਤੁਝ ਮਾਹਿਂ": ਕਬੀਰ ਪੰਥ ਦੇ ਤੱਤ-ਗਿਆਨ ਵਿੱਚ "ਦੁਸ਼ਮਣ" ਕੋਈ ਬਾਹਰਲਾ ਮਨੁੱਖ ਨਹੀਂ, ਸਗੋਂ ਘਟ ਦੇ ਅੰਦਰ ਬੈਠਾ ਹੰਕਾਰ, ਚੰਚਲ ਮਨ ਅਤੇ ਕਾਲ-ਮਾਇਆ ਦੀ ਬਿਰਤੀ ਹੈ ਜੋ ਸੁਰਤ ਨੂੰ ਭਟਕਾਉਂਦੀ ਹੈ।\n• "ਤੇਰਾ ਪ੍ਰੀਤਮ ਤੁਝਹਿ ਮੇਂ": ਪਰਮ ਪ੍ਰੀਤਮ ਸਤਪੁਰੁਸ਼ ਤੇ ਸਤਿਗੁਰੂ ਸਾਹੇਬ ਬਾਹਰ ਤੀਰਥਾਂ ਵਿੱਚ ਨਹੀਂ, ਸਗੋਂ ਸਾਧਕ ਦੇ ਆਪਣੇ ਹੀ ਘਟ-ਮੰਦਿਰ (ਦਸਵੇਂ ਦੁਆਰ) ਵਿੱਚ ਸਦਾ ਵਿਰਾਜਮਾਨ ਹਨ।',
      en: '• "Shital Shabd" (Cooling Word): Beyond polite speech, this signifies the Satguru’s liberating Sar-Shabd and Anhad nectar that cools the five inner fires of lust, anger, greed, attachment, and ego.\n• "Aham" & "Dusman bhi tujh mahin" (Inner Enemy): In Kabir Panth tattva-gyan, the true enemy is never an outsider; it is inner ego, restless mind, and Kaal-Maya lurking inside one’s own consciousness.\n• "Tera Pritam tujhahi mein" (Beloved Within): The Supreme Beloved (Satpurush / Satguru) dwells inside your own Ghat-Mandir (heart sanctuary & Tenth Door)—revealed the moment "I-ness" dissolves.',
    },
    step6TattvaGyan: {
      hi: 'तत्व ज्ञान सूत्र: जहाँ "मैं" (अहं) खड़ा है वहाँ "प्रीतम" (परमात्मा) प्रकट नहीं होता; जैसे ही सुरति अहंकार छोड़कर शीतल शब्द में लीन होती है, उसी घट में शत्रु का नाश और प्रीतम का दर्शन एक साथ सिद्ध हो जाता है।',
      pb: 'ਤੱਤ-ਗਿਆਨ ਸੂਤਰ: ਜਿੱਥੇ "ਮੈਂ" (ਹੰਕਾਰ) ਖੜ੍ਹਾ ਹੈ ਉੱਥੇ "ਪ੍ਰੀਤਮ" ਪ੍ਰਗਟ ਨਹੀਂ ਹੁੰਦਾ; ਜਿਵੇਂ ਹੀ ਸੁਰਤ ਹੰਕਾਰ ਛੱਡ ਕੇ ਸ਼ੀਤਲ ਸ਼ਬਦ ਵਿੱਚ ਲੀਨ ਹੁੰਦੀ ਹੈ, ਉਸੇ ਘਟ ਵਿੱਚ ਦੁਸ਼ਮਣ ਦਾ ਨਾਸ਼ ਤੇ ਪ੍ਰੀਤਮ ਦੇ ਦਰਸ਼ਨ ਹੋ ਜਾਂਦੇ ਹਨ।',
      en: 'Tattva Gyan Core: Where "I" (ego) stands, the Beloved remains veiled; the instant Surat dissolves ego into the cooling Shabd, the inner foe vanishes and the Beloved shines within.',
    },
  },
  1108: {
    step1Concise: {
      hi: 'जो साधक अंतरंग में परम सत्य (सार-शब्द) का सच्चा अन्वेषक बनता है, वह संत जन धन्य है। सतगुरु कबीर साहेब फरमाते हैं कि जो सत्य-शब्द को अपने हृदय में दृढ़ता से धारण कर लेता है, उसका अमूल्य मानव जीवन कभी व्यर्थ नष्ट नहीं होता और न वह भवसागर में भटकता है।',
      pb: 'ਜਿਹੜਾ ਸਾਧਕ ਆਪਣੇ ਹਿਰਦੇ ਵਿੱਚ ਪਰਮ ਸਤਿ (ਸਾਰ-ਸ਼ਬਦ) ਦਾ ਸੱਚਾ ਖੋਜੀ ਬਣਦਾ ਹੈ, ਉਹ ਸੰਤ ਧੰਨ ਹੈ। ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਫਰਮਾਉਂਦੇ ਹਨ ਕਿ ਜੋ ਸਤਯ-ਸ਼ਬਦ ਨੂੰ ਦ੍ਰਿੜ੍ਹਤਾ ਨਾਲ ਧਾਰਨ ਕਰ ਲੈਂਦਾ ਹੈ, ਉਸਦਾ ਅਮੋਲਕ ਜੀਵਨ ਕਦੇ ਭਟਕ ਕੇ ਵਿਅਰਥ ਨਸ਼ਟ ਨਹੀਂ ਹੁੰਦਾ।',
      en: 'Blessed is that noble seeker who becomes an earnest seeker of the Ultimate Living Word (Saar-Shabd). Satguru Kabir Saheb affirms that whoever firmly anchors the sacred Word within consciousness never wanders in vain nor is their precious human life squandered.',
    },
    step4WhyTaught: {
      hi: 'सतगुरु कबीर साहेब ने यह उपदेश इसलिए दिया क्योंकि अधिकांश लोग केवल बाहरी ग्रंथों, मंत्रों और कर्मकांडों के संग्रह में उलझे रहते हैं और भीतर गूँज रहे जीवित सत्य-शब्द (सार-शब्द) की खोज नहीं करते। साहेब चेतावनी देते हैं कि जब तक सुरति शब्द को दृढ़ता से नहीं पकड़ती, तब तक संसार के प्रपंचों और भ्रमों में अमूल्य जीवन व्यर्थ नष्ट (बिगोय) हो जाता है।',
      pb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਇਹ ਉਪਦੇਸ਼ ਇਸ ਲਈ ਦਿੱਤਾ ਕਿਉਂਕਿ ਬਹੁਤੇ ਲੋਕ ਬਾਹਰੀ ਪੁਸਤਕਾਂ ਅਤੇ ਕਰਮਕਾਂਡਾਂ ਦੇ ਭਰਮ ਵਿੱਚ ਉਲਝੇ ਰਹਿੰਦੇ ਹਨ ਅਤੇ ਅੰਦਰ ਗੂੰਜਦੇ ਸੱਚੇ ਸਾਰ-ਸ਼ਬਦ ਦੀ ਖੋਜ ਨਹੀਂ ਕਰਦੇ। ਸਾਹੇਬ ਚੇਤਾਵਨੀ ਦਿੰਦੇ ਹਨ ਕਿ ਜਦੋਂ ਤੱਕ ਸੁਰਤ ਸ਼ਬਦ ਨੂੰ ਦ੍ਰਿੜ੍ਹਤਾ ਨਾਲ ਨਹੀਂ ਫੜਦੀ, ਜੀਵਨ ਵਿਅਰਥ ਭਟਕਣਾ ਵਿੱਚ ਨਸ਼ਟ ਹੋ ਜਾਂਦਾ ਹੈ।',
      en: 'Satguru Kabir Saheb imparted this teaching because most people get lost collecting outer scriptures, dogmas, and ceremonies rather than investigating the living Saar-Shabd resonating within. He warns that unless inner awareness firmly grasps the Word, precious life dissolves into delusion and ruin.',
    },
    step4Drishtant: {
      hi: 'दैनिक जीवन का दृष्टांत: जैसे गहरे समुद्र में गोता लगाने वाला अनुभवी खोजी ही तलहटी से सच्चा मोती निकाल पाता है, जबकि किनारे पर कंकड़-पत्थर बटोरने वाले केवल खाली हाथ रहते हैं—उसी प्रकार जो साधक सतगुरु की वाणी और सत्यनाम को जीवन में गहराई से उतारता है, वह जीवन के किसी भी झंझावात या प्रलोभन में नहीं बहकता। जैसे किसी विशाल बाढ़ में किनारे की मजबूत रस्सी पकड़ने वाला सुरक्षित पार उतर जाता है, वैसे ही "गहि शब्द" करने वाला साधक काल और माया के थपेड़ों से सुरक्षित रहता है।',
      pb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਜਿਵੇਂ ਡੂੰਘੇ ਸਮੁੰਦਰ ਵਿੱਚ ਗੋਤਾ ਲਾਉਣ ਵਾਲਾ ਸੱਚਾ ਖੋਜੀ ਹੀ ਹੇਠੋਂ ਮੋਤੀ ਕੱਢ ਕੇ ਲਿਆਉਂਦਾ ਹੈ, ਜਦਕਿ ਕੰਢੇ ਤੇ ਬੈਠਣ ਵਾਲੇ ਹੱਥ ਮਲਦੇ ਰਹਿ ਜਾਂਦੇ ਹਨ—ਤਿਵੇਂ ਹੀ ਜੋ ਸਾਧਕ ਸਤਿਗੁਰੂ ਦੀ ਬਾਣੀ ਅਤੇ ਸਤਯਨਾਮ ਨੂੰ ਅੰਦਰ ਵਸਾਉਂਦਾ ਹੈ, ਉਹ ਕਦੇ ਭਟਕਦਾ ਨਹੀਂ। ਜਿਵੇਂ ਹੜ੍ਹ ਵਿੱਚ ਮਜ਼ਬੂਤ ਰੱਸਾ ਫੜਨ ਵਾਲਾ ਪਾਰ ਲੰਘ ਜਾਂਦਾ ਹੈ, ਤਿਵੇਂ ਸ਼ਬਦ ਨੂੰ ਫੜਨ ਵਾਲਾ ਮਾਇਆ ਦੇ ਝੱਖੜਾਂ ਤੋਂ ਬਚ ਜਾਂਦਾ ਹੈ।',
      en: 'Everyday Example: Just as a committed deep-sea diver plunges beneath the waves to retrieve precious pearls while casual onlookers collect worthless pebbles on the shore, the seeker who dives deep into the Satguru’s Word anchors life in unwavering truth. Like holding tightly to a sturdy lifeline amidst a raging flash flood, holding onto the Saar-Shabd keeps the soul anchored against worldly storms.',
    },
    step4MindAnalysis: {
      hi: 'मन एवं विवेक का विश्लेषण: मन स्वभाव से उथली बातों, विवादों और क्षणिक इच्छाओं में दौड़ता है। जब तक विवेक जागृत होकर मन को "खोजी" (शोधक) नहीं बनाता, तब तक ऊर्जा व्यर्थ बहती है। सत्य-शब्द का अनुसंधान मन की चंचलता को समाप्त कर सुरति को अंतर्मुख करता है।',
      pb: 'ਮਨ ਤੇ ਵਿਵੇਕ ਦੀ ਪਰਖ: ਮਨ ਸੁਭਾਅ ਤੋਂ ਹੀ ਬਾਹਰੀ ਬਹਿਸਾਂ ਤੇ ਇੱਛਾਵਾਂ ਪਿੱਛੇ ਦੌੜਦਾ ਹੈ। ਜਦੋਂ ਤੱਕ ਵਿਵੇਕ ਜਾਗ ਕੇ ਮਨ ਨੂੰ ਸੱਚਾ ਖੋਜੀ ਨਹੀਂ ਬਣਾਉਂਦਾ, ਊਰਜਾ ਵਿਅਰਥ ਜਾਂਦੀ ਹੈ। ਸਤਯ-ਸ਼ਬਦ ਦੀ ਖੋਜ ਮਨ ਦੀ ਭਟਕਣਾ ਮਿਟਾ ਕੇ ਸੁਰਤ ਨੂੰ ਅੰਤਰਮੁਖੀ ਕਰਦੀ ਹੈ।',
      en: 'Mind & Discernment Analysis: The untrained mind chases superficial gossip and worldly novelties. Until conscious discernment turns the mind into an earnest investigator ("Khoji"), spiritual energy dissipates. Investigating the living Word reins in restlessness and centers awareness inward.',
    },
    step6EsotericSymbols: {
      hi: '• "खोजी": कबीर पंथ सुरति-शब्द योग में "खोजी" केवल बौद्धिक चिंतक नहीं, बल्कि वह अंतर्मुखी अभ्यासी है जो श्वास-श्वास में सार-शब्द की पहचान करता है।\n• "शब्द" (सार-शब्द): यह वर्णनात्मक या अक्षरात्मक ध्वनि नहीं, बल्कि दसवें द्वार में गूँजने वाला अनादि, अक्रिय और अमर "निह-अक्षर" सत्य-तत्व है।\n• "गहि शब्द" (शब्द को पकड़ना): सुरति का मन और पंचेन्द्रियों के विकारों से सिमटकर त्रिकुटी-दसम द्वार के अंतरंग नाद में एकाग्र व तल्लीन हो जाना ही "शब्द गहिना" है।\n• "बिगोय न जाय": इसका अर्थ है कि काल, कर्म और माया के चक्रव्यूह से मुक्त होकर अमर लोक (सत्यलोक) में स्थायी प्रतिष्ठा प्राप्त करना—जहाँ जन्म-मरण का नाश हो जाता है।',
      pb: '• "ਖੋਜੀ": ਕਬੀਰ ਪੰਥ ਸੁਰਤ-ਸ਼ਬਦ ਯੋਗ ਵਿੱਚ "ਖੋਜੀ" ਕੇਵਲ ਬੌਧਿਕ ਵਿਚਾਰਕ ਨਹੀਂ, ਸਗੋਂ ਉਹ ਅੰਤਰਮੁਖੀ ਸਾਧਕ ਹੈ ਜੋ ਸੁਆਸ-ਸੁਆਸ ਵਿੱਚ ਸਾਰ-ਸ਼ਬਦ ਦੀ ਪਛਾਣ ਕਰਦਾ ਹੈ।\n• "ਸ਼ਬਦ" (ਸਾਰ-ਸ਼ਬਦ): ਇਹ ਕੇਵਲ ਅੱਖਰੀ ਬੋਲ ਨਹੀਂ, ਸਗੋਂ ਦਸਵੇਂ ਦੁਆਰ ਵਿੱਚ ਗੂੰਜਦਾ ਅਨਾਦੀ, ਅਵਿਨਾਸ਼ੀ "ਨਿਹ-ਅੱਖਰ" ਸਤਯ-ਤੱਤ ਹੈ।\n• "ਗਹਿ ਸ਼ਬਦ": ਸੁਰਤ ਦਾ ਬਾਹਰੀ ਵਿਕਾਰਾਂ ਤੋਂ ਸਿਮਟ ਕੇ ਅੰਦਰੂਨੀ ਨਾਦ ਵਿੱਚ ਲੀਨ ਹੋ ਜਾਣਾ ਹੀ "ਸ਼ਬਦ ਗਹਿਣਾ" ਹੈ।\n• "ਬਿਗੋਇ ਨ ਜਾਇ": ਇਸਦਾ ਭਾਵ ਹੈ ਕਿ ਕਾਲ ਅਤੇ ਮਾਇਆ ਦੇ ਬੰਧਨਾਂ ਤੋਂ ਮੁਕਤ ਹੋ ਕੇ ਅਮਰਲੋਕ ਵਿੱਚ ਸਥਾਈ ਮੁਕਤੀ ਪ੍ਰਾਪਤ ਕਰਨੀ।',
      en: '• "Khoji" (Inner Investigator): In Surat-Shabd Yoga, the "Khoji" is not an armchair scholar, but an earnest meditator who recognizes the living pulse of truth within each breath.\n• "Shabd" (Saar-Shabd): Not ordinary spoken letters, but the uncreated, primordial "Nih-Akshar" resonance vibrantly alive at the Tenth Door.\n• "Gahi Shabd" (Grasping the Word): Withdrawing consciousness from outer senses to merge Surat fully into the inner divine sound current.\n• "Bigoy Na Jaay" (Never Ruined): Freedom from the cycles of time, karma, and rebirth—attaining permanent sanctuary in the eternal realm of Satlok.',
    },
    step6TattvaGyan: {
      hi: 'तत्व ज्ञान सूत्र: "सबद सबद बहु अंतरा, सार सबद चित लाय।" बाहरी शब्द केवल दिशा दिखाते हैं, किंतु अंतरंग सार-शब्द ही जीव को काल-जाल से मुक्त कराता है। जो शब्द को पकड़ता है, उसका जीवन कभी व्यर्थ नहीं जाता।',
      pb: 'ਤੱਤ-ਗਿਆਨ ਸੂਤਰ: "ਸਬਦ ਸਬਦ ਬਹੁ ਅੰਤਰਾ, ਸਾਰ ਸਬਦ ਚਿਤ ਲਾਇ।" ਬਾਹਰੀ ਸ਼ਬਦ ਕੇਵਲ ਰਾਹ ਦੱਸਦੇ ਹਨ, ਪਰ ਅੰਦਰੂਨੀ ਸਾਰ-ਸ਼ਬਦ ਹੀ ਜੀਵ ਨੂੰ ਕਾਲ ਤੋਂ ਮੁਕਤ ਕਰਦਾ ਹੈ। ਜੋ ਸ਼ਬਦ ਨੂੰ ਧਾਰਦਾ ਹੈ, ਉਸਦਾ ਜੀਵਨ ਅਮੋਲਕ ਬਣ ਜਾਂਦਾ ਹੈ।',
      en: 'Tattva Gyan Essence: "There are myriad outer words, but fix your consciousness upon the Essential Word (Saar Shabd)." Spoken words merely point the way; the inward living Word cuts the cords of Kaal and guarantees eternal spiritual fulfillment.',
    },
  },
  1: {
    step1Concise: {
      hi: 'मेरे सामने सतगुरु और गोविंद (परमात्मा) दोनों खड़े हैं—मैं पहले किसके चरण स्पर्श करूँ? मैं अपने सतगुरु पर बलिहारी जाता हूँ जिन्होंने कृपा करके मुझे परमात्मा से मिलने का सच्चा मार्ग दिखा दिया।',
      pb: 'ਮੇਰੇ ਸਾਹਮਣੇ ਸਤਿਗੁਰੂ ਅਤੇ ਗੋਵਿੰਦ (ਪਰਮਾਤਮਾ) ਦੋਵੇਂ ਖੜ੍ਹੇ ਹਨ—ਮੈਂ ਪਹਿਲਾਂ ਕਿਸਦੇ ਚਰਨੀਂ ਲੱਗਾਂ? ਮੈਂ ਆਪਣੇ ਸਤਿਗੁਰੂ ਤੋਂ ਬਲਿਹਾਰ ਜਾਂਦਾ ਹਾਂ ਜਿਨ੍ਹਾਂ ਨੇ ਮੈਨੂੰ ਪਰਮਾਤਮਾ ਦਾ ਸੱਚਾ ਦਰਸ਼ਨ ਕਰਵਾਇਆ।',
      en: 'Both Satguru and God stand before me—whose feet should I touch first? Glory be to the Satguru, who revealed the Divine right before my eyes.',
    },
    step4WhyTaught: {
      hi: 'यह साखी अंधविश्वास नहीं, बल्कि कृतज्ञता और विवेक का चरम शिखर है। बिना प्रकाश के अंधेरे कमरे में रखा अनमोल हीरा भी दिखाई नहीं देता; सतगुरु वह सजीव प्रकाश हैं जो हमारी सुप्त बुद्धि में परमात्मा का प्रत्यक्ष अनुभव जगाते हैं।',
      pb: 'ਇਹ ਸਾਖੀ ਅੰਧਵਿਸ਼ਵਾਸ ਨਹੀਂ, ਸਗੋਂ ਸ਼ੁਕਰਾਨੇ ਤੇ ਵਿਵੇਕ ਦੀ ਸਿਖਰ ਹੈ। ਰੌਸ਼ਨੀ ਤੋਂ ਬਿਨਾਂ ਹਨੇਰੇ ਵਿੱਚ ਪਿਆ ਹੀਰਾ ਵੀ ਨਹੀਂ ਦਿਸਦਾ; ਸਤਿਗੁਰੂ ਉਹ ਜੀਵੰਤ ਜੋਤ ਹਨ ਜੋ ਸਾਡੇ ਅੰਦਰ ਪ੍ਰਭੂ ਦਾ ਅਨੁਭਵ ਜਗਾਉਂਦੇ ਹਨ।',
      en: 'This couplet is not blind hero-worship—it is the summit of gratitude and spiritual clarity. Without light, even a priceless diamond in a dark room stays unseen; the Satguru is that living light awakening direct recognition of the Divine.',
    },
    step4Drishtant: {
      hi: 'आज के जीवन में हम हज़ारों वीडियो, किताबें और सलाह सुनकर भी उलझे रहते हैं क्योंकि जानकारी तो बहुत है पर सही दिशा देने वाला मार्गदर्शन नहीं। जब कोई सच्चा मार्गदर्शक एक सटीक शब्द से हमारा भ्रम काट देता है, तब जीवन में तुरंत स्पष्टता और साहस लौट आता है—आज उन सभी सच्चे पथप्रदर्शकों के प्रति मौन कृतज्ञता व्यक्त करें और उनके दिए किसी एक सत्य नियम को आचरण में उतारें।',
      pb: 'ਅੱਜ ਅਸੀਂ ਹਜ਼ਾਰਾਂ ਕਿਤਾਬਾਂ ਤੇ ਸਲਾਹਾਂ ਸੁਣ ਕੇ ਵੀ ਉਲਝੇ ਰਹਿੰਦੇ ਹਾਂ ਕਿਉਂਕਿ ਜਾਣਕਾਰੀ ਤਾਂ ਬਹੁਤ ਹੈ ਪਰ ਸਹੀ ਦਿਸ਼ਾ ਦੀ ਘਾਟ ਹੈ। ਜਦੋਂ ਸੱਚਾ ਰਾਹ-ਦਸੇਰਾ ਇੱਕ ਸਹੀ ਬਚਨ ਨਾਲ ਭਰਮ ਕੱਟ ਦੇਵੇ, ਤਾਂ ਜੀਵਨ ਵਿੱਚ ਸਪੱਸ਼ਟਤਾ ਆ ਜਾਂਦੀ ਹੈ—ਅੱਜ ਸੱਚੇ ਮਾਰਗਦਰਸ਼ਨ ਦਾ ਸ਼ੁਕਰਾਨਾ ਕਰਦਿਆਂ ਇੱਕ ਸੱਚਾ ਨੇਮ ਅਪਣਾਓ।',
      en: 'Today we drown in thousands of videos and opinions yet remain confused—plenty of data, little wisdom. When one authentic mentor cuts through our illusion with clarity, courage returns instantly. Express quiet gratitude today and put one timeless principle into action.',
    },
    step4MindAnalysis: {
      hi: 'मन का सूक्ष्म जाल यह है कि वह बिना झुके सब कुछ अपने आप जान लेने का दंभ भरता है। क्या मैं सीखने की विनम्रता रखता हूँ, या "मैं सब जानता हूँ" के अहंकार में सच्चे प्रकाश को अनदेखा कर रहा हूँ?',
      pb: 'ਮਨ ਦਾ ਸੂਖਮ ਜਾਲ ਇਹ ਹੈ ਕਿ ਉਹ ਬਿਨਾਂ ਝੁਕੇ ਸਭ ਕੁਝ ਆਪ ਜਾਣਨ ਦਾ ਹੰਕਾਰ ਕਰਦਾ ਹੈ। ਕੀ ਮੇਰੇ ਵਿੱਚ ਸਿੱਖਣ ਦੀ ਨਿਮਰਤਾ ਹੈ, ਜਾਂ "ਮੈਂ ਸਭ ਜਾਣਦਾ ਹਾਂ" ਦੇ ਮਾਣ ਵਿੱਚ ਸੱਚੀ ਰੌਸ਼ਨੀ ਅਣਦੇਖੀ ਕਰ ਰਿਹਾ ਹਾਂ?',
      en: 'The ego subtly insists it can figure everything out without humility. Am I genuinely teachable today, or does pride in knowing enough keep inner illumination at bay?',
    },
    step6EsotericSymbols: {
      hi: '• "गोविंद": सर्वव्यापक परम चेतना।\n• "गुरु आपने": वह जागृत शब्द-प्रकाश जो जीव और ब्रह्म के बीच का अज्ञान-पर्दा हटाता है।',
      pb: '• "ਗੋਵਿੰਦ": ਸਰਬ-ਵਿਆਪਕ ਪਰਮ ਚੇਤਨਾ।\n• "ਗੁਰੂ ਆਪਨੇ": ਉਹ ਜਾਗ੍ਰਿਤ ਸ਼ਬਦ-ਜੋਤ ਜੋ ਜੀਵ ਤੇ ਪ੍ਰਭੂ ਵਿਚਕਾਰ ਅਗਿਆਨ ਦਾ ਪਰਦਾ ਹਟਾਉਂਦੀ ਹੈ।',
      en: '• "Govind": All-pervading Supreme Reality.\n• "Guru": The awakened Word-light removing the veil of ignorance between soul and Truth.',
    },
    step6TattvaGyan: {
      hi: 'तत्व सूत्र: कृतज्ञता और विनम्रता के बिना आध्यात्मिक नेत्र कभी नहीं खुलते।',
      pb: 'ਤੱਤ ਸੂਤਰ: ਸ਼ੁਕਰਾਨੇ ਤੇ ਨਿਮਰਤਾ ਤੋਂ ਬਿਨਾਂ ਰੂਹਾਨੀ ਅੱਖ ਕਦੇ ਨਹੀਂ ਖੁੱਲ੍ਹਦੀ।',
      en: 'Essence: Without humility and gratitude, spiritual sight never opens.',
    },
  },
  2: {
    step1Concise: {
      hi: 'बड़े-बड़े ग्रंथ और पोथियाँ पढ़ते-पढ़ते संसार बीत गया पर कोई सच्चा ज्ञानी (पंडित) न बन सका। जिसने निश्छल प्रेम के केवल ढाई अक्षर हृदय में पढ़ और जी लिए, वही वास्तव में सच्चा ज्ञानी है।',
      pb: 'ਵੱਡੀਆਂ-ਵੱਡੀਆਂ ਪੋਥੀਆਂ ਪੜ੍ਹਦਿਆਂ ਜੱਗ ਬੀਤ ਗਿਆ ਪਰ ਕੋਈ ਸੱਚਾ ਵਿਦਵਾਨ ਨਾ ਬਣ ਸਕਿਆ। ਜਿਸਨੇ ਨਿਰਛਲ ਪ੍ਰੇਮ ਦੇ ਕੇਵਲ ਢਾਈ ਅੱਖਰ ਹਿਰਦੇ ਵਿੱਚ ਵਸਾ ਲਏ, ਉਹੀ ਅਸਲ ਗਿਆਨੀ ਹੈ।',
      en: 'The world exhausted itself reading heavy scriptures, yet few became truly wise. Whoever reads and lives just the two-and-a-half syllables of selfless Love ("Prem") attains true wisdom.',
    },
    step4WhyTaught: {
      hi: 'मस्तिष्क का ज्ञान यदि हृदय में करुणा, धैर्य और प्रेम न जगाए, तो वह केवल अहंकार का भार बढ़ाता है। कबीर साहेब बौद्धिक पांडित्य के विरुद्ध नहीं, बल्कि उस शुष्क जानकारी के विरुद्ध हैं जो व्यवहार में रूखेपन और श्रेष्ठता-बोध को जन्म देती है।',
      pb: 'ਜੇ ਦਿਮਾਗ਼ ਦਾ ਗਿਆਨ ਦਿਲ ਵਿੱਚ ਕਰੁਣਾ ਤੇ ਪਿਆਰ ਨਾ ਜਗਾਵੇ, ਤਾਂ ਉਹ ਕੇਵਲ ਹੰਕਾਰ ਦਾ ਭਾਰ ਵਧਾਉਂਦਾ ਹੈ। ਕਬੀਰ ਸਾਹੇਬ ਉਸ ਸੁੱਕੀ ਵਿਦਵਤਾ ਦੇ ਵਿਰੁੱਧ ਹਨ ਜੋ ਵਿਹਾਰ ਵਿੱਚ ਰੁੱਖਾਪਣ ਲਿਆਵੇ।',
      en: 'Knowledge stored only in the intellect without kindness and patience merely inflates pride. Satguru Kabir Saheb challenges dry scholarship that sharpens arguments while leaving relationships cold.',
    },
    step4Drishtant: {
      hi: 'सोचिए—घर या कार्यस्थल में हम अक्सर तर्क जीत जाते हैं, पर अपनों का दिल हार बैठते हैं। वास्तविक शक्ति किसी को बहस में हराने में नहीं, बल्कि तनाव के क्षण में भी सम्मान और अपनापन बचाए रखने में है। आज अपने एक निकट व्यक्ति को बिना किसी शर्त के धैर्यपूर्वक सुनिए—यही "ढाई आखर प्रेम" की जीवंत परीक्षा है।',
      pb: 'ਸੋਚੋ—ਅਸੀਂ ਅਕਸਰ ਬਹਿਸ ਜਿੱਤ ਜਾਂਦੇ ਹਾਂ ਪਰ ਆਪਣਿਆਂ ਦਾ ਦਿਲ ਹਾਰ ਬੈਠਦੇ ਹਾਂ। ਅਸਲੀ ਤਾਕਤ ਕਿਸੇ ਨੂੰ ਦਲੀਲ ਵਿੱਚ ਹਰਾਉਣ ਵਿੱਚ ਨਹੀਂ, ਸਗੋਂ ਤਣਾਅ ਵੇਲੇ ਵੀ ਸਤਿਕਾਰ ਬਚਾਉਣ ਵਿੱਚ ਹੈ। ਅੱਜ ਕਿਸੇ ਆਪਣੇ ਦੀ ਗੱਲ ਪੂਰੇ ਸਬਰ ਤੇ ਪਿਆਰ ਨਾਲ ਸੁਣੋ—ਇਹੀ "ਢਾਈ ਅੱਖਰ ਪ੍ਰੇਮ" ਦੀ ਅਸਲ ਪ੍ਰੀਖਿਆ ਹੈ।',
      en: 'Notice how often we win an argument yet wound a relationship. Real strength is not proving others wrong—it is preserving warmth under pressure. Today, listen deeply to one person close to you without interrupting or judging: that is living the "two-and-a-half letters of Love."',
    },
    step4MindAnalysis: {
      hi: 'मन बड़ी चालाकी से आध्यात्मिक पुस्तकों और उद्धरणों को अपने अहंकार का आभूषण बना लेता है। पूछिए: मेरी जानकारी मुझे अधिक कोमल और क्षमाशील बना रही है, या अधिक आलोचक?',
      pb: 'ਮਨ ਬੜੀ ਚਲਾਕੀ ਨਾਲ ਧਾਰਮਿਕ ਗਿਆਨ ਨੂੰ ਵੀ ਆਪਣੇ ਹੰਕਾਰ ਦਾ ਗਹਿਣਾ ਬਣਾ ਲੈਂਦਾ ਹੈ। ਪੁੱਛੋ: ਕੀ ਮੇਰਾ ਗਿਆਨ ਮੈਨੂੰ ਵੱਧ ਨਿਮਰ ਤੇ ਦਿਆਲੂ ਬਣਾ ਰਿਹਾ ਹੈ, ਜਾਂ ਵੱਧ ਆਲੋਚਕ?',
      en: 'The ego skillfully turns even spiritual quotes into status symbols. Ask honestly: does what I read make me gentler and more forgiving, or quicker to look down on others?',
    },
    step6EsotericSymbols: {
      hi: '• "पोथी": शब्दों और तर्कों तक सीमित बाह्य बुद्धि।\n• "ढाई आखर प्रेम": द्वैत को मिटाकर एकत्व का अनुभव कराने वाली निश्छल समर्पण-चेतना।',
      pb: '• "ਪੋਥੀ": ਕੇਵਲ ਅੱਖਰਾਂ ਤੇ ਦਲੀਲਾਂ ਤੱਕ ਸੀਮਿਤ ਬੁੱਧੀ।\n• "ਢਾਈ ਅੱਖਰ ਪ੍ਰੇਮ": ਦਵੈਤ ਮਿਟਾ ਕੇ ਏਕਤਾ ਦਿਵਾਉਣ ਵਾਲੀ ਨਿਰਛਲ ਪ੍ਰੇਮ-ਚੇਤਨਾ।',
      en: '• "Pothi": Book-bound intellect trapped in theory.\n• "Dhai Aakhar Prem": Ego-dissolving love that bridges separation.',
    },
    step6TattvaGyan: {
      hi: 'तत्व सूत्र: जो ज्ञान प्रेम में न बदले, वह केवल शब्दों का बोझ है।',
      pb: 'ਤੱਤ ਸੂਤਰ: ਜੋ ਗਿਆਨ ਪ੍ਰੇਮ ਵਿੱਚ ਨਾ ਬਦਲੇ, ਉਹ ਕੇਵਲ ਸ਼ਬਦਾਂ ਦਾ ਭਾਰ ਹੈ।',
      en: 'Essence: Knowledge that does not flower into love remains a mental burden.',
    },
  },
  1115: {
    step1Concise: {
      hi: 'सतगुरु कबीर साहेब स्पष्ट करते हैं कि बाहरी तंत्र-मंत्र और चमत्कार के दावे झूठे भ्रम हैं; हे संसार! इनमें मत भटको। सार-शब्द (सत्यनाम) को जाने बिना कौवा कभी विवेकी हंस नहीं बन सकता।',
      pb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਸਪੱਸ਼ਟ ਕਰਦੇ ਹਨ ਕਿ ਬਾਹਰੀ ਜੰਤਰ-ਮੰਤਰ ਤੇ ਭਰਮ ਸਭ ਝੂਠ ਹਨ। ਅੰਦਰੂਨੀ ਸਾਰ-ਸ਼ਬਦ (ਸਤਯਨਾਮ) ਦੀ ਪਛਾਣ ਤੋਂ ਬਿਨਾਂ ਕਾਂ ਵਰਗਾ ਮਨ ਕਦੇ ਹੰਸ ਨਹੀਂ ਬਣ ਸਕਦਾ।',
      en: 'All outer charms and ritual spells are illusions—do not let yourself be deceived. Without realizing the Essential Word (Saar-Shabd), the crow-like mind cannot transform into a discerning swan.',
    },
    step4WhyTaught: {
      hi: 'जब जीवन में संकट या भय आता है, तो मन तुरंत किसी शॉर्टकट, तावीज़ या चमत्कारी उपाय की ओर भागता है ताकि खुद को बदलने का परिश्रम न करना पड़े। कबीर साहेब निर्भीकता से कहते हैं कि आंतरिक रूपांतरण बिना किसी बाहरी टोटके से नहीं होता—चरित्र, विवेक और सत्यनाम ही वास्तविक रसायन हैं।',
      pb: 'ਜਦੋਂ ਮੁਸ਼ਕਲ ਆਉਂਦੀ ਹੈ ਤਾਂ ਮਨ ਤੁਰੰਤ ਕਿਸੇ ਸ਼ਾਰਟਕੱਟ ਜਾਂ ਚਮਤਕਾਰੀ ਟੋਟਕੇ ਵੱਲ ਭੱਜਦਾ ਹੈ ਤਾਂ ਜੋ ਆਪਣਾ ਸੁਭਾਅ ਨਾ ਬਦਲਣਾ ਪਵੇ। ਕਬੀਰ ਸਾਹੇਬ ਨਿਡਰ ਹੋ ਕੇ ਦੱਸਦੇ ਹਨ ਕਿ ਅੰਦਰੂਨੀ ਬਦਲਾਅ ਬਿਨਾਂ ਕੋਈ ਬਾਹਰੀ ਉਪਾਅ ਸੱਚਾ ਨਹੀਂ।',
      en: 'Under stress or fear, the mind craves shortcuts, lucky charms, and magic fixes so it never has to transform itself. Satguru Kabir Saheb fearlessly dismantles superstition: genuine transformation comes only from inner clarity, character, and living Truth.',
    },
    step4Drishtant: {
      hi: 'जैसे टूटी हुई आदतों, क्रोध या आलस्य को कोई बाहरी धागा या रस्म ठीक नहीं कर सकती—उन्हें केवल जागरूक संकल्प और निरंतर अभ्यास ही बदलता है। किसी परिस्थिति से घबराकर शॉर्टकट खोजने के बजाय आज शांत मन से मूल कारण को पहचानिए, और बाहरी निर्भरता छोड़कर आत्म-विवेक व सत्यनाम पर भरोसा रखिए।',
      pb: 'ਜਿਵੇਂ ਮਾੜੀਆਂ ਆਦਤਾਂ ਜਾਂ ਗੁੱਸੇ ਨੂੰ ਕੋਈ ਬਾਹਰੀ ਧਾਗਾ ਠੀਕ ਨਹੀਂ ਕਰ ਸਕਦਾ—ਉਨ੍ਹਾਂ ਨੂੰ ਕੇਵਲ ਸੱਚਾ ਸੰਕਲਪ ਤੇ ਅਭਿਆਸ ਹੀ ਬਦਲਦਾ ਹੈ। ਘਬਰਾਹਟ ਵਿੱਚ ਸ਼ਾਰਟਕੱਟ ਲੱਭਣ ਦੀ ਥਾਂ ਅੱਜ ਸ਼ਾਂਤ ਮਨ ਨਾਲ ਅਸਲ ਜੜ੍ਹ ਨੂੰ ਪਛਾਣੋ ਤੇ ਸਤਯਨਾਮ ਉੱਤੇ ਭਰੋਸਾ ਰੱਖੋ।',
      en: 'No external talisman can heal anger, procrastination, or fear—only steady awareness and disciplined daily practice can. When challenges hit today, refuse fear-driven shortcuts; rely on clear discernment and calm inner grounding.',
    },
    step4MindAnalysis: {
      hi: 'कौवा और हंस हमारी ही दो मानसिक अवस्थाएँ हैं: कौवा मन सदा दोष, भय और चमत्कार की शोर में जीता है; हंस मन शांत विवेक से सार चुनता है। आज मेरा मन किस प्रवृत्ति को चुन रहा है?',
      pb: 'ਕਾਂ ਤੇ ਹੰਸ ਸਾਡੀਆਂ ਹੀ ਦੋ ਮਾਨਸਿਕ ਅਵਸਥਾਵਾਂ ਹਨ: ਕਾਂ-ਮਨ ਸ਼ੱਕ, ਡਰ ਤੇ ਦਿਖਾਵੇ ਵਿੱਚ ਭਟਕਦਾ ਹੈ; ਹੰਸ-ਮਨ ਸ਼ਾਂਤ ਵਿਵੇਕ ਨਾਲ ਸਾਰ ਚੁਣਦਾ ਹੈ। ਅੱਜ ਮੇਰਾ ਮਨ ਕਿਸ ਪਾਸੇ ਹੈ?',
      en: 'Crow and swan represent two states within us: the crow-mind chases rumor, fear, and easy fixes; the swan-mind chooses quiet truth. Which one am I feeding today?',
    },
    step6EsotericSymbols: {
      hi: '• "जंत्र-मंत्र": भय और अज्ञान पर आधारित बाह्य कर्मकांड व अंधविश्वास।\n• "कागा हंस न होय": मन के स्वभाव-परिवर्तन (विवेक जागृति) बिना सच्ची आध्यात्मिक श्रेष्ठता नहीं आती।',
      pb: '• "ਜੰਤਰ-ਮੰਤਰ": ਡਰ ਤੇ ਅਗਿਆਨ ਉੱਤੇ ਆਧਾਰਿਤ ਬਾਹਰੀ ਕਰਮਕਾਂਡ।\n• "ਕਾਗਾ ਹੰਸ ਨ ਹੋਇ": ਅੰਦਰੂਨੀ ਸੁਭਾਅ ਬਦਲੇ ਬਿਨਾਂ ਸੱਚਾ ਆਤਮ-ਗਿਆਨ ਨਹੀਂ ਮਿਲਦਾ।',
      en: '• "Jantra-Mantra": Fear-based superstition and shortcuts.\n• "Crow vs Swan": Without inner discernment (Saar-Shabd), outer habits remain unchanged.',
    },
    step6TattvaGyan: {
      hi: 'तत्व सूत्र: सत्य का कोई बाहरी शॉर्टकट नहीं; जागरूक विवेक ही परम मंत्र है।',
      pb: 'ਤੱਤ ਸੂਤਰ: ਸੱਚ ਦਾ ਕੋਈ ਬਾਹਰੀ ਸ਼ਾਰਟਕੱਟ ਨਹੀਂ; ਜਾਗ੍ਰਿਤ ਵਿਵੇਕ ਹੀ ਪਰਮ ਮੰਤਰ ਹੈ।',
      en: 'Essence: Truth knows no superstitions; awakened discernment is the supreme protection.',
    },
  },
  1117: {
    step1Concise: {
      hi: 'हमें अपने भीतर के देह-अहंकार ("आपा") को छोड़कर ऐसी शांत, विनम्र और मधुर वाणी बोलनी चाहिए जो सुनने वालों को भी शीतलता प्रदान करे और स्वयं के मन को भी सच्चा सुख व शांति दे।',
      pb: 'ਸਾਨੂੰ ਆਪਣੇ ਅੰਦਰਲੇ ਹੰਕਾਰ ("ਆਪਾ") ਨੂੰ ਛੱਡ ਕੇ ਐਸੀ ਮਿੱਠੀ ਤੇ ਸ਼ਾਂਤ ਬੋਲੀ ਬੋਲਣੀ ਚਾਹੀਦੀ ਹੈ ਜੋ ਦੂਜਿਆਂ ਦੇ ਹਿਰਦੇ ਨੂੰ ਵੀ ਠੰਢਕ ਦੇਵੇ ਅਤੇ ਆਪਣੇ ਮਨ ਨੂੰ ਵੀ ਸੁੱਖ ਮਿਲੇ।',
      en: 'Speak such speech—after releasing bodily ego and pride—that cools and soothes the hearts of others while bringing deep joy and serenity to your own mind.',
    },
    step4WhyTaught: {
      hi: 'प्रायः हम समझते हैं कि क्रोध या तीखा जवाब देने से सामने वाला झुक जाएगा और हमें जीत का सुख मिलेगा—पर होता ठीक उल्टा है: पहला आघात हमारी ही मानसिक शांति को लगता है। कबीर साहेब वाणी का मनोविज्ञान खोलते हैं कि दूसरों को शीतलता देने वाली वाणी दरअसल अपने ही चित्त की रक्षा करने का सर्वोत्तम कवच है।',
      pb: 'ਅਕਸਰ ਅਸੀਂ ਸੋਚਦੇ ਹਾਂ ਕਿ ਗੁੱਸੇ ਨਾਲ ਬੋਲਣ ਨਾਲ ਦੂਜਾ ਦਬ ਜਾਵੇਗਾ, ਪਰ ਪਹਿਲੀ ਸੱਟ ਸਾਡੀ ਆਪਣੀ ਸ਼ਾਂਤੀ ਨੂੰ ਲੱਗਦੀ ਹੈ। ਕਬੀਰ ਸਾਹੇਬ ਦੱਸਦੇ ਹਨ ਕਿ ਦੂਜਿਆਂ ਨੂੰ ਠੰਢਕ ਦੇਣ ਵਾਲੀ ਬੋਲੀ ਅਸਲ ਵਿੱਚ ਆਪਣੇ ਹੀ ਮਨ ਨੂੰ ਸੁਖੀ ਰੱਖਣ ਦਾ ਸਭ ਤੋਂ ਉੱਤਮ ਤਰੀਕਾ ਹੈ।',
      en: 'We often assume a sharp comeback proves strength, yet the first mind burned by harsh speech is always our own. Satguru Kabir Saheb reveals a profound psychology: speaking with dignity and cooling warmth protects our own inner peace just as much as it heals the listener.',
    },
    step4Drishtant: {
      hi: 'जब कोई फोन पर, परिवार में या कार्यस्थल पर उत्तेजित होकर बोले, तब तुरंत उसी स्वर में उत्तर देना आग में घी डालना है। बस ३ सेकंड का मौन लें, चेहरे पर सहज शांति लाएँ और सम्मानपूर्वक शांत वाक्य बोलें—आप तुरंत अनुभव करेंगे कि सामने वाले का आवेग पिघल रहा है और आपका दिन हल्का व प्रसन्न बना हुआ है।',
      pb: 'ਜਦੋਂ ਕੋਈ ਪਰਿਵਾਰ ਜਾਂ ਕੰਮ ਤੇ ਗੁੱਸੇ ਵਿੱਚ ਬੋਲੇ, ਤਾਂ ਤੁਰੰਤ ਉਸੇ ਸੁਰ ਵਿੱਚ ਜਵਾਬ ਦੇਣਾ ਅੱਗ ਵਿੱਚ ਤੇਲ ਪਾਉਣ ਵਾਂਗ ਹੈ। ਬਸ ੩ ਸਕਿੰਟ ਰੁਕੋ, ਸਾਹ ਲਓ ਅਤੇ ਸ਼ਾਂਤ ਤੇ ਸਤਿਕਾਰ ਭਰਿਆ ਜਵਾਬ ਦਿਓ—ਤੁਸੀਂ ਆਪ ਵੇਖੋਗੇ ਕਿ ਦੂਜੇ ਦਾ ਗੁੱਸਾ ਠੰਢਾ ਪਵੇਗਾ ਅਤੇ ਤੁਹਾਡਾ ਮਨ ਹਲਕਾ ਰਹੇਗਾ।',
      en: 'When someone snaps at home, online, or at work, matching their tone pours fuel on fire. Pause three seconds, relax your jaw, and reply calmly without ego—watch how quickly tension softens while your own peace stays completely intact.',
    },
    step4MindAnalysis: {
      hi: '"आपा खोय" केवल चुप रहना या कमजोरी नहीं, बल्कि भीतर की झूठी श्रेष्ठता ("मैं बड़ा हूँ") को विसर्जित करना है। आज किस वार्तालाप में मेरी जीभ सत्य से पहले मेरे घायल अहंकार की रक्षा करने दौड़ी?',
      pb: '"ਆਪਾ ਖੋਇ" ਦਾ ਅਰਥ ਕਮਜ਼ੋਰੀ ਨਹੀਂ, ਸਗੋਂ ਅੰਦਰਲੇ ਝੂਠੇ ਮਾਣ ਨੂੰ ਛੱਡਣਾ ਹੈ। ਅੱਜ ਕਿਸ ਗੱਲਬਾਤ ਵਿੱਚ ਮੇਰੀ ਜ਼ੁਬਾਨ ਸੱਚ ਦੀ ਬਜਾਏ ਮੇਰੇ ਹੰਕਾਰ ਨੂੰ ਬਚਾਉਣ ਦੌੜੀ?',
      en: 'Letting go of "Aapa" (ego) is never weakness—it is dropping fragile self-importance. In which conversation today was I defending pride instead of preserving harmony?',
    },
    step6EsotericSymbols: {
      hi: '• "तन का आपा": देहाभिमान और तुरंत प्रतिक्रिया देने वाली अहं-वृत्ति।\n• "शीतल करे": मन की क्रोधाग्नि बुझाकर अमृत-संतुलन स्थापित करना।',
      pb: '• "ਤਨ ਕਾ ਆਪਾ": ਸਰੀਰਕ ਹੰਕਾਰ ਅਤੇ ਤੁਰੰਤ ਗੁੱਸੇ ਵਿੱਚ ਆਉਣ ਵਾਲੀ ਬਿਰਤੀ।\n• "ਸ਼ੀਤਲ ਕਰੇ": ਕ੍ਰੋਧ ਦੀ ਅੱਗ ਬੁਝਾ ਕੇ ਅੰਦਰੂਨੀ ਸ਼ਾਂਤੀ ਕਾਇਮ ਕਰਨੀ।',
      en: '• "Tan ka Aapa": Body-identified pride and defensive reactivity.\n• "Shital Kare": Quenching inner anger to restore serene clarity.',
    },
    step6TattvaGyan: {
      hi: 'तत्व सूत्र: मधुर, निरहंकार वाणी ही भीतर के संतत्व का जीवंत प्रमाण है।',
      pb: 'ਤੱਤ ਸੂਤਰ: ਨਿਮਰ ਤੇ ਸ਼ੀਤਲ ਬੋਲੀ ਹੀ ਅੰਦਰੂਨੀ ਸੰਤ-ਸੁਭਾਅ ਦਾ ਸਬੂਤ ਹੈ।',
      en: 'Essence: Gentle, ego-free speech is the clearest sign of spiritual maturity.',
    },
  },
};

function detectThemeAndSymbols(sakhi: Sakhi): {
  primaryTheme: ThemeKey;
  symbolsHi: string[];
  symbolsPb: string[];
  symbolsEn: string[];
} {
  const blob = [
    sakhi.text?.hi || '',
    sakhi.bhavarth?.hi || '',
    sakhi.categoryTitle?.hi || '',
    sakhi.category || '',
  ]
    .join(' ')
    .toLowerCase();

  let primaryTheme: ThemeKey = 'mind-control';

  if (
    sakhi.category === 'shabd-ko-ang' ||
    /शब्द को अंग|खोजी|सार शब्द|सत्य शब्द|गहि शब्द|गुरु शब्द|शबद\b/.test(blob)
  ) {
    primaryTheme = 'shabd';
  } else if (/शीतल शब्द|कुटिल|बचन|वचन|वाणी|बानी|रसना|बोल|मीठा|मधुर/.test(blob)) {
    primaryTheme = 'sweet-speech';
  } else if (/प्रीतम तुझहि|दुसमन भी तुझ|अहं|अहंकार|आपा|अभिमान|मैं|रोड़ा|बुरा जो देखन/.test(blob)) {
    primaryTheme = 'ego-inner';
  } else if (/सतगुरु|सतिगुर|गुरु|गोविन्द|गोविंद|चेला|निगुरा|शब्द की.*चुम्बक/.test(blob)) {
    primaryTheme = 'guru';
  } else if (/सुमिरन|सिमरन|सत्यनाम|सार शब्द|नाम|श्वास|स्वांस|अजपा/.test(blob)) {
    primaryTheme = 'naam';
  } else if (/कस्तूरी|घट|भीतर|सुरति|अनहद|दसम|मानसरोवर|हंस|गगन/.test(blob)) {
    primaryTheme = 'yoga-ghat';
  } else if (/माया|तृष्णा|लोभ|लालच|कंचन|दाम|ठगिनी|मोह/.test(blob)) {
    primaryTheme = 'maya';
  } else if (/माटी|कुम्हार|काया|हाड़|हड्डी|काल|मरण|मरना|बुलबुला|मानुस जनम|चेतावनी/.test(blob)) {
    primaryTheme = 'chetavani';
  } else if (/साँच|सांच|सत्य|झूठ|पाखंड|पोथी|तीरथ|कथनी|करनी/.test(blob)) {
    primaryTheme = 'satya-hypocrisy';
  } else if (/साधु|संत|सत्संग|संगति|कुसंग|चंदन|सूप/.test(blob)) {
    primaryTheme = 'satsang';
  } else if (/प्रेम|प्रीत|विरह|बिरह|भक्ति|सूरा|शीश|ढाई आखर/.test(blob)) {
    primaryTheme = 'prem-bhakti';
  } else if (/दया|करुणा|अहिंसा|परोपकार|तरुवर|सरवर|जीव/.test(blob)) {
    primaryTheme = 'compassion';
  }

  const symbolsHi: string[] = [];
  const symbolsPb: string[] = [];
  const symbolsEn: string[] = [];

  const wordsHi = sakhi.wordMeanings?.hi || [];
  const wordsPb = sakhi.wordMeanings?.pb || [];
  const wordsEn = sakhi.wordMeanings?.en || [];

  wordsHi.slice(0, 4).forEach((w) => {
    symbolsHi.push(`• ${w.word}: आध्यात्मिक दृष्टि से यह "${w.meaning}" की ओर संकेत करता है जो साधक के अंतःकरण की अवस्था को दर्शाता है।`);
  });
  wordsPb.slice(0, 4).forEach((w) => {
    symbolsPb.push(`• ${w.word}: ਰੂਹਾਨੀ ਦ੍ਰਿਸ਼ਟੀ ਤੋਂ ਇਹ "${w.meaning}" ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ ਜੋ ਸਾਧਕ ਦੀ ਅੰਦਰੂਨੀ ਅਵਸਥਾ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ।`);
  });
  wordsEn.slice(0, 4).forEach((w) => {
    symbolsEn.push(`• ${w.word}: Spiritually signifies "${w.meaning}", pointing to an inner state of consciousness within the seeker.`);
  });

  return { primaryTheme, symbolsHi, symbolsPb, symbolsEn };
}

/**
 * Generates crisp 2-3 sentence literal translation for Step 1 (सरल अर्थ)
 * cleanly separated from Step 4 Satsang and Step 6 Esoteric Symbolism.
 */
export function getStep1ConciseMeaning(sakhi: Sakhi, language: Language): string {
  const curated = CURATED_SAKHI_DEPTH[sakhi.number];
  if (curated) {
    return curated.step1Concise[language] || curated.step1Concise.hi;
  }

  const raw = (sakhi.bhavarth?.[language] || sakhi.bhavarth?.hi || '').trim();
  const clean = ensureSatguruKabirSaheb(raw);
  // Keep Step 1 crisp (max 2-3 natural sentences without sprawling commentary)
  const sentences = clean
    .split(/(?<=[।.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (sentences.length <= 3) {
    return clean;
  }
  return sentences.slice(0, 3).join(' ');
}

interface ThemeTemplates {
  whyHi: string;
  whyPb: string;
  whyEn: string;
  drishtantHi: string;
  drishtantPb: string;
  drishtantEn: string;
  mindHi: string;
  mindPb: string;
  mindEn: string;
  esotericHi: string;
  esotericPb: string;
  esotericEn: string;
  tattvaHi: string;
  tattvaPb: string;
  tattvaEn: string;
}

const THEME_DEPTH_TEMPLATES: Record<ThemeKey, ThemeTemplates> = {
  shabd: {
    whyHi: 'सतगुरु कबीर साहेब ने शब्द को अंग के अंतर्गत यह वाणी इसलिए फरमाई ताकि साधक बाहरी अक्षरों, वाद-विवाद और थोथे कर्मकांडों से ऊपर उठकर अपनी चेतना (सुरति) को शाश्वत एवं अविनाशी "सत्यनाम" सार-शब्द में स्थिर कर सके। केवल जीवित सतगुरु-शब्द ही काल के चक्र से रक्षा करता है।',
    whyPb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਸ਼ਬਦ ਕੋ ਅੰਗ ਵਿੱਚ ਇਹ ਬਾਣੀ ਇਸ ਲਈ ਫ਼ਰਮਾਈ ਤਾਂ ਜੋ ਸਾਧਕ ਬਾਹਰੀ ਅੱਖਰਾਂ, ਬਹਿਸਾਂ ਤੇ ਕਰਮਕਾਂਡਾਂ ਤੋਂ ਉੱਪਰ ਉੱਠ ਕੇ ਆਪਣੀ ਸੁਰਤ ਨੂੰ ਅਵਿਨਾਸ਼ੀ "ਸਤਯਨਾਮ" ਸਾਰ-ਸ਼ਬਦ ਵਿੱਚ ਟਿਕਾ ਸਕੇ।',
    whyEn: 'Satguru Kabir Saheb revealed this verse in Shabd Ko Ang so the seeker rises above outward letters, bookish debate, and empty ritual to anchor consciousness (Surat) firmly in the eternal, uncreated "Satyanaam" Shabd—the sole refuge from Kaal.',
    drishtantHi: 'दैनिक जीवन का दृष्टांत: जैसे किसी गहरे समुद्र या तीव्र धारा में फँसा यात्री किनारे की मज़बूत रस्सी को पकड़कर सुरक्षित पार लग जाता है, वैसे ही संसार की अनिश्चितता और भय के बीच अंतरंग "सत्यनाम" शब्द को दृढ़ता से थामने वाला साधक अडिग रहता है।',
    drishtantPb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਜਿਵੇਂ ਤੇਜ਼ ਵਹਾਅ ਵਿੱਚ ਫਸਿਆ ਮਨੁੱਖ ਮਜ਼ਬੂਤ ਰੱਸੇ ਨੂੰ ਫੜ ਕੇ ਪਾਰ ਲੱਗ ਜਾਂਦਾ ਹੈ, ਤਿਵੇਂ ਹੀ ਸੰਸਾਰ ਦੀਆਂ ਉਲਝਣਾਂ ਵਿੱਚ ਅੰਦਰੂਨੀ "ਸਤਯਨਾਮ" ਸ਼ਬਦ ਨੂੰ ਦ੍ਰਿੜ੍ਹਤਾ ਨਾਲ ਫੜਨ ਵਾਲਾ ਸਾਧਕ ਅਡੋਲ ਰਹਿੰਦਾ ਹੈ।',
    drishtantEn: 'Everyday Example: Just as a traveler caught in a swift current reaches safety by gripping a sturdy lifeline, a seeker who anchors awareness in the inner "Satyanaam" Shabd remains unshaken amidst worldly turmoil.',
    mindHi: 'मन विश्लेषण: चंचल मन केवल वर्णों, तर्कों और बाहरी कथाओं में उलझना चाहता है; सार-शब्द की साधना मन के बिखराव को समेटकर सुरति को निज-घर की ओर मोड़ती है।',
    mindPb: 'ਮਨ ਦੀ ਪਰਖ: ਚੰਚਲ ਮਨ ਬਾਹਰੀ ਦਲੀਲਾਂ ਵਿੱਚ ਉਲਝਿਆ ਰਹਿੰਦਾ ਹੈ; ਸਾਰ-ਸ਼ਬਦ ਦੀ ਸਾਧਨਾ ਮਨ ਦੇ ਭਟਕਾਅ ਨੂੰ ਸਮੇਟ ਕੇ ਸੁਰਤ ਨੂੰ ਅੰਤਰਮੁਖੀ ਕਰਦੀ ਹੈ।',
    mindEn: 'Mind Analysis: The restless intellect prefers endless debate over inward stillness; anchoring in the Living Word gathers scattered attention back to its True Home.',
    esotericHi: 'आध्यात्मिक प्रतीक: कबीर साहेब के तत्वज्ञान में "शब्द" (सार-शब्द) कोई कंठ से बोला जाने वाला वर्ण नहीं, बल्कि दसवें द्वार में निरंतर गुंजायमान होने वाला अमर, निह-अक्षर "सत्यनाम" स्पंदन है जो सुरति को काल-माया के पाश से छुड़ाता है।',
    esotericPb: 'ਰੂਹਾਨੀ ਪ੍ਰਤੀਕ: ਕਬੀਰ ਸਾਹੇਬ ਦੇ ਤੱਤ-ਗਿਆਨ ਵਿੱਚ "ਸ਼ਬਦ" (ਸਾਰ-ਸ਼ਬਦ) ਕੇਵਲ ਬੋਲਣ ਵਾਲਾ ਅੱਖਰ ਨਹੀਂ, ਸਗੋਂ ਦਸਵੇਂ ਦੁਆਰ ਵਿੱਚ ਗੂੰਜਣ ਵਾਲਾ ਅਮਰ "ਸਤਯਨਾਮ" ਨਾਦ ਹੈ ਜੋ ਸੁਰਤ ਨੂੰ ਕਾਲ ਦੇ ਜਾਲ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
    esotericEn: 'Esoteric Symbolism: In Satguru Kabir Saheb’s philosophy, "Shabd" (Saar-Shabd) is not a spoken syllable—it is the eternal, uncreated "Satyanaam" resonance vibrating within the Tenth Door that liberates Surat from Kaal.',
    tattvaHi: 'तत्व ज्ञान: जो साधक अपनी सुरति को शाश्वत "सत्यनाम" शब्द में पिरो लेता है, वह जीते-जी काल-भय से मुक्त होकर अमर पद प्राप्त करता है।',
    tattvaPb: 'ਤੱਤ-ਗਿਆਨ: ਜੋ ਸਾਧਕ ਆਪਣੀ ਸੁਰਤ ਨੂੰ ਸਦੀਵੀ "ਸਤਯਨਾਮ" ਸ਼ਬਦ ਵਿੱਚ ਟਿਕਾ ਲੈਂਦਾ ਹੈ, ਉਹ ਕਾਲ ਦੇ ਭੈਅ ਤੋਂ ਸਦਾ ਲਈ ਮੁਕਤ ਹੋ ਜਾਂਦਾ ਹੈ।',
    tattvaEn: 'Tattva Gyan: Whoever anchors Surat in the eternal "Satyanaam" Shabd transcends the fear of time and attains the imperishable state.',
  },
  'sweet-speech': {
    whyHi: 'सतगुरु कबीर साहेब ने यह वाणी इसलिए कही ताकि साधक समझ सके कि शब्दों में औषधि और अग्नि दोनों की शक्ति होती है। कठोर वचन मन और रिश्तों को जलाते हैं, जबकि शीतल वाणी चित्त को शांत कर सत्य ग्रहण करने योग्य बनाती है।',
    whyPb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਇਹ ਬਾਣੀ ਇਸ ਲਈ ਉਚਾਰੀ ਕਿਉਂਕਿ ਬੋਲਾਂ ਵਿੱਚ ਦਵਾਈ ਅਤੇ ਅੱਗ ਦੋਵਾਂ ਦੀ ਤਾਕਤ ਹੁੰਦੀ ਹੈ। ਕੌੜੇ ਬੋਲ ਮਨ ਤੇ ਰਿਸ਼ਤਿਆਂ ਨੂੰ ਸਾੜਦੇ ਹਨ, ਜਦਕਿ ਸ਼ੀਤਲ ਬੋਲੀ ਹਿਰਦੇ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦੀ ਹੈ।',
    whyEn: 'Satguru Kabir Saheb offered this teaching because words carry the power either to heal like medicine or burn like fire. Harsh speech agitates the mind, whereas gentle speech calms consciousness for spiritual awakening.',
    drishtantHi: 'दैनिक जीवन का दृष्टांत: जैसे तपती दोपहरी में प्यासे पथिक को ठंडा जल अमृत जैसा सुख देता है, वैसे ही तनाव या मतभेद के समय बोला गया एक शांत और सम्मानपूर्ण शब्द वर्षों की कड़वाहट को मिटा देता है।',
    drishtantPb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਜਿਵੇਂ ਤਪਦੀ ਦੁਪਹਿਰ ਵਿੱਚ ਪਿਆਸੇ ਰਾਹੀ ਨੂੰ ਠੰਢਾ ਜਲ ਸੁੱਖ ਦਿੰਦਾ ਹੈ, ਤਿਵੇਂ ਹੀ ਤਣਾਅ ਵੇਲੇ ਬੋਲਿਆ ਇੱਕ ਸ਼ਾਂਤ ਅਤੇ ਸਤਿਕਾਰ ਭਰਿਆ ਬੋਲ ਪੁਰਾਣੀ ਕੜਵਾਹਟ ਮਿਟਾ ਦਿੰਦਾ ਹੈ।',
    drishtantEn: 'Everyday Example: Just as cool water revives a weary traveler under scorching sun, a single calm and respectful word during an argument dissolves long-standing bitterness.',
    mindHi: 'मन एवं वाणी विश्लेषण: जिह्वा वही बोलती है जो मन में संचित होता है; वाणी को संयमित रखने का अभ्यास सीधा मन के अहंकार को निर्बल करता है।',
    mindPb: 'ਮਨ ਤੇ ਬੋਲੀ ਦੀ ਪਰਖ: ਜ਼ੁਬਾਨ ਉਹੀ ਬੋਲਦੀ ਹੈ ਜੋ ਮਨ ਵਿੱਚ ਹੁੰਦਾ ਹੈ; ਬੋਲੀ ਉੱਤੇ ਸੰਜਮ ਰੱਖਣ ਨਾਲ ਮਨ ਦਾ ਹੰਕਾਰ ਆਪੇ ਘਟਦਾ ਹੈ।',
    mindEn: 'Mind & Speech Analysis: The tongue merely echoes what fills the heart; disciplining speech immediately weakens underlying pride and anger.',
    esotericHi: 'आध्यात्मिक प्रतीक: इस वाणी में "शब्द" या "बचन" केवल उच्चारित ध्वनि नहीं, बल्कि चित्त की तरंग है। जब साधक कटु तरंगों को रोककर "शीतल शब्द" (सत्यनाम-ध्वनि) में स्थित होता है, तब अंतरंग कमल खिल उठता है।',
    esotericPb: 'ਰੂਹਾਨੀ ਪ੍ਰਤੀਕ: ਇਸ ਬਾਣੀ ਵਿੱਚ "ਸ਼ਬਦ" ਜਾਂ "ਬਚਨ" ਕੇਵਲ ਬਾਹਰੀ ਆਵਾਜ਼ ਨਹੀਂ, ਸਗੋਂ ਚਿੱਤ ਦੀ ਤਰੰਗ ਹੈ। ਕੌੜੀਆਂ ਤਰੰਗਾਂ ਰੋਕ ਕੇ "ਸ਼ੀਤਲ ਸ਼ਬਦ" (ਸਤਯਨਾਮ) ਵਿੱਚ ਟਿਕਣ ਨਾਲ ਅੰਦਰਲਾ ਪ੍ਰਕਾਸ਼ ਖਿੜਦਾ ਹੈ।',
    esotericEn: 'Esoteric Symbolism: Here "Shabd" or speech signifies not just vocal sound, but the subtle vibration of consciousness. Stilling bitter mental waves reveals the cooling inner Naam.',
    tattvaHi: 'तत्व ज्ञान: वाणी की शुद्धता ही सुरति-शब्द योग की प्रथम सीढ़ी है; बिना शीतल स्वभाव के घट में सत्य का वास नहीं होता।',
    tattvaPb: 'ਤੱਤ-ਗਿਆਨ: ਬੋਲੀ ਦੀ ਪਵਿੱਤਰਤਾ ਹੀ ਸੁਰਤ-ਸ਼ਬਦ ਯੋਗ ਦੀ ਪਹਿਲੀ ਪੌੜੀ ਹੈ; ਸ਼ੀਤਲ ਸੁਭਾਅ ਬਿਨਾਂ ਹਿਰਦੇ ਵਿੱਚ ਸੱਚ ਦਾ ਪ੍ਰਕਾਸ਼ ਨਹੀਂ ਹੁੰਦਾ।',
    tattvaEn: 'Tattva Gyan: Purity of speech is the threshold of Surat-Shabad Yoga; Truth settles only in a calm, non-reactive heart.',
  },
  'ego-inner': {
    whyHi: 'सतगुरु कबीर साहेब यह उपदेश देते हैं कि आध्यात्मिक प्रगति में सबसे बड़ी बाधा कोई बाहरी व्यक्ति नहीं, बल्कि हमारे भीतर बैठा "मैं-पन" और अभिमान है। जब तक यह अवरोध नहीं हटता, भीतर विराजमान परमात्मा का अनुभव नहीं होता।',
    whyPb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਫਰਮਾਉਂਦੇ ਹਨ ਕਿ ਰੂਹਾਨੀ ਤਰੱਕੀ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਡੀ ਰੁਕਾਵਟ ਕੋਈ ਬਾਹਰਲਾ ਨਹੀਂ, ਸਗੋਂ ਸਾਡੇ ਆਪਣੇ ਅੰਦਰ ਬੈਠਾ "ਮੈਂ-ਪੁਣਾ" ਤੇ ਹੰਕਾਰ ਹੈ।',
    whyEn: 'Satguru Kabir Saheb reminds seekers that the true obstacle to awakening is never outside us—it is inner ego and self-centered pride veiling the Divine within.',
    drishtantHi: 'दैनिक जीवन का दृष्टांत: जिस प्रकार सूर्य आकाश में चमकता हो पर हम अपनी ही आँखों के सामने हाथ रख लें तो अंधेरा दिखता है, उसी प्रकार परमात्मा घट के भीतर हैं पर "अहं" की आड़ उन्हें ढँक लेती है।',
    drishtantPb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਜਿਵੇਂ ਸੂਰਜ ਚਮਕਦਾ ਹੋਵੇ ਪਰ ਅਸੀਂ ਅੱਖਾਂ ਅੱਗੇ ਹੱਥ ਰੱਖ ਲਈਏ ਤਾਂ ਹਨੇਰਾ ਦਿਸਦਾ ਹੈ, ਤਿਵੇਂ ਹੀ ਪ੍ਰਭੂ ਅੰਦਰ ਵਸਦੇ ਹਨ ਪਰ ਹੰਕਾਰ ਦਾ ਪਰਦਾ ਉਨ੍ਹਾਂ ਨੂੰ ਢੱਕ ਲੈਂਦਾ ਹੈ।',
    drishtantEn: 'Everyday Example: Just as placing our own hand over our eyes blocks the bright sun, holding onto ego hides the Indwelling Presence that is already right inside us.',
    mindHi: 'अहंकार विश्लेषण: मन दूसरों की त्रुटियाँ तुरंत देखता है, पर अपने क्रोध, ईर्ष्या और श्रेष्ठता-बोध को छिपा लेता है—यही आंतरिक शत्रु है।',
    mindPb: 'ਹੰਕਾਰ ਦੀ ਪਰਖ: ਮਨ ਦੂਜਿਆਂ ਦੀਆਂ ਗਲਤੀਆਂ ਝੱਟ ਵੇਖਦਾ ਹੈ, ਪਰ ਆਪਣੇ ਗੁੱਸੇ ਤੇ ਈਰਖਾ ਨੂੰ ਲੁਕੋ ਲੈਂਦਾ ਹੈ—ਇਹੀ ਅੰਦਰਲਾ ਦੁਸ਼ਮਣ ਹੈ।',
    mindEn: 'Ego Analysis: The mind swiftly spots flaws in others while disguising its own pride and resentment—that self-deception is the real adversary.',
    esotericHi: 'आध्यात्मिक प्रतीक: कबीर साहेब के अनुसार "घट" एक देवालय है जहाँ दो शक्तियाँ कार्य करती हैं—ऊर्ध्वगामी सुरति (जो प्रीतम से मिलाती है) और बहिर्मुखी अहंकार/काल (जो जीव को द्वैत में फँसाता है)।',
    esotericPb: 'ਰੂਹਾਨੀ ਪ੍ਰਤੀਕ: ਕਬੀਰ ਸਾਹੇਬ ਅਨੁਸਾਰ "ਘਟ" ਇੱਕ ਮੰਦਿਰ ਹੈ ਜਿੱਥੇ ਦੋ ਸ਼ਕਤੀਆਂ ਹਨ—ਅੰਤਰਮੁਖੀ ਸੁਰਤ (ਜੋ ਪ੍ਰੀਤਮ ਨਾਲ ਮਿਲਾਉਂਦੀ ਹੈ) ਅਤੇ ਹੰਕਾਰ (ਜੋ ਜੀਵ ਨੂੰ ਭਟਕਾਉਂਦਾ ਹੈ)।',
    esotericEn: 'Esoteric Symbolism: The inner body (Ghat) is a sanctuary housing two forces: upward-turning Surat (leading to the Beloved) and outward ego/Kaal (binding the soul to duality).',
    tattvaHi: 'तत्व ज्ञान: अहंकार के विसर्जन का अर्थ स्वयं को हीन समझना नहीं, बल्कि कर्तापन त्यागकर सबमें एक ही साहेब के दर्शन करना है।',
    tattvaPb: 'ਤੱਤ-ਗਿਆਨ: ਹੰਕਾਰ ਤਿਆਗਣ ਦਾ ਅਰਥ ਆਪਣੇ ਆਪ ਨੂੰ ਨੀਵਾਂ ਸਮਝਣਾ ਨਹੀਂ, ਸਗੋਂ ਕਰਤਾ-ਭਾਵ ਛੱਡ ਕੇ ਸਭ ਵਿੱਚ ਇੱਕੋ ਸਾਹੇਬ ਨੂੰ ਵੇਖਣਾ ਹੈ।',
    tattvaEn: 'Tattva Gyan: Dissolving ego does not mean low self-worth; it means dropping selfish ownership and beholding the One Saheb in all.',
  },
  guru: {
    whyHi: 'सतगुरु कबीर साहेब ने गुरु-महिमा का वर्णन इसलिए किया ताकि साधक अंधविश्वास या भटकाव में न पड़े और समझे कि आत्म-ज्ञान बिना सतगुरु के मार्गदर्शन व सार-शब्द के पूर्ण नहीं होता।',
    whyPb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਗੁਰੂ-ਮਹਿਮਾ ਇਸ ਲਈ ਬਿਆਨ ਕੀਤੀ ਤਾਂ ਜੋ ਸਾਧਕ ਭਟਕਣਾ ਤੋਂ ਬਚੇ ਅਤੇ ਸਮਝੇ ਕਿ ਸੱਚੇ ਸਤਿਗੁਰੂ ਤੇ ਸਾਰ-ਸ਼ਬਦ ਬਿਨਾਂ ਆਤਮ-ਗਿਆਨ ਸੰਭਵ ਨਹੀਂ।',
    whyEn: 'Satguru Kabir Saheb reveals the necessity of a true Satguru so the seeker does not wander in blind guesswork, recognizing that spiritual sight opens through authentic guidance and the living Word.',
    drishtantHi: 'दैनिक जीवन का दृष्टांत: जैसे किसी अनजान नगर या घने जंगल में केवल नक्शा काफी नहीं होता, एक अनुभवी मार्गदर्शक हर मोड़ के खतरों से बचाकर सुरक्षित गंतव्य तक पहुँचा देता है—वैसे ही सतगुरु मन की भूलभुलैया से पार उतारते हैं।',
    drishtantPb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਜਿਵੇਂ ਕਿਸੇ ਅਣਜਾਣ ਜੰਗਲ ਵਿੱਚ ਇਕੱਲਾ ਨਕਸ਼ਾ ਕਾਫ਼ੀ ਨਹੀਂ ਹੁੰਦਾ, ਸਗੋਂ ਤਜਰਬੇਕਾਰ ਰਾਹ-ਦਸੇਰਾ ਹਰ ਮੋੜ ਤੋਂ ਬਚਾ ਕੇ ਮੰਜ਼ਿਲ ਤੇ ਪਹੁੰਚਾਉਂਦਾ ਹੈ—ਤਿਵੇਂ ਹੀ ਸਤਿਗੁਰੂ ਜੀਵ ਨੂੰ ਪਾਰ ਲਾਉਂਦੇ ਹਨ।',
    drishtantEn: 'Everyday Example: Just as a traveler in an uncharted forest needs an experienced guide rather than guesswork, the Satguru steers the seeker safely past the illusions of the mind.',
    mindHi: 'मन विश्लेषण: अहंकारी मन किसी के अनुशासन में नहीं झुकना चाहता; सच्ची गुरु-भक्ति इसी हठ को विनम्रता और समर्पण में बदलती है।',
    mindPb: 'ਮਨ ਦੀ ਪਰਖ: ਹੰਕਾਰੀ ਮਨ ਕਿਸੇ ਦੇ ਅਨੁਸ਼ਾਸਨ ਅੱਗੇ ਝੁਕਣਾ ਨਹੀਂ ਚਾਹੁੰਦਾ; ਸੱਚੀ ਗੁਰੂ-ਭਗਤੀ ਇਸ ਜ਼ਿੱਦ ਨੂੰ ਨਿਮਰਤਾ ਵਿੱਚ ਬਦਲਦੀ ਹੈ।',
    mindEn: 'Mind Analysis: The proud intellect resists guidance; genuine reverence for the Guru transforms stubbornness into receptive humility.',
    esotericHi: 'आध्यात्मिक प्रतीक: यहाँ "गुरु" केवल देहधारी व्यक्ति नहीं, बल्कि वह चेतन शब्द-ज्ञान और विवेक-ज्योति है जो जीव के भीतर अज्ञान रूपी अंधकार को चीरकर अविनाशी साहेब से मिलाती है।',
    esotericPb: 'ਰੂਹਾਨੀ ਪ੍ਰਤੀਕ: ਇੱਥੇ "ਗੁਰੂ" ਕੇਵਲ ਸਰੀਰ ਹੀ ਨਹੀਂ, ਸਗੋਂ ਉਹ ਚੇਤਨ ਸ਼ਬਦ-ਗਿਆਨ ਅਤੇ ਵਿਵੇਕ ਦੀ ਜੋਤ ਹੈ ਜੋ ਅੰਦਰਲੇ ਅਗਿਆਨ ਨੂੰ ਮਿਟਾ ਕੇ ਅਵਿਨਾਸ਼ੀ ਸਾਹੇਬ ਨਾਲ ਮਿਲਾਉਂਦੀ ਹੈ।',
    esotericEn: 'Esoteric Symbolism: "Satguru" signifies the luminous Word-consciousness that pierces inner ignorance and unites individual awareness with the Imperishable Lord.',
    tattvaHi: 'तत्व ज्ञान: गुरु की आज्ञा और सत्यनाम का विश्वास—ये दोनों पंख मिलें तो हंस-जीव अमरलोक की उड़ान भरता है।',
    tattvaPb: 'ਤੱਤ-ਗਿਆਨ: ਗੁਰੂ ਦਾ ਹੁਕਮ ਅਤੇ ਸਤਯਨਾਮ ਦਾ ਭਰੋਸਾ—ਇਨ੍ਹਾਂ ਦੋ ਖੰਭਾਂ ਨਾਲ ਹੀ ਹੰਸ-ਜੀਵ ਅਮਰਲੋਕ ਵੱਲ ਉਡਾਰੀ ਮਾਰਦਾ ਹੈ।',
    tattvaEn: 'Tattva Gyan: Obedience to truth and trust in Satyanaam are the two wings lifting the soul beyond delusion.',
  },
  naam: {
    whyHi: 'सतगुरु कबीर साहेब ने सत्यनाम और श्वास-सुमिरन पर बारम्बार बल इसलिए दिया क्योंकि बाहरी कर्मकांड समय के साथ छूट जाते हैं, पर श्वास के साथ जुड़ा आंतरिक नाम ही मृत्यु और माया के भय से मुक्त करता है।',
    whyPb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਸਤਯਨਾਮ ਤੇ ਸੁਆਸ-ਸਿਮਰਨ ਉੱਤੇ ਜ਼ੋਰ ਇਸ ਲਈ ਦਿੱਤਾ ਕਿਉਂਕਿ ਬਾਹਰੀ ਕਰਮਕਾਂਡ ਇੱਥੇ ਹੀ ਰਹਿ ਜਾਂਦੇ ਹਨ, ਪਰ ਸੁਆਸਾਂ ਨਾਲ ਜੁੜਿਆ ਸੱਚਾ ਨਾਮ ਹੀ ਭੈਅ ਤੋਂ ਮੁਕਤ ਕਰਦਾ ਹੈ।',
    whyEn: 'Satguru Kabir Saheb emphasizes inner remembrance of Satyanaam because outer rituals remain temporary, whereas breath-anchored awareness liberates the soul from fear and forgetfulness.',
    drishtantHi: 'दैनिक जीवन का दृष्टांत: जैसे दिनभर व्यस्त रहने पर भी हम श्वास लेना नहीं भूलते, वैसे ही कार्य करते हुए भी भीतर सत्यनाम का स्मरण चलते रहना मन को तनाव और लालच से सुरक्षित रखता है।',
    drishtantPb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਜਿਵੇਂ ਦਿਨ ਭਰ ਰੁੱਝੇ ਰਹਿਣ ਤੇ ਵੀ ਅਸੀਂ ਸਾਹ ਲੈਣਾ ਨਹੀਂ ਭੁੱਲਦੇ, ਤਿਵੇਂ ਹੀ ਕੰਮਕਾਜ ਕਰਦਿਆਂ ਅੰਦਰ ਨਾਮ ਸਿਮਰਨ ਚੱਲਦੇ ਰਹਿਣਾ ਮਨ ਨੂੰ ਤਣਾਅ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
    drishtantEn: 'Everyday Example: Just as we breathe effortlessly throughout a busy workday, subtle inner remembrance keeps the mind steady amid chaos and temptation.',
    mindHi: 'मन विश्लेषण: बिना नाम-स्मरण के मन खाली कमरे की तरह व्यर्थ चिंताओं से भर जाता है; सिमरन मन को एकाग्र आधार देता है।',
    mindPb: 'ਮਨ ਦੀ ਪਰਖ: ਸਿਮਰਨ ਤੋਂ ਬਿਨਾਂ ਮਨ ਬੇਅਰਥ ਚਿੰਤਾਵਾਂ ਨਾਲ ਭਰ ਜਾਂਦਾ ਹੈ; ਨਾਮ ਸਿਮਰਨ ਮਨ ਨੂੰ ਸਥਿਰ ਆਸਰਾ ਦਿੰਦਾ ਹੈ।',
    mindEn: 'Mind Analysis: Without an inner anchor, attention scatters into anxiety; steady Simran gathers fragmented energy into calm clarity.',
    esotericHi: 'आध्यात्मिक प्रतीक: "सार-शब्द" या "सत्यनाम" वर्णों में बंधा लौकिक मंत्र मात्र नहीं है, बल्कि वह अजपा, निह-अक्षर स्पंदन है जिसे सुरति श्वास और ध्यान के माध्यम से घट में अनुभव करती है।',
    esotericPb: 'ਰੂਹਾਨੀ ਪ੍ਰਤੀਕ: "ਸਾਰ-ਸ਼ਬਦ" ਜਾਂ "ਸਤਯਨਾਮ" ਕੇਵਲ ਅੱਖਰਾਂ ਦਾ ਜਾਪ ਨਹੀਂ, ਸਗੋਂ ਉਹ ਅਜਪਾ, ਨਿਹ-ਅੱਖਰ ਧੁਨ ਹੈ ਜਿਸ ਨੂੰ ਸੁਰਤ ਸੁਆਸ ਤੇ ਧਿਆਨ ਰਾਹੀਂ ਘਟ ਵਿੱਚ ਅਨੁਭਵ ਕਰਦੀ ਹੈ।',
    esotericEn: 'Esoteric Symbolism: "Sar-Shabd" or Satyanaam is not a mere verbal syllable—it is the uncreated (Nih-Akshar) resonance experienced within when Surat stills the breath.',
    tattvaHi: 'तत्व ज्ञान: जो नाम श्वास से सुरति को जोड़कर काल के बंधन काटे, वही सतगुरु प्रदत्त सच्चा सत्यनाम है।',
    tattvaPb: 'ਤੱਤ-ਗਿਆਨ: ਜੋ ਨਾਮ ਸੁਆਸਾਂ ਨਾਲ ਸੁਰਤ ਨੂੰ ਜੋੜ ਕੇ ਕਾਲ ਦੇ ਬੰਧਨ ਕੱਟੇ, ਉਹੀ ਸਤਿਗੁਰੂ ਦਾ ਬਖਸ਼ਿਆ ਸੱਚਾ ਸਤਯਨਾਮ ਹੈ।',
    tattvaEn: 'Tattva Gyan: The true Name is that living awareness which unites consciousness with the Eternal beyond time.',
  },
  maya: {
    whyHi: 'सतगुरु साहेब ने माया और तृष्णा के प्रति सावधान इसलिए किया ताकि साधक नश्वर धन, रूप और पद को ही जीवन का अंतिम लक्ष्य न मान बैठे और अपनी अमूल्य आत्म-चेतना को व्यर्थ न गँवाए।',
    whyPb: 'ਸਤਿਗੁਰੂ ਸਾਹੇਬ ਨੇ ਮਾਇਆ ਤੇ ਤ੍ਰਿਸ਼ਨਾ ਤੋਂ ਸੁਚੇਤ ਇਸ ਲਈ ਕੀਤਾ ਤਾਂ ਜੋ ਮਨੁੱਖ ਨਾਸ਼ਵਾਨ ਧਨ-ਦੌਲਤ ਨੂੰ ਹੀ ਜੀਵਨ ਦਾ ਅਸਲੀ ਮਕਸਦ ਨਾ ਸਮਝ ਬੈਠੇ।',
    whyEn: 'Satguru Saheb warns against Maya and restless craving so seekers do not mistake fleeting wealth or status for life’s ultimate fulfillment.',
    drishtantHi: 'दैनिक जीवन का दृष्टांत: जैसे प्यास लगने पर कोई व्यक्ति समुद्र का खारा पानी पिए तो प्यास बुझने की बजाय और बढ़ती जाती है—ठीक वैसे ही लालच और दिखावे से मिला सुख मन को और अधिक अशांत करता है।',
    drishtantPb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਜਿਵੇਂ ਪਿਆਸ ਲੱਗਣ ਤੇ ਕੋਈ ਸਮੁੰਦਰ ਦਾ ਖਾਰਾ ਪਾਣੀ ਪੀਵੇ ਤਾਂ ਪਿਆਸ ਬੁੱਝਣ ਦੀ ਥਾਂ ਹੋਰ ਵਧਦੀ ਹੈ—ਇਵੇਂ ਹੀ ਲਾਲਚ ਦਾ ਸੁੱਖ ਮਨ ਨੂੰ ਹੋਰ ਬੇਚੈਨ ਕਰਦਾ ਹੈ।',
    drishtantEn: 'Everyday Example: Drinking salty seawater only intensifies thirst; likewise, chasing endless material craving leaves the heart emptier than before.',
    mindHi: 'मन विश्लेषण: माया वस्तुओं में नहीं, हमारे भीतर छिपे "और चाहिए" के असंतोष में वास करती है; संतोष आते ही माया पराजित होती है।',
    mindPb: 'ਮਨ ਦੀ ਪਰਖ: ਮਾਇਆ ਬਾਹਰਲੀਆਂ ਚੀਜ਼ਾਂ ਵਿੱਚ ਨਹੀਂ, ਸਗੋਂ ਸਾਡੇ ਅੰਦਰਲੀ "ਹੋਰ ਚਾਹੀਦਾ" ਦੀ ਭੁੱਖ ਵਿੱਚ ਵਸਦੀ ਹੈ; ਸੰਤੋਖ ਆਉਂਦੇ ਹੀ ਮਾਇਆ ਹਾਰ ਜਾਂਦੀ ਹੈ।',
    mindEn: 'Mind Analysis: Maya is not external objects—it is the restless inner hunger for "more." The moment contentment awakens, illusion loses power.',
    esotericHi: 'आध्यात्मिक प्रतीक: कबीर दर्शन में "माया" या "ठगिनी" मन की वह मोहिनी शक्ति है जो आत्मा को उसके मूल घर (सतलोक) की स्मृति से विमुख कर पाँच विषय-भोगों में भटकाती है।',
    esotericPb: 'ਰੂਹਾਨੀ ਪ੍ਰਤੀਕ: ਕਬੀਰ ਦਰਸ਼ਨ ਵਿੱਚ "ਮਾਇਆ" ਮਨ ਦੀ ਉਹ ਮੋਹਣੀ ਸ਼ਕਤੀ ਹੈ ਜੋ ਆਤਮਾ ਨੂੰ ਆਪਣੇ ਅਸਲ ਘਰ (ਸਤਲੋਕ) ਤੋਂ ਵਿਛੋੜ ਕੇ ਪੰਜ ਵਿਸ਼ਿਆਂ ਵਿੱਚ ਭਟਕਾਉਂਦੀ ਹੈ।',
    esotericEn: 'Esoteric Symbolism: In Kabir philosophy, "Maya" denotes the deluding pull of sensory desires that makes the soul forget its immortal home.',
    tattvaHi: 'तत्व ज्ञान: संसार में रहकर भी कमल के पत्ते की तरह आसक्ति से अलिप्त रहना ही सच्चा त्याग है।',
    tattvaPb: 'ਤੱਤ-ਗਿਆਨ: ਸੰਸਾਰ ਵਿੱਚ ਰਹਿੰਦਿਆਂ ਵੀ ਕਮਲ ਦੇ ਫੁੱਲ ਵਾਂਗ ਮੋਹ ਤੋਂ ਨਿਰਲੇਪ ਰਹਿਣਾ ਹੀ ਸੱਚਾ ਤਿਆਗ ਹੈ।',
    tattvaEn: 'Tattva Gyan: Living responsibly in the world while remaining inwardly unattached, like a lotus on water, is true freedom.',
  },
  chetavani: {
    whyHi: 'सतगुरु कबीर साहेब ने समय और शरीर की नश्वरता की चेतावनी भय फैलाने के लिए नहीं, बल्कि आलस्य और घमंड तोड़कर आज ही सत्य कर्म व भक्ति में जुटने की प्रेरणा देने के लिए दी है।',
    whyPb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਸਮੇਂ ਤੇ ਸਰੀਰ ਦੀ ਨਾਸ਼ਵਾਨਤਾ ਦੀ ਚੇਤਾਵਨੀ ਡਰ ਪੈਦਾ ਕਰਨ ਲਈ ਨਹੀਂ, ਸਗੋਂ ਆਲਸ ਤੇ ਹੰਕਾਰ ਤੋੜ ਕੇ ਅੱਜ ਹੀ ਸੱਚੇ ਕਰਮ ਤੇ ਭਗਤੀ ਵਿੱਚ ਲੱਗਣ ਲਈ ਦਿੱਤੀ ਹੈ।',
    whyEn: 'Satguru Kabir Saheb reminds us of mortality not to create gloom, but to awaken urgency—breaking procrastination and pride so we live meaningfully today.',
    drishtantHi: 'दैनिक जीवन का दृष्टांत: जैसे किसी विद्यार्थी को परीक्षा की तिथि याद दिलाई जाए तो वह टालमटोल छोड़कर तैयारी में लग जाता है, वैसे ही जीवन की सीमित साँसों का बोध हमें व्यर्थ के झगड़ों से बचाकर सद्कर्म सिखाता है।',
    drishtantPb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਜਿਵੇਂ ਵਿਦਿਆਰਥੀ ਨੂੰ ਇਮਤਿਹਾਨ ਦੀ ਤਰੀਕ ਯਾਦ ਆਉਂਦੇ ਹੀ ਉਹ ਆਲਸ ਛੱਡ ਕੇ ਤਿਆਰੀ ਵਿੱਚ ਜੁੱਟ ਜਾਂਦਾ ਹੈ, ਤਿਵੇਂ ਹੀ ਸੀਮਿਤ ਸੁਆਸਾਂ ਦੀ ਸਮਝ ਸਾਨੂੰ ਸੱਚੇ ਮਾਰਗ ਤੇ ਲਾਉਂਦੀ ਹੈ।',
    drishtantEn: 'Everyday Example: Just as remembering an upcoming exam makes a student stop wasting time, recognizing life’s brevity inspires us to drop petty grudges and act wisely now.',
    mindHi: 'मन विश्लेषण: मन हमेशा "कल भजन करेंगे, कल सुधरेंगे" कहकर टालता है; चेतावनी साखी इसी "कल" के भ्रम को तोड़ती है।',
    mindPb: 'ਮਨ ਦੀ ਪਰਖ: ਮਨ ਹਮੇਸ਼ਾ "ਕੱਲ੍ਹ ਕਰਾਂਗੇ" ਕਹਿ ਕੇ ਟਾਲਦਾ ਰਹਿੰਦਾ ਹੈ; ਚੇਤਾਵਨੀ ਬਾਣੀ ਇਸੇ "ਕੱਲ੍ਹ" ਦੇ ਭਰਮ ਨੂੰ ਤੋੜਦੀ ਹੈ।',
    mindEn: 'Mind Analysis: The mind constantly postpones awakening to "tomorrow"; this warning shatters the illusion of endless delay.',
    esotericHi: 'आध्यात्मिक प्रतीक: "काया/माटी" पंचतत्त्व के नश्वर आवरण का प्रतीक है, और "काल" निरंतर क्षीण होते श्वासों का—इनके बीच अविनाशी केवल जागृत सुरति और सत्यनाम है।',
    esotericPb: 'ਰੂਹਾਨੀ ਪ੍ਰਤੀਕ: "ਕਾਇਆ/ਮਾਟੀ" ਪੰਜ ਤੱਤਾਂ ਦੇ ਨਾਸ਼ਵਾਨ ਸਰੀਰ ਦਾ ਪ੍ਰਤੀਕ ਹੈ ਅਤੇ "ਕਾਲ" ਘਟਦੇ ਸੁਆਸਾਂ ਦਾ—ਇਨ੍ਹਾਂ ਵਿਚਕਾਰ ਅਵਿਨਾਸ਼ੀ ਕੇਵਲ ਜਾਗ੍ਰਿਤ ਸੁਰਤ ਤੇ ਸਤਯਨਾਮ ਹੈ।',
    esotericEn: 'Esoteric Symbolism: "Body/Clay" symbolizes the transient five-element vessel and "Kaal" the ticking away of breaths; only awakened Surat anchored in Truth endures.',
    tattvaHi: 'तत्व ज्ञान: जो आज इसी क्षण मन के विकारों पर विजय पाकर नाम से जुड़ता है, वह जीते-जी काल से निर्भय हो जाता है।',
    tattvaPb: 'ਤੱਤ-ਗਿਆਨ: ਜੋ ਅੱਜ ਇਸੇ ਪਲ ਵਿਕਾਰਾਂ ਤੇ ਜਿੱਤ ਪਾ ਕੇ ਨਾਮ ਨਾਲ ਜੁੜਦਾ ਹੈ, ਉਹ ਜੀਂਦੇ-ਜੀਅ ਕਾਲ ਤੋਂ ਨਿਰਭੈ ਹੋ ਜਾਂਦਾ ਹੈ।',
    tattvaEn: 'Tattva Gyan: He who awakens in the present moment transcends the fear of death while still alive.',
  },
  'satya-hypocrisy': {
    whyHi: 'सतगुरु कबीर साहेब ने बाह्य आडंबर और दिखावे का खंडन इसलिए किया क्योंकि धर्म वेशभूषा, किताबी वाद-विवाद या रीति-रिवाजों में नहीं, बल्कि सच्चे आचरण और हृदय की निर्मलता में बसता है।',
    whyPb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਬਾਹਰੀ ਦਿਖਾਵੇ ਦਾ ਖੰਡਨ ਇਸ ਲਈ ਕੀਤਾ ਕਿਉਂਕਿ ਧਰਮ ਪਹਿਰਾਵੇ ਜਾਂ ਕਿਤਾਬੀ ਬਹਿਸ ਵਿੱਚ ਨਹੀਂ, ਸਗੋਂ ਸੱਚੇ ਆਚਰਨ ਅਤੇ ਦਿਲ ਦੀ ਪਵਿੱਤਰਤਾ ਵਿੱਚ ਵਸਦਾ ਹੈ।',
    whyEn: 'Satguru Kabir Saheb critiques outward show because true spirituality resides not in robes, hollow rituals, or bookish debate, but in lived honesty and a pure heart.',
    drishtantHi: 'दैनिक जीवन का दृष्टांत: जैसे किसी मिठाई की दुकान के बाहर सुंदर पोस्टर लगा हो पर भीतर मिठाई न हो तो भूख नहीं मिटती—उसी प्रकार केवल धर्म की बड़ी-बड़ी बातें करने से जीवन नहीं बदलता, आचरण में सत्य उतारना पड़ता है।',
    drishtantPb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਜਿਵੇਂ ਕਿਸੇ ਦੁਕਾਨ ਦੇ ਬਾਹਰ ਸੁੰਦਰ ਤਸਵੀਰ ਲੱਗੀ ਹੋਵੇ ਪਰ ਅੰਦਰ ਮਠਿਆਈ ਨਾ ਹੋਵੇ ਤਾਂ ਭੁੱਖ ਨਹੀਂ ਮਿਟਦੀ—ਤਿਵੇਂ ਹੀ ਕੇਵਲ ਗੱਲਾਂ ਕਰਨ ਨਾਲ ਜੀਵਨ ਨਹੀਂ ਬਦਲਦਾ, ਸੱਚ ਅਮਲ ਵਿੱਚ ਲਿਆਉਣਾ ਪੈਂਦਾ ਹੈ।',
    drishtantEn: 'Everyday Example: Reading a restaurant menu never satisfies hunger; similarly, quoting scriptures without living truthfulness and kindness leaves the soul empty.',
    mindHi: 'मन विश्लेषण: अहंकार धार्मिक दिखने में भी बड़ा सुख ढूँढ लेता है; सच्चा साधक कथनी से पहले अपनी करनी को तौलता है।',
    mindPb: 'ਮਨ ਦੀ ਪਰਖ: ਹੰਕਾਰ ਧਾਰਮਿਕ ਦਿਖਾਵੇ ਵਿੱਚ ਵੀ ਸੁੱਖ ਲੱਭ ਲੈਂਦਾ ਹੈ; ਸੱਚਾ ਸਾਧਕ ਕਹਿਣੀ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੀ ਕਰਨੀ ਨੂੰ ਪਰਖਦਾ ਹੈ।',
    mindEn: 'Mind Analysis: Ego loves appearing pious to earn applause; a genuine seeker weighs actions far above claims.',
    esotericHi: 'आध्यात्मिक प्रतीक: "साँच" (सत्य) हृदय की उस पारदर्शी अवस्था का प्रतीक है जहाँ भीतर का विचार और बाहर का व्यवहार एक हो जाएँ—क्योंकि कपट वाले घट में परमात्म-प्रकाश नहीं ठहरता।',
    esotericPb: 'ਰੂਹਾਨੀ ਪ੍ਰਤੀਕ: "ਸੱਚ" ਹਿਰਦੇ ਦੀ ਉਸ ਪਾਰਦਰਸ਼ੀ ਅਵਸਥਾ ਦਾ ਪ੍ਰਤੀਕ ਹੈ ਜਿੱਥੇ ਅੰਦਰਲਾ ਵਿਚਾਰ ਤੇ ਬਾਹਰਲਾ ਵਿਹਾਰ ਇੱਕ ਹੋ ਜਾਣ।',
    esotericEn: 'Esoteric Symbolism: "Saanch" (Truth) represents complete inner alignment where thought, speech, and deed are undivided—free from hidden deceit.',
    tattvaHi: 'तत्व ज्ञान: पाखंड से बाहर और सत्य से भीतर का द्वार खुलता है; साँचा हृदय ही साहेब का सच्चा सिंहासन है।',
    tattvaPb: 'ਤੱਤ-ਗਿਆਨ: ਪਾਖੰਡ ਛੱਡਣ ਤੇ ਸੱਚ ਅਪਣਾਉਣ ਨਾਲ ਹੀ ਅੰਦਰਲਾ ਦਰਵਾਜ਼ਾ ਖੁੱਲ੍ਹਦਾ ਹੈ; ਸੱਚਾ ਹਿਰਦਾ ਹੀ ਸਾਹੇਬ ਦਾ ਤਖ਼ਤ ਹੈ।',
    tattvaEn: 'Tattva Gyan: Dropping hypocrisy opens the inner gate; an honest heart is the true throne of the Divine.',
  },
  satsang: {
    whyHi: 'सतगुरु कबीर साहेब ने सत्संग और साधु-लक्षण का वर्णन इसलिए किया ताकि साधक जाने कि हमारी संगति ही हमारे विचारों और भविष्य का निर्माण करती है; सज्जनों का संग मन की मलिनता धो देता है।',
    whyPb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਸਤਿਸੰਗ ਤੇ ਸਾਧੂ ਦੇ ਗੁਣ ਇਸ ਲਈ ਦੱਸੇ ਤਾਂ ਜੋ ਸਾਧਕ ਸਮਝੇ ਕਿ ਸਾਡੀ ਸੰਗਤ ਹੀ ਸਾਡੇ ਵਿਚਾਰਾਂ ਅਤੇ ਜੀਵਨ ਦਾ ਨਿਰਮਾਣ ਕਰਦੀ ਹੈ।',
    whyEn: 'Satguru Kabir Saheb highlights Satsang and saintly company because the company we keep shapes our thoughts, values, and spiritual destiny.',
    drishtantHi: 'दैनिक जीवन का दृष्टांत: जैसे इत्र की दुकान पर बैठने से बिना खरीदे भी वस्त्रों में सुगंध आ जाती है और कोयले की खान में कालिख लग जाती है, वैसे ही शांत व सद्गुणी संगति हमारे क्रोध और संदेह को स्वतः कम कर देती है।',
    drishtantPb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਜਿਵੇਂ ਅਤਰ ਦੀ ਦੁਕਾਨ ਤੇ ਬੈਠਣ ਨਾਲ ਕੱਪੜਿਆਂ ਵਿੱਚ ਖੁਸ਼ਬੂ ਆ ਜਾਂਦੀ ਹੈ, ਤਿਵੇਂ ਹੀ ਸ਼ਾਂਤ ਤੇ ਗੁਣਵਾਨ ਸੰਗਤ ਸਾਡੇ ਗੁੱਸੇ ਤੇ ਸ਼ੱਕ ਨੂੰ ਆਪੇ ਘਟਾ ਦਿੰਦੀ ਹੈ।',
    drishtantEn: 'Everyday Example: Just as sitting in a perfume shop leaves fragrance on one’s clothes, spending time with calm, truthful people naturally elevates our own temperament.',
    mindHi: 'मन विश्लेषण: मन स्वभाव से ही आसपास के वातावरण का रंग पकड़ता है; इसलिए कुसंग से बचना और सूप जैसा सार-ग्राही बनना आवश्यक है।',
    mindPb: 'ਮਨ ਦੀ ਪਰਖ: ਮਨ ਸੁਭਾਅ ਤੋਂ ਹੀ ਆਲੇ-ਦੁਆਲੇ ਦਾ ਰੰਗ ਫੜਦਾ ਹੈ; ਇਸ ਲਈ ਕੁਸੰਗਤ ਤੋਂ ਬਚ ਕੇ ਚੰਗੇ ਗੁਣਾਂ ਨੂੰ ਅਪਣਾਉਣਾ ਜ਼ਰੂਰੀ ਹੈ।',
    mindEn: 'Mind Analysis: The mind absorbs whatever mental atmosphere surrounds it; discernment in association protects inner clarity.',
    esotericHi: 'आध्यात्मिक प्रतीक: कबीर वाणी में "साधु" या "संत" कोई संप्रदाय-विशेष नहीं, बल्कि वह जागृत विवेकी अवस्था है जो सूप की तरह सार (सत्यनाम) रखकर थोथा (अहं-विकार) उड़ा देती है।',
    esotericPb: 'ਰੂਹਾਨੀ ਪ੍ਰਤੀਕ: ਕਬੀਰ ਬਾਣੀ ਵਿੱਚ "ਸਾਧੂ" ਜਾਂ "ਸੰਤ" ਕੋਈ ਭੇਖ ਨਹੀਂ, ਸਗੋਂ ਉਹ ਜਾਗ੍ਰਿਤ ਵਿਵੇਕ ਹੈ ਜੋ ਛੱਜ ਵਾਂਗ ਸਾਰ (ਸਤਯਨਾਮ) ਰੱਖ ਕੇ ਥੋਥਾ (ਵਿਕਾਰ) ਉਡਾ ਦਿੰਦਾ ਹੈ।',
    esotericEn: 'Esoteric Symbolism: "Sadhu" signifies awakened discernment—like a winnowing fan that preserves nourishing grain (Truth) and discards hollow chaff (ego and gossip).',
    tattvaHi: 'तत्व ज्ञान: बाहरी सत्संग तब सार्थक होता है जब मन भीतर के सत्य-तत्त्व के संग स्थिर हो जाए।',
    tattvaPb: 'ਤੱਤ-ਗਿਆਨ: ਬਾਹਰੀ ਸਤਿਸੰਗ ਉਦੋਂ ਸਫਲ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਮਨ ਅੰਦਰਲੇ ਸੱਚ ਨਾਲ ਜੁੜ ਜਾਵੇ।',
    tattvaEn: 'Tattva Gyan: Outer Satsang bears fruit when the mind learns to abide inwardly in truth.',
  },
  'prem-bhakti': {
    whyHi: 'सतगुरु कबीर साहेब ने प्रेम और समर्पण को सर्वोपरि इसलिए बताया क्योंकि केवल रूखा तर्क या शुष्क बुद्धि परमात्मा तक नहीं पहुँचती; जब हृदय में निष्काम प्रेम और विनम्र समर्पण जागता है तभी मिलन घटित होता है।',
    whyPb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਪ੍ਰੇਮ ਤੇ ਸਮਰਪਣ ਨੂੰ ਸਰਵੋਤਮ ਇਸ ਲਈ ਦੱਸਿਆ ਕਿਉਂਕਿ ਕੇਵਲ ਸੁੱਕੇ ਤਰਕ ਨਾਲ ਪ੍ਰਭੂ ਨਹੀਂ ਮਿਲਦਾ; ਨਿਰਛਲ ਪ੍ਰੇਮ ਨਾਲ ਹੀ ਮਿਲਾਪ ਹੁੰਦਾ ਹੈ।',
    whyEn: 'Satguru Kabir Saheb elevates selfless love and surrender above dry intellectualism because reason alone cannot bridge duality—only pure devotion melts the barrier of ego.',
    drishtantHi: 'दैनिक जीवन का दृष्टांत: जैसे एक छोटा बच्चा किसी जटिल दर्शन को जाने बिना भी केवल निश्छल प्रेम से माता की गोद पा लेता है, वैसे ही अभिमान छोड़कर सरल हृदय से की गई भक्ति परमात्मा को सबसे प्रिय होती है।',
    drishtantPb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਜਿਵੇਂ ਨਿੱਕਾ ਬੱਚਾ ਬਿਨਾਂ ਕਿਸੇ ਵੱਡੇ ਤਰਕ ਦੇ ਕੇਵਲ ਨਿਸ਼ਕਾਮ ਪ੍ਰੇਮ ਨਾਲ ਮਾਂ ਦੀ ਗੋਦ ਪਾ ਲੈਂਦਾ ਹੈ, ਤਿਵੇਂ ਹੀ ਸਰਲ ਹਿਰਦੇ ਦੀ ਭਗਤੀ ਪ੍ਰਭੂ ਨੂੰ ਸਭ ਤੋਂ ਪਿਆਰੀ ਹੈ।',
    drishtantEn: 'Everyday Example: Just as a child trusts a mother’s embrace without philosophical complexity, wholehearted sincerity reaches Truth faster than prideful scholarship.',
    mindHi: 'मन विश्लेषण: सांसारिक मोह में "मेरा सुख" केंद्र में रहता है, जबकि आध्यात्मिक प्रेम में "अहंकार का समर्पण" और सबके लिए सद्भाव रहता है।',
    mindPb: 'ਮਨ ਦੀ ਪਰਖ: ਦੁਨਿਆਵੀ ਮੋਹ ਵਿੱਚ "ਮੇਰਾ ਸੁੱਖ" ਮੁੱਖ ਹੁੰਦਾ ਹੈ, ਜਦਕਿ ਰੂਹਾਨੀ ਪ੍ਰੇਮ ਵਿੱਚ ਹੰਕਾਰ ਦਾ ਤਿਆਗ ਅਤੇ ਸਭ ਦਾ ਭਲਾ ਹੁੰਦਾ ਹੈ।',
    mindEn: 'Mind Analysis: Worldly attachment demands "what do I get?", whereas spiritual love gladly surrenders ego.',
    esotericHi: 'आध्यात्मिक प्रतीक: "प्रेम गली" या "बिरह" उस आंतरिक तड़प का प्रतीक है जिसमें जीवात्मा अपने बिछड़े हुए मूल स्रोत सतपुरुष के लिए व्याकुल होकर संसार के क्षुद्र आकर्षणों से ऊपर उठती है।',
    esotericPb: 'ਰੂਹਾਨੀ ਪ੍ਰਤੀਕ: "ਪ੍ਰੇਮ ਗਲੀ" ਜਾਂ "ਬਿਰਹਾ" ਉਸ ਅੰਦਰੂਨੀ ਤੜਪ ਦਾ ਪ੍ਰਤੀਕ ਹੈ ਜਿਸ ਵਿੱਚ ਸੁਰਤ ਆਪਣੇ ਅਸਲ ਸਰੋਤ ਸਤਪੁਰੁਸ਼ ਦੇ ਮਿਲਾਪ ਲਈ ਦੁਨੀਆ ਦੇ ਛੋਟੇ ਮੋਹ ਤੋਂ ਉੱਪਰ ਉੱਠਦੀ ਹੈ।',
    esotericEn: 'Esoteric Symbolism: "Prem Gali" (lane of love) and "Birah" represent the soul’s focused longing to return from separation into unity with the Source.',
    tattvaHi: 'तत्व ज्ञान: जहाँ द्वैत-अभिमान समाप्त हो और एकरस प्रेम बहे, वहीं भक्ति की चरम सिद्धि है।',
    tattvaPb: 'ਤੱਤ-ਗਿਆਨ: ਜਿੱਥੇ ਦਵੈਤ-ਹੰਕਾਰ ਮੁੱਕ ਜਾਵੇ ਅਤੇ ਇੱਕ-ਰਸ ਪ੍ਰੇਮ ਵਹੇ, ਉੱਥੇ ਹੀ ਭਗਤੀ ਦੀ ਪੂਰਨਤਾ ਹੈ।',
    tattvaEn: 'Tattva Gyan: Where duality dissolves into effortless love, devotion reaches fulfillment.',
  },
  compassion: {
    whyHi: 'सतगुरु कबीर साहेब ने दया, अहिंसा और परोपकार को धर्म का मूल इसलिए घोषित किया क्योंकि जो हृदय किसी प्राणी की पीड़ा देखकर द्रवित नहीं होता, उसमें ईश्वर का वास कभी प्रकट नहीं हो सकता।',
    whyPb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਦਇਆ, ਅਹਿੰਸਾ ਅਤੇ ਪਰਉਪਕਾਰ ਨੂੰ ਧਰਮ ਦੀ ਜੜ੍ਹ ਇਸ ਲਈ ਦੱਸਿਆ ਕਿਉਂਕਿ ਜਿਸ ਹਿਰਦੇ ਵਿੱਚ ਜੀਵ-ਦਇਆ ਨਹੀਂ, ਉੱਥੇ ਪ੍ਰਭੂ ਦਾ ਵਾਸ ਨਹੀਂ ਹੋ ਸਕਦਾ।',
    whyEn: 'Satguru Kabir Saheb declares compassion, non-violence, and service to be the root of religion because a heart closed to others’ suffering cannot host divine truth.',
    drishtantHi: 'दैनिक जीवन का दृष्टांत: जैसे फलदार वृक्ष स्वयं धूप सहकर भी राहगीरों को छाया और मीठे फल देता है, वैसे ही सज्जन व्यक्ति अपने समय, श्रम और मीठे व्यवहार से दूसरों का बोझ हल्का करते हैं।',
    drishtantPb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਜਿਵੇਂ ਫਲਦਾਰ ਰੁੱਖ ਆਪ ਧੁੱਪ ਸਹਿ ਕੇ ਵੀ ਰਾਹੀਆਂ ਨੂੰ ਛਾਂ ਤੇ ਫਲ ਦਿੰਦਾ ਹੈ, ਤਿਵੇਂ ਹੀ ਭਲੇ ਮਨੁੱਖ ਆਪਣੇ ਸਹਿਯੋਗ ਤੇ ਮਿੱਠੇ ਵਿਹਾਰ ਨਾਲ ਦੂਜਿਆਂ ਦਾ ਦੁੱਖ ਵੰਡਾਉਂਦੇ ਹਨ।',
    drishtantEn: 'Everyday Example: Like a fruit tree that endures scorching heat yet offers shade and fruit to every passerby, a noble person eases others’ burdens without seeking applause.',
    mindHi: 'मन विश्लेषण: स्वार्थ मन को संकुचित और कठोर बनाता है; निस्वार्थ सेवा व दया हृदय को विशाल और शांत बनाती है।',
    mindPb: 'ਮਨ ਦੀ ਪਰਖ: ਸਵਾਰਥ ਮਨ ਨੂੰ ਤੰਗ ਤੇ ਕਠੋਰ ਬਣਾਉਂਦਾ ਹੈ; ਨਿਸ਼ਕਾਮ ਸੇਵਾ ਤੇ ਦਇਆ ਹਿਰਦੇ ਨੂੰ ਵਿਸ਼ਾਲ ਤੇ ਸ਼ਾਂਤ ਕਰਦੀ ਹੈ।',
    mindEn: 'Mind Analysis: Selfishness shrinks consciousness into anxiety; selfless kindness expands the heart into peace.',
    esotericHi: 'आध्यात्मिक प्रतीक: कबीर साहेब की दृष्टि में प्रत्येक जीव एक ही परमात्म-नूर का अंश है; अतः "जीव-दया" वास्तव में सर्वत्र विराजमान अपने ही प्रीतम की प्रत्यक्ष सेवा है।',
    esotericPb: 'ਰੂਹਾਨੀ ਪ੍ਰਤੀਕ: ਕਬੀਰ ਸਾਹੇਬ ਅਨੁਸਾਰ ਹਰ ਜੀਵ ਵਿੱਚ ਇੱਕੋ ਪ੍ਰਭੂ ਦੀ ਜੋਤ ਹੈ; ਇਸ ਲਈ "ਜੀਵ-ਦਇਆ" ਅਸਲ ਵਿੱਚ ਹਰ ਥਾਂ ਵਸਦੇ ਆਪਣੇ ਪ੍ਰੀਤਮ ਦੀ ਹੀ ਸੇਵਾ ਹੈ।',
    esotericEn: 'Esoteric Symbolism: Every living creature carries the same Divine Spark; therefore, universal compassion is direct worship of the Indwelling One.',
    tattvaHi: 'तत्व ज्ञान: जहाँ दया और क्षमा का वास है, वहाँ सत्य का सूर्य स्वयं चमक उठता है।',
    tattvaPb: 'ਤੱਤ-ਗਿਆਨ: ਜਿੱਥੇ ਦਇਆ ਅਤੇ ਖਿਮਾ ਦਾ ਵਾਸ ਹੈ, ਉੱਥੇ ਸੱਚ ਦਾ ਸੂਰਜ ਆਪੇ ਚਮਕ ਪੈਂਦਾ ਹੈ।',
    tattvaEn: 'Tattva Gyan: Wherever mercy and forgiveness dwell, the light of Truth shines effortlessly.',
  },
  'mind-control': {
    whyHi: 'सतगुरु कबीर साहेब ने मन की प्रवृत्तियों को समझाने वाली यह वाणी इसलिए दी क्योंकि संसार को जीतना सरल है, पर अपने ही चंचल और विकारी मन को वश में किए बिना वास्तविक शांति असंभव है।',
    whyPb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਨੇ ਮਨ ਨੂੰ ਸਮਝਾਉਣ ਵਾਲੀ ਇਹ ਬਾਣੀ ਇਸ ਲਈ ਦਿੱਤੀ ਕਿਉਂਕਿ ਦੁਨੀਆ ਨੂੰ ਜਿੱਤਣਾ ਸੌਖਾ ਹੈ, ਪਰ ਆਪਣੇ ਚੰਚਲ ਮਨ ਉੱਤੇ ਕਾਬੂ ਪਾਏ ਬਿਨਾਂ ਸੱਚੀ ਸ਼ਾਂਤੀ ਅਸੰਭਵ ਹੈ।',
    whyEn: 'Satguru Kabir Saheb gave this counsel because outer achievements cannot bring peace until the restless, reactive mind itself is understood and mastered.',
    drishtantHi: 'दैनिक जीवन का दृष्टांत: जैसे एक अनियंत्रित नाव लहरों के सहारे कहीं भी टकरा सकती है पर पतवार सँभालने पर सुरक्षित किनारे लगती है, वैसे ही जागरूक विवेक और धैर्य से संभाला गया मन जीवन को सार्थक दिशा देता है।',
    drishtantPb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਜਿਵੇਂ ਬਿਨਾਂ ਮਲਾਹ ਦੇ ਬੇੜੀ ਲਹਿਰਾਂ ਵਿੱਚ ਭਟਕਦੀ ਹੈ ਪਰ ਚੱਪੂ ਸੰਭਾਲਣ ਨਾਲ ਕਿਨਾਰੇ ਲੱਗ ਜਾਂਦੀ ਹੈ, ਤਿਵੇਂ ਹੀ ਵਿਵੇਕ ਨਾਲ ਸੰਭਾਲਿਆ ਮਨ ਜੀਵਨ ਨੂੰ ਸਹੀ ਦਿਸ਼ਾ ਦਿੰਦਾ ਹੈ।',
    drishtantEn: 'Everyday Example: An unsteered boat drifts into rocks, whereas steady hands at the rudder bring it safely home; mindful discernment guides the wandering mind toward calm.',
    mindHi: 'मन विश्लेषण: मन एक सेवक के रूप में अद्भुत है, पर स्वामी बनते ही क्रोध, भय और तुलना का जाल बुन देता है। साक्षी भाव ही इसकी लगाम है।',
    mindPb: 'ਮਨ ਦੀ ਪਰਖ: ਮਨ ਸੇਵਕ ਵਜੋਂ ਬਹੁਤ ਵਧੀਆ ਹੈ, ਪਰ ਮਾਲਕ ਬਣਦੇ ਹੀ ਗੁੱਸੇ ਤੇ ਤੁਲਨਾ ਦਾ ਜਾਲ ਬੁਣ ਦਿੰਦਾ ਹੈ। ਸਾਖੀ-ਭਾਵ ਹੀ ਇਸ ਦੀ ਲਗਾਮ ਹੈ।',
    mindEn: 'Mind Analysis: The mind makes a wonderful servant but a tyrannical master; quiet witness-awareness holds its reins.',
    esotericHi: 'आध्यात्मिक प्रतीक: इस वाणी के प्रतीकों में "मन" की बहिर्मुखी गति को समेटकर अंतरंग "सुरति" (ध्यान-चेतना) में रूपांतरित करने का योग-संकेत छिपा है।',
    esotericPb: 'ਰੂਹਾਨੀ ਪ੍ਰਤੀਕ: ਇਸ ਬਾਣੀ ਦੇ ਪ੍ਰਤੀਕਾਂ ਵਿੱਚ ਬਾਹਰ ਭਟਕਦੇ "ਮਨ" ਨੂੰ ਸਮੇਟ ਕੇ ਅੰਦਰੂਨੀ "ਸੁਰਤ" ਵਿੱਚ ਟਿਕਾਉਣ ਦਾ ਯੋਗ-ਸੰਕੇਤ ਲੁਕਿਆ ਹੈ।',
    esotericEn: 'Esoteric Symbolism: Within these symbols lies the yogic art of withdrawing scattered mental energy and gathering it into centered inner awareness (Surat).',
    tattvaHi: 'तत्व ज्ञान: मन के मरने (संकल्प-विकल्प शांत होने) पर ही आत्मा का निर्भय, सहज स्वरूप प्रकट होता है।',
    tattvaPb: 'ਤੱਤ-ਗਿਆਨ: ਮਨ ਦੇ ਸੰਕਲਪ-ਵਿਕਲਪ ਸ਼ਾਂਤ ਹੋਣ ਤੇ ਹੀ ਆਤਮਾ ਦਾ ਨਿਰਭੈ ਤੇ ਸਹਿਜ ਸਰੂਪ ਪ੍ਰਗਟ ਹੁੰਦਾ ਹੈ।',
    tattvaEn: 'Tattva Gyan: When restless mental fabrication subsides, the fearless, natural state of the soul shines forth.',
  },
  'yoga-ghat': {
    whyHi: 'सतगुरु कबीर साहेब यह गहन रहस्य इसलिए खोलते हैं ताकि साधक बाहरी स्थानों और पहाड़ों-तीर्थों में भटकना बंद करे और जाने कि समस्त आध्यात्मिक खजाना व अनहद नाद स्वयं मनुष्य के घट के भीतर है।',
    whyPb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਇਹ ਗੂੜ੍ਹ ਭੇਦ ਇਸ ਲਈ ਖੋਲ੍ਹਦੇ ਹਨ ਤਾਂ ਜੋ ਸਾਧਕ ਬਾਹਰ ਤੀਰਥਾਂ ਵਿੱਚ ਭਟਕਣਾ ਬੰਦ ਕਰਕੇ ਸਮਝੇ ਕਿ ਸਾਰਾ ਅਧਿਆਤਮਕ ਖ਼ਜ਼ਾਨਾ ਤੇ ਅਨਹਦ ਨਾਦ ਆਪਣੇ ਹੀ ਘਟ ਦੇ ਅੰਦਰ ਹੈ।',
    whyEn: 'Satguru Kabir Saheb reveals this inner mystery so seekers stop searching endlessly in external landmarks and discover the living spiritual treasure within their own being.',
    drishtantHi: 'दैनिक जीवन का दृष्टांत: जैसे किसी व्यक्ति के घर के ही आँगन में मीठे जल का स्रोत छिपा हो और वह प्यास बुझाने को मीलों भटकता रहे—वैसे ही शांति और आनंद हमारे अपने भीतर हैं, केवल भीतर उतरने का अभ्यास चाहिए।',
    drishtantPb: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਉਦਾਹਰਨ: ਜਿਵੇਂ ਕਿਸੇ ਦੇ ਆਪਣੇ ਘਰ ਵਿੱਚ ਹੀ ਮਿੱਠੇ ਪਾਣੀ ਦਾ ਸਰੋਤ ਹੋਵੇ ਪਰ ਉਹ ਪਿਆਸ ਬੁਝਾਉਣ ਲਈ ਬਾਹਰ ਭਟਕਦਾ ਫਿਰੇ—ਤਿਵੇਂ ਹੀ ਸ਼ਾਂਤੀ ਸਾਡੇ ਆਪਣੇ ਅੰਦਰ ਹੈ।',
    drishtantEn: 'Everyday Example: Like someone wandering miles for water while an untapped spring flows beneath their own courtyard, inner peace already exists within us awaiting quiet attention.',
    mindHi: 'मन विश्लेषण: इंद्रियों का स्वभाव सदा बाहर देखने का है; थोड़ी देर मौन बैठकर भीतर ध्यान टिकाना ही बहिर्मुखता को तोड़ता है।',
    mindPb: 'ਮਨ ਦੀ ਪਰਖ: ਇੰਦਰੀਆਂ ਦਾ ਸੁਭਾਅ ਸਦਾ ਬਾਹਰ ਵੇਖਣ ਦਾ ਹੈ; ਕੁਝ ਪਲ ਚੁੱਪ ਬੈਠ ਕੇ ਅੰਦਰ ਧਿਆਨ ਲਾਉਣਾ ਹੀ ਬਾਹਰਲੀ ਭਟਕਣਾ ਤੋੜਦਾ ਹੈ।',
    mindEn: 'Mind Analysis: The senses are conditioned to look outward; a few moments of silent inner stillness reverses that outward habit.',
    esotericHi: 'आध्यात्मिक प्रतीक: कबीर योग-साधना में "घट-मंदिर", "कस्तूरी", "मानसरोवर" या "अनहद" मानव देह के भीतर स्थित त्रिकुटी व दसम द्वार के सूक्ष्म चेतन केंद्र हैं, जहाँ सुरति शब्द में लीन होती है।',
    esotericPb: 'ਰੂਹਾਨੀ ਪ੍ਰਤੀਕ: ਕਬੀਰ ਯੋਗ-ਸਾਧਨਾ ਵਿੱਚ "ਘਟ-ਮੰਦਿਰ", "ਕਸਤੂਰੀ", "ਮਾਨਸਰੋਵਰ" ਜਾਂ "ਅਨਹਦ" ਮਨੁੱਖੀ ਸਰੀਰ ਦੇ ਅੰਦਰ ਤ੍ਰਿਕੁਟੀ ਤੇ ਦਸਵੇਂ ਦੁਆਰ ਦੇ ਸੂਖਮ ਕੇਂਦਰ ਹਨ, ਜਿੱਥੇ ਸੁਰਤ ਸ਼ਬਦ ਵਿੱਚ ਲੀਨ ਹੁੰਦੀ ਹੈ।',
    esotericEn: 'Esoteric Symbolism: "Ghat-Mandir," "Musk," "Mansarovar," and "Anhad" point to subtle inner centers (Trikuti and the Tenth Door) where Surat merges into the Unstruck Sound.',
    tattvaHi: 'तत्व ज्ञान: घट से बाहर सब खोज है, और घट के भीतर पहुँचकर सुरति का शब्द में विलय ही अंतिम प्राप्ति है।',
    tattvaPb: 'ਤੱਤ-ਗਿਆਨ: ਘਟ ਤੋਂ ਬਾਹਰ ਸਭ ਖੋਜ ਹੈ, ਪਰ ਘਟ ਦੇ ਅੰਦਰ ਪਹੁੰਚ ਕੇ ਸੁਰਤ ਦਾ ਸ਼ਬਦ ਵਿੱਚ ਸਮਾਉਣਾ ਹੀ ਅਸਲੀ ਪ੍ਰਾਪਤੀ ਹੈ।',
    tattvaEn: 'Tattva Gyan: Outside the self is endless seeking; within the inner sanctum lies union with the Word.',
  },
};

export interface Step4DistinctContent {
  whyTaught: string;
  satsangWithDrishtant: string;
  mindMayaAnalysis: string;
}

const CURATED_SIGNATURE_GUARD: Record<number, RegExp> = {
  1: /गुरु गोविंद|ਗੁਰੂ ਗੋਵਿੰਦ/,
  2: /पोथी पढ़ि|ਪੋਥੀ ਪੜ੍ਹ/,
  1106: /शीतल शब्द|ਪ੍ਰੀਤਮ ਤੁਝਹਿ/,
  1108: /खोजी होय|ਖੋਜੀ ਹੋਇ/,
  1115: /जंत्र मंत्र|ਜੰਤ੍ਰ ਮੰਤ੍ਰ/,
  1117: /ऐसा बोलिये|ਆਪਾ ਖੋਇ/,
};

const REAL_LIFE_SCENARIOS: Record<ThemeKey, Array<{ hi: string; pb: string; en: string }>> = {
  shabd: [
    {
      hi: 'सूचनाओं और बाहरी आवाज़ों के इस शोर-भरे दौर में मन हर दस मिनट में बिखर जाता है—कोई नई राय, कोई नया भय। इस साखी में सतगुरु कबीर साहेब हमें एक अडिग लंगर देते हैं: बाहरी विवादों से ऊर्जा समेटकर भीतर के सार-शब्द (सत्यनाम) को थाम लेना।',
      pb: 'ਅੱਜ ਦੇ ਸ਼ੋਰ-ਭਰੇ ਸਮੇਂ ਵਿੱਚ ਮਨ ਹਰ ਪਲ ਭਟਕਦਾ ਰਹਿੰਦਾ ਹੈ। ਇਸ ਸਾਖੀ ਵਿੱਚ ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਬਾਹਰੀ ਬਹਿਸਾਂ ਤੋਂ ਧਿਆਨ ਸਮੇਟ ਕੇ ਅੰਦਰੂਨੀ ਸਾਰ-ਸ਼ਬਦ ਨੂੰ ਦ੍ਰਿੜ੍ਹਤਾ ਨਾਲ ਫੜਨ ਦਾ ਬਲ ਬਖ਼ਸ਼ਦੇ ਹਨ।',
      en: 'In an age overflowing with noisy opinions and digital clutter, attention fractures every few minutes. Satguru Kabir Saheb hands you an unbreakable anchor: pull energy back from outer chatter and root yourself in the steady inward Word.',
    },
    {
      hi: 'जैसे तूफ़ानी समंदर में कागज़ की नाव नहीं, मज़बूत लंगर ही जहाज़ को बचाता है—वैसे ही जीवन की अनिश्चित परिस्थितियों में सतगुरु का सजीव शब्द ही वह आश्रय है जो कठिन निर्णय के समय भी मन को डगमगाने नहीं देता।',
      pb: 'ਜਿਵੇਂ ਤੂਫ਼ਾਨੀ ਸਮੁੰਦਰ ਵਿੱਚ ਮਜ਼ਬੂਤ ਲੰਗਰ ਹੀ ਬੇੜੀ ਨੂੰ ਬਚਾਉਂਦਾ ਹੈ, ਤਿਵੇਂ ਹੀ ਜੀਵਨ ਦੀਆਂ ਔਖੀਆਂ ਘੜੀਆਂ ਵਿੱਚ ਸਤਿਗੁਰੂ ਦਾ ਸੱਚਾ ਸ਼ਬਦ ਮਨ ਨੂੰ ਅਡੋਲ ਰੱਖਦਾ ਹੈ।',
      en: 'In stormy waters, paper boats sink while a heavy anchor holds fast. Amid uncertain finances, health, or relationships, holding the living Word steady keeps your judgment calm and fearless.',
    },
  ],
  'sweet-speech': [
    {
      hi: 'घर या दफ़्तर में तनाव के एक पल में निकला कटु वाक्य कई दिनों का स्नेह बिगाड़ देता है, जबकि कठिन क्षण में चुना गया एक धैर्यपूर्ण, सम्मानजनक उत्तर सामने वाले का क्रोध भी पिघला देता है। असली बहादुरी चिल्लाने में नहीं, स्वयं को थामने में है।',
      pb: 'ਘਰ ਜਾਂ ਕੰਮ ਤੇ ਗੁੱਸੇ ਵਿੱਚ ਨਿਕਲਿਆ ਇੱਕ ਕੌੜਾ ਬੋਲ ਕਈ ਦਿਨਾਂ ਦਾ ਪਿਆਰ ਖ਼ਰਾਬ ਕਰ ਦਿੰਦਾ ਹੈ, ਪਰ ਔਖੇ ਵੇਲੇ ਬੋਲਿਆ ਧੀਰਜ ਭਰਿਆ ਬੋਲ ਦੂਜੇ ਦਾ ਗੁੱਸਾ ਵੀ ਠੰਢਾ ਕਰ ਦਿੰਦਾ ਹੈ।',
      en: 'One sharp sentence fired in frustration can sour a relationship for weeks, whereas one composed, respectful answer under pressure disarms hostility on the spot. Real power lies in restraint, not volume.',
    },
    {
      hi: 'जब कोई आलोचना करे या गलत समझे, तो अहंकार तुरंत तीखे पलटवार की माँग करता है। उस तीन सेकंड के अंतराल में शीतल वाणी चुन लेना आपकी आंतरिक परिपक्वता और आत्म-सम्मान का सबसे बड़ा प्रमाण है।',
      pb: 'ਜਦੋਂ ਕੋਈ ਨੁਕਸ ਕੱਢੇ ਤਾਂ ਹੰਕਾਰ ਤੁਰੰਤ ਤਿੱਖਾ ਜਵਾਬ ਮੰਗਦਾ ਹੈ। ਉਨ੍ਹਾਂ ਤਿੰਨ ਸਕਿੰਟਾਂ ਵਿੱਚ ਰੁਕ ਕੇ ਸ਼ੀਤਲ ਬੋਲ ਚੁਣਨਾ ਹੀ ਅੰਦਰੂਨੀ ਪਰਿਪੱਕਤਾ ਹੈ।',
      en: 'When unfairly criticized, pride demands an instant sting back. Choosing measured, dignified warmth in that three-second gap is the unmistakable mark of inner mastery.',
    },
  ],
  'ego-inner': [
    {
      hi: 'जब कोई काम बिगड़ता है तो सबसे आसान रास्ता दूसरों को दोषी ठहराना होता है, पर उससे हमारा दुख कभी कम नहीं होता। जिस क्षण आप पूछते हैं—"इस स्थिति में मेरी अपनी कौन-सी अपेक्षा या जिद मुझे चुभ रही है?"—उसी क्षण बदलाव की कुंजी आपके हाथ आ जाती है।',
      pb: 'ਜਦੋਂ ਕੋਈ ਗੱਲ ਵਿਗੜਦੀ ਹੈ ਤਾਂ ਦੂਜਿਆਂ ਨੂੰ ਦੋਸ਼ ਦੇਣਾ ਸਭ ਤੋਂ ਸੌਖਾ ਹੁੰਦਾ ਹੈ, ਪਰ ਅਸਲ ਸੁਧਾਰ ਉਦੋਂ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਅਸੀਂ ਆਪਣੀ ਜ਼ਿੱਦ ਤੇ ਹੰਕਾਰ ਨੂੰ ਪਛਾਣ ਲੈਂਦੇ ਹਾਂ।',
      en: 'Blaming everyone else feels comforting for a minute, yet keeps us powerless. The moment you ask, "Which rigid expectation or hurt pride inside me is fueling this?"—ownership and genuine freedom return immediately.',
    },
    {
      hi: 'तुलना और श्रेष्ठता की दौड़ भीतर से इंसान को खोखला करती है। किसी से आगे दिखने की होड़ छोड़कर आज अपने कल के स्वभाव से थोड़ा अधिक विनम्र और शांत बनने पर ध्यान दीजिए—यही असली विजय है।',
      pb: 'ਦੂਜਿਆਂ ਨਾਲ ਤੁਲਨਾ ਕਰਨ ਦੀ ਦੌੜ ਮਨੁੱਖ ਨੂੰ ਅੰਦਰੋਂ ਖੋਖਲਾ ਕਰਦੀ ਹੈ। ਕਿਸੇ ਤੋਂ ਵੱਡਾ ਦਿਸਣ ਦੀ ਥਾਂ ਆਪਣੇ ਬੀਤੇ ਕੱਲ੍ਹ ਨਾਲੋਂ ਅੱਜ ਵੱਧ ਨਿਮਰ ਬਣਨਾ ਹੀ ਅਸਲੀ ਜਿੱਤ ਹੈ।',
      en: 'Constant comparison drains joy out of ordinary days. Drop the exhausting race to prove superiority; aim only to be calmer, kinder, and more honest than you were yesterday.',
    },
  ],
  guru: [
    {
      hi: 'बिना सही दिशा के परिश्रम भी थका देता है। जब हम केवल अपने मूड और मनमानी के हिसाब से चलते हैं तो बार-बार ठोकर खाते हैं; सच्चे गुरु-ज्ञान और अनुभव का आदर हमें वर्षों की भटकन से बचाकर सीधा सार्थक कर्म पर लगाता है।',
      pb: 'ਸਹੀ ਦਿਸ਼ਾ ਤੋਂ ਬਿਨਾਂ ਮਿਹਨਤ ਵੀ ਥਕਾ ਦਿੰਦੀ ਹੈ। ਜਦੋਂ ਅਸੀਂ ਕੇਵਲ ਮਨਮਰਜ਼ੀ ਪਿੱਛੇ ਭੱਜਦੇ ਹਾਂ ਤਾਂ ਵਾਰ-ਵਾਰ ਠੋਕਰ ਖਾਂਦੇ ਹਾਂ; ਸਤਿਗੁਰੂ ਦੀ ਮੱਤ ਸਾਨੂੰ ਭਟਕਣਾ ਤੋਂ ਬਚਾ ਕੇ ਸਹੀ ਰਾਹ ਪਾਉਂਦੀ ਹੈ।',
      en: 'Effort without direction only leads to exhaustion. Following impulsive moods traps us in repeated mistakes; honoring tested spiritual wisdom saves years of needless detours and focuses daily energy cleanly.',
    },
    {
      hi: 'जैसे अनुभवी कोच खिलाड़ी की छोटी-सी तकनीक सुधारकर उसका पूरा प्रदर्शन बदल देता है, वैसे ही सतगुरु की यह वाणी हमारे जीवन की एक छोटी पर निर्णायक भूल को सुधारने के लिए आई है।',
      pb: 'ਜਿਵੇਂ ਤਜਰਬੇਕਾਰ ਉਸਤਾਦ ਨਿੱਕੀ ਜਿਹੀ ਗਲਤੀ ਸੁਧਾਰ ਕੇ ਸਾਰਾ ਖੇਡ ਬਦਲ ਦਿੰਦਾ ਹੈ, ਤਿਵੇਂ ਹੀ ਸਤਿਗੁਰੂ ਦੀ ਇਹ ਸਾਖੀ ਸਾਡੇ ਵਿਹਾਰ ਦੀ ਇੱਕ ਅਹਿਮ ਕਮੀ ਨੂੰ ਸੁਧਾਰਨ ਆਈ ਹੈ।',
      en: 'Like a wise mentor adjusting one subtle flaw that transforms an entire performance, this teaching meets you today to correct one decisive blind spot with clarity and warmth.',
    },
  ],
  naam: [
    {
      hi: 'कामकाज के दबाव, डेडलाइन और जिम्मेदारियों के बीच मन मशीन की तरह भागता रहता है। काम करते-करते हर एक-दो घंटे पर बस तीस सेकंड रुककर गहरी श्वास के साथ भीतर सत्यनाम का स्मरण करना मन से घबराहट उतारकर अद्भुत ताज़गी भर देता है।',
      pb: 'ਕੰਮਕਾਜ ਤੇ ਜ਼ਿੰਮੇਵਾਰੀਆਂ ਦੇ ਦਬਾਅ ਵਿੱਚ ਮਨ ਮਸ਼ੀਨ ਵਾਂਗ ਦੌੜਦਾ ਰਹਿੰਦਾ ਹੈ। ਹਰ ਘੰਟੇ ਬਾਅਦ ਕੁਝ ਪਲ ਰੁਕ ਕੇ ਸੁਆਸਾਂ ਨਾਲ ਸਤਯਨਾਮ ਦਾ ਸਿਮਰਨ ਕਰਨਾ ਮਨ ਦੀ ਬੇਚੈਨੀ ਦੂਰ ਕਰਕੇ ਨਵੀਂ ਤਾਜ਼ਗੀ ਭਰ ਦਿੰਦਾ ਹੈ।',
      en: 'Between deadlines, commutes, and obligations, the mind races nonstop. Pausing for thirty quiet seconds every couple of hours to breathe and remember Satyanaam washes off accumulated anxiety and restores grounded focus.',
    },
    {
      hi: 'चिंता भविष्य की काल्पनिक तस्वीरों में उलझकर वर्तमान की शक्ति चूस लेती है। नाम-सुमिरन कोई अलग-थलग कर्मकांड नहीं, बल्कि बिखरी हुई ऊर्जा को इसी क्षण में वापस बुलाने का सबसे सहज विज्ञान है।',
      pb: 'ਚਿੰਤਾ ਭਵਿੱਖ ਦੇ ਡਰਾਂ ਵਿੱਚ ਉਲਝਾ ਕੇ ਅੱਜ ਦੀ ਤਾਕਤ ਖੋਹ ਲੈਂਦੀ ਹੈ। ਨਾਮ ਸਿਮਰਨ ਕੋਈ ਵੱਖਰੀ ਰਸਮ ਨਹੀਂ, ਸਗੋਂ ਖਿੰਡੇ ਹੋਏ ਮਨ ਨੂੰ ਇਸੇ ਪਲ ਸ਼ਾਂਤੀ ਵਿੱਚ ਵਾਪਸ ਬੁਲਾਉਣ ਦੀ ਸਹਿਜ ਕਲਾ ਹੈ।',
      en: 'Worry drains present strength on imaginary futures. Inner remembrance is not a remote ritual—it is the most practical way to call scattered attention home into calm confidence right now.',
    },
  ],
  maya: [
    {
      hi: 'सोशल मीडिया और दिखावे की दुनिया हमें लगातार यह महसूस कराती है कि हमारे पास कुछ कम है। सतगुरु साहेब याद दिलाते हैं कि संतोष के बिना महल भी छोटा लगता है, और विवेक होने पर साधारण जीवन भी शाही शांति से भर जाता है।',
      pb: 'ਦਿਖਾਵੇ ਦੀ ਦੁਨੀਆ ਸਾਨੂੰ ਹਮੇਸ਼ਾ ਇਹ ਅਹਿਸਾਸ ਕਰਵਾਉਂਦੀ ਹੈ ਕਿ ਸਾਡੇ ਕੋਲ ਕੁਝ ਘੱਟ ਹੈ। ਸਤਿਗੁਰੂ ਯਾਦ ਦਿਵਾਉਂਦੇ ਹਨ ਕਿ ਸੰਤੋਖ ਬਿਨਾਂ ਮਹੱਲ ਵੀ ਥੋੜ੍ਹੇ ਲੱਗਦੇ ਹਨ, ਅਤੇ ਵਿਵੇਕ ਨਾਲ ਸਾਦਾ ਜੀਵਨ ਵੀ ਸ਼ਾਹੀ ਸ਼ਾਂਤੀ ਨਾਲ ਭਰ ਜਾਂਦਾ ਹੈ।',
      en: 'Endless advertising and status competition constantly whisper that what you have is never enough. Satguru Saheb reminds you: without contentment even wealth feels poor, whereas gratitude turns an ordinary day into quiet abundance.',
    },
    {
      hi: 'तृष्णा एक ऐसा मरुस्थल है जहाँ जितना दौड़ो प्यास उतनी बढ़ती जाती है। अपनी वास्तविक आवश्यकताओं और मन की व्यर्थ लालसाओं के बीच एक स्पष्ट रेखा खींचते ही जीवन से आधा तनाव स्वतः समाप्त हो जाता है।',
      pb: 'ਤ੍ਰਿਸ਼ਨਾ ਐਸਾ ਰੇਗਿਸਤਾਨ ਹੈ ਜਿੱਥੇ ਜਿੰਨਾ ਦੌੜੋ ਪਿਆਸ ਹੋਰ ਵਧਦੀ ਹੈ। ਲੋੜ ਅਤੇ ਲਾਲਚ ਵਿਚਕਾਰ ਲਕੀਰ ਖਿੱਚਦਿਆਂ ਹੀ ਜੀਵਨ ਦਾ ਅੱਧਾ ਤਣਾਅ ਮੁੱਕ ਜਾਂਦਾ ਹੈ।',
      en: 'Craving is a desert where running faster only deepens thirst. Drawing a clean line between genuine needs and restless wants eliminates half of daily stress on the spot.',
    },
  ],
  chetavani: [
    {
      hi: 'हम बड़े बदलावों—जैसे क्रोध छोड़ना, अपनों को समय देना, या साधना शुरू करना—को हमेशा "अगले सोमवार" या "फुर्सत मिलने पर" के लिए टालते रहते हैं। यह साखी आलस्य तोड़ने वाला जीवंत अलार्म है: जो सच्चा कदम उठाना है, वह आज और इसी घड़ी से शुरू होता है।',
      pb: 'ਅਸੀਂ ਚੰਗੇ ਬਦਲਾਅ—ਜਿਵੇਂ ਗੁੱਸਾ ਛੱਡਣਾ, ਪਰਿਵਾਰ ਨੂੰ ਸਮਾਂ ਦੇਣਾ ਜਾਂ ਸਿਮਰਨ—ਹਮੇਸ਼ਾ "ਕੱਲ੍ਹ ਤੋਂ" ਉੱਤੇ ਟਾਲਦੇ ਰਹਿੰਦੇ ਹਾਂ। ਇਹ ਸਾਖੀ ਆਲਸ ਤੋੜਨ ਵਾਲਾ ਜਗਾਵਾ ਹੈ: ਸੱਚਾ ਕਦਮ ਅੱਜ ਤੇ ਇਸੇ ਪਲ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।',
      en: 'We routinely postpone what matters most—forgiving someone, dropping bad habits, sitting in stillness—until "next week." This verse sounds an urgent wake-up bell: meaningful life begins with one decisive act today, not tomorrow.',
    },
    {
      hi: 'जीवन का हर बीतता श्वास एक अनमोल सिक्का है जो दोबारा नहीं ढलता। व्यर्थ की गपशप, कड़वाहट और टालमटोल से समय बचाकर आज कोई एक ऐसा नेक और सार्थक कार्य चुनें जिस पर शाम को आपका हृदय गर्व व शांति महसूस करे।',
      pb: 'ਜ਼ਿੰਦਗੀ ਦਾ ਹਰ ਸੁਆਸ ਅਮੋਲਕ ਹੈ ਜੋ ਮੁੜ ਕੇ ਨਹੀਂ ਆਉਂਦਾ। ਵਿਅਰਥ ਝਗੜਿਆਂ ਤੇ ਆਲਸ ਤੋਂ ਸਮਾਂ ਬਚਾ ਕੇ ਅੱਜ ਕੋਈ ਅਜਿਹਾ ਨੇਕ ਕੰਮ ਕਰੋ ਜਿਸ ਨਾਲ ਸ਼ਾਮ ਨੂੰ ਦਿਲ ਵਿੱਚ ਸੱਚਾ ਸਕੂਨ ਮਿਲੇ।',
      en: 'Each breath is an irreplaceable coin you only spend once. Reclaim an hour from pointless scrolling or resentment today and invest it in something you will feel peaceful about tonight.',
    },
  ],
  'satya-hypocrisy': [
    {
      hi: 'बाहर से बहुत धार्मिक, सभ्य या आदर्शवादी दिखना आसान है, पर अकेले में बिना किसी कैमरे या प्रशंसा के अपने सिद्धांत पर टिके रहना असली चरित्र है। एक सच्चा और पारदर्शी आचरण हज़ारों दिखावटी उपदेशों से कहीं अधिक प्रभावशाली होता है।',
      pb: 'ਬਾਹਰੋਂ ਧਾਰਮਿਕ ਜਾਂ ਚੰਗਾ ਦਿਸਣਾ ਸੌਖਾ ਹੈ, ਪਰ ਇਕਾਂਤ ਵਿੱਚ ਬਿਨਾਂ ਕਿਸੇ ਵਾਹ-ਵਾਹ ਦੇ ਆਪਣੇ ਅਸੂਲਾਂ ਉੱਤੇ ਟਿਕੇ ਰਹਿਣਾ ਅਸਲੀ ਕਿਰਦਾਰ ਹੈ। ਸੱਚਾ ਆਚਰਨ ਹਜ਼ਾਰਾਂ ਦਿਖਾਵਿਆਂ ਤੋਂ ਵੱਡਾ ਹੁੰਦਾ ਹੈ।',
      en: 'Performing virtue in public is effortless; keeping your integrity when nobody is watching builds unshakeable self-respect. One transparent, honest deed carries more power than a thousand polished speeches.',
    },
    {
      hi: 'जहाँ कथनी और करनी में भेद होता है, वहाँ इंसान को हमेशा अपने झूठ की रक्षा में भयभीत रहना पड़ता है। आज जिस सच से आप जी चुरा रहे थे, उसे साहस और विनम्रता से स्वीकार करते ही भीतर अद्भुत हल्कापन महसूस होगा।',
      pb: 'ਜਿੱਥੇ ਕਹਿਣੀ ਤੇ ਕਰਨੀ ਵਿੱਚ ਫ਼ਰਕ ਹੋਵੇ, ਉੱਥੇ ਮਨ ਹਮੇਸ਼ਾ ਡਰਿਆ ਰਹਿੰਦਾ ਹੈ। ਅੱਜ ਸੱਚ ਨੂੰ ਨਿਮਰਤਾ ਨਾਲ ਅਪਣਾਉਂਦੇ ਹੀ ਅੰਦਰੋਂ ਅਜੀਬ ਹਲਕਾਪਣ ਤੇ ਦਲੇਰੀ ਆ ਜਾਵੇਗੀ।',
      en: 'Whenever speech and behavior clash, anxiety follows to hide the gap. Align one small promise you made to yourself today—honesty instantly lifts a heavy mental weight.',
    },
  ],
  satsang: [
    {
      hi: 'हम जिन पाँच लोगों, विचारों या सामग्री के साथ अपना समय बिताते हैं, अनजाने में हमारा मन उन्हीं का रंग पकड़ लेता है। निंदा, व्यंग्य और नकारात्मक माहौल से सम्मानपूर्वक दूरी बनाकर सकारात्मक व विवेकशील संगति चुनना आपकी मानसिक ऊर्जा की सबसे बड़ी रक्षा है।',
      pb: 'ਅਸੀਂ ਜਿਨ੍ਹਾਂ ਲੋਕਾਂ ਜਾਂ ਵਿਚਾਰਾਂ ਨਾਲ ਸਮਾਂ ਬਿਤਾਉਂਦੇ ਹਾਂ, ਸਾਡਾ ਮਨ ਅਣਜਾਣੇ ਵਿੱਚ ਉਹੀ ਰੰਗ ਫੜ ਲੈਂਦਾ ਹੈ। ਨਿੰਦਾ ਤੇ ਨਕਾਰਾਤਮਕ ਗੱਲਾਂ ਤੋਂ ਪਾਸੇ ਹੋ ਕੇ ਚੰਗੀ ਸੰਗਤ ਚੁਣਨਾ ਹੀ ਮਨ ਦੀ ਰੱਖਿਆ ਹੈ।',
      en: 'Your mind quietly absorbs the emotional climate of whoever and whatever you spend hours with. Stepping away from gossip and cynicism toward thoughtful, uplifting company fiercely protects your peace.',
    },
    {
      hi: 'सूप जैसे अनाज रखकर भूसा उड़ा देता है, वैसे ही किसी भी परिस्थिति या व्यक्ति से केवल अच्छाई व सीख ग्रहण करके व्यर्थ की कड़वाहट को जाने देने की कला ही सच्चा सत्संग-विवेक है।',
      pb: 'ਜਿਵੇਂ ਛੱਜ ਦਾਣੇ ਰੱਖ ਕੇ ਫੋਕ ਉਡਾ ਦਿੰਦਾ ਹੈ, ਤਿਵੇਂ ਹੀ ਹਰ ਹਾਲਾਤ ਵਿੱਚੋਂ ਚੰਗੀ ਸਿੱਖਿਆ ਲੈ ਕੇ ਕੜਵਾਹਟ ਨੂੰ ਛੱਡ ਦੇਣਾ ਹੀ ਸੱਚਾ ਸਤਿਸੰਗ-ਵਿਵੇਕ ਹੈ।',
      en: 'Like a winnowing basket keeping nourishing grain while letting chaff blow away, true discernment extracts useful lessons from every situation and refuses to hoard bitterness.',
    },
  ],
  'prem-bhakti': [
    {
      hi: 'रिश्तों में अक्सर हम प्यार के नाम पर भी शर्तें और उम्मीदें लाद देते हैं—और उम्मीद टूटते ही शिकायत शुरू हो जाती है। आज किसी एक प्रियजन या सहकर्मी के प्रति बिना किसी वापसी की चाह के थोड़ा अधिक धैर्य और स्नेह दिखाकर देखें; मन तुरंत खिल उठेगा।',
      pb: 'ਰਿਸ਼ਤਿਆਂ ਵਿੱਚ ਅਸੀਂ ਅਕਸਰ ਪਿਆਰ ਦੇ ਨਾਮ ਤੇ ਸ਼ਰਤਾਂ ਰੱਖ ਦਿੰਦੇ ਹਾਂ ਤੇ ਫਿਰ ਸ਼ਿਕਾਇਤ ਕਰਦੇ ਹਾਂ। ਅੱਜ ਬਿਨਾਂ ਕਿਸੇ ਬਦਲੇ ਦੀ ਆਸ ਦੇ ਥੋੜ੍ਹਾ ਵੱਧ ਧੀਰਜ ਤੇ ਆਪਣਾਪਣ ਦਿਖਾਓ—ਮਨ ਆਪੇ ਖਿੜ ਉੱਠੇਗਾ।',
      en: 'Even in love we often keep hidden scorecards—and resentment starts the second expectations go unmet. Offer genuine warmth and patience today without keeping score, and watch how your own heart opens.',
    },
    {
      hi: 'जहाँ केवल स्वार्थ और हिसाब चलता है, वहाँ भय व थकान जन्म लेते हैं; जहाँ समर्पण और निश्छल भाव आता है, वहाँ साधारण कार्य भी पूजा और आनंद बन जाता है।',
      pb: 'ਜਿੱਥੇ ਕੇਵਲ ਸਵਾਰਥ ਤੇ ਹਿਸਾਬ ਚੱਲਦਾ ਹੈ, ਉੱਥੇ ਥਕਾਵਟ ਤੇ ਡਰ ਰਹਿੰਦੇ ਹਨ; ਜਿੱਥੇ ਨਿਸ਼ਕਾਮ ਪਿਆਰ ਆਉਂਦਾ ਹੈ, ਉੱਥੇ ਆਮ ਕੰਮ ਵੀ ਆਨੰਦ ਬਣ ਜਾਂਦਾ ਹੈ।',
      en: 'Calculation breeds fatigue and suspicion; wholehearted sincerity turns even ordinary responsibilities into quiet joy.',
    },
  ],
  compassion: [
    {
      hi: 'दिनभर की भागदौड़ में हम अक्सर अपने आसपास काम करने वाले लोगों, बुजुर्गों या बेज़ुबान जीवों की थकान और पीड़ा को अनदेखा कर देते हैं। किसी एक प्राणी या व्यक्ति की कठिनाई हल्की करने के लिए किया गया छोटा-सा मौन सहयोग आपके पूरे दिन को धन्य कर देता है।',
      pb: 'ਦਿਨ ਭਰ ਦੀ ਭੱਜ-ਦੌੜ ਵਿੱਚ ਅਸੀਂ ਅਕਸਰ ਬਜ਼ੁਰਗਾਂ, ਮਦਦਗਾਰਾਂ ਜਾਂ ਬੇਜ਼ੁਬਾਨ ਜੀਵਾਂ ਦੀ ਤਕਲੀਫ਼ ਨੂੰ ਅਣਦੇਖਿਆ ਕਰ ਦਿੰਦੇ ਹਾਂ। ਕਿਸੇ ਇੱਕ ਦੀ ਮੁਸ਼ਕਲ ਘਟਾਉਣ ਲਈ ਕੀਤਾ ਨਿੱਕਾ ਜਿਹਾ ਨੇਕ ਕੰਮ ਸਾਰੇ ਦਿਨ ਨੂੰ ਸਫਲ ਕਰ ਦਿੰਦਾ ਹੈ।',
      en: 'In daily rush, it is easy to walk past someone quietly struggling—an exhausted coworker, elder, or voiceless creature. One discreet act of kindness today without waiting for thanks lifts both their weight and yours.',
    },
    {
      hi: 'कठोरता से क्षणिक काम तो निकल सकते हैं, पर हृदय की शांति नहीं मिलती। क्षमा और करुणा कमज़ोरी नहीं, बल्कि उस बलवान आत्मा का लक्षण हैं जो किसी का दिल दुखाए बिना भी सत्य पर अडिग रहती है।',
      pb: 'ਕਠੋਰਤਾ ਨਾਲ ਕੰਮ ਤਾਂ ਨਿਕਲ ਸਕਦੇ ਹਨ ਪਰ ਦਿਲ ਦੀ ਸ਼ਾਂਤੀ ਨਹੀਂ ਮਿਲਦੀ। ਖਿਮਾ ਤੇ ਦਇਆ ਕਮਜ਼ੋਰੀ ਨਹੀਂ, ਸਗੋਂ ਉਸ ਮਜ਼ਬੂਤ ਹਿਰਦੇ ਦੀ ਨਿਸ਼ਾਨੀ ਹਨ ਜੋ ਕਿਸੇ ਦਾ ਦਿਲ ਦੁਖਾਏ ਬਿਨਾਂ ਵੀ ਸੱਚ ਤੇ ਟਿਕਦਾ ਹੈ।',
      en: 'Harshness might force quick compliance, yet leaves emptiness behind. Forgiveness and kindness are never weakness—they are the poise of someone strong enough to stay fair without inflicting pain.',
    },
  ],
  'mind-control': [
    {
      hi: 'मन एक चंचल घोड़े की तरह है—यदि लगाम हाथ में न हो तो वह किसी भी छोटी-सी बात का पहाड़ बनाकर सारा दिन बर्बाद कर देता है। क्रोध या चिंता आते ही तुरंत निर्णय न लेकर पाँच गहरे श्वास लेना और विचारों को साक्षी होकर देखना आपको पुनः अपने मन का स्वामी बना देता है।',
      pb: 'ਮਨ ਇੱਕ ਬੇਕਾਬੂ ਘੋੜੇ ਵਾਂਗ ਹੈ—ਜੇ ਲਗਾਮ ਹੱਥ ਵਿੱਚ ਨਾ ਹੋਵੇ ਤਾਂ ਨਿੱਕੀ ਜਿਹੀ ਗੱਲ ਦਾ ਪਹਾੜ ਬਣਾ ਕੇ ਸਾਰਾ ਦਿਨ ਖ਼ਰਾਬ ਕਰ ਦਿੰਦਾ ਹੈ। ਗੁੱਸੇ ਜਾਂ ਚਿੰਤਾ ਵੇਲੇ ਤੁਰੰਤ ਫ਼ੈਸਲਾ ਨਾ ਲੈ ਕੇ ਕੁਝ ਸਾਹ ਲੈਣਾ ਤੁਹਾਨੂੰ ਫਿਰ ਮਨ ਦਾ ਮਾਲਕ ਬਣਾ ਦਿੰਦਾ ਹੈ।',
      en: 'An unchecked mind turns tiny inconveniences into full-blown storms that ruin entire days. The discipline of noticing a rising wave of irritation or panic—and letting it pass before acting—hands mastery right back to you.',
    },
    {
      hi: 'हम बाहरी परिस्थितियों को हमेशा नहीं बदल सकते, पर उन पर मन कैसे प्रतिक्रिया देगा यह चुनाव सौ प्रतिशत हमारे हाथ में है। आज पहली उत्तेजना पर न बहकर शांत विवेक से उत्तर देना ही आत्म-विजय है।',
      pb: 'ਅਸੀਂ ਬਾਹਰਲੇ ਹਾਲਾਤ ਹਮੇਸ਼ਾ ਨਹੀਂ ਬਦਲ ਸਕਦੇ, ਪਰ ਉਨ੍ਹਾਂ ਉੱਤੇ ਕਿਵੇਂ ਪ੍ਰਤੀਕਿਰਿਆ ਦੇਣੀ ਹੈ ਇਹ ਸੌ ਫ਼ੀਸਦੀ ਸਾਡੇ ਹੱਥ ਵਿੱਚ ਹੈ। ਪਹਿਲੇ ਗੁੱਸੇ ਵਿੱਚ ਨਾ ਵਹਿਣਾ ਹੀ ਅਸਲੀ ਜਿੱਤ ਹੈ।',
      en: 'We cannot script every outer event, yet how we respond belongs entirely to us. Choosing calm deliberation over knee-jerk reaction today is real victory.',
    },
  ],
  'yoga-ghat': [
    {
      hi: 'इंसान बाहर नई वस्तुओं, यात्राओं और उपलब्धियों में स्थायी सुख खोजता रहता है—पर हर चीज़ कुछ दिन बाद पुरानी पड़ जाती है। जब आप रोज़ केवल पाँच मिनट आँखें बंद कर भीतर के मौन में उतरते हैं, तो पाते हैं कि जिस सुकून की तलाश थी वह हमेशा से आपके ही घट में मौजूद था।',
      pb: 'ਮਨੁੱਖ ਬਾਹਰ ਨਵੀਆਂ ਚੀਜ਼ਾਂ ਤੇ ਸਫ਼ਰਾਂ ਵਿੱਚ ਪੱਕਾ ਸੁੱਖ ਲੱਭਦਾ ਰਹਿੰਦਾ ਹੈ, ਪਰ ਹਰ ਚੀਜ਼ ਕੁਝ ਦਿਨਾਂ ਬਾਅਦ ਪੁਰਾਣੀ ਲੱਗਦੀ ਹੈ। ਰੋਜ਼ ਪੰਜ ਮਿੰਟ ਅੰਤਰਮੁਖੀ ਹੋ ਕੇ ਬੈਠਣ ਨਾਲ ਅਹਿਸਾਸ ਹੁੰਦਾ ਹੈ ਕਿ ਅਸਲ ਖ਼ਜ਼ਾਨਾ ਤਾਂ ਆਪਣੇ ਅੰਦਰ ਹੀ ਹੈ।',
      en: 'We keep chasing the next purchase, trip, or milestone hoping it will finally settle the heart—yet the thrill always fades. Sitting silently for five inward minutes shows that the peace you sought outside was humming within you all along.',
    },
    {
      hi: 'कस्तूरी मृग की तरह हमारे भीतर ही शांति और अनहद आनंद की सुगंध भरी है। बाहर की व्यस्तता से कुछ क्षण ध्यान को समेटकर भीतर केंद्रित करना जीवन की सारी थकान हर लेता है।',
      pb: 'ਕਸਤੂਰੀ ਹਿਰਨ ਵਾਂਗ ਸਾਡੇ ਆਪਣੇ ਅੰਦਰ ਹੀ ਸ਼ਾਂਤੀ ਦੀ ਖੁਸ਼ਬੂ ਵਸੀ ਹੈ। ਬਾਹਰੀ ਦੌੜ-ਭੱਜ ਤੋਂ ਕੁਝ ਪਲ ਧਿਆਨ ਸਮੇਟ ਕੇ ਅੰਦਰ ਟਿਕਾਉਣਾ ਸਾਰੀ ਥਕਾਵਟ ਮਿਟਾ ਦਿੰਦਾ ਹੈ।',
      en: 'Like the musk-deer searching the forest for a fragrance born inside its own body, pulling attention gently inward for a few quiet minutes dissolves exhaustion from the inside out.',
    },
  ],
};

function cleanLineSnippet(raw: string): string {
  return (raw || '')
    .replace(/[।॥]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Generates Step 4 (गहरा सत्संग एवं व्यवहारिक व्याख्या) WITHOUT repeating Step 1's bhavarth
 * and completely removing static boilerplate lines across Sakhis.
 */
export function buildStep4SatsangContent(sakhi: Sakhi, language: Language): Step4DistinctContent {
  const sakhiTextHi = sakhi.text?.hi || '';
  const signatureRule = CURATED_SIGNATURE_GUARD[sakhi.number];
  const curated =
    CURATED_SAKHI_DEPTH[sakhi.number] && (!signatureRule || signatureRule.test(sakhiTextHi))
      ? CURATED_SAKHI_DEPTH[sakhi.number]
      : null;

  const practical = ensureSatguruKabirSaheb(
    (sakhi.practicalApplication?.[language] || sakhi.practicalApplication?.hi || '').trim()
  );
  const contextNote = ensureSatguruKabirSaheb(
    (sakhi.contextNote?.[language] || sakhi.contextNote?.hi || '').trim()
  );
  const contemplation = ensureSatguruKabirSaheb(
    (sakhi.contemplation?.[language] || sakhi.contemplation?.hi || '').trim()
  );

  if (curated) {
    const why = curated.step4WhyTaught[language] || curated.step4WhyTaught.hi;
    const drishtant = curated.step4Drishtant[language] || curated.step4Drishtant.hi;
    const mind = curated.step4MindAnalysis[language] || curated.step4MindAnalysis.hi;

    const actionFooter = practical
      ? language === 'pb'
        ? `\n\n• ਅੱਜ ਦਾ ਠੋਸ ਕਦਮ: ${practical}`
        : language === 'en'
        ? `\n\n• Concrete Step Today: ${practical}`
        : `\n\n• आज का ठोस संकल्प: ${practical}`
      : '';

    return {
      whyTaught: ensureSatguruKabirSaheb(why),
      satsangWithDrishtant: ensureSatguruKabirSaheb(`${drishtant}${actionFooter}`),
      mindMayaAnalysis: ensureSatguruKabirSaheb(mind),
    };
  }

  const { primaryTheme } = detectThemeAndSymbols(sakhi);
  const tpl = THEME_DEPTH_TEMPLATES[primaryTheme];
  const words = (sakhi.wordMeanings?.[language] || sakhi.wordMeanings?.hi || []).filter(
    (w) => w?.word && w?.meaning && w.meaning.trim().length > 2
  );
  const w0 = words[0];
  const w1 = words[1];
  const rawText = (sakhi.text?.[language] || sakhi.text?.hi || '').trim();
  const lines = rawText
    .split('\n')
    .map((l) => cleanLineSnippet(l))
    .filter(Boolean);
  const line1 = lines[0] || '';
  const line2 = lines[1] || '';
  const categoryTitle = sakhi.categoryTitle?.[language] || sakhi.categoryTitle?.hi || '';
  const angProfile = getAngSpiritualProfile(sakhi, language);
  const seed = Math.abs((Number(sakhi.number) || 1) * 7 + line1.length);

  // BLOCK 1: 💎 वास्तविक एवं गूढ़ भावार्थ (Verse-specific essence & root truth)
  const wordLens =
    w0 && w1
      ? language === 'pb'
        ? `"${w0.word}" (${w0.meaning}) ਅਤੇ "${w1.word}" (${w1.meaning}) ਦਾ ਆਪਸੀ ਸੰਬੰਧ ਸਪੱਸ਼ਟ ਕਰਦਾ ਹੈ`
        : language === 'en'
        ? `the interplay between "${w0.word}" (${w0.meaning}) and "${w1.word}" (${w1.meaning}) reveals`
        : `"${w0.word}" (${w0.meaning}) और "${w1.word}" (${w1.meaning}) के गहरे अंतर्संबंध से यह सत्य खुलता है`
      : w0
      ? language === 'pb'
        ? `"${w0.word}" (${w0.meaning}) ਦਾ ਸੰਕੇਤ ਸਪੱਸ਼ਟ ਕਰਦਾ ਹੈ`
        : language === 'en'
        ? `the focal image "${w0.word}" (${w0.meaning}) reveals`
        : `"${w0.word}" (${w0.meaning}) का केंद्र-बिंदु स्पष्ट करता है`
      : language === 'pb'
      ? `ਇਸ ਪਦ ਦਾ ਗੂੜ੍ਹ ਸੰਕੇਤ ਦੱਸਦਾ ਹੈ`
      : language === 'en'
      ? `this couplet’s inner arc reveals`
      : `इस दोहे की दो-पंक्ति संरचना का गूढ़ संकेत स्पष्ट करता है`;

  const coupletArc =
    line1 && line2
      ? language === 'pb'
        ? `ਪਹਿਲੀ ਤੁਕ ("${line1}") ਮਨੁੱਖੀ ਭਰਮ ਜਾਂ ਅਸਲ ਹਕੀਕਤ ਦਾ ਆਧਾਰ ਰੱਖਦੀ ਹੈ, ਅਤੇ ਦੂਜੀ ਤੁਕ ("${line2}") ਤੁਰੰਤ ਨਤੀਜਾ ਦਿਖਾ ਕੇ ${wordLens} ਕਿ ${angProfile.angFocus}।`
        : language === 'en'
        ? `The opening line ("${line1}") exposes the turning point of human attention, while the second line ("${line2}") drives home its real consequence—showing through ${wordLens} how ${angProfile.angFocus.toLowerCase()}.`
        : `प्रथम पंक्ति ("${line1}") जीवन की वास्तविक स्थिति या भ्रम को सामने रखती है, और दूसरी पंक्ति ("${line2}") उसका निर्णायक परिणाम खोलती है—यहाँ ${wordLens} कि वास्तव में ${angProfile.angFocus} ही इस वाणी का केंद्रीय मर्म है।`
      : (language === 'pb' ? tpl.esotericPb : language === 'en' ? tpl.esotericEn : tpl.esotericHi);

  const depthIntroVariants =
    language === 'pb'
      ? [
          `'${categoryTitle}' ਦੀ ਸਾਖੀ #${sakhi.number} ਕੇਵਲ ਉਪਦੇਸ਼ ਨਹੀਂ, ਸਗੋਂ ਅੰਦਰੂਨੀ ਚੇਤਨਾ ਦਾ ਐਕਸ-ਰੇ ਹੈ।`,
          `ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਇਸ ਸਾਖੀ (#${sakhi.number}) ਰਾਹੀਂ ਬਾਹਰੀ ਦਿਖਾਵੇ ਤੋਂ ਪਰ੍ਹਾਂ ਅਸਲੀ ਜ਼ਿੰਦਗੀ ਦੀ ਸੱਚਾਈ ਦਿਖਾਉਂਦੇ ਹਨ।`,
          `'${categoryTitle}' ਦੇ ਪ੍ਰਸੰਗ ਵਿੱਚ ਸਾਖੀ #${sakhi.number} ਸਿੱਧਾ ਮਨੁੱਖ ਦੇ ਅੰਦਰੂਨੀ ਵਹਿਮ ਤੇ ਚੋਟ ਕਰਦੀ ਹੈ।`,
        ]
      : language === 'en'
      ? [
          `Sakhi #${sakhi.number} in '${categoryTitle}' acts as a mirror for awareness rather than mere moral advice.`,
          `Through verse #${sakhi.number}, Satguru Kabir Saheb bypasses surface etiquette to address the core driver of human peace.`,
          `Within '${categoryTitle}', couplet #${sakhi.number} speaks directly to how daily choices shape inner freedom.`,
        ]
      : [
          `'${categoryTitle}' की साखी #${sakhi.number} केवल नैतिक उपदेश नहीं, बल्कि मानवीय चेतना का सीधा एक्स-रे है।`,
          `सतगुरु कबीर साहेब इस पावन दोहे (#${sakhi.number}) में सतही बातों से ऊपर उठकर सुख-दुख के असली मूल पर प्रहार करते हैं।`,
          `'${categoryTitle}' के इस सूत्र (#${sakhi.number}) में बाहरी परिस्थितियों से अधिक हमारी आंतरिक दृष्टि का रहस्य छिपा है।`,
        ];

  const contextBridge = contextNote ? `\n\n${contextNote}` : '';
  const esotericEssence = language === 'pb' ? tpl.esotericPb : language === 'en' ? tpl.esotericEn : tpl.esotericHi;
  const whyTaught = `${depthIntroVariants[seed % depthIntroVariants.length]} ${coupletArc}${contextBridge || `\n\n${esotericEssence}`}`;

  // BLOCK 2: 🔥 जीवन में उतारने योग्य प्रेरणा (Rotated realistic modern scenario + actionable step)
  const scenarioPool = REAL_LIFE_SCENARIOS[primaryTheme] || REAL_LIFE_SCENARIOS['mind-control'];
  const pickedScenario = scenarioPool[seed % scenarioPool.length][language] || scenarioPool[0].hi;
  const verseActionAnchor = practical || angProfile.practiceDirective;
  const satsangWithDrishtant =
    language === 'pb'
      ? `${pickedScenario}\n\n• ਜੀਵਨ ਵਿੱਚ ਉਤਾਰਨ ਵਾਲਾ ਅਮਲ: ${verseActionAnchor}`
      : language === 'en'
      ? `${pickedScenario}\n\n• Actionable Step Today: ${verseActionAnchor}`
      : `${pickedScenario}\n\n• जीवन में उतारने योग्य संकल्प: ${verseActionAnchor}`;

  // BLOCK 3: 🧭 आत्म-मंथन (Piercing psychological reflection + self-inquiry question)
  const tplMind = language === 'pb' ? tpl.mindPb : language === 'en' ? tpl.mindEn : tpl.mindHi;
  const inquiryQuestion = contemplation || angProfile.reflectionLens;
  const focusWord = w1?.word || w0?.word;
  const mindBridge = focusWord
    ? language === 'pb'
      ? `("${focusWord}" ਦੀ ਰੋਸ਼ਨੀ ਵਿੱਚ) ${tplMind}`
      : language === 'en'
      ? `(Reflecting on "${focusWord}") ${tplMind}`
      : `("${focusWord}" के संदर्भ में) ${tplMind}`
    : tplMind;

  const reflectionPromptLabel =
    language === 'pb' ? 'स्वै-ਪੜਚੋਲ ਪ੍ਰਸ਼ਨ' : language === 'en' ? 'Personal Reflection Question' : 'स्व-परीक्षण प्रश्न';
  const mindMayaAnalysis = `${mindBridge}\n\n• ${reflectionPromptLabel}: ${inquiryQuestion}`;

  return {
    whyTaught: ensureSatguruKabirSaheb(whyTaught),
    satsangWithDrishtant: ensureSatguruKabirSaheb(satsangWithDrishtant),
    mindMayaAnalysis: ensureSatguruKabirSaheb(mindMayaAnalysis),
  };
}

/**
 * Generates Step 6 (आध्यात्मिक रहस्य एवं तत्व ज्ञान) with inner esoteric/yogic meaning
 * of the couplet's symbols — NEVER repeating Step 1's bhavarth.
 */
export function buildStep6EsotericContent(sakhi: Sakhi, language: Language): string {
  const curated = CURATED_SAKHI_DEPTH[sakhi.number];
  if (curated) {
    const syms = curated.step6EsotericSymbols[language] || curated.step6EsotericSymbols.hi;
    const tattva = curated.step6TattvaGyan[language] || curated.step6TattvaGyan.hi;
    const header =
      language === 'pb'
        ? `🔑 ਅੰਦਰੂਨੀ ਪ੍ਰਤੀਕਾਂ ਦਾ ਗੂੜ੍ਹ ਭੇਦ (ਸਾਖੀ #${sakhi.number}):`
        : language === 'en'
        ? `🔑 Inner Esoteric Symbolism (Sakhi #${sakhi.number}):`
        : `🔑 प्रतीकों का सूक्ष्म एवं योगिक रहस्य (साखी #${sakhi.number}):`;
    return ensureSatguruKabirSaheb(`${header}\n\n${syms}\n\n✨ ${tattva}`);
  }

  const { primaryTheme, symbolsHi, symbolsPb, symbolsEn } = detectThemeAndSymbols(sakhi);
  const tpl = THEME_DEPTH_TEMPLATES[primaryTheme];

  const esotericBlock =
    language === 'pb' ? tpl.esotericPb : language === 'en' ? tpl.esotericEn : tpl.esotericHi;
  const tattvaBlock =
    language === 'pb' ? tpl.tattvaPb : language === 'en' ? tpl.tattvaEn : tpl.tattvaHi;
  const symbolLines =
    language === 'pb'
      ? symbolsPb
      : language === 'en'
      ? symbolsEn
      : symbolsHi;

  const header =
    language === 'pb'
      ? `🔑 ਅੰਦਰੂਨੀ ਪ੍ਰਤੀਕ ਤੇ ਤੱਤ-ਗਿਆਨ (ਸਾਖੀ #${sakhi.number}):`
      : language === 'en'
      ? `🔑 Esoteric & Yogic Symbolism (Sakhi #${sakhi.number}):`
      : `🔑 आध्यात्मिक रहस्य एवं तत्व-ज्ञान विश्लेषण (साखी #${sakhi.number}):`;

  const symbolHeading =
    language === 'pb'
      ? '\n\n🧩 ਇਸ ਸਾਖੀ ਦੇ ਪ੍ਰਮੁੱਖ ਸ਼ਬਦ-ਸੰਕੇਤ:'
      : language === 'en'
      ? '\n\n🧩 Key Inner Symbols in This Verse:'
      : '\n\n🧩 इस साखी के प्रमुख प्रतीक-संकेत:';

  const symbolSection = symbolLines.length > 0 ? `${symbolHeading}\n${symbolLines.join('\n')}` : '';

  const tattvaLabel =
    language === 'pb' ? '✨ ਤੱਤ-ਸਾਰ:' : language === 'en' ? '✨ Core Tattva Gyan:' : '✨ तत्व-ज्ञान सार:';

  return ensureSatguruKabirSaheb(
    `${header}\n\n${esotericBlock}${symbolSection}\n\n${tattvaLabel} ${tattvaBlock}`
  );
}

/**
 * Derives a distinct spiritual essence for Granth Library verses when a dataset has
 * copied bhavarth verbatim into spiritualEssence.
 */
export function deriveDistinctSpiritualEssence(
  verseTextHi: string,
  bhavarthHi: string,
  existingEssence: string | undefined,
  language: Language
): string {
  const normalizedBhavarth = (bhavarthHi || '').trim();
  const normalizedExisting = (existingEssence || '').trim();
  if (normalizedExisting && normalizedExisting !== normalizedBhavarth) {
    return language === 'pb'
      ? hindiToPunjabiWordConverter(normalizedExisting)
      : ensureSatguruKabirSaheb(normalizedExisting);
  }

  const pseudoSakhi = {
    number: 0,
    text: { hi: verseTextHi, pb: '', en: '' },
    bhavarth: { hi: normalizedBhavarth, pb: '', en: '' },
    categoryTitle: { hi: '', pb: '', en: '' },
    category: '',
    wordMeanings: { hi: [], pb: [], en: [] },
  } as unknown as Sakhi;

  const { primaryTheme } = detectThemeAndSymbols(pseudoSakhi);
  const tpl = THEME_DEPTH_TEMPLATES[primaryTheme];

  if (language === 'pb') {
    return ensureSatguruKabirSaheb(`${tpl.esotericPb} ${tpl.tattvaPb}`);
  }
  if (language === 'en') {
    return ensureSatguruKabirSaheb(`${tpl.esotericEn} ${tpl.tattvaEn}`);
  }
  return ensureSatguruKabirSaheb(`${tpl.esotericHi} ${tpl.tattvaHi}`);
}

export interface AngSpiritualProfile {
  themeKey: ThemeKey;
  angTitle: string;
  angFocus: string;
  practiceDirective: string;
  meditationAnchor: string;
  reflectionLens: string;
  blessingPhrase: string;
}

const ANG_PROFILES: Record<
  ThemeKey,
  Record<
    Language,
    Omit<AngSpiritualProfile, 'themeKey' | 'angTitle'>
  >
> = {
  shabd: {
    hi: {
      angFocus: 'शाश्वत, निह-अक्षर "सत्यनाम" सार-शब्द में सुरति को दृढ़ता से स्थिर करना और काल-भ्रम से रक्षा पाना',
      practiceDirective: 'बाहरी वाद-विवाद व कर्मकांडों से ध्यान हटाकर आज प्रत्येक श्वास में सतगुरु-प्रदत्त "सत्यनाम" शब्द का अंतरंग आश्रय ग्रहण करें।',
      meditationAnchor: 'दसवें द्वार में निरंतर गूँजते अनादि "सत्यनाम" सार-शब्द में अपनी सुरति को एकाग्र कर अडिग विश्राम करें',
      reflectionLens: 'क्या मेरी चेतना बाहरी शब्दों व तर्कों में भटक रही है, या वह शाश्वत "सत्यनाम" शब्द में दृढ़ता से टिकी है?',
      blessingPhrase: 'सतगुरु कबीर साहेब की कृपा से आपकी सुरति शाश्वत "सत्यनाम" शब्द में अडिग स्थित हो और काल-भय से सदा सुरक्षित रहे।',
    },
    pb: {
      angFocus: 'ਅਵਿਨਾਸ਼ੀ "ਸਤਯਨਾਮ" ਸਾਰ-ਸ਼ਬਦ ਵਿੱਚ ਸੁਰਤ ਨੂੰ ਦ੍ਰਿੜ੍ਹਤਾ ਨਾਲ ਟਿਕਾਉਣਾ ਅਤੇ ਕਾਲ ਦੇ ਭੈਅ ਤੋਂ ਬਚਣਾ',
      practiceDirective: 'ਬਾਹਰੀ ਬਹਿਸਾਂ ਤੇ ਦਿਖਾਵੇ ਤੋਂ ਹਟ ਕੇ ਅੱਜ ਹਰ ਸੁਆਸ ਵਿੱਚ ਸਤਿਗੁਰੂ ਦੇ "ਸਤਯਨਾਮ" ਸ਼ਬਦ ਦਾ ਸਹਾਰਾ ਲਓ।',
      meditationAnchor: 'ਅੰਦਰੂਨੀ ਅਨਾਦੀ "ਸਤਯਨਾਮ" ਸ਼ਬਦ-ਧੁਨ ਵਿੱਚ ਆਪਣੀ ਸੁਰਤ ਨੂੰ ਅਡੋਲ ਟਿਕਾ ਕੇ ਸ਼ਾਂਤੀ ਦਾ ਅਨੁਭਵ ਕਰੋ',
      reflectionLens: 'ਕੀ ਮੇਰੀ ਸੁਰਤ ਬਾਹਰੀ ਗੱਲਾਂ ਵਿੱਚ ਭਟਕ ਰਹੀ ਹੈ, ਜਾਂ ਸਦੀਵੀ "ਸਤਯਨਾਮ" ਸ਼ਬਦ ਵਿੱਚ ਦ੍ਰਿੜ੍ਹਤਾ ਨਾਲ ਜੁੜੀ ਹੋਈ ਹੈ?',
      blessingPhrase: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀ ਕਿਰਪਾ ਨਾਲ ਤੁਹਾਡੀ ਸੁਰਤ ਅਮਰ "ਸਤਯਨਾਮ" ਸ਼ਬਦ ਵਿੱਚ ਅਡਿੱਗ ਟਿਕੇ।',
    },
    en: {
      angFocus: 'Anchoring consciousness (Surat) firmly in the eternal, uncreated "Satyanaam" Shabd beyond rituals and Kaal',
      practiceDirective: 'Step back from outer arguments and rituals today, anchoring your attention steadily in the living Satyanaam Shabd.',
      meditationAnchor: 'Gather scattered thoughts inward and rest Surat steadily in the unbroken resonance of Satyanaam Shabd',
      reflectionLens: 'Is my awareness drifting in outer mental chatter, or is it anchored in the eternal Satyanaam Shabd?',
      blessingPhrase: 'May Satguru Kabir Saheb anchor your awareness eternally in the living Satyanaam Shabd, safe beyond fear and illusion.',
    },
  },
  'sweet-speech': {
    hi: {
      angFocus: 'वाणी में शीतलता, विनम्रता और अहंकार-त्याग द्वारा भीतर बसे प्रीतम का सम्मान करना',
      practiceDirective: 'प्रतिक्रिया देने से पहले तीन श्वास रुकें और कठिन परिस्थिति में भी केवल शीतल व सम्मानजनक शब्द बोलें।',
      meditationAnchor: 'हृदय-आकाश में शीतल शब्द की अमृत-तरंगों को अनुभव करते हुए भीतर के कटु अहं को शांत करें',
      reflectionLens: 'क्या आज मेरी वाणी ने किसी के मन को शीतलता पहुँचाई या मेरे अहंकार ने कठोर शब्द निकाले?',
      blessingPhrase: 'सतगुरु कबीर साहेब की कृपा से आपकी वाणी में शीतल अमृत और हृदय में निरहंकार प्रेम सदैव प्रवाहित रहे।',
    },
    pb: {
      angFocus: 'ਬੋਲੀ ਵਿੱਚ ਸ਼ੀਤਲਤਾ, ਨਿਮਰਤਾ ਅਤੇ ਹੰਕਾਰ-ਤਿਆਗ ਰਾਹੀਂ ਅੰਦਰਲੇ ਪ੍ਰੀਤਮ ਦੀ ਕਦਰ ਕਰਨੀ',
      practiceDirective: 'ਬੋਲਣ ਤੋਂ ਪਹਿਲਾਂ ਰੁਕ ਕੇ ਸੋਚੋ ਅਤੇ ਔਖੇ ਵੇਲੇ ਵੀ ਕੇਵਲ ਸ਼ੀਤਲ ਤੇ ਨਿਮਰ ਬਚਨ ਬੋਲੋ।',
      meditationAnchor: 'ਹਿਰਦੇ ਵਿੱਚ ਸ਼ੀਤਲ ਸ਼ਬਦ ਦੀ ਠੰਢਕ ਮਹਿਸੂਸ ਕਰਦਿਆਂ ਅੰਦਰਲੇ ਹੰਕਾਰ ਨੂੰ ਸ਼ਾਂਤ ਕਰੋ',
      reflectionLens: 'ਕੀ ਅੱਜ ਮੇਰੀ ਬੋਲੀ ਨੇ ਕਿਸੇ ਨੂੰ ਸ਼ਾਂਤੀ ਦਿੱਤੀ ਜਾਂ ਮੇਰੇ ਹੰਕਾਰ ਨੇ ਕੌੜੇ ਬੋਲ ਕੱਢੇ?',
      blessingPhrase: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀ ਕਿਰਪਾ ਨਾਲ ਤੁਹਾਡੀ ਬੋਲੀ ਵਿੱਚ ਸ਼ੀਤਲਤਾ ਅਤੇ ਹਿਰਦੇ ਵਿੱਚ ਨਿਮਰਤਾ ਸਦਾ ਬਣੀ ਰਹੇ।',
    },
    en: {
      angFocus: 'Cultivating cooling, gentle speech and humility to honor the Indwelling Beloved',
      practiceDirective: 'Pause for three calm breaths before replying today so every word carries healing rather than ego.',
      meditationAnchor: 'Feel the cooling wave of Shital Shabd calming inner friction and pride within the heart sanctuary',
      reflectionLens: 'Did my words today bring cooling peace to others, or did injured pride make them sharp?',
      blessingPhrase: 'May Satguru Kabir Saheb bless your speech with cooling grace and your heart with ego-free peace.',
    },
  },
  'ego-inner': {
    hi: {
      angFocus: 'बाहरी दोषारोपण छोड़कर भीतर छिपे अहंकार ("आपा") को पहचानना और निर्मल निरहंकारिता धारण करना',
      practiceDirective: 'आज दूसरों की त्रुटि गिनने की बजाय अपने क्रोध, श्रेष्ठता-बोध या तुलना के भाव को साक्षी बनकर शांत करें।',
      meditationAnchor: '"मैं-पन" और कर्तापन को श्वास के साथ विसर्जित कर हृदय में एक ही साहेब की उपस्थिति निहारें',
      reflectionLens: 'आज किस प्रसंग में मेरा "मैं" आहत हुआ और मैंने बाहर दोष मढ़कर अपने अहंकार को बचाया?',
      blessingPhrase: 'सतगुरु कबीर साहेब की कृपा से आपके भीतर का "मैं-पन" गलकर विनम्रता और समदृष्टि में रूपांतरित हो।',
    },
    pb: {
      angFocus: 'ਬਾਹਰਲੇ ਦੋਸ਼ ਕੱਢਣ ਦੀ ਬਜਾਏ ਅੰਦਰਲੇ ਹੰਕਾਰ ("ਆਪਾ") ਨੂੰ ਪਛਾਣ ਕੇ ਨਿਮਰਤਾ ਧਾਰਨ ਕਰਨੀ',
      practiceDirective: 'ਅੱਜ ਦੂਜਿਆਂ ਦੀਆਂ ਕਮੀਆਂ ਗਿਣਨ ਦੀ ਥਾਂ ਆਪਣੇ ਹੰਕਾਰ ਅਤੇ ਗੁੱਸੇ ਨੂੰ ਸਾਖੀ-ਭਾਵ ਨਾਲ ਸ਼ਾਂਤ ਕਰੋ।',
      meditationAnchor: '"ਮੈਂ-ਪੁਣੇ" ਨੂੰ ਸੁਆਸਾਂ ਨਾਲ ਤਿਆਗ ਕੇ ਅੰਦਰ ਵਸਦੇ ਇੱਕੋ ਸਾਹੇਬ ਦੀ ਹਜ਼ੂਰੀ ਮਹਿਸੂਸ ਕਰੋ',
      reflectionLens: 'ਅੱਜ ਕਿਸ ਗੱਲ ਤੇ ਮੇਰਾ ਹੰਕਾਰ ਜਾਗਿਆ ਅਤੇ ਮੈਂ ਬਾਹਰ ਦੋਸ਼ ਲੱਭਣ ਲੱਗ ਪਿਆ?',
      blessingPhrase: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀ ਕਿਰਪਾ ਨਾਲ ਤੁਹਾਡੇ ਹਿਰਦੇ ਵਿੱਚੋਂ ਹੰਕਾਰ ਮਿਟੇ ਤੇ ਸੱਚੀ ਨਿਮਰਤਾ ਵਸੇ।',
    },
    en: {
      angFocus: 'Uncovering and dissolving inner ego rather than blaming external people or circumstances',
      practiceDirective: 'Whenever irritation arises today, turn the spotlight inward to notice pride instead of judging others.',
      meditationAnchor: 'Let go of self-importance with every exhalation until only silent humility remains inside',
      reflectionLens: 'Where did wounded pride make me defensive or quick to judge someone else today?',
      blessingPhrase: 'May Satguru Kabir Saheb melt away every trace of pride, awakening radiant humility within you.',
    },
  },
  guru: {
    hi: {
      angFocus: 'पूर्ण सतगुरु के शब्द-ज्ञान और विवेक-दृष्टि के प्रति अटल श्रद्धा व समर्पण',
      practiceDirective: 'किसी भी निर्णय से पहले अपनी मनमानी की बजाय सतगुरु की शिक्षा और सत्य-विवेक को प्राथमिकता दें।',
      meditationAnchor: 'हृदय-कमल में सतगुरु के शब्द-प्रकाश का ध्यान करते हुए पूर्ण शरणागति में स्थित हों',
      reflectionLens: 'क्या मैं अपने मन की चंचल इच्छाओं का अनुसरण कर रहा हूँ या सतगुरु के सत्य उपदेश की आज्ञा में चल रहा हूँ?',
      blessingPhrase: 'सतगुरु कबीर साहेब की पावन चरण-कृपा सदैव आपके मार्ग को सत्य-विवेक से आलोकित करती रहे।',
    },
    pb: {
      angFocus: 'ਪੂਰਨ ਸਤਿਗੁਰੂ ਦੇ ਸ਼ਬਦ-ਗਿਆਨ ਅਤੇ ਵਿਵੇਕ ਪ੍ਰਤੀ ਅਟੱਲ ਸ਼ਰਧਾ ਤੇ ਸਮਰਪਣ',
      practiceDirective: 'ਅੱਜ ਕਿਸੇ ਵੀ ਫ਼ੈਸਲੇ ਸਮੇਂ ਮਨਮੁਖੀ ਜ਼ਿੱਦ ਛੱਡ ਕੇ ਸਤਿਗੁਰੂ ਦੇ ਸੱਚੇ ਉਪਦੇਸ਼ ਨੂੰ ਅੱਗੇ ਰੱਖੋ।',
      meditationAnchor: 'ਹਿਰਦੇ ਵਿੱਚ ਸਤਿਗੁਰੂ ਦੀ ਗਿਆਨ-ਜੋਤ ਦਾ ਧਿਆਨ ਧਰ ਕੇ ਨਿਮਰ ਸ਼ਰਧਾ ਵਿੱਚ ਟਿਕੋ',
      reflectionLens: 'ਕੀ ਮੈਂ ਆਪਣੇ ਮਨ ਦੀਆਂ ਇੱਛਾਵਾਂ ਪਿੱਛੇ ਚੱਲ ਰਿਹਾ ਹਾਂ ਜਾਂ ਸਤਿਗੁਰੂ ਦੇ ਹੁਕਮ ਦੀ ਪਾਲਣਾ ਕਰ ਰਿਹਾ ਹਾਂ?',
      blessingPhrase: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀ ਅਪਾਰ ਮਿਹਰ ਤੁਹਾਡੇ ਜੀਵਨ ਨੂੰ ਸਦਾ ਸਹੀ ਮਾਰਗ ਤੇ ਚਲਾਏ।',
    },
    en: {
      angFocus: 'Wholehearted trust and surrender to the living wisdom-guidance of the true Satguru',
      practiceDirective: 'Before acting today, choose the Satguru’s timeless principle over impulsive personal preference.',
      meditationAnchor: 'Rest your awareness in grateful receptivity to the Satguru’s inner light dispelling doubt',
      reflectionLens: 'Am I following restless personal whims, or walking faithfully in the light of the Satguru’s teaching?',
      blessingPhrase: 'May the illuminating grace of Satguru Kabir Saheb guide every step of your inner journey.',
    },
  },
  naam: {
    hi: {
      angFocus: 'श्वास-प्रश्वास के साथ अविरत "सत्यनाम" स्मरण (अजपा सुमिरन) की जीवंत साधना',
      practiceDirective: 'दैनिक कार्यों के मध्य हर एक घंटे पर १ मिनट रुककर तीन बार मौन रूप से श्वास में "सत्यनाम" का सिमरन करें।',
      meditationAnchor: 'आती-जाती श्वास की लय में बिना होंठ हिलाए सहज "सत्यनाम" सुमिरन की डोर थामे रहें',
      reflectionLens: 'आज मेरे दिन का कितना समय व्यर्थ चिंताओं में गया और कितनी घड़ियाँ "सत्यनाम" स्मरण से पावन हुईं?',
      blessingPhrase: 'सतगुरु कबीर साहेब की कृपा से आपका प्रत्येक श्वास "सत्यनाम" के अमृतमय सुमिरन से सार्थक हो।',
    },
    pb: {
      angFocus: 'ਸੁਆਸ-ਸੁਆਸ ਨਿਰੰਤਰ "ਸਤਯਨਾਮ" ਸਿਮਰਨ (ਅਜਪਾ ਜਾਪ) ਦੀ ਸਜੀਵ ਸਾਧਨਾ',
      practiceDirective: 'ਰੋਜ਼ਾਨਾ ਕੰਮਾਂ ਦੇ ਵਿਚਕਾਰ ਰੁਕ ਕੇ ਕੁਝ ਪਲ ਸੁਆਸਾਂ ਨਾਲ ਮਾਨਸਿਕ "ਸਤਯਨਾਮ" ਸਿਮਰਨ ਜ਼ਰੂਰ ਕਰੋ।',
      meditationAnchor: 'ਆਉਂਦੇ-ਜਾਂਦੇ ਸੁਆਸਾਂ ਦੀ ਲੈਅ ਵਿੱਚ ਸਹਿਜ "ਸਤਯਨਾਮ" ਸਿਮਰਨ ਨਾਲ ਸੁਰਤ ਨੂੰ ਜੋੜੀ ਰੱਖੋ',
      reflectionLens: 'ਅੱਜ ਮੇਰੇ ਦਿਨ ਦਾ ਕਿੰਨਾ ਸਮਾਂ ਵਿਅਰਥ ਚਿੰਤਾਵਾਂ ਵਿੱਚ ਗਿਆ ਅਤੇ ਕਿੰਨਾ ਸਮਾਂ "ਸਤਯਨਾਮ" ਸਿਮਰਨ ਵਿੱਚ ਸਫਲ ਹੋਇਆ?',
      blessingPhrase: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀ ਬਖਸ਼ਿਸ਼ ਨਾਲ ਤੁਹਾਡਾ ਹਰ ਸੁਆਸ "ਸਤਯਨਾਮ" ਸਿਮਰਨ ਨਾਲ ਸਫਲ ਹੋਵੇ।',
    },
    en: {
      angFocus: 'Unbroken breath-synchronized inner remembrance (Ajapa Simran) of Satyanaam',
      practiceDirective: 'Pause briefly between daily tasks to anchor three calm breaths in silent Satyanaam remembrance.',
      meditationAnchor: 'Ride each natural inhalation and exhalation with silent, loving awareness of Satyanaam',
      reflectionLens: 'How much of my attention today stayed anchored in Satyanaam versus scattered worry?',
      blessingPhrase: 'May every breath you take be sanctified with the peaceful remembrance of Satyanaam.',
    },
  },
  maya: {
    hi: {
      angFocus: 'माया, तृष्णा और नश्वर मोह के आकर्षण से ऊपर उठकर संतोष और विवेक में स्थित होना',
      practiceDirective: 'आज अनावश्यक तुलना, दिखावे या लोभ की एक इच्छा को पहचानकर संतोषपूर्वक त्याग दें।',
      meditationAnchor: 'बाह्य वस्तुओं से मन को समेटकर भीतर स्थित असीम संतोष और आत्म-ऐश्वर्य का अनुभव करें',
      reflectionLens: 'कौन-सी तृष्णा या दिखावे की चाह मुझे आज भीतर की शांति से दूर खींच रही है?',
      blessingPhrase: 'सतगुरु कबीर साहेब की कृपा से आप माया की चकाचौंध से अलिप्त रहकर संतोष-धन से समृद्ध रहें।',
    },
    pb: {
      angFocus: 'ਮਾਇਆ, ਤ੍ਰਿਸ਼ਨਾ ਅਤੇ ਨਾਸ਼ਵਾਨ ਮੋਹ ਤੋਂ ਉੱਪਰ ਉੱਠ ਕੇ ਸੰਤੋਖ ਤੇ ਵਿਵੇਕ ਵਿੱਚ ਟਿਕਣਾ',
      practiceDirective: 'ਅੱਜ ਬੇਲੋੜੇ ਦਿਖਾਵੇ ਜਾਂ ਲਾਲਚ ਦੀ ਕਿਸੇ ਇੱਕ ਇੱਛਾ ਨੂੰ ਪਛਾਣ ਕੇ ਸੰਤੋਖ ਨਾਲ ਛੱਡ ਦਿਓ।',
      meditationAnchor: 'ਬਾਹਰਲੀਆਂ ਚੀਜ਼ਾਂ ਤੋਂ ਮਨ ਸਮੇਟ ਕੇ ਅੰਦਰਲੇ ਸੰਤੋਖ ਤੇ ਸ਼ਾਂਤੀ ਦਾ ਅਨੁਭਵ ਕਰੋ',
      reflectionLens: 'ਕਿਹੜੀ ਤ੍ਰਿਸ਼ਨਾ ਜਾਂ ਦਿਖਾਵੇ ਦੀ ਚਾਹ ਮੈਨੂੰ ਅੱਜ ਅੰਦਰੂਨੀ ਸ਼ਾਂਤੀ ਤੋਂ ਦੂਰ ਖਿੱਚ ਰਹੀ ਹੈ?',
      blessingPhrase: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀ ਕਿਰਪਾ ਨਾਲ ਤੁਸੀਂ ਮਾਇਆ ਦੇ ਪ੍ਰਭਾਵ ਤੋਂ ਨਿਰਲੇਪ ਤੇ ਸੰਤੋਖੀ ਰਹੋ।',
    },
    en: {
      angFocus: 'Rising above Maya, restless craving, and worldly attachment into quiet contentment',
      practiceDirective: 'Notice one unnecessary craving, comparison, or status urge today and release it with gratitude.',
      meditationAnchor: 'Withdraw attention from fleeting possessions and rest in the inexhaustible fullness within',
      reflectionLens: 'Which subtle craving or desire for validation is pulling me away from inner peace right now?',
      blessingPhrase: 'May Satguru Kabir Saheb bless your heart with fearless detachment and luminous contentment.',
    },
  },
  chetavani: {
    hi: {
      angFocus: 'जीवन और श्वासों की नश्वरता को समझकर आलस्य व टालमटोल त्यागना और आज ही जागृत होना',
      practiceDirective: '"कल करेंगे" का भ्रम छोड़कर आज ही क्षमा, सेवा और सत्यनाम साधना का आवश्यक कदम उठाएं।',
      meditationAnchor: 'प्रत्येक श्वास को अनमोल धरोहर मानकर वर्तमान क्षण में पूर्ण सजगता से स्थिर हों',
      reflectionLens: 'यदि समय अत्यंत सीमित है, तो मैं आज किस व्यर्थ विवाद को छोड़कर सबसे आवश्यक आध्यात्मिक कार्य करूँ?',
      blessingPhrase: 'सतगुरु कबीर साहेब की कृपा से आपका प्रत्येक क्षण जागृत हो और जीवन काल-जाल से पार उतरे।',
    },
    pb: {
      angFocus: 'ਜੀਵਨ ਤੇ ਸੁਆਸਾਂ ਦੀ ਨਾਸ਼ਵਾਨਤਾ ਸਮਝ ਕੇ ਆਲਸ ਤਿਆਗਣਾ ਅਤੇ ਅੱਜ ਹੀ ਸੱਚੇ ਮਾਰਗ ਤੇ ਲੱਗਣਾ',
      practiceDirective: '"ਕੱਲ੍ਹ ਕਰਾਂਗੇ" ਦਾ ਭਰਮ ਛੱਡ ਕੇ ਅੱਜ ਹੀ ਨਿਮਰਤਾ, ਸੇਵਾ ਅਤੇ ਸਤਯਨਾਮ ਸਾਧਨਾ ਦਾ ਕਦਮ ਚੁੱਕੋ।',
      meditationAnchor: 'ਹਰ ਸੁਆਸ ਨੂੰ ਅਮੋਲਕ ਦਾਤ ਸਮਝ ਕੇ ਇਸੇ ਪਲ ਅੰਦਰੂਨੀ ਜਾਗ੍ਰਿਤੀ ਵਿੱਚ ਟਿਕੋ',
      reflectionLens: 'ਜਦੋਂ ਸਮਾਂ ਸੀਮਿਤ ਹੈ, ਤਾਂ ਮੈਂ ਅੱਜ ਕਿਹੜੇ ਵਿਅਰਥ ਝਗੜੇ ਛੱਡ ਕੇ ਸੱਚੇ ਕਰਮ ਵਿੱਚ ਜੁੱਟਾਂ?',
      blessingPhrase: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀ ਕਿਰਪਾ ਨਾਲ ਤੁਹਾਡਾ ਹਰ ਪਲ ਜਾਗ੍ਰਿਤ ਤੇ ਸਫਲ ਰਹੇ।',
    },
    en: {
      angFocus: 'Heeding the brevity of mortal time to drop procrastination and awaken today',
      practiceDirective: 'Do not postpone goodness to tomorrow—practice forgiveness, kindness, and Simran today.',
      meditationAnchor: 'Honor this very breath as sacred and abide fully awake in the living present',
      reflectionLens: 'Knowing how fleeting every breath is, what petty distraction must I release right now?',
      blessingPhrase: 'May Satguru Kabir Saheb awaken your present moment with urgency, clarity, and fearlessness.',
    },
  },
  'satya-hypocrisy': {
    hi: {
      angFocus: 'बाहरी आडंबर और दिखावे से हटकर कथनी-करनी की एकता और हृदय के सत्य ("साँच") को जीना',
      practiceDirective: 'आज जो आदर्श आप बोलते हैं, बिना किसी प्रदर्शन या प्रशंसा की अपेक्षा के ठीक वैसा ही आचरण करें।',
      meditationAnchor: 'कपट और द्वैत विचारों को त्यागकर साक्षी परमात्मा के समक्ष पारदर्शी हृदय से टिकें',
      reflectionLens: 'मेरी कथनी और मेरी वास्तविक करनी के बीच आज कहाँ अंतर दिखाई दे रहा है?',
      blessingPhrase: 'सतगुरु कबीर साहेब की कृपा से आपकी कथनी-करनी एक हो और हृदय में अखंड सत्य का वास हो।',
    },
    pb: {
      angFocus: 'ਬਾਹਰੀ ਦਿਖਾਵੇ ਨੂੰ ਛੱਡ ਕੇ ਕਹਿਣੀ ਤੇ ਕਰਨੀ ਦੀ ਏਕਤਾ ਅਤੇ ਦਿਲ ਦੀ ਸੱਚਾਈ ਨੂੰ ਜੀਊਣਾ',
      practiceDirective: 'ਅੱਜ ਜੋ ਸੱਚ ਤੁਸੀਂ ਬੋਲਦੇ ਹੋ, ਬਿਨਾਂ ਕਿਸੇ ਦਿਖਾਵੇ ਦੇ ਉਸੇ ਨੂੰ ਆਪਣੇ ਵਿਹਾਰ ਵਿੱਚ ਲਾਗੂ ਕਰੋ।',
      meditationAnchor: 'ਕਪਟ ਤੇ ਦੋਹਰੇਪਣ ਨੂੰ ਛੱਡ ਕੇ ਸਾਖੀ ਪ੍ਰਭੂ ਅੱਗੇ ਨਿਰਮਲ ਤੇ ਸੱਚੇ ਹਿਰਦੇ ਨਾਲ ਟਿਕੋ',
      reflectionLens: 'ਮੇਰੀ ਕਹਿਣੀ ਅਤੇ ਮੇਰੀ ਅਸਲ ਕਰਨੀ ਵਿਚਕਾਰ ਅੱਜ ਕਿੱਥੇ ਫ਼ਰਕ ਦਿਸ ਰਿਹਾ ਹੈ?',
      blessingPhrase: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀ ਕਿਰਪਾ ਨਾਲ ਤੁਹਾਡੀ ਕਹਿਣੀ ਤੇ ਕਰਨੀ ਵਿੱਚ ਸਦਾ ਸੱਚ ਦੀ ਏਕਤਾ ਰਹੇ।',
    },
    en: {
      angFocus: 'Replacing outward religious show with inner integrity and alignment of word and deed',
      practiceDirective: 'Let your quiet private actions today match the highest truth you speak aloud.',
      meditationAnchor: 'Drop every mask and rest before the Indwelling Witness in transparent honesty',
      reflectionLens: 'Where is there a gap today between what I profess spiritually and how I actually act?',
      blessingPhrase: 'May Satguru Kabir Saheb bless you with undivided honesty where speech and action shine as one.',
    },
  },
  satsang: {
    hi: {
      angFocus: 'सत्संग और साधु-विवेक द्वारा कुसंग से बचना तथा सार ग्रहण कर थोथा त्यागना',
      practiceDirective: 'आज निंदा, गपशप और नकारात्मक चर्चा से स्वयं को बचाकर सद्ग्रंथ स्वाध्याय व सज्जन-संग को चुनें।',
      meditationAnchor: 'हृदय में शांत संत-संगति और सत्य-विवेक की सुगंध को अनुभव करते हुए ध्यानस्थ हों',
      reflectionLens: 'आज मैंने किस संगति, संवाद या विचार को पोषित किया—सार-ग्राही सत्संग को या निंदा-कुसंग को?',
      blessingPhrase: 'सतगुरु कबीर साहेब की कृपा से आपका जीवन सज्जनों के सत्संग और हंस-विवेक से सदा महकता रहे।',
    },
    pb: {
      angFocus: 'ਸਤਿਸੰਗ ਤੇ ਸਾਧੂ-ਵਿਵੇਕ ਰਾਹੀਂ ਕੁਸੰਗਤ ਤੋਂ ਬਚਣਾ ਅਤੇ ਸਾਰ ਗ੍ਰਹਿਣ ਕਰਕੇ ਨਿੰਦਾ ਤਿਆਗਣੀ',
      practiceDirective: 'ਅੱਜ ਨਿੰਦਾ ਤੇ ਵਿਅਰਥ ਗੱਲਾਂ ਤੋਂ ਦੂਰ ਰਹਿ ਕੇ ਗੁਰਬਾਣੀ ਸਵਾਧਿਆਇ ਤੇ ਨੇਕ ਸੰਗਤ ਦੀ ਚੋਣ ਕਰੋ।',
      meditationAnchor: 'ਹਿਰਦੇ ਵਿੱਚ ਸ਼ਾਂਤ ਸਤਿਸੰਗ ਤੇ ਵਿਵੇਕ ਦੀ ਸੁਗੰਧ ਮਹਿਸੂਸ ਕਰਦਿਆਂ ਧਿਆਨ ਵਿੱਚ ਟਿਕੋ',
      reflectionLens: 'ਅੱਜ ਮੈਂ ਕਿਸ ਸੰਗਤ ਜਾਂ ਵਿਚਾਰ ਨੂੰ ਥਾਂ ਦਿੱਤੀ—ਸੱਚੇ ਸਤਿਸੰਗ ਨੂੰ ਜਾਂ ਨਿੰਦਾ-ਕੁਸੰਗਤ ਨੂੰ?',
      blessingPhrase: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀ ਕਿਰਪਾ ਨਾਲ ਤੁਹਾਡਾ ਜੀਵਨ ਸਦਾ ਸਤਿਸੰਗ ਤੇ ਹੰਸ-ਵਿਵੇਕ ਨਾਲ ਭਰਪੂਰ ਰਹੇ।',
    },
    en: {
      angFocus: 'Choosing uplifting Satsang and saintly discernment while avoiding gossip and negative company',
      practiceDirective: 'Step away from gossip and cynicism today; nourish your mind with sacred study and calm company.',
      meditationAnchor: 'Rest inwardly in the serene fragrance of Satsang where only Truth is welcomed',
      reflectionLens: 'What mental company did I keep today—truthful discernment or petty criticism?',
      blessingPhrase: 'May Satguru Kabir Saheb surround your heart with pure Satsang and swan-like discernment.',
    },
  },
  'prem-bhakti': {
    hi: {
      angFocus: 'शुष्क तर्क के बजाय निश्छल प्रेम, भक्ति और विनम्र समर्पण द्वारा प्रभु-मिलन का पथ अपनाना',
      practiceDirective: 'आज किसी व्यक्ति या कार्य से व्यवहार करते समय कठोर अधिकार के बजाय निस्वार्थ स्नेह और करुणा रखें।',
      meditationAnchor: 'हृदय-मंदिर में परमात्मा के प्रति असीम, शांत प्रेम व कृतज्ञता की लौ प्रज्वलित करें',
      reflectionLens: 'मेरी साधना केवल बौद्धिक जानकारी तक सीमित है या उसमें हृदय का निश्छल प्रेम भी जुड़ा है?',
      blessingPhrase: 'सतगुरु कबीर साहेब की कृपा से आपके हृदय में निष्काम प्रेमा-भक्ति का अमृत झरता रहे।',
    },
    pb: {
      angFocus: 'ਸੁੱਕੇ ਤਰਕ ਦੀ ਥਾਂ ਨਿਰਛਲ ਪ੍ਰੇਮ, ਭਗਤੀ ਅਤੇ ਨਿਮਰ ਸਮਰਪਣ ਰਾਹੀਂ ਪ੍ਰਭੂ-ਮਿਲਾਪ ਦਾ ਰਾਹ ਅਪਣਾਉਣਾ',
      practiceDirective: 'ਅੱਜ ਹਰ ਰਿਸ਼ਤੇ ਤੇ ਕੰਮ ਵਿੱਚ ਹੰਕਾਰੀ ਹੱਕ ਦੀ ਬਜਾਏ ਨਿਸ਼ਕਾਮ ਪਿਆਰ ਤੇ ਸਤਿਕਾਰ ਰੱਖੋ।',
      meditationAnchor: 'ਹਿਰਦੇ ਵਿੱਚ ਪ੍ਰਭੂ ਪ੍ਰਤੀ ਨਿਰਛਲ ਪ੍ਰੇਮ ਤੇ ਸ਼ੁਕਰਾਨੇ ਦੀ ਜੋਤ ਜਗਾ ਕੇ ਟਿਕੋ',
      reflectionLens: 'ਮੇਰੀ ਸਾਧਨਾ ਕੇਵਲ ਦਿਮਾਗੀ ਜਾਣਕਾਰੀ ਤੱਕ ਹੈ ਜਾਂ ਉਸ ਵਿੱਚ ਦਿਲ ਦਾ ਸੱਚਾ ਪ੍ਰੇਮ ਵੀ ਹੈ?',
      blessingPhrase: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀ ਕਿਰਪਾ ਨਾਲ ਤੁਹਾਡੇ ਹਿਰਦੇ ਵਿੱਚ ਨਿਰਛਲ ਪ੍ਰੇਮਾ-ਭਗਤੀ ਸਦਾ ਵਸੇ।',
    },
    en: {
      angFocus: 'Transcending dry intellect through wholehearted divine love and humble devotion',
      practiceDirective: 'Meet someone today not with insistence on control, but with quiet warmth and selfless goodwill.',
      meditationAnchor: 'Kindle silent gratitude and pure loving devotion inside the quiet center of your heart',
      reflectionLens: 'Has my spiritual path stayed purely intellectual, or is it alive with sincere humility and love?',
      blessingPhrase: 'May Satguru Kabir Saheb fill your heart with selfless devotion and the nectar of divine love.',
    },
  },
  compassion: {
    hi: {
      angFocus: 'समस्त प्राणियों में एक ही साहेब का अंश देखकर दया, अहिंसा, क्षमा और परोपकार का जीवन जीना',
      practiceDirective: 'आज बिना किसी स्वार्थ या प्रशंसा की चाह के किसी प्राणी या व्यक्ति की पीड़ा कम करने का कार्य करें।',
      meditationAnchor: 'हर जीव के भीतर चमकती एक ही परमात्म-ज्योति को नमन करते हुए करुणामय शांति में ठहरें',
      reflectionLens: 'आज मेरा व्यवहार किसी कमज़ोर प्राणी या व्यक्ति के प्रति कठोर तो नहीं रहा?',
      blessingPhrase: 'सतगुरु कबीर साहेब की कृपा से आपका हृदय दया, क्षमा और निस्वार्थ परोपकार का पावन धाम बने।',
    },
    pb: {
      angFocus: 'ਸਭ ਜੀਵਾਂ ਵਿੱਚ ਇੱਕੋ ਸਾਹੇਬ ਦੀ ਜੋਤ ਵੇਖ ਕੇ ਦਇਆ, ਅਹਿੰਸਾ, ਖਿਮਾ ਤੇ ਪਰਉਪਕਾਰ ਵਾਲਾ ਜੀਵਨ ਜੀਊਣਾ',
      practiceDirective: 'ਅੱਜ ਬਿਨਾਂ ਕਿਸੇ ਸਵਾਰਥ ਦੇ ਕਿਸੇ ਜੀਵ ਜਾਂ ਲੋੜਵੰਦ ਦਾ ਦੁੱਖ ਘਟਾਉਣ ਵਾਲਾ ਨੇਕ ਕੰਮ ਕਰੋ।',
      meditationAnchor: 'ਹਰ ਜੀਵ ਅੰਦਰ ਵਸਦੀ ਇੱਕੋ ਪ੍ਰਭੂ-ਜੋਤ ਨੂੰ ਸਿਜਦਾ ਕਰਦਿਆਂ ਕਰੁਣਾ ਤੇ ਸ਼ਾਂਤੀ ਵਿੱਚ ਟਿਕੋ',
      reflectionLens: 'ਅੱਜ ਮੇਰਾ ਵਿਹਾਰ ਕਿਸੇ ਕਮਜ਼ੋਰ ਜਾਂ ਬੇਜ਼ੁਬਾਨ ਜੀਵ ਪ੍ਰਤੀ ਕਠੋਰ ਤਾਂ ਨਹੀਂ ਰਿਹਾ?',
      blessingPhrase: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀ ਕਿਰਪਾ ਨਾਲ ਤੁਹਾਡਾ ਹਿਰਦਾ ਦਇਆ, ਖਿਮਾ ਅਤੇ ਪਰਉਪਕਾਰ ਨਾਲ ਸਦਾ ਖਿੜਿਆ ਰਹੇ।',
    },
    en: {
      angFocus: 'Seeing the One Light in all beings through active mercy, non-violence, and forgiveness',
      practiceDirective: 'Perform one quiet act of compassion or forgiveness today without expecting recognition.',
      meditationAnchor: 'Radiate gentle goodwill to every living being, recognizing the One Saheb dwelling in all',
      reflectionLens: 'Was there any moment today where impatience made me indifferent to another being’s feelings?',
      blessingPhrase: 'May Satguru Kabir Saheb make your life a sanctuary of compassion, forgiveness, and selfless service.',
    },
  },
  'yoga-ghat': {
    hi: {
      angFocus: 'बाहरी तीर्थों में भटकने की बजाय अपने ही घट-मंदिर में अनहद नाद और आत्म-प्रकाश का साक्षात्कार करना',
      practiceDirective: 'आज कुछ मिनट नेत्र मूँदकर बाहर की खोज रोकें और अपने भीतर स्थित शांति के स्रोत में ठहरें।',
      meditationAnchor: 'त्रिकुटी व दसम द्वार की ओर सुरति को केंद्रित कर घट के भीतर अनहद मौन का अनुभव करें',
      reflectionLens: 'क्या मैं शांति और ईश्वर को अब भी बाहरी वस्तुओं या स्थानों में ढूँढ रहा हूँ, जबकि वे मेरे भीतर हैं?',
      blessingPhrase: 'सतगुरु कबीर साहेब की कृपा से आपका घट-मंदिर अनहद प्रकाश और अंतरंग आनंद से आलोकित हो।',
    },
    pb: {
      angFocus: 'ਬਾਹਰਲੇ ਤੀਰਥਾਂ ਵਿੱਚ ਭਟਕਣ ਦੀ ਥਾਂ ਆਪਣੇ ਹੀ ਘਟ-ਮੰਦਿਰ ਵਿੱਚ ਅਨਹਦ ਨਾਦ ਤੇ ਆਤਮ-ਪ੍ਰਕਾਸ਼ ਦੀ ਪਛਾਣ ਕਰਨੀ',
      practiceDirective: 'ਅੱਜ ਕੁਝ ਪਲ ਅੱਖਾਂ ਬੰਦ ਕਰਕੇ ਬਾਹਰਲੀ ਦੌੜ ਰੋਕੋ ਅਤੇ ਆਪਣੇ ਅੰਦਰਲੀ ਸ਼ਾਂਤੀ ਵਿੱਚ ਟਿਕੋ।',
      meditationAnchor: 'ਤ੍ਰਿਕੁਟੀ ਤੇ ਦਸਵੇਂ ਦੁਆਰ ਵੱਲ ਸੁਰਤ ਟਿਕਾ ਕੇ ਅੰਦਰੂਨੀ ਅਨਹਦ ਮੌਨ ਦਾ ਅਨੁਭਵ ਕਰੋ',
      reflectionLens: 'ਕੀ ਮੈਂ ਸ਼ਾਂਤੀ ਨੂੰ ਹਾਲੇ ਵੀ ਬਾਹਰ ਲੱਭ ਰਿਹਾ ਹਾਂ, ਜਦਕਿ ਅਸਲ ਖ਼ਜ਼ਾਨਾ ਮੇਰੇ ਆਪਣੇ ਘਟ ਵਿੱਚ ਹੈ?',
      blessingPhrase: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀ ਕਿਰਪਾ ਨਾਲ ਤੁਹਾਡਾ ਘਟ-ਮੰਦਿਰ ਅਨਹਦ ਪ੍ਰਕਾਸ਼ ਨਾਲ ਸਦਾ ਰੌਸ਼ਨ ਰਹੇ।',
    },
    en: {
      angFocus: 'Turning away from external searching to discover the inner light and Anhad resonance within the Ghat',
      practiceDirective: 'Take a few quiet minutes today to close outer eyes and seek contentment strictly within.',
      meditationAnchor: 'Focus awareness gently at the eye center (Trikuti) and listen to the silent inner stillness',
      reflectionLens: 'Where am I still chasing fulfillment outside myself when the true treasure already lives within?',
      blessingPhrase: 'May Satguru Kabir Saheb illuminate your inner temple with unstruck stillness and self-realization.',
    },
  },
  'mind-control': {
    hi: {
      angFocus: 'चंचल मन और कर्मों की प्रवृत्तियों को साक्षी भाव व विवेक से अनुशासित करना',
      practiceDirective: 'आज क्रोध, आवेग या व्यर्थ चिंता उठते ही तुरंत प्रतिक्रिया न देकर मन के दृष्टा (साक्षी) बनें।',
      meditationAnchor: 'मन के उठते-गिरते विचारों को शांत साक्षी भाव से देखते हुए सहज संतुलन में स्थिर हों',
      reflectionLens: 'आज मेरा मन मेरी चेतना का सेवक रहा, या उसने क्रोध-भय बनकर मुझ पर शासन किया?',
      blessingPhrase: 'सतगुरु कबीर साहेब की कृपा से आपका चंचल मन शांत होकर विवेकपूर्ण साक्षी भाव में स्थित हो।',
    },
    pb: {
      angFocus: 'ਚੰਚਲ ਮਨ ਦੀਆਂ ਬਿਰਤੀਆਂ ਨੂੰ ਸਾਖੀ-ਭਾਵ ਤੇ ਵਿਵੇਕ ਨਾਲ ਕਾਬੂ ਵਿੱਚ ਰੱਖਣਾ',
      practiceDirective: 'ਅੱਜ ਗੁੱਸਾ ਜਾਂ ਚਿੰਤਾ ਉੱਠਦੇ ਹੀ ਤੁਰੰਤ ਪ੍ਰਤੀਕਿਰਿਆ ਦੇਣ ਦੀ ਬਜਾਏ ਮਨ ਦੇ ਸਾਖੀ ਬਣ ਕੇ ਰੁਕੋ।',
      meditationAnchor: 'ਮਨ ਦੇ ਵਿਚਾਰਾਂ ਨੂੰ ਸ਼ਾਂਤ ਸਾਖੀ-ਭਾਵ ਨਾਲ ਵੇਖਦੇ ਹੋਏ ਸਹਿਜ ਸੰਤੁਲਨ ਵਿੱਚ ਟਿਕੋ',
      reflectionLens: 'ਅੱਜ ਮੇਰਾ ਮਨ ਮੇਰਾ ਸੇਵਕ ਰਿਹਾ, ਜਾਂ ਉਸਨੇ ਗੁੱਸੇ ਤੇ ਭਟਕਣਾ ਰਾਹੀਂ ਮੇਰੇ ਤੇ ਰਾਜ ਕੀਤਾ?',
      blessingPhrase: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀ ਕਿਰਪਾ ਨਾਲ ਤੁਹਾਡਾ ਮਨ ਸ਼ਾਂਤ ਤੇ ਵਿਵੇਕਸ਼ੀਲ ਬਣਿਆ ਰਹੇ।',
    },
    en: {
      angFocus: 'Disciplining the restless mind and habitual reactions through calm witness-awareness',
      practiceDirective: 'Notice emotional impulses before acting today, choosing witness-clarity over automatic reaction.',
      meditationAnchor: 'Watch passing thoughts like clouds across a quiet sky, remaining centered as the calm Witness',
      reflectionLens: 'Did I guide my mind wisely today, or did restless reactions carry me away?',
      blessingPhrase: 'May Satguru Kabir Saheb steady your mind in calm witness-awareness and inner mastery.',
    },
  },
};

export function getAngSpiritualProfile(sakhi: Sakhi, language: Language): AngSpiritualProfile {
  const { primaryTheme } = detectThemeAndSymbols(sakhi);
  const langKey: Language = language === 'pb' ? 'pb' : language === 'en' ? 'en' : 'hi';
  const angTitle = sakhi.categoryTitle?.[langKey] || sakhi.categoryTitle?.hi || '';
  const profile = ANG_PROFILES[primaryTheme]?.[langKey] || ANG_PROFILES['mind-control'][langKey];

  return {
    themeKey: primaryTheme,
    angTitle,
    ...profile,
  };
}

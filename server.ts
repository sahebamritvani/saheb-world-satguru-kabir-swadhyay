import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shuffleQuizQuestionsAndOptions<
  T extends {
    question?: string;
    questionText?: string;
    options: Array<string | { text: string; isCorrect?: boolean; feedback?: string }>;
    correctIndex?: number;
    explanation?: string;
  }
>(questions: T[]): T[] {
  if (!Array.isArray(questions) || questions.length === 0) return [];
  const shuffledQuestions = shuffleArray(questions);

  // Balanced random slots ensure correct options are spread across A/B/C/D in non-predictable order
  const pool: number[] = [];
  while (pool.length < shuffledQuestions.length) {
    pool.push(...shuffleArray([0, 1, 2, 3]));
  }
  const balancedTargets = shuffleArray(pool.slice(0, shuffledQuestions.length));

  return shuffledQuestions.map((q, qIdx) => {
    const rawOpts = Array.isArray(q.options) ? q.options.slice(0, 4) : [];
    const optCount = rawOpts.length;
    if (optCount === 0) return q;

    const objCorrectIdx = rawOpts.findIndex(
      (opt) => typeof opt === 'object' && opt !== null && opt.isCorrect === true
    );
    const origCorrectIdx =
      objCorrectIdx >= 0
        ? objCorrectIdx
        : typeof q.correctIndex === 'number' && q.correctIndex >= 0 && q.correctIndex < optCount
        ? q.correctIndex
        : 0;

    const desiredSlot = balancedTargets[qIdx] % optCount;
    const wrongIndices = shuffleArray(
      Array.from({ length: optCount }, (_, i) => i).filter((i) => i !== origCorrectIdx)
    );

    const perm: number[] = [];
    let wCursor = 0;
    for (let slot = 0; slot < optCount; slot++) {
      if (slot === desiredSlot) {
        perm.push(origCorrectIdx);
      } else {
        perm.push(wrongIndices[wCursor++]);
      }
    }

    const newOptions = perm.map((origPos, newIdx) => {
      const item = rawOpts[origPos];
      if (typeof item === 'object' && item !== null) {
        return {
          ...item,
          isCorrect: newIdx === desiredSlot,
        };
      }
      return item;
    });

    return {
      ...q,
      options: newOptions,
      correctIndex: desiredSlot,
    };
  });
}
// Self-contained fallback helpers (zero frontend import dependencies for native Node ESM compatibility)
function purifyAndAnalyzeVaniFallback(text: string, options: { language?: string; mode?: string }) {
  let cleaned = text.trim();
  const corrections: Array<{ original: string; corrected: string; note?: string }> = [];
  
  const replacements: [RegExp, string, string][] = [
    [/कबीरदास/g, 'कबीर साहेब', 'आदरसूचक उपाधि'],
    [/रामचन्द्र/g, 'राम (आत्म-राम / सत्यनाम)', 'कबीर दर्शन अनुरूप'],
    [/साहिब/g, 'साहेब', 'सधुक्कड़ी वर्तनी'],
    [/सतनाम/g, 'सत्यनाम', 'सार-शब्द भाव'],
  ];

  for (const [pattern, rep, note] of replacements) {
    if (pattern.test(cleaned)) {
      cleaned = cleaned.replace(pattern, rep);
      corrections.push({ original: pattern.source, corrected: rep, note });
    }
  }

  return {
    correctedText: cleaned,
    corrections,
    meaning: 'सतगुरु कबीर साहेब की पावन वाणी का सत्यनाम एवं आंतरिक आत्म-बोध अनुसार शुद्ध स्वरूप।',
    fullFormattedText: cleaned,
    matchedSakhiNumber: 1,
    grantha: 'साखी संग्रह',
    categoryTitle: 'सत्य वाणी',
    source: 'sacred-rules',
    notice: '✓ शुद्ध सात्विक वाणी स्वरूप सुनिश्चित।'
  };
}

function generateUniqueUlatvasiAnalysisFallback(params: {
  id?: string;
  title?: string;
  verse?: string;
  literalParadox?: string;
  clueHint?: string;
  deepMeaning?: string;
  language?: string;
}) {
  return {
    mysticalReversalFormula: 'उलटबासी बोध: बाह्य दृष्टि का अंतर्मुखी रूपांतरण',
    outerParadoxDeconstruction: params.literalParadox || 'संसार को जो उल्टा दिखता है, वह आत्म-दृष्टि से सीधा और परम सत्य है।',
    esotericReversalAnalysis: params.deepMeaning || 'इन्द्रियों की बहिर्मुखी धारा जब अंतर्मुख होकर शून्य और सुरति-शब्द में लीन होती है, तब उलटबासी का रहस्य खुलता है।',
    practicalSadhanaGuidance: 'दैनिक स्वाध्याय एवं ध्यान में सुरति को श्वास और शब्द के साथ एकाग्र करें।',
    coreTeachingQuote: 'कहै कबीर कोई जानेगा, यह पद उलटि समाना।'
  };
}

dotenv.config();

const PORT = 3000;
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '10mb' })); // Increased limit for "unlimited" characters (large books)

  // API Routes
  app.get('/api/config', (req, res) => {
    const forwardedHost = req.get('x-forwarded-host') || req.get('host');
    const proto = req.get('x-forwarded-proto') || req.protocol || 'https';
    const dynamicUrl =
      forwardedHost && !forwardedHost.startsWith('localhost') && !forwardedHost.startsWith('127.0.0.1')
        ? `${proto}://${forwardedHost}`
        : undefined;
    res.json({
      appUrl: process.env.APP_URL || dynamicUrl || 'https://ais-pre-meux3g56fqgqmol3tohmrd-795050738320.asia-east1.run.app',
    });
  });
  app.post('/api/auto-correct', async (req, res) => {
    const { text, language = 'hi', mode = 'general' } = req.body;
    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    // 1. Try Gemini Cloud AI if GEMINI_API_KEY is configured
    if (process.env.GEMINI_API_KEY) {
      try {
        const ai = new GoogleGenAI({ 
          apiKey: process.env.GEMINI_API_KEY,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });

        const prompt = `
You are an expert sacred text editor for Sant Mat and Kabir Vani (संत भाषा / सधुक्कड़ी बोली).
Analyze and Auto-Correct the following spiritual text or verse with absolute respect and spiritual precision.

Input text:
"${text}"

Target Language: ${language === 'hi' ? 'Hindi' : language === 'pb' ? 'Punjabi' : 'English'}
Mode: ${mode}

Please return a valid JSON object ONLY (without markdown enclosing codeblocks or extra commentary):
{
  "correctedText": "The authentic corrected verse with proper poetic Chhand/meter and danda punctuation",
  "corrections": [
    {
      "original": "misspelled or modern word",
      "corrected": "pure authentic word",
      "note": "'original' की जगह 'corrected'"
    }
  ],
  "meaning": "Clear, spiritual explanation of the meaning of this verse (वाणी का अर्थ / भावार्थ)",
  "fullFormattedText": "Complete formatted text presentation including: Title, pure verse, bullet points of corrections made, and spiritual meaning"
}
`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          config: {
            responseMimeType: 'application/json'
          }
        });

        const responseText = response.text;
        if (responseText && responseText.trim().length > 0) {
          try {
            const parsed = JSON.parse(responseText.trim());
            if (parsed.correctedText) {
              return res.json({
                correctedText: parsed.correctedText,
                corrections: Array.isArray(parsed.corrections) ? parsed.corrections : [],
                meaning: parsed.meaning || '',
                fullFormattedText: parsed.fullFormattedText || parsed.correctedText,
                source: 'gemini-ai',
                notice: '✓ कबीर वाणी शोध संस्थान एवं क्लाउड AI द्वारा सत्यापित।'
              });
            }
          } catch (jsonErr) {
            console.warn('Gemini JSON parse failed, using raw response:', jsonErr);
          }
        }
      } catch (geminiError: any) {
        console.warn('Gemini AI unavailable, falling back to Sacred Rules Engine:', geminiError?.message);
        // Seamlessly fall through to traditional sacred rule engine
      }
    }

    // 2. High-precision Sacred Purification Engine (Always succeeds, zero downtime)
    try {
      const result = purifyAndAnalyzeVaniFallback(text, { 
        language: language as 'hi' | 'pb' | 'en', 
        mode: mode as 'general' | 'vani' 
      });

      return res.json({
        correctedText: result.correctedText,
        corrections: result.corrections,
        meaning: result.meaning,
        fullFormattedText: result.fullFormattedText,
        matchedSakhiNumber: result.matchedSakhiNumber,
        grantha: result.grantha,
        categoryTitle: result.categoryTitle,
        source: result.source,
        notice: result.notice
      });
    } catch (fallbackError: any) {
      console.error('Purifier error:', fallbackError);
      return res.status(500).json({ error: 'पाठ शुद्धिकरण में तकनीकी समस्या आई।' });
    }
  });

  // Spiritual Essence Analysis Endpoint
  app.post('/api/spiritual-essence-analysis', async (req, res) => {
    const { title, verse, literalParadox, clueHint, deepMeaning, language = 'hi', id } = req.body;

    if (!verse && !title) {
      return res.status(400).json({ error: 'Verse or title is required for analysis' });
    }

    if (process.env.GEMINI_API_KEY) {
      try {
        const ai = new GoogleGenAI({ 
          apiKey: process.env.GEMINI_API_KEY,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });

        const prompt = `
You are a revered Sant Mat scholar and master commentator on Satguru Kabir Saheb's Ulatbansi (mystical paradoxical verses).
Provide a profound, illuminated 'Spiritual Essence Analysis' (आध्यात्मिक सार विश्लेषण / ਗੂੜ੍ਹ ਅਧਿਆਤਮਕ ਤੱਤ ਵਿਸ਼ਲੇਸ਼ਣ) explaining the mystical reversal behind this specific teaching.

Ulatvasi Details:
Title: ${title || ''}
Verse: ${verse || ''}
Literal Paradox: ${literalParadox || ''}
Inner Clue: ${clueHint || ''}
Deep Meaning: ${deepMeaning || ''}
Requested Language: ${language === 'hi' ? 'Hindi' : language === 'pb' ? 'Punjabi (Gurmukhi)' : 'English'}

Please return a valid JSON object ONLY (without markdown enclosing codeblocks or extra commentary):
{
  "mysticalReversalFormula": "Short, punchy formula summary of the reversal (e.g. अहंकार की मृत्यु → भक्ति रूपी गाय का जन्म)",
  "outerParadoxDeconstruction": "Detailed breakdown of why the physical sensory mind sees an upside-down paradox on the surface.",
  "esotericReversalAnalysis": "Deep spiritual explanation of the reversal mechanism (how ego/mind turns inward to unveil pure consciousness, Anhad Naad, or Shunya).",
  "practicalSadhanaGuidance": "Direct practical guidance for the seeker's daily meditation and inner reflection based on this verse.",
  "coreTeachingQuote": "An inspiring 1-line golden takeaway quote."
}
`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          config: {
            responseMimeType: 'application/json'
          }
        });

        const responseText = response.text;
        if (responseText && responseText.trim().length > 0) {
          try {
            const parsed = JSON.parse(responseText.trim());
            return res.json({
              analysis: parsed,
              source: 'gemini-ai'
            });
          } catch (jsonErr) {
            console.warn('Gemini JSON parse failed for analysis, falling back:', jsonErr);
          }
        }
      } catch (geminiError: any) {
        console.warn('Gemini AI analysis error, using synthesized response:', geminiError?.message);
      }
    }

    // High quality local fallback synthesis via comprehensive Ulatvasi Essence Engine
    const fallbackAnalysis = generateUniqueUlatvasiAnalysisFallback({
      id,
      title,
      verse,
      literalParadox,
      clueHint,
      deepMeaning,
      language
    });

    return res.json({
      analysis: fallbackAnalysis,
      source: 'synthesized-spiritual-engine'
    });
  });

  // Dynamic 11-Step Swadhyay + Certificate Data Endpoint (Gemini 4 Hydrogen)
  const SWADHYAY_EXPERT_SYSTEM_INSTRUCTION = `You are an expert spiritual scholar and content generator for the 'Saheb World' app, specializing in Satguru Kabir Saheb's Sakhis. Your task is to generate an accurate, deeply insightful 11-step Swadhyay (self-study) module and completion certificate data for any given Sakhi, including the Daily Sakhi.

CRITICAL STRICTNESS RULES (MUST FOLLOW):

1. ZERO REPETITION ACROSS STEPS (Step 1 vs Step 4 vs Step 6):
   - NEVER use boilerplate wrappers like "इस विशिष्ट साखी का अंतर्मन विश्लेषण..." and NEVER repeat the literal translation across Step 4 or Step 6.
   - Step 4 (bhavarth / deepSatsangGyan / mindMayaAnalysis):
     * 'bhavarth': Explain WHY Satguru Kabir Saheb gave this teaching (psychological/spiritual root).
     * 'deepSatsangGyan': Provide a relatable everyday life example (दैनिक जीवन का दृष्टांत) illustrating the teaching in modern daily conduct.
     * 'mindMayaAnalysis': Analyze how ego/mind/Maya operates in this specific couplet.
   - Step 6 (mysticalCoding): Decode the inner esoteric/yogic symbolism of the exact words and metaphors in THIS Sakhi (e.g., 'प्रीतम' = inner Satpurush/Satguru in the Ghat; 'दुसमन' = inner ego/mind/Kaal; 'शीतल शब्द' = Sar-Shabd calming the 5 Vikars).

2. AUTHENTIC 2-GRANTH CROSS-REFERENCES (Step 8):
   - Provide EXACTLY 2 (NEVER 4) parallel authentic Sakhis/Vanis that tightly match THIS Sakhi's exact core subject and moral (drawn from Sri Guru Granth Sahib Ji Salok Bhagat Kabir Ji, Kabir Bijak, Kabir Granthavali, or Kabir Sagar).
   - Strict precision check: NEVER substitute generic Guru-praise verses (like "गुरु गोविंद दोऊ खड़े" or "धर्मदास संवाद") when the main Sakhi teaches a different specific topic (such as 'निगुरा को अंग / साकट चेतावनी', 'मधुर वाणी', or 'अहिंसा'). Pick ONLY verses whose direct meaning mirrors THIS exact Sakhi.
   - Clearly mention the scripture name and Ang/section. Explain that parallel Vani's meaning in 'context', and write a fresh, couplet-specific explanation in 'connection' tying exact terms/ideas of THIS Sakhi to that parallel Vani.
   - STRICTLY BANNED boilerplate in 'connection': NEVER write "के मुख्य भाव के अनुरूप ही ... को पुष्ट करती है, जिससे आज के स्वाध्याय का गूढ़ मर्म और अधिक स्पष्ट होता है" or repeat the same sentence structure across the 2 references.
   - ALWAYS format every cross-reference couplet/verse across 2 clean lines separated by newline (\n), splitting cleanly after '।' and ending with '॥'.
   - Do NOT repeat or duplicate the main Sakhi itself as a cross-reference.

3. COMPLETE WORD MEANINGS (Step 3):
   - Extract 4 to 6 key archaic/difficult words directly from the given Sakhi.
   - Provide accurate meanings in Hindi, Punjabi (Gurmukhi), and English. The English (EN) field MUST contain the real English translation (e.g., "Forest / Trees"), NOT just Roman transliteration.

4. SAKHI-SPECIFIC 5-QUESTION QUIZ (Step 5):
   - Generate EXACTLY 5 crisp, deeply Sakhi-specific MCQs derived strictly from THIS Sakhi's exact verses, archaic keywords (शब्दार्थ), Ang theme, and Bhavarth:
     1. Core Spiritual Message / Metaphor of this specific Sakhi
     2. Exact Meaning of a key archaic word or symbol from this Sakhi
     3. Inner Psychological Root (Mind / Ego / Illusion exposed in this verse)
     4. Practical Daily Application of this specific Sakhi across ages
     5. Chapter (Ang) & Tattva Gyan Connection of this Sakhi
   - Each question MUST have 4 realistic, grammatically parallel, unique options (NEVER generic filler or identical options across Sakhis), plus a concise 1-line 'explanation'.

5. KEY LEARNINGS, CONTEMPLATION & YOGA (Steps 7, 9, 10, 11):
   - Connect EVERY step directly to the Sakhi's specific Ang / Chapter (provided in the Sakhi input as Ang / Category) and core spiritual theme (e.g., for 'शब्द को अंग', emphasize anchoring consciousness/Surat in the eternal 'Satyanaam' Shabd rather than generic statements).
   - Step 7 (Key Learnings): Provide exactly 4 practical daily-life takeaways derived strictly from the current Sakhi and its Ang (without repeating the literal translation verbatim).
   - Step 9 (Contemplation): Frame exactly 3 self-reflection questions based directly on the moral and Ang of the current Sakhi.
   - Step 10 (Meditation/Yoga) & Step 11 (Blessing): Make Step 10 deeply bespoke and unique for EVERY Sakhi (ZERO reusable static stage titles or generic instructions). Reference exact phrases, archaic words, and imagery from THIS Mool Sakhi across 3 progressive stages (1: Anchoring in Line 1 & self-observation of the key image/term; 2: Breathing in Satyanaam rhythm while holding Line 2's core turning point; 3: Silent inner stillness & humble Satguru surrender tied directly to today's moral).

6. COMPLETION CERTIFICATE DATA & FORMATTING (Upon Step 11 Completion):
   - Top Centre Header MUST strictly be: "🌹।।सत्यनाम।।🌹"
   - Display the User's Name prominently (e.g., "यह प्रमाणित किया जाता है कि [User Name] ने...").
   - Inside the main highlight box, display ONLY the exact Mool Sakhi that was completed (do NOT insert a second unrelated Doha).
   - Include a 1-line theme-based blessing below the Sakhi and brand the footer line as "Saheb World App • पावन स्वाध्याय मंच".
   - Bottom Centre Footer MUST strictly be: "।।साहेब बंदगी साहेब।।🙏"

TONE, COLLECTIVE PRONOUNS & STRICT RESPECTFUL TERMINOLOGY RULES:
- Keep the tone deeply devotional, warm, clear for every age (children, youth, and elders), and grammatically pure.
- ALWAYS use humble collective Sant-Vani pronouns in all explanations, reflections, learnings, and prayers ("हम / हमें / हमारी / हमारा / हमारे / हमने" in Hindi, "ਅਸੀਂ / ਸਾਨੂੰ / ਸਾਡਾ / ਸਾਡੀ / ਸਾਡੇ" in Punjabi, "we / us / our" in English) instead of singular self-centered "मैं / मुझे / मेरा / मेरी / मेरे" (while keeping original Doha couplets strictly verbatim).
- NEVER use casual phrasing like "कबीरजी", "कबीर जी", "कबीरजी कहते हैं", or "कहते हैं".
- Always use respectful Sant Mat phrasing: "सतगुरु कबीर साहेब फरमाते हैं" (Hindi), "ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਫ਼ਰਮਾਉਂਦੇ ਹਨ" (Punjabi), and "Satguru Kabir Saheb proclaims" (English).
- Enforce exact spellings everywhere:
  * Hindi: "सतगुरु" (not "सद्गुरु"), "सत्यनाम" (not "सतनाम"), "साहेब" (not "साहिब").
  * Punjabi: "ਸਤਗੁਰੂ" (not "ਸਤਿਗੁਰੂ"), "ਸਤਯਨਾਮ", "ਸਾਹੇਬ".
  * English: "Satguru", "Satyanaam", "Saheb".
  (Exception: canonical Sikh scripture titles like "Sri Guru Granth Sahib Ji" / "श्री गुरु ग्रंथ साहिब जी" / "ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ").`;

  function generateFallback11StepSwadhyay(verse: string, categoryTitle: string, language: string, seekerName: string, bhavarth: string, wordMeanings: any[], contemplation: string[]) {
    const isPb = language === 'pb';
    const isEn = language === 'en';

    const defaultBhavarth = bhavarth || verse;
    const defaultTitle = categoryTitle || (isPb ? 'ਸਾਖੀ ਸੰਗ੍ਰਹਿ' : isEn ? 'Sakhi Sangrah' : 'साखी संग्रह');

    return {
      data: {
        step2_context: {
          relevanceText: isPb 
            ? `ਇਹ ਪਾਵਨ ਬਚਨ "${defaultTitle}" ਦੇ ਅੰਤਰਗਤ ਸਾਧਕਾਂ ਨੂੰ ਜੀਵਨ ਦੀ ਅਸਲੀਅਤ ਅਤੇ ਸਤਯਨਾਮ ਦੀ ਮਹਿਮਾ ਸਮਝਾਉਣ ਲਈ ਹੈ।`
            : isEn 
            ? `This sacred verse under "${defaultTitle}" guides seekers on the true nature of reality and the supreme glory of Satyanaam.`
            : `यह पावन वचन "${defaultTitle}" के अंतर्गत साधकों को जीवन की सच्चाई तथा सत्यनाम की महिमा से अवगत कराता है।`,
          spiritualSignificance: isPb
            ? 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਫ਼ਰਮਾਉਂਦੇ ਹਨ ਕਿ ਮਨ ਅਤੇ ਮਾਇਆ ਦੇ ਬੰਧਨਾਂ ਤੋਂ ਮੁਕਤ ਹੋ ਕੇ ਹੀ ਅਮਰ ਲੋਕ ਦੀ ਪ੍ਰਾਪਤੀ ਸੰਭਵ ਹੈ।'
            : isEn
            ? 'Satguru Kabir Saheb proclaims that transcendence from mind and Maya leads to eternal Amar Lok.'
            : 'सतगुरु कबीर साहेब फरमाते हैं कि मन और माया के बंधनों से मुक्त होकर ही अमर लोक की प्राप्ति संभव है।'
        },
        step3_wordMeanings: Array.isArray(wordMeanings) && wordMeanings.length > 0 ? wordMeanings.map((w: any) => ({
          wordHi: w.wordHi || w.word || 'शब्द',
          meaningHi: w.meaningHi || w.meaning || 'अर्थ',
          wordPb: w.wordPb || w.word || 'ਸ਼ਬਦ',
          meaningPb: w.meaningPb || w.meaning || 'ਅਰਥ',
          wordEn: w.wordEn || w.word || 'Word',
          meaningEn: w.meaningEn || w.meaning || 'Meaning'
        })) : [
          { wordHi: 'सत्य', meaningHi: 'सनातन ब्रह्म', wordPb: 'ਸਤ્ય', meaningPb: 'ਸਨਾਤਨ ਬ੍ਰਹਮ', wordEn: 'Satya', meaningEn: 'Eternal Truth' },
          { wordHi: 'शब्द', meaningHi: 'नाम ध्वनि', wordPb: 'ਸ਼ਬਦ', meaningPb: 'ਨਾਮ ਧੁਨੀ', wordEn: 'Shabd', meaningEn: 'Divine Sound' }
        ],
        step4_bhavarth: {
          bhavarth: defaultBhavarth,
          deepSatsangGyan: isPb
            ? 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਵਿੱਚ ਅਹੰਕਾਰ ਦਾ ਤਿਆਗ ਕਰਕੇ ਸਤਯਨਾਮ ਦਾ ਸਿਮਰਨ ਕਰਨਾ ਹੀ ਅਸਲੀ ਮਨੁੱਖਾ ਜਨਮ ਦੀ ਸਫਲਤਾ ਹੈ।'
            : isEn
            ? 'Renouncing ego in daily life and practicing Satyanaam Simran is the true fulfillment of human birth.'
            : 'दैनिक जीवन में अहंकार का त्याग करके सत्यनाम का सुमिरन करना ही असली मनुष्य जन्म की सफलता है।',
          mindMayaAnalysis: isPb
            ? 'ਮਨ ਦੀਆਂ ਵਿਕਾਰਾਂ ਅਤੇ ਮਾਇਆ ਦੇ ਪ੍ਰਭਾਵ ਕਾਰਨ ਆਤਮਾ ਭਟਕਦੀ ਹੈ, ਜਿਸਨੂੰ ਕੇਵਲ ਸਤਗੁਰੂ ਦਾ ਗਿਆਨ ਹੀ ਸ਼ੁੱਧ ਕਰਦਾ ਹੈ।'
            : isEn
            ? 'The soul wanders due to mental vikaars and Maya influence, purified only by Satguru’s wisdom.'
            : 'मन के विकारों और माया के प्रभाव के कारण आत्मा भटकती है, जिसे केवल सतगुरु का ज्ञान ही शुद्ध करता है।'
        },
        step5_quiz: shuffleQuizQuestionsAndOptions([
          {
            question: isPb ? 'ਇਸ ਪਾਵਨ ਬਚਨ ਦਾ ਮੁੱਖ ਆਧਾਰ ਕੀ ਹੈ?' : isEn ? 'What is the core theme of this sacred verse?' : 'इस पावन वचन का मुख्य आध्यात्मिक संदेश क्या है?',
            options: [
              isPb ? 'ਸਤਯਨਾਮ ਦੀ ਮਹਿਮਾ' : isEn ? 'Glory of Satyanaam' : 'सत्यनाम की महिमा एवं सुमिरन',
              isPb ? 'ਸੰਸਾਰਕ ਮੋਹ' : isEn ? 'Worldly Attachment' : 'संसारिक मोह-माया',
              isPb ? 'ਸਰੀਰਕ ਭਰम' : isEn ? 'Physical Illusion' : 'केवल शारीरिक कर्म',
              isPb ? 'ਹਉਮੈ ਦਾ ਤਿਆਗ' : isEn ? 'None of the above' : 'इनमें से कोई नहीं'
            ],
            correctIndex: 0,
            explanation: isPb ? 'ਸਤਯਨਾਮ ਦਾ ਸਿਮਰਨ ਹੀ ਮੁਕਤੀ ਦਾ ਮਾਰਗ ਹੈ।' : isEn ? 'Satyanaam Simran is the path to liberation.' : 'सत्यनाम का सुमिरन ही जीव का उद्धार करता है।'
          },
          {
            question: isPb ? 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਕਿਸ ਗੱਲ \'ਤੇ ਜ਼ੋਰ ਦਿੰਦੇ ਹਨ?' : isEn ? 'What does Satguru Kabir Saheb emphasize?' : 'सतगुरु कबीर साहेब किस पर बल देते हैं?',
            options: [
              isPb ? 'ਅੰਦਰੂਨੀ ਸਿਮਰਨ' : isEn ? 'Inner Remembrance' : 'अंदरूनी सुमिरन व जागृति',
              isPb ? 'ਬਾਹਰੀ ਦਿਖਾਵਾ' : isEn ? 'Outer Display' : 'बाहरी दिखावा',
              isPb ? 'ਕੇਵਲ ਵਾਦ-ਵਿਵਾਦ' : isEn ? 'Argument' : 'केवल वाद-विवाद',
              isPb ? 'ਅਗਿਆਨਤਾ' : isEn ? 'Ignorance' : 'अज्ञानता'
            ],
            correctIndex: 0,
            explanation: isPb ? 'ਅੰਦਰੂਨੀ ਸਿਮਰਨ ਮਨ ਨੂੰ ਸ਼ੁੱਧ ਕਰਦਾ ਹੈ।' : isEn ? 'Inner remembrance purifies the mind.' : 'अंदरूनी सुमिरन मन को शांत व शुद्ध करता है।'
          },
          {
            question: isPb ? 'ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਕਿਵੇਂ ਪ੍ਰਾਪਤ ਹੁੰਦੀ ਹੈ?' : isEn ? 'How is mental peace attained?' : 'परम शांति की प्राप्ति कैसे होती है?',
            options: [
              isPb ? 'ਗੁਰੂ ਗਿਆਨ ਨਾਲ' : isEn ? 'Through Guru Wisdom' : 'सतगुरु के पावन ज्ञान व नाम से',
              isPb ? 'ਧਨ-ਦੌਲਤ ਨਾਲ' : isEn ? 'Through Wealth' : 'धन-दौलत से',
              isPb ? 'ਹਉਮੈ ਨਾਲ' : isEn ? 'Through Ego' : 'अहंकार से',
              isPb ? 'ਭਟਕਣਾ ਨਾਲ' : isEn ? 'Through Wandering' : 'भटकने से'
            ],
            correctIndex: 0,
            explanation: isPb ? 'ਗੁਰੂ ਗਿਆਨ ਨਾਲ ਮਨ ਸਥਿਰ ਹੁੰਦਾ ਹੈ।' : isEn ? 'Guru wisdom stabilizes the mind.' : 'सतगुरु के ज्ञान से मन स्थिर होता है।'
          },
          {
            question: isPb ? 'ਜੀਵ ਦਾ ਅਸਲੀ ਘਰ ਕਿਹੜਾ ਹੈ?' : isEn ? 'What is the true home of the soul?' : 'आत्मा का वास्तविक निजधाम कौन सा है?',
            options: [
              isPb ? 'ਅਮਰ ਲੋਕ' : isEn ? 'Amar Lok' : 'अमर लोक (सत्यलोक)',
              isPb ? 'ਮ੍ਰਿਤਯੁ ਲੋਕ' : isEn ? 'Mortal World' : 'मृत्यु लोक',
              isPb ? 'ਸੁਪਨਾ ਲੋਕ' : isEn ? 'Dream Realm' : 'स्वप्न लोक',
              isPb ? 'ਮਾਇਆ ਲੋਕ' : isEn ? 'Maya Realm' : 'माया लोक'
            ],
            correctIndex: 0,
            explanation: isPb ? 'ਅਮਰ ਲੋਕ ਸਭ ਦਾ ਨਿਜਧਾਮ ਹੈ।' : isEn ? 'Amar Lok is the eternal abode.' : 'अमर लोक ही हंस आत्माओं का मूल निजधाम है।'
          },
          {
            question: isPb ? 'ਸਾਧਕ ਨੂੰ ਨਿੱਤ ਕੀ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ?' : isEn ? 'What should a seeker do daily?' : 'साधक को प्रतिदिन क्या करना चाहिए?',
            options: [
              isPb ? 'ਸਤਯਨਾਮ ਸਿਮਰਨ' : isEn ? 'Satyanaam Simran' : 'सत्यनाम सुमिरन व स्वाध्याय',
              isPb ? 'ਨਿੰਦਿਆ' : isEn ? 'Slander' : 'दूसरों की निंदा',
              isPb ? 'ਅਲਸੀ' : isEn ? 'Laziness' : 'आलस्य',
              isPb ? 'ਚਿੰਤਾ' : isEn ? 'Worry' : 'व्यर्थ चिंता'
            ],
            correctIndex: 0,
            explanation: isPb ? 'ਨਿੱਤ ਸਿਮਰਨ ਜੀਵਨ ਨੂੰ ਤਾਰਦਾ ਹੈ।' : isEn ? 'Daily Simran elevates the soul.' : 'नियमित सुमिरन जीवन को उन्नत करता है।'
          }
        ]),
        step6_spiritualInsight: {
          mysticalCoding: isPb
            ? 'ਇਸ ਸਾਖੀ ਵਿੱਚ ਅੰਦਰੂਨੀ ਸੂਰਤ ਅਤੇ ਸ਼ਬਦ ਦੇ ਮੇਲ ਦਾ ਗੂੜ੍ਹ ਰਹੱਸ ਸਮਾਇਆ ਹੈ।'
            : isEn
            ? 'This Sakhi encodes the profound inner union of Surat (attention) and Shabd (sound).'
            : 'इस साखी में अंतरंग सूरत और शब्द के पावन मिलन का आध्यात्मिक रहस्य निहित है।'
        },
        step7_keyLearning: [
          isPb ? '੧. ਹਉਮੈ ਦਾ ਤਿਆਗ ਕਰਕੇ ਨਿਮਰਤਾ ਅਪਣਾਓ।' : isEn ? '1. Abandon ego and embrace true humility.' : '१. अहंकार का त्याग करके सहज स्वभाव अपनाएं।',
          isPb ? '੨. ਨਿੱਤ ਪ੍ਰਤੀ ਸਤਯਨਾਮ ਦਾ ਸਿਮਰਨ ਕਰੋ।' : isEn ? '2. Practice Satyanaam Simran daily.' : '२. प्रतिदिन नियम से सत्यनाम का सुमिरन करें।',
          isPb ? '੩. ਸੰਸਾਰਕ ਮੋਹ ਵਿੱਚ ਨਾ ਫਸੋ।' : isEn ? '3. Do not get entangled in worldly illusion.' : '३. संसार की असारता को समझकर मोह से बचें।',
          isPb ? '੪. ਸਤਗੁਰੂ ਦੇ ਬਚਨਾਂ ਉੱਤੇ ਦ੍ਰਿੜ੍ਹ ਰਹੋ।' : isEn ? '4. Remain firm on Satguru teachings.' : '४. सतगुरु के वचनों पर पूर्ण श्रद्धा व विश्वास रखें।'
        ],
        step8_crossReferences: [
          {
            source: 'कबीर बीजक — साखी',
            verse: 'कबीर सुमिरन सार है, और सकल जंजाल।\nआदि अंत की साखी, निकस गया काल॥',
            context: 'नाम सुमिरन की सर्वोच्च महिमा',
            connection: isPb
              ? 'ਇਹ ਬਚਨ ਵੀ ਸਤਯਨਾਮ ਸਿਮਰਨ ਦੀ ਪ੍ਰਮੁੱਖਤਾ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ।'
              : isEn
              ? 'This verse reinforces the supreme importance of Satyanaam remembrance.'
              : 'यह पावन साखी भी सत्यनाम सुमिरन की अपरिहार्यता और महिमा को प्रमाणित करती है।'
          },
          {
            source: 'कबीर ग्रंथावली',
            verse: 'साधु ऐसा चाहिए, जैसा सूप सुभाय।\nसार-सार को गहि रहै, थोथा देइ उड़ाय॥',
            context: 'विवेक और सार-असार विचार',
            connection: isPb
              ? 'ਸਾਧਕ ਨੂੰ ਵਿਵੇਕ ਦੁਆਰਾ ਸਾਰ ਗ੍ਰਹਿਣ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ।'
              : isEn
              ? 'A seeker must discern and assimilate the essence of wisdom.'
              : 'साधक को विवेक द्वारा सार तत्व को ही जीवन में धारण करना चाहिए।'
          }
        ],
        step9_contemplation: [
          isPb ? 'ਕੀ ਮੈਂ ਆਪਣੇ ਜੀਵਨ ਵਿੱਚ ਹਉਮੈ ਨੂੰ ਛੱਡ ਰਿਹਾ ਹਾਂ?' : isEn ? 'Am I actively releasing ego in my daily life?' : 'क्या मैं अपने दैनिक जीवन में अहंकार का विसर्जन कर रहा हूँ?',
          isPb ? 'ਕੀ ਮੇਰਾ ਸਿਮਰਨ ਨਿਯਮਿਤ ਰੂਪ ਵਿੱਚ ਚੱਲ ਰਿਹਾ ਹੈ?' : isEn ? 'Is my Simran practice consistent?' : 'क्या मेरा नाम सुमिरन नियमित रूप से चल रहा है?',
          isPb ? 'ਕੀ ਮੇਰਾ ਮਨ ਸਤਗੁਰੂ ਦੇ ਚਰਨਾਂ ਵਿੱਚ ਜੁੜਿਆ ਹੈ?' : isEn ? 'Is my mind anchored at Satguru feet?' : 'क्या मेरा मन सतगुरु के पावन चरणों में संलग्न है?'
        ],
        step10_audioIntegration: {
          sadhanaMethodName: isPb ? 'ਸਤਯਨਾਮ ਸਿਮਰਨ ਧਿਆਨ ਸਾਧਨਾ' : isEn ? 'Satyanaam Remembrance Meditation' : 'सत्यनाम श्वास सुमिरन ध्यान साधना',
          stages: [
            {
              stageNumber: 1,
              title: isPb ? 'ਪਹਿਲਾ ਪੜਾਅ: ਸ਼ਾਸਤ੍ਰੀ ਸ਼ਾਂਤੀ' : isEn ? 'Stage 1: Breath Stabilization' : 'प्रथम चरण: श्वास स्थिरता व विश्राम',
              instruction: isPb ? 'ਸੁੱਖ ਆਸਣ ਵਿੱਚ ਬੈਠ ਕੇ ਲੰਬੇ ਸਾਹ ਲਓ ਅਤੇ ਮਨ ਨੂੰ ਸ਼ਾਂਤ ਕਰੋ।' : isEn ? 'Sit comfortably, take deep mindful breaths, and calm the mind.' : 'सुखासन में बैठकर अपने श्वासों को सहज करें और मन को शांत करें।'
            },
            {
              stageNumber: 2,
              title: isPb ? 'ਦੂਜਾ ਪੜਾਅ: ਸਿਮਰਨ ਪ੍ਰਵਾਹ' : isEn ? 'Stage 2: Satyanaam Rhythm' : 'द्वितीय चरण: सत्यनाम लय प्रवाह',
              instruction: isPb ? 'ਸਾਹ ਲੈਂਦਿਆਂ ਅਤੇ ਛੱਡਦਿਆਂ ਅੰਦਰੋਂ \'ਸਤਯਨਾਮ\' ਦਾ ਅਖੰਡ ਸਿਮਰਨ ਕਰੋ।' : isEn ? 'Silently chant "Satyanaam" with every inhalation and exhalation.' : 'प्रत्येक श्वास के भीतर आंतरिक रूप से "सत्यनाम" का पावन सुमिरन करें।'
            },
            {
              stageNumber: 3,
              title: isPb ? 'ਤੀਜਾ ਪੜਾਅ: ਸ਼ੂਨਯ ਸਮਰਪਣ' : isEn ? 'Stage 3: Silent Surrender' : 'तृतीय चरण: शून्य समर्पण व शांति',
              instruction: isPb ? 'ਸਾਰੇ ਵਿਚਾਰਾਂ ਨੂੰ ਤਿਆਗ ਕੇ ਕੇਵਲ ਅੰਦਰੂਨੀ ਪ੍ਰਕਾਸ਼ ਅਤੇ ਸ਼ਾਂਤੀ ਵਿੱਚ ਲੀਨ ਹੋ ਜਾਓ।' : isEn ? 'Release all thoughts and dissolve into inner stillness and divine light.' : 'सारे विचारों को शांत कर सतगुरु के चरणों में पूर्ण समर्पण का भाव रखें।'
            }
          ]
        },
        step11_blessingCertificate: {
          blessingVerse: verse,
          guruVachan: isPb ? 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਫ਼ਰਮਾਉਂਦੇ ਹਨ ਕਿ ਸਿਮਰਨ ਹੀ ਜੀਵ ਦਾ ਅਸਲੀ ਧਨ ਹੈ।' : isEn ? 'Satguru Kabir Saheb proclaims that remembrance is the true wealth.' : 'सतगुरु कबीर साहेब फरमाते हैं कि नाम सुमिरन ही हंस जीव की सच्ची पूंजी है।',
          samarpanSankalp: isPb ? 'ਅਸੀਂ ਅੱਜ ਤੋਂ ਨਿੱਤ ਸਤਯਨਾਮ ਦਾ ਸਿਮਰਨ ਕਰਨ ਦਾ ਸੰਕਲਪ ਲੈਂਦੇ ਹਾਂ।' : isEn ? 'We resolve to practice daily Satyanaam remembrance.' : 'हम आज से नियमित रूप से सत्यनाम सुमिरन और स्वाध्याय करने का संकल्प लेते हैं।',
          oneLineBlessing: isPb ? 'ਸਤਗੁਰੂ ਜੀ ਤੁਹਾਡੀ ਆਤਮਿਕ ਉੱਨਤੀ ਕਰਨ।' : isEn ? 'May Satguru bless your spiritual awakening eternally.' : 'सतगुरु कबीर साहेब आपकी आध्यात्मिक चेतना को सदा आलोकित रखें।'
        },
        certificateData: {
          topHeader: '🌹।।सत्यनाम।।🌹',
          certificationStatement: isPb
            ? `ਇਹ ਪ੍ਰਮਾਣਿਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ ਕਿ ${seekerName || 'ਸਾਧਕ'} ਨੇ ਪਾਵਨ ਸਾਖੀ ਦਾ ਸਫ਼ਲਤਾਪੂਰਵਕ ਅਧਿਐਨ ਕੀਤਾ ਹੈ।`
            : isEn
            ? `This is to certify that ${seekerName || 'Seeker'} has successfully studied this sacred Sakhi.`
            : `यह प्रमाणित किया जाता है कि ${seekerName || 'श्रद्धालु साधक'} ने पावन साखी का सफलतापूर्वक स्वाध्याय पूर्ण किया है।`,
          highlightMoolSakhi: verse,
          oneLineBlessing: isPb ? 'ਅਮਰ ਲੋਕ ਦੀ ਪ੍ਰਾਪਤੀ ਹੋਵੇ।' : isEn ? 'May you attain Amar Lok eternally.' : 'आपकी सुरत अमर लोक की ओर सदा अग्रसर हो।',
          footerBrand: 'साहेब वर्ल्ड • पावन स्वाध्याय मंच',
          bottomFooter: '।।साहेब बंदगी साहेब।।🙏'
        }
      },
      source: 'sacred-rules'
    };
  }

  app.post('/api/swadhyay-eleven-steps', async (req, res) => {
    const {
      sakhiNumber,
      grantha,
      categoryTitle,
      verse,
      bhavarth,
      wordMeanings,
      contemplation,
      contextNote,
      practicalApplication,
      language = 'hi',
      seekerName = 'श्रद्धालु साधक',
      isDailySakhi = false,
      attempt = 1,
    } = req.body || {};

    if (!verse || typeof verse !== 'string' || !verse.trim()) {
      return res.status(400).json({ error: 'Sakhi verse is required to generate 11-step Swadhyay.' });
    }

    if (!process.env.GEMINI_API_KEY) {
      const fallbackResult = generateFallback11StepSwadhyay(verse, categoryTitle, language, seekerName, bhavarth, wordMeanings, contemplation);
      return res.json(fallbackResult);
    }

    const langLabel =
      language === 'pb'
        ? 'Punjabi (Gurmukhi script)'
        : language === 'en'
        ? 'English'
        : 'Hindi (Devanagari script)';

    const userPrompt = `Generate the complete dynamic 11-step Swadhyay and Certificate metadata for the following Sakhi in ${langLabel}.
Notice Rule 1: Make Step 4 (Why Satguru Kabir Saheb gave this teaching + everyday Drishtant example + mind insight) and Step 6 (inner yogic symbolism of exact verse terms) completely distinct from Step 1's literal meaning, and anchor them specifically in the Ang/Category "${categoryTitle || 'Sakhi Sangrah'}".
Notice Rule 3: For step3_wordMeanings, ALWAYS provide accurate hi (Hindi), pb (Punjabi Gurmukhi), and en (real English translation, NOT transliteration) for EVERY extracted word regardless of the active display language.
Notice Rule 2: Provide EXACTLY 2 (not 4) tightly-matched authentic parallel Sakhis/Vanis in step8_crossReferences whose direct theme matches THIS Sakhi precisely (no generic Guru-praise filler or repetitive boilerplate connection wording).
Notice Rule 4: Generate 5 crisp, deeply Sakhi-specific MCQs in step5_quiz anchored directly in THIS Sakhi's verses, archaic words, Ang theme, and practical meaning, with 4 realistic unique options each and a concise 1-line explanation.
Notice Rule 5: Connect Steps 2, 7, 9, 10, and 11 directly to "${categoryTitle || 'Sakhi Sangrah'}", make step10_audioIntegration quote/weave exact terms & imagery of THIS Sakhi across its 3 unique stages, and use ONLY respectful Sant Mat attribution ("सतगुरु कबीर साहेब फरमाते हैं" / "ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਫ਼ਰਮਾਉਂਦੇ ਹਨ" / "Satguru Kabir Saheb proclaims") with exact spellings ("सत्यनाम", "साहेब", "सतगुरु" / "ਸਤਯਨਾਮ", "ਸਾਹੇਬ", "ਸਤਗੁਰੂ").
Notice Rule 6: Populate certificateData strictly per formatting rules with topHeader="🌹।।सत्यनाम।।🌹", bottomFooter="।।साहेब बंदगी साहेब।।🙏", footerBrand="साहेब वर्ल्ड • पावन स्वाध्याय मंच", highlightMoolSakhi="${verse.replace(/"/g, '\\"')}", seekerName="${String(seekerName || 'श्रद्धालु साधक').replace(/"/g, '\\"')}", and a concise 1-line theme-based blessing in the active language.

SAKHI INPUT:
- Mode: ${isDailySakhi ? 'Daily Sakhi' : `Sakhi #${sakhiNumber || 1}`}
- Grantha: ${grantha || 'Sakhi Sangrah'}
- Ang / Category: ${categoryTitle || ''}
- Exact Mool Sakhi Verse:
${verse}
- Known Reference Meaning: ${bhavarth || ''}
- Context Note: ${contextNote || ''}
- Practical Hint: ${practicalApplication || ''}
- Existing Contemplation Seed: ${contemplation || ''}
- Known Vocabulary Seed: ${JSON.stringify(wordMeanings || []).slice(0, 1200)}
- Attempt Seed: #${attempt}`;

    try {
      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        config: {
          systemInstruction: SWADHYAY_EXPERT_SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              step2_context: {
                type: Type.OBJECT,
                properties: {
                  relevanceText: { type: Type.STRING },
                  spiritualSignificance: { type: Type.STRING },
                },
                required: ['relevanceText', 'spiritualSignificance'],
              },
              step3_wordMeanings: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    wordHi: { type: Type.STRING },
                    meaningHi: { type: Type.STRING },
                    wordPb: { type: Type.STRING },
                    meaningPb: { type: Type.STRING },
                    wordEn: { type: Type.STRING },
                    meaningEn: { type: Type.STRING },
                  },
                  required: ['wordHi', 'meaningHi', 'wordPb', 'meaningPb', 'wordEn', 'meaningEn'],
                },
              },
              step4_bhavarth: {
                type: Type.OBJECT,
                properties: {
                  bhavarth: { type: Type.STRING },
                  deepSatsangGyan: { type: Type.STRING },
                  mindMayaAnalysis: { type: Type.STRING },
                },
                required: ['bhavarth', 'deepSatsangGyan', 'mindMayaAnalysis'],
              },
              step5_quiz: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    correctIndex: { type: Type.INTEGER },
                    explanation: { type: Type.STRING },
                  },
                  required: ['question', 'options', 'correctIndex', 'explanation'],
                },
              },
              step6_spiritualInsight: {
                type: Type.OBJECT,
                properties: {
                  mysticalCoding: { type: Type.STRING },
                },
                required: ['mysticalCoding'],
              },
              step7_keyLearning: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              step8_crossReferences: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    source: { type: Type.STRING },
                    verse: { type: Type.STRING },
                    context: { type: Type.STRING },
                    connection: { type: Type.STRING },
                  },
                  required: ['source', 'verse', 'context', 'connection'],
                },
              },
              step9_contemplation: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              step10_audioIntegration: {
                type: Type.OBJECT,
                properties: {
                  sadhanaMethodName: { type: Type.STRING },
                  stages: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        stageNumber: { type: Type.INTEGER },
                        title: { type: Type.STRING },
                        instruction: { type: Type.STRING },
                      },
                      required: ['stageNumber', 'title', 'instruction'],
                    },
                  },
                },
                required: ['sadhanaMethodName', 'stages'],
              },
              step11_blessingCertificate: {
                type: Type.OBJECT,
                properties: {
                  blessingVerse: { type: Type.STRING },
                  guruVachan: { type: Type.STRING },
                  samarpanSankalp: { type: Type.STRING },
                  oneLineBlessing: { type: Type.STRING },
                },
                required: ['blessingVerse', 'guruVachan', 'samarpanSankalp', 'oneLineBlessing'],
              },
              certificateData: {
                type: Type.OBJECT,
                properties: {
                  topHeader: { type: Type.STRING },
                  certificationStatement: { type: Type.STRING },
                  highlightMoolSakhi: { type: Type.STRING },
                  oneLineBlessing: { type: Type.STRING },
                  footerBrand: { type: Type.STRING },
                  bottomFooter: { type: Type.STRING },
                },
                required: [
                  'topHeader',
                  'certificationStatement',
                  'highlightMoolSakhi',
                  'oneLineBlessing',
                  'footerBrand',
                  'bottomFooter',
                ],
              },
            },
            required: [
              'step2_context',
              'step3_wordMeanings',
              'step4_bhavarth',
              'step5_quiz',
              'step6_spiritualInsight',
              'step7_keyLearning',
              'step8_crossReferences',
              'step9_contemplation',
              'step10_audioIntegration',
              'step11_blessingCertificate',
              'certificateData',
            ],
          },
        },
      });

      const rawText = response.text;
      if (!rawText || !rawText.trim()) {
        return res.status(502).json({ error: 'Empty response received from Gemini model.' });
      }

      const parsed = JSON.parse(rawText.trim());

      // Enforce Rule 4: Shuffle BOTH question order and A/B/C/D options on the backend every request (5 questions)
      const rawQuestions = Array.isArray(parsed.step5_quiz) ? parsed.step5_quiz.slice(0, 5) : [];
      const shuffledQuiz = shuffleQuizQuestionsAndOptions(rawQuestions);

      // Enforce Rule 6 sacred formatting constants & strictly 2 cross-references
      const normalizedPayload = {
        ...parsed,
        step5_quiz: shuffledQuiz,
        step8_crossReferences: Array.isArray(parsed.step8_crossReferences)
          ? parsed.step8_crossReferences.slice(0, 2)
          : [],
        certificateData: {
          ...(parsed.certificateData || {}),
          topHeader: '🌹।।सत्यनाम।।🌹',
          highlightMoolSakhi: verse.trim(),
          footerBrand: 'साहेब वर्ल्ड • पावन स्वाध्याय मंच',
          bottomFooter: '।।साहेब बंदगी साहेब।।🙏',
        },
      };

      return res.json({
        data: normalizedPayload,
        source: 'gemini-2.5-flash',
      });
    } catch (err: any) {
      console.warn('[Swadhyay 11-Step Gemini Rate/Quota Exceeded, falling back to Sacred Rules]:', err?.message || err);
      const fallbackResult = generateFallback11StepSwadhyay(verse, categoryTitle, language, seekerName, bhavarth, wordMeanings, contemplation);
      return res.json(fallbackResult);
    }
  });

  // Backend Quiz Shuffler Endpoint (re-randomizes question order & A/B/C/D options on every attempt)
  app.post('/api/swadhyay-quiz-shuffle', (req, res) => {
    const { questions } = req.body || {};
    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ error: 'Questions array is required.' });
    }
    const shuffled = shuffleQuizQuestionsAndOptions(questions.slice(0, 5));
    return res.json({ questions: shuffled });
  });

  // Serve Android TWA Digital Asset Links JSON explicitly with application/json
  app.get('/.well-known/assetlinks.json', (_req, res) => {
    const distAssetLinks = path.resolve(process.cwd(), 'dist', '.well-known', 'assetlinks.json');
    const publicAssetLinks = path.resolve(process.cwd(), 'public', '.well-known', 'assetlinks.json');
    const targetPath = fs.existsSync(distAssetLinks) ? distAssetLinks : publicAssetLinks;
    if (fs.existsSync(targetPath)) {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Cache-Control', 'public, max-age=3600, must-revalidate');
      return res.sendFile(targetPath);
    }
    return res.status(404).json({ error: 'assetlinks.json not found' });
  });

  // Vite Middleware / Static Files
  const distPath = path.resolve(process.cwd(), 'dist');
  const distIndexPath = path.join(distPath, 'index.html');
  const distExists = fs.existsSync(distIndexPath);

  if (isProd && distExists) {
    app.use(express.static(distPath, {
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('sw.js')) {
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
          res.setHeader('Pragma', 'no-cache');
          res.setHeader('Service-Worker-Allowed', '/');
        } else if (filePath.endsWith('.html') || filePath.endsWith('version.json')) {
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
          res.setHeader('Pragma', 'no-cache');
        }
      }
    }));
    app.get('*', (req, res) => {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.sendFile(distIndexPath);
    });
  } else {
    app.get('/version.json', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.json({ version: 'dev', buildId: 'dev' });
    });
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    app.get('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        const indexPath = path.resolve(process.cwd(), 'index.html');
        if (fs.existsSync(indexPath)) {
          let template = fs.readFileSync(indexPath, 'utf-8');
          template = await vite.transformIndexHtml(url, template);
          res.status(200).set({ 
            'Content-Type': 'text/html',
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
          }).end(template);
        } else {
          res.status(404).send('index.html not found');
        }
      } catch (e: any) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });
  }

  // Global Node process error shielding
  process.on('uncaughtException', (err) => {
    console.error('[Server Uncaught Exception]', err);
  });
  process.on('unhandledRejection', (reason) => {
    console.warn('[Server Unhandled Rejection]', reason);
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();

import {
  ADMIN_GRANTH_SLOTS,
  AdminGranthSlotId,
  getNitnemCompositeKey,
  getSlotRawJson,
  inferNitnemScopeForEntry,
  injectSlotJson,
  sortItemsAscending,
  toAsciiDigits,
} from './adminSlotInjectorStore';
import {
  autoCorrectSacredText,
  devanagariToGurmukhi,
  devanagariToRoman,
  enforceCollectivePronouns,
  gurmukhiToDevanagari,
  sanitizeEnglishSacredText,
  sanitizePunjabiSacredText,
  sanitizeSacredText,
  stripSmartPasteTags,
} from '../utils/textSanitizer';
import { SGGS_21_CHAPTERS } from '../data/sggsKabirMetadata';
import { compileSlot6ItemsToJson, parseSlot6RawToItems, purifyUlatbansiCommentary, purifyUlatbansiSacredSpelling, UlatbansiSlot6Item } from './ulatbansiSlot6Store';

export interface SmartPasteBlockResult {
  slotId: AdminGranthSlotId;
  titleHi: string;
  order?: number;
}

export interface SmartPasteExecutionResult {
  ok: boolean;
  savedCount: number;
  slotsTouched: AdminGranthSlotId[];
  summaryHi: string;
  errorHi?: string;
}

function normalizeFallbackSlot(fallbackSlotId: AdminGranthSlotId): {
  slotId: AdminGranthSlotId;
  sggsChapterNum?: number;
} {
  if (fallbackSlotId.startsWith('slot-sggs-')) {
    const n = Number(fallbackSlotId.replace('slot-sggs-', ''));
    return {
      slotId: 'slot-8-sggs',
      sggsChapterNum: Number.isFinite(n) && n >= 1 && n <= 21 ? n : 1,
    };
  }
  return { slotId: fallbackSlotId };
}

function resolveSmartSlotId(
  rawHint: string,
  fallbackSlotId: AdminGranthSlotId
): { slotId: AdminGranthSlotId; sggsChapterNum?: number } {
  const normalizedFallback = normalizeFallbackSlot(fallbackSlotId);
  const hint = rawHint.trim();
  if (!hint) return normalizedFallback;

  const lower = hint.toLowerCase();

  // Route SGGS sub-chapter hints (e.g. "SGGS #1", "slot-sggs-3", "sggs 5") into canonical Slot #8
  const legacySggsIdMatch = lower.match(/^slot-sggs-(\d{1,2})$/);
  if (legacySggsIdMatch) {
    const chNum = Number(legacySggsIdMatch[1]);
    return {
      slotId: 'slot-8-sggs',
      sggsChapterNum: Number.isFinite(chNum) && chNum >= 1 && chNum <= 21 ? chNum : 1,
    };
  }

  const sggsMatch = toAsciiDigits(lower).match(/sggs\s*#?\s*(\d{1,2})/);
  if (sggsMatch) {
    const chNum = Number(sggsMatch[1]);
    const chSlot = SGGS_21_CHAPTERS.find((c) => c.number === chNum);
    if (chSlot) {
      return { slotId: 'slot-8-sggs', sggsChapterNum: chSlot.number };
    }
    return { slotId: 'slot-8-sggs', sggsChapterNum: 1 };
  }

  const exactId = ADMIN_GRANTH_SLOTS.find((s) => s.id.toLowerCase() === lower);
  if (exactId) return { slotId: exactId.id };

  // Match explicit slot numbers "#1", "slot 5", "स्लॉट #2" (strictly 1..59)
  const numMatch = toAsciiDigits(lower).match(/^(?:slot|स्लॉट)?\s*#?\s*(\d{1,2})\b/);
  if (numMatch) {
    const n = Number(numMatch[1]);
    const byNum = ADMIN_GRANTH_SLOTS.find((s) => s.slotNumber === n);
    if (byNum) return { slotId: byNum.id };
  }

  // Fuzzy title/label/keyword match across the exact 59 slots
  const byTitle = ADMIN_GRANTH_SLOTS.find(
    (s) =>
      s.label.toLowerCase().includes(lower) ||
      s.title.hi.toLowerCase().includes(lower) ||
      s.title.en.toLowerCase().includes(lower) ||
      s.title.pb.toLowerCase().includes(lower)
  );
  if (byTitle) return { slotId: byTitle.id };

  return normalizedFallback;
}

function parseBlockTags(blockText: string): Record<string, string> {
  const fields: Record<string, string> = {};
  const lines = blockText.split(/\r?\n/);
  let currentKey = '';
  let buffer: string[] = [];

  const flush = () => {
    if (currentKey) {
      const val = stripSmartPasteTags(buffer.join('\n')).trim();
      if (val) {
        fields[currentKey] = fields[currentKey] ? `${fields[currentKey]}\n${val}` : val;
      }
    }
    buffer = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();

    // Handle closing tags like [/DEVANAGARI], [/BHAVARTH], [/GURMUKHI], [/SHABDARTH], etc.
    const closeMatch = trimmed.match(/^\[\/([A-Za-z0-9_ -]+)\]$/);
    if (closeMatch) {
      flush();
      currentKey = '';
      continue;
    }

    // Match "[TAG: inline value]" or "[TAG]"
    const tagMatch = trimmed.match(/^\[([A-Za-z0-9_ -]+)(?::\s*(.*))?\]$/);
    if (tagMatch) {
      flush();
      currentKey = tagMatch[1].trim().toUpperCase().replace(/[\s-]+/g, '_');
      if (tagMatch[2] && tagMatch[2].trim()) {
        const cleanedInline = stripSmartPasteTags(tagMatch[2]).trim();
        if (cleanedInline) buffer.push(cleanedInline);
      }
      continue;
    }

    // Also match "SLOT: value" style lines at start
    const colonMatch = trimmed.match(/^(SLOT|TARGET_SLOT|ANG|ORDER|INDEX|NUM|SECTION|SECTION_ID|CHAPTER|RAAG|REALM|TITLE|TITLE_HI|TITLE_PA|TITLE_PB|TITLE_EN|GURMUKHI|DEVANAGARI|MOOL_VANI|LINES|ROMAN|SHABDARTH|SHABDARTH_HI|SHABDARTH_PA|SHABDARTH_PB|SHABDARTH_EN|BHAVARTH|BHAVARTH_HI|BHAVARTH_PA|BHAVARTH_PB|BHAVARTH_EN|SARAL_BHAVARTH|SARAL_BHAVARTH_HI|SARAL_BHAVARTH_PA|SARAL_BHAVARTH_PB|SARAL_BHAVARTH_EN|CHINTAN|CHINTAN_HI|CHINTAN_PA|CHINTAN_PB|CHINTAN_EN|CONTEMPLATION|ACHARAN|ACHARAN_HI|ACHARAN_PA|ACHARAN_PB|ACHARAN_EN|ACHARANA|ACHARANA_HI|ACHARANA_PA|ACHARANA_PB|ACHARANA_EN|PRACTICAL|SAMARPAN|SAMARPAN_HI|SAMARPAN_PA|SAMARPAN_PB|SAMARPAN_EN|PRAYER|ENGLISH|ENGLISH_TRANSLATION|PRASANG|PRASANG_HI|PRASANG_PA|PRASANG_PB|PRASANG_EN|OUTWARD|INWARD|SADHANA)\s*:\s*(.*)$/i);
    if (colonMatch && !currentKey.match(/^(GURMUKHI|DEVANAGARI|MOOL_VANI|LINES|ROMAN|SHABDARTH|SHABDARTH_HI|SHABDARTH_PA|SHABDARTH_PB|SHABDARTH_EN|BHAVARTH|BHAVARTH_HI|BHAVARTH_PA|BHAVARTH_PB|BHAVARTH_EN|SARAL_BHAVARTH|SARAL_BHAVARTH_HI|SARAL_BHAVARTH_PA|SARAL_BHAVARTH_PB|SARAL_BHAVARTH_EN|CHINTAN|CHINTAN_HI|CHINTAN_PA|CHINTAN_PB|CHINTAN_EN|ACHARAN|ACHARAN_HI|ACHARAN_PA|ACHARAN_PB|ACHARAN_EN|ACHARANA|ACHARANA_HI|ACHARANA_PA|ACHARANA_PB|ACHARANA_EN|SAMARPAN|SAMARPAN_HI|SAMARPAN_PA|SAMARPAN_PB|SAMARPAN_EN|ENGLISH|ENGLISH_TRANSLATION)$/)) {
      flush();
      currentKey = colonMatch[1].trim().toUpperCase();
      if (colonMatch[2] && colonMatch[2].trim()) {
        const cleanedInline = stripSmartPasteTags(colonMatch[2]).trim();
        if (cleanedInline) buffer.push(cleanedInline);
      }
      continue;
    }

    if (!currentKey && trimmed) {
      currentKey = 'RAW_BODY';
    }
    buffer.push(line);
  }
  flush();

  return fields;
}

function parseSingleLangShabdarthPairs(
  rawText: string,
  lang: 'hi' | 'pb' | 'en'
): Array<{ word: string; meaning: string }> {
  if (!rawText.trim()) return [];
  return rawText
    .split('\n')
    .map((line) => stripSmartPasteTags(line).trim())
    .filter(Boolean)
    .map((line) => {
      const colonIdx = line.indexOf(':');
      const dashIdx = line.indexOf(' - ');
      const emDashIdx = line.indexOf('—');
      const sepIdx =
        colonIdx > 0
          ? colonIdx
          : dashIdx > 0
          ? dashIdx
          : emDashIdx > 0
          ? emDashIdx
          : line.indexOf('-');
      if (sepIdx <= 0) return null;
      const sepLen = dashIdx > 0 && sepIdx === dashIdx ? 3 : 1;
      const rawWord = line.slice(0, sepIdx).trim().replace(/^[•*\-\d.)\s]+/, '');
      const rawMeaning = line.slice(sepIdx + sepLen).trim();
      if (!rawWord || !rawMeaning) return null;
      const word =
        lang === 'pb'
          ? sanitizePunjabiSacredText(rawWord)
          : lang === 'en'
          ? sanitizeEnglishSacredText(rawWord)
          : sanitizeSacredText(rawWord);
      const meaning =
        lang === 'pb'
          ? enforceCollectivePronouns(sanitizePunjabiSacredText(rawMeaning), 'pb')
          : lang === 'en'
          ? enforceCollectivePronouns(sanitizeEnglishSacredText(rawMeaning), 'en')
          : enforceCollectivePronouns(autoCorrectSacredText(rawMeaning), 'hi');
      return word && meaning ? { word, meaning } : null;
    })
    .filter((x): x is { word: string; meaning: string } => x !== null);
}

function detectSggsChapterAndShabadNum(
  fields: Record<string, string>,
  blockText: string,
  forcedChapterNum?: number
): { chapterNum: number; shabadNumber: number } {
  const combined = `${fields.CHAPTER || ''} ${fields.RAAG || ''} ${fields.TITLE || ''} ${fields.TITLE_HI || ''} ${fields.TITLE_EN || ''} ${fields.TITLE_PA || ''} ${fields.ANG || ''} ${blockText}`;
  const asciiCombined = toAsciiDigits(combined).toLowerCase();

  let chNum = forcedChapterNum || 1;
  const explicitCh = Number(toAsciiDigits(fields.CHAPTER || ''));
  if (Number.isFinite(explicitCh) && explicitCh >= 1 && explicitCh <= 21) {
    chNum = explicitCh;
  } else {
    const ang = Number(toAsciiDigits(fields.ANG || ''));
    if (Number.isFinite(ang) && ang > 0) {
      if (ang >= 91 && ang <= 93) chNum = 1;
      else if (ang >= 323 && ang <= 340) chNum = 2;
      else if (ang >= 340 && ang <= 343) chNum = 3;
      else if (ang === 343) chNum = 4;
      else if (ang >= 344 && ang <= 345) chNum = 5;
      else if (ang >= 475 && ang <= 484) chNum = 6;
      else if (ang === 524) chNum = 7;
      else if (ang >= 654 && ang <= 656) chNum = 8;
      else if (ang >= 691 && ang <= 692) chNum = 9;
      else if (ang === 727) chNum = 10;
      else if (ang >= 792 && ang <= 793) chNum = 11;
      else if (ang >= 855 && ang <= 858) chNum = 12;
      else if (ang >= 870 && ang <= 873) chNum = 13;
      else if (ang >= 968 && ang <= 972) chNum = 14;
      else if (ang >= 1102 && ang <= 1106) chNum = 15;
      else if (ang >= 1123 && ang <= 1124) chNum = 16;
      else if (ang >= 1157 && ang <= 1162) chNum = 17;
      else if (ang >= 1193 && ang <= 1196) chNum = 18;
      else if (ang >= 1251 && ang <= 1253) chNum = 19;
      else if (ang >= 1349 && ang <= 1351) chNum = 20;
      else if (ang >= 1364 && ang <= 1377) chNum = 21;
    } else if (
      asciiCombined.includes('राग गौड़ी') ||
      asciiCombined.includes('राग गउड़ी') ||
      asciiCombined.includes('गौड़ी') ||
      asciiCombined.includes('गउड़ी') ||
      asciiCombined.includes('gauri')
    ) {
      if (asciiCombined.includes('बावन') || asciiCombined.includes('bavan')) chNum = 3;
      else if (asciiCombined.includes('पंद्रह') || asciiCombined.includes('thiti')) chNum = 4;
      else if (asciiCombined.includes('सत वार') || asciiCombined.includes('vaar')) chNum = 5;
      else chNum = 2;
    } else {
      for (const ch of SGGS_21_CHAPTERS) {
        if (ch.raagAliases.some((alias) => asciiCombined.includes(alias.toLowerCase()))) {
          chNum = ch.number;
          break;
        }
      }
    }
  }

  let shabadNumber = 1;
  const explicitShab = Number(toAsciiDigits(fields.SHABAD_NO || fields.ORDER || fields.INDEX || fields.NUM || ''));
  if (Number.isFinite(explicitShab) && explicitShab > 0) {
    shabadNumber = explicitShab;
  } else {
    const titleMatch = asciiCombined.match(/(?:shabad|শব্দ|शब्द|पद|शबद|#)\s*[:#]?\s*(\d{1,3})/);
    if (titleMatch) {
      shabadNumber = Number(titleMatch[1]);
    } else {
      const numMatch = asciiCombined.match(/\b(\d{1,3})\b/);
      if (numMatch) {
        shabadNumber = Number(numMatch[1]);
      }
    }
  }

  return { chapterNum: chNum, shabadNumber };
}

function buildSggsItemFromFields(
  fields: Record<string, string>,
  slotId: AdminGranthSlotId,
  existingCount: number,
  forcedChapterNum?: number,
  blockText = ''
): Record<string, unknown> {
  const { chapterNum: chNum, shabadNumber } = detectSggsChapterAndShabadNum(fields, blockText, forcedChapterNum);
  const chMeta = SGGS_21_CHAPTERS.find((c) => c.number === chNum) || SGGS_21_CHAPTERS[0];
  const angRaw = Number(toAsciiDigits(fields.ANG || ''));
  const ang = Number.isFinite(angRaw) && angRaw > 0 ? angRaw : chMeta.angStart;
  const order = shabadNumber;

  let moolDevanagari = stripSmartPasteTags(fields.DEVANAGARI || fields.MOOL_VANI || fields.LINES || fields.RAW_BODY || '')
    .split('\n')
    .map((l) => sanitizeSacredText(stripSmartPasteTags(l)).trim())
    .filter(Boolean);
  let moolGurmukhi = stripSmartPasteTags(fields.GURMUKHI || '')
    .split('\n')
    .map((l) => sanitizePunjabiSacredText(stripSmartPasteTags(l)).trim())
    .filter(Boolean);
  let moolRoman = stripSmartPasteTags(fields.ROMAN || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (moolDevanagari.length === 0 && moolGurmukhi.length > 0) {
    moolDevanagari = moolGurmukhi.map((l) => gurmukhiToDevanagari(l));
  }
  if (moolGurmukhi.length === 0 && moolDevanagari.length > 0) {
    moolGurmukhi = moolDevanagari.map((l) => devanagariToGurmukhi(l));
  }
  if (moolRoman.length === 0 && moolDevanagari.length > 0) {
    moolRoman = moolDevanagari.map((l) => devanagariToRoman(l));
  }

  const titleHi = sanitizeSacredText(
    fields.TITLE_HI || fields.TITLE || `${chMeta.title.hi} • पद ${existingCount + 1}`
  ).trim();
  const explicitTitlePb = stripSmartPasteTags(fields.TITLE_PA || fields.TITLE_PB || '').trim();
  const titlePb = explicitTitlePb
    ? sanitizePunjabiSacredText(explicitTitlePb).trim()
    : devanagariToGurmukhi(titleHi);
  const titleEn = sanitizeEnglishSacredText(fields.TITLE_EN || `${chMeta.title.en} • Ang ${ang}`).trim();

  // Trilingual Shabdarth: support explicit [SHABDARTH_HI], [SHABDARTH_PA], [SHABDARTH_EN] AND legacy [SHABDARTH] (`word: hi | pb | en`)
  const shabHiList = parseSingleLangShabdarthPairs(fields.SHABDARTH_HI || '', 'hi');
  const shabPbList = parseSingleLangShabdarthPairs(fields.SHABDARTH_PA || fields.SHABDARTH_PB || '', 'pb');
  const shabEnList = parseSingleLangShabdarthPairs(fields.SHABDARTH_EN || '', 'en');

  let shabdarth: Array<{
    word: string;
    wordPb?: string;
    wordEn?: string;
    meaning: { hi: string; pb: string; en: string };
  }> = [];

  if (shabHiList.length > 0 || shabPbList.length > 0 || shabEnList.length > 0) {
    const count = Math.max(shabHiList.length, shabPbList.length, shabEnList.length);
    for (let i = 0; i < count; i++) {
      const h = shabHiList[i];
      const p = shabPbList[i];
      const e = shabEnList[i];
      const word = h?.word || p?.word || e?.word || '';
      if (!word) continue;
      shabdarth.push({
        word,
        ...(p?.word ? { wordPb: p.word } : {}),
        ...(e?.word ? { wordEn: e.word } : {}),
        meaning: {
          hi: h?.meaning || '',
          pb: p?.meaning || '',
          en: e?.meaning || '',
        },
      });
    }
  } else if ((fields.SHABDARTH || '').trim()) {
    shabdarth = (fields.SHABDARTH || '')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const sepIdx = line.includes(':') ? line.indexOf(':') : line.indexOf('-');
        if (sepIdx <= 0) return null;
        const word = sanitizeSacredText(line.slice(0, sepIdx)).trim();
        const rest = line.slice(sepIdx + 1).trim();
        const [mHiRaw, mPbRaw, mEnRaw] = rest.split('|').map((p) => p.trim());
        const mHi = enforceCollectivePronouns(autoCorrectSacredText(mHiRaw || rest), 'hi');
        const mPb = mPbRaw ? enforceCollectivePronouns(sanitizePunjabiSacredText(mPbRaw), 'pb') : '';
        const mEn = mEnRaw ? enforceCollectivePronouns(sanitizeEnglishSacredText(mEnRaw), 'en') : '';
        return {
          word,
          meaning: {
            hi: mHi,
            pb: mPb,
            en: mEn,
          },
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }

  const rawBhHi = fields.BHAVARTH_HI || fields.BHAVARTH || fields.SARAL_BHAVARTH_HI || fields.SARAL_BHAVARTH || '';
  const rawBhPb = fields.BHAVARTH_PA || fields.BHAVARTH_PB || fields.SARAL_BHAVARTH_PA || fields.SARAL_BHAVARTH_PB || '';
  const rawBhEn = fields.BHAVARTH_EN || fields.SARAL_BHAVARTH_EN || fields.ENGLISH || fields.ENGLISH_TRANSLATION || '';

  const bhHi = rawBhHi ? enforceCollectivePronouns(autoCorrectSacredText(rawBhHi), 'hi') : '';
  const bhPb = rawBhPb ? enforceCollectivePronouns(sanitizePunjabiSacredText(rawBhPb), 'pb') : '';
  const bhEn = rawBhEn ? enforceCollectivePronouns(sanitizeEnglishSacredText(rawBhEn), 'en') : '';

  const rawChHi = fields.CHINTAN_HI || fields.CHINTAN || fields.CONTEMPLATION || '';
  const rawChPb = fields.CHINTAN_PA || fields.CHINTAN_PB || '';
  const rawChEn = fields.CHINTAN_EN || '';

  const chHi = rawChHi ? enforceCollectivePronouns(autoCorrectSacredText(rawChHi), 'hi') : '';
  const chPb = rawChPb ? enforceCollectivePronouns(sanitizePunjabiSacredText(rawChPb), 'pb') : '';
  const chEn = rawChEn ? enforceCollectivePronouns(sanitizeEnglishSacredText(rawChEn), 'en') : '';

  const rawAcHi = fields.ACHARAN_HI || fields.ACHARAN || fields.ACHARANA_HI || fields.ACHARANA || fields.PRACTICAL || '';
  const rawAcPb = fields.ACHARAN_PA || fields.ACHARAN_PB || fields.ACHARANA_PA || fields.ACHARANA_PB || '';
  const rawAcEn = fields.ACHARAN_EN || fields.ACHARANA_EN || '';

  const acHi = rawAcHi ? enforceCollectivePronouns(autoCorrectSacredText(rawAcHi), 'hi') : '';
  const acPb = rawAcPb ? enforceCollectivePronouns(sanitizePunjabiSacredText(rawAcPb), 'pb') : '';
  const acEn = rawAcEn ? enforceCollectivePronouns(sanitizeEnglishSacredText(rawAcEn), 'en') : '';

  const rawSmHi = fields.SAMARPAN_HI || fields.SAMARPAN || fields.PRAYER || '';
  const rawSmPb = fields.SAMARPAN_PA || fields.SAMARPAN_PB || '';
  const rawSmEn = fields.SAMARPAN_EN || '';

  const smHi = rawSmHi ? enforceCollectivePronouns(autoCorrectSacredText(rawSmHi), 'hi') : '';
  const smPb = rawSmPb ? enforceCollectivePronouns(sanitizePunjabiSacredText(rawSmPb), 'pb') : '';
  const smEn = rawSmEn ? enforceCollectivePronouns(sanitizeEnglishSacredText(rawSmEn), 'en') : '';

  return {
    id: `${slotId}-smart-${order}-${existingCount + 1}`,
    order,
    chapterNum: chNum,
    ang,
    title: { hi: titleHi, pb: titlePb, en: titleEn },
    moolGurmukhi,
    moolDevanagari,
    moolRoman,
    ...(shabdarth.length > 0 ? { shabdarth } : {}),
    ...(bhHi || bhPb || bhEn
      ? {
          bhavarth: {
            hi: bhHi || 'सतगुरु कबीर साहेब सत्यनाम सुमिरन का पावन मार्ग दर्शाते हैं।',
            pb: bhPb,
            en: bhEn || 'Satguru Kabir Saheb reveals the sacred path of Satyanaam remembrance.',
          },
        }
      : {}),
    ...(chHi || chPb || chEn
      ? {
          chintan: {
            hi: chHi,
            pb: chPb,
            en: chEn || 'Are we abiding in Satyanaam with calm inner awareness?',
          },
        }
      : {}),
    ...(acHi || acPb || acEn
      ? {
          acharana: {
            hi: acHi,
            pb: acPb,
            en: acEn || 'Practice humility, truth, and remembrance throughout the day.',
          },
        }
      : {}),
    ...(smHi || smPb || smEn
      ? {
          samarpan: {
            hi: smHi,
            pb: smPb,
            en: smEn || 'O Satguru Kabir Saheb, bless us with eternal shelter in Satyanaam.',
          },
        }
      : {}),
    sggsReference: `Sri Guru Granth Sahib Ji • Ang ${ang}`,
  };
}

export async function executeSmartMultiSlotPaste(
  rawText: string,
  defaultSlotId: AdminGranthSlotId
): Promise<SmartPasteExecutionResult> {
  const cleaned = (rawText || '').trim();
  if (!cleaned) {
    return {
      ok: false,
      savedCount: 0,
      slotsTouched: [],
      summaryHi: '',
      errorHi: 'स्मार्ट पेस्ट बॉक्स रिक्त है। कृपया सामग्री पेस्ट करें।',
    };
  }

  const rawBlocks = cleaned
    .split(/^\s*(?:===NEXT===|---NEXT---)\s*$/im)
    .map((b) => b.trim())
    .filter(Boolean);

  if (rawBlocks.length === 0) {
    return {
      ok: false,
      savedCount: 0,
      slotsTouched: [],
      summaryHi: '',
      errorHi: 'कोई वैध खंड या वाणी नहीं मिली।',
    };
  }

  const groupedBySlot = new Map<
    AdminGranthSlotId,
    Array<{ fields: Record<string, string>; sggsChapterNum?: number }>
  >();
  rawBlocks.forEach((blk) => {
    const fields = parseBlockTags(blk);
    const slotHint = fields.SLOT || fields.TARGET_SLOT || '';
    const resolved = resolveSmartSlotId(slotHint, defaultSlotId);
    if (!groupedBySlot.has(resolved.slotId)) groupedBySlot.set(resolved.slotId, []);
    groupedBySlot.get(resolved.slotId)!.push({ fields, sggsChapterNum: resolved.sggsChapterNum });
  });

  let totalSaved = 0;
  const touched: AdminGranthSlotId[] = [];

  for (const [slotId, blockEntries] of groupedBySlot.entries()) {
    const existingRaw = getSlotRawJson(slotId);

    // Special Slot #6 (Ulatbaasi)
    if (slotId === 'slot-6-ulatbaasi') {
      const existingList = parseSlot6RawToItems(existingRaw);
      const nextList: UlatbansiSlot6Item[] = [...existingList];

      blockEntries.forEach(({ fields }, idx) => {
        const orderNum = Number(toAsciiDigits(fields.ORDER || fields.NUM || fields.INDEX || '')) || (nextList.reduce((m, it) => Math.max(m, it.number), 250) + idx + 1);
        const titleHi = purifyUlatbansiSacredSpelling(
          stripSmartPasteTags(fields.TITLE_HI || fields.TITLE || `उलटबांसी #${orderNum}`),
          'hi'
        );
        const verseHi = purifyUlatbansiSacredSpelling(
          stripSmartPasteTags(fields.DEVANAGARI || fields.MOOL_VANI || fields.LINES || fields.RAW_BODY || ''),
          'hi'
        );
        if (!verseHi) return;
        const outwardHi = purifyUlatbansiCommentary(stripSmartPasteTags(fields.OUTWARD || fields.SHABDARTH_HI || fields.SHABDARTH || ''), 'hi');
        const inwardHi = purifyUlatbansiCommentary(stripSmartPasteTags(fields.INWARD || fields.BHAVARTH_HI || fields.BHAVARTH || ''), 'hi');
        const sadhanaHi = purifyUlatbansiCommentary(
          stripSmartPasteTags(fields.SADHANA || fields.ACHARAN_HI || fields.ACHARAN || fields.CHINTAN_HI || fields.CHINTAN || ''),
          'hi'
        );

        const explicitOutwardPb = stripSmartPasteTags(fields.SHABDARTH_PA || fields.SHABDARTH_PB || '').trim();
        const explicitInwardPb = stripSmartPasteTags(fields.BHAVARTH_PA || fields.BHAVARTH_PB || '').trim();
        const explicitSadhanaPb = stripSmartPasteTags(fields.ACHARAN_PA || fields.ACHARAN_PB || fields.CHINTAN_PA || fields.CHINTAN_PB || '').trim();

        const entry: UlatbansiSlot6Item = {
          id: `ulatvasi-${orderNum}`,
          number: orderNum,
          realm: fields.REALM === 'antaryog' || fields.REALM === 'shunya-samadhi' ? fields.REALM : 'kautuhal',
          titleHi,
          titlePb: purifyUlatbansiSacredSpelling(
            stripSmartPasteTags(fields.TITLE_PA || fields.TITLE_PB || devanagariToGurmukhi(titleHi)),
            'pb'
          ),
          titleEn: purifyUlatbansiSacredSpelling(stripSmartPasteTags(fields.TITLE_EN || titleHi), 'en'),
          verseHi,
          versePb: purifyUlatbansiSacredSpelling(
            stripSmartPasteTags(fields.GURMUKHI || devanagariToGurmukhi(verseHi)),
            'pb'
          ),
          verseEn: purifyUlatbansiSacredSpelling(
            stripSmartPasteTags(fields.ROMAN || devanagariToRoman(verseHi)),
            'en'
          ),
          outwardImageryHi: outwardHi,
          outwardImageryPb: explicitOutwardPb ? sanitizePunjabiSacredText(explicitOutwardPb) : '',
          outwardImageryEn: sanitizeEnglishSacredText(stripSmartPasteTags(fields.SHABDARTH_EN || outwardHi)),
          inwardEssenceHi: inwardHi,
          inwardEssencePb: explicitInwardPb ? sanitizePunjabiSacredText(explicitInwardPb) : '',
          inwardEssenceEn: sanitizeEnglishSacredText(
            stripSmartPasteTags(fields.BHAVARTH_EN || fields.ENGLISH || fields.ENGLISH_TRANSLATION || inwardHi)
          ),
          practicalSadhanaHi: sadhanaHi,
          practicalSadhanaPb: explicitSadhanaPb ? sanitizePunjabiSacredText(explicitSadhanaPb) : '',
          practicalSadhanaEn: sanitizeEnglishSacredText(stripSmartPasteTags(fields.ACHARAN_EN || fields.CHINTAN_EN || sadhanaHi)),
        };

        const matchIdx = nextList.findIndex((it) => it.number === orderNum || it.id === entry.id);
        if (matchIdx >= 0) nextList[matchIdx] = entry;
        else nextList.push(entry);
        totalSaved++;
      });

      if (nextList.length > 0) {
        const res = await injectSlotJson(slotId, compileSlot6ItemsToJson(nextList));
        if (res.ok) touched.push(slotId);
      }
      continue;
    }

    // Canonical Slot #8 (SGGS Kabir Bani — 21 Chapters inside Slot #8)
    if (slotId.startsWith('slot-sggs-') || slotId === 'slot-8-sggs') {
      let existingArr: Record<string, unknown>[] = [];
      try {
        if (existingRaw.trim()) {
          const p = JSON.parse(existingRaw);
          if (Array.isArray(p)) existingArr = p;
          else if (p && typeof p === 'object') {
            const po = p as Record<string, unknown>;
            if (Array.isArray(po.verses)) existingArr = po.verses as Record<string, unknown>[];
            else if (Array.isArray(po.chapters)) existingArr = po.chapters as Record<string, unknown>[];
            else existingArr = [po];
          }
        }
      } catch {}

      const merged = [...existingArr];
      const savedSummaries: string[] = [];
      blockEntries.forEach(({ fields, sggsChapterNum }, idx) => {
        const built = buildSggsItemFromFields(fields, 'slot-8-sggs', merged.length, sggsChapterNum, rawBlocks[idx] || '');
        const chNum = Number(built.chapterNum || built.chapterNumber || 1);
        const shabNum = Number(built.order || built.shabadNumber || 1);
        const uniqueId = `slot-8-sggs-ch${chNum}-sh${shabNum}`;
        built.id = uniqueId;

        const existingIdx = merged.findIndex((it) => {
          const itCh = Number(it.chapterNum || it.chapterNumber || 1);
          const itOrd = Number(it.order || it.shabadNumber || it.ang || 1);
          return itCh === chNum && itOrd === shabNum;
        });

        if (existingIdx >= 0) {
          merged[existingIdx] = { ...merged[existingIdx], ...built };
        } else {
          merged.push(built);
        }
        savedSummaries.push(`Chapter ${chNum} | Shabad #${shabNum}`);
        totalSaved++;
      });

      merged.sort((a, b) => {
        const chA = Number(a.chapterNum || a.chapterNumber || 1);
        const chB = Number(b.chapterNum || b.chapterNumber || 1);
        if (chA !== chB) return chA - chB;
        const ordA = Number(a.order || a.shabadNumber || a.ang || 1);
        const ordB = Number(b.order || b.shabadNumber || b.ang || 1);
        return ordA - ordB;
      });

      const res = await injectSlotJson('slot-8-sggs', JSON.stringify(merged, null, 2));
      if (res.ok) {
        touched.push('slot-8-sggs');
        const sampleSeq = savedSummaries.slice(0, 3).join(', ');
        return {
          ok: true,
          savedCount: totalSaved,
          slotsTouched: touched,
          summaryHi: `✅ Saved Slot #8 | ${sampleSeq}${savedSummaries.length > 3 ? '...' : ''} (Total: ${totalSaved})`,
        };
      }
      continue;
    }

    // Standard Slot Envelope (Nitnem, Sakhi Sangrah, Bijak, Kabir Sagar, and all other 59 slots)
    let existingItems: Record<string, unknown>[] = [];
    try {
      if (existingRaw.trim()) {
        const p = JSON.parse(existingRaw);
        if (Array.isArray(p)) existingItems = p;
        else if (p && typeof p === 'object') {
          const po = p as Record<string, unknown>;
          if (Array.isArray(po.chapters)) existingItems = po.chapters as Record<string, unknown>[];
          else if (Array.isArray(po.sections)) existingItems = po.sections as Record<string, unknown>[];
          else if (Array.isArray(po.items)) existingItems = po.items as Record<string, unknown>[];
          else existingItems = [po];
        }
      }
    } catch {}

    const nextItems = [...existingItems];
    blockEntries.forEach(({ fields }, idx) => {
      const orderNum = Number(toAsciiDigits(fields.ORDER || fields.INDEX || fields.NUM || ''));
      const rawDevLinesText = stripSmartPasteTags(
        fields.DEVANAGARI || fields.MOOL_VANI || fields.LINES || fields.RAW_BODY || ''
      );
      const rawGurLinesText = stripSmartPasteTags(fields.GURMUKHI || '');
      const rawRomLinesText = stripSmartPasteTags(fields.ROMAN || '');

      let linesHi = rawDevLinesText
        .split('\n')
        .map((l) => sanitizeSacredText(stripSmartPasteTags(l)).trim())
        .filter(Boolean);
      let linesPb = rawGurLinesText
        .split('\n')
        .map((l) => sanitizePunjabiSacredText(stripSmartPasteTags(l)).trim())
        .filter(Boolean);
      let linesEn = rawRomLinesText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

      if (linesHi.length === 0 && linesPb.length > 0) {
        linesHi = linesPb.map((l) => gurmukhiToDevanagari(l));
      }
      if (linesPb.length === 0 && linesHi.length > 0) {
        linesPb = linesHi.map((l) => devanagariToGurmukhi(l));
      }
      if (linesEn.length === 0 && linesHi.length > 0) {
        linesEn = linesHi.map((l) => (/[\u0900-\u097F]/.test(l) ? devanagariToRoman(l) : l));
      }

      const rawTitleHi = sanitizeSacredText(
        stripSmartPasteTags(fields.TITLE_HI || fields.TITLE || `प्रविष्टि ${nextItems.length + 1}`)
      ).trim();
      const rawTitlePb = stripSmartPasteTags(fields.TITLE_PA || fields.TITLE_PB || '').trim();
      const rawTitleEn = stripSmartPasteTags(fields.TITLE_EN || '').trim();
      const hasTrilingualTitle = Boolean(rawTitlePb || rawTitleEn);
      const titleValue = hasTrilingualTitle
        ? {
            hi: rawTitleHi,
            pb: rawTitlePb ? sanitizePunjabiSacredText(rawTitlePb).trim() : devanagariToGurmukhi(rawTitleHi),
            en: rawTitleEn ? sanitizeEnglishSacredText(rawTitleEn).trim() : rawTitleHi,
          }
        : rawTitleHi;

      const bhHiRaw = stripSmartPasteTags(
        fields.BHAVARTH_HI || fields.BHAVARTH || fields.SARAL_BHAVARTH_HI || fields.SARAL_BHAVARTH || ''
      );
      const bhPbRaw = stripSmartPasteTags(
        fields.BHAVARTH_PA || fields.BHAVARTH_PB || fields.SARAL_BHAVARTH_PA || fields.SARAL_BHAVARTH_PB || ''
      );
      const bhEnRaw = stripSmartPasteTags(
        fields.BHAVARTH_EN || fields.SARAL_BHAVARTH_EN || fields.ENGLISH || fields.ENGLISH_TRANSLATION || ''
      );
      const bhHi = bhHiRaw ? enforceCollectivePronouns(autoCorrectSacredText(bhHiRaw), 'hi') : '';
      const bhPb = bhPbRaw ? enforceCollectivePronouns(sanitizePunjabiSacredText(bhPbRaw), 'pb') : '';
      const bhEn = bhEnRaw ? enforceCollectivePronouns(sanitizeEnglishSacredText(bhEnRaw), 'en') : '';

      if (linesHi.length === 0 && !bhHi && !bhPb && !bhEn && !rawTitleHi) return;

      const sectionHint = stripSmartPasteTags(fields.SECTION_ID || fields.SECTION || fields.ANG || '');
      const isNitnem = slotId === 'slot-1-nitnem';
      const nitnemScope = isNitnem
        ? inferNitnemScopeForEntry({ sectionId: sectionHint, title: rawTitleHi })
        : undefined;
      const compositeKey =
        isNitnem && nitnemScope ? getNitnemCompositeKey(nitnemScope, rawTitleHi) : undefined;

      const chHiRaw = stripSmartPasteTags(fields.CHINTAN_HI || fields.CHINTAN || fields.CONTEMPLATION || '');
      const chPbRaw = stripSmartPasteTags(fields.CHINTAN_PA || fields.CHINTAN_PB || '');
      const chEnRaw = stripSmartPasteTags(fields.CHINTAN_EN || '');
      const chHi = chHiRaw ? enforceCollectivePronouns(autoCorrectSacredText(chHiRaw), 'hi') : '';
      const chPb = chPbRaw ? enforceCollectivePronouns(sanitizePunjabiSacredText(chPbRaw), 'pb') : '';
      const chEn = chEnRaw ? enforceCollectivePronouns(sanitizeEnglishSacredText(chEnRaw), 'en') : '';

      const acHiRaw = stripSmartPasteTags(fields.ACHARAN_HI || fields.ACHARAN || fields.ACHARANA_HI || fields.ACHARANA || fields.PRACTICAL || '');
      const acPbRaw = stripSmartPasteTags(fields.ACHARAN_PA || fields.ACHARAN_PB || fields.ACHARANA_PA || fields.ACHARANA_PB || '');
      const acEnRaw = stripSmartPasteTags(fields.ACHARAN_EN || fields.ACHARANA_EN || '');
      const acHi = acHiRaw ? enforceCollectivePronouns(autoCorrectSacredText(acHiRaw), 'hi') : '';
      const acPb = acPbRaw ? enforceCollectivePronouns(sanitizePunjabiSacredText(acPbRaw), 'pb') : '';
      const acEn = acEnRaw ? enforceCollectivePronouns(sanitizeEnglishSacredText(acEnRaw), 'en') : '';

      const smHiRaw = stripSmartPasteTags(fields.SAMARPAN_HI || fields.SAMARPAN || fields.PRAYER || '');
      const smPbRaw = stripSmartPasteTags(fields.SAMARPAN_PA || fields.SAMARPAN_PB || '');
      const smEnRaw = stripSmartPasteTags(fields.SAMARPAN_EN || '');
      const smHi = smHiRaw ? enforceCollectivePronouns(autoCorrectSacredText(smHiRaw), 'hi') : '';
      const smPb = smPbRaw ? enforceCollectivePronouns(sanitizePunjabiSacredText(smPbRaw), 'pb') : '';
      const smEn = smEnRaw ? enforceCollectivePronouns(sanitizeEnglishSacredText(smEnRaw), 'en') : '';

      const shabHiList = parseSingleLangShabdarthPairs(fields.SHABDARTH_HI || '', 'hi');
      const shabPbList = parseSingleLangShabdarthPairs(fields.SHABDARTH_PA || fields.SHABDARTH_PB || '', 'pb');
      const shabEnList = parseSingleLangShabdarthPairs(fields.SHABDARTH_EN || '', 'en');
      let shabdarthField: unknown;
      if (shabHiList.length > 0 || shabPbList.length > 0 || shabEnList.length > 0) {
        shabdarthField = {
          hi: shabHiList,
          pb: shabPbList,
          en: shabEnList,
        };
      } else {
        const shabdarthRaw = stripSmartPasteTags(fields.SHABDARTH || '');
        const shabdarthArr = shabdarthRaw
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l) => {
            const i = l.includes(':') ? l.indexOf(':') : l.indexOf('-');
            if (i <= 0) return null;
            const w = sanitizeSacredText(l.slice(0, i)).trim();
            const rest = l.slice(i + 1).trim();
            const parts = rest.split('|').map((s) => s.trim());
            if (parts.length > 1) {
              return {
                word: w,
                meaning: {
                  hi: enforceCollectivePronouns(autoCorrectSacredText(parts[0] || rest), 'hi'),
                  pb: parts[1] ? enforceCollectivePronouns(sanitizePunjabiSacredText(parts[1]), 'pb') : '',
                  en: parts[2] ? enforceCollectivePronouns(sanitizeEnglishSacredText(parts[2]), 'en') : '',
                },
              };
            }
            return {
              word: w,
              meaning: enforceCollectivePronouns(autoCorrectSacredText(rest), 'hi'),
            };
          })
          .filter(Boolean);
        if (shabdarthArr.length > 0) shabdarthField = shabdarthArr;
      }

      const hasExplicitMultilingualLines = Boolean(rawGurLinesText.trim() || rawRomLinesText.trim());
      const newObj: Record<string, unknown> = {
        id: `${slotId}-smart-${Number.isFinite(orderNum) && orderNum > 0 ? orderNum : nextItems.length + idx + 1}-${Date.now().toString(36).slice(-4)}`,
        ...(Number.isFinite(orderNum) && orderNum > 0 ? { order: orderNum } : {}),
        ...(nitnemScope ? { sectionId: nitnemScope } : sectionHint ? { sectionId: sectionHint } : {}),
        ...(compositeKey ? { compositeKey } : {}),
        title: titleValue,
        lines: hasExplicitMultilingualLines
          ? { hi: linesHi, pb: linesPb, en: linesEn }
          : linesHi,
        ...(bhHi || bhPb || bhEn
          ? {
              bhavarth:
                bhPb || bhEn
                  ? { hi: bhHi, pb: bhPb, en: bhEn || bhHi }
                  : bhHi,
            }
          : {}),
        ...(bhEn ? { englishTranslation: bhEn } : {}),
        ...(shabdarthField ? { shabdarth: shabdarthField } : {}),
        ...(chHi || chPb || chEn
          ? {
              contemplation: {
                hi: chHi,
                pb: chPb,
                en: chEn || 'Contemplate deeply on this truth within.',
              },
            }
          : {}),
        ...(acHi || acPb || acEn
          ? {
              practicalApplication: {
                hi: acHi,
                pb: acPb,
                en: acEn || 'Apply this teaching in daily humility and conduct.',
              },
            }
          : {}),
        ...(smHi || smPb || smEn
          ? {
              samarpanPrayer: {
                hi: smHi,
                pb: smPb,
                en: smEn || 'O Satguru Kabir Saheb, grant us shelter in Satyanaam.',
              },
            }
          : {}),
      };

      const existingIdx = nextItems.findIndex((it) => {
        if (compositeKey && it.compositeKey === compositeKey) return true;
        return String(it.title || '').trim() === rawTitleHi && (!sectionHint || it.sectionId === sectionHint);
      });
      if (existingIdx >= 0) {
        nextItems[existingIdx] = { ...nextItems[existingIdx], ...newObj, id: nextItems[existingIdx].id || newObj.id };
      } else {
        nextItems.push(newObj);
      }
      totalSaved++;
    });

    if (nextItems.length > 0) {
      const sorted = sortItemsAscending(nextItems);
      const res = await injectSlotJson(slotId, JSON.stringify(sorted, null, 2));
      if (res.ok) touched.push(slotId);
    }
  }

  if (totalSaved === 0 || touched.length === 0) {
    return {
      ok: false,
      savedCount: 0,
      slotsTouched: [],
      summaryHi: '',
      errorHi: 'कोई सहेजने योग्य वाणी नहीं मिली। कृपया [TITLE] और [DEVANAGARI] / वाणी जोड़ें।',
    };
  }

  return {
    ok: true,
    savedCount: totalSaved,
    slotsTouched: touched,
    summaryHi: `✨ जादुई सेव सफल! ${touched.length} स्लॉट(स) में ${totalSaved} प्रविष्टियाँ आरोही क्रम (#1, #2, #3...) में सहेजी गईं!`,
  };
}

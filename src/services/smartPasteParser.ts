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
    const colonMatch = trimmed.match(/^(SLOT|ANG|ORDER|INDEX|SECTION|SECTION_ID|CHAPTER|TITLE|TITLE_HI|TITLE_PA|TITLE_PB|TITLE_EN|GURMUKHI|DEVANAGARI|MOOL_VANI|ROMAN|SHABDARTH|BHAVARTH|CHINTAN|ACHARAN|ACHARANA|SAMARPAN|ENGLISH|ENGLISH_TRANSLATION|PRASANG)\s*:\s*(.*)$/i);
    if (colonMatch && !currentKey.match(/^(GURMUKHI|DEVANAGARI|MOOL_VANI|ROMAN|SHABDARTH|BHAVARTH|CHINTAN|ACHARAN|ACHARANA|SAMARPAN)$/)) {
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

function buildSggsItemFromFields(
  fields: Record<string, string>,
  slotId: AdminGranthSlotId,
  existingCount: number,
  forcedChapterNum?: number
): Record<string, unknown> {
  const chNumFromField = Number(toAsciiDigits(fields.CHAPTER || fields.RAAG || ''));
  const chNum =
    forcedChapterNum ||
    (Number.isFinite(chNumFromField) && chNumFromField >= 1 && chNumFromField <= 21
      ? chNumFromField
      : slotId.startsWith('slot-sggs-')
      ? Number(slotId.replace('slot-sggs-', ''))
      : 1);
  const chMeta = SGGS_21_CHAPTERS.find((c) => c.number === chNum) || SGGS_21_CHAPTERS[0];
  const angRaw = Number(toAsciiDigits(fields.ANG || ''));
  const ang = Number.isFinite(angRaw) && angRaw > 0 ? angRaw : chMeta.angStart;
  const orderRaw = Number(toAsciiDigits(fields.ORDER || fields.INDEX || fields.NUM || ''));
  const order = Number.isFinite(orderRaw) && orderRaw > 0 ? orderRaw : ang;

  let moolDevanagari = stripSmartPasteTags(fields.DEVANAGARI || fields.MOOL_VANI || fields.LINES || fields.RAW_BODY || '')
    .split('\n')
    .map((l) => sanitizeSacredText(stripSmartPasteTags(l)).trim())
    .filter(Boolean);
  let moolGurmukhi = stripSmartPasteTags(fields.GURMUKHI || '')
    .split('\n')
    .map((l) => sanitizeSacredText(stripSmartPasteTags(l)).trim())
    .filter(Boolean);
  let moolRoman = (fields.ROMAN || '')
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
  const titlePb = sanitizeSacredText(fields.TITLE_PA || fields.TITLE_PB || devanagariToGurmukhi(titleHi)).trim();
  const titleEn = sanitizeEnglishSacredText(fields.TITLE_EN || `${chMeta.title.en} • Ang ${ang}`).trim();

  const shabdarth = (fields.SHABDARTH || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const sepIdx = line.includes(':') ? line.indexOf(':') : line.indexOf('-');
      if (sepIdx <= 0) return null;
      const word = line.slice(0, sepIdx).trim();
      const rest = line.slice(sepIdx + 1).trim();
      const [mHiRaw, mPbRaw, mEnRaw] = rest.split('|').map((p) => p.trim());
      const mHi = enforceCollectivePronouns(autoCorrectSacredText(mHiRaw || rest), 'hi');
      return {
        word,
        meaning: {
          hi: mHi,
          pb: enforceCollectivePronouns(autoCorrectSacredText(mPbRaw || devanagariToGurmukhi(mHi)), 'pb'),
          en: enforceCollectivePronouns(sanitizeEnglishSacredText(mEnRaw || mHi), 'en'),
        },
      };
    })
    .filter(Boolean);

  const bhHi = enforceCollectivePronouns(
    autoCorrectSacredText(fields.BHAVARTH || fields.SARAL_BHAVARTH || ''),
    'hi'
  );
  const bhEn = enforceCollectivePronouns(
    sanitizeEnglishSacredText(fields.ENGLISH || fields.ENGLISH_TRANSLATION || fields.BHAVARTH_EN || ''),
    'en'
  );
  const chHi = enforceCollectivePronouns(
    autoCorrectSacredText(fields.CHINTAN || fields.CONTEMPLATION || ''),
    'hi'
  );
  const acHi = enforceCollectivePronouns(
    autoCorrectSacredText(fields.ACHARAN || fields.ACHARANA || fields.PRACTICAL || ''),
    'hi'
  );
  const smHi = enforceCollectivePronouns(
    autoCorrectSacredText(fields.SAMARPAN || fields.PRAYER || ''),
    'hi'
  );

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
    ...(bhHi || bhEn
      ? {
          bhavarth: {
            hi: bhHi || 'सतगुरु कबीर साहेब सत्यनाम सुमिरन का पावन मार्ग दर्शाते हैं।',
            pb: devanagariToGurmukhi(bhHi || 'सतगुरु कबीर साहेब सत्यनाम सुमिरन का पावन मार्ग दर्शाते हैं।'),
            en: bhEn || 'Satguru Kabir Saheb reveals the sacred path of Satyanaam remembrance.',
          },
        }
      : {}),
    ...(chHi
      ? {
          chintan: {
            hi: chHi,
            pb: devanagariToGurmukhi(chHi),
            en: 'Are we abiding in Satyanaam with calm inner awareness?',
          },
        }
      : {}),
    ...(acHi
      ? {
          acharana: {
            hi: acHi,
            pb: devanagariToGurmukhi(acHi),
            en: 'Practice humility, truth, and remembrance throughout the day.',
          },
        }
      : {}),
    ...(smHi
      ? {
          samarpan: {
            hi: smHi,
            pb: devanagariToGurmukhi(smHi),
            en: 'O Satguru Kabir Saheb, bless us with eternal shelter in Satyanaam.',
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
        const outwardHi = purifyUlatbansiCommentary(stripSmartPasteTags(fields.OUTWARD || fields.SHABDARTH || ''), 'hi');
        const inwardHi = purifyUlatbansiCommentary(stripSmartPasteTags(fields.INWARD || fields.BHAVARTH || ''), 'hi');
        const sadhanaHi = purifyUlatbansiCommentary(
          stripSmartPasteTags(fields.SADHANA || fields.ACHARAN || fields.CHINTAN || ''),
          'hi'
        );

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
          outwardImageryPb: devanagariToGurmukhi(outwardHi),
          outwardImageryEn: sanitizeEnglishSacredText(outwardHi),
          inwardEssenceHi: inwardHi,
          inwardEssencePb: devanagariToGurmukhi(inwardHi),
          inwardEssenceEn: sanitizeEnglishSacredText(
            stripSmartPasteTags(fields.ENGLISH || fields.ENGLISH_TRANSLATION || inwardHi)
          ),
          practicalSadhanaHi: sadhanaHi,
          practicalSadhanaPb: devanagariToGurmukhi(sadhanaHi),
          practicalSadhanaEn: sanitizeEnglishSacredText(sadhanaHi),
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
      blockEntries.forEach(({ fields, sggsChapterNum }) => {
        const built = buildSggsItemFromFields(fields, 'slot-8-sggs', merged.length, sggsChapterNum);
        merged.push(built);
        totalSaved++;
      });

      const sortedMerged = sortItemsAscending(merged);
      const res = await injectSlotJson('slot-8-sggs', JSON.stringify(sortedMerged, null, 2));
      if (res.ok) touched.push('slot-8-sggs');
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
      const rawLinesText = stripSmartPasteTags(
        fields.DEVANAGARI || fields.MOOL_VANI || fields.LINES || fields.GURMUKHI || fields.RAW_BODY || ''
      );
      const lines = rawLinesText
        .split('\n')
        .map((l) => sanitizeSacredText(stripSmartPasteTags(l)).trim())
        .filter(Boolean);
      const rawTitle = sanitizeSacredText(
        stripSmartPasteTags(fields.TITLE_HI || fields.TITLE || `प्रविष्टि ${nextItems.length + 1}`)
      ).trim();
      const bhavarthRaw = stripSmartPasteTags(fields.BHAVARTH || fields.SARAL_BHAVARTH || '');
      const bhavarth = bhavarthRaw
        ? enforceCollectivePronouns(autoCorrectSacredText(bhavarthRaw), 'hi')
        : '';
      const englishRaw = stripSmartPasteTags(
        fields.ENGLISH || fields.ENGLISH_TRANSLATION || fields.BHAVARTH_EN || ''
      );
      const englishTranslation = englishRaw
        ? enforceCollectivePronouns(sanitizeEnglishSacredText(englishRaw), 'en')
        : '';

      if (lines.length === 0 && !bhavarth && !rawTitle) return;

      const sectionHint = stripSmartPasteTags(fields.SECTION_ID || fields.SECTION || fields.ANG || '');
      const isNitnem = slotId === 'slot-1-nitnem';
      const nitnemScope = isNitnem
        ? inferNitnemScopeForEntry({ sectionId: sectionHint, title: rawTitle })
        : undefined;
      const compositeKey =
        isNitnem && nitnemScope ? getNitnemCompositeKey(nitnemScope, rawTitle) : undefined;

      const chintanText = stripSmartPasteTags(fields.CHINTAN || fields.CONTEMPLATION || '');
      const acharanText = stripSmartPasteTags(fields.ACHARAN || fields.ACHARANA || fields.PRACTICAL || '');
      const samarpanText = stripSmartPasteTags(fields.SAMARPAN || fields.PRAYER || '');
      const shabdarthRaw = stripSmartPasteTags(fields.SHABDARTH || '');
      const shabdarthArr = shabdarthRaw
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => {
          const i = l.includes(':') ? l.indexOf(':') : l.indexOf('-');
          if (i <= 0) return null;
          return {
            word: l.slice(0, i).trim(),
            meaning: autoCorrectSacredText(l.slice(i + 1).trim()),
          };
        })
        .filter(Boolean);

      const newObj: Record<string, unknown> = {
        id: `${slotId}-smart-${Number.isFinite(orderNum) && orderNum > 0 ? orderNum : nextItems.length + idx + 1}-${Date.now().toString(36).slice(-4)}`,
        ...(Number.isFinite(orderNum) && orderNum > 0 ? { order: orderNum } : {}),
        ...(nitnemScope ? { sectionId: nitnemScope } : sectionHint ? { sectionId: sectionHint } : {}),
        ...(compositeKey ? { compositeKey } : {}),
        title: rawTitle,
        lines,
        ...(bhavarth ? { bhavarth } : {}),
        ...(englishTranslation ? { englishTranslation } : {}),
        ...(shabdarthArr.length > 0 ? { shabdarth: shabdarthArr } : {}),
        ...(chintanText
          ? {
              contemplation: {
                hi: enforceCollectivePronouns(autoCorrectSacredText(chintanText), 'hi'),
                pb: devanagariToGurmukhi(autoCorrectSacredText(chintanText)),
                en: 'Contemplate deeply on this truth within.',
              },
            }
          : {}),
        ...(acharanText
          ? {
              practicalApplication: {
                hi: enforceCollectivePronouns(autoCorrectSacredText(acharanText), 'hi'),
                pb: devanagariToGurmukhi(autoCorrectSacredText(acharanText)),
                en: 'Apply this teaching in daily humility and conduct.',
              },
            }
          : {}),
        ...(samarpanText
          ? {
              samarpanPrayer: {
                hi: enforceCollectivePronouns(autoCorrectSacredText(samarpanText), 'hi'),
                pb: devanagariToGurmukhi(autoCorrectSacredText(samarpanText)),
                en: 'O Satguru Kabir Saheb, grant us shelter in Satyanaam.',
              },
            }
          : {}),
      };

      const existingIdx = nextItems.findIndex((it) => {
        if (compositeKey && it.compositeKey === compositeKey) return true;
        return String(it.title || '').trim() === rawTitle && (!sectionHint || it.sectionId === sectionHint);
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

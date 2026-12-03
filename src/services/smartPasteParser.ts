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

function resolveSmartSlotId(rawHint: string, fallbackSlotId: AdminGranthSlotId): AdminGranthSlotId {
  const hint = rawHint.trim();
  if (!hint) return fallbackSlotId;

  const lower = hint.toLowerCase();
  const exactId = ADMIN_GRANTH_SLOTS.find((s) => s.id.toLowerCase() === lower);
  if (exactId) return exactId.id;

  // Match SGGS slot references like "SGGS #1", "sggs 3", "श्री राग"
  const sggsMatch = toAsciiDigits(lower).match(/sggs\s*#?\s*(\d{1,2})/);
  if (sggsMatch) {
    const chNum = Number(sggsMatch[1]);
    const chSlot = SGGS_21_CHAPTERS.find((c) => c.number === chNum);
    if (chSlot) return chSlot.slotId;
  }

  // Match explicit slot numbers "#1", "slot 5", "स्लॉट #2"
  const numMatch = toAsciiDigits(lower).match(/^(?:slot|स्लॉट)?\s*#?\s*(\d{1,3})\b/);
  if (numMatch) {
    const n = Number(numMatch[1]);
    const byNum = ADMIN_GRANTH_SLOTS.find((s) => s.slotNumber === n);
    if (byNum) return byNum.id;
  }

  // Fuzzy title/label/keyword match
  const byTitle = ADMIN_GRANTH_SLOTS.find(
    (s) =>
      s.label.toLowerCase().includes(lower) ||
      s.title.hi.toLowerCase().includes(lower) ||
      s.title.en.toLowerCase().includes(lower) ||
      s.title.pb.toLowerCase().includes(lower)
  );
  if (byTitle) return byTitle.id;

  return fallbackSlotId;
}

function parseBlockTags(blockText: string): Record<string, string> {
  const fields: Record<string, string> = {};
  const lines = blockText.split(/\r?\n/);
  let currentKey = '';
  let buffer: string[] = [];

  const flush = () => {
    if (currentKey) {
      const val = buffer.join('\n').trim();
      if (val) fields[currentKey] = val;
    }
    buffer = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    // Match "[TAG: inline value]" or "[TAG]"
    const tagMatch = trimmed.match(/^\[([A-Za-z0-9_ -]+)(?::\s*(.*))?\]$/);
    if (tagMatch) {
      flush();
      currentKey = tagMatch[1].trim().toUpperCase().replace(/[\s-]+/g, '_');
      if (tagMatch[2] && tagMatch[2].trim()) {
        buffer.push(tagMatch[2].trim());
      }
      continue;
    }

    // Also match "SLOT: value" style lines at start
    const colonMatch = trimmed.match(/^(SLOT|ANG|ORDER|INDEX|SECTION|SECTION_ID|TITLE|TITLE_HI|TITLE_PA|TITLE_PB|TITLE_EN|GURMUKHI|DEVANAGARI|MOOL_VANI|ROMAN|SHABDARTH|BHAVARTH|CHINTAN|ACHARAN|ACHARANA|SAMARPAN|ENGLISH|ENGLISH_TRANSLATION|PRASANG)\s*:\s*(.*)$/i);
    if (colonMatch && !currentKey.match(/^(GURMUKHI|DEVANAGARI|MOOL_VANI|ROMAN|SHABDARTH|BHAVARTH|CHINTAN|ACHARAN|ACHARANA|SAMARPAN)$/)) {
      flush();
      currentKey = colonMatch[1].trim().toUpperCase();
      if (colonMatch[2] && colonMatch[2].trim()) {
        buffer.push(colonMatch[2].trim());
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
  existingCount: number
): Record<string, unknown> {
  const chNum = slotId.startsWith('slot-sggs-') ? Number(slotId.replace('slot-sggs-', '')) : 1;
  const chMeta = SGGS_21_CHAPTERS.find((c) => c.number === chNum) || SGGS_21_CHAPTERS[0];
  const angRaw = Number(toAsciiDigits(fields.ANG || ''));
  const ang = Number.isFinite(angRaw) && angRaw > 0 ? angRaw : chMeta.angStart;
  const orderRaw = Number(toAsciiDigits(fields.ORDER || fields.INDEX || fields.NUM || ''));
  const order = Number.isFinite(orderRaw) && orderRaw > 0 ? orderRaw : ang;

  let moolDevanagari = (fields.DEVANAGARI || fields.MOOL_VANI || fields.LINES || fields.RAW_BODY || '')
    .split('\n')
    .map((l) => sanitizeSacredText(l).trim())
    .filter(Boolean);
  let moolGurmukhi = (fields.GURMUKHI || '')
    .split('\n')
    .map((l) => sanitizeSacredText(l).trim())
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

  const groupedBySlot = new Map<AdminGranthSlotId, Record<string, string>[]>();
  rawBlocks.forEach((blk) => {
    const fields = parseBlockTags(blk);
    const slotHint = fields.SLOT || fields.TARGET_SLOT || '';
    const resolvedSlot = resolveSmartSlotId(slotHint, defaultSlotId);
    if (!groupedBySlot.has(resolvedSlot)) groupedBySlot.set(resolvedSlot, []);
    groupedBySlot.get(resolvedSlot)!.push(fields);
  });

  let totalSaved = 0;
  const touched: AdminGranthSlotId[] = [];

  for (const [slotId, blockFieldsList] of groupedBySlot.entries()) {
    const existingRaw = getSlotRawJson(slotId);

    // Special Slot #6 (Ulatbaasi)
    if (slotId === 'slot-6-ulatbaasi') {
      const existingList = parseSlot6RawToItems(existingRaw);
      const nextList: UlatbansiSlot6Item[] = [...existingList];

      blockFieldsList.forEach((fields, idx) => {
        const orderNum = Number(toAsciiDigits(fields.ORDER || fields.NUM || fields.INDEX || '')) || (nextList.reduce((m, it) => Math.max(m, it.number), 250) + idx + 1);
        const titleHi = purifyUlatbansiSacredSpelling(fields.TITLE_HI || fields.TITLE || `उलटबांसी #${orderNum}`, 'hi');
        const verseHi = purifyUlatbansiSacredSpelling(
          fields.DEVANAGARI || fields.MOOL_VANI || fields.LINES || fields.RAW_BODY || '',
          'hi'
        );
        if (!verseHi) return;
        const outwardHi = purifyUlatbansiCommentary(fields.OUTWARD || fields.SHABDARTH || '', 'hi');
        const inwardHi = purifyUlatbansiCommentary(fields.INWARD || fields.BHAVARTH || '', 'hi');
        const sadhanaHi = purifyUlatbansiCommentary(fields.SADHANA || fields.ACHARAN || fields.CHINTAN || '', 'hi');

        const entry: UlatbansiSlot6Item = {
          id: `ulatvasi-${orderNum}`,
          number: orderNum,
          realm: fields.REALM === 'antaryog' || fields.REALM === 'shunya-samadhi' ? fields.REALM : 'kautuhal',
          titleHi,
          titlePb: purifyUlatbansiSacredSpelling(fields.TITLE_PA || fields.TITLE_PB || devanagariToGurmukhi(titleHi), 'pb'),
          titleEn: purifyUlatbansiSacredSpelling(fields.TITLE_EN || titleHi, 'en'),
          verseHi,
          versePb: purifyUlatbansiSacredSpelling(fields.GURMUKHI || devanagariToGurmukhi(verseHi), 'pb'),
          verseEn: purifyUlatbansiSacredSpelling(fields.ROMAN || devanagariToRoman(verseHi), 'en'),
          outwardImageryHi: outwardHi,
          outwardImageryPb: devanagariToGurmukhi(outwardHi),
          outwardImageryEn: sanitizeEnglishSacredText(outwardHi),
          inwardEssenceHi: inwardHi,
          inwardEssencePb: devanagariToGurmukhi(inwardHi),
          inwardEssenceEn: sanitizeEnglishSacredText(fields.ENGLISH || fields.ENGLISH_TRANSLATION || inwardHi),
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

    // Special SGGS 21 Slots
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
      blockFieldsList.forEach((fields) => {
        const built = buildSggsItemFromFields(fields, slotId, merged.length);
        merged.push(built);
        totalSaved++;
      });

      const sortedMerged = sortItemsAscending(merged);
      const res = await injectSlotJson(slotId, JSON.stringify(sortedMerged, null, 2));
      if (res.ok) touched.push(slotId);
      continue;
    }

    // Standard Slot Envelope (Nitnem, Sakhi Sangrah, Bijak, Kabir Sagar, and all other slots)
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
    blockFieldsList.forEach((fields, idx) => {
      const orderNum = Number(toAsciiDigits(fields.ORDER || fields.INDEX || fields.NUM || ''));
      const rawLinesText =
        fields.DEVANAGARI || fields.MOOL_VANI || fields.LINES || fields.GURMUKHI || fields.RAW_BODY || '';
      const lines = rawLinesText
        .split('\n')
        .map((l) => sanitizeSacredText(l).trim())
        .filter(Boolean);
      const rawTitle = sanitizeSacredText(
        fields.TITLE_HI || fields.TITLE || `प्रविष्टि ${nextItems.length + 1}`
      ).trim();
      const bhavarth = fields.BHAVARTH || fields.SARAL_BHAVARTH
        ? enforceCollectivePronouns(autoCorrectSacredText(fields.BHAVARTH || fields.SARAL_BHAVARTH), 'hi')
        : '';
      const englishTranslation = fields.ENGLISH || fields.ENGLISH_TRANSLATION || fields.BHAVARTH_EN
        ? enforceCollectivePronouns(
            sanitizeEnglishSacredText(fields.ENGLISH || fields.ENGLISH_TRANSLATION || fields.BHAVARTH_EN),
            'en'
          )
        : '';

      if (lines.length === 0 && !bhavarth && !rawTitle) return;

      const sectionHint = fields.SECTION_ID || fields.SECTION || fields.ANG || '';
      const isNitnem = slotId === 'slot-1-nitnem';
      const nitnemScope = isNitnem
        ? inferNitnemScopeForEntry({ sectionId: sectionHint, title: rawTitle })
        : undefined;
      const compositeKey =
        isNitnem && nitnemScope ? getNitnemCompositeKey(nitnemScope, rawTitle) : undefined;

      const chintanText = fields.CHINTAN || fields.CONTEMPLATION;
      const acharanText = fields.ACHARAN || fields.ACHARANA || fields.PRACTICAL;
      const samarpanText = fields.SAMARPAN || fields.PRAYER;
      const shabdarthRaw = fields.SHABDARTH || '';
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

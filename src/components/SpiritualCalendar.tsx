import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Sun,
  Star,
  Bell,
  Filter,
  CalendarDays,
  Sparkles,
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { useAppTheme } from '../theme/ThemeContext';
import {
  jantriEvents2026,
  JantriEvent,
  EventType,
  MAJOR_KABIR_FESTIVALS,
  KabirFestivalHighlight,
} from '../data/jantri';
import { sacredHaptics } from '../services/haptics';
import {
  ADMIN_SLOTS_UPDATED_EVENT,
  SAHEB_DATA_UPDATED_EVENT,
  getInjectedGranthChapters,
  getSlotRawJson,
} from '../services/adminSlotInjectorStore';
import { SAHEB_SLOT_UPDATED_EVENT, SAHEB_LOCAL_STORAGE_KEY } from '../utils/sahebDataStore';
import {
  autoCorrectSacredText,
  sanitizeSacredText,
  sanitizeEnglishSacredText,
  stripSmartPasteTags,
} from '../utils/textSanitizer';

// Custom Full Moon icon (पूर्णिमा - Glowing Orb)
const FullMoonIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="9" className="fill-amber-400 stroke-amber-500" />
    <circle cx="9" cy="9" r="1.5" className="fill-amber-200 opacity-70 stroke-none" />
    <circle cx="15" cy="14" r="2" className="fill-amber-200 opacity-60 stroke-none" />
    <circle cx="13" cy="8" r="1" className="fill-amber-200 opacity-60 stroke-none" />
  </svg>
);

// Custom No Moon / New Moon icon (अमावस्या - Dark shadow orb with subtle lunar ring)
const NoMoonIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75">
    <circle cx="12" cy="12" r="9" className="fill-slate-800 stroke-slate-500" />
    <circle cx="12" cy="12" r="7" stroke="currentColor" strokeDasharray="2 2" className="stroke-slate-600 opacity-60" />
  </svg>
);

interface SpiritualCalendarProps {
  language: Language;
  onClose?: () => void;
  onOpenNitnem?: () => void;
}

type JantriFilter = 'all' | 'purnima' | 'amavasya' | 'kabir-parva' | 'sangrand';

function normalizeLocalized(val: unknown, fallback = ''): Record<Language, string> {
  if (typeof val === 'string') {
    const cleanHi = autoCorrectSacredText(stripSmartPasteTags(val));
    return {
      hi: cleanHi,
      pb: sanitizeSacredText(cleanHi),
      en: sanitizeEnglishSacredText(cleanHi),
    };
  }
  if (val && typeof val === 'object') {
    const obj = val as Record<string, unknown>;
    const hiRaw = stripSmartPasteTags(String(obj.hi ?? obj.hindi ?? obj.pb ?? obj.en ?? fallback));
    const pbRaw = stripSmartPasteTags(String(obj.pb ?? obj.punjabi ?? hiRaw));
    const enRaw = stripSmartPasteTags(String(obj.en ?? obj.english ?? hiRaw));
    return {
      hi: autoCorrectSacredText(hiRaw),
      pb: sanitizeSacredText(pbRaw),
      en: sanitizeEnglishSacredText(enRaw),
    };
  }
  return { hi: fallback, pb: fallback, en: fallback };
}

function normalizeEventType(rawType?: unknown): EventType {
  const t = String(rawType || '').toLowerCase();
  if (t.includes('purnima') || t.includes('poonam') || t.includes('पूर्णिमा') || t.includes('पूनो')) return 'purnima';
  if (t.includes('amavasya') || t.includes('अमावस्या') || t.includes('ਮੱਸਿਆ')) return 'amavasya';
  if (t.includes('sangrand') || t.includes('sankranti') || t.includes('संग्रांद') || t.includes('संक्रांति')) return 'sangrand';
  if (t.includes('nirvan') || t.includes('निर्वाण') || t.includes('मगहर')) return 'nirvan';
  if (t.includes('prakat') || t.includes('jayanti') || t.includes('प्राकट्य') || t.includes('प्रकट')) return 'jayanti';
  return 'festival';
}

export const SpiritualCalendar: React.FC<SpiritualCalendarProps> = ({ language }) => {
  const t = translations[language];
  const { theme } = useAppTheme();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeFilter, setActiveFilter] = useState<JantriFilter>('all');
  const [slotTick, setSlotTick] = useState(0);

  useEffect(() => {
    const handleUpdate = () => setSlotTick((v) => v + 1);
    const handleStorage = (e: StorageEvent) => {
      if (!e.key || e.key === SAHEB_LOCAL_STORAGE_KEY || e.key.startsWith('sahebworld_admin_slot_')) {
        handleUpdate();
      }
    };
    window.addEventListener(SAHEB_SLOT_UPDATED_EVENT, handleUpdate);
    window.addEventListener(SAHEB_DATA_UPDATED_EVENT, handleUpdate);
    window.addEventListener(ADMIN_SLOTS_UPDATED_EVENT, handleUpdate);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(SAHEB_SLOT_UPDATED_EVENT, handleUpdate);
      window.removeEventListener(SAHEB_DATA_UPDATED_EVENT, handleUpdate);
      window.removeEventListener(ADMIN_SLOTS_UPDATED_EVENT, handleUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  // Parse Slot #43 injected events & festival notes without discarding base calendar data
  const { injectedEvents, injectedFestivals } = useMemo(() => {
    const events: JantriEvent[] = [];
    const festivals: KabirFestivalHighlight[] = [];
    const seenDatesTitles = new Set<string>();

    try {
      const rawJson = getSlotRawJson('slot-43-jantri');
      if (rawJson && rawJson.trim()) {
        const parsed = JSON.parse(rawJson);
        const list: unknown[] = Array.isArray(parsed)
          ? parsed
          : parsed && typeof parsed === 'object'
          ? (Array.isArray((parsed as Record<string, unknown>).events)
              ? ((parsed as Record<string, unknown>).events as unknown[])
              : Array.isArray((parsed as Record<string, unknown>).chapters)
              ? ((parsed as Record<string, unknown>).chapters as unknown[])
              : Array.isArray((parsed as Record<string, unknown>).items)
              ? ((parsed as Record<string, unknown>).items as unknown[])
              : [])
          : [];

        list.forEach((entry, idx) => {
          if (!entry || typeof entry !== 'object') return;
          const obj = entry as Record<string, unknown>;
          const dateStr = typeof obj.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(obj.date.trim())
            ? obj.date.trim()
            : '';
          const titleRec = normalizeLocalized(obj.title || obj.name || obj.festival, `पावन पर्व ${idx + 1}`);
          const descSource = obj.description || obj.context || obj.bhavarth || obj.significance;
          const descRec = descSource ? normalizeLocalized(descSource) : undefined;
          const evType = normalizeEventType(obj.type || obj.category || titleRec.hi);

          if (dateStr) {
            const key = `${dateStr}::${titleRec.hi}`;
            seenDatesTitles.add(key);
            events.push({
              date: dateStr,
              type: evType,
              title: titleRec,
              description: descRec,
              isMain: Boolean(obj.isMain) || evType === 'jayanti' || evType === 'nirvan' || evType === 'festival',
              isInjected: true,
            });
          } else if (titleRec.hi) {
            festivals.push({
              id: `slot43-fest-${idx}`,
              dateLabel: normalizeLocalized(obj.dateLabel || obj.date || 'पावन पर्व तिथि'),
              badge: normalizeLocalized(obj.badge || obj.type || 'कबीर पर्व (Slot #43)'),
              title: titleRec,
              significance: descRec || normalizeLocalized('सतगुरु कबीर साहेब एवं कबीर पंथ का पावन उत्सव एवं सत्संग दिवस।'),
              accent: idx % 2 === 0 ? 'amber' : 'emerald',
            });
          }
        });
      }

      // Also support standard Granth chapter blocks injected into Slot #43
      const injectedChapters = getInjectedGranthChapters('slot-43-jantri');
      if (injectedChapters && injectedChapters.length > 0) {
        injectedChapters.forEach((ch, cIdx) => {
          const chTitle = normalizeLocalized(ch.title);
          if (ch.verses && ch.verses.length > 0) {
            ch.verses.forEach((v, vIdx) => {
              const vAny = v as unknown as Record<string, unknown>;
              const rawLines = Array.isArray(v.lines) ? v.lines : v.lines?.hi || [];
              const cleanLines = rawLines.map((l) => autoCorrectSacredText(String(l))).filter(Boolean);
              const joinedLines = cleanLines.join(' — ');
              const meaningSource = v.bhavarth?.hi || v.saralBhavarth?.hi || String(vAny.context || '');
              const meaning = autoCorrectSacredText(meaningSource || joinedLines || '');
              const titleHi = autoCorrectSacredText(cleanLines[0] || chTitle.hi);
              const dateMatch = `${v.id || ''} ${cleanLines.join(' ')}`.match(/\b(20\d{2}-\d{2}-\d{2})\b/);

              if (dateMatch) {
                const key = `${dateMatch[1]}::${titleHi}`;
                if (!seenDatesTitles.has(key)) {
                  events.push({
                    date: dateMatch[1],
                    type: normalizeEventType(titleHi),
                    title: normalizeLocalized(titleHi),
                    description: meaning ? normalizeLocalized(meaning) : undefined,
                    isMain: true,
                    isInjected: true,
                  });
                }
              } else if (titleHi && !seenDatesTitles.has(`note::${titleHi}`)) {
                seenDatesTitles.add(`note::${titleHi}`);
                festivals.push({
                  id: `slot43-ch-${cIdx}-${vIdx}`,
                  dateLabel: chTitle,
                  badge: { hi: 'विशेष कबीर पर्व', pb: 'ਵਿਸ਼ੇਸ਼ ਕਬੀਰ ਪੁਰਬ', en: 'Special Kabir Parva' },
                  title: normalizeLocalized(titleHi),
                  significance: normalizeLocalized(meaning || joinedLines || 'सतगुरु कबीर साहेब पावन स्मरण दिवस।'),
                  accent: 'indigo',
                });
              }
            });
          } else if (chTitle.hi && !seenDatesTitles.has(`note::${chTitle.hi}`)) {
            seenDatesTitles.add(`note::${chTitle.hi}`);
            festivals.push({
              id: `slot43-ch-only-${cIdx}`,
              dateLabel: { hi: 'पावन पर्व (Slot #43)', pb: 'ਪਾਵਨ ਪੁਰਬ (Slot #43)', en: 'Sacred Festival' },
              badge: { hi: 'विशेष पर्व', pb: 'ਵਿਸ਼ੇਸ਼ ਪੁਰਬ', en: 'Special Parva' },
              title: chTitle,
              significance: normalizeLocalized('सतगुरु कबीर साहेब एवं कबीर पंथ का पावन पर्व विवरण।'),
              accent: 'amber',
            });
          }
        });
      }
    } catch {
      // Safe fallback if custom slot JSON is malformed
    }

    return { injectedEvents: events, injectedFestivals: festivals };
  }, [slotTick]);

  const allEvents = useMemo(() => [...jantriEvents2026, ...injectedEvents], [injectedEvents]);

  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const monthNames: Record<Language, string[]> = {
    hi: ['जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
    pb: ['ਜਨਵਰੀ', 'ਫ਼ਰਵਰੀ', 'ਮਾਰਚ', 'ਅਪ੍ਰੈਲ', 'ਮਈ', 'ਜੂਨ', 'ਜੁਲਾਈ', 'ਅਗਸਤ', 'ਸਤੰਬਰ', 'ਅਕਤੂਬਰ', 'ਨਵੰਬਰ', 'ਦਸੰਬਰ'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  };

  const dayLabels: Record<Language, string[]> = {
    hi: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
    pb: ['ਐਤ', 'ਸੋਮ', 'ਮੰਗਲ', 'ਬੁੱਧ', 'ਵੀਰ', 'ਸ਼ੁੱਕਰ', 'ਸ਼ਨੀ'],
    en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  };

  const prevMonth = () => {
    sacredHaptics.lightTap();
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    sacredHaptics.lightTap();
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const getEventsForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const events = allEvents.filter((e) => e.date === dateStr);

    if (activeFilter === 'all') return events;
    if (activeFilter === 'purnima') {
      return events.filter((e) => e.type === 'purnima' || (e.type === 'jayanti' && e.title.hi.includes('पूर्णिमा')));
    }
    if (activeFilter === 'amavasya') return events.filter((e) => e.type === 'amavasya');
    if (activeFilter === 'sangrand') return events.filter((e) => e.type === 'sangrand');
    if (activeFilter === 'kabir-parva') {
      return events.filter((e) => e.type === 'jayanti' || e.type === 'nirvan' || e.type === 'festival');
    }

    return events;
  };

  const isSpecialParvaDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return allEvents.some(
      (e) => e.date === dateStr && (e.type === 'purnima' || e.type === 'jayanti' || e.type === 'nirvan' || e.type === 'festival')
    );
  };

  const getEventIcon = (type: EventType) => {
    switch (type) {
      case 'purnima':
        return <FullMoonIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />;
      case 'amavasya':
        return <NoMoonIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />;
      case 'sangrand':
        return <Sun className="w-3 h-3 text-orange-500 shrink-0" />;
      case 'jayanti':
        return <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-600 fill-red-600 shrink-0" />;
      case 'nirvan':
        return <Bell className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-indigo-600 shrink-0" />;
      default:
        return <Star className="w-3 h-3 text-amber-500 shrink-0" />;
    }
  };

  const getEventBg = (type: EventType) => {
    switch (type) {
      case 'jayanti':
        return 'bg-red-500/15 text-red-900 dark:text-red-200 border-red-500/30';
      case 'nirvan':
        return 'bg-indigo-500/15 text-indigo-900 dark:text-indigo-200 border-indigo-500/30';
      case 'purnima':
        return 'bg-amber-500/15 text-amber-900 dark:text-amber-200 border-amber-500/30';
      case 'amavasya':
        return 'bg-slate-500/15 text-slate-800 dark:text-slate-200 border-slate-500/30';
      case 'sangrand':
        return 'bg-orange-500/15 text-orange-900 dark:text-orange-200 border-orange-500/30';
      default:
        return 'bg-emerald-500/15 text-emerald-900 dark:text-emerald-200 border-emerald-500/30';
    }
  };

  const monthlyGridData = Array.from({ length: 12 }, (_, monthIdx) => {
    const monthEvents = allEvents.filter((e) => {
      const parts = e.date.split('-');
      const evYear = Number(parts[0]);
      const evMonth = Number(parts[1]) - 1;
      return evYear === 2026 && evMonth === monthIdx;
    });

    const parvas = monthEvents.filter(
      (e) => e.type === 'jayanti' || e.type === 'nirvan' || e.type === 'festival'
    );

    return {
      monthIdx,
      monthName: monthNames[language][monthIdx],
      sangrand: monthEvents.find((e) => e.type === 'sangrand'),
      purnima: monthEvents.find(
        (e) =>
          e.type === 'purnima' ||
          (e.type === 'jayanti' &&
            (e.title.hi.includes('पूर्णिमा') || e.title.pb.includes('ਪੂਰਨਮਾਸ਼ੀ') || e.title.en.includes('Purnima')))
      ),
      amavasya: monthEvents.find((e) => e.type === 'amavasya'),
      parva: parvas[0],
    };
  });

  const formatGridDate = (dateStr?: string) => {
    if (!dateStr) return <span className="opacity-40 text-xs">-</span>;
    const parts = dateStr.split('-');
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    const day = d.getDate();
    const dayName = d.toLocaleDateString(language === 'hi' ? 'hi-IN' : language === 'pb' ? 'pa-IN' : 'en-US', {
      weekday: 'short',
    });
    return (
      <div className="flex flex-col items-center leading-tight">
        <span className="text-[11px] sm:text-sm font-black text-amber-950 dark:text-amber-200">{day}</span>
        <span className="text-[9px] sm:text-[10px] opacity-65">{dayName}</span>
      </div>
    );
  };

  const allFestivalsList = [...MAJOR_KABIR_FESTIVALS, ...injectedFestivals];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      className="max-w-5xl mx-auto px-2.5 sm:px-6 py-4 sm:py-8 space-y-6 pb-24 select-none"
    >
      {/* Top Banner */}
      <div
        style={{ backgroundColor: theme.cardBg, borderColor: theme.accentGold }}
        className="rounded-3xl border-2 shadow-xl p-4 sm:p-7 relative overflow-hidden space-y-4"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-0.5 rounded-full text-xs font-black bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                {language === 'pb'
                  ? '।। ਸਾਹੇਬ ਜੰਤਰੀ ੨੦੨੬ ।।'
                  : language === 'en'
                  ? '।। Saheb Jantri 2026 ।।'
                  : '।। साहेब जंत्री २०२६ ।।'}
              </span>
              <span className="text-xs font-bold text-gray-500 font-mono">
                {language === 'pb' ? 'ਸੰਮਤ ੨੦੮੨-੮੩' : language === 'en' ? 'Samvat 2082-83' : 'संवत् २०८२-८३'}
              </span>
            </div>
            <h1
              style={{ color: theme.sacredMaroon }}
              className="text-xl sm:text-3xl font-black font-serif tracking-tight"
            >
              {language === 'pb'
                ? 'ਸਾਹੇਬ ਜੰਤਰੀ: ਪਾਵਨ ਤਿਉਹਾਰ ਤੇ ਤਿਥੀਆਂ'
                : language === 'en'
                ? 'Saheb Jantri: Spiritual Almanac & Sacred Dates'
                : 'साहेब जंत्री: आध्यात्मिक पंचांग एवं पावन तिथियां'}
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-serif">
              {t.jantriSubtitle}
            </p>
          </div>
        </div>

        {/* Prominent Sacred Festival Cards: Prakatya Divas & Maghar Nirvana Divas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 pt-1">
          {/* Prakatya Divas Card */}
          <div
            style={{
              borderColor: '#F59E0B',
              background: 'linear-gradient(135deg, rgba(254, 243, 199, 0.45) 0%, rgba(255, 251, 235, 0.45) 100%)',
            }}
            className="p-4 sm:p-5 rounded-2xl border-2 shadow-sm space-y-2 relative overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="px-2.5 py-0.5 rounded-full font-black bg-amber-600 text-white text-[10px] tracking-wider uppercase">
                {language === 'pb' ? 'ਪਰਮ ਪ੍ਰਗਟ ਦਿਵਸ' : language === 'en' ? 'Sacred Manifestation' : 'परम प्राकट्य दिवस'}
              </span>
              <span className="font-mono font-bold text-amber-900 dark:text-amber-200 text-xs">
                {language === 'pb'
                  ? '੩੦ ਮਈ ੨੦੨੬ (ਜੇਠ ਪੂਰਨਮਾਸ਼ੀ)'
                  : language === 'en'
                  ? '30 May 2026 (Jyeshtha Purnima)'
                  : '३० मई २०२६ (ज्येष्ठ पूर्णिमा)'}
              </span>
            </div>
            <h3 style={{ color: theme.sacredMaroon }} className="text-base sm:text-lg font-black font-serif">
              {language === 'pb'
                ? 'ਸਤਗੁਰੂ ਕਬੀਰ ਪ੍ਰਗਟ ਦਿਵਸ'
                : language === 'en'
                ? 'Satguru Kabir Prakatya Divas'
                : 'सतगुरु कबीर प्राकट्य दिवस'}
            </h3>
            <p className="text-xs text-gray-700 dark:text-gray-300 font-serif leading-relaxed">
              {language === 'pb'
                ? 'ਕਾਸ਼ੀ ਦੇ ਲਹਿਰਤਾਰਾ ਸਰੋਵਰ ਵਿੱਚ ਨੀਲੇ ਕੰਵਲ ਫੁੱਲ \'ਤੇ ਪੂਰਨ ਸਤਪੁਰੁਸ਼ ਦਾ ਅਲੌਕਿਕ ਪ੍ਰਗਟਾਵਾ।'
                : language === 'en'
                ? 'Divine self-manifestation upon the radiant lotus of Lahartara Pond, Kashi.'
                : 'काशी के लहरतारा सरोवर में नीले कमल पुष्प पर पूर्ण सत्यपुरुष का अलौकिक प्राकट्य एवं चौका-आरती पर्व।'}
            </p>
          </div>

          {/* Maghar Nirvana Divas Card */}
          <div
            style={{
              borderColor: '#6366F1',
              background: 'linear-gradient(135deg, rgba(238, 242, 255, 0.45) 0%, rgba(245, 243, 255, 0.45) 100%)',
            }}
            className="p-4 sm:p-5 rounded-2xl border-2 shadow-sm space-y-2 relative overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="px-2.5 py-0.5 rounded-full font-black bg-indigo-600 text-white text-[10px] tracking-wider uppercase">
                {language === 'pb' ? 'ਮਗਹਰ ਨਿਰਵਾਣ ਉਤਸਵ' : language === 'en' ? 'Maghar Nirvana Festival' : 'मगहर निर्वाण पर्व'}
              </span>
              <span className="font-mono font-bold text-indigo-900 dark:text-indigo-200 text-xs">
                {language === 'pb'
                  ? '੪ ਫ਼ਰਵਰੀ ੨੦੨੬ (ਮਾਘ ਸ਼ੁਕਲ)'
                  : language === 'en'
                  ? '4 Feb 2026 (Magh Shukla)'
                  : '४ फरवरी २०२६ (माघ शुक्ल)'}
              </span>
            </div>
            <h3 style={{ color: theme.sacredMaroon }} className="text-base sm:text-lg font-black font-serif">
              {language === 'pb'
                ? 'ਸਤਗੁਰੂ ਕਬੀਰ ਨਿਰਵਾਣ ਦਿਵਸ (ਮਗਹਰ)'
                : language === 'en'
                ? 'Satguru Kabir Nirvana Day (Maghar)'
                : 'सतगुरु कबीर साहेब निर्वाण दिवस (मगहर)'}
            </h3>
            <p className="text-xs text-gray-700 dark:text-gray-300 font-serif leading-relaxed">
              {language === 'pb'
                ? 'ਮਗਹਰ ਦੀ ਧਰਤੀ ਤੋਂ ਦੇਹ ਦਾ ਸੁਗੰਧਿਤ ਪੁਸ਼ਪਾਂ ਵਿੱਚ ਰੂਪਾਂਤਰਣ ਅਤੇ ਅਮਰਲੋਕ ਮਹਾਪ੍ਰਯਾਣ।'
                : language === 'en'
                ? 'Ascension from Maghar to Amar Lok, leaving sweet flowers in place of the mortal body.'
                : 'मगहर की पावन धरा से देह का सुगंधित पुष्पों में रूपांतरण एवं अमरलोक महाप्रयाण।'}
            </p>
          </div>
        </div>

        {/* Authentic Kabir Panth Filter Tabs — Full Wrap, Zero Clipping on Mobile */}
        <div className="pt-2 flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="text-xs font-bold text-gray-500 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            <span>{language === 'pb' ? 'ਫਿਲਟਰ:' : language === 'en' ? 'Filter:' : 'फ़िल्टर:'}</span>
          </span>
          {[
            {
              id: 'all' as JantriFilter,
              label: language === 'pb' ? 'ਸਾਰੇ ਦਿਨ' : language === 'en' ? 'All Dates' : 'सभी तिथियाँ',
            },
            {
              id: 'purnima' as JantriFilter,
              label:
                language === 'pb'
                  ? '🌕 ਪੂਨੋ ਮਹਾਤਮਯ / ਪੂਰਨਮਾਸ਼ੀ (ਚੌਕਾ-ਆਰਤੀ)'
                  : language === 'en'
                  ? '🌕 Purnima (Chauka-Aarti Day)'
                  : '🌕 पूनो महात्म्य / पूर्णिमा (चौका-आरती दिवस)',
            },
            {
              id: 'amavasya' as JantriFilter,
              label: language === 'pb' ? '🌑 ਮੱਸਿਆ' : language === 'en' ? '🌑 Amavasya' : '🌑 अमावस्या',
            },
            {
              id: 'kabir-parva' as JantriFilter,
              label: language === 'pb' ? '⭐ ਪ੍ਰਮੁੱਖ ਕਬੀਰ ਪੁਰਬ' : language === 'en' ? '⭐ Major Kabir Parva' : '⭐ प्रमुख कबीर पर्व',
            },
            {
              id: 'sangrand' as JantriFilter,
              label: language === 'pb' ? '☀️ ਸੰਗਰਾਂਦ' : language === 'en' ? '☀️ Sangrand' : '☀️ संग्रांद',
            },
          ].map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => {
                sacredHaptics.lightTap();
                setActiveFilter(chip.id);
              }}
              style={{
                backgroundColor: activeFilter === chip.id ? theme.buttonPrimaryBg : theme.cardBg,
                color: activeFilter === chip.id ? theme.buttonPrimaryText : theme.textPrimary,
                borderColor: activeFilter === chip.id ? theme.buttonPrimaryBg : theme.cardBorder,
              }}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl border text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-2xs backdrop-blur-md whitespace-normal text-left leading-tight"
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Calendar Month View */}
      <div
        className="rounded-3xl shadow-xl overflow-hidden border backdrop-blur-md"
        style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder }}
      >
        {/* Month Selector Bar */}
        <div
          className="p-4 sm:p-5 border-b flex flex-wrap items-center justify-between gap-3"
          style={{ borderColor: theme.cardBorder, backgroundColor: theme.stepActiveBg }}
        >
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={prevMonth}
              className="p-2 rounded-xl bg-black/5 hover:bg-black/10 transition cursor-pointer"
              title="पिछला माह (Previous Month)"
            >
              <ChevronLeft className="w-5 h-5 text-amber-900" />
            </button>
            <h2 className="text-lg sm:text-2xl font-black font-serif" style={{ color: theme.sacredMaroon }}>
              {monthNames[language][month]} {year}
            </h2>
            <button
              type="button"
              onClick={nextMonth}
              className="p-2 rounded-xl bg-black/5 hover:bg-black/10 transition cursor-pointer"
              title="अगला माह (Next Month)"
            >
              <ChevronRight className="w-5 h-5 text-amber-900" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentDate(new Date(2026, 4, 1))}
              className="px-2.5 py-1.5 rounded-lg border text-xs font-bold bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-300 hover:bg-amber-500 hover:text-white transition cursor-pointer"
              title="मई २०२६ (कबीर प्रकट दिवस माह)"
            >
              {language === 'pb'
                ? 'ਕਬੀਰ ਪ੍ਰਗਟ ਦਿਵਸ (ਮਈ)'
                : language === 'en'
                ? 'Kabir Prakatya Divas (May)'
                : 'कबीर प्रकट दिवस (मई)'}
            </button>
            <button
              type="button"
              onClick={() => setCurrentDate(new Date(2026, 1, 1))}
              className="px-2.5 py-1.5 rounded-lg border text-xs font-bold bg-indigo-500/10 border-indigo-500/30 text-indigo-800 dark:text-indigo-300 hover:bg-indigo-500 hover:text-white transition cursor-pointer"
              title="फरवरी २०२६ (निर्वाण माह)"
            >
              {language === 'pb'
                ? 'ਨਿਰਵਾਣ ਦਿਵਸ (ਫ਼ਰਵਰੀ)'
                : language === 'en'
                ? 'Nirvana Day (Feb)'
                : 'निर्वाण दिवस (फरवरी)'}
            </button>
          </div>
        </div>

        {/* Days of Week Header */}
        <div className="grid grid-cols-7 bg-black/5 border-b" style={{ borderColor: theme.cardBorder }}>
          {dayLabels[language].map((label, i) => (
            <div key={i} className="py-2 text-center text-[10px] font-black uppercase tracking-widest opacity-60">
              {label}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7">
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div
              key={`pad-${i}`}
              className="h-20 sm:h-32 border-r border-b opacity-20 bg-black/[0.01]"
              style={{ borderColor: theme.cardBorder }}
            />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const events = getEventsForDay(day);
            const isToday = new Date().toDateString() === new Date(year, month, day).toDateString();
            const isParva = isSpecialParvaDay(day);

            return (
              <div
                key={day}
                className={`h-20 sm:h-32 border-r border-b relative p-1 sm:p-1.5 transition-colors hover:bg-black/5 flex flex-col justify-between ${
                  isToday ? 'bg-amber-500/10' : ''
                } ${isParva ? 'ring-1 ring-amber-400/40' : ''}`}
                style={{ borderColor: theme.cardBorder }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[11px] sm:text-xs font-bold px-1 sm:px-1.5 py-0.5 rounded-md ${
                      isToday ? 'bg-[#8B2500] text-white shadow-xs' : 'opacity-70'
                    }`}
                  >
                    {day}
                  </span>
                  {isParva && (
                    <span
                      title={language === 'pb' ? 'ਪਾਵਨ ਪੂਰਨਮਾਸ਼ੀ / ਕਬੀਰ ਪੁਰਬ' : language === 'en' ? 'Sacred Purnima / Kabir Parva' : 'पावन पूर्णिमा / कबीर पर्व'}
                      className="text-amber-600 text-[10px] sm:text-xs"
                    >
                      🪷
                    </span>
                  )}
                </div>

                <div className="mt-1 space-y-1 overflow-y-auto max-h-[calc(100%-22px)]">
                  {events.map((e, idx) => (
                    <div
                      key={idx}
                      className={`text-[8px] sm:text-[9px] p-0.5 sm:p-1 rounded-lg border leading-tight flex items-start gap-1 font-serif font-bold ${getEventBg(
                        e.type
                      )} ${e.isMain ? 'ring-1 ring-red-400 font-black' : ''}`}
                    >
                      <span className="flex-shrink-0 mt-0.5">{getEventIcon(e.type)}</span>
                      <span className="truncate">{e.title[language]}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Annual 12-Month Matrix Layout — Fixed Mobile Responsive Table (No Right-Edge Clipping) */}
      <div
        className="rounded-3xl shadow-xl overflow-hidden border backdrop-blur-md"
        style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder }}
      >
        <div className="p-4 sm:p-5 border-b" style={{ borderColor: theme.cardBorder, backgroundColor: theme.stepActiveBg }}>
          <h3 className="text-center text-base sm:text-lg font-black font-serif" style={{ color: theme.sacredMaroon }}>
            {language === 'pb' ? 'ਸਾਹੇਬ ਸਾਲਾਨਾ ਜੰਤਰੀ 2026' : language === 'en' ? 'Annual Saheb Jantri 2026' : 'साहेब वार्षिक जंत्री २०२६'}
          </h3>
          <p className="text-center text-xs opacity-70 italic font-serif mt-0.5">
            {language === 'pb'
              ? 'ਸੰਗਰਾਂਦ, ਪੂਰਨਮਾਸ਼ੀ (ਚੌਕਾ-ਆਰਤੀ), ਮੱਸਿਆ ਅਤੇ ਪ੍ਰਮੁੱਖ ਕਬੀਰ ਪੁਰਬਾਂ ਦੀ ਸਾਲਾਨਾ ਸਾਰਣੀ'
              : language === 'en'
              ? 'Annual Matrix of Sangrand, Purnima (Chauka-Aarti), Amavasya & Major Kabir Festivals'
              : 'संग्रांद, पूर्णिमा (चौका-आरती), अमावस्या एवं प्रमुख कबीर पर्वों की वार्षिक सारणी'}
          </p>
        </div>

        <div className="w-full overflow-x-hidden">
          <table className="w-full table-fixed text-center border-collapse" style={{ fontSize: '12px' }}>
            <colgroup>
              <col className="w-[18%]" />
              <col className="w-[13%]" />
              <col className="w-[13%]" />
              <col className="w-[13%]" />
              <col className="w-[43%]" />
            </colgroup>
            <thead>
              <tr
                className="bg-slate-50 dark:bg-zinc-800 text-[10px] sm:text-xs font-black border-b"
                style={{ borderColor: theme.cardBorder }}
              >
                <th className="px-1 py-2 sm:p-3 border-r break-words" style={{ borderColor: theme.cardBorder }}>
                  {language === 'hi' ? 'माह' : language === 'pb' ? 'ਮਹੀਨਾ' : 'Month'}
                </th>
                <th className="px-1 py-2 sm:p-3 border-r text-orange-700 bg-orange-50/40 break-words" style={{ borderColor: theme.cardBorder }}>
                  {t.sangrandLabel}
                </th>
                <th className="px-1 py-2 sm:p-3 border-r text-amber-700 bg-amber-50/40 break-words" style={{ borderColor: theme.cardBorder }}>
                  {t.purnimaLabel}
                </th>
                <th className="px-1 py-2 sm:p-3 border-r text-slate-700 bg-slate-50/40 break-words" style={{ borderColor: theme.cardBorder }}>
                  {t.amavasyaLabel}
                </th>
                <th className="px-1 py-2 sm:p-3 text-red-700 bg-red-50/40 break-words" style={{ borderColor: theme.cardBorder }}>
                  {language === 'pb' ? 'ਵਿਸ਼ੇਸ਼ ਪੁਰਬ' : language === 'en' ? 'Special Parva' : 'विशेष पर्व'}
                </th>
              </tr>
            </thead>
            <tbody>
              {monthlyGridData.map((row, idx) => (
                <tr key={idx} className="border-b last:border-0 hover:bg-black/5 transition-colors" style={{ borderColor: theme.cardBorder }}>
                  <td
                    className="px-1 py-1.5 sm:p-3 border-r font-black text-[11px] sm:text-xs bg-slate-50/20 break-words"
                    style={{ borderColor: theme.cardBorder }}
                  >
                    {row.monthName}
                  </td>
                  <td className="px-1 py-1.5 sm:p-3 border-r" style={{ borderColor: theme.cardBorder }}>
                    {formatGridDate(row.sangrand?.date)}
                  </td>
                  <td className="px-1 py-1.5 sm:p-3 border-r" style={{ borderColor: theme.cardBorder }}>
                    {formatGridDate(row.purnima?.date)}
                  </td>
                  <td className="px-1 py-1.5 sm:p-3 border-r" style={{ borderColor: theme.cardBorder }}>
                    {formatGridDate(row.amavasya?.date)}
                  </td>
                  <td className="px-1 py-1.5 sm:p-3 font-serif text-[10px] sm:text-xs font-bold" style={{ borderColor: theme.cardBorder }}>
                    {row.parva ? (
                      <span className="inline-block w-full px-1.5 py-1 rounded-md bg-red-500/10 text-red-800 dark:text-red-300 border border-red-500/30 whitespace-normal break-words leading-snug">
                        ⭐ {row.parva.title[language]}
                      </span>
                    ) : (
                      <span className="opacity-40">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Major Kabir Parva List (प्रमुख कबीर पर्व सूची) */}
      <div
        className="rounded-3xl shadow-xl overflow-hidden border backdrop-blur-md p-4 sm:p-6 space-y-4"
        style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: theme.cardBorder }}>
          <div className="flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-amber-600" />
            <h3 className="text-lg sm:text-xl font-black font-serif" style={{ color: theme.sacredMaroon }}>
              {language === 'pb'
                ? 'ਪ੍ਰਮੁੱਖ ਕਬੀਰ ਪੁਰਬ ਸੂਚੀ'
                : language === 'en'
                ? 'Major Kabir Panth Festivals Directory'
                : 'प्रमुख कबीर पर्व सूची'}
            </h3>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300">
            {language === 'pb' ? 'ਸਾਲਾਨਾ ਮਰਯਾਦਾ' : language === 'en' ? 'Annual Sacred Observances' : 'वार्षिक सात्विक मर्यादा'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {allFestivalsList.map((item) => {
            const badgeTone =
              item.accent === 'indigo'
                ? 'bg-indigo-600 text-white'
                : item.accent === 'emerald'
                ? 'bg-emerald-600 text-white'
                : item.accent === 'rose'
                ? 'bg-rose-600 text-white'
                : 'bg-amber-600 text-white';

            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl border space-y-2 shadow-2xs transition-colors"
                style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wide ${badgeTone}`}>
                    {item.badge[language]}
                  </span>
                  <span className="text-[11px] font-mono font-bold opacity-80" style={{ color: theme.textSecondary }}>
                    {item.dateLabel[language]}
                  </span>
                </div>
                <h4 className="text-sm sm:text-base font-black font-serif flex items-center gap-1.5" style={{ color: theme.sacredMaroon }}>
                  <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>{item.title[language]}</span>
                </h4>
                <p className="text-xs leading-relaxed font-serif" style={{ color: theme.textSecondary }}>
                  {item.significance[language]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

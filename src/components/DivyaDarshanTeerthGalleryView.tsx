import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Maximize2,
  X,
  Trash2,
  Download,
  Share2,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Settings,
} from 'lucide-react';
import { Language } from '../types';
import { useAppTheme } from '../theme/ThemeContext';
import {
  ADMIN_SLOTS_UPDATED_EVENT,
  SAHEB_DATA_UPDATED_EVENT,
  getInjectedGranthChapters,
} from '../services/adminSlotInjectorStore';
import {
  SAHEB_SLOT_UPDATED_EVENT,
} from '../utils/sahebDataStore';
import { sacredHaptics } from '../services/haptics';

interface TeerthGalleryViewProps {
  language: Language;
  onClose?: () => void;
  onOpenSettings?: () => void;
  onSelectLanguage?: (lang: Language) => void;
}

interface TeerthItem {
  id: string;
  title: { hi: string; pb: string; en: string };
  subtitle: { hi: string; pb: string; en: string };
  imageUrl: string;
  source: 'local' | 'injected' | 'builtin';
  createdAt: number;
}

const TEERTH_DB_NAME = 'sahebworld_teerth_gallery_db';
const TEERTH_STORE = 'teerth_images';
const TEERTH_LS_KEY = 'sahebworld_teerth_gallery_v1';

const BUILTIN_TEERTH_ITEMS: TeerthItem[] = [
  {
    id: 'teerth-1-maghar',
    title: { hi: 'कबीर समाधि स्थल मगहर', pb: 'ਕਬੀਰ ਸਮਾਧੀ ਸਥਲ ਮਗਹਰ', en: 'Kabir Samadhi Sthal Maghar' },
    subtitle: { hi: 'संत कबीर जी की पावन निर्वाण स्थली एवं समाधि', pb: 'ਸੰਤ ਕਬੀਰ ਜੀ ਦੀ ਪਾਵਨ ਨਿਰਵਾਣ ਸਥਲੀ', en: 'Sacred liberation shrine & Samadhi of Sant Kabir' },
    imageUrl: '/assets/aistudio/image_4bb71abb_9844512f.jpg',
    source: 'builtin',
    createdAt: 10,
  },
  {
    id: 'teerth-2-varanasi',
    title: { hi: 'कबीर चौरा मठ मूलगादी, काशी', pb: 'ਕਬੀਰ ਚੌਰਾ ਮਠ ਮੂਲਗাদী, ਕਾਸ਼ੀ', en: 'Kabir Chaura Math Moolgadi, Kashi' },
    subtitle: { hi: 'काशी का मूल प्राकट्य व ऐतिहासिक साधना केंद्र', pb: 'ਕਾਸ਼ੀ ਦਾ ਮੂਲ ਪ੍ਰਾਕਟ੍ਯ ਤੇ ਸਾਧਨਾ ਕੇਂਦਰ', en: 'Sacred Kabir Chaura Math heritage temple in Varanasi' },
    imageUrl: '/assets/aistudio/image_12fe3132_ce3d8775.jpg',
    source: 'builtin',
    createdAt: 9,
  },
  {
    id: 'teerth-3-lahartara',
    title: { hi: 'लहरतारा प्राकट्य सरोवर', pb: 'ਲਹਿਰਤਾਰਾ ਪ੍ਰਾਕਟ੍ਯ ਸਰੋਵਰ', en: 'Lahartara Prakatya Sarovar' },
    subtitle: { hi: 'जहाँ कमल पुष्प पर सतगुरु कबीर साहेब प्रकट हुए', pb: 'ਜਿੱਥੇ ਕਮਲ ਫੁੱਲ ਉੱਤੇ ਸਤਿਗੁਰੂ ਪ੍ਰਗਟ ਹੋਏ', en: 'Sacred lotus pond at Lahartara where Satguru Kabir appeared' },
    imageUrl: '/assets/aistudio/image_21bc5373_563d737e.jpg',
    source: 'builtin',
    createdAt: 8,
  },
  {
    id: 'teerth-4-banyan',
    title: { hi: 'कबीर वट दर्शन', pb: 'ਕਬੀਰ ਵਟ ਦਰਸ਼ਨ', en: 'Kabir Vat Darshan' },
    subtitle: { hi: 'पावन तपस्थली एवं विशाल वटवृक्ष छाया', pb: 'ਪਾਵਨ ਤਪਸਥਲੀ ਅਤੇ ਵਿਸ਼ਾਲ ਵਟਵ੍ਰਿਕਸ਼ ਛਾਇਆ', en: 'Sacred ancient banyan tree sanctuary' },
    imageUrl: '/assets/aistudio/image_190e3741_03d74806.jpg',
    source: 'builtin',
    createdAt: 7,
  },
  {
    id: 'teerth-5-dharamdas',
    title: { hi: 'धनी धरमदास समाधि स्थल', pb: 'ਧਨੀ ਧਰਮਦਾਸ ਸਮਾਧੀ ਸਥਲ', en: 'Dhani Dharamdas Samadhi Sthal' },
    subtitle: { hi: 'अधिकारी शिष्य धनी धरमदास जी का पावन धाम', pb: 'ਅਧਿਕਾਰੀ ਸਿੱਖਿਆਰਥੀ ਧਨੀ ਧਰਮਦਾਸ ਜੀ ਦਾ ਪਾਵਨ ਧਾਮ', en: 'Sacred shrine of prime disciple Dhani Dharamdas Ji' },
    imageUrl: '/assets/aistudio/image_7be454e1_cd01fee4.jpg',
    source: 'builtin',
    createdAt: 6,
  },
  {
    id: 'teerth-6-swaroop',
    title: { hi: 'सतगुरु कबीर साहेब पावन स्वरूप', pb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹਿਬ ਪਾਵਨ ਸਰੂਪ', en: 'Satguru Kabir Saheb Pawan Swaroop' },
    subtitle: { hi: 'सतगुरु कबीर साहेब पावन स्वरूप एवं अमर दर्शन', pb: 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹਿਬ ਪਾਵਨ ਸਰੂਪ ਤੇ ਅਮਰ ਦਰਸ਼ਨ', en: 'Official Satguru Kabir Saheb emblem & divine darshan' },
    imageUrl: '/assets/aistudio/image_d117eedc_87c3cb27.jpg',
    source: 'builtin',
    createdAt: 5,
  },
];

function openTeerthDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(TEERTH_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(TEERTH_STORE)) {
          db.createObjectStore(TEERTH_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function readLocalTeerthItems(): Promise<TeerthItem[]> {
  const db = await openTeerthDb();
  if (db) {
    try {
      const rows = await new Promise<TeerthItem[]>((resolve) => {
        const tx = db.transaction(TEERTH_STORE, 'readonly');
        const req = tx.objectStore(TEERTH_STORE).getAll();
        req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
        req.onerror = () => resolve([]);
      });
      if (rows.length > 0) {
        return rows.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      }
    } catch {
    } finally {
      db.close();
    }
  }
  try {
    const raw = localStorage.getItem(TEERTH_LS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function deleteLocalTeerthItem(id: string): Promise<void> {
  const db = await openTeerthDb();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(TEERTH_STORE, 'readwrite');
        tx.objectStore(TEERTH_STORE).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
    } finally {
      db.close();
    }
  }
  try {
    const raw = localStorage.getItem(TEERTH_LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        localStorage.setItem(
          TEERTH_LS_KEY,
          JSON.stringify(parsed.filter((p: TeerthItem) => p.id !== id))
        );
      }
    }
  } catch {}
}

export const DivyaDarshanTeerthGalleryView: React.FC<TeerthGalleryViewProps> = ({
  language,
  onClose,
  onOpenSettings,
  onSelectLanguage,
}) => {
  const { theme, isDarkMode } = useAppTheme();
  const [localItems, setLocalItems] = useState<TeerthItem[]>([]);
  const [syncVersion, setSyncVersion] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<TeerthItem | null>(null);
  const [isGoldBorderOn, setIsGoldBorderOn] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    readLocalTeerthItems().then(setLocalItems).catch(() => {});
    const refresh = () => setSyncVersion((v) => v + 1);
    const onSlotUpdated = (e: Event) => {
      const sn = (e as CustomEvent<{ slotNumber?: number | 'all' }>).detail?.slotNumber;
      if (!sn || sn === 'all' || sn === 60) {
        readLocalTeerthItems().then(setLocalItems).catch(() => {});
        refresh();
      }
    };
    window.addEventListener(SAHEB_SLOT_UPDATED_EVENT, onSlotUpdated);
    window.addEventListener(SAHEB_DATA_UPDATED_EVENT, refresh);
    window.addEventListener(ADMIN_SLOTS_UPDATED_EVENT, refresh);
    return () => {
      window.removeEventListener(SAHEB_SLOT_UPDATED_EVENT, onSlotUpdated);
      window.removeEventListener(SAHEB_DATA_UPDATED_EVENT, refresh);
      window.removeEventListener(ADMIN_SLOTS_UPDATED_EVENT, refresh);
    };
  }, []);

  const injectedItems = useMemo(() => {
    try {
      const rawInjected = getInjectedGranthChapters('slot-60-teerth-darshan');
      if (!Array.isArray(rawInjected)) return [];
      return rawInjected.map((inj: any, idx: number) => ({
        id: `injected-teerth-${idx}-${inj.id || Date.now()}`,
        title: {
          hi: inj.title?.hi || inj.title || 'पावन तीर्थ स्थल',
          pb: inj.title?.pb || inj.title || 'ਪਾਵਨ ਤੀਰਥ ਅਸਥਾਨ',
          en: inj.title?.en || inj.title || 'Sacred Teerth Sthal',
        },
        subtitle: {
          hi: inj.subtitle?.hi || inj.subtitle || inj.description?.hi || 'दिव्य दर्शन HD झांकी',
          pb: inj.subtitle?.pb || inj.subtitle || inj.description?.pb || 'ਦਿਵਯ ਦਰਸ਼ਨ HD ਝਾਕੀ',
          en: inj.subtitle?.en || inj.subtitle || inj.description?.en || 'HD Sacred Pilgrimage View',
        },
        imageUrl: inj.imageUrl || inj.verseText || inj.image || '/assets/aistudio/image_4bb71abb_9844512f.jpg',
        source: 'injected' as const,
        createdAt: inj.createdAt || Date.now() + idx,
      }));
    } catch {
      return [];
    }
  }, [syncVersion]);

  const allTeerthItems = useMemo(() => {
    const map = new Map<string, TeerthItem>();
    BUILTIN_TEERTH_ITEMS.forEach((it) => map.set(it.id, it));
    localItems.forEach((it) => map.set(it.id, it));
    injectedItems.forEach((it) => map.set(it.id, it));
    return Array.from(map.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }, [localItems, injectedItems]);

  const handleDelete = async (id: string, source: string) => {
    if (source === 'builtin') return;
    if (!window.confirm(language === 'pb' ? 'ਕੀ ਤੁਸੀਂ ਇਸ ਚਿੱਤਰ ਨੂੰ ਮਿਟਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ?' : language === 'en' ? 'Delete this image?' : 'क्या आप इस चित्र को हटाना चाहते हैं?')) {
      return;
    }
    sacredHaptics.mediumTap();
    await deleteLocalTeerthItem(id);
    const updated = await readLocalTeerthItems();
    setLocalItems(updated);
    setStatusMsg({
      type: 'ok',
      text:
        language === 'pb'
          ? 'ਚਿੱਤਰ ਮਿਟਾ ਦਿੱਤਾ ਗਿਆ ਹੈ।'
          : language === 'en'
          ? 'Image deleted.'
          : 'चित्र हटा दिया गया है।',
    });
  };

  const handleDownloadImage = async (item: TeerthItem) => {
    sacredHaptics.mediumTap();
    try {
      const resp = await fetch(item.imageUrl);
      const blob = await resp.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `saheb-teerth-${item.id}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      window.open(item.imageUrl, '_blank');
    }
  };

  const handleShareImage = async (item: TeerthItem) => {
    sacredHaptics.lightTap();
    const txt = `${item.title[language] || item.title.hi} — ${item.subtitle[language] || item.subtitle.hi}\n।।साहेब बंदगी साहेब।। 🙏 (Saheb World)`;
    if (navigator.share) {
      try {
        await navigator.share({ title: item.title[language] || item.title.hi, text: txt, url: window.location.href });
      } catch {}
    } else {
      navigator.clipboard.writeText(txt);
      alert(language === 'pb' ? 'ਲਿੰਕ/ਵੇਰਵਾ ਕਾਪੀ ਹੋ ਗਿਆ ਹੈ!' : language === 'en' ? 'Details copied to clipboard!' : 'विवरण क्लिपबोर्ड पर कॉपी हो गया है!');
    }
  };

  return (
    <div
      style={{ backgroundColor: isDarkMode ? '#120D0A' : '#FDF8EE', color: theme.textPrimary }}
      className="min-h-screen p-4 sm:p-6 lg:p-8 space-y-6 pb-28"
    >
      {/* Dedicated Full-Page Sticky Navigation Header */}
      <header
        style={{
          position: 'sticky',
          top: '36px',
          zIndex: 45,
          backgroundColor: isDarkMode ? 'rgba(28, 20, 15, 0.98)' : '#FDF8EE',
          borderColor: 'rgba(217, 119, 6, 0.3)',
        }}
        className="rounded-2xl border p-3 sm:p-4 shadow-md backdrop-blur-md flex flex-col gap-2 w-full max-w-5xl mx-auto"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/20 pb-2 w-full">
          <div className="flex items-center gap-2">
            {onClose && (
              <button
                type="button"
                onClick={() => {
                  sacredHaptics.lightTap();
                  onClose();
                }}
                style={{
                  backgroundColor: isDarkMode ? '#2C1E16' : '#FFFDF9',
                  borderColor: 'rgba(217, 119, 6, 0.45)',
                  color: isDarkMode ? '#FDE68A' : '#6B1D1D',
                }}
                className="h-9 px-3 rounded-xl border flex items-center gap-1.5 hover:opacity-90 hover:scale-105 active:scale-95 transition cursor-pointer font-serif font-black text-xs sm:text-sm shadow-xs"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{language === 'pb' ? 'ਵਾਪਸ' : language === 'en' ? 'Back' : 'वापस'}</span>
              </button>
            )}
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-serif font-bold bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              <span>{language === 'pb' ? '੧੦੦% ਔਫਲਾਈਨ' : language === 'en' ? '100% Offline' : '१००% ऑफ़लाइन'}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {onSelectLanguage && (
              <div className="flex items-center border rounded-xl p-0.5 bg-amber-500/10 border-amber-500/30">
                {(['hi', 'pb', 'en'] as Language[]).map((lng) => {
                  const isSel = language === lng;
                  return (
                    <button
                      key={lng}
                      type="button"
                      onClick={() => {
                        sacredHaptics.lightTap();
                        onSelectLanguage(lng);
                      }}
                      style={{
                        backgroundColor: isSel ? '#6B1D1D' : 'transparent',
                        color: isSel ? '#FFFFFF' : theme.textPrimary,
                      }}
                      className="h-7 px-2 rounded-lg text-xs font-serif font-black transition cursor-pointer"
                    >
                      {lng === 'hi' ? 'हिंदी' : lng === 'pb' ? 'ਪੰਜਾਬੀ' : 'EN'}
                    </button>
                  );
                })}
              </div>
            )}
            {onOpenSettings && (
              <button
                type="button"
                onClick={() => {
                  sacredHaptics.lightTap();
                  onOpenSettings();
                }}
                className="h-9 px-3 rounded-xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-900 dark:text-amber-200 flex items-center gap-1.5 font-serif font-bold text-xs cursor-pointer"
              >
                <Settings className="w-4 h-4" />
                <span>{language === 'pb' ? 'ਸੈਟਿੰਗ' : language === 'en' ? 'Settings' : 'सेटिंग्स'}</span>
              </button>
            )}
          </div>
        </div>

        <div className="text-center">
          <span className="text-[11px] font-black tracking-widest text-amber-600 uppercase block">
            {language === 'pb' ? '।। ਸਤਯਨਾਮ ।। ੬੦. ਪਾਵਨ ਤੀਰਥ ਦਰਸ਼ਨ' : language === 'en' ? '|| Satyanaam || 60. Sacred Teerth Wallpapers' : '।। सत्यनाम ।। ६०. दिव्य दर्शन एवं पावन तीर्थ वॉलपेपर'}
          </span>
          <h1 className="text-lg sm:text-xl font-serif font-black text-amber-950 dark:text-amber-100">
            {language === 'pb'
              ? 'ਦਿਵਯ ਦਰਸ਼ਨ ਅਤੇ ਪਾਵਨ ਤੀਰਥ ਵਾਲਪੇਪਰ ਗੈਲਰੀ'
              : language === 'en'
              ? 'Divya Darshan & Sacred Teerth Wallpapers'
              : 'दिव्य दर्शन एवं पावन तीर्थ वॉलपेपर गैलरी'}
          </h1>
          <span className="inline-block mt-1 text-[10px] font-black font-serif px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-900 dark:text-amber-200 border border-amber-500/30">
            Slot #60
          </span>
        </div>
      </header>

      {/* Main Container */}
      <div className="w-full max-w-5xl mx-auto space-y-6">
        {/* Header Banner with Circular Sacred Swaroop Emblem */}
        <div
          style={{
            backgroundColor: isDarkMode ? '#1E150F' : '#FFFDF9',
            borderColor: theme.accentGold,
          }}
          className="rounded-3xl border-2 p-6 sm:p-8 shadow-xl text-center space-y-4 relative overflow-hidden"
        >
          <div className="w-16 h-16 mx-auto rounded-full p-0.5 border-2 border-amber-500/60 shadow-md overflow-hidden bg-amber-500/20">
            <img
              src="/assets/aistudio/image_d117eedc_87c3cb27.jpg"
              alt="Satguru Kabir Saheb Swaroop"
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <div className="space-y-1">
            <h2
              style={{ color: theme.sacredMaroon }}
              className="text-xl sm:text-2xl lg:text-3xl font-serif font-black tracking-wide"
            >
              {language === 'pb'
                ? 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਸਾਹਿਬ ਅਤੇ ਪਾਵਨ ਤੀਰਥ ਅਸਥਾਨਾਂ ਦੀ HD ਝਾਕੀ'
                : language === 'en'
                ? 'Divya Darshan & Sacred Teerth Wallpapers'
                : 'दिव्य दर्शन एवं पावन तीर्थ वॉलपेपर गैलरी'}
            </h2>
            <p className="text-xs sm:text-sm font-serif opacity-90 max-w-2xl mx-auto leading-relaxed">
              {language === 'pb'
                ? 'ਕਬੀਰ ਸਮਾਧੀ ਸਥਲ ਮਗਹਰ, ਕਾਸ਼ੀ, ਪੁਰੀ ਅਤੇ ਹੋਰ ਪਾਵਨ ਤੀਰਥਾਂ ਦੇ HD ਦਰਸ਼ਨ ਕਰੋ।'
                : language === 'en'
                ? 'Explore high-definition wallpapers of sacred Kabir pilgrimage sites across India with 1-click download.'
                : 'कबीर समाधि स्थल मगहर, कबीर चौरा काशी, पुरी, लहरतारा एवं पावन तीर्थ स्थलों की HD झांकी।'}
            </p>
          </div>

          {/* Toolbar: Gold Border Toggle */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                sacredHaptics.lightTap();
                setIsGoldBorderOn((prev) => !prev);
              }}
              style={{
                backgroundColor: isGoldBorderOn ? '#D97706' : theme.bgSecondary,
                color: isGoldBorderOn ? '#FFFFFF' : theme.textPrimary,
                borderColor: theme.accentGold,
              }}
              className="px-4 py-2 rounded-xl border font-serif font-bold text-xs sm:text-sm flex items-center gap-2 transition cursor-pointer shadow-sm hover:scale-105"
            >
              <span>🖼️</span>
              <span>
                {language === 'pb'
                  ? `ਸੁਨਹਿਰੀ ਬਾਰਡਰ: ${isGoldBorderOn ? 'ਚਾਲੂ (ON)' : 'ਬੰਦ (OFF)'}`
                  : language === 'en'
                  ? `Gold Border: ${isGoldBorderOn ? 'ON' : 'OFF'}`
                  : `सुनहरा बॉर्डर: ${isGoldBorderOn ? 'चालू (ON)' : 'बंद (OFF)'}`}
              </span>
            </button>
          </div>

          {statusMsg && (
            <div
              className={`p-3 rounded-xl border text-xs sm:text-sm font-bold font-serif flex items-center justify-center gap-2 max-w-xl mx-auto ${
                statusMsg.type === 'ok'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
                  : 'border-red-500/40 bg-red-500/10 text-red-900 dark:text-red-200'
              }`}
            >
              {statusMsg.type === 'ok' ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />}
              <span>{statusMsg.text}</span>
            </div>
          )}
        </div>

        {/* Gallery 2-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {allTeerthItems.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.accentGold,
                color: theme.textPrimary,
              }}
              className="rounded-3xl border-2 overflow-hidden shadow-md flex flex-col justify-between group"
            >
              {/* Image Container with Borderless Default Photo & Gold Border Toggle Support */}
              <div
                onClick={() => {
                  sacredHaptics.lightTap();
                  setLightboxItem(item);
                }}
                style={{
                  background: isDarkMode ? '#120D0A' : '#F9F5EB',
                }}
                className="relative overflow-hidden cursor-pointer p-3 sm:p-4 flex items-center justify-center min-h-[240px]"
              >
                <div
                  className={`overflow-hidden transition-all duration-300 w-full flex items-center justify-center relative ${
                    isGoldBorderOn
                      ? 'border-[3px] border-amber-500 shadow-[0_0_22px_rgba(217,119,6,0.35)] rounded-2xl p-3 bg-amber-50/50 dark:bg-stone-900/80 ring-2 ring-amber-300/60'
                      : 'border-0 shadow-none rounded-2xl p-0 bg-transparent'
                  }`}
                >
                  {isGoldBorderOn && (
                    <>
                      <div className="absolute top-1.5 left-2 text-[10px] text-amber-600 dark:text-amber-400 font-serif select-none pointer-events-none">╔═❖</div>
                      <div className="absolute top-1.5 right-2 text-[10px] text-amber-600 dark:text-amber-400 font-serif select-none pointer-events-none">❖═╗</div>
                      <div className="absolute bottom-1.5 left-2 text-[10px] text-amber-600 dark:text-amber-400 font-serif select-none pointer-events-none">╚═❖</div>
                      <div className="absolute bottom-1.5 right-2 text-[10px] text-amber-600 dark:text-amber-400 font-serif select-none pointer-events-none">❖═╝</div>
                      <div className="absolute top-1 left-1/2 -translate-x-1/2 text-[9px] text-amber-500 font-serif select-none pointer-events-none">🪷</div>
                      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] text-amber-500 font-serif select-none pointer-events-none">🪷</div>
                    </>
                  )}
                  <img
                    src={item.imageUrl}
                    alt={item.title[language] || item.title.hi}
                    className="w-full h-auto max-h-[320px] object-contain rounded-xl group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
                <div className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-xl backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Card Content & Action Bar */}
              <div className="p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <h3
                    style={{ color: theme.sacredMaroon }}
                    className="font-serif font-black text-base sm:text-lg leading-snug"
                  >
                    {item.title[language] || item.title.hi}
                  </h3>
                  <p className="text-xs font-serif opacity-80 leading-relaxed">
                    {item.subtitle[language] || item.subtitle.hi}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-amber-500/20">
                  <button
                    type="button"
                    onClick={() => handleDownloadImage(item)}
                    style={{
                      backgroundColor: '#7F1D1D',
                      color: '#FDE68A',
                      borderColor: '#D97706',
                    }}
                    className="flex-1 py-2.5 px-3 rounded-xl border font-serif font-bold text-xs inline-flex items-center justify-center gap-1.5 shadow-sm hover:opacity-90 active:scale-95 transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-300" />
                    <span>{language === 'pb' ? 'ਡਾਊਨਲੋਡ HD' : language === 'en' ? 'Download HD' : 'HD डाउनलोड'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleShareImage(item)}
                    style={{
                      backgroundColor: theme.bgSecondary,
                      borderColor: theme.cardBorder,
                      color: theme.textPrimary,
                    }}
                    className="py-2.5 px-3 rounded-xl border font-serif font-bold text-xs inline-flex items-center justify-center gap-1.5 shadow-2xs hover:opacity-90 active:scale-95 transition cursor-pointer"
                    title="Share"
                  >
                    <Share2 className="w-3.5 h-3.5 text-amber-600" />
                  </button>

                  {item.source !== 'builtin' && (
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, item.source)}
                      className="p-2.5 rounded-xl border border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300 hover:bg-red-500/20 active:scale-95 transition cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center p-2">
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute -top-12 right-0 text-white bg-black/50 hover:bg-black p-2 rounded-full transition cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 max-w-full max-h-[75vh] flex items-center justify-center ${
                isGoldBorderOn
                  ? 'border-4 border-amber-400 shadow-2xl rounded-3xl p-3 bg-stone-900/80'
                  : 'border-0 shadow-none rounded-2xl p-0 bg-transparent'
              }`}
            >
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title[language] || lightboxItem.title.hi}
                className="max-w-full max-h-[70vh] object-contain rounded-2xl"
              />
            </div>
            <div className="mt-4 text-center text-white space-y-1">
              <h3 className="font-serif font-bold text-lg sm:text-xl">
                {lightboxItem.title[language] || lightboxItem.title.hi}
              </h3>
              <p className="text-xs sm:text-sm font-serif text-amber-200">
                {lightboxItem.subtitle[language] || lightboxItem.subtitle.hi}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

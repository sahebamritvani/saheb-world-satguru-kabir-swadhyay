import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Image as ImageIcon,
  Upload,
  Maximize2,
  X,
  Trash2,
  Download,
  Share2,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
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
  SAHEB_LOCAL_STORAGE_KEY,
} from '../utils/sahebDataStore';
import { sacredHaptics } from '../services/haptics';

interface TeerthGalleryViewProps {
  language: Language;
  onClose?: () => void;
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
    subtitle: { hi: 'संत कबीर जी की पावन निर्वाण स्थली', pb: 'ਸੰਤ ਕਬੀਰ ਜੀ ਦੀ ਪਾਵਨ ਨਿਰਵਾਣ ਸਥਲੀ', en: 'Sacred liberation shrine of Sant Kabir Das' },
    imageUrl: '/assets/aistudio/image_4bb71abb_9844512f.jpg',
    source: 'builtin',
    createdAt: 10,
  },
  {
    id: 'teerth-2-varanasi',
    title: { hi: 'कबीर चौरा मठ वाराणसी', pb: 'ਕਬੀਰ ਚੌਰਾ ਮਠ ਵਾਰਾਣਸੀ', en: 'Kabir Chaura Math Varanasi' },
    subtitle: { hi: 'काशी का मूल प्राकट्य व साधना केंद्र', pb: 'ਕਾਸ਼ੀ ਦਾ ਮੂਲ ਪ੍ਰਾਕਟ੍ਯ ਤੇ ਸਾਧਨਾ ਕੇਂਦਰ', en: 'Original Kashi monastic sanctuary & seat' },
    imageUrl: '/assets/aistudio/image_12fe3132_ce3d8775.jpg',
    source: 'builtin',
    createdAt: 9,
  },
  {
    id: 'teerth-3-puri',
    title: { hi: 'कबीर चौरा मठ जगन्नाथ पुरी', pb: 'ਕਬੀਰ ਚੌਰਾ ਮਠ ਜਗੰਨਾਥ ਪੁਰੀ', en: 'Kabir Chaura Math Jagannath Puri' },
    subtitle: { hi: 'महाप्रभु जगन्नाथ जी के साथ ऐतिहासिक मिलन स्थली', pb: 'ਮਹਾਪ੍ਰਭੂ ਜਗੰਨਾਥ ਜੀ ਨਾਲ ਇਤਿਹਾਸਕ ਮਿਲਣ ਸਥਲੀ', en: 'Historic sacred abode in Puri' },
    imageUrl: '/assets/aistudio/image_908ff8d0_1510d7a3.jpg',
    source: 'builtin',
    createdAt: 8,
  },
  {
    id: 'teerth-4-lahartara',
    title: { hi: 'लहरतारा प्राकट्य सरोवर', pb: 'ਲਹਿਰਤਾਰਾ ਪ੍ਰਾਕਟ੍ਯ ਸਰੋਵਰ', en: 'Lahartara Prakatya Sarovar' },
    subtitle: { hi: 'जहाँ नीली कमल पुष्प पर सतगुरु प्रकट हुए', pb: 'ਜਿੱਥੇ ਨੀਲੇ ਕਮਲ ਫੁੱਲ ਉੱਤੇ ਸਤਿਗੁਰੂ ਪ੍ਰਗਟ ਹੋਏ', en: 'The divine lotus manifestation lake in Kashi' },
    imageUrl: '/assets/aistudio/image_21bc5373_563d737e.jpg',
    source: 'builtin',
    createdAt: 7,
  },
  {
    id: 'teerth-5-banyan',
    title: { hi: 'कबीर वट दर्शन', pb: 'ਕਬੀਰ ਵਟ ਦਰਸ਼ਨ', en: 'Kabir Vat Darshan' },
    subtitle: { hi: 'पावन तपस्थली एवं विशाल वटवृक्ष छाया', pb: 'ਪਾਵਨ ਤਪਸਥਲੀ ਅਤੇ ਵਿਸ਼ਾਲ ਵਟਵ੍ਰਿਕਸ਼ ਛਾਇਆ', en: 'Sacred meditation banyan tree sanctuary' },
    imageUrl: '/assets/aistudio/image_190e3741_03d74806.jpg',
    source: 'builtin',
    createdAt: 6,
  },
  {
    id: 'teerth-6-dharamdas',
    title: { hi: 'धनी धरमदास समाधि स्थल', pb: 'ਧਨੀ ਧਰਮਦਾਸ ਸਮਾਧੀ ਸਥਲ', en: 'Dhani Dharamdas Samadhi Sthal' },
    subtitle: { hi: 'अधिकारी शिष्य धनी धरमदास जी का पावन धाम', pb: 'ਅਧਿਕਾਰੀ ਸਿੱਖਿਆਰਥੀ ਧਨੀ ਧਰਮਦਾਸ ਜੀ ਦਾ ਪਾਵਨ ਧਾਮ', en: 'Sacred shrine of prime disciple Dhani Dharamdas' },
    imageUrl: '/assets/aistudio/image_7be454e1_cd01fee4.jpg',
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

async function saveLocalTeerthItem(item: TeerthItem): Promise<void> {
  const db = await openTeerthDb();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(TEERTH_STORE, 'readwrite');
        tx.objectStore(TEERTH_STORE).put(item);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
    } finally {
      db.close();
    }
  }
  try {
    const prev = await readLocalTeerthItems();
    const merged = [item, ...prev.filter((p) => p.id !== item.id)].slice(0, 50);
    localStorage.setItem(TEERTH_LS_KEY, JSON.stringify(merged));
  } catch {}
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

export const DivyaDarshanTeerthGalleryView: React.FC<TeerthGalleryViewProps> = ({ language }) => {
  const { theme, isDarkMode } = useAppTheme();
  const [localItems, setLocalItems] = useState<TeerthItem[]>([]);
  const [syncVersion, setSyncVersion] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<TeerthItem | null>(null);
  const [customTitle, setCustomTitle] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isGoldBorderOn, setIsGoldBorderOn] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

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

  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    setStatusMsg(null);

    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const base64 = ev.target?.result as string;
        if (!base64) throw new Error('Empty read');
        const titleText = customTitle.trim() || file.name.replace(/\.[^/.]+$/, '');
        const newItem: TeerthItem = {
          id: `local-teerth-${Date.now()}`,
          title: { hi: titleText, pb: titleText, en: titleText },
          subtitle: {
            hi: 'प्रशासक द्वारा अपलोडित पावन तीर्थ HD चित्र',
            pb: 'ਪ੍ਰਸ਼ਾਸਕ ਦੁਆਰਾ ਅੱਪਲੋਡ ਕੀਤਾ ਪਾਵਨ ਤੀਰਥ HD ਚਿੱਤਰ',
            en: 'Admin uploaded sacred pilgrimage HD photo',
          },
          imageUrl: base64,
          source: 'local',
          createdAt: Date.now(),
        };
        await saveLocalTeerthItem(newItem);
        const updated = await readLocalTeerthItems();
        setLocalItems(updated);
        setCustomTitle('');
        if (fileRef.current) fileRef.current.value = '';
        setIsUploading(false);
        setStatusMsg({
          type: 'ok',
          text:
            language === 'pb'
              ? 'ਪਾਵਨ ਤੀਰਥ ਚਿੱਤਰ ਸਫ਼ਲਤਾਪੂਰਵਕ ਸੁਰੱਖਿਅਤ ਹੋ ਗਿਆ ਹੈ!'
              : language === 'en'
              ? 'Sacred pilgrimage image saved permanently!'
              : 'पावन तीर्थ चित्र सफलतापूर्वक स्थायी रूप से सहेजा गया!',
        });
        sacredHaptics.successVibration();
      } catch (err) {
        setIsUploading(false);
        setStatusMsg({
          type: 'err',
          text:
            language === 'pb'
              ? 'ਚਿੱਤਰ ਅੱਪਲੋਡ ਕਰਨ ਵਿੱਚ ਅਸਫ਼ਲਤਾ।'
              : language === 'en'
              ? 'Failed to save image.'
              : 'चित्र सहेजने में त्रुटि।',
        });
        sacredHaptics.mediumTap();
      }
    };
    reader.onerror = () => {
      setIsUploading(false);
      setStatusMsg({ type: 'err', text: 'File read error' });
    };
    reader.readAsDataURL(file);
  };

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
      className="min-h-screen p-4 sm:p-6 lg:p-8 space-y-6 pb-24"
    >
      {/* Header Banner */}
      <div
        style={{
          backgroundColor: isDarkMode ? '#1E150F' : '#FDF8EE',
          borderColor: theme.accentGold,
        }}
        className="rounded-3xl border-2 p-6 sm:p-8 shadow-xl text-center space-y-4 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none text-6xl">
          🏛️
        </div>
        <div className="w-14 h-14 mx-auto rounded-full bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-2xl shadow-sm">
          🏛️
        </div>
        <div className="space-y-1">
          <span className="text-xs font-bold font-serif text-amber-600 dark:text-amber-400 block tracking-widest">
            {language === 'pb' ? '🌹।। ਸਤਯਨਾਮ।। ੬੦. ਪਾਵਨ ਤੀਰਥ ਦਰਸ਼ਨ।।🌹' : language === 'en' ? '🌹।।satyanaam।। 60. Sacred Teerth Wallpapers।।🌹' : '🌹।।सत्यनाम।। ६०. दिव्य दर्शन एवं पावन तीर्थ वॉलपेपर।।🌹'}
          </span>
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
          <p className="text-xs sm:text-sm font-serif opacity-90 max-w-2xl mx-auto">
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

        {/* Upload Bar */}
        <div
          style={{ backgroundColor: isDarkMode ? 'rgba(20,17,14,0.65)' : '#FFFFFF', borderColor: theme.cardBorder }}
          className="p-3.5 rounded-2xl border flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-xl mx-auto"
        >
          <input
            type="text"
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            placeholder={
              language === 'pb'
                ? 'ਤੀਰਥ ਸਥਾਨ ਦਾ ਨਾਮ (ਵਿਕਲਪਿਕ)...'
                : language === 'en'
                ? 'Enter pilgrimage site title (optional)...'
                : 'तीर्थ स्थान का नाम / शीर्षक लिखें (वैकल्पिक)...'
            }
            style={{
              backgroundColor: theme.bgSecondary,
              borderColor: theme.cardBorder,
              color: theme.textPrimary,
            }}
            className="flex-1 min-h-[42px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-serif outline-none"
          />
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleUploadImage}
            className="hidden"
          />
          <button
            type="button"
            disabled={isUploading}
            onClick={() => fileRef.current?.click()}
            style={{ backgroundColor: theme.buttonPrimaryBg, color: theme.buttonPrimaryText }}
            className="min-h-[42px] px-4 py-2 rounded-xl font-bold font-serif text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-sm hover:opacity-95 transition cursor-pointer disabled:opacity-60 shrink-0"
          >
            <Upload className="w-4 h-4" />
            <span>
              {isUploading
                ? language === 'pb'
                  ? 'ਅੱਪਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...'
                  : language === 'en'
                  ? 'Saving Image...'
                  : 'सहेजा जा रहा है...'
                : language === 'pb'
                ? 'ਤੀਰਥ ਚਿੱਤਰ ਅੱਪਲੋਡ ਕਰੋ'
                : language === 'en'
                ? 'Upload Teerth Photo'
                : 'तीर्थ चित्र अपलोड करें'}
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
            {/* Image Container with Gold Border Toggle Support */}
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
                className={`overflow-hidden transition-all duration-300 w-full flex items-center justify-center ${
                  isGoldBorderOn
                    ? 'border-4 border-amber-500/80 shadow-2xl rounded-2xl p-2 bg-amber-50/40 dark:bg-stone-900/60'
                    : 'border-0 shadow-none rounded-2xl p-0 bg-transparent'
                }`}
              >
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
                    backgroundColor: theme.buttonPrimaryBg,
                    color: theme.buttonPrimaryText,
                  }}
                  className="flex-1 py-2.5 px-3 rounded-xl font-serif font-bold text-xs inline-flex items-center justify-center gap-1.5 shadow-sm hover:opacity-90 active:scale-95 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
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

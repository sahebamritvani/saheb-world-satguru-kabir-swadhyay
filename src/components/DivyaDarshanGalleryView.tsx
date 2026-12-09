import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Image as ImageIcon,
  Upload,
  Maximize2,
  X,
  Trash2,
  Download,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { Language } from '../types';
import { useAppTheme } from '../theme/ThemeContext';
import { compressDarshanImage } from '../services/customPortraitStore';
import { subscribeToSacredMedia, SacredMediaItem } from '../services/sacredMediaService';
import {
  ADMIN_SLOTS_UPDATED_EVENT,
  SAHEB_DATA_UPDATED_EVENT,
  getInjectedGranthChapters,
} from '../services/adminSlotInjectorStore';
import {
  SAHEB_SLOT_UPDATED_EVENT,
  SAHEB_LOCAL_STORAGE_KEY,
  getSlotBuiltinOverrides,
  getSlotDeletedIds,
} from '../utils/sahebDataStore';
import { stripSmartPasteTags } from '../utils/textSanitizer';
import { sacredHaptics } from '../services/haptics';

interface DivyaDarshanGalleryViewProps {
  language: Language;
  onClose?: () => void;
}

interface GalleryItem {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  sacredSvgType?: 'lotus' | 'jyoti' | 'satyalok' | 'chouka';
  source: 'local' | 'cloud' | 'injected' | 'builtin';
  createdAt: number;
}

const LOCAL_GALLERY_DB = 'sahebworld_divya_gallery_db';
const LOCAL_GALLERY_STORE = 'gallery_images';
const LOCAL_GALLERY_LS_KEY = 'sahebworld_divya_gallery_v1';

function openGalleryDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(LOCAL_GALLERY_DB, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(LOCAL_GALLERY_STORE)) {
          db.createObjectStore(LOCAL_GALLERY_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function readLocalGalleryItems(): Promise<GalleryItem[]> {
  const db = await openGalleryDb();
  if (db) {
    try {
      const rows = await new Promise<GalleryItem[]>((resolve) => {
        const tx = db.transaction(LOCAL_GALLERY_STORE, 'readonly');
        const req = tx.objectStore(LOCAL_GALLERY_STORE).getAll();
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
    const raw = localStorage.getItem(LOCAL_GALLERY_LS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveLocalGalleryItem(item: GalleryItem): Promise<void> {
  const db = await openGalleryDb();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(LOCAL_GALLERY_STORE, 'readwrite');
        tx.objectStore(LOCAL_GALLERY_STORE).put(item);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
    } finally {
      db.close();
    }
  }
  try {
    const prev = await readLocalGalleryItems();
    const merged = [item, ...prev.filter((p) => p.id !== item.id)].slice(0, 40);
    localStorage.setItem(LOCAL_GALLERY_LS_KEY, JSON.stringify(merged));
  } catch {}
}

async function deleteLocalGalleryItem(id: string): Promise<void> {
  const db = await openGalleryDb();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(LOCAL_GALLERY_STORE, 'readwrite');
        tx.objectStore(LOCAL_GALLERY_STORE).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
    } finally {
      db.close();
    }
  }
  try {
    const raw = localStorage.getItem(LOCAL_GALLERY_LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        localStorage.setItem(
          LOCAL_GALLERY_LS_KEY,
          JSON.stringify(parsed.filter((p: GalleryItem) => p.id !== id))
        );
      }
    }
  } catch {}
}

const SacredSvgEmblemCard: React.FC<{ type: NonNullable<GalleryItem['sacredSvgType']> }> = ({ type }) => {
  if (type === 'lotus') {
    return (
      <svg viewBox="0 0 320 240" className="w-full h-full">
        <defs>
          <radialGradient id="lotusBg" cx="50%" cy="45%" r="65%">
            <stop offset="0%" stopColor="#FFFDF7" />
            <stop offset="60%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#FDE68A" />
          </radialGradient>
        </defs>
        <rect width="320" height="240" fill="url(#lotusBg)" />
        <circle cx="160" cy="110" r="68" fill="none" stroke="#D97706" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M160 55 C140 90 140 120 160 142 C180 120 180 90 160 55 Z" fill="#FDE047" stroke="#B45309" strokeWidth="1.5" />
        <path d="M160 142 C125 130 112 96 122 72 C142 84 152 112 160 142 Z" fill="#FEF08A" stroke="#B45309" strokeWidth="1.3" />
        <path d="M160 142 C195 130 208 96 198 72 C178 84 168 112 160 142 Z" fill="#FEF08A" stroke="#B45309" strokeWidth="1.3" />
        <path d="M105 152 Q160 172 215 152" fill="none" stroke="#92400E" strokeWidth="2" />
        <text x="160" y="196" textAnchor="middle" fill="#6B1D1D" fontSize="16" fontWeight="bold">।। सत्यनाम ।।</text>
      </svg>
    );
  }
  if (type === 'jyoti') {
    return (
      <svg viewBox="0 0 320 240" className="w-full h-full">
        <defs>
          <radialGradient id="jyotiBg" cx="50%" cy="45%" r="65%">
            <stop offset="0%" stopColor="#FEF9C3" />
            <stop offset="55%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#7C2D12" />
          </radialGradient>
        </defs>
        <rect width="320" height="240" fill="url(#jyotiBg)" />
        <circle cx="160" cy="96" r="52" fill="#FFFBEB" opacity="0.45" />
        <path d="M160 44 C180 74 185 102 160 124 C135 102 140 74 160 44 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
        <path d="M160 66 C170 84 170 102 160 114 C150 102 150 84 160 66 Z" fill="#FEF08A" />
        <ellipse cx="160" cy="136" rx="46" ry="12" fill="#B45309" />
        <text x="160" y="192" textAnchor="middle" fill="#FFFDF7" fontSize="15" fontWeight="bold">सतगुरु ज्योति दर्शन</text>
      </svg>
    );
  }
  if (type === 'satyalok') {
    return (
      <svg viewBox="0 0 320 240" className="w-full h-full">
        <rect width="320" height="240" fill="#FFFDF7" />
        <circle cx="160" cy="105" r="72" fill="none" stroke="#D97706" strokeWidth="2" />
        <circle cx="160" cy="105" r="54" fill="none" stroke="#6B1D1D" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="160" cy="105" r="34" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
        <text x="160" y="111" textAnchor="middle" fill="#6B1D1D" fontSize="14" fontWeight="bold">सत्यलोक</text>
        <text x="160" y="206" textAnchor="middle" fill="#6B1D1D" fontSize="13" fontWeight="bold">अमरलोक पावन धाम</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 240" className="w-full h-full">
      <rect width="320" height="240" fill="#FEF9C3" />
      <rect x="75" y="45" width="170" height="125" rx="12" fill="#FFFDF7" stroke="#8B2500" strokeWidth="2.5" />
      <rect x="85" y="55" width="150" height="105" rx="8" fill="none" stroke="#D97706" strokeWidth="1.5" />
      <text x="160" y="102" textAnchor="middle" fill="#6B1D1D" fontSize="15" fontWeight="bold">साहेब बंदगी साहेब</text>
      <text x="160" y="128" textAnchor="middle" fill="#92400E" fontSize="12">सतगुरु कबीर पावन चौका</text>
    </svg>
  );
};

export const DivyaDarshanGalleryView: React.FC<DivyaDarshanGalleryViewProps> = ({ language }) => {
  const { theme, isDarkMode } = useAppTheme();
  const [localItems, setLocalItems] = useState<GalleryItem[]>([]);
  const [cloudMedia, setCloudMedia] = useState<SacredMediaItem[]>([]);
  const [syncVersion, setSyncVersion] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [customTitle, setCustomTitle] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isGoldBorderOn, setIsGoldBorderOn] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    readLocalGalleryItems().then(setLocalItems).catch(() => {});
    const unsub = subscribeToSacredMedia((items) => {
      setCloudMedia(items.filter((it) => it.mediaType === 'image'));
    });

    const refresh = () => {
      setSyncVersion((v) => v + 1);
      readLocalGalleryItems().then(setLocalItems).catch(() => {});
    };
    const onSlotUpdated = (e: Event) => {
      const sn = (e as CustomEvent<{ slotNumber?: number | 'all' }>).detail?.slotNumber;
      if (!sn || sn === 'all' || sn === 21) refresh();
    };
    const onStorage = (e: StorageEvent) => {
      if (
        !e.key ||
        e.key === SAHEB_LOCAL_STORAGE_KEY ||
        e.key.includes('saheb_world_injected_data') ||
        e.key.includes('sahebworld_divya_gallery') ||
        e.key.includes('sahebworld_admin_slot')
      ) {
        refresh();
      }
    };

    window.addEventListener(SAHEB_SLOT_UPDATED_EVENT, onSlotUpdated);
    window.addEventListener(SAHEB_DATA_UPDATED_EVENT, refresh);
    window.addEventListener(ADMIN_SLOTS_UPDATED_EVENT, refresh);
    window.addEventListener('storage', onStorage);
    return () => {
      unsub();
      window.removeEventListener(SAHEB_SLOT_UPDATED_EVENT, onSlotUpdated);
      window.removeEventListener(SAHEB_DATA_UPDATED_EVENT, refresh);
      window.removeEventListener(ADMIN_SLOTS_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const builtinFrames: GalleryItem[] = useMemo(
    () => [
      {
        id: 'builtin-lotus',
        title:
          language === 'pb'
            ? 'ਲਹਿਰਤਾਰਾ ਨੀਲ ਕਮਲ ਪ੍ਰਕਾਸ਼'
            : language === 'en'
            ? 'Lahartara Sacred Lotus Manifestation'
            : 'लहरतारा पावन कमल प्राकट्य',
        subtitle:
          language === 'pb'
            ? 'ਕਾਸ਼ੀ ਦੇ ਪਾਵਨ ਸਰੋਵਰ ਉੱਤੇ ਸਤਿਗੁਰੂ ਪ੍ਰਕਾਸ਼'
            : language === 'en'
            ? 'Manifestation upon the pure lotus in Kashi'
            : 'काशी पावन सरोवर में नीले कमल पर दिव्य प्राकट्य',
        sacredSvgType: 'lotus',
        source: 'builtin',
        createdAt: 4,
      },
      {
        id: 'builtin-jyoti',
        title:
          language === 'pb'
            ? 'ਅਖੰਡ ਸਤਯਨਾਮ ਜੋਤਿ ਦਰਸ਼ਨ'
            : language === 'en'
            ? 'Akhand Satyanaam Jyoti Darshan'
            : 'अखंड सत्यनाम ज्योति दर्शन',
        subtitle:
          language === 'pb'
            ? 'ਸ਼ੁੱਧ ਘਿਓ ਦੀਪਕ ਤੇ ਪਾਵਨ ਧਿਆਨ'
            : language === 'en'
            ? 'Eternal luminous flame of devotion'
            : 'सात्विक आस्था एवं ज्ञान-प्रकाश का प्रतीक',
        sacredSvgType: 'jyoti',
        source: 'builtin',
        createdAt: 3,
      },
      {
        id: 'builtin-satyalok',
        title:
          language === 'pb'
            ? 'ਅਮਰਲੋਕ ਤੇ ਸਤਿਲੋਕ ਧਿਆਨ ਮੰਡਲ'
            : language === 'en'
            ? 'Satyalok & Amarlok Meditation Crest'
            : 'सत्यलोक एवं अमरलोक ध्यान मंडल',
        subtitle:
          language === 'pb'
            ? 'ਅਵਿਨਾਸ਼ੀ ਪਰਮ ਧਾਮ ਦੀ ਅੰਦਰੂਨੀ ਯਾਤਰਾ'
            : language === 'en'
            ? 'Contemplation of the imperishable eternal realm'
            : 'अविनाशी अमरधाम की अंतर्मुखी साधना',
        sacredSvgType: 'satyalok',
        source: 'builtin',
        createdAt: 2,
      },
      {
        id: 'builtin-chouka',
        title:
          language === 'pb'
            ? 'ਸਾਹੇਬ ਬੰਦਗੀ ਪਾਵਨ ਚੌਕਾ ਦਰਸ਼ਨ'
            : language === 'en'
            ? 'Saheb Bandagi Sacred Sanctum'
            : 'साहेब बंदगी पावन चौका दर्शन',
        subtitle:
          language === 'pb'
            ? 'ਸਤਿਸੰਗ, ਚੌਕਾ ਆਰਤੀ ਅਤੇ ਮੰਗਲ ਪਾਠ ਪ੍ਰਤੀਕ'
            : language === 'en'
            ? 'Sacred symbol of Satsang & Chouka reverence'
            : 'सत्संग एवं पावन वंदना मंडल',
        sacredSvgType: 'chouka',
        source: 'builtin',
        createdAt: 1,
      },
    ],
    [language]
  );

  const resolvedBuiltinFrames: GalleryItem[] = useMemo(() => {
    const deletedSet = new Set(getSlotDeletedIds(21));
    const overrides = getSlotBuiltinOverrides(21);
    const pickLoc = (val: unknown, fb: string): string => {
      if (!val) return fb;
      if (typeof val === 'string') return stripSmartPasteTags(val) || fb;
      if (typeof val === 'object' && !Array.isArray(val)) {
        const o = val as Record<string, unknown>;
        return stripSmartPasteTags(String(o[language] ?? o.hi ?? o.pb ?? o.en ?? '')) || fb;
      }
      return fb;
    };

    return builtinFrames
      .filter((f) => !deletedSet.has(f.id))
      .map((f) => {
        const ov = overrides[f.id];
        if (!ov) return f;
        const lines = ov.lines && typeof ov.lines === 'object' ? (ov.lines as Record<string, unknown>).hi : undefined;
        const firstLine = Array.isArray(lines) && lines.length > 0 ? stripSmartPasteTags(String(lines[0] || '')) : '';
        const urlCandidate =
          (typeof ov.imageUrl === 'string' && ov.imageUrl.trim()) ||
          firstLine.match(/(data:image\/[^\s]+|https?:\/\/[^\s]+\.(?:png|jpe?g|webp|gif))/i)?.[1];
        return {
          ...f,
          title: pickLoc(ov.title, f.title),
          subtitle: pickLoc(ov.bhavarth, firstLine || f.subtitle || ''),
          ...(urlCandidate ? { imageUrl: urlCandidate, sacredSvgType: undefined } : {}),
        };
      });
  }, [builtinFrames, syncVersion, language]);

  const injectedItems: GalleryItem[] = useMemo(() => {
    const deletedSet = new Set(getSlotDeletedIds(21));
    const chapters = getInjectedGranthChapters('slot-21-damakheda-index') || [];
    const list: GalleryItem[] = [];
    chapters.forEach((ch, cIdx) => {
      if (ch.id && deletedSet.has(ch.id)) return;
      ch.verses.forEach((v, vIdx) => {
        if (v.id && deletedSet.has(String(v.id))) return;
        const joined = v.lines.hi.map((l) => stripSmartPasteTags(l)).join(' ').trim();
        const urlMatch = joined.match(/(data:image\/[^\s]+|https?:\/\/[^\s]+\.(?:png|jpe?g|webp|gif))/i);
        list.push({
          id: `inj-gal-${cIdx}-${vIdx}`,
          title: stripSmartPasteTags(ch.title[language] || ch.title.hi),
          subtitle: stripSmartPasteTags(v.bhavarth?.[language] || v.bhavarth?.hi || (!urlMatch ? joined : '')),
          imageUrl: urlMatch ? urlMatch[1] : undefined,
          sacredSvgType: urlMatch ? undefined : 'lotus',
          source: 'injected',
          createdAt: Date.now() - cIdx,
        });
      });
    });
    return list;
  }, [syncVersion, language]);

  const galleryList = useMemo<GalleryItem[]>(() => {
    const fromCloud: GalleryItem[] = cloudMedia.map((m) => ({
      id: m.id,
      title: m.title,
      subtitle: m.description,
      imageUrl: m.mediaUrl,
      source: 'cloud',
      createdAt: Date.parse(m.createdAt) || Date.now(),
    }));
    return [...localItems, ...injectedItems, ...fromCloud, ...resolvedBuiltinFrames];
  }, [localItems, injectedItems, cloudMedia, resolvedBuiltinFrames]);

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setIsUploading(true);
    setStatusMsg(null);
    try {
      const compressedUrl = await compressDarshanImage(file);
      const fallbackName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim();
      const newItem: GalleryItem = {
        id: `gal-local-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title:
          customTitle.trim() ||
          fallbackName ||
          (language === 'pb'
            ? 'ਪਾਵਨ ਦਰਸ਼ਨ ਚਿੱਤਰ'
            : language === 'en'
            ? 'Sacred Darshan Frame'
            : 'पावन दर्शन चित्र'),
        subtitle:
          language === 'pb'
            ? 'ਤੁਹਾਡੀ ਡਿਵਾਈਸ ਤੇ ਸੁਰੱਖਿਅਤ HD ਦਰਸ਼ਨ ਚਿੱਤਰ'
            : language === 'en'
            ? 'Saved locally in HD safe-frame gallery'
            : 'डिवाइस पर सुरक्षित HD पावन चित्र',
        imageUrl: compressedUrl,
        source: 'local',
        createdAt: Date.now(),
      };
      await saveLocalGalleryItem(newItem);
      setLocalItems((prev) => [newItem, ...prev]);
      setCustomTitle('');
      sacredHaptics.successVibration();
      setStatusMsg({
        type: 'ok',
        text:
          language === 'pb'
            ? '✓ ਪਾਵਨ ਚਿੱਤਰ HD ਗੈਲਰੀ ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਹੋ ਗਿਆ!'
            : language === 'en'
            ? '✓ Sacred image uploaded to your HD gallery!'
            : '✓ पावन चित्र HD दीर्घा में सफलतापूर्वक सहेजा गया!',
      });
    } catch {
      setStatusMsg({
        type: 'err',
        text:
          language === 'pb'
            ? 'ਚਿੱਤਰ ਲੋਡ ਕਰਨ ਵਿੱਚ ਗਲਤੀ ਆਈ, ਕਿਰਪਾ ਕਰਕੇ ਛੋਟੀ ਫਾਈਲ ਚੁਣੋ।'
            : language === 'en'
            ? 'Could not process image. Please choose a valid image file.'
            : 'चित्र संसाधित करने में त्रुटि हुई, कृपया वैध चित्र चुनें।',
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteLocal = async (id: string) => {
    sacredHaptics.lightTap();
    await deleteLocalGalleryItem(id);
    setLocalItems((prev) => prev.filter((it) => it.id !== id));
    if (lightboxItem?.id === id) setLightboxItem(null);
  };

  const handleDownloadImage = (item: GalleryItem) => {
    if (!item.imageUrl) return;
    const link = document.createElement('a');
    link.href = item.imageUrl;
    link.download = `${item.title.replace(/\s+/g, '_')}.png`;
    link.click();
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 pb-10 animate-fadeIn">
      {/* Header Card */}
      <div
        style={{
          background: isDarkMode
            ? 'linear-gradient(135deg, rgba(139,37,0,0.28), rgba(217,119,6,0.14))'
            : 'linear-gradient(135deg, #FFFDF7, #FEF3C7)',
          borderColor: theme.accentGold,
          color: theme.textPrimary,
        }}
        className="rounded-3xl border-2 p-5 sm:p-7 shadow-lg space-y-4"
      >
        <div className="text-center space-y-1.5">
          <p style={{ color: theme.sacredMaroon }} className="text-xs sm:text-sm font-black font-serif">
            {language === 'pb' ? '🌹 ।। ਸਤਯਨਾਮ ।। 🌹' : language === 'en' ? '🌹 || Satyanaam || 🌹' : '🌹 ।। सत्यनाम ।। 🌹'}
          </p>
          <h2 style={{ color: theme.sacredMaroon }} className="text-xl sm:text-3xl font-black font-serif">
            {language === 'pb'
              ? 'ਸਤਿਗੁਰੂ ਕਬੀਰ ਦਿਵਯ ਦਰਸ਼ਨ ਤੇ ਪਾਵਨ ਚਿੱਤਰ ਗੈਲਰੀ'
              : language === 'en'
              ? 'Satguru Kabir Divya Darshan & Sacred Gallery'
              : 'सतगुरु कबीर दिव्य दर्शन एवं पावन चित्र दीर्घा'}
          </h2>
          <p className="text-xs sm:text-sm font-serif opacity-90 max-w-2xl mx-auto">
            {language === 'pb'
              ? 'ਬਿਨਾਂ ਕੱਟੇ (Uncropped) HD ਫ੍ਰੇਮ ਵਿੱਚ ਪਾਵਨ ਦਰਸ਼ਨ ਕਰੋ ਅਤੇ ਆਪਣੇ ਪਵਿੱਤਰ ਚਿੱਤਰ ਇੱਥੇ ਸੁਰੱਖਿਅਤ ਕਰੋ।'
              : language === 'en'
              ? 'View sacred Darshan frames without awkward cropping and upload your own devotional images for HD viewing.'
              : 'बिना कटे (Smart Safe-Frame) में पावन दर्शन करें और अपने पावन चित्र यहाँ HD दीर्घा में सहेजें व देखें।'}
          </p>
        </div>

        {/* Gold Border Toggle Pill */}
        <div className="flex items-center justify-center pt-1">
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
          className="p-3.5 rounded-2xl border flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
        >
          <input
            type="text"
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            placeholder={
              language === 'pb'
                ? 'ਚਿੱਤਰ ਦਾ ਸਿਰਲੇਖ ਲਿਖੋ (ਵਿਕਲਪਿਕ)...'
                : language === 'en'
                ? 'Enter image caption / title (optional)...'
                : 'पावन चित्र का शीर्षक लिखें (वैकल्पिक)...'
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
                ? 'ਪਾਵਨ ਚਿੱਤਰ ਅੱਪਲੋਡ ਕਰੋ'
                : language === 'en'
                ? 'Upload Darshan Image'
                : 'पावन चित्र अपलोड करें'}
            </span>
          </button>
        </div>

        {statusMsg && (
          <div
            className={`p-3 rounded-xl border text-xs sm:text-sm font-bold font-serif flex items-center gap-2 ${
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

      {/* Gallery Grid — Strictly Uncropped object-contain Safe Frames */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {galleryList.map((item) => (
          <div
            key={item.id}
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.accentGold,
              color: theme.textPrimary,
            }}
            className="rounded-3xl border-2 overflow-hidden shadow-md flex flex-col justify-between group"
          >
            {/* Safe Uncropped Image Frame */}
            <div
              onClick={() => {
                sacredHaptics.lightTap();
                setLightboxItem(item);
              }}
              style={{
                background: isDarkMode
                  ? 'radial-gradient(circle at center, rgba(217,119,6,0.14), #18110B)'
                  : 'radial-gradient(circle at center, #FFFDF7, #F5ECD6)',
                borderColor: theme.cardBorder,
              }}
              className="relative w-full aspect-[4/3] p-2.5 border-b flex items-center justify-center cursor-pointer overflow-hidden"
            >
              <div
                className={`w-full h-full flex items-center justify-center transition-all duration-300 relative ${
                  isGoldBorderOn
                    ? 'border-[3px] border-amber-500 shadow-[0_0_22px_rgba(217,119,6,0.35)] rounded-xl p-3 bg-amber-50/50 dark:bg-stone-900/80 ring-2 ring-amber-300/60'
                    : 'border-0 shadow-none rounded-xl p-0 bg-transparent'
                }`}
              >
                {isGoldBorderOn && (
                  <>
                    <div className="absolute top-1 left-1.5 text-[10px] text-amber-600 dark:text-amber-400 font-serif select-none pointer-events-none">╔═❖</div>
                    <div className="absolute top-1 right-1.5 text-[10px] text-amber-600 dark:text-amber-400 font-serif select-none pointer-events-none">❖═╗</div>
                    <div className="absolute bottom-1 left-1.5 text-[10px] text-amber-600 dark:text-amber-400 font-serif select-none pointer-events-none">╚═❖</div>
                    <div className="absolute bottom-1 right-1.5 text-[10px] text-amber-600 dark:text-amber-400 font-serif select-none pointer-events-none">❖═╝</div>
                    <div className="absolute top-0.5 left-1/2 -translate-x-1/2 text-[8px] text-amber-500 font-serif select-none pointer-events-none">🪷</div>
                    <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 text-[8px] text-amber-500 font-serif select-none pointer-events-none">🪷</div>
                  </>
                )}
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="max-w-full max-h-full w-full h-full object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full rounded-xl overflow-hidden border border-amber-500/30">
                    <SacredSvgEmblemCard type={item.sacredSvgType || 'lotus'} />
                  </div>
                )}
              </div>

              <button
                type="button"
                aria-label="HD View"
                className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/65 text-white text-[11px] font-bold font-serif inline-flex items-center gap-1 opacity-90 hover:opacity-100 transition cursor-pointer"
              >
                <Maximize2 className="w-3 h-3" />
                <span>HD</span>
              </button>
            </div>

            {/* Metadata & Actions */}
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 style={{ color: theme.sacredMaroon }} className="text-sm sm:text-base font-black font-serif leading-snug">
                    {item.title}
                  </h3>
                  {item.source === 'injected' && (
                    <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  )}
                </div>
                {item.subtitle && (
                  <p className="text-xs font-serif opacity-85 leading-relaxed line-clamp-2">
                    {item.subtitle}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t" style={{ borderColor: theme.cardBorder }}>
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  style={{ borderColor: theme.cardBorder, color: theme.sacredMaroon }}
                  className="px-3 py-1.5 rounded-xl border text-xs font-bold font-serif inline-flex items-center gap-1.5 hover:bg-amber-500/10 transition cursor-pointer"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>{language === 'pb' ? 'HD ਦਰਸ਼ਨ' : language === 'en' ? 'View HD' : 'HD दर्शन'}</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {item.imageUrl && (
                    <button
                      type="button"
                      onClick={() => handleDownloadImage(item)}
                      style={{ borderColor: theme.cardBorder, color: theme.textPrimary }}
                      className="p-1.5 rounded-xl border hover:bg-amber-500/10 transition cursor-pointer"
                      title={language === 'en' ? 'Download' : 'डाउनलोड'}
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {item.source === 'local' && (
                    <button
                      type="button"
                      onClick={() => handleDeleteLocal(item.id)}
                      className="p-1.5 rounded-xl border border-red-500/30 text-red-700 dark:text-red-300 hover:bg-red-500/10 transition cursor-pointer"
                      title={language === 'en' ? 'Delete' : 'हटाएं'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* HD Lightbox Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-[150] bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ backgroundColor: theme.cardBg, borderColor: theme.accentGold, color: theme.textPrimary }}
            className="w-full max-w-4xl max-h-[90vh] rounded-3xl border-2 overflow-hidden shadow-2xl flex flex-col"
          >
            <div
              style={{ backgroundColor: theme.stepActiveBg, borderColor: theme.cardBorder }}
              className="px-4 py-3 border-b flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <h3 style={{ color: theme.sacredMaroon }} className="text-sm sm:text-base font-black font-serif truncate">
                  {lightboxItem.title}
                </h3>
                {lightboxItem.subtitle && (
                  <p className="text-[11px] font-serif opacity-80 truncate">{lightboxItem.subtitle}</p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {lightboxItem.imageUrl && (
                  <button
                    type="button"
                    onClick={() => handleDownloadImage(lightboxItem)}
                    style={{ backgroundColor: theme.buttonPrimaryBg, color: theme.buttonPrimaryText }}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold font-serif inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{language === 'pb' ? 'ਡਾਊਨਲੋਡ' : language === 'en' ? 'Download' : 'डाउनलोड'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  style={{ borderColor: theme.cardBorder, color: theme.textPrimary }}
                  className="p-1.5 rounded-xl border hover:bg-black/10 cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              style={{
                background: isDarkMode ? '#140F0A' : '#FFFDF7',
              }}
              className="flex-1 min-h-0 p-4 flex items-center justify-center overflow-auto"
            >
              {lightboxItem.imageUrl ? (
                <img
                  src={lightboxItem.imageUrl}
                  alt={lightboxItem.title}
                  className="max-w-full max-h-[72vh] object-contain rounded-2xl shadow-lg"
                />
              ) : (
                <div className="w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden border border-amber-500/40 shadow-lg">
                  <SacredSvgEmblemCard type={lightboxItem.sacredSvgType || 'lotus'} />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

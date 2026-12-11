import React, { useState, useEffect, useMemo } from 'react';
import {
  Maximize2,
  X,
  Download,
  Share2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Language } from '../types';
import { useAppTheme } from '../theme/ThemeContext';
import { sacredHaptics } from '../services/haptics';
import { getRawCloudinaryUrl, optimizeCloudinaryImageUrl } from '../utils/cloudinaryOptimizer';
import { subscribeToSacredMedia, SacredMediaItem } from '../services/sacredMediaService';
import { ADMIN_SLOTS_UPDATED_EVENT, SAHEB_DATA_UPDATED_EVENT } from '../services/adminSlotInjectorStore';
import {
  SAHEB_LOCAL_STORAGE_KEY,
  SAHEB_SLOT_UPDATED_EVENT,
  ensureSlotBuiltinsLoaded,
} from '../utils/sahebDataStore';
import { getSlot60WallpapersFromPool } from '../utils/sharedMediaPool';

interface TeerthGalleryViewProps {
  language: Language;
  onClose?: () => void;
  onOpenSettings?: () => void;
  onSelectLanguage?: (lang: Language) => void;
}

export interface TeerthItem {
  id: string;
  title: { hi: string; pb: string; en: string };
  subtitle: { hi: string; pb: string; en: string };
  imageUrl: string;
  order: number;
}

/**
 * Normalizes any Cloudinary URL so `/upload/` always contains `f_auto,q_auto/` immediately after it.
 * Rejects Base64 (`data:image/...`) and local `/assets/` paths so Slot 60 strictly uses internet URLs.
 */
export function normalizeCloudinaryWallpaperUrl(rawUrl: string): string {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) return '';
  if (/^data:/i.test(trimmed) || trimmed.startsWith('/assets/')) return '';
  if (!/^https?:\/\//i.test(trimmed)) return '';
  return optimizeCloudinaryImageUrl(trimmed);
}

/**
 * Permanent app-wide Cloudinary wallpaper list visible identically to every user.
 */
export const SACRED_CLOUDINARY_WALLPAPERS: TeerthItem[] = [
  {
    id: 'satguru-ji-01',
    title: {
      hi: 'सतगुरु कबीर साहेब पावन दर्शन १',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਪਾਵਨ ਦਰਸ਼ਨ ੧',
      en: 'Satguru Kabir Saheb Sacred Darshan 1',
    },
    subtitle: {
      hi: 'सत्यनाम अविनाशी सतगुरु कबीर साहेब पावन छवि',
      pb: 'ਸਤਯਨਾਮ ਅਵਿਨਾਸ਼ੀ ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਪਾਵਨ ਛਵੀ',
      en: 'Sacred HD Wallpaper · Satguru Kabir Saheb',
    },
    imageUrl: normalizeCloudinaryWallpaperUrl(
      'https://res.cloudinary.com/h2q54ogt/image/upload/v1796797455/Satguru_ji_01.jpg'
    ),
    order: 1,
  },
  {
    id: 'satguru-ji-02',
    title: {
      hi: 'सतगुरु कबीर साहेब पावन दर्शन २',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਪਾਵਨ ਦਰਸ਼ਨ ੨',
      en: 'Satguru Kabir Saheb Sacred Darshan 2',
    },
    subtitle: {
      hi: 'दिव्य भक्ति एवं करुणा सागर पावन दर्शन',
      pb: 'ਦਿਵਯ ਭਗਤੀ ਤੇ ਕਰੁਣਾ ਸਾਗਰ ਪਾਵਨ ਦਰਸ਼ਨ',
      en: 'Divine Grace & Serene Devotion Wallpaper',
    },
    imageUrl: normalizeCloudinaryWallpaperUrl(
      'https://res.cloudinary.com/h2q54ogt/image/upload/v1796797457/Satguru_ji_02.jpg'
    ),
    order: 2,
  },
  {
    id: 'satguru-ji-03',
    title: {
      hi: 'सतगुरु कबीर साहेब पावन दर्शन ३',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਪਾਵਨ ਦਰਸ਼ਨ ੩',
      en: 'Satguru Kabir Saheb Sacred Darshan 3',
    },
    subtitle: {
      hi: 'परम पावन सतगुरु देव दिव्य स्वरूप झांकी',
      pb: 'ਪਰਮ ਪਾਵਨ ਸਤਗੁਰੂ ਦੇਵ ਦਿਵਯ ਸਰੂਪ ਝਾਕੀ',
      en: 'Pawan Swaroop & Sacred Serenity Wallpaper',
    },
    imageUrl: normalizeCloudinaryWallpaperUrl(
      'https://res.cloudinary.com/h2q54ogt/image/upload/v1796797451/Satguru_ji_03.jpg'
    ),
    order: 3,
  },
  {
    id: 'satguru-ji-04',
    title: {
      hi: 'सतगुरु कबीर साहेब पावन दर्शन ४',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਪਾਵਨ ਦਰਸ਼ਨ ੪',
      en: 'Satguru Kabir Saheb Sacred Darshan 4',
    },
    subtitle: {
      hi: 'अनंत ज्ञान प्रकाश व सत्यनाम ध्यान वॉलपेपर',
      pb: 'ਅਨੰਤ ਗਿਆਨ ਪ੍ਰਕਾਸ਼ ਤੇ ਸਤਯਨਾਮ ਧਿਆਨ ਵਾਲਪੇਪਰ',
      en: 'Eternal Wisdom & Satyanaam Meditation Wallpaper',
    },
    imageUrl: normalizeCloudinaryWallpaperUrl(
      'https://res.cloudinary.com/h2q54ogt/image/upload/v1796797501/Satguruji_04.jpg'
    ),
    order: 4,
  },
  {
    id: 'satguru-ji-05',
    title: {
      hi: 'सतगुरु कबीर साहेब पावन दर्शन ५',
      pb: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਪਾਵਨ ਦਰਸ਼ਨ ੫',
      en: 'Satguru Kabir Saheb Sacred Darshan 5',
    },
    subtitle: {
      hi: 'साधना कक्ष व मोबाइल होम-स्क्रीन पावन झांकी',
      pb: 'ਸਾਧਨਾ ਕਕਸ਼ ਤੇ ਮੋਬਾਈਲ ਹੋਮ-ਸਕ੍ਰੀਨ ਪਾਵਨ ਝਾਕੀ',
      en: 'HD Sacred Shrine & Home Screen Wallpaper',
    },
    imageUrl: normalizeCloudinaryWallpaperUrl(
      'https://res.cloudinary.com/h2q54ogt/image/upload/v1796797466/Satguru_ji_05.jpg'
    ),
    order: 5,
  },
];

export const DivyaDarshanTeerthGalleryView: React.FC<TeerthGalleryViewProps> = ({
  language,
}) => {
  const { theme, isDarkMode } = useAppTheme();
  const [lightboxItem, setLightboxItem] = useState<TeerthItem | null>(null);
  const [isGoldBorderOn, setIsGoldBorderOn] = useState(false);
  const [cloudMedia, setCloudMedia] = useState<SacredMediaItem[]>([]);
  const [syncTick, setSyncTick] = useState(0);

  useEffect(() => {
    Promise.all([ensureSlotBuiltinsLoaded(21), ensureSlotBuiltinsLoaded(60)])
      .then(() => setSyncTick((v) => v + 1))
      .catch(() => {});

    const unsub = subscribeToSacredMedia((items) => {
      setCloudMedia(items.filter((it) => it.mediaType === 'image'));
    });
    const refresh = () => setSyncTick((v) => v + 1);
    const onSlotUpdated = (e: Event) => {
      const sn = (e as CustomEvent<{ slotNumber?: number | 'all' }>).detail?.slotNumber;
      if (!sn || sn === 'all' || sn === 21 || sn === 60) refresh();
    };
    const onStorage = (e: StorageEvent) => {
      if (
        !e.key ||
        e.key === SAHEB_LOCAL_STORAGE_KEY ||
        e.key.includes('saheb_world_injected_data') ||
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

  const wallpapers: TeerthItem[] = useMemo(() => {
    void syncTick;
    return getSlot60WallpapersFromPool(cloudMedia)
      .filter((entry) => Boolean(entry.imageUrl))
      .map((entry, idx) => ({
        id: entry.id,
        title: entry.title,
        subtitle: entry.subtitle,
        imageUrl: entry.imageUrl || '',
        order: entry.order || idx + 1,
      }));
  }, [cloudMedia, syncTick]);

  const lightboxIndex = lightboxItem
    ? wallpapers.findIndex((w) => w.id === lightboxItem.id)
    : -1;

  const handleNavigateLightbox = (direction: -1 | 1) => {
    if (lightboxIndex === -1 || wallpapers.length === 0) return;
    sacredHaptics.lightTap();
    const nextIdx =
      (lightboxIndex + direction + wallpapers.length) % wallpapers.length;
    setLightboxItem(wallpapers[nextIdx]);
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        e.preventDefault();
        setLightboxItem(null);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleNavigateLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNavigateLightbox(1);
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [lightboxItem, lightboxIndex, wallpapers]);

  const handleDownloadImage = async (item: TeerthItem) => {
    sacredHaptics.mediumTap();
    const safeUrl = normalizeCloudinaryWallpaperUrl(item.imageUrl);
    try {
      if (!isGoldBorderOn) {
        const resp = await fetch(safeUrl, { mode: 'cors' });
        const blob = await resp.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `saheb-world-${item.id}.jpg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        return;
      }

      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Image load error'));
        img.src = safeUrl;
      });

      const pad = Math.round(Math.max(img.width, img.height) * 0.055);
      const canvas = document.createElement('canvas');
      canvas.width = img.width + pad * 2;
      canvas.height = img.height + pad * 2;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('No canvas');

      ctx.fillStyle = '#FDF6E3';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = Math.max(6, Math.round(pad * 0.22));
      ctx.strokeRect(pad * 0.35, pad * 0.35, canvas.width - pad * 0.7, canvas.height - pad * 0.7);

      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = Math.max(2, Math.round(pad * 0.07));
      ctx.strokeRect(pad * 0.65, pad * 0.65, canvas.width - pad * 1.3, canvas.height - pad * 1.3);

      ctx.drawImage(img, pad, pad, img.width, img.height);

      ctx.fillStyle = '#B45309';
      ctx.font = `bold ${Math.max(18, Math.round(pad * 0.45))}px serif`;
      ctx.fillText('❖', pad * 0.18, pad * 0.52);
      ctx.fillText('❖', canvas.width - pad * 0.62, pad * 0.52);
      ctx.fillText('❖', pad * 0.18, canvas.height - pad * 0.22);
      ctx.fillText('❖', canvas.width - pad * 0.62, canvas.height - pad * 0.22);

      canvas.toBlob((blob) => {
        if (!blob) {
          window.open(safeUrl, '_blank');
          return;
        }
        const dlUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = dlUrl;
        a.download = `saheb-world-${item.id}-gold-frame.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(dlUrl), 1000);
      }, 'image/png');
    } catch {
      window.open(safeUrl, '_blank');
    }
  };

  const handleShareImage = async (item: TeerthItem) => {
    sacredHaptics.lightTap();
    const txt = `${item.title[language] || item.title.hi} — ${item.subtitle[language] || item.subtitle.hi}\n।।साहेब बंदगी साहेब।। 🙏 (Saheb World)`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: item.title[language] || item.title.hi,
          text: txt,
          url: window.location.href,
        });
      } catch {}
    } else {
      navigator.clipboard.writeText(txt);
    }
  };

  return (
    <div className="w-full space-y-4 pb-8">
      {/* Compact Top Strip — keeps wallpapers visible immediately on open */}
      <div
        style={{
          backgroundColor: isDarkMode ? '#1E150F' : '#FFFDF9',
          borderColor: 'rgba(217, 119, 6, 0.38)',
        }}
        className="rounded-2xl border px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-sm flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full p-0.5 border border-amber-500/60 overflow-hidden bg-amber-500/15 shrink-0">
            <img
              src={wallpapers[0]?.imageUrl || SACRED_CLOUDINARY_WALLPAPERS[0]?.imageUrl}
              alt="Satguru Kabir Saheb Swaroop"
              crossOrigin="anonymous"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/Saheb_World_icon.jpg';
              }}
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <div className="min-w-0">
            <h2
              style={{ color: theme.sacredMaroon }}
              className="text-sm sm:text-base font-serif font-black leading-snug"
            >
              {language === 'pb'
                ? 'ਸਤਗੁਰੂ ਪਾਵਨ ਦਰਸ਼ਨ'
                : language === 'en'
                ? 'Satguru Pawan Darshan'
                : 'सतगुरु पावन दर्शन'}
            </h2>
            <p className="text-[11px] sm:text-xs font-serif opacity-80 leading-snug">
              {language === 'pb'
                ? 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੇ ਪਾਵਨ HD ਦਰਸ਼ਨ ਤੇ ਵਾਲਪੇਪਰ'
                : language === 'en'
                ? 'Sacred HD wallpapers of Satguru Kabir Saheb'
                : 'सतगुरु कबीर साहेब के पावन HD दर्शन एवं वॉलपेपर'}
            </p>
          </div>
        </div>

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
          className="px-3 py-1.5 rounded-xl border font-serif font-bold text-xs flex items-center gap-1.5 transition cursor-pointer shadow-2xs hover:opacity-90 whitespace-nowrap shrink-0 ml-auto"
        >
          <span>🖼️</span>
          <span>
            {language === 'pb'
              ? `ਸੁਨਹਿਰੀ ਬਾਰਡਰ: ${isGoldBorderOn ? 'ਚਾਲੂ' : 'ਬੰਦ'}`
              : language === 'en'
              ? `Gold Border: ${isGoldBorderOn ? 'ON' : 'OFF'}`
              : `सुनहरा बॉर्डर: ${isGoldBorderOn ? 'चालू' : 'बंद'}`}
          </span>
        </button>
      </div>

      {/* Responsive 1-2 Column Gallery Grid — spacious for both Landscape & Portrait images with full object-contain */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {wallpapers.map((item) => (
          <div
            key={item.id}
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.accentGold,
              color: theme.textPrimary,
            }}
            className="rounded-2xl border-2 shadow-md flex flex-col justify-between group overflow-hidden"
          >
            {/* Full-Image Container: object-contain with safe padding so names & edges never clip on horizontal or vertical photos */}
            <div
              onClick={() => {
                sacredHaptics.lightTap();
                setLightboxItem(item);
              }}
              style={{
                background: isDarkMode ? '#120D0A' : '#F9F5EB',
              }}
              className="relative cursor-pointer p-3 sm:p-4 flex items-center justify-center min-h-[160px]"
            >
              <div
                className={`relative w-full flex items-center justify-center transition-all duration-300 ${
                  isGoldBorderOn
                    ? 'border-[3px] border-amber-500 shadow-[0_0_20px_rgba(217,119,6,0.3)] rounded-xl p-4 sm:p-5 bg-amber-50/50 dark:bg-stone-900/80 ring-2 ring-amber-300/60'
                    : 'border-0 p-1 bg-transparent'
                }`}
              >
                {isGoldBorderOn && (
                  <>
                    <div className="absolute top-1 left-1.5 text-[10px] text-amber-600 dark:text-amber-400 font-serif select-none pointer-events-none">╔═❖</div>
                    <div className="absolute top-1 right-1.5 text-[10px] text-amber-600 dark:text-amber-400 font-serif select-none pointer-events-none">❖═╗</div>
                    <div className="absolute bottom-1 left-1.5 text-[10px] text-amber-600 dark:text-amber-400 font-serif select-none pointer-events-none">╚═❖</div>
                    <div className="absolute bottom-1 right-1.5 text-[10px] text-amber-600 dark:text-amber-400 font-serif select-none pointer-events-none">❖═╝</div>
                  </>
                )}
                <img
                  src={optimizeCloudinaryImageUrl(item.imageUrl)}
                  alt={item.title[language] || item.title.hi}
                  loading="lazy"
                  crossOrigin="anonymous"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const imgEl = e.currentTarget as HTMLImageElement;
                    const rawUrl = getRawCloudinaryUrl(item.imageUrl);
                    if (rawUrl && !imgEl.dataset.rawFallbackApplied && imgEl.src !== rawUrl) {
                      imgEl.dataset.rawFallbackApplied = '1';
                      imgEl.src = rawUrl;
                      return;
                    }
                    if (!imgEl.dataset.fallbackApplied) {
                      imgEl.dataset.fallbackApplied = '1';
                      imgEl.src = '/Saheb_World_icon.jpg';
                    }
                  }}
                  className="w-full h-auto max-h-[380px] sm:max-h-[430px] object-contain block mx-auto"
                />
              </div>

              <button
                type="button"
                aria-label="Full View"
                onClick={(e) => {
                  e.stopPropagation();
                  sacredHaptics.lightTap();
                  setLightboxItem(item);
                }}
                className="absolute top-3 right-3 bg-black/55 text-white p-2 rounded-xl backdrop-blur-xs opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Card Content & Action Bar */}
            <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-1">
                <h3
                  style={{ color: theme.sacredMaroon }}
                  className="font-serif font-black text-base sm:text-lg leading-snug break-words"
                >
                  {item.title[language] || item.title.hi}
                </h3>
                <p className="text-xs font-serif opacity-80 leading-relaxed break-words">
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
                  className="flex-1 py-2.5 px-4 rounded-xl border font-serif font-bold text-xs inline-flex items-center justify-center gap-1.5 shadow-sm hover:opacity-90 active:scale-95 transition cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>
                    {language === 'pb'
                      ? 'ਵਾਲਪੇਪਰ ਡਾਊਨਲੋਡ'
                      : language === 'en'
                      ? 'Download Wallpaper'
                      : 'वॉलपेपर डाउनलोड करें'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleShareImage(item)}
                  style={{
                    backgroundColor: theme.bgSecondary,
                    borderColor: theme.cardBorder,
                    color: theme.textPrimary,
                  }}
                  className="py-2.5 px-3.5 rounded-xl border font-serif font-bold text-xs inline-flex items-center justify-center gap-1.5 shadow-2xs hover:opacity-90 active:scale-95 transition cursor-pointer shrink-0"
                  title="Share"
                  aria-label="Share"
                >
                  <Share2 className="w-3.5 h-3.5 text-amber-600" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Responsive Viewport-Safe Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title[language] || lightboxItem.title.hi}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-[250] flex items-center justify-center p-2.5 sm:p-5 bg-black/88 backdrop-blur-md animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92dvh] rounded-2xl border border-amber-500/40 bg-[#140E0A]/95 text-white shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Sticky Popup Header Bar (Close button always safely inside viewport) */}
            <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-3 border-b border-amber-500/25 bg-black/45">
              <div className="min-w-0 flex items-center gap-2.5">
                {wallpapers.length > 1 && lightboxIndex >= 0 && (
                  <span className="px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/35 text-amber-200 font-mono text-xs tabular-nums shrink-0">
                    {lightboxIndex + 1} / {wallpapers.length}
                  </span>
                )}
                <h3 className="font-serif font-bold text-sm sm:text-base text-amber-50 truncate">
                  {lightboxItem.title[language] || lightboxItem.title.hi}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  sacredHaptics.lightTap();
                  setLightboxItem(null);
                }}
                aria-label="Close"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-red-600/80 border border-white/20 text-white flex items-center justify-center transition cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Flexible Image Canvas Viewport — full object-contain for both Portrait & Landscape */}
            <div className="relative flex-1 min-h-0 flex items-center justify-center p-3 sm:p-5 bg-black/40 overflow-hidden">
              {wallpapers.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleNavigateLightbox(-1)}
                  aria-label="Previous wallpaper"
                  className="absolute left-2 sm:left-3 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/65 hover:bg-amber-600/90 border border-amber-400/40 text-white flex items-center justify-center transition cursor-pointer shadow-lg"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <div
                className={`relative max-w-full max-h-full flex items-center justify-center transition-all duration-300 ${
                  isGoldBorderOn
                    ? 'border-[3px] border-amber-400 shadow-[0_0_28px_rgba(217,119,6,0.45)] rounded-2xl p-3 sm:p-5 bg-stone-900/90 ring-2 ring-amber-300/60'
                    : 'border-0 p-1 bg-transparent'
                }`}
              >
                {isGoldBorderOn && (
                  <>
                    <div className="absolute top-1 left-2 text-[11px] text-amber-400 font-serif select-none pointer-events-none">╔═❖</div>
                    <div className="absolute top-1 right-2 text-[11px] text-amber-400 font-serif select-none pointer-events-none">❖═╗</div>
                    <div className="absolute bottom-1 left-2 text-[11px] text-amber-400 font-serif select-none pointer-events-none">╚═❖</div>
                    <div className="absolute bottom-1 right-2 text-[11px] text-amber-400 font-serif select-none pointer-events-none">❖═╝</div>
                  </>
                )}
                <img
                  src={optimizeCloudinaryImageUrl(lightboxItem.imageUrl)}
                  alt={lightboxItem.title[language] || lightboxItem.title.hi}
                  crossOrigin="anonymous"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const imgEl = e.currentTarget as HTMLImageElement;
                    const rawUrl = getRawCloudinaryUrl(lightboxItem.imageUrl);
                    if (rawUrl && !imgEl.dataset.rawFallbackApplied && imgEl.src !== rawUrl) {
                      imgEl.dataset.rawFallbackApplied = '1';
                      imgEl.src = rawUrl;
                      return;
                    }
                    if (!imgEl.dataset.fallbackApplied) {
                      imgEl.dataset.fallbackApplied = '1';
                      imgEl.src = '/Saheb_World_icon.jpg';
                    }
                  }}
                  className="max-w-full max-h-[calc(92dvh-180px)] w-auto h-auto object-contain block rounded-lg"
                />
              </div>

              {wallpapers.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleNavigateLightbox(1)}
                  aria-label="Next wallpaper"
                  className="absolute right-2 sm:right-3 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/65 hover:bg-amber-600/90 border border-amber-400/40 text-white flex items-center justify-center transition cursor-pointer shadow-lg"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Sticky Popup Footer Bar */}
            <div className="shrink-0 px-4 py-3 border-t border-amber-500/25 bg-black/50 space-y-2.5">
              <p className="text-xs sm:text-sm font-serif text-amber-200/90 text-center break-words">
                {lightboxItem.subtitle[language] || lightboxItem.subtitle.hi}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    sacredHaptics.lightTap();
                    setIsGoldBorderOn((prev) => !prev);
                  }}
                  className={`px-3 py-2 rounded-xl border text-xs font-serif font-bold inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                    isGoldBorderOn
                      ? 'bg-amber-600 border-amber-400 text-white'
                      : 'bg-white/10 border-amber-400/35 text-amber-100 hover:bg-white/15'
                  }`}
                >
                  <span>🖼️</span>
                  <span>
                    {language === 'pb'
                      ? `ਸੁਨਹਿਰੀ ਬਾਰਡਰ: ${isGoldBorderOn ? 'ਚਾਲੂ' : 'ਬੰਦ'}`
                      : language === 'en'
                      ? `Gold Border: ${isGoldBorderOn ? 'ON' : 'OFF'}`
                      : `सुनहरा बॉर्डर: ${isGoldBorderOn ? 'चालू' : 'बंद'}`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDownloadImage(lightboxItem)}
                  className="px-4 py-2 rounded-xl border border-amber-500 bg-[#7F1D1D] hover:bg-[#991B1B] text-amber-100 text-xs font-serif font-bold inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>
                    {language === 'pb'
                      ? 'ਵਾਲਪੇਪਰ ਡਾਊਨਲੋਡ'
                      : language === 'en'
                      ? 'Download Wallpaper'
                      : 'वॉलपेपर डाउनलोड करें'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleShareImage(lightboxItem)}
                  className="px-3.5 py-2 rounded-xl border border-amber-400/35 bg-white/10 hover:bg-white/15 text-amber-100 text-xs font-serif font-bold inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                >
                  <Share2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>{language === 'pb' ? 'ਸਾਂਝਾ ਕਰੋ' : language === 'en' ? 'Share' : 'शेयर करें'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

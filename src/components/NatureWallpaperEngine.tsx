import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Download, 
  Share2, 
  RotateCcw, 
  Image as ImageIcon, 
  Sliders, 
  Check, 
  Smartphone, 
  Sun, 
  Feather, 
  Type, 
  Volume2,
  Maximize2,
  X,
  ChevronDown,
  Languages,
  Camera,
  Upload,
  Trash2 as TrashIcon,
  CheckCircle2,
} from 'lucide-react';
import { Sakhi, Language, SACRED_BRANDING } from '../types';
import { translations } from '../data/translations';
import { sakhisDatabase } from '../data/sakhis';
import { SggsKabirVerse, FALLBACK_HUKAMNAMA_VERSE } from '../data/sggsKabirMetadata';
import { satyanaamAudio } from '../services/audioDhun';
import { downloadOrShareImage, triggerBlobDownload, GeneratedCardResult } from '../services/quoteCardGenerator';
import { autoCorrectSacredText, formatCoupletString, formatCoupletIntoTwoLines, ensureSatguruKabirSaheb } from '../utils/textSanitizer';
import { SACRED_SHARE_TEMPLATE, buildStandardShareText } from '../services/shareTemplate';
import { useAppTheme } from '../theme/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { sacredHaptics } from '../services/haptics';
import { drawProceduralWallpaper, drawReadabilityVignette } from '../services/sacredWallpaperCanvasArt';
import banyanGhatWallpaper from '../assets/images/clean_banyan_ghat_nature_1794927914606.jpg';
import magharDhamWallpaper from '../assets/images/clean_maghar_dham_nature_1794927914335.jpg';
import kabirChauraKashiWallpaper from '../assets/images/kabir_chaura_kashi_dham_1795824432847.jpg';
import lahartaraPondWallpaper from '../assets/images/lahartara_lotus_pond_dham_1795824433502.jpg';
import bandhavgarhHillWallpaper from '../assets/images/bandhavgarh_kabir_hill_dham_1795824434607.jpg';
import jagannathPuriMathWallpaper from '../assets/images/jagannath_puri_math_dham_1795824434844.jpg';
import damakhedaDarshanWallpaper from '../assets/images/damakheda_darshan_sthal_dham_1795824435749.jpg';
import sahebEmblemWallpaper from '../assets/images/saheb_world_emblem_wallpaper_1794954938340.jpg';
import lightFloralWallpaper from '../assets/images/light_floral_geometric_wallpaper_1794955840163.jpg';
import lightLotusWallpaper from '../assets/images/light_lotus_blossom_wallpaper_1794956964295.jpg';

const magharAuthenticWallpaper = magharDhamWallpaper;

interface NatureWallpaperEngineProps {
  language: Language;
  onLanguageChange?: (lang: Language) => void;
  isBellEnabled?: boolean;
  onClose?: () => void;
  initialHukamnama?: { verse: SggsKabirVerse; triggerKey: number } | null;
}

export type WallpaperCategory = 'dhams' | 'gardens' | 'nature' | 'geometry';

export type WallpaperPreset = 
  // 🏛️ श्रेणी १: पावन स्थल एवं प्रतीक (Sacred Kabir Sthals & Emblems)
  | 'lahartara_pond'
  | 'maghar_dham'
  | 'kabir_chaura_kashi'
  | 'saheb_app_icon'
  | 'bandhavgarh_forest'
  | 'satlok_divya_dham'
  | 'neeru_teela_entrance'
  | 'kabirchaura_charan_paduka'
  | 'maghar_sunset_samadhi'
  | 'kabirchaura_campus_shikhara'
  | 'kabir_mandir_satsang_garbhagriha'
  | 'kabir_samadhi_shrine_floral'
  | 'kabir_inner_sanctum_door'
  // 🌸 श्रेणी २: पुष्प उद्यान एवं कमल (Flowers & Sacred Gardens)
  | 'white_lotus_sanctuary'
  | 'parijat_rose_garden'
  // 🌿 श्रेणी ३: शांत प्रकृति (Serene Nature)
  | 'brahma_muhurta_dawn'
  | 'moonlit_serenity'
  | 'tapovan_golden_sunrise_banyan'
  | 'divine_banyan_portal_light'
  | 'sacred_hillside_nature_grove'
  // 💠 श्रेणी ४: दिव्य ज्यामितीय पैटर्न (Sacred Geometric Patterns)
  | 'ashtakamal_mandala'
  | 'royal_arch_lattice'
  | 'royal_bhojpatra'
  // 📸 गैलरी से कस्टम चित्र
  | 'custom_photo'
  // Backwards-compatible aliases
  | 'damakheda_bandhavgarh'
  | 'damakheda_darshan'
  | 'jagannath_puri_math'
  | 'banyan_ghat'
  | 'saheb_icon_emblem'
  | 'maghar_authentic'
  | 'light_floral_geometric'
  | 'light_lotus'
  | 'dawn_mountain'
  | 'emerald_forest'
  | 'sunset_sky'
  | 'sacred_river'
  | 'golden_autumn';

export interface PresetItem {
  id: WallpaperPreset;
  category: WallpaperCategory;
  title: string;
  sub: string;
  imgSrc?: string;
  useProceduralCanvas?: boolean;
  accent: string;
  previewGradient?: string;
}

export const SACRED_WALLPAPER_CATEGORIES: {
  id: WallpaperCategory;
  icon: string;
  title: Record<Language, string>;
}[] = [
  {
    id: 'dhams',
    icon: '✨',
    title: {
      hi: 'पावन स्थल एवं प्रतीक',
      pb: 'ਪਾਵਨ ਅਸਥਾਨ ਤੇ ਪ੍ਰਤੀਕ',
      en: 'Sacred Sthals & Emblems',
    },
  },
  {
    id: 'gardens',
    icon: '🌸',
    title: {
      hi: 'पुष्प उद्यान एवं कमल',
      pb: 'ਫੁੱਲ ਬਗ਼ੀਚਾ ਤੇ ਕਮਲ',
      en: 'Flowers & Sacred Gardens',
    },
  },
  {
    id: 'nature',
    icon: '🌿',
    title: {
      hi: 'शांत प्रकृति',
      pb: 'ਸ਼ਾਂਤ ਕੁਦਰਤ',
      en: 'Serene Nature',
    },
  },
  {
    id: 'geometry',
    icon: '💠',
    title: {
      hi: 'दिव्य ज्यामितीय पैटर्न',
      pb: 'ਦਿਵਯ ਜਿਆਮਿਤੀ ਪੈਟਰਨ',
      en: 'Sacred Geometric Patterns',
    },
  },
];

export const NatureWallpaperEngine: React.FC<NatureWallpaperEngineProps> = ({
  language,
  onLanguageChange,
  isBellEnabled = true,
  onClose,
  initialHukamnama = null,
}) => {
  const { theme, globalWallpaper, setGlobalWallpaper } = useAppTheme();
  const { language: contextLang, setLanguage } = useLanguage();
  const activeLang: Language = language || contextLang;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const photoFileInputRef = useRef<HTMLInputElement | null>(null);

  // States - Default to Lahartara Sacred Pond
  const [selectedCategory, setSelectedCategory] = useState<WallpaperCategory>('dhams');
  const [selectedPreset, setSelectedPreset] = useState<WallpaperPreset>('lahartara_pond');
  const [customPhotoSrc, setCustomPhotoSrc] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('sahebworld_custom_wallpaper_photo');
    }
    return null;
  });

  const [aspectRatio, setAspectRatio] = useState<'1:1' | '9:16' | '16:9'>('9:16');
  const [textMode, setTextMode] = useState<'sakhi' | 'sggs' | 'custom' | 'none'>(
    initialHukamnama?.verse ? 'sggs' : 'sakhi'
  );
  const [customImageFit, setCustomImageFit] = useState<'fit' | 'fill'>('fit');
  const [customZoom, setCustomZoom] = useState<number>(1.0);
  const [customOffsetX, setCustomOffsetX] = useState<number>(0);
  const [customOffsetY, setCustomOffsetY] = useState<number>(0);
  const [selectedSakhiId, setSelectedSakhiId] = useState<string>(sakhisDatabase[0]?.id || 'sakhi-1');
  const [selectedSalokId, setSelectedSalokId] = useState<string>(
    initialHukamnama?.verse?.id || 'sggs-salok-1'
  );
  const [customTitle, setCustomTitle] = useState<string>('।। सत्यनाम ।।');
  const [customText, setCustomText] = useState<string>(
    'कबीर मेरी सिमरनी रसना ऊपरि रामु ॥\nआदि जुगादी सगल भगत ता को सुखु बिस्रामु ॥'
  );
  const [customBhavarth, setCustomBhavarth] = useState<string>(
    'मेरी रसना पर निरंतर राम नाम का वास है, यही मेरी सच्ची सिमरनी है। युगांतरों से समस्त भक्तों ने इसी से परम सुख पाया है।'
  );

  const [overlayOpacity, setOverlayOpacity] = useState<number>(0.55);
  const [glassCardOpacity, setGlassCardOpacity] = useState<number>(0.85);
  const [accentColor, setAccentColor] = useState<string>('#FACC15'); // Gold
  const [showCornerOrnaments, setShowCornerOrnaments] = useState<boolean>(true);
  const [verseFontSize, setVerseFontSize] = useState<number>(40);
  const [bhavarthFontSize, setBhavarthFontSize] = useState<number>(22);
  const [showBranding, setShowBranding] = useState<boolean>(true);

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [previewResult, setPreviewResult] = useState<GeneratedCardResult | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [sggsVerses, setSggsVerses] = useState<SggsKabirVerse[]>(() =>
    initialHukamnama?.verse && initialHukamnama.verse.id !== FALLBACK_HUKAMNAMA_VERSE.id
      ? [initialHukamnama.verse, FALLBACK_HUKAMNAMA_VERSE]
      : [FALLBACK_HUKAMNAMA_VERSE]
  );

  // Sync whenever Daily Hukamnama launches the wallpaper engine
  useEffect(() => {
    if (!initialHukamnama?.verse) return;
    const incoming = initialHukamnama.verse;
    setSggsVerses((prev) =>
      prev.some((v) => v.id === incoming.id) ? prev : [incoming, ...prev]
    );
    setTextMode('sggs');
    setSelectedSalokId(incoming.id);
    const incomingLines =
      activeLang === 'pb'
        ? incoming.moolGurmukhi
        : activeLang === 'en' && incoming.moolRoman?.length
        ? incoming.moolRoman
        : incoming.moolDevanagari;
    setCustomTitle(
      `${incoming.title?.[activeLang] || incoming.title?.hi || 'दैनिक हुकमनामा'} (${
        activeLang === 'pb' ? 'ਅੰਗ' : activeLang === 'en' ? 'Ang' : 'अंग'
      } ${incoming.ang})`
    );
    setCustomText(incomingLines.join('\n'));
    setCustomBhavarth(incoming.bhavarth?.[activeLang] || incoming.bhavarth?.hi || '');
  }, [initialHukamnama, activeLang]);

  useEffect(() => {
    if (textMode !== 'sggs') return;
    let cancelled = false;
    import('../data/sggsKabirBaniData')
      .then((mod) => {
        if (!cancelled && mod.SGGS_KABIR_VERSES_COLLECTION.length > 0) {
          setSggsVerses((prev) => {
            const incoming = initialHukamnama?.verse;
            if (
              incoming &&
              !mod.SGGS_KABIR_VERSES_COLLECTION.some((v) => v.id === incoming.id)
            ) {
              return [incoming, ...mod.SGGS_KABIR_VERSES_COLLECTION];
            }
            if (prev.length > mod.SGGS_KABIR_VERSES_COLLECTION.length) {
              return prev;
            }
            return mod.SGGS_KABIR_VERSES_COLLECTION;
          });
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [textMode, initialHukamnama]);

  const currentSakhi: Sakhi = sakhisDatabase.find((s: Sakhi) => s.id === selectedSakhiId) || sakhisDatabase[0];
  const currentSalok = sggsVerses.find((v) => v.id === selectedSalokId) || sggsVerses[0] || FALLBACK_HUKAMNAMA_VERSE;
  const t = translations[activeLang] || translations.hi;

  const handleCustomPhotoSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const rawData = event.target?.result as string;
      if (!rawData) return;
      const img = new Image();
      img.onload = () => {
        const maxDim = 1280;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const offscreen = document.createElement('canvas');
        offscreen.width = w;
        offscreen.height = h;
        const offCtx = offscreen.getContext('2d');
        if (offCtx) {
          offCtx.drawImage(img, 0, 0, w, h);
          const resizedData = offscreen.toDataURL('image/jpeg', 0.88);
          setCustomPhotoSrc(resizedData);
          setSelectedPreset('custom_photo');
          try {
            localStorage.setItem('sahebworld_custom_wallpaper_photo', resizedData);
          } catch {}
          setToastMessage(
            activeLang === 'pb'
              ? '✓ ਤੁਹਾਡਾ ਨਿੱਜੀ ਚਿੱਤਰ ਸਫਲਤਾਪੂਰਵਕ ਲੋਡ ਹੋ ਗਿਆ!'
              : activeLang === 'en'
              ? '✓ Custom Photo loaded successfully!'
              : '✓ आपका पावन चित्र सफलतापूर्वक लोड हो गया!'
          );
          setTimeout(() => setToastMessage(null), 3000);
        }
      };
      img.src = rawData;
    };
    reader.readAsDataURL(file);
  };

  const presetsList: PresetItem[] = [
    // 🏛️ श्रेणी १: पावन धाम एवं तीर्थ स्थल (Sacred Kabir Dhams & Sthals)
    {
      id: 'lahartara_pond',
      category: 'dhams',
      title:
        activeLang === 'pb'
          ? 'ਕਾਸ਼ੀ ਲਹਿਰਤਾਰਾ ਸਰੋਵਰ'
          : activeLang === 'en'
          ? 'Lahartara Sacred Pond, Kashi'
          : 'काशी लहरतारा सरोवर',
      sub:
        activeLang === 'pb'
          ? 'ਪ੍ਰਗਟਾਸ ਨੀਰ, ਪ੍ਰਾਚੀਨ ਘਾਟ ਤੇ ਸ਼ਵੇਤ ਕਮਲ'
          : activeLang === 'en'
          ? 'Tranquil Lotus Waters & Ancient Ghats'
          : 'प्राकट्य नीर, प्राचीन घाट एवं श्वेत कमल',
      imgSrc: lahartaraPondWallpaper,
      accent: '#38BDF8',
      previewGradient: 'linear-gradient(135deg, #01121C 0%, #042838 50%, #0A4C5D 100%)',
    },
    {
      id: 'maghar_dham',
      category: 'dhams',
      title:
        activeLang === 'pb'
          ? 'ਮਗਹਰ ਨਿਰਵਾਣ ਅਸਥਲੀ'
          : activeLang === 'en'
          ? 'Maghar Nirvana Sthal'
          : 'मगहर निर्वाण स्थली',
      sub:
        activeLang === 'pb'
          ? 'ਸ਼ਾਂਤ ਸ਼ਵੇਤ ਗੁੰਬਦ ਤੇ ਪਾਵਨ ਵੇਹੜਾ'
          : activeLang === 'en'
          ? 'Peaceful Marble Dome & Courtyard'
          : 'शांत संगमरमर गुंबद व पावन प्रांगण',
      imgSrc: magharDhamWallpaper,
      accent: '#F59E0B',
      previewGradient: 'linear-gradient(135deg, #1C0D05 0%, #481E09 50%, #B4571A 100%)',
    },
    {
      id: 'kabir_chaura_kashi',
      category: 'dhams',
      title:
        activeLang === 'pb'
          ? 'ਕਬੀਰ ਚੌਰਾ ਮਠ ਮੂਲਗੱਦੀ'
          : activeLang === 'en'
          ? 'Kabir Chaura Math, Kashi'
          : 'कबीर चौरा मठ मूलगादी',
      sub:
        activeLang === 'pb'
          ? 'ਇਤਿਹਾਸਕ ਪ੍ਰਾਂਗਣ ਤੇ ਜਗਮਗ ਦੀਪ'
          : activeLang === 'en'
          ? 'Sandstone Courtyard & Glowing Diyas'
          : 'हेरिटेज बलुआ पत्थर प्रांगण व पावन दीप',
      imgSrc: kabirChauraKashiWallpaper,
      accent: '#FBBF24',
      previewGradient: 'linear-gradient(135deg, #160904 0%, #39170A 50%, #682912 100%)',
    },
    {
      id: 'saheb_app_icon',
      category: 'dhams',
      title:
        activeLang === 'pb'
          ? 'Saheb World ਐਪ ਆਈਕਨ'
          : activeLang === 'en'
          ? 'Saheb World App Emblem'
          : 'Saheb World ऐप आइकन',
      sub:
        activeLang === 'pb'
          ? '੩ਡੀ ਸੁਨਹਿਰੀ-ਸੰਗਮਰਮਰ ਤ੍ਰਿ-ਭਾਸ਼ੀ ਪ੍ਰਤੀਕ'
          : activeLang === 'en'
          ? 'Official 3D Trilingual Gold-Marble Emblem'
          : '३डी स्वर्ण-संगमरमर त्रिभाषी पावन प्रतीक',
      imgSrc: '/assets/aistudio/image_d117eedc_87c3cb27.jpg',
      accent: '#FACC15',
      previewGradient: 'linear-gradient(135deg, #2D0A0A 0%, #5C1910 50%, #B45309 100%)',
    },
    {
      id: 'bandhavgarh_forest',
      category: 'dhams',
      title:
        activeLang === 'pb'
          ? 'ਬਾਂਧਵਗੜ੍ਹ ਪਾਵਨ ਸਾਧਨਾ ਅਸਥਲੀ'
          : activeLang === 'en'
          ? 'Bandhavgarh Sacred Sadhana Sthal'
          : 'बांधवगढ़ पावन साधना स्थली',
      sub:
        activeLang === 'pb'
          ? 'ਹਰੇ ਪਰਬਤ, ਪਾਵਨ ਬਰਗਦ ਤੇ ਧਿਆਨ ਤਪੋਵਨ'
          : activeLang === 'en'
          ? 'Lush Green Hills & Sacred Banyan Grove'
          : 'हरित पर्वत श्रृंखला व पावन वट वृक्ष साधना तपोवन',
      imgSrc: bandhavgarhHillWallpaper,
      useProceduralCanvas: true,
      accent: '#34D399',
      previewGradient: 'linear-gradient(135deg, #041A12 0%, #0D3B26 50%, #14532D 100%)',
    },
    {
      id: 'neeru_teela_entrance',
      category: 'dhams',
      title:
        activeLang === 'pb'
          ? 'ਕਬੀਰ ਕਾ ਘਰ — ਨੀਰੂ ਟੀਲਾ'
          : activeLang === 'en'
          ? "Kabir's Abode — Neeru Teela"
          : 'कबीर का घर — नीरू टीला',
      sub:
        activeLang === 'pb'
          ? 'ਪ੍ਰਾਚੀਨ ਇਤਿਹਾਸਕ ਪ੍ਰਵੇਸ਼ ਦੁਆਰ, ਕਬੀਰ ਚੌਰਾ ਕਾਸ਼ੀ'
          : activeLang === 'en'
          ? 'Ancient Heritage Gateway, Kabir Chaura Kashi'
          : 'प्राचीन ऐतिहासिक प्रवेश द्वार, कबीर चौरा काशी',
      imgSrc: '/assets/aistudio/images__14__4622c227.jpeg',
      accent: '#F59E0B',
      previewGradient: 'linear-gradient(135deg, #1A0D08 0%, #451E10 50%, #8C3E1E 100%)',
    },
    {
      id: 'kabirchaura_charan_paduka',
      category: 'dhams',
      title:
        activeLang === 'pb'
          ? 'ਆਦਿ ਮੂਲਗੱਦੀ ਕਬੀਰ ਚੌਰਾ — ਚਰਨ ਪਾਦੁਕਾ'
          : activeLang === 'en'
          ? 'Adi Mool Gadi Kabir Chaura — Charan Paduka'
          : 'आदि मूलगादी कबीर चौरा — चरण पादुका',
      sub:
        activeLang === 'pb'
          ? 'ਪਾਵਨ ਚਰਨ ਪਾਦੁਕਾ, ਸੰਗਮਰਮਰ ਮਹਿਰਾਬ ਤੇ ਸਰੂਪ'
          : activeLang === 'en'
          ? 'Holy Charan Paduka & Divine Marble Shrine'
          : 'पावन चरण पादुका, संगमरमर मेहराब व स्वरूप',
      imgSrc: '/assets/aistudio/satguru-kabir-mandir-kabirchaura-math-adi-mul-gadi-kabir-chaura-varanasi-temples-HRpGPP9lJX_3c3b6e26.jpg',
      accent: '#FBBF24',
      previewGradient: 'linear-gradient(135deg, #1C1205 0%, #4D320C 50%, #B87C21 100%)',
    },
    {
      id: 'maghar_sunset_samadhi',
      category: 'dhams',
      title:
        activeLang === 'pb'
          ? 'ਮਗਹਰ ਧਾਮ — ਸੁਨਹਿਰੀ ਸੰਧਿਆ ਪ੍ਰਾਂਗਣ'
          : activeLang === 'en'
          ? 'Maghar Dham — Golden Sunset Sanctuary'
          : 'मगहर धाम — स्वर्णिम संध्या प्रांगण',
      sub:
        activeLang === 'pb'
          ? 'ਪਵਿੱਤਰ ਕਮਲ ਸਰੋਵਰ, ਸ਼ਵੇਤ ਮੰਦਿਰ ਤੇ ਸਮਾਧੀ'
          : activeLang === 'en'
          ? 'Sacred Lotus Pond, White Shrines & Sunset Rays'
          : 'पवित्र कमल सरोवर, श्वेत मंदिर व समाधि',
      imgSrc: '/assets/aistudio/clean_maghar_dham_nature_1794955298410_2cef22f0_9b083189.jpg',
      accent: '#F97316',
      previewGradient: 'linear-gradient(135deg, #240A02 0%, #5E1F0B 50%, #D95A1E 100%)',
    },
    {
      id: 'kabirchaura_campus_shikhara',
      category: 'dhams',
      title:
        activeLang === 'pb'
          ? 'ਕਬੀਰ ਚੌਰਾ ਮਠ — ਮੂਲਗੱਦੀ ਪਰਿਸਰ'
          : activeLang === 'en'
          ? 'Kabir Chaura Math Campus, Kashi'
          : 'कबीर चौरा मठ — मूलगादी परिसर',
      sub:
        activeLang === 'pb'
          ? 'ਇਤਿਹਾਸਕ ਸ਼ਵੇਤ ਸ਼ਿਖਰ, ਪ੍ਰਾਂਗਣ ਤੇ ਪਾਵਨ ਤਪੋਭੂਮੀ'
          : activeLang === 'en'
          ? 'Historic Shikhara, Sacred Courtyard & Ashram'
          : 'ऐतिहासिक श्वेत शिखर, प्रांगण व कबीर तपोभूमि',
      imgSrc: '/assets/aistudio/images__6__c9461543.jpeg',
      accent: '#38BDF8',
      previewGradient: 'linear-gradient(135deg, #03141F 0%, #0C344E 50%, #196495 100%)',
    },
    {
      id: 'kabir_mandir_satsang_garbhagriha',
      category: 'dhams',
      title:
        activeLang === 'pb'
          ? 'ਸ੍ਰੀ ਕਬੀਰ ਮੰਦਿਰ — ਸਤਿਸੰਗ ਗਰਭਗ੍ਰਹਿ'
          : activeLang === 'en'
          ? 'Sri Kabir Mandir Sacred Sanctum'
          : 'श्री कबीर मंदिर — सत्संग गर्भगृह',
      sub:
        activeLang === 'pb'
          ? 'ਸਤਯਨਾਮ ਬੰਦੀਛੋੜ ਪਾਵਨ ਦਰਬਾਰ ਤੇ ਸਤਿਸੰਗ ਮੰਡਪ'
          : activeLang === 'en'
          ? 'Satyanaam Bandichhod Sacred Darbar'
          : 'सत्यनाम बंदीछोड़ पावन दरबार व सत्संग मंडप',
      imgSrc: '/assets/aistudio/images__10__1006637f.jpeg',
      accent: '#FACC15',
      previewGradient: 'linear-gradient(135deg, #1C1508 0%, #4A3A16 50%, #A6802C 100%)',
    },
    {
      id: 'kabir_samadhi_shrine_floral',
      category: 'dhams',
      title:
        activeLang === 'pb'
          ? 'ਸ੍ਰੀ ਸਤਗੁਰੂ ਕਬੀਰ ਪਾਵਨ ਸਮਾਧੀ ਅਸਥਾਨ'
          : activeLang === 'en'
          ? 'Satguru Kabir Sacred Samadhi Shrine'
          : 'श्री सतगुरु कबीर पावन समाधि स्थल',
      sub:
        activeLang === 'pb'
          ? 'ਪੁਸ਼ਪ ਅਰਪਨ, ਅਖੰਡ ਦੀਪ ਤੇ ਦਿਵਯ ਪਾਵਨ ਛਤਰ'
          : activeLang === 'en'
          ? 'Sacred Floral Shrine, Eternal Lamp & Chhatra'
          : 'पुष्प अर्पण, अखंड दीप व दिव्य पावन छत्र',
      imgSrc: '/assets/aistudio/images__16__db904e5f.jpeg',
      accent: '#F59E0B',
      previewGradient: 'linear-gradient(135deg, #1F1008 0%, #4D2614 50%, #9E4F28 100%)',
    },
    {
      id: 'kabir_inner_sanctum_door',
      category: 'dhams',
      title:
        activeLang === 'pb'
          ? 'ਮੂਲ ਸਮਾਧੀ ਅਸਥਾਨ — ਅੰਦਰੂਨੀ ਕਕਸ਼'
          : activeLang === 'en'
          ? 'Inner Sanctum Holy Samadhi'
          : 'मूल समाधि स्थल — अंतःकक्ष',
      sub:
        activeLang === 'pb'
          ? 'ਪੁਸ਼ਪਹਾਰ ਸੁਸੱਜਿਤ ਪਾਵਨ ਸਮਾਧੀ ਤੇ ਦਰਸ਼ਨ'
          : activeLang === 'en'
          ? 'Sacred Floral Garlanded Samadhi & Darshan'
          : 'पुष्पहार सुसज्जित पावन समाधि व दर्शन',
      imgSrc: '/assets/aistudio/images__13__6f4412f5.jpeg',
      accent: '#34D399',
      previewGradient: 'linear-gradient(135deg, #021B12 0%, #063F2C 50%, #107A57 100%)',
    },
    {
      id: 'satlok_divya_dham',
      category: 'dhams',
      title:
        activeLang === 'pb'
          ? 'ਸਤਿਲੋਕ ਦਿਵਯ ਧਾਮ'
          : activeLang === 'en'
          ? 'Satlok Divine Abode'
          : 'सत्यलोक दिव्य धाम',
      sub:
        activeLang === 'pb'
          ? 'ਸੁਨਹਿਰੀ-ਕਰੀਮ ਪ੍ਰਕਾਸ਼ ਮੰਡਪ ਤੇ ਦਿਵਯ ਆਭਾ'
          : activeLang === 'en'
          ? 'Golden-Cream Celestial Light Pavilion'
          : 'स्वर्णिम-क्रीम दिव्य प्रकाश मंडप व अनंत आभा',
      useProceduralCanvas: true,
      accent: '#F59E0B',
      previewGradient: 'linear-gradient(135deg, #2B1704 0%, #92400E 50%, #FDE68A 100%)',
    },

    // 🌸 श्रेणी २: पुष्प उद्यान एवं कमल (Flowers & Sacred Gardens)
    {
      id: 'white_lotus_sanctuary',
      category: 'gardens',
      title:
        activeLang === 'pb'
          ? 'ਸ਼ਵੇਤ ਕਮਲ ਸਰੋਵਰ'
          : activeLang === 'en'
          ? 'White Lotus Sanctuary'
          : 'श्वेत कमल सरोवर',
      sub:
        activeLang === 'pb'
          ? 'ਨਿਰਮਲ ਜਲ ਤੇ ਖਿੜੇ ਸ਼ਵੇਤ ਕਮਲ'
          : activeLang === 'en'
          ? 'Pure White Blooming Lotuses on Calm Water'
          : 'निर्मल सरोवर जल पर प्रफुल्लित शुद्ध श्वेत कमल',
      useProceduralCanvas: true,
      accent: '#34D399',
      previewGradient: 'linear-gradient(135deg, #04221C 0%, #073B30 50%, #0D5C4B 100%)',
    },
    {
      id: 'parijat_rose_garden',
      category: 'gardens',
      title:
        activeLang === 'pb'
          ? 'ਪਾਰਿਜਾਤ ਤੇ ਗੁਲਾਬ ਬਗ਼ੀਚਾ'
          : activeLang === 'en'
          ? 'Parijat & Rose Garden'
          : 'पारिजात व गुलाब उद्यान',
      sub:
        activeLang === 'pb'
          ? 'ਸਿਤਾਰਾ-ਨੁਮਾ ਸ਼ਵੇਤ ਪਾਰਿਜਾਤ ਤੇ ਗੁਲਾਬ ਪੁਸ਼ਪ'
          : activeLang === 'en'
          ? 'Starry White Parijat & Crimson Rose Blossoms'
          : 'ताज़े श्वेत पारिजात (हरसिंगार) व गुलाब पुष्पों की माला',
      useProceduralCanvas: true,
      accent: '#E11D48',
      previewGradient: 'linear-gradient(135deg, #1B070D 0%, #3B0D19 50%, #4A101E 100%)',
    },

    // 🌿 श्रेणी ३: शांत प्रकृति (Serene Nature)
    {
      id: 'brahma_muhurta_dawn',
      category: 'nature',
      title:
        activeLang === 'pb'
          ? 'ਬ੍ਰਹਮ ਮੁਹੂਰਤ ਸੂਰਜ-ਉਦੇ'
          : activeLang === 'en'
          ? 'Brahma Muhurta Dawn'
          : 'ब्रह्म मुहूर्त सूर्योदय',
      sub:
        activeLang === 'pb'
          ? 'ਪਰਬਤ, ਸੁਨਹਿਰੀ ਕਿਰਨਾਂ ਤੇ ਸ਼ਾਂਤ ਨਦੀ'
          : activeLang === 'en'
          ? 'Golden Sunrise over Mountains & River'
          : 'धुंध-छादित पर्वत शृंखला, स्वर्णिम किरणें व शांत सरिता',
      accent: '#FAD074',
      previewGradient: 'linear-gradient(135deg, #100726 0%, #2D1148 50%, #B45309 100%)',
    },
    {
      id: 'tapovan_golden_sunrise_banyan',
      category: 'nature',
      title:
        activeLang === 'pb'
          ? 'ਤਪੋਵਨ ਪ੍ਰਭਾਤ — ਸੁਨਹਿਰੀ ਦਰਿਆ ਤੇ ਮਹਾਬਰਗਦ'
          : activeLang === 'en'
          ? 'Tapovan Dawn — Sacred River & Great Banyan'
          : 'तपोवन प्रभात — स्वर्णिम सरिता व महावट',
      sub:
        activeLang === 'pb'
          ? 'ਸੁਨਹਿਰੀ ਕਿਰਨਾਂ, ਤੈਰਦੇ ਕਮਲ ਤੇ ਪਾਵਨ ਤੀਰਥ ਘਾਟ'
          : activeLang === 'en'
          ? 'Golden River Lotus Ghat with Ancient Banyan'
          : 'स्वर्ण किरणें, तैरते कमल व पावन तीर्थ घाट',
      imgSrc: '/assets/aistudio/divine_sunrise_wallpaper_ff1927bd.jpg',
      accent: '#FACC15',
      previewGradient: 'linear-gradient(135deg, #241103 0%, #63320B 50%, #E08226 100%)',
    },
    {
      id: 'divine_banyan_portal_light',
      category: 'nature',
      title:
        activeLang === 'pb'
          ? 'ਦਿਵਯ ਬਰਗਦ — ਪ੍ਰਕਾਸ਼ ਦੁਆਰ'
          : activeLang === 'en'
          ? 'Sacred Banyan Portal of Light'
          : 'दिव्य वट वृक्ष — प्रकाश द्वार',
      sub:
        activeLang === 'pb'
          ? 'ਪ੍ਰਾਚੀਨ ਜਟਾ-ਜਾਲ, ਦਿਵਯ ਜੋਤ ਤੇ ਸ਼ਾਂਤ ਜੰਗਲ'
          : activeLang === 'en'
          ? 'Mystic Banyan Archway with Radiant Golden Glow'
          : 'प्राचीन जटा-जाल, दिव्य ज्योति व शांत वन',
      imgSrc: '/assets/aistudio/clean_scenic_wallpaper_45a1ec25.jpg',
      accent: '#34D399',
      previewGradient: 'linear-gradient(135deg, #051A0E 0%, #0F4225 50%, #207D49 100%)',
    },
    {
      id: 'sacred_hillside_nature_grove',
      category: 'nature',
      title:
        activeLang === 'pb'
          ? 'ਪਵਿੱਤਰ ਪਹਾੜੀ ਤੇ ਉਪਵਨ'
          : activeLang === 'en'
          ? 'Sacred Hillside & Blooming Meadow'
          : 'पवित्र गिरिकंदरा व उपवन',
      sub:
        activeLang === 'pb'
          ? 'ਹਰਿਆਵਲ, ਪੀਲੇ ਫੁੱਲ, ਸ਼ਾਂਤ ਅਸਮਾਨ ਤੇ ਨਿਰਮਲ ਪਵਨ'
          : activeLang === 'en'
          ? 'Lush Green Hills & Wild Yellow Flowers'
          : 'हरियाली, पीत पुष्प, शांत गगन व निर्मल पवन',
      imgSrc: '/assets/aistudio/images__12__363de244.jpeg',
      accent: '#38BDF8',
      previewGradient: 'linear-gradient(135deg, #041724 0%, #0A3654 50%, #156B9E 100%)',
    },

    // 💠 श्रेणी ४: दिव्य ज्यामितीय पैटर्न (Sacred Geometric Patterns)
    {
      id: 'ashtakamal_mandala',
      category: 'geometry',
      title:
        activeLang === 'pb'
          ? 'ਸਤਿਲੋਕ ਅਸ਼ਟਕਮਲ ਮੰਡਲ'
          : activeLang === 'en'
          ? 'Eight-Petal Lotus Mandala'
          : 'सत्यलोक अष्टकमल मंडल',
      sub:
        activeLang === 'pb'
          ? 'ਮਹਿਰੂਨ ਪਿੱਠਭੂਮੀ ਤੇ ਸੁਨਹਿਰੀ ਅਸ਼ਟਕਮਲ'
          : activeLang === 'en'
          ? 'Sacred Golden Geometry on Royal Maroon'
          : 'महरून भोजपत्र पर स्वर्ण अष्टकमल दल ज्यामिति',
      imgSrc: sahebEmblemWallpaper,
      accent: '#FACC15',
      previewGradient: 'linear-gradient(135deg, #1A0606 0%, #2D0A0A 50%, #421010 100%)',
    },
    {
      id: 'royal_arch_lattice',
      category: 'geometry',
      title:
        activeLang === 'pb'
          ? 'ਸੁਨਹਿਰੀ ਜਾਲ ਤੇ ਮਹਿਰਾਬ'
          : activeLang === 'en'
          ? 'Royal Arch & Geometric Lattice'
          : 'स्वर्ण जाल व पारंपरिक मेहराब',
      sub:
        activeLang === 'pb'
          ? 'ਪਰੰਪਰਾਗਤ ਮਹਿਰਾਬ ਤੇ ਸੁਨਹਿਰੀ ਜਾਲੀ'
          : activeLang === 'en'
          ? 'Traditional Architectural Jali & Arch'
          : 'पारंपरिक मेहराबदार झरोखा व स्वर्ण जाली किनारी',
      accent: '#F59E0B',
      previewGradient: 'linear-gradient(135deg, #180B05 0%, #35160A 50%, #522210 100%)',
    },

    // Backward-compatible preserved presets
    {
      id: 'royal_bhojpatra',
      category: 'geometry',
      title:
        activeLang === 'pb'
          ? 'ਸ਼ਾਹੀ ਭੋਜਪੱਤਰ ਕਰੀਮ'
          : activeLang === 'en'
          ? 'Royal Bhojpatra Cream'
          : 'शाही भोजपत्र क्रीम',
      sub:
        activeLang === 'pb'
          ? 'ਸੁਨਹਿਰੀ ਤੇ ਪ੍ਰਾਚੀਨ ਭੋਜਪੱਤਰ'
          : activeLang === 'en'
          ? 'Royal Cream & Gold'
          : 'स्वर्ण एवं प्राचीन भोजपत्र',
      accent: '#FACC15',
      previewGradient: 'linear-gradient(135deg, #FAF3E0 0%, #F5E6C4 50%, #EBD5A0 100%)',
    },
    {
      id: 'banyan_ghat',
      category: 'nature',
      title: t.themeBanyanGhat,
      sub:
        activeLang === 'pb'
          ? 'ਪਾਵਨ ਸੂਰਜ-ਉਦੇ ਤੇ ਬਰਗਦ ਤੱਟ'
          : activeLang === 'en'
          ? 'Sacred Sunrise & Banyan Ghat'
          : 'पावन सूर्योदय व बरगद तट',
      imgSrc: banyanGhatWallpaper,
      accent: '#FACC15',
      previewGradient: 'linear-gradient(135deg, #1A120B 0%, #442D15 50%, #8A5B20 100%)',
    },
  ];

  // Render wallpaper on Canvas whenever controls change
  const renderWallpaperCanvas = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let width = 1080;
    let height = 1920; // Default 9:16
    if (aspectRatio === '1:1') {
      height = 1080;
    } else if (aspectRatio === '16:9') {
      width = 1920;
      height = 1080;
    }

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    const presetObj = presetsList.find((p) => p.id === selectedPreset) || presetsList[0];

    // 1. Draw Background: Custom Photo OR Image Asset OR 100% Offline Procedural Sacred Art
    let isLoaded = false;

    if (selectedPreset === 'custom_photo' && customPhotoSrc) {
      try {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise<void>((resolve) => {
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = customPhotoSrc;
        });

        if (img.complete && img.naturalWidth > 0) {
          isLoaded = true;
          const imgRatio = img.naturalWidth / img.naturalHeight;
          const canvasRatio = width / height;
          let dw = width;
          let dh = height;
          let dx = 0;
          let dy = 0;

          if (customImageFit === 'fit') {
            if (imgRatio > canvasRatio) {
              dw = width * customZoom;
              dh = (width / imgRatio) * customZoom;
            } else {
              dh = height * customZoom;
              dw = (height * imgRatio) * customZoom;
            }
          } else {
            if (imgRatio > canvasRatio) {
              dh = height * customZoom;
              dw = (height * imgRatio) * customZoom;
            } else {
              dw = width * customZoom;
              dh = (width / imgRatio) * customZoom;
            }
          }
          dx = (width - dw) / 2 + customOffsetX;
          dy = (height - dh) / 2 + customOffsetY;

          ctx.drawImage(img, dx, dy, dw, dh);
        }
      } catch {
        isLoaded = false;
      }
    } else if (selectedPreset === 'saheb_app_icon') {
      // Draw regal mandala background first, then center crisp circular 3D emblem uncropped
      drawProceduralWallpaper('ashtakamal_mandala', ctx, width, height, accentColor);
      isLoaded = true;
      try {
        const iconImg = new Image();
        iconImg.crossOrigin = 'anonymous';
        await new Promise<void>((resolve) => {
          iconImg.onload = () => resolve();
          iconImg.onerror = () => resolve();
          iconImg.src = '/assets/aistudio/image_d117eedc_87c3cb27.jpg';
        });
        if (iconImg.complete && iconImg.naturalWidth > 0) {
          const emblemR = Math.min(width, height) * 0.25;
          const emblemCx = width / 2;
          const emblemCy = aspectRatio === '9:16' ? height * 0.44 : height * 0.46;

          ctx.save();
          ctx.globalAlpha = 0.88;
          ctx.beginPath();
          ctx.arc(emblemCx, emblemCy, emblemR, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFDF8';
          ctx.fill();
          ctx.clip();
          ctx.drawImage(
            iconImg,
            emblemCx - emblemR,
            emblemCy - emblemR,
            emblemR * 2,
            emblemR * 2
          );
          ctx.restore();

          ctx.save();
          ctx.beginPath();
          ctx.arc(emblemCx, emblemCy, emblemR + 4, 0, Math.PI * 2);
          ctx.lineWidth = 5;
          ctx.strokeStyle = '#FACC15';
          ctx.stroke();
          ctx.restore();
        }
      } catch {}
    } else if (presetObj.imgSrc && !presetObj.useProceduralCanvas) {
      try {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise<void>((resolve) => {
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = presetObj.imgSrc!;
        });

        if (img.complete && img.naturalWidth > 0) {
          isLoaded = true;
          const imgRatio = img.naturalWidth / img.naturalHeight;
          const canvasRatio = width / height;
          let dw = width;
          let dh = height;
          let dx = 0;
          let dy = 0;

          if (imgRatio > canvasRatio) {
            dh = height;
            dw = height * imgRatio;
            dx = (width - dw) / 2;
          } else {
            dw = width;
            dh = width / imgRatio;
            dy = (height - dh) / 2;
          }

          ctx.drawImage(img, dx, dy, dw, dh);
        }
      } catch {
        isLoaded = false;
      }
    }

    if (!isLoaded) {
      // 100% Offline Procedural Sacred Canvas Art
      drawProceduralWallpaper(selectedPreset, ctx, width, height, accentColor);
    }

    if (textMode !== 'none') {
      // 2. High-Contrast Gentle Readability Vignette
      drawReadabilityVignette(ctx, width, height, overlayOpacity);

      // 3. Ornate Golden Outer Frames
      if (showCornerOrnaments) {
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 6;
        ctx.strokeRect(36, 36, width - 72, height - 72);

        ctx.lineWidth = 2;
        ctx.strokeRect(48, 48, width - 96, height - 96);

        const drawOrnament = (x: number, y: number) => {
          ctx.beginPath();
          ctx.arc(x, y, 12, 0, Math.PI * 2);
          ctx.fillStyle = accentColor;
          ctx.fill();
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 2;
          ctx.stroke();
        };
        drawOrnament(36, 36);
        drawOrnament(width - 36, 36);
        drawOrnament(36, height - 36);
        drawOrnament(width - 36, height - 36);
      }

      // 4. HEADER BRANDING (TOP)
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 36px "Noto Serif Devanagari", "Gurmukhi MN", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(SACRED_BRANDING.header[activeLang], width / 2, height * 0.08);

      ctx.font = 'bold 26px "Noto Serif Devanagari", "Gurmukhi MN", Georgia, serif';
      ctx.fillStyle = accentColor;
      ctx.fillText(
        activeLang === 'pb'
          ? 'ਬੰਦੀਛੋੜ ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ'
          : activeLang === 'en'
          ? 'Bandichhod Satguru Kabir Saheb'
          : 'बंदीछोड़ सतगुरु कबीर साहेब',
        width / 2,
        height * 0.125
      );

      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(width / 2 - 180, height * 0.145);
      ctx.lineTo(width / 2 + 180, height * 0.145);
      ctx.stroke();

      // 5. TEXT CONTENT SELECTION & PREPARATION
      let verseText = '';
      let bhavarthText = '';
      let categoryBadge = '';

      const cleanColophonText = (txt: string) => {
        return txt
          .replace(/॥\s*(?:ਸਲੋਕ|सलोक|Salok)\s*(?:ਭਗਤ|भगत|Bhagat)\s*(?:ਕਬੀਰ|कबीर|Kabir)\s*(?:ਜੀਉ|जीउ|Jio)\s*(?:ਕੇ|के|Ke)\s*(?:ਸਮਾਪਤ|समाप्त|Samaapat)\s*॥/gi, '')
          .replace(/\(ਸਮਾਪਤ\)|\(समाप्त\)/gi, '')
          .trim();
      };

      if (textMode === 'sakhi') {
        const rawSakhiText = currentSakhi.text[activeLang] || currentSakhi.text.hi;
        const [l1, l2] = formatCoupletIntoTwoLines(rawSakhiText, activeLang);
        verseText = cleanColophonText([l1, l2].filter(Boolean).join('\n'));
        bhavarthText = ensureSatguruKabirSaheb(currentSakhi.bhavarth[activeLang] || currentSakhi.bhavarth.hi);
        const sakhiLabel = activeLang === 'pb' ? 'ਸਾਖੀ' : activeLang === 'en' ? 'Sakhi' : 'साखी';
        categoryBadge = `${sakhiLabel} #${currentSakhi.number} • ${currentSakhi.grantha}`;
      } else if (textMode === 'sggs') {
        const lines =
          activeLang === 'pb'
            ? currentSalok.moolGurmukhi
            : activeLang === 'en' && currentSalok.moolRoman?.length
            ? currentSalok.moolRoman
            : currentSalok.moolDevanagari;
        const joined = lines.join('\n');
        const [l1, l2] = formatCoupletIntoTwoLines(joined, activeLang);
        const formatted = (l1 && l2) ? `${l1}\n${l2}` : lines.join('\n');
        verseText = cleanColophonText(formatted);
        bhavarthText = currentSalok.bhavarth[activeLang] || currentSalok.bhavarth.hi;
        const angLabel = activeLang === 'pb' ? 'ਅੰਗ' : activeLang === 'en' ? 'Ang' : 'अंग';
        categoryBadge = `${currentSalok.title[activeLang] || currentSalok.title.hi} • ${angLabel} ${currentSalok.ang}`;
      } else if (textMode === 'custom') {
        const [l1, l2] = formatCoupletIntoTwoLines(customText.trim(), activeLang);
        const formatted = (l1 && l2) ? `${l1}\n${l2}` : customText.trim();
        verseText = formatted ? cleanColophonText(formatted) : '';
        bhavarthText = customBhavarth.trim();
        categoryBadge = customTitle.trim();
      }

      // Badge Title (only if categoryBadge is provided)
      if (categoryBadge) {
        ctx.fillStyle = accentColor;
        ctx.font = 'bold 24px "Noto Serif Devanagari", "Noto Serif Gurmukhi", Georgia, serif';
        ctx.fillText(categoryBadge, width / 2, height * 0.20);
      }

      // 6. MAIN VERSE TEXT (CENTER) with strict 2 lines & auto-fit horizontal scaling
      const rawLines = verseText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

      let currentY = (aspectRatio === '1:1' ? height * 0.25 : height * 0.28);

      if (rawLines.length > 0) {
        const isLongPassage = rawLines.length > 3;
        const baseVerseFontSize = isLongPassage
          ? Math.max(22, Math.min(verseFontSize, 32))
          : verseFontSize;

        const maxVerseWidth = width - 140;

        // Auto-fit check: smoothly scale down font size so every line fits horizontally
        let effectiveVerseFontSize = baseVerseFontSize;
        for (let testSize = baseVerseFontSize; testSize >= 20; testSize -= 1) {
          ctx.font = `bold italic ${testSize}px "Noto Serif Devanagari", "Noto Serif Gurmukhi", Georgia, serif`;
          const allFit = rawLines.every((l) => ctx.measureText(l).width <= maxVerseWidth);
          if (allFit) {
            effectiveVerseFontSize = testSize;
            break;
          }
          effectiveVerseFontSize = testSize;
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold italic ${effectiveVerseFontSize}px "Noto Serif Devanagari", "Noto Serif Gurmukhi", Georgia, serif`;
        ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
        ctx.shadowBlur = 12;

        const wrappedVerseLines: string[] = [];
        rawLines.forEach((rawLine) => {
          if (ctx.measureText(rawLine).width <= maxVerseWidth) {
            wrappedVerseLines.push(rawLine);
          } else {
            const words = rawLine.split(/\s+/);
            let cur = '';
            words.forEach((w) => {
              const test = cur ? `${cur} ${w}` : w;
              if (ctx.measureText(test).width > maxVerseWidth && cur) {
                wrappedVerseLines.push(cur);
                cur = w;
              } else {
                cur = test;
              }
            });
            if (cur) wrappedVerseLines.push(cur);
          }
        });

        const maxVerseDisplayLines = aspectRatio === '9:16' ? 8 : 5;
        const visibleVerseLines = wrappedVerseLines.slice(0, maxVerseDisplayLines);
        const lineHeight = effectiveVerseFontSize * (visibleVerseLines.length > 4 ? 1.32 : 1.48);
        currentY = isLongPassage
          ? (aspectRatio === '1:1' ? height * 0.23 : height * 0.255)
          : (aspectRatio === '1:1' ? height * 0.25 : height * 0.28);
        visibleVerseLines.forEach((ln) => {
          ctx.fillText(ln, width / 2, currentY);
          currentY += lineHeight;
        });

        // Attribution Line right below Doha
        ctx.font = 'bold 22px "Noto Serif Devanagari", "Noto Serif Gurmukhi", Georgia, serif';
        ctx.fillStyle = accentColor;
        ctx.fillText(SACRED_SHARE_TEMPLATE.attribution[activeLang], width / 2, currentY + 12);
        currentY += 34;

        ctx.shadowBlur = 0; // Reset shadow
      }

      // 7. GLASSMORPHIC BHAVARTH CARD BOX (LOWER HALF - 100% Dynamic Auto-Fit, Zero Clipping)
      if (bhavarthText) {
        currentY += 18;
        const boxW = width - 150;
        const boxX = 75;

        // Localized Bhavarth Label
        const bhavarthLabel =
          activeLang === 'pb'
            ? 'ਭਾਵਾਰਥ:'
            : activeLang === 'en'
            ? 'Essence:'
            : 'भावार्थ:';

        const footerLimit = height * 0.865;
        const maxAllowedBoxH = Math.max(140, footerLimit - currentY);
        const titleHeight = 44;
        const topPadding = 20;
        const bottomPadding = 20;

        const bWords = bhavarthText.split(/\s+/).filter(Boolean);
        let curBhavarthFontSize = bhavarthFontSize;
        let bLines: string[] = [];
        let bLineHeight = curBhavarthFontSize * 1.54;

        // Auto-fit loop: dynamically scale down font size so 100% of the Bhavarth text fits safely without clipping
        while (curBhavarthFontSize >= 14) {
          ctx.font = `${curBhavarthFontSize}px "Noto Serif Devanagari", "Noto Serif Gurmukhi", Georgia, serif`;
          bLines = [];
          let curLine = '';
          for (const bw of bWords) {
            const testLine = curLine ? `${curLine} ${bw}` : bw;
            if (ctx.measureText(testLine).width > boxW - 56) {
              if (curLine) bLines.push(curLine);
              curLine = bw;
            } else {
              curLine = testLine;
            }
          }
          if (curLine) bLines.push(curLine);

          bLineHeight = curBhavarthFontSize * 1.54;
          const totalContentH = topPadding + titleHeight + (bLines.length * bLineHeight) + bottomPadding;
          if (totalContentH <= maxAllowedBoxH || curBhavarthFontSize <= 14) {
            break;
          }
          curBhavarthFontSize -= 1;
        }

        const dynamicBoxH = topPadding + titleHeight + (bLines.length * bLineHeight) + bottomPadding;
        const finalBoxH = Math.min(maxAllowedBoxH, Math.max(120, dynamicBoxH));
        const boxY = currentY;

        // Dark Glass Card Background
        ctx.fillStyle = `rgba(12, 10, 8, ${glassCardOpacity})`;
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2;

        // Safe rounded rect
        if (typeof ctx.roundRect === 'function') {
          ctx.beginPath();
          ctx.roundRect(boxX, boxY, boxW, finalBoxH, 20);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillRect(boxX, boxY, boxW, finalBoxH);
          ctx.strokeRect(boxX, boxY, boxW, finalBoxH);
        }

        // Bhavarth Label
        ctx.fillStyle = accentColor;
        ctx.font = 'bold 24px "Noto Serif Devanagari", "Noto Serif Gurmukhi", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          bhavarthLabel,
          width / 2,
          boxY + topPadding + 22
        );

        // Bhavarth Lines
        ctx.fillStyle = '#FEF08A';
        ctx.font = `${curBhavarthFontSize}px "Noto Serif Devanagari", "Noto Serif Gurmukhi", Georgia, serif`;

        let bY = boxY + topPadding + titleHeight + (curBhavarthFontSize * 0.7);
        bLines.forEach((bl) => {
          ctx.fillText(bl.trim(), width / 2, bY);
          bY += bLineHeight;
        });
      }

      // 8. FOOTER BRANDING (Clean unified localized footer strictly based on activeLang)
      if (showBranding) {
        const footerL1 =
          activeLang === 'pb'
            ? 'ਸੌਜਨਯ: ਸਾਹੇਬ ਵਰਲਡ (Saheb World)'
            : activeLang === 'en'
            ? 'Courtesy: Saheb World'
            : 'सौजन्य: साहेब वर्ल्ड (Saheb World)';

        ctx.textAlign = 'center';
        ctx.fillStyle = accentColor;
        ctx.font = 'bold 22px "Noto Sans Devanagari", "Noto Sans Gurmukhi", sans-serif';
        ctx.fillText(footerL1, width / 2, height * 0.89);
      }

      const footerL2 =
        activeLang === 'pb'
          ? '।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।। 🙏'
          : activeLang === 'en'
          ? '|| Saheb Bandagi Saheb || 🙏'
          : '।। साहेब बंदगी साहेब ।। 🙏';

      ctx.textAlign = 'center';
      ctx.font = 'bold 26px "Noto Serif Devanagari", "Noto Serif Gurmukhi", Georgia, serif';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(footerL2, width / 2, height * 0.935);
    }

    // Save canvas as Blob URL for immediate preview
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const objectUrl = URL.createObjectURL(blob);
        const dataUrl = canvas.toDataURL('image/png');
        setPreviewResult({
          blob,
          objectUrl,
          dataUrl,
          fileName: `SahebWorld_Nature_Wallpaper_${Date.now()}.png`,
        });
      },
      'image/png',
      0.95
    );
  };

  useEffect(() => {
    renderWallpaperCanvas();
  }, [
    selectedPreset,
    customPhotoSrc,
    aspectRatio,
    textMode,
    selectedSakhiId,
    selectedSalokId,
    customTitle,
    customText,
    customBhavarth,
    overlayOpacity,
    glassCardOpacity,
    accentColor,
    showCornerOrnaments,
    verseFontSize,
    bhavarthFontSize,
    showBranding,
    activeLang,
    sggsVerses,
  ]);

  const handleResetSettings = () => {
    try {
      sacredHaptics.lightTap();
      setSelectedCategory('dhams');
      setSelectedPreset('lahartara_pond');
      setCustomPhotoSrc(null);
      try {
        localStorage.removeItem('sahebworld_custom_wallpaper_photo');
      } catch {}
      setAspectRatio('9:16');
      setTextMode('sakhi');
      setOverlayOpacity(0.55);
      setGlassCardOpacity(0.85);
      setVerseFontSize(40);
      setBhavarthFontSize(22);
      setAccentColor('#38BDF8');
      setShowCornerOrnaments(true);
      setCustomTitle('।। सत्यनाम ।।');
      setCustomText('कबीर मेरी सिमरनी रसना ऊपरि रामु ॥\nआदि जुगादी सगल भगत ता को सुखु बिस्रामु ॥');
      setCustomBhavarth('मेरी रसना पर निरंतर राम नाम का वास है, यही मेरी सच्ची सिमरनी है। युगांतरों से समस्त भक्तों ने इसी से परम सुख पाया है।');
      setToastMessage(
        activeLang === 'pb'
          ? 'ਸੈਟਿੰਗਾਂ ਅਤੇ ਪ੍ਰੀਵਿਊ ਰੀਸੈਟ ਹੋ ਗਏ!'
          : activeLang === 'en'
          ? 'Settings & live preview reset!'
          : 'सेटिंग्स व पूर्वावलोकन रीसेट हो गए!'
      );
      setTimeout(() => setToastMessage(null), 3000);
      renderWallpaperCanvas();
    } catch (err) {
      console.error("Reset error:", err);
    }
  };

  const handleDownloadOrShare = async (preferShare: boolean = false) => {
    if (!previewResult) return;
    setIsGenerating(true);

    try {
      if (isBellEnabled) {
        try {
          satyanaamAudio.ringSacredBell();
        } catch {}
      }

      if (preferShare) {
        const currentVerseText =
          textMode === 'sakhi'
            ? formatCoupletString(autoCorrectSacredText(currentSakhi.text[activeLang] || currentSakhi.text.hi))
            : textMode === 'sggs'
            ? (activeLang === 'pb' ? currentSalok.moolGurmukhi : currentSalok.moolDevanagari).join('\n')
            : textMode === 'custom'
            ? customText
            : '';

        const shareText =
          textMode === 'sakhi'
            ? buildStandardShareText({
                text: currentSakhi.text[activeLang] || currentSakhi.text.hi,
                language: activeLang,
                source: currentSakhi.grantha,
                meaning: currentSakhi.bhavarth[activeLang] || currentSakhi.bhavarth.hi,
                sakhiNumber: currentSakhi.number,
              })
            : textMode === 'none'
            ? `${SACRED_SHARE_TEMPLATE.header[activeLang]}\n\n${SACRED_SHARE_TEMPLATE.footer[activeLang]}`
            : `${SACRED_SHARE_TEMPLATE.header[activeLang]}\n\n${currentVerseText}\n${SACRED_SHARE_TEMPLATE.attribution[activeLang]}\n\n${SACRED_SHARE_TEMPLATE.footer[activeLang]}`;

        const status = await downloadOrShareImage(
          previewResult,
          'Saheb World Nature Wallpaper',
          shareText
        );
        setToastMessage(
          status === 'shared'
            ? activeLang === 'pb'
              ? 'ਵਾਲਪੇਪਰ ਸਾਂਝਾ / ਗੈਲਰੀ ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਹੋ ਗਿਆ!'
              : activeLang === 'en'
              ? 'Wallpaper shared / saved to gallery!'
              : 'वॉलपेपर गैलरी / शेयर हो गया!'
            : activeLang === 'pb'
            ? 'ਡਾਊਨਲੋਡ ਸ਼ੁਰੂ ਹੋ ਗਿਆ!'
            : activeLang === 'en'
            ? 'Download started!'
            : 'डाउनलोड प्रारंभ हो गया!'
        );
      } else {
        triggerBlobDownload(previewResult.objectUrl, previewResult.fileName);
        setToastMessage(
          activeLang === 'pb'
            ? 'HD ਵਾਲਪੇਪਰ ਡਾਊਨਲੋਡ ਹੋ ਗਿਆ!'
            : activeLang === 'en'
            ? 'HD Wallpaper downloaded!'
            : 'HD वॉलपेपर डाउनलोड हो गया!'
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
      setTimeout(() => setToastMessage(null), 4000);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-24">
      {/* Header Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1A0F03 0%, #4A280B 50%, #9E5B1A 100%)',
          color: '#FFFFFF',
        }}
        className="rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden text-white"
      >
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-200 text-xs font-serif font-bold">
              <Sun className="w-4 h-4 text-amber-400" />
              <span>
                {activeLang === 'pb'
                  ? 'ਕੁਦਰਤ ਵਾਲਪੇਪਰ ਇੰਜਣ'
                  : activeLang === 'en'
                  ? 'Nature Wallpaper Engine'
                  : 'कुदरत वॉलपेपर इंजन'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Global Language Switcher */}
              <div
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-black/35 border border-amber-400/35 backdrop-blur-sm"
                role="group"
                aria-label="Global Language Switcher"
              >
                <Languages className="w-3.5 h-3.5 text-amber-300 ml-1.5 mr-0.5 shrink-0" />
                {(['hi', 'pb', 'en'] as Language[]).map((langOpt) => (
                  <button
                    key={langOpt}
                    type="button"
                    onClick={() => {
                      sacredHaptics.lightTap();
                      setLanguage(langOpt);
                      onLanguageChange?.(langOpt);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold font-serif transition cursor-pointer whitespace-nowrap ${
                      activeLang === langOpt
                        ? 'bg-amber-500 text-stone-950 shadow-sm'
                        : 'text-amber-100/85 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {langOpt === 'hi' ? 'हिंदी' : langOpt === 'pb' ? 'ਪੰਜਾਬੀ' : 'English'}
                  </button>
                ))}
              </div>

            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black font-serif tracking-wide text-amber-100">
            {activeLang === 'pb'
              ? '🌿 ਕੁਦਰਤ ਵਾਲਪੇਪਰ ਅਤੇ ਡਿਜੀਟਲ ਚਿੱਤਰ ਕਾਰਡ ਜਨਰੇਟਰ'
              : activeLang === 'en'
              ? '🌿 Nature Wallpaper & Sacred Card Generator'
              : '🌿 कुदरत वॉलपेपर एवं डिजिटल चित्र कार्ड जनरेटर'}
          </h1>

          <p className="text-xs sm:text-base text-amber-100/90 max-w-3xl leading-relaxed">
            {activeLang === 'pb'
              ? 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀਆਂ ਪਾਵਨ ਸਾਖੀਆਂ, ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਦੇ ਸਲੋਕ ਅਤੇ ਸਤਯਨਾਮ ਮਹਾਂਮੰਤਰ ਦੇ ਕੁਦਰਤੀ ਵਾਲਪੇਪਰ ਤਿਆਰ ਕਰੋ। ਮੋਬਾਈਲ (9:16), ਡੀਪੀ (1:1) ਤੇ ਡੈਸਕਟਾਪ (16:9) ਲਈ HD ਡਾਊਨਲੋਡ ਕਰੋ।'
              : activeLang === 'en'
              ? 'Create HD nature wallpapers of Satguru Kabir Saheb Sacred Sakhis, Sri Guru Granth Sahib Saloks, and Satyanaam Mantra for Mobile Lockscreen (9:16), DP (1:1), or Desktop (16:9).'
              : 'सतगुरु कबीर साहेब की पावन साखियों, श्री गुरु ग्रंथ साहिब के सलोक एवं सत्यनाम महामंत्र के प्राकृतिक वॉलपेपर तैयार करें। मोबाइल लॉक-स्क्रीन (9:16), प्रोफाइल डीपी (1:1) व डेस्कटॉप (16:9) के लिए HD डाउनलोड करें।'}
          </p>
        </div>
      </div>

      {/* Main Studio Grid: Left Studio Controls vs Right Canvas Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: CONTROLS (7 Cols) */}
        <div
          style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder, color: theme.textPrimary }}
          className="lg:col-span-7 space-y-5 p-5 sm:p-6 rounded-3xl border backdrop-blur-md shadow-lg text-xs"
        >
          {/* SECTION 1: PRESET BACKGROUND & CUSTOM PHOTO SELECTOR */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="font-bold text-sm font-serif text-amber-950 dark:text-amber-200 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-amber-600" />
                <span>
                  {activeLang === 'pb'
                    ? '੧. ਪਾਵਨ ਧਾਮ, ਕੁਦਰਤ ਥੀਮ ਜਾਂ ਫੋਟੋ ਚੁਣੋ:'
                    : activeLang === 'en'
                    ? '1. Select Sacred Dham, Nature Theme or Photo:'
                    : '१. पावन धाम, प्राकृतिक थीम या फ़ोटो चुनें:'}
                </span>
              </label>
              <span className="text-[10px] text-amber-700 dark:text-amber-300 font-semibold bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                100% ऑफ़लाइन कैनवास HD
              </span>
            </div>

            {/* Custom Photo Upload & Status Bar */}
            <input
              ref={photoFileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleCustomPhotoSelected}
            />

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => photoFileInputRef.current?.click()}
                className="flex-1 py-2.5 px-3.5 rounded-2xl border-2 border-dashed border-amber-500/60 hover:border-amber-500 bg-amber-500/10 hover:bg-amber-500/15 text-amber-950 dark:text-amber-200 font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-xs"
              >
                <Camera className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="truncate">
                  {activeLang === 'pb'
                    ? '📸 ਆਪਣੀ ਗੈਲਰੀ ਚੋਂ ਧਾਮ/ਚਿੱਤਰ ਅਪਲੋਡ ਕਰੋ'
                    : activeLang === 'en'
                    ? '📸 Upload Dham/Photo from Gallery'
                    : '📸 अपनी गैलरी से धाम/चित्र अपलोड करें'}
                </span>
              </button>

              {customPhotoSrc && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPreset('custom_photo');
                      sacredHaptics.lightTap();
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                      selectedPreset === 'custom_photo'
                        ? 'bg-amber-600 text-white border-amber-600 shadow-md ring-2 ring-amber-400/50'
                        : 'border-amber-500/40 text-amber-900 dark:text-amber-200 hover:bg-amber-500/10'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    <span>
                      {activeLang === 'pb' ? 'ਮੇਰੀ ਫੋਟੋ' : activeLang === 'en' ? 'My Photo' : 'कस्टम चित्र'}
                    </span>
                  </button>
                  <button
                    type="button"
                    title={activeLang === 'pb' ? 'ਫੋਟੋ ਹਟਾਓ' : activeLang === 'en' ? 'Remove custom photo' : 'कस्टम फ़ोटो हटाएं'}
                    onClick={() => {
                      try {
                        localStorage.removeItem('sahebworld_custom_wallpaper_photo');
                      } catch {}
                      setCustomPhotoSrc(null);
                      if (selectedPreset === 'custom_photo') {
                        setSelectedPreset('lahartara_pond');
                      }
                      sacredHaptics.lightTap();
                    }}
                    className="p-2 rounded-xl border border-red-500/30 text-red-500 hover:bg-red-500/10 transition cursor-pointer"
                  >
                    <TrashIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* 4 Curated Category Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-1">
              {SACRED_WALLPAPER_CATEGORIES.map((cat) => {
                const isCatActive = selectedCategory === cat.id && selectedPreset !== 'custom_photo';
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      sacredHaptics.lightTap();
                      const firstInCat = presetsList.find((p) => p.category === cat.id);
                      if (firstInCat && (selectedPreset === 'custom_photo' || !presetsList.some((p) => p.id === selectedPreset && p.category === cat.id))) {
                        setSelectedPreset(firstInCat.id);
                        setAccentColor(firstInCat.accent);
                      }
                    }}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold border transition text-center flex items-center justify-center gap-1.5 cursor-pointer ${
                      isCatActive
                        ? 'bg-[#8B2500] text-white border-[#8B2500] shadow-sm font-semibold'
                        : 'border-black/10 dark:border-white/10 text-stone-700 dark:text-stone-300 hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span className="truncate">{cat.title[activeLang] || cat.title.hi}</span>
                  </button>
                );
              })}
            </div>

            {/* Presets Grid for Active Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {presetsList
                .filter((p) => p.category === selectedCategory)
                .map((preset) => {
                  const isSelected = selectedPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setSelectedPreset(preset.id as WallpaperPreset);
                        setAccentColor(preset.accent);
                        sacredHaptics.lightTap();
                      }}
                      className={`p-2.5 rounded-2xl border text-left transition cursor-pointer flex items-center gap-3 relative overflow-hidden ${
                        isSelected
                          ? 'border-amber-600 ring-2 ring-amber-500/50 bg-amber-500/10 shadow-sm'
                          : 'border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      {/* Visual Thumbnail */}
                      {preset.id === 'saheb_app_icon' && preset.imgSrc ? (
                        <div className="w-12 h-12 rounded-full shrink-0 border-2 border-amber-500/60 shadow-inner overflow-hidden flex items-center justify-center bg-[#FFFDF8]">
                          <img
                            src={preset.imgSrc}
                            alt={preset.title}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div
                          className="w-12 h-12 rounded-xl shrink-0 border border-white/20 shadow-inner overflow-hidden flex items-center justify-center bg-black/40"
                          style={{
                            backgroundImage: preset.imgSrc
                              ? `url(${preset.imgSrc})`
                              : preset.previewGradient,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                          }}
                        />
                      )}

                      <div className="min-w-0 flex-1 pr-6">
                        <strong className="block text-xs font-serif font-bold text-amber-950 dark:text-amber-100 truncate">
                          {preset.title}
                        </strong>
                        <span className="text-[10px] text-gray-500 dark:text-gray-400 block truncate mt-0.5 leading-tight">
                          {preset.sub}
                        </span>
                      </div>

                      {isSelected && (
                        <span className="absolute top-2 right-2 p-1 rounded-full bg-[#8B2500] text-white shadow-xs">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </button>
                  );
                })}
            </div>
          </div>

          {/* SECTION 2: ASPECT RATIO */}
          <div className="space-y-2 pt-2 border-t border-black/10 dark:border-white/10">
            <label className="font-bold text-sm font-serif text-amber-950 dark:text-amber-200 flex items-center gap-2">
              <Maximize2 className="w-4 h-4 text-amber-600" />
              <span>
                {activeLang === 'pb'
                  ? '੨. ਚਿੱਤਰ ਆਕਾਰ (Aspect Ratio):'
                  : activeLang === 'en'
                  ? '2. Canvas Aspect Ratio:'
                  : '२. चित्र आकार (Aspect Ratio):'}
              </span>
            </label>

            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  id: '9:16',
                  label: '📱 9:16',
                  desc:
                    activeLang === 'pb'
                      ? 'ਮੋਬਾਈਲ ਲੌਕ-ਸਕ੍ਰੀਨ / ਸਟੋਰੀ'
                      : activeLang === 'en'
                      ? 'Mobile Lockscreen / Story'
                      : 'मोबाइल लॉक-स्क्रीन / स्टोरी',
                },
                {
                  id: '1:1',
                  label: '🖼️ 1:1',
                  desc:
                    activeLang === 'pb'
                      ? 'ਪ੍ਰੋਫਾਈਲ DP / WhatsApp'
                      : activeLang === 'en'
                      ? 'Profile DP / Square Post'
                      : 'प्रोफ़ाइल DP / व्हाट्सएप',
                },
                {
                  id: '16:9',
                  label: '💻 16:9',
                  desc:
                    activeLang === 'pb'
                      ? 'ਡੈਸਕਟਾਪ / ਲੈਪਟਾਪ'
                      : activeLang === 'en'
                      ? 'Desktop / Widescreen'
                      : 'डेस्कटॉप / लैपटॉप',
                },
              ].map((rObj) => (
                <button
                  key={rObj.id}
                  type="button"
                  onClick={() => setAspectRatio(rObj.id as any)}
                  className={`p-2.5 rounded-2xl border text-center transition cursor-pointer ${
                    aspectRatio === rObj.id
                      ? 'bg-[#8B2500] text-white border-[#8B2500] shadow-md font-bold'
                      : 'bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <span className="block font-bold text-xs">{rObj.label}</span>
                  <span className="text-[9px] block opacity-80 mt-0.5">{rObj.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* SECTION 3: TEXT SOURCE SELECTION */}
          <div className="space-y-3 pt-2 border-t border-black/10 dark:border-white/10">
            <label className="font-bold text-sm font-serif text-amber-950 dark:text-amber-200 flex items-center gap-2">
              <Type className="w-4 h-4 text-amber-600" />
              <span>
                {activeLang === 'pb'
                  ? '੩. ਪਾਵਨ ਬਾਣੀ ਤੇ ਪਾਠ ਚੁਣੋ:'
                  : activeLang === 'en'
                  ? '3. Choose Sacred Vani & Text:'
                  : '३. पावन वाणी एवं पाठ चुनें:'}
              </span>
            </label>

            {/* Sub-tabs for text source */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-2xl bg-black/5 dark:bg-black/30 border border-amber-500/20">
              <button
                type="button"
                onClick={() => setTextMode('sakhi')}
                className={`py-2 px-2 rounded-xl font-bold text-xs transition cursor-pointer text-center ${
                  textMode === 'sakhi' ? 'bg-[#8B2500] text-white shadow-xs' : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {activeLang === 'pb' ? '📜 ਸਾਖੀ ਸੰਗ੍ਰਹਿ' : activeLang === 'en' ? '📜 Sakhi Archive' : '📜 साखी संग्रह'}
              </button>

              <button
                type="button"
                onClick={() => setTextMode('sggs')}
                className={`py-2 px-2 rounded-xl font-bold text-xs transition cursor-pointer text-center ${
                  textMode === 'sggs' ? 'bg-[#8B2500] text-white shadow-xs' : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {activeLang === 'pb' ? '☬ SGGS ਸਲੋਕ' : activeLang === 'en' ? '☬ SGGS Salok' : '☬ SGGS सलोक'}
              </button>

              <button
                type="button"
                onClick={() => setTextMode('custom')}
                className={`py-2 px-2 rounded-xl font-bold text-xs transition cursor-pointer text-center ${
                  textMode === 'custom' ? 'bg-[#8B2500] text-white shadow-xs' : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {activeLang === 'pb' ? '✏️ ਖੁਦ ਦਾ ਪਾਠ' : activeLang === 'en' ? '✏️ Custom Text' : '✏️ स्वयं का पाठ'}
              </button>

              <button
                type="button"
                onClick={() => setTextMode('none')}
                className={`py-2 px-2 rounded-xl font-bold text-xs transition cursor-pointer text-center ${
                  textMode === 'none' ? 'bg-[#8B2500] text-white shadow-xs' : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {activeLang === 'pb' ? '🚫 ਬਿਨਾਂ ਪਾਠ' : activeLang === 'en' ? '🚫 Text-Free HD' : '🚫 बिना पाठ (साफ़ चित्र)'}
              </button>
            </div>

            {textMode === 'none' && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 dark:text-amber-200">
                <p className="font-bold flex items-center gap-1.5">
                  <span>✨</span>
                  <span>
                    {activeLang === 'pb'
                      ? 'ਸਾਫ਼ HD ਵਾਲਪੇਪਰ ਮੋਡ: ਬਿਨਾਂ ਕਿਸੇ ਪਾਠ, ਵਿਗਨੇਟ ਜਾਂ ਵਾਟਰਮਾਰਕ ਦੇ ਸ਼ੁੱਧ ਚਿੱਤਰ।'
                      : activeLang === 'en'
                      ? 'Text-Free HD Mode: 100% clean wallpaper without text, vignettes, or watermarks.'
                      : 'साफ़ HD वॉलपेपर मोड: बिना किसी पाठ, विग्नेट अथवा वॉटरमार्क के १००% शुद्ध चित्र डाउनलोड होगा।'}
                  </span>
                </p>
              </div>
            )}

            {/* Dropdown / Selector based on active textMode */}
            {textMode === 'sakhi' && (
              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-amber-900 dark:text-amber-300">
                  {activeLang === 'pb'
                    ? `ਸਾਖੀ ਚੁਣੋ (${sakhisDatabase.length} ਸਾਖੀਆਂ ਉਪਲਬਧ ਹਨ):`
                    : activeLang === 'en'
                    ? `Select Sakhi (${sakhisDatabase.length} available):`
                    : `साखी चुनें (${sakhisDatabase.length} साखियाँ उपलब्ध हैं):`}
                </label>
                <select
                  value={selectedSakhiId}
                  onChange={(e) => setSelectedSakhiId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-zinc-900 text-amber-950 dark:text-amber-100 font-serif text-xs"
                >
                  {sakhisDatabase.map((s: Sakhi) => {
                    const [l1, l2] = formatCoupletIntoTwoLines(s.text[activeLang] || s.text.hi, activeLang);
                    return (
                      <option key={s.id} value={s.id}>
                        #{s.number} • {l1} / {l2}
                      </option>
                    );
                  })}
                </select>
              </div>
            )}

            {textMode === 'sggs' && (
              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-amber-900 dark:text-amber-300">
                  {activeLang === 'pb'
                    ? 'ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਕਬੀਰ ਬਾਣੀ / ਹੁਕਮਨਾਮਾ:'
                    : activeLang === 'en'
                    ? 'Sri Guru Granth Sahib Ji Kabir Vani / Hukamnama:'
                    : 'श्री गुरु ग्रंथ साहिब जी कबीर वाणी / हुकमनामा:'}
                </label>
                <select
                  value={selectedSalokId}
                  onChange={(e) => setSelectedSalokId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-zinc-900 text-amber-950 dark:text-amber-100 font-serif text-xs"
                >
                  {sggsVerses.map((s) => (
                    <option key={s.id} value={s.id}>
                      {(s.title[activeLang] || s.title.pb)} ({activeLang === 'pb' ? 'ਅੰਗ' : activeLang === 'en' ? 'Ang' : 'अंग'} {s.ang})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {textMode === 'custom' && (
              <div className="space-y-2">
                <div>
                  <label className="block text-[11px] font-bold text-amber-900 dark:text-amber-300 mb-1">
                    {activeLang === 'pb' ? 'ਸਿਰਲੇਖ (Header Label - ਵਿਕਲਪਿਕ):' : activeLang === 'en' ? 'Header Label (Optional):' : 'शीर्षक (Header Label - ऐच्छिक):'}
                  </label>
                  <input
                    type="text"
                    value={customTitle}
                    placeholder={activeLang === 'pb' ? 'ਖਾਲੀ ਛੱਡੋ ਜਾਂ ਸਿਰਲੇਖ ਲਿਖੋ...' : activeLang === 'en' ? 'Leave blank or enter title...' : 'खाली छोड़ें या शीर्षक लिखें...'}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    className="w-full p-2 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-zinc-900 text-amber-950 dark:text-amber-100 font-serif text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-amber-900 dark:text-amber-300 mb-1">
                    {activeLang === 'pb' ? 'ਮੂਲ ਸਾਖੀ / ਦੋਹਾ (2 ਸਤਰਾਂ - ਵਿਕਲਪਿਕ):' : activeLang === 'en' ? 'Original Sakhi / Couplet (Optional):' : 'मूल साखी / दोहा (2 पंक्तियाँ - ऐच्छिक):'}
                  </label>
                  <textarea
                    rows={2}
                    value={customText}
                    placeholder={activeLang === 'pb' ? 'ਖਾਲੀ ਛੱਡੋ ਜਾਂ ਮੂਲ ਪਾਠ ਲਿਖੋ...' : activeLang === 'en' ? 'Leave blank or enter text...' : 'खाली छोड़ें या मूल पाठ लिखें...'}
                    onChange={(e) => setCustomText(e.target.value)}
                    className="w-full p-2 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-zinc-900 text-amber-950 dark:text-amber-100 font-serif text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-amber-900 dark:text-amber-300 mb-1">
                    {activeLang === 'pb' ? 'ਭਾਵਾਰਥ (Spiritual Essence - ਵਿਕਲਪਿਕ):' : activeLang === 'en' ? 'Spiritual Essence (Optional):' : 'भावार्थ (Spiritual Essence - ऐच्छिक):'}
                  </label>
                  <textarea
                    rows={2}
                    value={customBhavarth}
                    placeholder={activeLang === 'pb' ? 'ਖਾਲੀ ਛੱਡੋ ਜਾਂ ਭਾਵਾਰਥ ਲਿਖੋ...' : activeLang === 'en' ? 'Leave blank or enter essence...' : 'खाली छोड़ें या भावार्थ लिखें...'}
                    onChange={(e) => setCustomBhavarth(e.target.value)}
                    className="w-full p-2 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-zinc-900 text-amber-950 dark:text-amber-100 font-serif text-xs"
                  />
                </div>
              </div>
            )}
          </div>

          {/* SECTION 4: SLIDERS & FINE TUNING */}
          <div className="space-y-3 pt-2 border-t border-black/10 dark:border-white/10">
            <label className="font-bold text-sm font-serif text-amber-950 dark:text-amber-200 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-amber-600" />
              <span>
                {activeLang === 'pb'
                  ? '੪. ਰੋਸ਼ਨੀ ਤੇ ਪਾਰਦਰਸ਼ਤਾ ਕੰਟਰੋਲ:'
                  : activeLang === 'en'
                  ? '4. Lighting & Typography Controls:'
                  : '४. प्रकाश व पारदर्शिता नियंत्रण:'}
              </span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-[11px] font-bold mb-1">
                  <span>{activeLang === 'pb' ? 'ਡਾਰਕ ਵਿਗਨੇਟ ਛਾਂ:' : activeLang === 'en' ? 'Dark Vignette Shade:' : 'डार्क विग्नेट छाया:'}</span>
                  <span>{Math.round(overlayOpacity * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="0.85"
                  step="0.05"
                  value={overlayOpacity}
                  onChange={(e) => setOverlayOpacity(parseFloat(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-bold mb-1">
                  <span>{activeLang === 'pb' ? 'ਭਾਵਾਰਥ ਕਾਰਡ ਪਾਰਦਰਸ਼ਤਾ:' : activeLang === 'en' ? 'Meaning Card Opacity:' : 'भावार्थ कार्ड पारदर्शिता:'}</span>
                  <span>{Math.round(glassCardOpacity * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.4"
                  max="0.95"
                  step="0.05"
                  value={glassCardOpacity}
                  onChange={(e) => setGlassCardOpacity(parseFloat(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-bold mb-1">
                  <span>{activeLang === 'pb' ? 'ਮੁੱਖ ਬਾਣੀ ਅੱਖਰ ਆਕਾਰ:' : activeLang === 'en' ? 'Main Verse Font Size:' : 'मुख्य वाणी अक्षर आकार:'}</span>
                  <span>{verseFontSize}px</span>
                </div>
                <input
                  type="range"
                  min="24"
                  max="80"
                  step="2"
                  value={verseFontSize}
                  onChange={(e) => setVerseFontSize(parseInt(e.target.value, 10))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-bold mb-1">
                  <span>{activeLang === 'pb' ? 'ਭਾਵਾਰਥ ਅੱਖਰ ਆਕਾਰ:' : activeLang === 'en' ? 'Meaning Font Size:' : 'भावार्थ अक्षर आकार:'}</span>
                  <span>{bhavarthFontSize}px</span>
                </div>
                <input
                  type="range"
                  min="14"
                  max="60"
                  step="1"
                  value={bhavarthFontSize}
                  onChange={(e) => setBhavarthFontSize(parseInt(e.target.value, 10))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Branding Toggle */}
            <div
              className="flex items-center justify-between p-3.5 rounded-2xl border mt-3"
              style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder }}
            >
              <span className="text-xs sm:text-sm font-serif font-bold text-amber-950 dark:text-amber-200">
                {activeLang === 'pb'
                  ? 'ਐਪ ਦਾ ਨਾਮ ਅਤੇ ਵਾਟਰਮਾਰਕ ਦਿਖਾਓ'
                  : activeLang === 'en'
                  ? 'Show "Saheb World" Branding & Watermark'
                  : 'ऐप का नाम एवं वाटरमार्क दिखाएं'}
              </span>
              <button
                type="button"
                onClick={() => {
                  sacredHaptics.lightTap();
                  setShowBranding((prev) => !prev);
                }}
                className={`w-12 h-6 rounded-full transition-colors relative p-1 cursor-pointer ${
                  showBranding ? 'bg-[#6B1D1D]' : 'bg-gray-400 dark:bg-gray-600'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    showBranding ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Accent Color Selection & Frame Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={handleResetSettings}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-200 font-bold hover:bg-amber-500/20 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{activeLang === 'pb' ? 'ਰੀਸੈੱਟ ਕਰੋ' : activeLang === 'en' ? 'Reset All' : 'रीसेट करें'}</span>
              </button>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[11px] text-amber-950 dark:text-amber-200">
                  {activeLang === 'pb' ? 'ਅੱਖਰ ਰੰਗ:' : activeLang === 'en' ? 'Accent Color:' : 'अक्षर वर्ण:'}
                </span>
                {[
                  { name: 'Gold', hex: '#FACC15' },
                  { name: 'Saffron', hex: '#F97316' },
                  { name: 'Emerald', hex: '#34D399' },
                  { name: 'Cyan', hex: '#38BDF8' },
                  { name: 'White', hex: '#FFFFFF' },
                ].map((col) => (
                  <button
                    key={col.hex}
                    type="button"
                    onClick={() => setAccentColor(col.hex)}
                    style={{ backgroundColor: col.hex }}
                    className={`w-6 h-6 rounded-full border-2 transition cursor-pointer ${
                      accentColor === col.hex ? 'border-amber-950 dark:border-white scale-110 shadow-md' : 'border-black/20'
                    }`}
                    title={col.name}
                  />
                ))}
              </div>

              <label className="flex items-center gap-2 cursor-pointer font-bold text-[11px] text-amber-950 dark:text-amber-200">
                <input
                  type="checkbox"
                  checked={showCornerOrnaments}
                  onChange={(e) => setShowCornerOrnaments(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer"
                />
                <span>
                  {activeLang === 'pb'
                    ? 'ਸੁਨਹਿਰੀ ਬਾਰਡਰ ਤੇ ਕੋਨੇ ਦੀ ਸਜਾਵਟ'
                    : activeLang === 'en'
                    ? 'Golden Border & Corner Ornaments'
                    : 'स्वर्ण बॉर्डर व कोना आभूषण'}
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: LIVE CANVAS PREVIEW & DOWNLOAD (5 Cols) */}
        <div className="lg:col-span-5 space-y-4 sticky top-6">
          <div
            style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder, color: theme.textPrimary }}
            className="p-4 sm:p-5 rounded-3xl border backdrop-blur-md shadow-xl space-y-4 text-center"
          >
            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3">
              <span className="font-serif font-bold text-sm text-amber-950 dark:text-amber-100 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>
                  {activeLang === 'pb'
                    ? `ਲਾਈਵ ਵਾਲਪੇਪਰ ਪ੍ਰੀਵਿਊ (${aspectRatio})`
                    : activeLang === 'en'
                    ? `Live Wallpaper Preview (${aspectRatio})`
                    : `लाइव वॉलपेपर पूर्वावलोकन (${aspectRatio})`}
                </span>
              </span>

              <button
                type="button"
                onClick={handleResetSettings}
                className="p-1.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 text-amber-700 dark:text-amber-300 transition cursor-pointer"
                title={activeLang === 'pb' ? 'ਰੀਸੈੱਟ ਕਰੋ' : activeLang === 'en' ? 'Reset Preview' : 'रीसेट करें'}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Hidden actual canvas element for drawing */}
            <canvas ref={canvasRef} className="hidden" />

            {/* Live Rendered Image Preview Container */}
            <div className="bg-black/80 rounded-2xl p-2 border border-amber-500/20 overflow-hidden shadow-inner flex items-center justify-center min-h-[360px] max-h-[520px]">
              {previewResult ? (
                <img
                  src={previewResult.objectUrl}
                  alt="Nature Wallpaper Preview"
                  className="max-h-[480px] w-auto rounded-xl object-contain shadow-2xl transition scale-[1] hover:scale-[1.01]"
                />
              ) : (
                <div className="p-8 text-white/60 font-serif text-xs animate-pulse">
                  {activeLang === 'pb'
                    ? 'ਵਾਲਪੇਪਰ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ...'
                    : activeLang === 'en'
                    ? 'Rendering wallpaper...'
                    : 'वॉलपेपर तैयार हो रहा है...'}
                </div>
              )}
            </div>

            {/* Toast Message */}
            {toastMessage && (
              <div className="p-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md animate-fadeIn flex items-center justify-center gap-2">
                <Check className="w-4 h-4" />
                <span>{toastMessage}</span>
              </div>
            )}

            {/* ACTION BUTTONS */}
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  const targetTheme = selectedPreset === 'custom_photo' ? (customPhotoSrc || null) : selectedPreset;
                  if (!targetTheme) return;
                  const isCurrent = globalWallpaper === targetTheme || (selectedPreset === 'custom_photo' && globalWallpaper === customPhotoSrc);
                  setGlobalWallpaper(isCurrent ? null : targetTheme);
                  sacredHaptics.lightTap();
                  setToastMessage(
                    isCurrent
                      ? (activeLang === 'pb' ? 'ਕੁਦਰਤੀ ਬੈਕਗ੍ਰਾਊਂਡ ਹਟਾਇਆ ਗਿਆ' : activeLang === 'en' ? 'Global Nature Theme removed' : 'कुदरती थीम हटाई गई')
                      : (activeLang === 'pb' ? '✓ ਪੂਰੇ ਐਪ ਵਿੱਚ ਕੁਦਰਤੀ ਥੀਮ ਲਾਗੂ ਹੋ ਗਈ!' : activeLang === 'en' ? '✓ Global Nature Theme applied across app!' : '✓ पूरे ऐप पर कुदरती थीम लागू हो गई!')
                  );
                  setTimeout(() => setToastMessage(null), 3000);
                }}
                className={`w-full py-3.5 px-4 rounded-2xl font-bold text-xs sm:text-sm shadow-lg transition flex items-center justify-center gap-2 cursor-pointer ${
                  Boolean(globalWallpaper && (globalWallpaper === selectedPreset || (selectedPreset === 'custom_photo' && globalWallpaper === customPhotoSrc)))
                    ? 'bg-red-600 hover:bg-red-700 text-white' 
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                {Boolean(globalWallpaper && (globalWallpaper === selectedPreset || (selectedPreset === 'custom_photo' && globalWallpaper === customPhotoSrc))) ? <X size={18} /> : <Sparkles size={18} />}
                <span>
                  {Boolean(globalWallpaper && (globalWallpaper === selectedPreset || (selectedPreset === 'custom_photo' && globalWallpaper === customPhotoSrc)))
                    ? activeLang === 'pb'
                      ? 'ਵਾਲਪੇਪਰ ਹਟਾਓ (Remove Global)'
                      : activeLang === 'en'
                      ? 'Remove Global Wallpaper'
                      : 'वॉलपेपर हटाएं (Remove Global)'
                    : activeLang === 'pb'
                    ? 'ਪੂਰੇ ਐਪ ਤੇ ਲਗਾਓ (Apply Globally)'
                    : activeLang === 'en'
                    ? 'Apply Across Entire App'
                    : 'पूरे ऐप पर लगाएं (Apply Globally)'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadOrShare(false)}
                disabled={isGenerating || !previewResult}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold text-xs sm:text-sm shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Download className="w-4.5 h-4.5" />
                <span>
                  {activeLang === 'pb'
                    ? 'HD ਵਾਲਪੇਪਰ ਡਾਊਨਲੋਡ ਕਰੋ (PNG)'
                    : activeLang === 'en'
                    ? 'Download HD Wallpaper (PNG)'
                    : 'HD वॉलपेपर डाउनलोड करें (PNG)'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadOrShare(true)}
                disabled={isGenerating || !previewResult}
                className="w-full py-3 px-4 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-amber-950 dark:text-amber-100 font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer border border-black/10 dark:border-white/10"
              >
                <Share2 className="w-4 h-4 text-amber-600" />
                <span>
                  {activeLang === 'pb'
                    ? '📱 ਗੈਲਰੀ ਵਿੱਚ ਸੇਵ ਕਰੋ / ਸਾਂਝਾ ਕਰੋ'
                    : activeLang === 'en'
                    ? '📱 Save to Gallery / Share'
                    : '📱 गैलरी में सहेजें / मोबाइल शेयर'}
                </span>
              </button>
            </div>

            {/* Mobile wallpaper tip */}
            <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-950 dark:text-amber-200 text-[11px] text-left flex items-start gap-2">
              <Smartphone className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                {activeLang === 'pb' ? (
                  <>
                    <strong>ਮੋਬਾਈਲ ਲੌਕ-ਸਕ੍ਰੀਨ ਸੁਝਾਅ:</strong> ਡਾਊਨਲੋਡ ਕੀਤੇ ਚਿੱਤਰ ਨੂੰ ਆਪਣੇ ਫ਼ੋਨ ਦੀ ਗੈਲਰੀ ਵਿੱਚ ਖੋਲ੍ਹੋ ਅਤੇ "Set as Wallpaper" ਚੁਣੋ।
                  </>
                ) : activeLang === 'en' ? (
                  <>
                    <strong>Lockscreen Tip:</strong> Open the downloaded HD PNG in your phone Gallery and choose "Set as Wallpaper".
                  </>
                ) : (
                  <>
                    <strong>मोबाइल लॉक-स्क्रीन टिप:</strong> डाउनलोड किए गए चित्र को अपने फ़ोन की Gallery में खोलें और "Set as Wallpaper" चुनें।
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

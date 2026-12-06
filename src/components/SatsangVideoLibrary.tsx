import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Play,
  Tv,
  Bookmark,
  BookmarkCheck,
  X,
  Share2,
  Search,
  Video,
  Check,
  Plus,
  Upload,
  Trash2,
  Link2,
  ShieldCheck,
  Cloud,
  BookOpen,
  FileText,
} from 'lucide-react';
import { Language } from '../types';
import { useAppTheme } from '../theme/ThemeContext';
import { sacredHaptics } from '../services/haptics';
import { useOnlineStatus } from '../hooks/usePWAInstall';
import { isAdminAuthenticated } from '../services/adminAuth';
import {
  subscribeToSacredMedia,
  publishAdminSacredMedia,
  deleteAdminSacredMedia,
  SacredMediaItem,
  extractYouTubeId,
} from '../services/sacredMediaService';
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

interface SatsangVideoLibraryProps {
  language: Language;
  onClose?: () => void;
}

export interface SatsangVideo {
  id: string;
  youtubeId?: string;
  mediaUrl: string;
  isTextSummary?: boolean;
  summaryLines?: string[];
  title: Record<Language, string>;
  category: 'bijak' | 'anurag' | 'leela' | 'amritvani' | 'yoga';
  speaker: string;
  duration: string;
  description: Record<Language, string>;
  thumbnailUrl?: string;
  source?: 'studio' | 'slot32';
}

function mapCategoryToken(raw?: unknown): SatsangVideo['category'] {
  const s = String(raw || '').toLowerCase();
  if (s.includes('bijak') || s.includes('बीजक') || s.includes('ਬੀਜਕ')) return 'bijak';
  if (s.includes('amrit') || s.includes('अमृत') || s.includes('ਅੰਮ੍ਰਿਤ')) return 'amritvani';
  if (s.includes('yoga') || s.includes('surat') || s.includes('सूरत') || s.includes('योग') || s.includes('ਸੁਰਤ')) return 'yoga';
  if (s.includes('leela') || s.includes('लीला') || s.includes('ਲੀਲਾ') || s.includes('जीवन')) return 'leela';
  return 'anurag';
}

function localizeInjectedField(val: unknown, fallback = ''): Record<Language, string> {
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

export const SatsangVideoLibrary: React.FC<SatsangVideoLibraryProps> = ({ language }) => {
  const { theme } = useAppTheme();
  const isHi = language === 'hi';
  const isPb = language === 'pb';
  const isOnline = useOnlineStatus();

  const [isAdmin, setIsAdmin] = useState<boolean>(() => isAdminAuthenticated());
  const [cloudItems, setCloudItems] = useState<SacredMediaItem[]>([]);
  const [slotTick, setSlotTick] = useState(0);

  // Admin Video Publish Form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [videoTitle, setVideoTitle] = useState('');
  const [videoCategory, setVideoCategory] = useState<'anurag' | 'bijak' | 'amritvani' | 'yoga' | 'leela'>('anurag');
  const [videoSpeaker, setVideoSpeaker] = useState('सतगुरु कबीर साहेब आश्रम');
  const [videoDuration, setVideoDuration] = useState('12:00');
  const [videoUrlOrYt, setVideoUrlOrYt] = useState('');
  const [videoDescription, setVideoDescription] = useState('');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [adminStatusMsg, setAdminStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    const handleAuth = () => setIsAdmin(isAdminAuthenticated());
    const handleSlotUpdate = () => setSlotTick((v) => v + 1);
    const handleStorage = (e: StorageEvent) => {
      handleAuth();
      if (!e.key || e.key === SAHEB_LOCAL_STORAGE_KEY || e.key.startsWith('sahebworld_admin_slot_')) {
        handleSlotUpdate();
      }
    };
    window.addEventListener('sahebworld:admin-auth-change', handleAuth);
    window.addEventListener(SAHEB_SLOT_UPDATED_EVENT, handleSlotUpdate);
    window.addEventListener(SAHEB_DATA_UPDATED_EVENT, handleSlotUpdate);
    window.addEventListener(ADMIN_SLOTS_UPDATED_EVENT, handleSlotUpdate);
    window.addEventListener('storage', handleStorage);
    const unsubMedia = subscribeToSacredMedia((items) => {
      setCloudItems(items.filter((it) => it.mediaType === 'video'));
    });
    return () => {
      window.removeEventListener('sahebworld:admin-auth-change', handleAuth);
      window.removeEventListener(SAHEB_SLOT_UPDATED_EVENT, handleSlotUpdate);
      window.removeEventListener(SAHEB_DATA_UPDATED_EVENT, handleSlotUpdate);
      window.removeEventListener(ADMIN_SLOTS_UPDATED_EVENT, handleSlotUpdate);
      window.removeEventListener('storage', handleStorage);
      unsubMedia();
    };
  }, []);

  // Parse Slot #32 (Admin Data Layer Injector) videos & written Satsang summaries
  const slot32Items: SatsangVideo[] = useMemo(() => {
    const results: SatsangVideo[] = [];
    const seenKeys = new Set<string>();

    try {
      const rawJson = getSlotRawJson('slot-32-satsang-video');
      if (rawJson && rawJson.trim()) {
        const parsed = JSON.parse(rawJson);
        const list: unknown[] = Array.isArray(parsed)
          ? parsed
          : parsed && typeof parsed === 'object'
          ? (Array.isArray((parsed as Record<string, unknown>).videos)
              ? ((parsed as Record<string, unknown>).videos as unknown[])
              : Array.isArray((parsed as Record<string, unknown>).items)
              ? ((parsed as Record<string, unknown>).items as unknown[])
              : Array.isArray((parsed as Record<string, unknown>).chapters)
              ? ((parsed as Record<string, unknown>).chapters as unknown[])
              : [])
          : [];

        list.forEach((entry, idx) => {
          if (!entry || typeof entry !== 'object') return;
          const obj = entry as Record<string, unknown>;
          // Skip GranthChapter wrappers here if they have nested verses; handle them below via getInjectedGranthChapters
          if (Array.isArray(obj.verses)) return;

          const titleRec = localizeInjectedField(obj.title || obj.heading, `पावन सत्संग प्रवचन ${idx + 1}`);
          const rawUrl = String(obj.mediaUrl ?? obj.videoUrl ?? obj.url ?? obj.youtubeUrl ?? obj.youtubeId ?? '').trim();
          const ytId = rawUrl ? extractYouTubeId(rawUrl) || (obj.youtubeId ? String(obj.youtubeId).trim() : undefined) : undefined;
          const linesArr = Array.isArray(obj.lines)
            ? (obj.lines as unknown[]).map((l) => autoCorrectSacredText(String(l))).filter(Boolean)
            : [];
          const descSource = obj.description ?? obj.summary ?? obj.bhavarth ?? obj.context;
          const descRec = descSource
            ? localizeInjectedField(descSource)
            : localizeInjectedField(linesArr.join('\n') || 'सतगुरु कबीर साहेब पावन सत्संग एवं प्रवचन-सार।');

          const isTextOnly = !rawUrl && !ytId;
          const itemId = String(obj.id || `slot32-raw-${idx}`);
          seenKeys.add(titleRec.hi);

          results.push({
            id: itemId,
            youtubeId: ytId || undefined,
            mediaUrl: rawUrl,
            isTextSummary: isTextOnly,
            summaryLines: linesArr.length > 0 ? linesArr : undefined,
            title: titleRec,
            category: mapCategoryToken(obj.category || titleRec.hi),
            speaker: autoCorrectSacredText(String(obj.speaker || obj.speakerOrArtist || 'सतगुरु कबीर साहेब आश्रम')),
            duration: String(obj.duration || (isTextOnly ? 'प्रवचन-सार' : 'सत्संग')),
            description: descRec,
            source: 'slot32',
          });
        });
      }

      const chapters = getInjectedGranthChapters('slot-32-satsang-video');
      if (chapters && chapters.length > 0) {
        chapters.forEach((ch, cIdx) => {
          const chTitle = localizeInjectedField(ch.title, `सत्संग अध्याय ${cIdx + 1}`);
          const verses = ch.verses || [];
          if (verses.length === 0) {
            if (!seenKeys.has(chTitle.hi)) {
              seenKeys.add(chTitle.hi);
              results.push({
                id: `slot32-ch-${cIdx}`,
                mediaUrl: '',
                isTextSummary: true,
                title: chTitle,
                category: mapCategoryToken(chTitle.hi),
                speaker: 'सतगुरु कबीर साहेब आश्रम',
                duration: 'प्रवचन-सार',
                description: localizeInjectedField('सतगुरु कबीर साहेब के पावन उपदेश एवं आध्यात्मिक सत्संग सार।'),
                source: 'slot32',
              });
            }
            return;
          }

          verses.forEach((v, vIdx) => {
            const vAny = v as unknown as Record<string, unknown>;
            const rawUrl = String(vAny.mediaUrl ?? vAny.videoUrl ?? vAny.url ?? vAny.youtubeId ?? '').trim();
            const ytId = rawUrl ? extractYouTubeId(rawUrl) || undefined : undefined;
            const rawLines = Array.isArray(v.lines) ? v.lines : v.lines?.hi || [];
            const linesArr = rawLines.map((l) => autoCorrectSacredText(String(l))).filter(Boolean);
            const titleText = autoCorrectSacredText(String(vAny.title || chTitle.hi || linesArr[0] || `सत्संग ${vIdx + 1}`));
            if (seenKeys.has(`${titleText}::${vIdx}`)) return;
            seenKeys.add(`${titleText}::${vIdx}`);

            const meaningSource = v.bhavarth || v.saralBhavarth || v.deepInsight || vAny.context;
            const contextRec = meaningSource
              ? localizeInjectedField(meaningSource)
              : localizeInjectedField(linesArr.join('\n') || 'पावन सत्संग प्रवचन-सार।');

            results.push({
              id: v.id ? String(v.id) : `slot32-v-${cIdx}-${vIdx}`,
              youtubeId: ytId,
              mediaUrl: rawUrl,
              isTextSummary: !rawUrl && !ytId,
              summaryLines: linesArr.length > 0 ? linesArr : undefined,
              title: localizeInjectedField(titleText),
              category: mapCategoryToken(vAny.category || chTitle.hi || titleText),
              speaker: autoCorrectSacredText(String(vAny.speaker || 'सतगुरु कबीर साहेब आश्रम')),
              duration: String(vAny.duration || (!rawUrl && !ytId ? 'प्रवचन-सार' : 'सत्संग')),
              description: contextRec,
              source: 'slot32',
            });
          });
        });
      }
    } catch {
      // Safe fallback
    }

    return results;
  }, [slotTick]);

  // Combine Settings -> पावन मीडिया अपलोड स्टूडियो + Admin Slot #32 Injector items
  const videosList: SatsangVideo[] = useMemo(() => {
    const studioVideos: SatsangVideo[] = cloudItems.map((it) => ({
      id: it.id,
      youtubeId: it.youtubeId || undefined,
      mediaUrl: it.mediaUrl,
      isTextSummary: !it.mediaUrl && !it.youtubeId,
      title: {
        hi: autoCorrectSacredText(it.title),
        pb: sanitizeSacredText(it.title),
        en: sanitizeEnglishSacredText(it.title),
      },
      category: mapCategoryToken(it.category),
      speaker: autoCorrectSacredText(it.speakerOrArtist || 'सतगुरु कबीर साहेब आश्रम'),
      duration: it.duration || 'सत्संग',
      description: {
        hi: autoCorrectSacredText(it.description || 'एडमिन द्वारा प्रकाशित पावन सत्संग वीडियो दर्शन'),
        pb: sanitizeSacredText(it.description || 'ਐਡਮਿਨ ਵੱਲੋਂ ਪ੍ਰਕਾਸ਼ਿਤ ਪਾਵਨ ਸਤਿਸੰਗ ਵੀਡੀਓ ਦਰਸ਼ਨ'),
        en: sanitizeEnglishSacredText(it.description || 'Sacred Satsang video discourse published by Admin'),
      },
      source: 'studio',
    }));

    return [...studioVideos, ...slot32Items];
  }, [cloudItems, slot32Items]);

  const [activeVideo, setActiveVideo] = useState<SatsangVideo | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'bijak' | 'anurag' | 'amritvani' | 'yoga' | 'leela' | 'bookmarks'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [bookmarkedVideoIds, setBookmarkedVideoIds] = useState<string[]>(() => {
    try {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('sahebworld_video_bookmarks');
        return saved ? JSON.parse(saved) : [];
      }
    } catch {}
    return [];
  });

  const toggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    sacredHaptics.lightTap();
    setBookmarkedVideoIds((prev) => {
      const next = prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id];
      try {
        localStorage.setItem('sahebworld_video_bookmarks', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleCopyShare = (video: SatsangVideo, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const shareUrl = video.youtubeId
      ? `https://www.youtube.com/watch?v=${video.youtubeId}`
      : video.mediaUrl || '';
    const summaryText = video.isTextSummary
      ? `\n${video.summaryLines?.join('\n') || ''}\n${video.description[language] || video.description.hi}`
      : `\n${shareUrl}`;
    const text = `🌹 ।। सत्यनाम ।। 🌹\n\nपावन सत्संग: ${video.title[language] || video.title.hi}${summaryText}\n\n।। साहेब बंदगी साहेब ।। 🙏`;
    navigator.clipboard.writeText(text);
    setCopiedId(video.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleAdminPublishVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    setIsPublishing(true);
    setAdminStatusMsg(null);
    const res = await publishAdminSacredMedia({
      mediaType: 'video',
      title: videoTitle,
      category: videoCategory,
      speakerOrArtist: videoSpeaker,
      duration: videoDuration,
      description: videoDescription,
      mediaUrl: videoUrlOrYt,
      file: videoFile,
    });
    setIsPublishing(false);
    if (res.success) {
      setAdminStatusMsg('✓ पावन सत्संग वीडियो सफलतापूर्वक प्रकाशित हो गया!');
      setVideoTitle('');
      setVideoUrlOrYt('');
      setVideoDescription('');
      setVideoFile(null);
      setShowAddForm(false);
      setTimeout(() => setAdminStatusMsg(null), 4000);
    } else {
      setAdminStatusMsg(`✗ ${res.error}`);
    }
  };

  const handleAdminDeleteVideo = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!isAdmin) return;
    const res = await deleteAdminSacredMedia(id);
    if (res.success) {
      if (activeVideo?.id === id) setActiveVideo(null);
      setAdminStatusMsg('✓ वीडियो हटाया गया।');
      setTimeout(() => setAdminStatusMsg(null), 3000);
    } else {
      setAdminStatusMsg(`✗ ${res.error}`);
    }
  };

  const filteredVideos = videosList.filter((v) => {
    if (selectedCategory === 'bookmarks') {
      if (!bookmarkedVideoIds.includes(v.id)) return false;
    } else if (selectedCategory !== 'all' && v.category !== selectedCategory) {
      return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const title = (v.title[language] || v.title.hi).toLowerCase();
      const desc = (v.description[language] || v.description.hi).toLowerCase();
      const speaker = v.speaker.toLowerCase();
      return title.includes(q) || desc.includes(q) || speaker.includes(q);
    }
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 px-1 sm:px-0">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black font-serif flex items-center gap-2" style={{ color: theme.sacredMaroon }}>
            <Tv className="w-6 h-6 text-amber-600 shrink-0" />
            <span>
              {isHi
                ? 'पावन सत्संग वीडियो संग्रह'
                : isPb
                ? 'ਪਾਵਨ ਸਤਿਸੰਗ ਵੀਡੀਓ ਸੰਗ੍ਰਹਿ'
                : 'Satsang Video Discourses'}
            </span>
          </h2>
          <p className="text-xs opacity-75" style={{ color: theme.textSecondary }}>
            {isHi
              ? 'सतगुरु कबीर साहेब के प्रामाणिक उपदेश, अनुराग सागर, बीजक, अमृतवाणी एवं सूरत-शब्द योग'
              : isPb
              ? 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੇ ਪਾਵਨ ਪ੍ਰਵਚਨ, ਅਨੁਰਾਗ ਸਾਗਰ, ਬੀਜਕ ਤੇ ਅੰਮ੍ਰਿਤਬਾਣੀ'
              : 'Authentic Satsang video discourses and written summaries on Satguru Kabir Saheb’s teachings'}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {isAdmin && (
            <button
              type="button"
              onClick={() => setShowAddForm((p) => !p)}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer transition"
            >
              <Plus className="w-4 h-4" />
              <span>{isHi ? 'नया वीडियो जोड़ें (Admin)' : isPb ? 'ਨਵਾਂ ਵੀਡੀਓ ਜੋੜੋ' : 'Add Video'}</span>
            </button>
          )}
        </div>
      </div>

      {adminStatusMsg && (
        <div
          className="p-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 text-xs font-bold text-center"
          style={{ color: theme.textPrimary }}
        >
          {adminStatusMsg}
        </div>
      )}

      {/* Admin-Only Video Upload Drawer */}
      {isAdmin && showAddForm && (
        <form
          onSubmit={handleAdminPublishVideo}
          className="p-5 rounded-3xl border-2 border-emerald-500/40 space-y-3.5 shadow-lg"
          style={{ backgroundColor: theme.cardBg }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-black font-serif" style={{ color: theme.sacredMaroon }}>
                नया सत्संग वीडियो जोड़ें / अपलोड करें (Admin Only)
              </h3>
            </div>
            <button type="button" onClick={() => setShowAddForm(false)} className="p-1.5 rounded-lg hover:bg-black/10 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={videoTitle}
              onChange={(e) => setVideoTitle(e.target.value)}
              placeholder="सत्संग वीडियो का शीर्षक"
              className="w-full px-3 py-2 rounded-xl border text-xs font-bold outline-none"
              style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder, color: theme.textPrimary }}
            />
            <select
              value={videoCategory}
              onChange={(e) => setVideoCategory(e.target.value as SatsangVideo['category'])}
              className="w-full px-3 py-2 rounded-xl border text-xs font-bold outline-none"
              style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder, color: theme.textPrimary }}
            >
              <option value="anurag">अनुराग सागर (Anurag Sagar)</option>
              <option value="bijak">बीजक विचार (Bijak)</option>
              <option value="amritvani">अमृतवाणी (Amritvani)</option>
              <option value="yoga">सूरत-शब्द योग (Surat Shabad)</option>
              <option value="leela">जीवन लीला (Divine Leela)</option>
            </select>
            <input
              type="text"
              value={videoSpeaker}
              onChange={(e) => setVideoSpeaker(e.target.value)}
              placeholder="वक्ता / आश्रम नाम"
              className="w-full px-3 py-2 rounded-xl border text-xs outline-none"
              style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder, color: theme.textPrimary }}
            />
            <input
              type="text"
              value={videoDuration}
              onChange={(e) => setVideoDuration(e.target.value)}
              placeholder="अवधि (जैसे 15:20)"
              className="w-full px-3 py-2 rounded-xl border text-xs font-mono outline-none"
              style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder, color: theme.textPrimary }}
            />
          </div>

          <textarea
            rows={2}
            value={videoDescription}
            onChange={(e) => setVideoDescription(e.target.value)}
            placeholder="सत्संग का संक्षिप्त विवरण (वैकल्पिक)"
            className="w-full px-3 py-2 rounded-xl border text-xs outline-none"
            style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder, color: theme.textPrimary }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <div className="flex items-center gap-2">
              <Link2 className="w-4 h-4 text-amber-600 shrink-0" />
              <input
                type="text"
                value={videoUrlOrYt}
                onChange={(e) => setVideoUrlOrYt(e.target.value)}
                placeholder="YouTube लिंक / ID या HTTPS MP4 URL"
                className="w-full px-3 py-2 rounded-xl border text-xs outline-none"
                style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder, color: theme.textPrimary }}
              />
            </div>

            <label className="flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-amber-500/50 cursor-pointer text-xs font-bold hover:bg-amber-500/10">
              <Upload className="w-4 h-4 text-amber-600 shrink-0" />
              <span className="truncate">{videoFile ? videoFile.name : 'या MP4/WebM वीडियो फ़ाइल चुनें'}</span>
              <input
                type="file"
                accept="video/mp4,video/webm,video/*"
                className="hidden"
                onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={isPublishing || (!videoFile && !videoUrlOrYt.trim())}
            className="w-full min-h-[44px] py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md disabled:opacity-50 cursor-pointer transition"
          >
            {isPublishing ? 'अपलोड हो रहा है...' : '☁️ सभी भक्तों के लिए वीडियो प्रकाशित करें'}
          </button>
        </form>
      )}

      {/* Search & Categories */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isHi
                ? 'सत्संग खोजें (उदा. अनुराग सागर, बीजक, अमृतवाणी)...'
                : isPb
                ? 'ਸਤਿਸੰਗ ਖੋਜੋ...'
                : 'Search satsang videos...'
            }
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none shadow-xs"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder, color: theme.textPrimary }}
          />
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {[
            { id: 'all', label: isHi ? 'सभी सत्संग' : isPb ? 'ਸਾਰੇ ਸਤਿਸੰਗ' : 'All Discourses' },
            {
              id: 'bookmarks',
              label: `⭐ ${isHi ? 'बुकमार्क' : isPb ? 'ਬੁੱਕਮਾਰਕ' : 'Bookmarks'} (${bookmarkedVideoIds.length})`,
            },
            { id: 'anurag', label: isHi ? 'अनुराग सागर' : isPb ? 'ਅਨੁਰਾਗ ਸਾਗਰ' : 'Anurag Sagar' },
            { id: 'bijak', label: isHi ? 'बीजक विचार' : isPb ? 'ਬੀਜਕ ਵਿਚਾਰ' : 'Bijak' },
            { id: 'amritvani', label: isHi ? 'अमृतवाणी' : isPb ? 'ਅੰਮ੍ਰਿਤਬਾਣੀ' : 'Amritvani' },
            { id: 'yoga', label: isHi ? 'सूरत-शब्द योग' : isPb ? 'ਸੁਰਤ-ਸ਼ਬਦ ਯੋਗ' : 'Surat Shabad' },
            { id: 'leela', label: isHi ? 'जीवन लीला' : isPb ? 'ਜੀਵਨ ਲੀਲਾ' : 'Divine Leelas' },
          ].map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id as typeof selectedCategory)}
                style={{
                  backgroundColor: isSelected ? theme.buttonPrimaryBg : theme.cardBg,
                  color: isSelected ? theme.buttonPrimaryText : theme.textPrimary,
                  borderColor: isSelected ? theme.buttonPrimaryBg : theme.cardBorder,
                }}
                className="px-3.5 py-1.5 rounded-full border text-xs font-bold whitespace-nowrap cursor-pointer transition shadow-2xs backdrop-blur-md"
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Embedded Theater Player OR Written Satsang Pravachan Reader Modal */}
      {activeVideo && (
        <div
          className="saheb-modal-backdrop z-[120] bg-black/85 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="saheb-modal-dialog border shadow-2xl backdrop-blur-xl"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.accentGold }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b shrink-0" style={{ borderColor: theme.cardBorder }}>
              <div className="flex items-center gap-2 truncate pr-2">
                {activeVideo.isTextSummary ? (
                  <BookOpen className="w-5 h-5 text-amber-600 shrink-0" />
                ) : (
                  <Video className="w-5 h-5 text-amber-600 shrink-0" />
                )}
                <h4 className="font-bold text-sm sm:text-base font-serif truncate" style={{ color: theme.textPrimary }}>
                  {activeVideo.title[language] || activeVideo.title.hi}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="p-1.5 rounded-full border border-black/10 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="saheb-modal-body !p-0">
              {activeVideo.isTextSummary ? (
                <div className="p-5 sm:p-6 space-y-4 font-serif">
                  <div className="text-center text-xs font-black tracking-wide" style={{ color: theme.sacredMaroon }}>
                    🌹 ।। सत्यनाम ।। 🌹
                  </div>

                  {activeVideo.summaryLines && activeVideo.summaryLines.length > 0 && (
                    <div
                      className="p-4 rounded-2xl border space-y-1.5 text-center"
                      style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder }}
                    >
                      {activeVideo.summaryLines.map((line, i) => (
                        <p key={i} className="text-sm sm:text-base font-bold leading-relaxed" style={{ color: theme.sacredMaroon }}>
                          {line}
                        </p>
                      ))}
                    </div>
                  )}

                  <div className="space-y-2">
                    <span className="font-mono text-xs text-amber-700 dark:text-amber-300 font-bold block">
                      {activeVideo.duration} • {activeVideo.speaker}
                    </span>
                    <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: theme.textPrimary }}>
                      {activeVideo.description[language] || activeVideo.description.hi}
                    </p>
                  </div>

                  <div className="text-center text-xs font-black pt-2" style={{ color: theme.sacredMaroon }}>
                    ।। साहेब बंदगी साहेब ।। 🙏
                  </div>
                </div>
              ) : (
                <>
                  <div className="relative aspect-video w-full bg-black">
                    {!activeVideo.youtubeId ? (
                      <video
                        src={activeVideo.mediaUrl}
                        controls
                        autoPlay
                        playsInline
                        className="w-full h-full object-contain bg-black"
                      />
                    ) : isOnline ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                        title={activeVideo.title[language] || activeVideo.title.hi}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center text-amber-100 font-serif space-y-2">
                        <Tv className="w-10 h-10 text-amber-400" />
                        <p className="text-sm sm:text-base font-bold">
                          {isPb
                            ? 'ਵੀਡੀਓ ਸਤਿਸੰਗ ਲਈ ਇੰਟਰਨੈੱਟ ਲੋੜੀਂਦਾ ਹੈ'
                            : isHi
                            ? 'वीडियो सत्संग चलाने के लिए इंटरनेट आवश्यक है'
                            : 'Internet connection is required to stream YouTube videos'}
                        </p>
                        <p className="text-xs text-amber-200/80 max-w-md">
                          {isPb
                            ? 'ਨਿਤਨੇਮ ਗੁਟਕਾ, ਸਤਯਨਾਮ ਧੁਨ, ਸਾਖੀਆਂ ਅਤੇ ਬਾਕੀ ਗ੍ਰੰਥ ਔਫਲਾਈਨ ਪੂਰੀ ਤਰ੍ਹਾਂ ਉਪਲਬਧ ਹਨ।'
                            : isHi
                            ? 'नितनेम गुटका साहेब, सत्यनाम धुन, साखियाँ एवं अन्य समस्त ग्रंथ बिना इंटरनेट पूर्णतः उपलब्ध हैं।'
                            : 'Nitnem Gutka, Satyanaam Dhun, Sakhis, and all scriptures remain fully usable offline.'}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-4 space-y-2">
                    <span className="font-mono text-xs text-amber-700 dark:text-amber-300 font-bold block">
                      {activeVideo.duration} • {activeVideo.speaker}
                    </span>
                    <p className="text-xs leading-relaxed opacity-85 font-serif" style={{ color: theme.textSecondary }}>
                      {activeVideo.description[language] || activeVideo.description.hi}
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="px-4 py-3 border-t flex items-center justify-between gap-2 shrink-0" style={{ borderColor: theme.cardBorder }}>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleBookmark(activeVideo.id)}
                  className="px-3 py-2 rounded-xl border flex items-center gap-1.5 cursor-pointer hover:bg-amber-500/10 text-xs font-bold"
                  style={{ borderColor: theme.cardBorder }}
                >
                  {bookmarkedVideoIds.includes(activeVideo.id) ? (
                    <BookmarkCheck className="w-4 h-4 text-amber-600" />
                  ) : (
                    <Bookmark className="w-4 h-4 opacity-50" />
                  )}
                  <span>
                    {bookmarkedVideoIds.includes(activeVideo.id)
                      ? isHi
                        ? 'सहेजा गया'
                        : isPb
                        ? 'ਸੰਭਾਲਿਆ'
                        : 'Saved'
                      : isHi
                      ? 'बुकमार्क'
                      : isPb
                      ? 'ਬੁੱਕਮਾਰਕ'
                      : 'Bookmark'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyShare(activeVideo)}
                  className="px-3 py-2 rounded-xl border flex items-center gap-1.5 cursor-pointer hover:bg-amber-500/10 text-xs font-bold"
                  style={{ borderColor: theme.cardBorder }}
                >
                  {copiedId === activeVideo.id ? <Check className="w-4 h-4 text-green-600" /> : <Share2 className="w-4 h-4 opacity-50" />}
                  <span>
                    {copiedId === activeVideo.id
                      ? isHi
                        ? 'कॉपी हुआ'
                        : isPb
                        ? 'ਕਾਪੀ ਹੋਇਆ'
                        : 'Copied'
                      : isHi
                      ? 'साझा करें'
                      : isPb
                      ? 'ਸਾਂਝਾ ਕਰੋ'
                      : 'Share'}
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition cursor-pointer"
              >
                {isHi ? 'बंद करें' : isPb ? 'ਬੰਦ ਕਰੋ' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Videos & Summaries Grid / Clean Offline Empty State */}
      {filteredVideos.length === 0 ? (
        <div
          style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder }}
          className="p-8 sm:p-12 text-center rounded-3xl border-2 space-y-3 shadow-xs"
        >
          <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600">
            <Tv className="w-8 h-8 opacity-50" />
          </div>
          <h3 className="font-serif font-bold text-base sm:text-lg" style={{ color: theme.sacredMaroon }}>
            {isHi ? 'पावन सत्संग वीडियो संग्रह' : isPb ? 'ਪਾਵਨ ਸਤਿਸੰਗ ਵੀਡੀਓ ਸੰਗ੍ਰਹਿ' : 'Satsang Video Discourses'}
          </h3>
          <p className="text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-serif" style={{ color: theme.textSecondary }}>
            {selectedCategory === 'bookmarks'
              ? isHi
                ? 'अभी कोई सत्संग बुकमार्क नहीं किया गया है। किसी भी सत्संग कार्ड पर ⭐ बुकमार्क बटन दबाकर उसे यहाँ सहेजें।'
                : isPb
                ? 'ਹਾਲੇ ਕੋਈ ਸਤਿਸੰਗ ਬੁੱਕਮਾਰਕ ਨਹੀਂ ਕੀਤਾ ਗਿਆ ਹੈ।'
                : 'No Satsang discourses have been bookmarked yet.'
              : isHi
              ? '🪷 १००% ऑफ़लाइन मोड सक्रिय है। एडमिन पैनल (Slot #32) से पावन सत्संग वीडियो या प्रवचन-सार जुड़ते ही वे यहाँ उपलब्ध होंगे।'
              : isPb
              ? '🪷 ੧੦੦% ਔਫਲਾਈਨ ਮੋਡ ਸਰਗਰਮ ਹੈ। ਐਡਮਿਨ ਪੈਨਲ (Slot #32) ਤੋਂ ਪਾਵਨ ਸਤਿਸੰਗ ਵੀਡੀਓ ਜਾਂ ਪ੍ਰਵਚਨ-ਸਾਰ ਜੁੜਦਿਆਂ ਹੀ ਉਹ ਇੱਥੇ ਉਪਲਬਧ ਹੋਣਗੇ।'
              : '🪷 100% Offline Mode is active. Sacred Satsang videos or discourse summaries added via the Admin Panel (Slot #32) will appear here.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredVideos.map((video) => {
            const isBookmarked = bookmarkedVideoIds.includes(video.id);
            const thumb = video.youtubeId
              ? `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`
              : undefined;
            return (
              <motion.div
                key={video.id}
                whileHover={{ scale: 1.01 }}
                onClick={() => setActiveVideo(video)}
                className="p-4 rounded-3xl border space-y-3 cursor-pointer transition shadow-sm hover:shadow-md flex flex-col justify-between"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder }}
              >
                <div className="space-y-2.5">
                  {/* Video Preview or Written Satsang Summary Card */}
                  {video.isTextSummary ? (
                    <div
                      className="aspect-video w-full rounded-2xl border p-4 flex flex-col justify-between relative overflow-hidden"
                      style={{ backgroundColor: theme.bgSecondary, borderColor: theme.cardBorder }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded-md bg-amber-600 text-white text-[10px] font-bold flex items-center gap-1">
                          <FileText className="w-3 h-3" /> {isHi ? 'प्रवचन-सार' : isPb ? 'ਪ੍ਰਵਚਨ-ਸਾਰ' : 'Summary'}
                        </span>
                        <span className="text-[10px] font-mono font-bold opacity-70">{video.duration}</span>
                      </div>
                      <p className="text-xs sm:text-sm font-serif font-bold line-clamp-3 leading-relaxed text-center" style={{ color: theme.sacredMaroon }}>
                        {video.summaryLines?.[0] || video.description[language] || video.description.hi}
                      </p>
                      <div className="text-[10px] text-center font-bold opacity-70" style={{ color: theme.textSecondary }}>
                        {isHi ? 'पढ़ने के लिए स्पर्श करें →' : isPb ? 'ਪੜ੍ਹਨ ਲਈ ਛੂਹੋ →' : 'Tap to read →'}
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-video w-full rounded-2xl bg-amber-950/80 relative overflow-hidden flex items-center justify-center group shadow-inner">
                      {thumb && (
                        <div
                          className="absolute inset-0 bg-cover bg-center opacity-70 group-hover:scale-105 transition-transform duration-500"
                          style={{ backgroundImage: `url('${thumb}')` }}
                        />
                      )}
                      <div className="w-12 h-12 rounded-full bg-amber-500/90 text-stone-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform relative z-10">
                        <Play className="w-6 h-6 ml-0.5" />
                      </div>
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-emerald-700/85 text-white text-[10px] font-bold flex items-center gap-1">
                        <Cloud className="w-3 h-3" /> {video.youtubeId ? 'YouTube' : 'MP4'}
                      </div>
                      <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/75 text-white font-mono text-[10px] font-bold">
                        {video.duration}
                      </div>
                    </div>
                  )}

                  <div>
                    <h3 className="font-bold text-sm sm:text-base font-serif line-clamp-2 leading-snug" style={{ color: theme.textPrimary }}>
                      {video.title[language] || video.title.hi}
                    </h3>
                    <p className="text-xs opacity-75 line-clamp-2 mt-1" style={{ color: theme.textSecondary }}>
                      {video.description[language] || video.description.hi}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t text-[11px]" style={{ borderColor: theme.cardBorder }}>
                  <span className="opacity-60 font-medium truncate pr-2">{video.speaker}</span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => toggleBookmark(video.id, e)}
                      className="p-1.5 rounded-lg border border-black/5 hover:bg-black/5 cursor-pointer"
                      title={isBookmarked ? 'बुकमार्क हटाएँ' : 'बुकमार्क करें'}
                    >
                      {isBookmarked ? <BookmarkCheck className="w-3.5 h-3.5 text-amber-600" /> : <Bookmark className="w-3.5 h-3.5 opacity-50" />}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleCopyShare(video, e)}
                      className="p-1.5 rounded-lg border border-black/5 hover:bg-black/5 cursor-pointer"
                      title="Share"
                    >
                      <Share2 className="w-3.5 h-3.5 opacity-50" />
                    </button>
                    {isAdmin && video.source === 'studio' && (
                      <button
                        type="button"
                        onClick={(e) => handleAdminDeleteVideo(e, video.id)}
                        className="p-1.5 rounded-lg border border-red-500/20 text-red-600 hover:bg-red-500/10 cursor-pointer"
                        title="एडमिन: वीडियो हटाएँ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

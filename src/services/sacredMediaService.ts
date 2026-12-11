import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, auth, storage, handleFirestoreError, OperationType } from '../lib/firebase';
import { isAdminAuthenticated, isAuthorizedAdminEmail } from './adminAuth';
import { compressDarshanImage } from './customPortraitStore';
import { sanitizeSacredText } from '../utils/textSanitizer';
import { optimizeCloudinaryImageUrl } from '../utils/cloudinaryOptimizer';
import { pinAudioBlobForOffline, pinAudioForOffline } from './offlineAudioCache';

function normalizeMediaCommentary(text: string): string {
  return sanitizeSacredText(text)
    .replace(/सद्गुरु/g, 'सतगुरु')
    .replace(/सतगुरू/g, 'सतगुरु')
    .replace(/सत्य\s*नाम/g, 'सत्यनाम')
    .replace(/साहिब/g, 'साहेब')
    .replace(/साहब/g, 'साहेब');
}

export type SacredMediaType = 'audio' | 'video' | 'image';

export interface SacredMediaItem {
  id: string;
  mediaType: SacredMediaType;
  title: string;
  description?: string;
  category?: string;
  tags?: string[];
  speakerOrArtist?: string;
  duration?: string;
  mediaUrl: string;
  youtubeId?: string;
  createdAt: string;
  updatedAt: string;
  updatedBy: string;
}

const SACRED_MEDIA_COLLECTION = 'sacred_media';
const LOCAL_CACHE_KEY = 'sahebworld_sacred_media_cache_v1';
const MAX_DIRECT_DATA_URL_LENGTH = 700_000;

type MediaListener = (items: SacredMediaItem[]) => void;
const listeners = new Set<MediaListener>();

let cachedItems: SacredMediaItem[] = readLocalCache();
let cloudListenerInitialized = false;

function readLocalCache(): SacredMediaItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LOCAL_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalCache(items: SacredMediaItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    // Only cache metadata + compact URLs (avoid blowing 5MB localStorage quota with giant base64 audio)
    const compact = items.slice(0, 60);
    localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(compact));
  } catch {
    // Graceful noop if storage quota tight
  }
}

function notifyAll(next: SacredMediaItem[]): void {
  cachedItems = next;
  writeLocalCache(next);
  listeners.forEach((l) => l(next));
}

function parseTimestamp(val: unknown): string {
  if (typeof val === 'string') return val;
  if (val && typeof (val as { toDate?: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  return new Date().toISOString();
}

function initCloudSubscription(): void {
  if (cloudListenerInitialized || typeof window === 'undefined') return;
  cloudListenerInitialized = true;

  try {
    const q = query(collection(db, SACRED_MEDIA_COLLECTION), orderBy('createdAt', 'desc'), limit(100));
    onSnapshot(
      q,
      (snapshot) => {
        const items: SacredMediaItem[] = snapshot.docs.map((d) => {
          const data = d.data() as Record<string, unknown>;
          const tags = Array.isArray(data.tags)
            ? data.tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean)
            : undefined;
          return {
            id: d.id,
            mediaType: (data.mediaType as SacredMediaType) || 'audio',
            title: String(data.title || 'पावन सामग्री'),
            description: data.description ? String(data.description) : '',
            category: data.category ? String(data.category) : '',
            ...(tags && tags.length > 0 ? { tags } : {}),
            speakerOrArtist: data.speakerOrArtist ? String(data.speakerOrArtist) : '',
            duration: data.duration ? String(data.duration) : '',
            mediaUrl: String(data.mediaUrl || ''),
            youtubeId: data.youtubeId ? String(data.youtubeId) : '',
            createdAt: parseTimestamp(data.createdAt),
            updatedAt: parseTimestamp(data.updatedAt),
            updatedBy: String(data.updatedBy || ''),
          };
        });
        notifyAll(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, SACRED_MEDIA_COLLECTION);
      }
    );
  } catch {
    // Non-fatal fallback to local cache
  }
}

export function getSacredMediaCache(): SacredMediaItem[] {
  return cachedItems;
}

export function subscribeToSacredMedia(listener: MediaListener): () => void {
  initCloudSubscription();
  listeners.add(listener);
  listener(cachedItems);
  return () => {
    listeners.delete(listener);
  };
}

export function restoreSacredMediaCacheFromBackup(items: SacredMediaItem[]): number {
  if (!Array.isArray(items) || items.length === 0) return 0;
  const byId = new Map<string, SacredMediaItem>();
  for (const existing of cachedItems) {
    if (existing && existing.id) {
      byId.set(existing.id, existing);
    }
  }
  let addedOrUpdated = 0;
  for (const item of items) {
    if (!item || typeof item !== 'object' || !item.id || !item.mediaUrl) continue;
    byId.set(item.id, item);
    addedOrUpdated++;
  }
  if (addedOrUpdated > 0) {
    notifyAll(Array.from(byId.values()));
  }
  return addedOrUpdated;
}

export function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '').split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    const vParam = url.searchParams.get('v');
    if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;
    const parts = url.pathname.split('/');
    const embedIdx = parts.findIndex((p) => p === 'embed' || p === 'shorts' || p === 'live');
    if (embedIdx >= 0 && parts[embedIdx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[embedIdx + 1])) {
      return parts[embedIdx + 1];
    }
  } catch {
    return null;
  }
  return null;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error('File read failed'));
    reader.readAsDataURL(file);
  });
}

function isFirebaseAdminReady(): boolean {
  const user = auth?.currentUser;
  return !!(user?.email && user.emailVerified && isAuthorizedAdminEmail(user.email));
}

export interface MediaPublishInput {
  mediaType: SacredMediaType;
  title: string;
  description?: string;
  category?: string;
  tags?: string[];
  speakerOrArtist?: string;
  duration?: string;
  mediaUrl?: string;
  file?: File | null;
}

export interface MediaPublishResult {
  success: boolean;
  item?: SacredMediaItem;
  error?: string;
}

export async function publishAdminSacredMedia(input: MediaPublishInput): Promise<MediaPublishResult> {
  if (!isAdminAuthenticated()) {
    return {
      success: false,
      error: 'केवल अधिकृत एडमिन ही ऑडियो, वीडियो या चित्र अपलोड कर सकते हैं।',
    };
  }

  const cleanTitle = normalizeMediaCommentary(input.title.trim()).slice(0, 200);
  if (!cleanTitle) {
    return { success: false, error: 'कृपया शीर्षक (Title) अवश्य दर्ज करें।' };
  }

  const cleanDescription = input.description?.trim() ? normalizeMediaCommentary(input.description.trim()).slice(0, 2000) : '';
  const cleanArtist = input.speakerOrArtist?.trim() ? normalizeMediaCommentary(input.speakerOrArtist.trim()).slice(0, 120) : '';

  let finalUrl = (input.mediaUrl || '').trim();
  if (input.mediaType === 'image' && finalUrl) {
    finalUrl = optimizeCloudinaryImageUrl(finalUrl);
  }
  let youtubeId = '';
  const mediaId = `sm_${input.mediaType}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

  if (input.mediaType === 'video' && finalUrl && !input.file) {
    const yt = extractYouTubeId(finalUrl);
    if (yt) {
      youtubeId = yt;
      finalUrl = `https://www.youtube.com/watch?v=${yt}`;
    }
  }

  if (input.file) {
    const file = input.file;
    try {
      if (input.mediaType === 'image') {
        finalUrl = await compressDarshanImage(file);
      } else {
        // Upload audio/video to Firebase Storage first; cache local Blob offline as fallback or companion
        const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const storagePath = `sacred_media/${input.mediaType}/${Date.now()}_${safeFileName}`;
        try {
          if (!isFirebaseAdminReady()) {
            throw new Error('Offline / PIN Admin mode');
          }
          const storageRef = ref(storage, storagePath);
          const snap = await uploadBytes(storageRef, file, { contentType: file.type || undefined });
          finalUrl = await getDownloadURL(snap.ref);
        } catch (storageErr) {
          if (file.size <= 450_000) {
            const dataUrl = await readFileAsDataUrl(file);
            if (dataUrl.length <= MAX_DIRECT_DATA_URL_LENGTH && /^data:(audio|video|image)\//.test(dataUrl)) {
              finalUrl = dataUrl;
            } else if (input.mediaType === 'audio') {
              await pinAudioBlobForOffline(
                {
                  id: mediaId,
                  title: cleanTitle,
                  artist: cleanArtist || 'सतगुरु कबीर साहेब आश्रम',
                  category: input.category || 'satsang',
                  duration: input.duration || '05:00',
                },
                file
              );
              finalUrl = `offline-blob://${mediaId}`;
            } else {
              throw storageErr;
            }
          } else if (input.mediaType === 'audio') {
            await pinAudioBlobForOffline(
              {
                id: mediaId,
                title: cleanTitle,
                artist: cleanArtist || 'सतगुरु कबीर साहेब आश्रम',
                category: input.category || 'satsang',
                duration: input.duration || '05:00',
              },
              file
            );
            finalUrl = `offline-blob://${mediaId}`;
          } else {
            return {
              success: false,
              error:
                'बड़ी वीडियो फ़ाइल के लिए कृपया YouTube लिंक या HTTPS वीडियो URL दर्ज करें (या Firebase Storage सक्षम करें)।',
            };
          }
        }
      }
    } catch (err: any) {
      return { success: false, error: err?.message || 'फ़ाइल प्रोसेस करने में त्रुटि हुई।' };
    }
  }

  const isLocalOfflineBlob = finalUrl.startsWith('offline-blob://');
  if (!finalUrl || (!isLocalOfflineBlob && !/^(https:\/\/|data:(image|audio|video)\/)/.test(finalUrl)) || finalUrl.length > 750_000) {
    return {
      success: false,
      error: 'कृपया मान्य फ़ाइल या HTTPS / YouTube लिंक प्रदान करें।',
    };
  }

  // Always pre-pin audio file/dataUrl for instant offline playback
  if (input.mediaType === 'audio' && input.file && !isLocalOfflineBlob) {
    pinAudioBlobForOffline(
      {
        id: mediaId,
        title: cleanTitle,
        artist: cleanArtist || 'सतगुरु कबीर साहेब आश्रम',
        category: input.category || 'satsang',
        duration: input.duration || '05:00',
        mediaUrl: finalUrl,
      },
      input.file
    ).catch(() => {});
  } else if (input.mediaType === 'audio' && finalUrl.startsWith('https://')) {
    pinAudioForOffline({
      id: mediaId,
      title: cleanTitle,
      artist: cleanArtist || 'सतगुरु कबीर साहेब आश्रम',
      category: input.category || 'satsang',
      duration: input.duration || '05:00',
      mediaUrl: finalUrl,
    }).catch(() => {});
  }

  const cleanTags = Array.isArray(input.tags)
    ? input.tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean)
    : input.mediaType === 'image'
    ? ['darshan']
    : [];

  const adminEmail = auth?.currentUser?.email || 'admin@sahebworld.local';
  const nowIso = new Date().toISOString();
  const createdItem: SacredMediaItem = {
    id: mediaId,
    mediaType: input.mediaType,
    title: cleanTitle,
    description: cleanDescription,
    category: input.category?.trim() || '',
    ...(cleanTags.length > 0 ? { tags: cleanTags } : {}),
    speakerOrArtist: cleanArtist,
    duration: input.duration?.trim() || '',
    mediaUrl: finalUrl,
    youtubeId,
    createdAt: nowIso,
    updatedAt: nowIso,
    updatedBy: adminEmail,
  };

  // Update local cache immediately so Settings Media Studio & Slot #31 reflect it at once
  notifyAll([createdItem, ...cachedItems.filter((it) => it.id !== mediaId)]);

  if (!isLocalOfflineBlob && isFirebaseAdminReady()) {
    const payload: Record<string, unknown> = {
      mediaType: input.mediaType,
      title: cleanTitle,
      mediaUrl: finalUrl,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      updatedBy: adminEmail.slice(0, 128),
    };

    if (cleanDescription) payload.description = cleanDescription;
    if (input.category?.trim()) payload.category = input.category.trim().slice(0, 100);
    if (cleanTags.length > 0) payload.tags = cleanTags.slice(0, 12);
    if (cleanArtist) payload.speakerOrArtist = cleanArtist;
    if (input.duration?.trim()) payload.duration = input.duration.trim().slice(0, 32);
    if (youtubeId) payload.youtubeId = youtubeId.slice(0, 32);

    try {
      await setDoc(doc(db, SACRED_MEDIA_COLLECTION, mediaId), payload);
    } catch (error: any) {
      handleFirestoreError(error, OperationType.CREATE, `${SACRED_MEDIA_COLLECTION}/${mediaId}`);
    }
  }

  return { success: true, item: createdItem };
}

export async function deleteAdminSacredMedia(mediaId: string): Promise<{ success: boolean; error?: string }> {
  if (!isAdminAuthenticated() || !isFirebaseAdminReady()) {
    return {
      success: false,
      error: 'केवल अधिकृत एडमिन ही सामग्री हटा सकते हैं।',
    };
  }
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(mediaId)) {
    return { success: false, error: 'Invalid media ID.' };
  }
  try {
    await deleteDoc(doc(db, SACRED_MEDIA_COLLECTION, mediaId));
    return { success: true };
  } catch (error: any) {
    handleFirestoreError(error, OperationType.DELETE, `${SACRED_MEDIA_COLLECTION}/${mediaId}`);
    return { success: false, error: error?.message || 'हटाने में त्रुटि हुई।' };
  }
}

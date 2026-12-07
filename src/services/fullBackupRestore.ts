import {
  ADMIN_GRANTH_SLOTS,
  AdminGranthSlotId,
  getNitnemCompositeKey,
  inferNitnemScopeForEntry,
  injectSlotJson,
  migrateNitnemSlotRawJson,
  normalizeNitnemTitleLoose,
  sortItemsAscending,
  syncAdminSlotsMemoryFromMasterStore,
} from './adminSlotInjectorStore';
import {
  DarshanPortraitState,
  getCustomDarshanState,
  readDarshanPortraitFromIdb,
  restoreDarshanPortraitFromBackup,
} from './customPortraitStore';
import {
  SacredMediaItem,
  getSacredMediaCache,
  restoreSacredMediaCacheFromBackup,
} from './sacredMediaService';
import {
  SAHEB_59_SLOTS,
  SAHEB_LEGACY_CONSOLIDATED_KEY,
  SAHEB_LEGACY_SLOT_PREFIX,
  SAHEB_LOCAL_STORAGE_KEY,
  SlotStorageRecord,
  batchRestoreSlotRecords,
  emitSlotUpdatedEvents,
  extractRawItemsFromJson,
  getAllSlotRecordsSnapshot,
  getSlotRecord,
  hydrateSahebMasterStore,
  resolveCanonicalSlotId,
  resolveSlotNumber,
  sanitizeRawPayloadTags,
} from '../utils/sahebDataStore';

const LEGACY_ADMIN_IDB_NAME = 'sahebworld_admin_injector_db';
const GALLERY_IDB_NAME = 'sahebworld_divya_gallery_db';
const GALLERY_IDB_STORE = 'gallery_images';
const GALLERY_LS_KEY = 'sahebworld_divya_gallery_v1';
const WALLPAPER_PHOTO_LS_KEY = 'sahebworld_custom_wallpaper_photo';
const LAST_READ_NITNEM_LS_KEY = 'sahebworld_last_read_nitnem';

export interface GalleryBackupItem {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  sacredSvgType?: 'lotus' | 'jyoti' | 'satyalok' | 'chouka';
  source: 'local' | 'cloud' | 'injected' | 'builtin';
  createdAt: number;
}

export interface SahebWorldFullBackupPayload {
  app: 'Saheb World';
  schemaVersion: 2;
  exportedAt: string;
  totalCanonicalSlots: number;
  slots: Record<string, SlotStorageRecord>;
  nitnem: {
    slotId: 'slot-1-nitnem';
    rawJson: string;
    overrides: Record<string, Record<string, unknown>>;
    deletedIds: string[];
    chapters: Record<string, unknown>[];
    lastRead: string | null;
  };
  images: {
    darshanPortrait: DarshanPortraitState | null;
    divyaGallery: GalleryBackupItem[];
    customWallpaperPhoto: string | null;
    sacredMediaImages: SacredMediaItem[];
  };
  localStorage: Record<string, string>;
}

export interface BackupStatsSummary {
  slotsCount: number;
  nitnemChaptersCount: number;
  imagesCount: number;
  localStorageKeysCount: number;
}

export interface RestoreBackupResult {
  ok: boolean;
  errorHi?: string;
  errorPb?: string;
  errorEn?: string;
  summary: {
    slotsRestored: number;
    nitnemChaptersRestored: number;
    imagesRestored: number;
    localStorageKeysRestored: number;
  };
  messageHi: string;
  messagePb: string;
  messageEn: string;
}

const REDUNDANT_LS_EXACT_KEYS = new Set([
  SAHEB_LOCAL_STORAGE_KEY,
  SAHEB_LEGACY_CONSOLIDATED_KEY,
  'sahebworld_custom_darshan_image',
  GALLERY_LS_KEY,
  WALLPAPER_PHOTO_LS_KEY,
]);

const ARRAY_MERGE_LS_KEYS = new Set([
  'sahebworld_diary_entries',
  'sahebworld_sacred_bookmarks',
  'sahebworld_custom_dhun_playlists',
  'saheb_leelas_read',
]);

function extractItemTitleText(item: Record<string, unknown>): string {
  const raw = item.title ?? item.question ?? item.name ?? item.heading ?? '';
  if (typeof raw === 'string') return raw.trim();
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const o = raw as Record<string, unknown>;
    return String(o.hi ?? o.hindi ?? o.pb ?? o.en ?? '').trim();
  }
  return '';
}

function extractItemFirstLine(item: Record<string, unknown>): string {
  if (Array.isArray(item.lines) && item.lines.length > 0) {
    return String(item.lines[0] ?? '').trim();
  }
  if (item.lines && typeof item.lines === 'object' && !Array.isArray(item.lines)) {
    const hi = (item.lines as Record<string, unknown>).hi;
    if (Array.isArray(hi) && hi.length > 0) return String(hi[0] ?? '').trim();
  }
  if (Array.isArray(item.moolDevanagari) && item.moolDevanagari.length > 0) {
    return String(item.moolDevanagari[0] ?? '').trim();
  }
  if (typeof item.content === 'string') {
    return item.content.split('\n')[0]?.trim() || '';
  }
  return '';
}

function normalizeLooseText(val: string): string {
  return String(val || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function deduplicateSlotRawItems(
  slotNumber: number,
  existingItems: Record<string, unknown>[],
  incomingItems: Record<string, unknown>[]
): Record<string, unknown>[] {
  const combined: Record<string, unknown>[] = [];
  const idIndexMap = new Map<string, number>();
  const semanticIndexMap = new Map<string, number>();

  const computeKeys = (item: Record<string, unknown>) => {
    const idKey =
      typeof item.id === 'string' && item.id.trim() ? `id:${item.id.trim()}` : '';
    const title = extractItemTitleText(item);
    let semanticKey = '';

    if (slotNumber === 1) {
      const scope = inferNitnemScopeForEntry(item);
      const looseTitle = normalizeNitnemTitleLoose(title);
      if (typeof item.compositeKey === 'string' && item.compositeKey.trim()) {
        semanticKey = `nitnem:${item.compositeKey.trim().toLowerCase()}`;
      } else if (looseTitle) {
        semanticKey = `nitnem:${getNitnemCompositeKey(scope, looseTitle).toLowerCase()}`;
      }
    } else if (slotNumber === 8) {
      const ch = Number(item.chapterNum || 1);
      const ang = Number(item.ang || 0);
      const normTitle = normalizeLooseText(title);
      if (normTitle) {
        semanticKey = `sggs:${ch}:${ang}:${normTitle}`;
      }
    } else {
      const sec = typeof item.sectionId === 'string' ? item.sectionId.trim().toLowerCase() : '';
      const normTitle = normalizeLooseText(title);
      const firstLine = normalizeLooseText(extractItemFirstLine(item));
      if (normTitle && !/^खंड\s+\d+$/.test(normTitle) && !/^प्रविष्टि\s+\d+$/.test(normTitle)) {
        semanticKey = `slot${slotNumber}:${sec}:${normTitle}:${firstLine.slice(0, 60)}`;
      }
    }

    return { idKey, semanticKey };
  };

  const upsert = (rawItem: Record<string, unknown>, preferIncoming: boolean) => {
    const item = { ...rawItem };
    const { idKey, semanticKey } = computeKeys(item);

    let matchIdx: number | undefined = undefined;
    if (idKey && idIndexMap.has(idKey)) {
      matchIdx = idIndexMap.get(idKey);
    } else if (semanticKey && semanticIndexMap.has(semanticKey)) {
      matchIdx = semanticIndexMap.get(semanticKey);
    }

    if (matchIdx !== undefined) {
      if (preferIncoming) {
        const prev = combined[matchIdx];
        combined[matchIdx] = {
          ...prev,
          ...item,
          id: item.id || prev.id,
        };
      }
      // Register both keys on the matched index
      const updated = combined[matchIdx];
      const nextKeys = computeKeys(updated);
      if (nextKeys.idKey) idIndexMap.set(nextKeys.idKey, matchIdx);
      if (nextKeys.semanticKey) semanticIndexMap.set(nextKeys.semanticKey, matchIdx);
    } else {
      const nextIdx = combined.length;
      combined.push(item);
      if (idKey) idIndexMap.set(idKey, nextIdx);
      if (semanticKey) semanticIndexMap.set(semanticKey, nextIdx);
    }
  };

  for (const item of existingItems) {
    if (item && typeof item === 'object') upsert(item, false);
  }
  for (const item of incomingItems) {
    if (item && typeof item === 'object') upsert(item, true);
  }

  return sortItemsAscending(combined);
}

async function readLegacyGranthSlotsStore(): Promise<Record<string, { rawJson: string; updatedAt: number; itemCount: number }>> {
  const result: Record<string, { rawJson: string; updatedAt: number; itemCount: number }> = {};
  if (typeof window === 'undefined' || !('indexedDB' in window)) return result;

  const db = await new Promise<IDBDatabase | null>((resolve) => {
    try {
      const req = window.indexedDB.open(LEGACY_ADMIN_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const database = req.result;
        if (!database.objectStoreNames.contains('granth_slots')) {
          database.createObjectStore('granth_slots');
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });

  if (!db) return result;
  try {
    if (db.objectStoreNames.contains('granth_slots')) {
      await new Promise<void>((resolve) => {
        const tx = db.transaction('granth_slots', 'readonly');
        const req = tx.objectStore('granth_slots').openCursor();
        req.onsuccess = () => {
          const cursor = req.result;
          if (cursor) {
            const key = String(cursor.key);
            const val = cursor.value as { rawJson?: string; updatedAt?: number; itemCount?: number } | undefined;
            if (val && typeof val.rawJson === 'string' && val.rawJson.trim()) {
              result[key] = {
                rawJson: val.rawJson,
                updatedAt: typeof val.updatedAt === 'number' ? val.updatedAt : Date.now(),
                itemCount: typeof val.itemCount === 'number' ? val.itemCount : 1,
              };
            }
            cursor.continue();
          } else {
            resolve();
          }
        };
        req.onerror = () => resolve();
      });
    }
  } catch {
  } finally {
    db.close();
  }
  return result;
}

function openGalleryDbSafe(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(GALLERY_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(GALLERY_IDB_STORE)) {
          db.createObjectStore(GALLERY_IDB_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function deduplicateGalleryItems(items: GalleryBackupItem[]): GalleryBackupItem[] {
  const seenIds = new Set<string>();
  const seenFingerprints = new Set<string>();
  const out: GalleryBackupItem[] = [];

  for (const it of items) {
    if (!it || typeof it !== 'object') continue;
    const id = String(it.id || '').trim();
    const imgKey = it.imageUrl ? `${normalizeLooseText(it.title)}::${it.imageUrl.slice(0, 120)}::${it.imageUrl.length}` : '';
    if (id && seenIds.has(id)) continue;
    if (imgKey && seenFingerprints.has(imgKey)) continue;
    if (id) seenIds.add(id);
    if (imgKey) seenFingerprints.add(imgKey);
    out.push({
      ...it,
      id: id || `gal-local-${it.createdAt || Date.now()}-${out.length + 1}`,
      title: String(it.title || 'पावन दर्शन चित्र'),
      source: it.source || 'local',
      createdAt: typeof it.createdAt === 'number' ? it.createdAt : Date.now(),
    });
  }

  return out.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
}

async function readAllGalleryImagesFromStorage(): Promise<GalleryBackupItem[]> {
  const collected: GalleryBackupItem[] = [];
  const db = await openGalleryDbSafe();
  if (db) {
    try {
      const rows = await new Promise<GalleryBackupItem[]>((resolve) => {
        const tx = db.transaction(GALLERY_IDB_STORE, 'readonly');
        const req = tx.objectStore(GALLERY_IDB_STORE).getAll();
        req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
        req.onerror = () => resolve([]);
      });
      collected.push(...rows);
    } catch {
    } finally {
      db.close();
    }
  }
  try {
    const raw = localStorage.getItem(GALLERY_LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        collected.push(...parsed);
      }
    }
  } catch {}
  return deduplicateGalleryItems(collected);
}

async function restoreGalleryImagesToStorage(incoming: GalleryBackupItem[]): Promise<number> {
  if (!Array.isArray(incoming) || incoming.length === 0) return 0;
  const existing = await readAllGalleryImagesFromStorage();
  // Incoming items override matching IDs while keeping unique existing ones
  const byId = new Map<string, GalleryBackupItem>();
  for (const item of existing) {
    if (item?.id) byId.set(item.id, item);
  }
  for (const item of incoming) {
    if (item && typeof item === 'object' && item.id) {
      byId.set(item.id, item);
    }
  }
  const merged = deduplicateGalleryItems([...Array.from(byId.values()), ...incoming]);

  const db = await openGalleryDbSafe();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(GALLERY_IDB_STORE, 'readwrite');
        const store = tx.objectStore(GALLERY_IDB_STORE);
        for (const item of merged) {
          store.put(item);
        }
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
    } finally {
      db.close();
    }
  }

  try {
    localStorage.setItem(GALLERY_LS_KEY, JSON.stringify(merged.slice(0, 60)));
  } catch {}

  return incoming.length;
}

export async function getBackupPreviewCounts(): Promise<BackupStatsSummary> {
  const snapshotRecords = getAllSlotRecordsSnapshot();
  const activeSlots = snapshotRecords.filter(
    (r) => Boolean(r.rawJson && r.rawJson.trim()) || Object.keys(r.overrides || {}).length > 0 || (r.deletedIds?.length || 0) > 0
  );
  const slot1 = getSlotRecord(1);
  const nitnemChaptersCount = slot1?.rawJson ? extractRawItemsFromJson(slot1.rawJson).length : 0;
  const galleryItems = await readAllGalleryImagesFromStorage();
  const darshanPortrait = getCustomDarshanState();
  const hasWallpaper = Boolean(typeof window !== 'undefined' && localStorage.getItem(WALLPAPER_PHOTO_LS_KEY));
  const sacredMediaImgs = getSacredMediaCache().filter((m) => m.mediaType === 'image');
  const imagesCount =
    galleryItems.length +
    (darshanPortrait?.imageData ? 1 : 0) +
    (hasWallpaper ? 1 : 0) +
    sacredMediaImgs.length;
  const localStorageKeysCount = typeof window !== 'undefined' ? window.localStorage.length : 0;

  return {
    slotsCount: activeSlots.length,
    nitnemChaptersCount,
    imagesCount,
    localStorageKeysCount,
  };
}

export async function buildFullSahebWorldBackup(): Promise<{
  payload: SahebWorldFullBackupPayload;
  stats: BackupStatsSummary;
}> {
  await hydrateSahebMasterStore();

  // Merge memory store + legacy granth_slots IDB so nothing is missed
  const slotsMap = new Map<number, SlotStorageRecord>();
  for (const rec of getAllSlotRecordsSnapshot()) {
    slotsMap.set(rec.slotNumber, rec);
  }

  const legacyGranthSlots = await readLegacyGranthSlotsStore();
  for (const [key, env] of Object.entries(legacyGranthSlots)) {
    const slotNum = resolveSlotNumber(key);
    if (!slotNum) continue;
    const slotId = SAHEB_59_SLOTS.find((s) => s.slotNumber === slotNum)?.slotId || `slot-${slotNum}`;
    const existing = slotsMap.get(slotNum);
    const incomingItems = extractRawItemsFromJson(env.rawJson);
    if (!existing) {
      slotsMap.set(slotNum, {
        slotNumber: slotNum,
        slotId,
        rawJson: env.rawJson,
        overrides: {},
        deletedIds: [],
        itemCount: incomingItems.length || env.itemCount || 1,
        updatedAt: env.updatedAt,
      });
    } else if (key.startsWith('slot-sggs-') && incomingItems.length > 0) {
      const chNum = Number(key.replace('slot-sggs-', ''));
      const tagged = incomingItems.map((it, idx) => ({
        ...it,
        id: it.id || `${key}-migrated-${idx + 1}`,
        ...(Number.isFinite(chNum) && chNum >= 1 && chNum <= 21 && !it.chapterNum ? { chapterNum: chNum } : {}),
      }));
      const mergedItems = deduplicateSlotRawItems(8, extractRawItemsFromJson(existing.rawJson), tagged);
      slotsMap.set(8, {
        ...existing,
        rawJson: JSON.stringify(mergedItems, null, 2),
        itemCount: mergedItems.length,
      });
    } else if (!existing.rawJson && env.rawJson) {
      slotsMap.set(slotNum, {
        ...existing,
        rawJson: env.rawJson,
        itemCount: incomingItems.length || env.itemCount || 1,
      });
    }
  }

  const exportedSlots: Record<string, SlotStorageRecord> = {};
  for (const slotMeta of SAHEB_59_SLOTS) {
    const rec = slotsMap.get(slotMeta.slotNumber);
    if (!rec) continue;
    const hasData =
      Boolean(rec.rawJson && rec.rawJson.trim()) ||
      Object.keys(rec.overrides || {}).length > 0 ||
      (rec.deletedIds && rec.deletedIds.length > 0);
    if (!hasData) continue;

    let cleanRaw = rec.rawJson || '';
    if (cleanRaw.trim()) {
      const items = extractRawItemsFromJson(cleanRaw);
      if (items.length > 0) {
        const deduped = deduplicateSlotRawItems(slotMeta.slotNumber, [], items);
        cleanRaw = JSON.stringify(deduped, null, 2);
      }
      if (slotMeta.slotNumber === 1) {
        const mig = migrateNitnemSlotRawJson(cleanRaw);
        if (mig.migrated) cleanRaw = mig.rawJson;
      }
    }

    exportedSlots[slotMeta.slotId] = {
      slotNumber: slotMeta.slotNumber,
      slotId: slotMeta.slotId,
      rawJson: cleanRaw,
      overrides: rec.overrides || {},
      deletedIds: Array.from(new Set(rec.deletedIds || [])),
      itemCount: cleanRaw.trim() ? extractRawItemsFromJson(cleanRaw).length || rec.itemCount || 1 : 0,
      updatedAt: rec.updatedAt || Date.now(),
    };
  }

  const slot1Export = exportedSlots['slot-1-nitnem'];
  const nitnemChapters = slot1Export?.rawJson ? extractRawItemsFromJson(slot1Export.rawJson) : [];

  // Uploaded images from IndexedDB & localStorage
  const idbPortrait = await readDarshanPortraitFromIdb();
  const memPortrait = getCustomDarshanState();
  const darshanPortrait =
    idbPortrait?.imageData
      ? idbPortrait
      : memPortrait?.imageData
      ? memPortrait
      : null;

  const divyaGallery = await readAllGalleryImagesFromStorage();
  const customWallpaperPhoto =
    typeof window !== 'undefined' ? localStorage.getItem(WALLPAPER_PHOTO_LS_KEY) : null;
  const sacredMediaImages = getSacredMediaCache().filter((item) => item.mediaType === 'image');

  // Collect all other localStorage entries cleanly
  const localStorageSnapshot: Record<string, string> = {};
  if (typeof window !== 'undefined') {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (!key) continue;
      if (REDUNDANT_LS_EXACT_KEYS.has(key) || key.startsWith(SAHEB_LEGACY_SLOT_PREFIX)) {
        continue;
      }
      const val = window.localStorage.getItem(key);
      if (val !== null) {
        localStorageSnapshot[key] = val;
      }
    }
  }

  const payload: SahebWorldFullBackupPayload = {
    app: 'Saheb World',
    schemaVersion: 2,
    exportedAt: new Date().toISOString(),
    totalCanonicalSlots: SAHEB_59_SLOTS.length,
    slots: exportedSlots,
    nitnem: {
      slotId: 'slot-1-nitnem',
      rawJson: slot1Export?.rawJson || '',
      overrides: slot1Export?.overrides || {},
      deletedIds: slot1Export?.deletedIds || [],
      chapters: nitnemChapters,
      lastRead:
        typeof window !== 'undefined' ? localStorage.getItem(LAST_READ_NITNEM_LS_KEY) : null,
    },
    images: {
      darshanPortrait,
      divyaGallery,
      customWallpaperPhoto,
      sacredMediaImages,
    },
    localStorage: localStorageSnapshot,
  };

  const imagesCount =
    divyaGallery.length +
    (darshanPortrait?.imageData ? 1 : 0) +
    (customWallpaperPhoto ? 1 : 0) +
    sacredMediaImages.length;

  return {
    payload,
    stats: {
      slotsCount: Object.keys(exportedSlots).length,
      nitnemChaptersCount: nitnemChapters.length,
      imagesCount,
      localStorageKeysCount: Object.keys(localStorageSnapshot).length,
    },
  };
}

export async function downloadFullSahebWorldBackup(): Promise<BackupStatsSummary> {
  const { payload, stats } = await buildFullSahebWorldBackup();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'saheb-world-backup.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return stats;
}

function mergeArrayLocalStorageValue(key: string, incomingRaw: string): string {
  try {
    const incomingArr = JSON.parse(incomingRaw);
    if (!Array.isArray(incomingArr)) return incomingRaw;
    const existingRaw = localStorage.getItem(key);
    const existingArr = existingRaw ? JSON.parse(existingRaw) : [];
    if (!Array.isArray(existingArr)) return JSON.stringify(incomingArr);

    const seen = new Set<string>();
    const merged: unknown[] = [];

    const addItem = (entry: unknown) => {
      if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
        const obj = entry as Record<string, unknown>;
        const id = typeof obj.id === 'string' && obj.id.trim() ? `id:${obj.id.trim()}` : `obj:${JSON.stringify(obj)}`;
        if (seen.has(id)) return;
        seen.add(id);
        merged.push(obj);
      } else {
        const keyStr = `prim:${String(entry)}`;
        if (seen.has(keyStr)) return;
        seen.add(keyStr);
        merged.push(entry);
      }
    };

    // Prefer incoming backup entries on ID collision, then keep unique existing entries
    for (const item of incomingArr) addItem(item);
    for (const item of existingArr) addItem(item);
    return JSON.stringify(merged);
  } catch {
    return incomingRaw;
  }
}

export async function restoreFullSahebWorldBackup(
  rawFileText: string,
  fallbackActiveSlotId?: AdminGranthSlotId
): Promise<RestoreBackupResult> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawFileText);
  } catch {
    return {
      ok: false,
      errorHi: 'बैकअप फ़ाइल अमान्य JSON है। कृपया सही .json फ़ाइल चुनें।',
      errorPb: 'ਬੈਕਅੱਪ ਫ਼ਾਈਲ ਅਵੈਧ JSON ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ .json ਫ਼ਾਈਲ ਚੁਣੋ।',
      errorEn: 'Invalid JSON backup file. Please choose a valid .json file.',
      summary: { slotsRestored: 0, nitnemChaptersRestored: 0, imagesRestored: 0, localStorageKeysRestored: 0 },
      messageHi: '',
      messagePb: '',
      messageEn: '',
    };
  }

  if (!parsed || typeof parsed !== 'object') {
    return {
      ok: false,
      errorHi: 'बैकअप फ़ाइल की संरचना मान्य नहीं है।',
      errorPb: 'ਬੈਕਅੱਪ ਫ਼ਾਈਲ ਦੀ ਬਣਤਰ ਸਹੀ ਨਹੀਂ ਹੈ।',
      errorEn: 'Backup file structure is invalid.',
      summary: { slotsRestored: 0, nitnemChaptersRestored: 0, imagesRestored: 0, localStorageKeysRestored: 0 },
      messageHi: '',
      messagePb: '',
      messageEn: '',
    };
  }

  await hydrateSahebMasterStore();

  const root = parsed as Record<string, unknown>;
  const isV2Backup =
    root.schemaVersion === 2 ||
    (root.app === 'Saheb World' && ('slots' in root || 'nitnem' in root || 'images' in root)) ||
    (Boolean(root.slots && typeof root.slots === 'object') && ('images' in root || 'localStorage' in root || 'nitnem' in root));

  const isLegacyV1UserBackup =
    !isV2Backup &&
    ('bookmarks' in root || 'diary' in root || 'malaCount' in root || 'lastRead' in root || 'settings' in root);

  const isLegacyMultiSlotBackup =
    !isV2Backup &&
    !isLegacyV1UserBackup &&
    !Array.isArray(root) &&
    Object.keys(root).some((k) => k.startsWith('slot-') || k === 'slot-mool-siddhant');

  let slotsRestored = 0;
  let nitnemChaptersRestored = 0;
  let imagesRestored = 0;
  let localStorageKeysRestored = 0;

  if (!isV2Backup && !isLegacyV1UserBackup && !isLegacyMultiSlotBackup && fallbackActiveSlotId) {
    // Single-slot JSON fallback
    const cleanRaw = sanitizeRawPayloadTags(rawFileText);
    const res = await injectSlotJson(fallbackActiveSlotId, cleanRaw);
    if (!res.ok) {
      return {
        ok: false,
        errorHi: res.errorHi || 'फ़ाइल लोड करने में त्रुटि हुई।',
        errorPb: res.errorEn || 'ਫ਼ਾਈਲ ਲੋਡ ਕਰਨ ਵਿੱਚ ਗਲਤੀ ਆਈ।',
        errorEn: res.errorEn || 'Failed to restore JSON into active slot.',
        summary: { slotsRestored: 0, nitnemChaptersRestored: 0, imagesRestored: 0, localStorageKeysRestored: 0 },
        messageHi: '',
        messagePb: '',
        messageEn: '',
      };
    }
    return {
      ok: true,
      summary: {
        slotsRestored: 1,
        nitnemChaptersRestored: fallbackActiveSlotId === 'slot-1-nitnem' ? res.itemCount || 0 : 0,
        imagesRestored: 0,
        localStorageKeysRestored: 0,
      },
      messageHi: `✓ डेटा सफलतापूर्वक स्लॉट में वापस आ गया (${res.itemCount || 1} प्रविष्टियाँ)!`,
      messagePb: `✓ ਡੇਟਾ ਸਫਲਤਾਪੂਰਵਕ ਰੀਸਟੋਰ ਹੋ ਗਿਆ (${res.itemCount || 1} ਇੰਦਰਾਜ਼)!`,
      messageEn: `✓ Data restored cleanly into active slot (${res.itemCount || 1} entries)!`,
    };
  }

  // ---------------------------------------------------------------------------
  // 1. Collect & Deduplicate Slots (including Nitnem chapters & SGGS mapping)
  // ---------------------------------------------------------------------------
  const incomingBySlotNum = new Map<
    number,
    {
      rawItems: Record<string, unknown>[];
      rawJsonFallback: string;
      overrides: Record<string, Record<string, unknown>>;
      deletedIds: string[];
      updatedAt: number;
    }
  >();

  const ensureSlotBucket = (slotNum: number) => {
    let bucket = incomingBySlotNum.get(slotNum);
    if (!bucket) {
      bucket = {
        rawItems: [],
        rawJsonFallback: '',
        overrides: {},
        deletedIds: [],
        updatedAt: Date.now(),
      };
      incomingBySlotNum.set(slotNum, bucket);
    }
    return bucket;
  };

  const ingestSlotEntry = (slotKey: string, val: unknown) => {
    const slotNum = resolveSlotNumber(slotKey);
    if (!slotNum) return;
    const bucket = ensureSlotBucket(slotNum);

    if (typeof val === 'string') {
      const clean = sanitizeRawPayloadTags(val);
      const items = extractRawItemsFromJson(clean);
      if (slotKey.startsWith('slot-sggs-')) {
        const chNum = Number(slotKey.replace('slot-sggs-', ''));
        items.forEach((it, idx) => {
          bucket.rawItems.push({
            ...it,
            id: it.id || `${slotKey}-restored-${idx + 1}`,
            ...(Number.isFinite(chNum) && chNum >= 1 && chNum <= 21 && !it.chapterNum ? { chapterNum: chNum } : {}),
          });
        });
      } else if (items.length > 0) {
        bucket.rawItems.push(...items);
      } else if (clean.trim()) {
        bucket.rawJsonFallback = clean;
      }
      return;
    }

    if (Array.isArray(val)) {
      const items = val.filter((x): x is Record<string, unknown> => Boolean(x && typeof x === 'object'));
      bucket.rawItems.push(...items);
      return;
    }

    if (val && typeof val === 'object') {
      const obj = val as Record<string, unknown>;
      if (typeof obj.rawJson === 'string' && obj.rawJson.trim()) {
        const clean = sanitizeRawPayloadTags(obj.rawJson);
        const items = extractRawItemsFromJson(clean);
        if (slotKey.startsWith('slot-sggs-')) {
          const chNum = Number(slotKey.replace('slot-sggs-', ''));
          items.forEach((it, idx) => {
            bucket.rawItems.push({
              ...it,
              id: it.id || `${slotKey}-restored-${idx + 1}`,
              ...(Number.isFinite(chNum) && chNum >= 1 && chNum <= 21 && !it.chapterNum ? { chapterNum: chNum } : {}),
            });
          });
        } else if (items.length > 0) {
          bucket.rawItems.push(...items);
        } else {
          bucket.rawJsonFallback = clean;
        }
      } else {
        const directItems = extractRawItemsFromJson(JSON.stringify(obj));
        if (directItems.length > 0 && !('slotNumber' in obj) && !('overrides' in obj) && !('deletedIds' in obj)) {
          bucket.rawItems.push(...directItems);
        }
      }
      if (obj.overrides && typeof obj.overrides === 'object' && !Array.isArray(obj.overrides)) {
        Object.assign(bucket.overrides, obj.overrides as Record<string, Record<string, unknown>>);
      }
      if (Array.isArray(obj.deletedIds)) {
        bucket.deletedIds.push(...obj.deletedIds.map(String));
      }
      if (typeof obj.updatedAt === 'number' && obj.updatedAt > 0) {
        bucket.updatedAt = Math.max(bucket.updatedAt, obj.updatedAt);
      }
    }
  };

  if (isV2Backup && root.slots && typeof root.slots === 'object' && !Array.isArray(root.slots)) {
    for (const [sKey, sVal] of Object.entries(root.slots as Record<string, unknown>)) {
      ingestSlotEntry(sKey, sVal);
    }
  } else if (isLegacyMultiSlotBackup) {
    for (const [sKey, sVal] of Object.entries(root)) {
      if (sKey.startsWith('slot-') || sKey === 'slot-mool-siddhant') {
        ingestSlotEntry(sKey, sVal);
      }
    }
  }

  // Also merge explicit `nitnem` section (Slot #1) cleanly without duplicates
  if (isV2Backup && root.nitnem && typeof root.nitnem === 'object') {
    const nit = root.nitnem as Record<string, unknown>;
    const bucket1 = ensureSlotBucket(1);
    if (typeof nit.rawJson === 'string' && nit.rawJson.trim()) {
      const items = extractRawItemsFromJson(sanitizeRawPayloadTags(nit.rawJson));
      bucket1.rawItems.push(...items);
    }
    if (Array.isArray(nit.chapters)) {
      const chItems = nit.chapters.filter((x): x is Record<string, unknown> => Boolean(x && typeof x === 'object'));
      bucket1.rawItems.push(...chItems);
    }
    if (nit.overrides && typeof nit.overrides === 'object' && !Array.isArray(nit.overrides)) {
      Object.assign(bucket1.overrides, nit.overrides as Record<string, Record<string, unknown>>);
    }
    if (Array.isArray(nit.deletedIds)) {
      bucket1.deletedIds.push(...nit.deletedIds.map(String));
    }
    if (typeof nit.lastRead === 'string' && nit.lastRead.trim() && typeof window !== 'undefined') {
      localStorage.setItem(LAST_READ_NITNEM_LS_KEY, nit.lastRead);
      localStorageKeysRestored++;
    }
  }

  // Merge each incoming slot with any existing records cleanly (0 duplicates)
  const recordsToPersist: SlotStorageRecord[] = [];
  for (const [slotNum, bucket] of incomingBySlotNum.entries()) {
    const slotId = resolveCanonicalSlotId(slotNum) || `slot-${slotNum}`;
    const existing = getSlotRecord(slotNum);
    const existingItems = existing?.rawJson ? extractRawItemsFromJson(existing.rawJson) : [];
    const mergedItems = deduplicateSlotRawItems(slotNum, existingItems, bucket.rawItems);

    let finalRawJson = '';
    if (mergedItems.length > 0) {
      finalRawJson = sanitizeRawPayloadTags(JSON.stringify(mergedItems, null, 2));
      if (slotNum === 1) {
        const mig = migrateNitnemSlotRawJson(finalRawJson);
        if (mig.migrated) finalRawJson = mig.rawJson;
      }
    } else if (bucket.rawJsonFallback) {
      finalRawJson = sanitizeRawPayloadTags(bucket.rawJsonFallback);
    } else if (existing?.rawJson) {
      finalRawJson = existing.rawJson;
    }

    const mergedOverrides = {
      ...(existing?.overrides || {}),
      ...bucket.overrides,
    };

    const restoredItemIds = new Set(
      mergedItems.map((it) => (typeof it.id === 'string' ? it.id : '')).filter(Boolean)
    );
    for (const ovId of Object.keys(mergedOverrides)) {
      restoredItemIds.add(ovId);
    }

    const mergedDeletedIds = Array.from(
      new Set([...(existing?.deletedIds || []), ...bucket.deletedIds])
    ).filter((id) => !restoredItemIds.has(id));

    const hasAnything =
      Boolean(finalRawJson.trim()) ||
      Object.keys(mergedOverrides).length > 0 ||
      mergedDeletedIds.length > 0;
    if (!hasAnything) continue;

    const finalCount = finalRawJson.trim()
      ? extractRawItemsFromJson(finalRawJson).length || 1
      : 0;

    if (slotNum === 1) {
      nitnemChaptersRestored = mergedItems.length || finalCount;
    }

    recordsToPersist.push({
      slotNumber: slotNum,
      slotId,
      rawJson: finalRawJson,
      overrides: mergedOverrides,
      deletedIds: mergedDeletedIds,
      itemCount: finalCount,
      updatedAt: Math.max(Date.now(), bucket.updatedAt),
    });
  }

  if (recordsToPersist.length > 0) {
    await batchRestoreSlotRecords(recordsToPersist);
    await syncAdminSlotsMemoryFromMasterStore();
    slotsRestored = recordsToPersist.length;
  }

  // ---------------------------------------------------------------------------
  // 2. Restore localStorage Entries (cleanly without duplicates)
  // ---------------------------------------------------------------------------
  if (typeof window !== 'undefined') {
    if (isLegacyV1UserBackup) {
      if (typeof root.bookmarks === 'string') {
        localStorage.setItem(
          'sahebworld_sacred_bookmarks',
          mergeArrayLocalStorageValue('sahebworld_sacred_bookmarks', root.bookmarks)
        );
        localStorageKeysRestored++;
      }
      if (typeof root.diary === 'string') {
        localStorage.setItem(
          'sahebworld_diary_entries',
          mergeArrayLocalStorageValue('sahebworld_diary_entries', root.diary)
        );
        localStorageKeysRestored++;
      }
      if (typeof root.malaCount === 'string') {
        localStorage.setItem('sahebworld_mala_count', root.malaCount);
        localStorageKeysRestored++;
      }
      if (typeof root.lastRead === 'string') {
        localStorage.setItem(LAST_READ_NITNEM_LS_KEY, root.lastRead);
        localStorageKeysRestored++;
      }
      if (typeof root.settings === 'string') {
        localStorage.setItem('sahebworld_settings', root.settings);
        localStorageKeysRestored++;
      }
    }

    if (isV2Backup && root.localStorage && typeof root.localStorage === 'object' && !Array.isArray(root.localStorage)) {
      const lsMap = root.localStorage as Record<string, unknown>;
      for (const [key, val] of Object.entries(lsMap)) {
        if (typeof val !== 'string') continue;
        // Preserve active UI language preference if user already has one selected
        if (key === 'sahebworld_lang' && localStorage.getItem('sahebworld_lang')) {
          continue;
        }
        // Skip raw slot keys if we already restored via canonical batchRestoreSlotRecords
        if (
          key === SAHEB_LOCAL_STORAGE_KEY ||
          key === SAHEB_LEGACY_CONSOLIDATED_KEY ||
          key.startsWith(SAHEB_LEGACY_SLOT_PREFIX)
        ) {
          continue;
        }
        try {
          if (ARRAY_MERGE_LS_KEYS.has(key)) {
            localStorage.setItem(key, mergeArrayLocalStorageValue(key, val));
          } else {
            localStorage.setItem(key, val);
          }
          localStorageKeysRestored++;
        } catch {
          // Ignore quota errors gracefully
        }
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 3. Restore Uploaded Images (IndexedDB & localStorage)
  // ---------------------------------------------------------------------------
  if (isV2Backup && root.images && typeof root.images === 'object') {
    const imgs = root.images as Record<string, unknown>;

    if (imgs.darshanPortrait && typeof imgs.darshanPortrait === 'object') {
      const restored = await restoreDarshanPortraitFromBackup(imgs.darshanPortrait as DarshanPortraitState);
      if (restored) imagesRestored++;
    }

    if (Array.isArray(imgs.divyaGallery) && imgs.divyaGallery.length > 0) {
      const validGal = imgs.divyaGallery.filter(
        (g): g is GalleryBackupItem => Boolean(g && typeof g === 'object')
      );
      const count = await restoreGalleryImagesToStorage(validGal);
      imagesRestored += count;
    }

    if (typeof imgs.customWallpaperPhoto === 'string' && imgs.customWallpaperPhoto.trim()) {
      try {
        localStorage.setItem(WALLPAPER_PHOTO_LS_KEY, imgs.customWallpaperPhoto);
        imagesRestored++;
      } catch {}
    }

    if (Array.isArray(imgs.sacredMediaImages) && imgs.sacredMediaImages.length > 0) {
      const count = restoreSacredMediaCacheFromBackup(imgs.sacredMediaImages as SacredMediaItem[]);
      imagesRestored += count;
    }
  }

  // ---------------------------------------------------------------------------
  // 4. Immediately notify all active UI views & listeners
  // ---------------------------------------------------------------------------
  emitSlotUpdatedEvents('all', 'hydrate');
  if (typeof window !== 'undefined') {
    try {
      window.dispatchEvent(new CustomEvent('sahebworld_diary_updated'));
      window.dispatchEvent(new CustomEvent('sahebworld_haziri_updated'));
      window.dispatchEvent(
        new CustomEvent('sahebworld_wallpaper_changed', {
          detail: localStorage.getItem('sahebworld_global_wallpaper') || 'default',
        })
      );
    } catch {}
  }

  const messageHi = `✓ पूर्ण बैकअप सफलतापूर्वक वापस आ गया! (${slotsRestored} स्लॉट्स, ${nitnemChaptersRestored} नितनेम अध्याय, ${imagesRestored} चित्र, ${localStorageKeysRestored} सेटिंग्स/डेटा)`;
  const messagePb = `✓ ਪੂਰਾ ਬੈਕਅੱਪ ਸਫਲਤਾਪੂਰਵਕ ਰੀਸਟੋਰ ਹੋ ਗਿਆ! (${slotsRestored} ਸਲੋਟ, ${nitnemChaptersRestored} ਨਿਤਨੇਮ ਅਧਿਆਏ, ${imagesRestored} ਤਸਵੀਰਾਂ, ${localStorageKeysRestored} ਸੈਟਿੰਗਾਂ)`;
  const messageEn = `✓ Full backup restored cleanly without duplicates! (${slotsRestored} slots, ${nitnemChaptersRestored} Nitnem chapters, ${imagesRestored} images, ${localStorageKeysRestored} storage entries)`;

  return {
    ok: true,
    summary: {
      slotsRestored,
      nitnemChaptersRestored,
      imagesRestored,
      localStorageKeysRestored,
    },
    messageHi,
    messagePb,
    messageEn,
  };
}

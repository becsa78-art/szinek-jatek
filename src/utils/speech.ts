const DB_NAME = 'kisokos-tts-cache';
const DB_VERSION = 1;
const STORE_NAME = 'audio-clips';
const CACHE_KEY_PREFIX = 'kore-v1:';
const FETCH_TIMEOUT_MS = 12_000;

const memoryCache = new Map<string, AudioBuffer>();
const inFlightFetches = new Map<string, Promise<AudioBuffer>>();

let audioCtx: AudioContext | null = null;
let audioUnlocked = false;
let silentUnlockBuffer: AudioBuffer | null = null;
let activeSource: AudioBufferSourceNode | null = null;
let latestRequestId = 0;
let dbPromise: Promise<IDBDatabase | null> | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx || audioCtx.state === 'closed') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioCtx = new AudioCtx();
        audioUnlocked = false;
        silentUnlockBuffer = null;
      }
    }
  } catch {
    return null;
  }
  return audioCtx;
}

export function unlockAudio(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }

    if (!audioUnlocked) {
      if (!silentUnlockBuffer) {
        silentUnlockBuffer = ctx.createBuffer(1, 1, 22050);
      }
      const source = ctx.createBufferSource();
      source.buffer = silentUnlockBuffer;
      source.connect(ctx.destination);
      source.start(0);
      audioUnlocked = true;
    }
  } catch {
    // Ignore browser autoplay restrictions
  }
}

function openAudioDB(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });

  return dbPromise;
}

async function getFromIndexedDB(key: string): Promise<ArrayBuffer | null> {
  const db = await openAudioDB();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        const val = req.result;
        resolve(val instanceof ArrayBuffer ? val : null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function saveToIndexedDB(key: string, buffer: ArrayBuffer): Promise<void> {
  const db = await openAudioDB();
  if (!db) return;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(buffer, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function decodeWavBuffer(ctx: AudioContext, rawBuffer: ArrayBuffer): Promise<AudioBuffer> {
  return ctx.decodeAudioData(rawBuffer.slice(0));
}

async function fetchAndCacheAudio(text: string, cacheKey: string, ctx: AudioContext): Promise<AudioBuffer> {
  const existing = inFlightFetches.get(cacheKey);
  if (existing) {
    return existing;
  }

  const fetchPromise = (async () => {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId =
      controller !== null
        ? window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
        : null;

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
        signal: controller?.signal,
      });

      if (!response.ok) {
        throw new Error(`TTS request failed with status ${response.status}`);
      }

      const rawBuffer = await response.arrayBuffer();
      if (rawBuffer.byteLength < 44) {
        throw new Error('TTS returned empty audio payload');
      }

      void saveToIndexedDB(cacheKey, rawBuffer.slice(0));

      const decoded = await decodeWavBuffer(ctx, rawBuffer);
      memoryCache.set(cacheKey, decoded);
      return decoded;
    } finally {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    }
  })();

  inFlightFetches.set(cacheKey, fetchPromise);
  try {
    return await fetchPromise;
  } finally {
    inFlightFetches.delete(cacheKey);
  }
}

export function stopSpeaking(): void {
  latestRequestId++;
  if (activeSource) {
    try {
      activeSource.onended = null;
      activeSource.stop();
      activeSource.disconnect();
    } catch {
      // Ignore if already stopped
    }
    activeSource = null;
  }
}

function playAudioBuffer(
  ctx: AudioContext,
  buffer: AudioBuffer,
  requestId: number,
  onEnd?: () => void
): void {
  if (requestId !== latestRequestId) return;

  try {
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }

    if (activeSource) {
      try {
        activeSource.onended = null;
        activeSource.stop();
        activeSource.disconnect();
      } catch {
        // Ignore
      }
      activeSource = null;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.onended = () => {
      if (activeSource === source) {
        activeSource = null;
      }
      try {
        source.disconnect();
      } catch {
        // Ignore
      }
      if (requestId === latestRequestId) {
        onEnd?.();
      }
    };
    activeSource = source;
    source.start(0);
  } catch {
    if (requestId === latestRequestId) {
      onEnd?.();
    }
  }
}

export interface SpeakOptions {
  onLoadingChange?: (isLoading: boolean) => void;
  onEnd?: () => void;
  onError?: () => void;
}

export async function speakHungarian(text: string, options?: SpeakOptions): Promise<void> {
  const ctx = getAudioContext();
  if (!ctx) {
    options?.onError?.();
    return;
  }

  unlockAudio();

  stopSpeaking();
  const requestId = latestRequestId;
  const cacheKey = `${CACHE_KEY_PREFIX}${text.trim()}`;

  // L1 Memory Cache (instant)
  const memHit = memoryCache.get(cacheKey);
  if (memHit) {
    playAudioBuffer(ctx, memHit, requestId, options?.onEnd);
    return;
  }

  // L2 IndexedDB Cache (fast local decode)
  const idbHit = await getFromIndexedDB(cacheKey);
  if (idbHit) {
    try {
      const decoded = await decodeWavBuffer(ctx, idbHit);
      memoryCache.set(cacheKey, decoded);
      if (requestId === latestRequestId) {
        playAudioBuffer(ctx, decoded, requestId, options?.onEnd);
      }
      return;
    } catch {
      // Fall through to network fetch if cached entry was corrupted
    }
  }

  if (requestId !== latestRequestId) {
    return;
  }

  // Network Gemini TTS Generation (first time for this word)
  options?.onLoadingChange?.(true);
  try {
    const audioBuffer = await fetchAndCacheAudio(text, cacheKey, ctx);
    if (requestId === latestRequestId) {
      options?.onLoadingChange?.(false);
      playAudioBuffer(ctx, audioBuffer, requestId, options?.onEnd);
    }
  } catch (err) {
    console.error('Gemini TTS playback error:', err);
    if (requestId === latestRequestId) {
      options?.onLoadingChange?.(false);
      options?.onError?.();
    }
  }
}

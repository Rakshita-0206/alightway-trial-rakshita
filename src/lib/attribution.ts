import type { AttributionParams } from '../types/enquiry';

const STORAGE_KEY = 'aliganj_greens_attribution_v1';

const EMPTY_ATTRIBUTION: AttributionParams = {
  utm_source: '',
  utm_campaign: '',
  utm_content: '',
  fbclid: '',
};

const TRACKED_KEYS: ReadonlyArray<keyof AttributionParams> = [
  'utm_source',
  'utm_campaign',
  'utm_content',
  'fbclid',
];

let memoryFallback: AttributionParams = { ...EMPTY_ATTRIBUTION };

function safeGetStorage(): Storage | null {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      return window.sessionStorage;
    }
  } catch {
    return null;
  }
  return null;
}

function sanitizeParam(raw: string | null, maxLength = 250): string {
  if (!raw) return '';
  return raw.trim().slice(0, maxLength);
}

/**
 * Pure helper to parse attribution query parameters from a search string.
 * Testable in Node without DOM globals.
 */
export function parseAttributionFromSearch(search: string): Partial<AttributionParams> {
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  const parsed: Partial<AttributionParams> = {};

  for (const key of TRACKED_KEYS) {
    const value = sanitizeParam(params.get(key));
    if (value) {
      parsed[key] = value;
    }
  }

  return parsed;
}

/**
 * Merges incoming URL parameters with previously persisted values.
 * Non-empty incoming URL params update stored values; absent params preserve stored values.
 */
export function mergeAttribution(
  existing: AttributionParams,
  incoming: Partial<AttributionParams>,
): AttributionParams {
  return {
    utm_source: incoming.utm_source || existing.utm_source || '',
    utm_campaign: incoming.utm_campaign || existing.utm_campaign || '',
    utm_content: incoming.utm_content || existing.utm_content || '',
    fbclid: incoming.fbclid || existing.fbclid || '',
  };
}

export function getStoredAttribution(): AttributionParams {
  const storage = safeGetStorage();
  if (!storage) {
    return { ...memoryFallback };
  }

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY_ATTRIBUTION };
    const parsed = JSON.parse(raw) as Partial<AttributionParams>;
    return {
      utm_source: sanitizeParam(parsed.utm_source ?? null),
      utm_campaign: sanitizeParam(parsed.utm_campaign ?? null),
      utm_content: sanitizeParam(parsed.utm_content ?? null),
      fbclid: sanitizeParam(parsed.fbclid ?? null),
    };
  } catch {
    return { ...memoryFallback };
  }
}

/**
 * Reads utm_source, utm_campaign, utm_content, and fbclid from the current URL,
 * merges them with any existing sessionStorage values, persists them, and returns
 * the normalized attribution object.
 */
export function captureAttribution(searchOverride?: string): AttributionParams {
  const search =
    searchOverride !== undefined
      ? searchOverride
      : typeof window !== 'undefined'
        ? window.location.search
        : '';

  const existing = getStoredAttribution();
  const incoming = parseAttributionFromSearch(search);
  const merged = mergeAttribution(existing, incoming);

  memoryFallback = merged;
  const storage = safeGetStorage();
  if (storage) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Storage quota or private mode restrictions; memoryFallback keeps values active.
    }
  }

  return merged;
}

export function getCurrentAttribution(): AttributionParams {
  const stored = getStoredAttribution();
  if (typeof window !== 'undefined' && window.location.search) {
    const fromUrl = parseAttributionFromSearch(window.location.search);
    const merged = mergeAttribution(stored, fromUrl);
    if (
      merged.utm_source !== stored.utm_source ||
      merged.utm_campaign !== stored.utm_campaign ||
      merged.utm_content !== stored.utm_content ||
      merged.fbclid !== stored.fbclid
    ) {
      return captureAttribution(window.location.search);
    }
    return merged;
  }
  return stored;
}

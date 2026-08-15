import { Product, StoreSettings, Order, Review, CartItem } from '../types';
import { INITIAL_PRODUCTS, INITIAL_SETTINGS, INITIAL_REVIEWS } from '../data/initialData';

const DB_NAME = 'SunBeautyAppDB';
const DB_VERSION = 1;
const STORE_NAME = 'keyval';

export const PERSISTENCE_KEYS = {
  PRODUCTS: 'sunbeauty_products_data',
  DELETED_IDS: 'sunbeauty_deleted_product_ids',
  SETTINGS: 'sunbeauty_settings_data',
  ORDERS: 'sunbeauty_orders_data',
  REVIEWS: 'sunbeauty_reviews_data',
  CART: 'sunbeauty_cart_data',
  ADMIN: 'sunbeauty_admin_logged_in',
  LANGUAGE: 'sunbeauty_language_data',
};

const LEGACY_PRODUCT_KEYS = [
  'sunbeauty_products_v7',
  'sunbeauty_products_v6',
  'sunbeauty_products_v5',
  'sunbeauty_products_v4',
  'sunbeauty_products_v3',
  'sunbeauty_products_v2',
  'sunbeauty_products_v1',
  'sunbeauty_products',
  'products',
];

const LEGACY_SETTINGS_KEYS = [
  'sunbeauty_settings_v7',
  'sunbeauty_settings_v6',
  'sunbeauty_settings_v5',
  'sunbeauty_settings',
  'settings',
];

/**
 * Lightweight native IndexedDB helper for secondary zero-quota permanent storage
 */
function openDB(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !window.indexedDB) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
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
}

export async function idbGet<T>(key: string): Promise<T | null> {
  try {
    const db = await openDB();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(key);
        req.onsuccess = () => resolve((req.result as T) ?? null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  } catch {
    return null;
  }
}

export async function idbSet<T>(key: string, val: T): Promise<void> {
  try {
    const db = await openDB();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put(val, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  } catch {
    // ignore
  }
}

/**
 * Free up storage space by purging obsolete versioned keys
 */
export function purgeObsoleteKeys(): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    for (const key of LEGACY_PRODUCT_KEYS) {
      localStorage.removeItem(key);
    }
    for (const key of LEGACY_SETTINGS_KEYS) {
      localStorage.removeItem(key);
    }
    // Also clean any temp canvas or cache keys
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k && (k.startsWith('sunbeauty_temp_') || k.startsWith('sb_cache_'))) {
        localStorage.removeItem(k);
      }
    }
  } catch {
    // ignore
  }
}

/**
 * Safely saves data to localStorage with automatic cleanup & error resilience
 */
export function safeLocalStorageSet(key: string, value: unknown): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const serialized = JSON.stringify(value);
    localStorage.setItem(key, serialized);
  } catch (err) {
    console.warn(`LocalStorage write error for ${key}, attempting storage cleanup...`, err);
    try {
      purgeObsoleteKeys();
      const serialized = JSON.stringify(value);
      localStorage.setItem(key, serialized);
    } catch (retryErr) {
      console.warn(`LocalStorage write failed after cleanup for ${key}:`, retryErr);
    }
  }

  // Also background backup to IndexedDB for ultra-reliability
  idbSet(key, value).catch(() => {});
}

/**
 * Reads data with multi-source fallback (Current key -> Legacy keys -> Default)
 */
export function safeLocalStorageGet<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined' || !window.localStorage) return defaultValue;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw) as T;
    }
  } catch (err) {
    console.warn(`Error reading ${key} from localStorage:`, err);
  }
  return defaultValue;
}

/**
 * Load Deleted Product IDs
 */
export function loadDeletedProductIds(): Set<string> {
  const saved = safeLocalStorageGet<string[]>(PERSISTENCE_KEYS.DELETED_IDS, []);
  return new Set(Array.isArray(saved) ? saved : []);
}

/**
 * Save Deleted Product IDs
 */
export function saveDeletedProductIds(ids: Set<string>): void {
  safeLocalStorageSet(PERSISTENCE_KEYS.DELETED_IDS, Array.from(ids));
}

/**
 * Load Initial / Persisted Products with full migration and deleted items check
 */
export function loadInitialProducts(): Product[] {
  if (typeof window === 'undefined' || !window.localStorage) {
    return INITIAL_PRODUCTS;
  }

  const deletedIds = loadDeletedProductIds();

  // 1. Try primary stable key
  let raw = localStorage.getItem(PERSISTENCE_KEYS.PRODUCTS);

  // 2. If primary key is empty, check legacy keys
  if (!raw) {
    for (const legacyKey of LEGACY_PRODUCT_KEYS) {
      const legacyVal = localStorage.getItem(legacyKey);
      if (legacyVal) {
        try {
          const parsedLegacy = JSON.parse(legacyVal);
          if (Array.isArray(parsedLegacy) && parsedLegacy.length > 0) {
            raw = legacyVal;
            // Migrate to primary key immediately
            safeLocalStorageSet(PERSISTENCE_KEYS.PRODUCTS, parsedLegacy);
            break;
          }
        } catch {
          // ignore corrupted legacy key
        }
      }
    }
  }

  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const existingIds = new Set(parsed.map((p: Product) => p.id));
        
        // Filter out any products the user explicitly deleted
        const activeList: Product[] = parsed
          .filter((p: Product) => !deletedIds.has(p.id))
          .map((p: Product) => {
            const initialMatch = INITIAL_PRODUCTS.find((ip) => ip.id === p.id);
            const merged = initialMatch ? { ...initialMatch, ...p } : p;
            if (merged.category === 'صنفرة') {
              merged.category = 'مقشر';
            }
            if (merged.name && merged.name.includes('صنفرة')) {
              merged.name = merged.name.replace(/صنفرة/g, 'مقشر');
            }
            return merged;
          });

        // Add any new initial products that haven't been seen yet AND weren't deleted
        for (const ip of INITIAL_PRODUCTS) {
          if (!existingIds.has(ip.id) && !deletedIds.has(ip.id)) {
            activeList.push(ip);
          }
        }

        // Clean up legacy keys now that migration is complete
        purgeObsoleteKeys();

        return activeList;
      }
    } catch (err) {
      console.warn('Error parsing saved products:', err);
    }
  }

  // First time launch or reset
  const filteredInit = INITIAL_PRODUCTS.filter((p) => !deletedIds.has(p.id));
  safeLocalStorageSet(PERSISTENCE_KEYS.PRODUCTS, filteredInit);
  return filteredInit;
}

/**
 * Load Initial / Persisted Settings
 */
export function loadInitialSettings(): StoreSettings {
  if (typeof window === 'undefined' || !window.localStorage) {
    return INITIAL_SETTINGS;
  }

  let raw = localStorage.getItem(PERSISTENCE_KEYS.SETTINGS);
  if (!raw) {
    for (const legacyKey of LEGACY_SETTINGS_KEYS) {
      const legacyVal = localStorage.getItem(legacyKey);
      if (legacyVal) {
        raw = legacyVal;
        break;
      }
    }
  }

  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      return { ...INITIAL_SETTINGS, ...parsed };
    } catch {
      return INITIAL_SETTINGS;
    }
  }

  return INITIAL_SETTINGS;
}

/**
 * Load Initial / Persisted Orders
 */
export function loadInitialOrders(): Order[] {
  return safeLocalStorageGet<Order[]>(PERSISTENCE_KEYS.ORDERS, []);
}

/**
 * Load Initial / Persisted Reviews
 */
export function loadInitialReviews(): Review[] {
  return safeLocalStorageGet<Review[]>(PERSISTENCE_KEYS.REVIEWS, INITIAL_REVIEWS);
}

/**
 * Load Initial / Persisted Cart
 */
export function loadInitialCart(): CartItem[] {
  return safeLocalStorageGet<CartItem[]>(PERSISTENCE_KEYS.CART, []);
}

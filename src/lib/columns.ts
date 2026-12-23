import { siteConfig } from '@/config/site';

/**
 * The number of columns on the wall, shared in the browser by the size slider
 * and the wall. The layout's inline script sets the first one before paint.
 */

export interface ColumnChange {
  count: number;
  animate: boolean;
  /** Viewport point to zoom around, when the change came from a gesture. */
  focus?: { x: number; y: number };
}

const { tiers, remember } = siteConfig.grid;
const storageKey = 'unframed-columns';
const root = document.documentElement;
const listeners = new Set<(change: ColumnChange) => void>();

const tierIndex = () => tiers.reduce((match, tier, index) => (window.innerWidth >= tier.minWidth ? index : match), 0);

let saved: Record<string, number> = {};
if (remember) {
  try {
    saved = JSON.parse(localStorage.getItem(storageKey) || '{}') ?? {};
  } catch {}
}

let tier = tierIndex();

const clamp = (value: number) => Math.min(Math.max(Math.round(value), tiers[tier].min), tiers[tier].max);

let count = clamp(Number(root.style.getPropertyValue('--cols')) || tiers[tier].initial);

export const getCount = () => count;
export const getRange = () => tiers[tier];

const apply = (next: number, options: Omit<ColumnChange, 'count'>) => {
  count = next;
  root.style.setProperty('--cols', String(count));
  listeners.forEach((listener) => listener({ count, ...options }));
};

/** Changes the count and remembers it for this screen width. False if nothing changed. */
export const setCount = (value: number, focus?: ColumnChange['focus']) => {
  const next = clamp(value);
  if (next === count) return false;
  apply(next, { animate: true, focus });
  if (remember) {
    saved[tier] = count;
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch {}
  }
  return true;
};

export const onCountChange = (listener: (change: ColumnChange) => void) => {
  listeners.add(listener);
};

window.addEventListener(
  'resize',
  () => {
    const next = tierIndex();
    if (next === tier) return;
    tier = next;
    apply(clamp(Number(saved[tier]) || tiers[tier].initial), { animate: false });
  },
  { passive: true },
);

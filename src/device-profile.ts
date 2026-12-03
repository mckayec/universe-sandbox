// Pure device detection for choosing a render tier. No DOM access, so every rule is testable from node:test;
// src/scene/setup.ts feeds it the browser's values.

/** What the browser tells us about the device. */
export type DeviceSignals = {
  userAgent: string;
  platform?: string;
  maxTouchPoints?: number;
  /** matchMedia('(pointer: coarse)'): the primary pointer is a finger. */
  coarsePointer?: boolean;
  /** matchMedia('(any-pointer: fine)'): a mouse or trackpad is attached somewhere. */
  anyFinePointer?: boolean;
  /** navigator.deviceMemory in GB (Chromium only; rounded to a power of two). */
  deviceMemory?: number;
};

/** URL switch and its remembered value: `?lite=1` forces lite rendering, `?lite=0` turns it off. */
export const LITE_STORAGE_KEY = 'gravity-lab-lite';

const MOBILE_UA = /Android|iPhone|iPad|iPod/i;
// Amazon Fire tablets: Silk in every view (its "desktop site" view drops "Android" but keeps "Silk/"),
// Fire model codes such as KFTRWI or KFRAWI, and older "Kindle Fire" strings.
const FIRE_UA = /\bSilk\/|\bKF[A-Z]{2,}\b|Kindle/;

export function isFireTablet(signals: Pick<DeviceSignals, 'userAgent'>) {
  return FIRE_UA.test(signals.userAgent);
}

/**
 * A phone or tablet. Amazon Fire tablets count even when Silk is asking for the desktop site (its desktop user agent
 * drops "Android" but keeps "Silk/"). Other browsers' desktop-site views are left to the desktop path, as before.
 */
export function isTouchHardware(signals: DeviceSignals) {
  const touch = (signals.maxTouchPoints ?? 0) > 0,
    coarse = signals.coarsePointer ?? false;
  const iPadDesktopMode = signals.platform === 'MacIntel' && (signals.maxTouchPoints ?? 0) > 1;
  if ((MOBILE_UA.test(signals.userAgent) || iPadDesktopMode) && coarse) return true;
  return isFireTablet(signals) && (touch || coarse);
}

/** Reads `?lite=1` / `?lite=0` (also `true`/`false`/`on`/`off`); null when the URL does not say. */
export function liteFromQuery(search: string): boolean | null {
  const value = new URLSearchParams(search).get('lite');
  if (value === null) return null;
  const v = value.trim().toLowerCase();
  if (['', '1', 'true', 'on', 'yes'].includes(v)) return true;
  if (['0', 'false', 'off', 'no'].includes(v)) return false;
  return null;
}

/** A remembered choice from an earlier `?lite=` visit, or null. */
export function parseStoredLite(stored: string | null | undefined): boolean | null {
  return stored === '1' ? true : stored === '0' ? false : null;
}

/**
 * Low-end hardware that needs the lite tier: every Fire tablet, and touch devices reporting 2 GB of memory or less.
 * An explicit choice (URL first, then the remembered one) always wins.
 */
export function wantsLiteRendering(signals: DeviceSignals, override: boolean | null = null) {
  if (override !== null) return override;
  if (isFireTablet(signals)) return true;
  return isTouchHardware(signals) && signals.deviceMemory !== undefined && signals.deviceMemory <= 2;
}

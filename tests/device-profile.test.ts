import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isFireTablet,
  isTouchHardware,
  liteFromQuery,
  parseStoredLite,
  wantsLiteRendering,
  type DeviceSignals,
} from '../src/device-profile.ts';
import { detectDeviceTier } from '../src/exhibit-runtime.ts';

// User agents from Amazon's Silk developer guide (tablet and "Request desktop site" views) and common browsers.
const SILK_TABLET =
  'Mozilla/5.0 (Linux; Android 11; KFTRWI) AppleWebKit/537.36 (KHTML, like Gecko) Silk/128.3.1 like Chrome/128.0.6613.187 Safari/537.36';
const SILK_DESKTOP =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Silk/128.3.1 like Chrome/128.0.6613.187 Safari/537.36';
const CHROME_DESKTOP =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const CHROME_ANDROID_PHONE =
  'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
const CHROME_ANDROID_DESKTOP_MODE =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const tablet = (userAgent: string, extra: Partial<DeviceSignals> = {}): DeviceSignals => ({
  userAgent,
  platform: 'Linux armv8l',
  maxTouchPoints: 10,
  coarsePointer: true,
  anyFinePointer: false,
  deviceMemory: 2,
  ...extra,
});
const desktop: DeviceSignals = {
  userAgent: CHROME_DESKTOP,
  platform: 'Win32',
  maxTouchPoints: 0,
  coarsePointer: false,
  anyFinePointer: true,
  deviceMemory: 8,
};

test('Fire tablets are recognised in both Silk views', () => {
  assert.equal(isFireTablet({ userAgent: SILK_TABLET }), true);
  assert.equal(isFireTablet({ userAgent: SILK_DESKTOP }), true);
  assert.equal(isFireTablet({ userAgent: CHROME_DESKTOP }), false);
  assert.equal(isFireTablet({ userAgent: CHROME_ANDROID_PHONE }), false);
});

test('a Fire tablet asking for the desktop site is still touch hardware and gets the lite tier', () => {
  const fire = tablet(SILK_DESKTOP);
  assert.equal(isTouchHardware(fire), true);
  assert.equal(wantsLiteRendering(fire), true);
  assert.equal(detectDeviceTier(isTouchHardware(fire), wantsLiteRendering(fire)), 'lite');
  // Even when the tablet reports more memory, or a keyboard case adds a fine pointer.
  const docked = tablet(SILK_DESKTOP, { deviceMemory: 4, anyFinePointer: true });
  assert.equal(isTouchHardware(docked), true);
  assert.equal(wantsLiteRendering(docked), true);
});

test('other browsers in desktop-site mode keep the desktop path', () => {
  const androidTablet = tablet(CHROME_ANDROID_DESKTOP_MODE, { deviceMemory: 8 });
  assert.equal(isTouchHardware(androidTablet), false);
  assert.equal(wantsLiteRendering(androidTablet), false);
  assert.equal(detectDeviceTier(true, false), 'mobile');
});

test('low-memory touch devices get lite; desktops and touchscreen laptops do not', () => {
  assert.equal(wantsLiteRendering(tablet(CHROME_ANDROID_PHONE, { deviceMemory: 2 })), true);
  assert.equal(wantsLiteRendering(tablet(CHROME_ANDROID_PHONE, { deviceMemory: 4 })), false);
  assert.equal(wantsLiteRendering(tablet(CHROME_ANDROID_PHONE, { deviceMemory: undefined })), false);
  assert.equal(isTouchHardware(desktop), false);
  assert.equal(wantsLiteRendering(desktop), false);
  const touchLaptop = { ...desktop, maxTouchPoints: 10, coarsePointer: true, deviceMemory: 2 };
  assert.equal(isTouchHardware(touchLaptop), false);
  assert.equal(wantsLiteRendering(touchLaptop), false);
  assert.equal(detectDeviceTier(false, false), 'balanced');
});

test('an explicit lite choice overrides detection both ways', () => {
  assert.equal(wantsLiteRendering(desktop, true), true);
  assert.equal(wantsLiteRendering(tablet(SILK_TABLET), false), false);
});

test('the ?lite switch and its remembered value parse strictly', () => {
  assert.equal(liteFromQuery('?lite=1'), true);
  assert.equal(liteFromQuery('?kids=1&lite'), true);
  assert.equal(liteFromQuery('?lite=on'), true);
  assert.equal(liteFromQuery('?lite=0'), false);
  assert.equal(liteFromQuery('?lite=off'), false);
  assert.equal(liteFromQuery('?lite=maybe'), null);
  assert.equal(liteFromQuery(''), null);
  assert.equal(parseStoredLite('1'), true);
  assert.equal(parseStoredLite('0'), false);
  assert.equal(parseStoredLite(null), null);
  assert.equal(parseStoredLite('yes'), null);
});

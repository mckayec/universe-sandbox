// Render quality scaling, realism/effects preferences, adaptive quality and gravitational lensing.
import * as THREE from 'three';
import { setNebulaQuality } from '../nebula-hd.ts';
import { adaptiveQualitySample, savePreferences } from '../exhibit-runtime.ts';
import {
  bloom,
  camera,
  COMPOSER_RATIO_CAP,
  composer,
  deviceTier,
  isCompact,
  lensingPass,
  preferences,
  renderer,
  RENDERER_RATIO_CAP,
} from './setup.ts';
import { app, audio, bodies } from '../state/app-state.ts';
import type { Body } from '../state/types.ts';
import { toast } from '../ui/feed.ts';
import { timelineLive } from '../feedback.ts';

// Lowest scale the adaptive loop and the Low setting may reach, and the absolute pixel-ratio floors. Desktop
// can now drop below 1× so Low quality really renders fewer pixels on DPR-1 displays.
export const QUALITY_FLOOR = deviceTier === 'lite' ? 0.55 : deviceTier === 'mobile' ? 0.6 : 0.62;
const RENDERER_RATIO_FLOOR = deviceTier === 'lite' ? 0.55 : deviceTier === 'mobile' ? 0.7 : 0.62,
  COMPOSER_RATIO_FLOOR = deviceTier === 'lite' ? 0.5 : deviceTier === 'mobile' ? 0.66 : 0.6,
  // Lite tablets blur bloom from a quarter-size image (half each way); other tiers keep the full chain.
  BLOOM_TIER_SCALE = deviceTier === 'lite' ? 0.5 : 1;
/** Starting render scale: lite and compact devices begin a step down; adaptive quality can raise it later. */
export const INITIAL_QUALITY_SCALE = deviceTier === 'lite' ? 0.8 : 1;
// Bloom is blurred anyway, so it runs at a further-reduced resolution as quality drops.
const bloomResolution = new THREE.Vector2();

export function applyQualityScale(scale: number) {
  app.qualityScale = scale;
  setNebulaQuality(scale);
  const rendererRatio = Math.max(RENDERER_RATIO_FLOOR, Math.min(devicePixelRatio, RENDERER_RATIO_CAP) * scale),
    composerRatio = Math.max(COMPOSER_RATIO_FLOOR, Math.min(devicePixelRatio, COMPOSER_RATIO_CAP) * scale);
  renderer.setPixelRatio(rendererRatio);
  composer.setPixelRatio(composerRatio);
  renderer.setSize(innerWidth, innerHeight);
  composer.setSize(innerWidth, innerHeight);
  // UnrealBloomPass sizes its mip chain from the composer; shrink it further with quality (its own
  // setSize halves this again for the first mip).
  const bloomScale = THREE.MathUtils.clamp(scale, 0.5, 1) * (scale < 0.75 ? 0.75 : 1) * BLOOM_TIER_SCALE;
  bloomResolution.set(
    Math.max(64, Math.round(innerWidth * composerRatio * bloomScale)),
    Math.max(64, Math.round(innerHeight * composerRatio * bloomScale)),
  );
  bloom.setSize(bloomResolution.x, bloomResolution.y);
}
export function updateQualityModeButton() {
  document.querySelector('#quality-mode')!.textContent = `Quality: ${app.qualityMode}`;
}
export function cycleQualityMode() {
  app.qualityMode = app.qualityMode === 'auto' ? 'high' : app.qualityMode === 'high' ? 'low' : 'auto';
  applyQualityScale(
    app.qualityMode === 'high'
      ? 1
      : app.qualityMode === 'low'
        ? QUALITY_FLOOR
        : Math.min(INITIAL_QUALITY_SCALE, isCompact ? 0.78 : 1),
  );
  app.qualityTimer = 0;
  app.qualityFrames = 0;
  updateQualityModeButton();
  audio.play('ui');
  toast(`${app.qualityMode} visual quality`);
}
export function applyExhibitPreferences() {
  document.documentElement.classList.toggle('gentle-effects', app.effectsMode === 'gentle');
  document.querySelector('#realism-mode')!.textContent = `Model: ${app.realismMode}`;
  document.querySelector('#effects-mode')!.textContent = `Effects: ${app.effectsMode}`;
  const feedbackButton = document.querySelector<HTMLButtonElement>('#feedback-mode')!;
  feedbackButton.textContent = `Banners: ${app.feedbackMode === 'full' ? 'on' : 'quiet'}`;
  feedbackButton.setAttribute('aria-pressed', String(app.feedbackMode === 'quiet'));
  document.querySelector('#event-feed')!.setAttribute('aria-live', timelineLive(app.feedbackMode));
  preferences.realism = app.realismMode;
  preferences.effects = app.effectsMode;
  preferences.feedback = app.feedbackMode;
  savePreferences(preferences);
}
export function cycleRealismMode() {
  app.realismMode =
    app.realismMode === 'exhibit' ? 'educational' : app.realismMode === 'educational' ? 'realistic' : 'exhibit';
  applyExhibitPreferences();
  audio.play('ui');
  toast(
    app.realismMode === 'exhibit'
      ? 'Exhibit model — transformations are accelerated'
      : app.realismMode === 'educational'
        ? 'Educational model — slower, steadier evolution'
        : 'Realistic pacing — greatly slowed evolution',
  );
}
export function cycleEffectsMode() {
  app.effectsMode = app.effectsMode === 'full' ? 'gentle' : 'full';
  applyExhibitPreferences();
  audio.play('ui');
  toast(app.effectsMode === 'full' ? 'Full exhibit effects enabled' : 'Gentle effects reduce flashes and particles');
}
/** Adult preference: quiet mode drops unsolicited simulation banners; the timeline keeps recording. */
export function cycleFeedbackMode() {
  app.feedbackMode = app.feedbackMode === 'full' ? 'quiet' : 'full';
  applyExhibitPreferences();
  audio.play('ui');
  toast(
    app.feedbackMode === 'quiet'
      ? 'Quiet: simulation events stay in the timeline without banners'
      : 'Event banners and sounds on',
  );
}
export function updateAdaptiveQuality(dt: number) {
  const window = { timer: app.qualityTimer, frames: app.qualityFrames },
    target = adaptiveQualitySample(window, dt, app.qualityScale, QUALITY_FLOOR, app.qualityMode);
  app.qualityTimer = window.timer;
  app.qualityFrames = window.frames;
  if (target !== null) applyQualityScale(target);
}
/** Discard a partly filled adaptive-quality window (after the page was hidden or shown). */
export function resetAdaptiveQualityWindow() {
  app.qualityTimer = 0;
  app.qualityFrames = 0;
}
export function updateLensing() {
  let strongest: Body | undefined;
  for (const body of bodies)
    if (body.kind === 'blackhole' && (!strongest || body.mass > strongest.mass)) strongest = body;
  if (!strongest) {
    lensingPass.uniforms.strength.value = 0;
    // A zero-strength lens is an identity pass; skip the full-screen draw entirely.
    lensingPass.enabled = false;
    return;
  }
  const projected = strongest.mesh.position.clone().project(camera),
    visible = projected.z < 1 && projected.z > -1 && Math.abs(projected.x) < 1.25 && Math.abs(projected.y) < 1.25,
    distance = camera.position.distanceTo(strongest.mesh.position);
  lensingPass.uniforms.center.value.set(projected.x * 0.5 + 0.5, projected.y * 0.5 + 0.5);
  lensingPass.uniforms.radius.value = THREE.MathUtils.clamp((strongest.radius / distance) * 3.8, 0.025, 0.18);
  lensingPass.uniforms.strength.value = visible
    ? THREE.MathUtils.clamp(0.2 + Math.log10(Math.max(10, strongest.mass)) * 0.09, 0.24, 0.58)
    : 0;
  lensingPass.enabled = lensingPass.uniforms.strength.value > 0;
  lensingPass.uniforms.aspect.value = innerWidth / innerHeight;
}

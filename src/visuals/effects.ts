// Transient visual effects: flashes, bursts, impacts, supernovae, ignition, accretion, bow shocks.
import * as THREE from 'three';
import { seeded } from '../physics/body-math.ts';
import { removeTransientObject } from '../scene/dispose.ts';
import { isCompact, scene } from '../scene/setup.ts';
import { app, transients } from '../state/app-state.ts';
import type { Body } from '../state/types.ts';
import { addRelativisticJets } from './jets.ts';
import { supernovaBlast } from './supernova.ts';
import { coronaTexture, glowTexture } from './textures.ts';

function transient(object: THREE.Object3D, duration: number, update: (life: number, dt: number) => void) {
  scene.add(object);
  transients.push({ object, age: 0, duration, update });
}
function triggerFlash(intensity: number) {
  app.flashEnergy = Math.max(app.flashEnergy, intensity * (app.effectsMode === 'gentle' ? 0.28 : 1));
}
export function particleBurst(position: THREE.Vector3, color: number, count: number, power: number, duration = 2.4) {
  const actualCount = Math.max(8, Math.floor(count * (app.effectsMode === 'gentle' ? 0.42 : 1))),
    geo = new THREE.BufferGeometry(),
    pos = new Float32Array(actualCount * 3),
    vel: Array<THREE.Vector3> = [];
  for (let i = 0; i < actualCount; i++) {
    const v = new THREE.Vector3(Math.random() - 0.5, (Math.random() - 0.35) * 0.45, Math.random() - 0.5)
      .normalize()
      .multiplyScalar(power * (0.35 + Math.random() * 0.85));
    vel.push(v);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color,
      // Soft round sparks rather than square pixels.
      map: glowTexture('#ffffff'),
      size: 0.3,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    }),
  );
  pts.position.copy(position);
  transient(pts, duration, (life, dt) => {
    const a = geo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < actualCount; i++) {
      a.setXYZ(i, a.getX(i) + vel[i].x * dt, a.getY(i) + vel[i].y * dt, a.getZ(i) + vel[i].z * dt);
      vel[i].multiplyScalar(0.992);
    }
    a.needsUpdate = true;
    (pts.material as THREE.PointsMaterial).opacity = (1 - life) * 0.9;
  });
}
export function impactEffect(position: THREE.Vector3, color: number, intensity = 1) {
  triggerFlash(0.1 * intensity);
  const flare = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: coronaTexture('#fff1bb', 19),
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    }),
  );
  flare.position.copy(position);
  flare.scale.setScalar(2.5 * intensity);
  transient(flare, 0.6, (life, dt) => {
    flare.scale.set((2.5 + life * 7) * intensity, (2.1 + life * 5) * intensity, 1);
    (flare.material as THREE.SpriteMaterial).opacity = Math.pow(1 - life, 1.7);
    (flare.material as THREE.SpriteMaterial).rotation += dt * 0.34;
  });
  particleBurst(position, color, isCompact ? 28 : 58, 2.8 * intensity, 1.65);
}
export function supernovaEffect(position: THREE.Vector3) {
  supernovaBlast(position, triggerFlash);
}
export function compactBirthJetEffect(position: THREE.Vector3, outcome: 'pulsar' | 'blackhole') {
  const root = new THREE.Group();
  root.position.copy(position);
  const length = outcome === 'blackhole' ? 22 : 16,
    jets = addRelativisticJets(
      root,
      'birthJets',
      outcome === 'blackhole' ? 0xb89cff : 0x9ee9ff,
      length,
      Math.floor(position.x * 19 + position.z * 7 + 97),
      1,
    ),
    core = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: coronaTexture('#ffffff', 117),
        transparent: true,
        opacity: 1,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    );
  core.scale.setScalar(outcome === 'blackhole' ? 8 : 6);
  root.add(core);
  transient(root, 6.5, (life, dt) => {
    jets.scale.set(1 + life * 0.7, 0.08 + Math.pow(life, 0.52) * 1.65, 1 + life * 0.7);
    jets.traverse(child => {
      const material = (child as THREE.Mesh).material;
      if (material instanceof THREE.ShaderMaterial && material.uniforms.intensity) {
        material.uniforms.time.value += dt;
        material.uniforms.intensity.value = Math.pow(1 - life, 0.72);
      }
      if (child.name === 'jetKnot' && material instanceof THREE.MeshBasicMaterial)
        material.opacity = Math.pow(1 - life, 1.2) * 0.34;
    });
    core.scale.setScalar((outcome === 'blackhole' ? 8 : 6) + life * 24);
    (core.material as THREE.SpriteMaterial).opacity = Math.pow(1 - life, 2.4);
    jets.rotation.y += dt * 0.42;
    jets.rotation.z += Math.sin(life * 18) * dt * 0.08;
  });
}
export function planetaryNebulaEffect(position: THREE.Vector3) {
  triggerFlash(0.62);
  const flash = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: coronaTexture('#ffffff', 71),
      transparent: true,
      opacity: 1,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    }),
  );
  flash.position.copy(position);
  flash.scale.setScalar(9);
  transient(flash, 2.1, (life, dt) => {
    flash.scale.setScalar(9 + life * 42);
    (flash.material as THREE.SpriteMaterial).opacity = Math.pow(1 - life, 2.3);
    (flash.material as THREE.SpriteMaterial).rotation += dt * 0.12;
  });
  for (let i = 0; i < 4; i++) {
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(1, 32, 22),
      new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x73e2e8 : i === 1 ? 0xd58cff : 0x6b78ff,
        transparent: true,
        opacity: 0.25 - i * 0.035,
        side: THREE.BackSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    );
    shell.position.copy(position);
    shell.rotation.set(seeded(i + 4, 1) * Math.PI, seeded(i + 4, 2) * Math.PI, seeded(i + 4, 3) * Math.PI);
    transient(shell, 5.5 + i * 1.15, (life, dt) => {
      shell.scale.set(1.6 + life * (10 + i * 3), 1 + life * (6 + i * 1.7), 1.6 + life * (10 + i * 3));
      shell.rotation.y += dt * (i % 2 ? 0.08 : -0.06);
      (shell.material as THREE.MeshBasicMaterial).opacity = Math.pow(1 - life, 1.35) * (0.25 - i * 0.035);
    });
  }
  for (const sign of [-1, 1]) {
    const lobe = new THREE.Mesh(
      new THREE.ConeGeometry(1.4, 5, 20, 1, true),
      new THREE.MeshBasicMaterial({
        color: sign < 0 ? 0x66d9ff : 0xe692ff,
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    );
    lobe.position.copy(position);
    lobe.rotation.z = sign < 0 ? Math.PI : 0;
    transient(lobe, 6.8, life => {
      lobe.position.y = position.y + sign * life * 9;
      lobe.scale.set(1 + life * 3, 0.8 + life * 2.8, 1 + life * 3);
      (lobe.material as THREE.MeshBasicMaterial).opacity = Math.pow(1 - life, 1.4) * 0.24;
    });
  }
  particleBurst(position, 0x8ce5df, isCompact ? 100 : 220, 3.1, 5.8);
  particleBurst(position, 0xd78cff, isCompact ? 70 : 150, 2.2, 7.2);
}
/**
 * Fusion switching on: a soft core glow that contracts and then settles to the star's new brightness, plus a gentle
 * puff of light. Deliberately smaller, slower and inward-looking compared with supernovaEffect (no expanding shells,
 * no blast) so the two moments read differently. Visual only: ignition applies no forces.
 */
export function stellarIgnitionEffect(position: THREE.Vector3, color: number, mass: number) {
  const strength = THREE.MathUtils.clamp(mass / 175, 0.75, 1.55);
  triggerFlash(0.42 * strength);
  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: coronaTexture('#ffffff', 37),
      color,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    }),
  );
  glow.position.copy(position);
  transient(glow, 2.2, (life, dt) => {
    // Gather inward for the first fifth, then brighten in place and fade.
    const gather = THREE.MathUtils.smootherstep(life, 0, 0.2);
    const scale = THREE.MathUtils.lerp(11, 5.5, gather) + Math.sin(Math.min(1, life * 1.4) * Math.PI) * 1.4;
    glow.scale.setScalar(scale * strength);
    const material = glow.material as THREE.SpriteMaterial;
    material.opacity = gather * Math.pow(1 - life, 1.6) * 0.9;
    material.rotation += dt * 0.12;
  });
  const core = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: coronaTexture('#ffffff', 37),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    }),
  );
  core.position.copy(position);
  transient(core, 1.6, life => {
    const pulse = Math.sin(Math.min(1, life / 0.55) * Math.PI * 0.5) * Math.pow(1 - life, 1.2);
    core.scale.setScalar((2.2 + pulse * 2.4) * strength);
    (core.material as THREE.SpriteMaterial).opacity = pulse * 0.95;
  });
  particleBurst(position, color, isCompact ? 36 : 80, 1.6 * strength, 2.4);
}
/**
 * A newborn star's leftover disk: lifted out of the protostar visual before it is rebuilt, it keeps orbiting the
 * star and thins out over several seconds as the star's light clears the gas, instead of vanishing at ignition.
 */
export function dissipatingDiskEffect(disk: THREE.Mesh, star: Body, duration = 9) {
  const material = disk.material as THREE.ShaderMaterial,
    start = Number(material.uniforms.formation?.value ?? 1),
    baseScale = disk.scale.clone();
  scene.attach(disk);
  disk.name = 'dissipatingDisk';
  transients.push({
    object: disk,
    age: 0,
    duration,
    update: (life, dt) => {
      if (!star.removed) disk.position.copy(star.mesh.position);
      // Disk gas orbits on simulated time, like the disks on bodies.
      material.uniforms.time.value += app.paused ? 0 : dt * Math.min(app.speed, 4);
      if (material.uniforms.formation) material.uniforms.formation.value = start * Math.pow(1 - life, 1.6);
      // The inner disk clears first, so the remaining ring drifts slightly outward as it fades.
      disk.scale.copy(baseScale).multiplyScalar(1 + life * 0.35);
    },
  });
}
export function nebulaAccretionEffect(cloud: Body, target: Body, density: number) {
  const start = cloud.mesh.position.clone(),
    end = target.mesh.position.clone(),
    axis = end.clone().sub(start),
    perp = new THREE.Vector3(-axis.z, 0, axis.x).normalize(),
    count = isCompact ? 8 : 15,
    geo = new THREE.BufferGeometry(),
    positions = new Float32Array(count * 3),
    phases = new Float32Array(count);
  for (let i = 0; i < count; i++) phases[i] = Math.random() * 0.74;
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const points = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: target.kind === 'blackhole' ? 0xffb06a : 0xd68cff,
      size: 0.1 + density * 0.08,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    }),
  );
  transient(points, 0.72, life => {
    const attr = geo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      const t = Math.min(1, phases[i] + life * 0.62),
        p = start.clone().lerp(end, t),
        curl = Math.sin((t * 4 + i) * 2.4) * (1 - t) * (0.35 + density * 0.9);
      p.addScaledVector(perp, curl).setY(0.12 + Math.sin(i * 2.1 + life * 9) * 0.12);
      attr.setXYZ(i, p.x, p.y, p.z);
    }
    attr.needsUpdate = true;
    (points.material as THREE.PointsMaterial).opacity = Math.sin(Math.PI * life) * (0.38 + density * 0.5);
  });
  const flare = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(target.kind === 'blackhole' ? '#ff9a4d' : '#cf80ff'),
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    }),
  );
  flare.position.copy(end).setY(0.12);
  flare.scale.setScalar(0.8 + target.radius * 0.7);
  transient(flare, 0.48, life => {
    flare.scale.multiplyScalar(1 + 0.04 * (1 - life));
    (flare.material as THREE.SpriteMaterial).opacity = (1 - life) * 0.62 * density;
  });
}

export function nebulaBowShockEffect(cloud: Body, target: Body) {
  const relative = target.velocity.clone().sub(cloud.velocity),
    angle = Math.atan2(relative.z, relative.x),
    shock = new THREE.Mesh(
      new THREE.SphereGeometry(target.radius * 1.25, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.48),
      new THREE.MeshBasicMaterial({
        color: 0x8ee8ff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    );
  shock.position.copy(target.mesh.position).setY(0.08);
  shock.rotation.set(0, angle - Math.PI / 2, Math.PI / 2);
  transient(shock, 1.05, life => {
    shock.scale.set(1 + life * 1.7, 0.72 + life * 0.8, 1 + life * 1.7);
    (shock.material as THREE.MeshBasicMaterial).opacity = Math.pow(1 - life, 1.5) * 0.42;
  });
}

export function updateTransients(dt: number) {
  for (let i = transients.length - 1; i >= 0; i--) {
    const e = transients[i];
    e.age += dt;
    const life = Math.min(1, e.age / e.duration);
    e.update(life, dt);
    if (life >= 1) {
      removeTransientObject(e.object);
      transients.splice(i, 1);
    }
  }
}

/** A ship running at warp: a violet tear in space racing from `from` to `to` over `duration` seconds. */
export function warpStreakEffect(from: THREE.Vector3, to: THREE.Vector3, duration = 1.1) {
  const direction = to.clone().sub(from),
    length = direction.length(),
    angle = Math.atan2(-direction.z, direction.x),
    streak = new THREE.Group();
  const core = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.07, 1, 10, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xe4dcff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    ),
    sheath = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 1, 18, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x8d6cff,
        transparent: true,
        opacity: 0.12,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      }),
    );
  for (const part of [core, sheath]) part.rotation.z = Math.PI / 2;
  streak.add(core, sheath);
  streak.rotation.y = angle;
  streak.position.copy(from);
  const tail = Math.min(length, 26);
  transient(streak, duration + 0.6, life => {
    const t = life * (duration + 0.6),
      head = Math.min(1, t / duration) * length,
      fade = t > duration ? 1 - (t - duration) / 0.6 : 1,
      start = Math.max(0, head - tail),
      span = Math.max(0.01, head - start);
    streak.position.copy(from).addScaledVector(direction, (start + span / 2) / length);
    core.scale.y = sheath.scale.y = span;
    (core.material as THREE.MeshBasicMaterial).opacity = 0.95 * fade;
    (sheath.material as THREE.MeshBasicMaterial).opacity = 0.12 * fade;
  });
  triggerFlash(0.12);
}
/** A ship dropping out of warp: a white flash and a gravity-wave ring rippling outward. */
export function warpEmergenceEffect(position: THREE.Vector3, reach: number, intensity = 1) {
  triggerFlash(0.22 * intensity);
  impactEffect(position, 0xc8b8ff, intensity);
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.975, 1, 160),
      new THREE.MeshBasicMaterial({
        color: i === 0 ? 0xf2ecff : 0x9a7bff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.copy(position).setY(position.y + 0.05);
    const delay = i * 0.18;
    transient(ring, 1.6 + delay, life => {
      const t = Math.max(0, life * (1.6 + delay) - delay) / 1.6,
        radius = 0.5 + t * reach;
      ring.scale.set(radius, radius, 1);
      (ring.material as THREE.MeshBasicMaterial).opacity = t > 0 ? Math.pow(1 - t, 1.4) * 0.55 * intensity : 0;
    });
  }
}

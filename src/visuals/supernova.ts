// Supernova and impact-fireball visuals. Every layer is a camera-facing quad shaded per pixel (no displaced
// sphere meshes), so the blast has no polygon facets or creases at any size:
// - shock breakout: a brief blue-white point flash;
// - fireball: the hot expanding ejecta, mottled and cooling from white through yellow and orange to deep red;
// - blast shell: the projected image of a thin, lumpy spherical shell (limb-brightened like a real remnant),
//   threaded with filaments and knots, aging from white-hot to hydrogen red with oxygen teal inside;
// - ejecta: soft round clumps flung out along a few asymmetric plumes, each cooling as it flies.
// A simplified, display-paced picture: sizes and times are exhibit choices, not a physical blast-wave model.
import * as THREE from 'three';
import { camera, isCompact, scene } from '../scene/setup.ts';
import { app, transients } from '../state/app-state.ts';
import { NOISE_GLSL } from './materials.ts';
import { coronaTexture } from './textures.ts';

const FBM_GLSL = `${NOISE_GLSL}
float fbm(vec3 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return v;}
vec3 heat(float t){t=clamp(t,0.,1.);return vec3(min(1.,.25+t*2.2),clamp(t*1.5-.15,0.,1.),clamp(t*2.-1.,0.,1.));}`;

const QUAD_VERTEX = `varying vec2 vQ;
void main(){
  vQ = uv * 2. - 1.;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`;

const FIREBALL_FRAGMENT = `varying vec2 vQ;
uniform float time;uniform float seed;uniform float temperature;uniform float opacity;
${FBM_GLSL}
void main(){
  float rho = length(vQ);
  if (rho > 1.) discard;
  // Billowing edge and churning surface.
  float lump = fbm(vec3(vQ * 2.4, seed + time * .55));
  float edge = .58 + .4 * lump;
  float body = 1. - smoothstep(edge * .3, edge, rho);
  float mottle = .55 + .9 * fbm(vec3(vQ * 5.2, seed * 1.3 - time * .7));
  float core = exp(-rho * rho * 10.);
  // Hotter at the centre; the whole fireball cools as it expands.
  float t = temperature * (.55 + .45 * (1. - rho / max(edge, .01))) * (.8 + .35 * mottle);
  vec3 color = heat(t) * (.75 + core * 1.1 * temperature);
  float alpha = (body * mottle * .42 + core * temperature * .7) * opacity;
  if (alpha < .004) discard;
  gl_FragColor = vec4(color, alpha);
}`;

const SHELL_FRAGMENT = `varying vec2 vQ;
uniform float time;uniform float seed;uniform float life;uniform float opacity;uniform float thickness;
${FBM_GLSL}
void main(){
  float rho = length(vQ);
  if (rho > 1.) discard;
  float ang = atan(vQ.y, vQ.x);
  vec2 dir = vec2(cos(ang), sin(ang));
  // Rayleigh-Taylor fingers make the outer edge lumpy rather than a perfect circle.
  float lump = fbm(vec3(dir * 2.1, seed)) * .85 + fbm(vec3(dir * 6.3, seed + 3.)) * .35;
  float outer = .74 + .24 * lump;
  float x = rho / outer;
  float k = 1. - thickness;
  // Path length through a thin spherical shell, seen in projection: brightest just inside the rim.
  float shell = sqrt(max(0., 1. - x * x)) - sqrt(max(0., k * k - x * x));
  shell /= sqrt(1. - k * k);
  shell *= 1. - smoothstep(.96, 1.04, x);
  // Filaments (ridged noise) and dense knots drifting slowly through the shell.
  vec3 fp = vec3(vQ * 3.3, seed + time * .035);
  float ridge = pow(1. - abs(fbm(fp) * 2. - 1.), 5.);
  float fine = pow(1. - abs(fbm(fp * 2.2 + 4.) * 2. - 1.), 8.);
  float knots = smoothstep(.6, .88, fbm(vec3(vQ * 7.5, seed * 1.7)));
  float structure = .06 + ridge * 1.05 + fine * .55 + knots * .45;
  float b = shell * structure;
  // White-hot at first, then hydrogen red at the rim with oxygen teal in the interior filaments.
  vec3 hot = mix(vec3(1., .78, .5), vec3(.92, .96, 1.), clamp(shell * 1.1, 0., 1.));
  vec3 red = mix(vec3(.95, .2, .12), vec3(1., .42, .28), ridge);
  vec3 teal = vec3(.28, .85, .9);
  vec3 aged = mix(red, teal, smoothstep(.5, .92, 1. - x) * .75 + fine * .25);
  vec3 color = mix(hot, aged, smoothstep(.03, .24, life));
  float alpha = b * opacity;
  if (alpha < .004) discard;
  gl_FragColor = vec4(color * (.7 + ridge * .5), alpha);
}`;

const EJECTA_VERTEX = `attribute float aSize;attribute float aHeat;attribute float aDelay;
uniform float life;uniform float scale;
varying float vT;varying float vShow;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  // Each clump cools as it flies; late launchers stay hidden until they leave.
  vT = aHeat * exp(-max(0., life - aDelay) * 3.2);
  vShow = step(aDelay, life);
  gl_PointSize = clamp(aSize * scale / -mv.z, 1., 22.);
  gl_Position = projectionMatrix * mv;
}`;

const EJECTA_FRAGMENT = `varying float vT;varying float vShow;uniform float opacity;
vec3 heat(float t){t=clamp(t,0.,1.);return vec3(min(1.,.25+t*2.2),clamp(t*1.5-.15,0.,1.),clamp(t*2.-1.,0.,1.));}
void main(){
  float d = length(gl_PointCoord - .5);
  float a = smoothstep(.5, .05, d) * opacity * vShow;
  if (a < .01) discard;
  gl_FragColor = vec4(heat(vT) * (.65 + vT * .6), a);
}`;

function quadMaterial(fragmentShader: string, uniforms: Record<string, THREE.IUniform>) {
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: QUAD_VERTEX,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
}
function billboard(material: THREE.ShaderMaterial) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  mesh.raycast = () => {};
  return mesh;
}
function faceCamera(...meshes: THREE.Object3D[]) {
  for (const mesh of meshes) mesh.quaternion.copy(camera.quaternion);
}
function gentle() {
  return app.effectsMode === 'gentle' ? 0.55 : 1;
}

/** A churning fireball that cools as it grows. Used for violent impacts; the supernova builds its own. */
export function impactFireball(position: THREE.Vector3, size: number, duration = 1.8) {
  const material = quadMaterial(FIREBALL_FRAGMENT, {
      time: { value: 0 },
      seed: { value: Math.random() * 40 },
      temperature: { value: 1 },
      opacity: { value: 1 },
    }),
    ball = billboard(material);
  ball.position.copy(position);
  scene.add(ball);
  transients.push({
    object: ball,
    age: 0,
    duration,
    update: (life, dt) => {
      faceCamera(ball);
      material.uniforms.time.value += dt;
      material.uniforms.temperature.value = Math.pow(1 - life, 1.4);
      material.uniforms.opacity.value = Math.pow(1 - life, 1.1) * gentle();
      ball.scale.setScalar(size * (0.35 + Math.pow(life, 0.45) * 1.4));
    },
  });
}

function ejectaCloud(count: number, seed: number) {
  const positions = new Float32Array(count * 3),
    sizes = new Float32Array(count),
    heats = new Float32Array(count),
    delays = new Float32Array(count),
    velocities: THREE.Vector3[] = [];
  // A few plume axes make the ejecta lopsided, as real explosions are.
  const axes = Array.from({ length: 4 }, (_, i) =>
    new THREE.Vector3(Math.cos(seed + i * 2.29), (Math.random() - 0.5) * 0.9, Math.sin(seed + i * 2.29)).normalize(),
  );
  for (let i = 0; i < count; i++) {
    const plume = i % 3 !== 0,
      direction = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
    if (plume)
      direction
        .multiplyScalar(0.7)
        .add(axes[i % axes.length])
        .normalize();
    const speed = (plume ? 9 : 5) + Math.random() * (plume ? 20 : 12);
    velocities.push(direction.multiplyScalar(speed));
    sizes[i] = (isCompact ? 0.9 : 1.15) * (0.4 + Math.random() * Math.random() * 1.6);
    heats[i] = 0.55 + Math.random() * 0.45;
    delays[i] = Math.random() * 0.06;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aHeat', new THREE.BufferAttribute(heats, 1));
  geometry.setAttribute('aDelay', new THREE.BufferAttribute(delays, 1));
  const material = new THREE.ShaderMaterial({
      uniforms: { life: { value: 0 }, scale: { value: 260 }, opacity: { value: 1 } },
      vertexShader: EJECTA_VERTEX,
      fragmentShader: EJECTA_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    }),
    points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return { points, material, velocities, delays };
}

/**
 * Core-collapse supernova: breakout flash, cooling fireball, a lumpy filamentary blast shell that lingers as a
 * fading remnant, and asymmetric ejecta. `triggerFlash` drives the screen-wide flash owned by effects.ts.
 */
export function supernovaBlast(position: THREE.Vector3, triggerFlash: (intensity: number) => void) {
  triggerFlash(isCompact ? 1.1 : 1.3);
  const root = new THREE.Group(),
    seed = Math.random() * 40,
    fade = gentle();
  root.position.copy(position);

  const breakout = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: coronaTexture('#f4f8ff', 91),
      transparent: true,
      opacity: 1,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    }),
  );
  breakout.scale.setScalar(8);
  root.add(breakout);

  const fireballMaterial = quadMaterial(FIREBALL_FRAGMENT, {
      time: { value: 0 },
      seed: { value: seed },
      temperature: { value: 1 },
      opacity: { value: 1 },
    }),
    fireball = billboard(fireballMaterial);
  root.add(fireball);

  const shellMaterial = quadMaterial(SHELL_FRAGMENT, {
      time: { value: 0 },
      seed: { value: seed + 11 },
      life: { value: 0 },
      opacity: { value: 0 },
      thickness: { value: 0.22 },
    }),
    shell = billboard(shellMaterial);
  root.add(shell);

  const count = Math.floor((isCompact ? 380 : 900) * fade),
    ejecta = ejectaCloud(count, seed);
  root.add(ejecta.points);

  scene.add(root);
  const duration = 14;
  transients.push({
    object: root,
    age: 0,
    duration,
    update: (life, dt) => {
      const seconds = life * duration;
      faceCamera(fireball, shell);
      // Breakout: a sub-second blue-white spike.
      const breakoutMaterial = breakout.material as THREE.SpriteMaterial;
      breakoutMaterial.opacity = Math.pow(Math.max(0, 1 - seconds / 0.9), 2.2);
      breakout.scale.setScalar(8 + seconds * 26);
      // Fireball: grows fast, then cools and thins over about four seconds.
      const ballLife = Math.min(1, seconds / 4.2);
      fireballMaterial.uniforms.time.value += dt;
      fireballMaterial.uniforms.temperature.value = Math.pow(1 - ballLife, 1.25);
      fireballMaterial.uniforms.opacity.value = Math.pow(1 - ballLife, 1.3) * fade;
      fireball.scale.setScalar(2.5 + Math.pow(ballLife, 0.5) * 11);
      // Blast shell: decelerating expansion; fades in behind the fireball and lingers as the remnant.
      shellMaterial.uniforms.time.value += dt;
      shellMaterial.uniforms.life.value = life;
      shellMaterial.uniforms.thickness.value = 0.16 + life * 0.14;
      shellMaterial.uniforms.opacity.value =
        THREE.MathUtils.smoothstep(seconds, 0.3, 1.6) * Math.pow(1 - life, 1.1) * 0.5 * fade;
      shell.scale.setScalar(4 + Math.pow(seconds, 0.72) * 9.5);
      // Ejecta: drag slows the clumps; they cool in the shader and fade with the shell.
      const attr = ejecta.points.geometry.getAttribute('position') as THREE.BufferAttribute,
        drag = Math.exp(-dt * 0.35),
        ejectaLife = Math.min(1, seconds / 6);
      for (let i = 0; i < ejecta.velocities.length; i++) {
        if (ejectaLife < ejecta.delays[i]) continue;
        const v = ejecta.velocities[i];
        attr.setXYZ(i, attr.getX(i) + v.x * dt, attr.getY(i) + v.y * dt, attr.getZ(i) + v.z * dt);
        v.multiplyScalar(drag);
      }
      attr.needsUpdate = true;
      ejecta.material.uniforms.life.value = ejectaLife;
      ejecta.material.uniforms.opacity.value = Math.pow(1 - Math.min(1, seconds / 9), 1.2) * fade;
    },
  });
}

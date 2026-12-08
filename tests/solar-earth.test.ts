import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const read = (path: string) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const solar = read('public/atlas/solar.js');
const earthShader = solar.slice(solar.indexOf('function earthMat()'), solar.indexOf('function ringMat('));
function runtime() {
  const listeners: Record<string, (event: { persisted: boolean }) => void> = {};
  const label = { textContent: '' };
  const context = vm.createContext({
    console: { warn() {} },
    document: { getElementById: () => label },
    addEventListener: (name: string, fn: (event: { persisted: boolean }) => void) => {
      listeners[name] = fn;
    },
  });
  vm.runInContext(read('public/vendor/three-r128/three.min.js'), context);
  vm.runInContext(read('public/atlas/solar-earth.js'), context);
  const { THREE, SolarEarth } = context;
  const pending: any[] = [];
  const loader = {
    load(file: string, ok: (t: any) => void, progress: unknown, fail: () => void) {
      const texture = new THREE.Texture();
      const request = { file, texture, disposals: 0, ok, fail };
      texture.addEventListener('dispose', () => request.disposals++);
      pending.push(request);
      return texture;
    },
  };
  function finish(failed = -1, width = 2048) {
    pending.forEach((request, i) => {
      if (i === failed) request.fail();
      else {
        request.texture.image = { width, height: width / 2 };
        request.ok(request.texture);
      }
    });
  }
  return { THREE, SolarEarth, pending, loader, finish, listeners, label };
}

test('Earth descending transitions use ordered edges and preserve endpoints and midpoint', () => {
  const smoothstep = (a: number, b: number, x: number) => {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  // Evaluate the actual scalar shader expressions, not a duplicate mask formula.
  const expressions = [
    {
      source: earthShader.match(/\(1\.-smoothstep\(\.2,\.45,encodedDay.g\)\)/)?.[0],
      input: 'encodedDay.g',
      a: 0.2,
      b: 0.45,
    },
    { source: earthShader.match(/\(1\.-smoothstep\(-\.18,\.12,d\)\)/)?.[0], input: 'd', a: -0.18, b: 0.12 },
  ];
  for (const { source, input, a, b } of expressions) {
    assert.ok(source);
    const evaluate = new Function('smoothstep', 'x', 'return ' + source.replace(input, 'x'));
    for (const [x, expected] of [
      [a - 1, 1],
      [a, 1],
      [(a + b) / 2, 0.5],
      [b, 0],
      [b + 1, 0],
    ]) {
      assert.ok(Math.abs(evaluate(smoothstep, x) - expected) < 1e-12);
    }
  }
  for (const match of earthShader.matchAll(/smoothstep\(([-.\d]+),([-.\d]+),/g)) {
    assert.ok(Number(match[1]) < Number(match[2]));
  }
});

test('reference Earth admits one bounded tier for desktop, compact and low memory', () => {
  const { SolarEarth: api } = runtime();
  assert.equal(api.selectWidth(), 2048);
  assert.equal(api.selectWidth({ coarse: true }), 1024);
  assert.equal(api.selectWidth({ deviceMemory: 2 }), 1024);
  assert.equal(api.selectWidth({ maxTextureSize: 1024 }), 1024);
  assert.equal(api.selectWidth({ maxTextureSize: 512 }), 0);
  assert.equal(api.allocation(2048).gpuBytes, 32 * 1024 * 1024);
  assert.equal(api.allocation(1024).gpuBytes, 8 * 1024 * 1024);
  assert.equal(api.allocation(2048).cpuBytes, 24 * 1024 * 1024);
  assert.ok(api.CLOUD_RADIUS > 1 && api.CLOUD_RADIUS < 1.002);
});

test('r128 color path decodes color once, keeps masks linear and encodes output once', async () => {
  const { THREE, SolarEarth: api, loader, finish } = runtime();
  assert.equal(THREE.REVISION, '128');
  const reference = api.create(THREE, loader);
  finish();
  const { surface, ocean, cloud } = await reference.ready;
  assert.equal(surface.map.encoding, THREE.sRGBEncoding);
  assert.equal(ocean.map, surface.map);
  assert.notEqual(ocean.alphaMap, surface.map);
  assert.equal(ocean.alphaMap.encoding, THREE.LinearEncoding);
  assert.equal(cloud.alphaMap.encoding, THREE.LinearEncoding);
  assert.equal(cloud.map, null);
  assert.equal(surface.metalness, 0);
  assert.equal(ocean.metalness, 0);
  assert.ok(ocean.roughness > 0 && ocean.roughness < surface.roughness);
  const gray = new THREE.Color(0.5, 0.5, 0.5).convertSRGBToLinear();
  assert.ok(Math.abs(gray.r - 0.21404114) < 1e-6);
  // r128 uses an approximate 0.41666 inverse exponent (about 5.7e-6 error here).
  assert.ok(Math.abs(gray.convertLinearToSRGB().r - 0.5) < 1e-5);
  assert.equal(THREE.ShaderChunk.map_fragment.match(/mapTexelToLinear/g).length, 1);
  assert.equal(THREE.ShaderLib.standard.fragmentShader.match(/#include <encodings_fragment>/g).length, 1);
  assert.match(THREE.ShaderChunk.encodings_fragment, /linearToOutputTexel/);
  assert.doesNotMatch(THREE.ShaderChunk.alphamap_fragment, /ToLinear/);
  assert.equal(earthShader.match(/#include <encodings_fragment>/g)?.length, 1);
  assert.match(earthShader, /sRGBToLinear\(vec4\(encodedDay,1\.\)\)/);
  assert.match(earthShader, /sRGBToLinear\(texture2D\(night,vUv\)\)/);
  // Changing color data cannot change the material identity map.
  const mask = ocean.alphaMap;
  surface.map.image = { width: 2048, height: 1024, color: 'red' };
  assert.equal(ocean.alphaMap, mask);
  reference.dispose();
});

test('missing maps, wrong dimensions and cancellation dispose every admitted texture', async () => {
  for (const mode of ['missing', 'dimensions', 'cancel']) {
    const { THREE, SolarEarth: api, loader, pending, finish } = runtime();
    const reference = api.create(THREE, loader);
    if (mode === 'cancel') reference.dispose();
    finish(mode === 'missing' ? 1 : -1, mode === 'dimensions' ? 4096 : 2048);
    await assert.rejects(reference.ready);
    reference.dispose();
    assert.equal(pending.length, 3);
    for (const request of pending) {
      assert.equal(request.disposals, 1);
      assert.equal(request.texture.image, null);
    }
  }
});

test('successful reference disposes shared textures and materials exactly once', async () => {
  const { THREE, SolarEarth: api, loader, pending, finish } = runtime();
  const reference = api.create(THREE, loader);
  finish();
  const materials = Object.values(await reference.ready) as any[];
  let disposedMaterials = 0;
  materials.forEach(material => material.addEventListener('dispose', () => disposedMaterials++));
  reference.dispose();
  reference.dispose();
  assert.equal(disposedMaterials, 3);
  assert.ok(pending.every(request => request.disposals === 1 && request.texture.image === null));
});

test('atomic install preserves an open cutaway and puts clouds over the ocean', async () => {
  const { THREE, SolarEarth: api, loader, finish, listeners, label } = runtime();
  const old = new THREE.ShaderMaterial();
  const body = {
    mat: old,
    mesh: new THREE.Mesh(new THREE.SphereGeometry(1), old),
    clouds: new THREE.Mesh(new THREE.SphereGeometry(api.CLOUD_RADIUS), new THREE.MeshStandardMaterial()),
    cut: { shells: [new THREE.Mesh(undefined, old), new THREE.Mesh(undefined, old)] },
  };
  body.mesh.visible = body.clouds.visible = false;
  let fallbacks = 0;
  const reference = api.install(body, THREE, loader, {}, () => fallbacks++);
  finish();
  const materials = await reference.ready;
  assert.equal(body.mat, materials.surface);
  assert.ok(body.cut.shells.every(shell => shell.material === materials.surface));
  assert.equal(body.mesh.visible, false);
  assert.equal(body.clouds.visible, false);
  assert.equal(body.mesh.children[0].geometry, body.mesh.geometry);
  assert.ok(body.clouds.renderOrder > body.mesh.children[0].renderOrder);
  assert.equal(fallbacks, 0);
  assert.match(label.textContent, /2001 composite/);
  listeners.pagehide({ persisted: true });
  assert.equal(reference.disposed, false);
  listeners.pagehide({ persisted: false });
  assert.equal(reference.disposed, true);
});

test('reference failure invokes labeled fallback only after the full set is reclaimed', async () => {
  const { THREE, SolarEarth: api, loader, pending, finish, label } = runtime();
  let fallbackCalls = 0;
  const reference = api.install({}, THREE, loader, {}, () => {
    fallbackCalls++;
    assert.ok(pending.every(request => request.disposals === 1));
  });
  finish(0);
  await assert.rejects(reference.ready);
  assert.equal(fallbackCalls, 1);
  assert.match(label.textContent, /procedural fallback/);
});

test('all shipped reference textures match the provenance manifest and admitted dimensions', () => {
  const base = new URL('../public/atlas/earth-reference/', import.meta.url);
  const manifest = JSON.parse(readFileSync(new URL('manifest.json', base), 'utf8'));
  assert.equal(manifest.assets.length, 6);
  assert.equal(manifest.sources.length, 3);
  for (const asset of manifest.assets) {
    const data = readFileSync(new URL(asset.file, base));
    assert.equal(createHash('sha256').update(data).digest('hex'), asset.sha256);
    assert.equal(data.length, asset.bytes);
    assert.equal(data.toString('ascii', 12, 16), 'IHDR');
    assert.equal(data.readUInt32BE(16), asset.width);
    assert.equal(data.readUInt32BE(20), asset.height);
    assert.ok([1024, 2048].includes(asset.width));
    assert.equal(asset.height, asset.width / 2);
    assert.equal(data[25], asset.encoding === 'sRGB' ? 2 : 0);
  }
});

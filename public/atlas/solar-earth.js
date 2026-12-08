/* Reference Earth for the Atlas's vendored Three.js r128 (not sandbox r180).
 * Standard materials own sRGB decode -> linear lighting -> output conversion.
 * One fixed tier, three textures, no procedural canvas or low/high cache overlap.
 * The caller owns mesh geometry; this module owns its textures and materials.
 */
(function (root) {
  'use strict';

  const FILES = {
    1024: ['earth-reference/day-1024.png', 'earth-reference/water-1024.png', 'earth-reference/clouds-1024.png'],
    2048: ['earth-reference/day-2048.png', 'earth-reference/water-2048.png', 'earth-reference/clouds-2048.png'],
  };
  const CLOUD_RADIUS = 1 + 10 / 6371; // nominal 10 km shell, not measured cloud heights
  const MAX_GPU_BYTES = 32 * 1024 * 1024;

  function selectWidth({ coarse = false, deviceMemory = 8, maxTextureSize = 2048 } = {}) {
    if (maxTextureSize < 1024) return 0;
    return coarse || deviceMemory < 4 || maxTextureSize < 2048 ? 1024 : 2048;
  }

  function allocation(width) {
    // Conservative RGBA8, including a full mip chain; decoded images additional.
    return { gpuBytes: width * (width / 2) * 4 * 3 * (4 / 3), cpuBytes: width * (width / 2) * 4 * 3 };
  }

  function create(THREE, loader, options = {}) {
    const width = selectWidth(options);
    const textures = new Set();
    const materials = new Set();
    let disposed = false;
    function dispose() {
      if (disposed) return;
      disposed = true;
      materials.forEach(material => material.dispose());
      textures.forEach(texture => {
        texture.dispose();
        texture.image = null;
      });
      textures.clear();
      materials.clear();
    }
    function load(file, color) {
      return new Promise((resolve, reject) => {
        const texture = loader.load(
          file,
          loaded => {
            if (disposed) {
              loaded.image = null;
              reject(new Error('Reference Earth disposed during load'));
              return;
            }
            if (loaded.image.width !== width || loaded.image.height !== width / 2) {
              reject(new Error('Reference Earth dimensions exceed the admitted tier'));
              return;
            }
            resolve(loaded);
          },
          undefined,
          () => reject(new Error('Reference Earth asset unavailable: ' + file)),
        );
        texture.encoding = color ? THREE.sRGBEncoding : THREE.LinearEncoding;
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        texture.anisotropy = Math.min(options.anisotropy || 1, 8);
        textures.add(texture);
      });
    }
    const ready = (async () => {
      if (!width || allocation(width).gpuBytes > MAX_GPU_BYTES) {
        throw new Error('Reference Earth texture budget unavailable');
      }
      // Wait for every request before reclaiming a failed set. Late callbacks
      // cannot install a partially loaded material or resurrect a disposed set.
      const results = await Promise.allSettled(FILES[width].map((file, i) => load(file, i === 0)));
      const failure = results.find(result => result.status === 'rejected');
      if (failure) throw failure.reason;
      if (disposed) throw new Error('Reference Earth disposed');
      const [day, water, clouds] = results.map(result => result.value);
      const surface = new THREE.MeshStandardMaterial({ map: day, roughness: 1, metalness: 0 });
      const ocean = new THREE.MeshStandardMaterial({
        map: day,
        alphaMap: water,
        transparent: true,
        depthWrite: false,
        roughness: 0.28,
        metalness: 0,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      });
      const cloud = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        alphaMap: clouds,
        transparent: true,
        depthWrite: false,
        roughness: 1,
        metalness: 0,
        opacity: 0.95,
      });
      [surface, ocean, cloud].forEach(material => materials.add(material));
      return { surface, ocean, cloud };
    })().catch(error => {
      dispose();
      throw error;
    });
    return {
      width,
      ready,
      dispose,
      get disposed() {
        return disposed;
      },
    };
  }

  function install(body, THREE, loader, options, fallback) {
    const reference = create(THREE, loader, options);
    body.earthReference = reference;
    function label(text) {
      for (const id of ['earth-source', 'dossier-earth-source']) {
        const element = root.document?.getElementById(id);
        if (element) element.textContent = text;
      }
    }
    reference.ready.then(
      ({ surface, ocean, cloud }) => {
        if (reference.disposed) return;
        const previous = body.mat;
        body.mat = body.mesh.material = surface;
        // Loading may finish while the cutaway is already open.
        body.cut?.shells.forEach(shell => {
          shell.material = surface;
        });
        previous.dispose();
        body.clouds.material.dispose();
        body.clouds.material = cloud;
        const water = new THREE.Mesh(body.mesh.geometry, ocean);
        water.name = 'Reference Earth ocean';
        water.renderOrder = 1;
        body.clouds.renderOrder = 2;
        // Sharing geometry keeps coast UVs identical. Parenting also hides the
        // ocean with the surface during cutaway, without covering its opening.
        body.mesh.add(water);
        label('Earth: NASA Blue Marble (2001 composite); clouds and lighting are illustrative.');
      },
      error => {
        if (unloaded) return;
        label('Earth: illustrative procedural fallback; reference imagery unavailable.');
        console.warn('Reference Earth:', error.message);
        fallback();
      },
    );
    let unloaded = false;
    root.addEventListener?.('pagehide', event => {
      if (event.persisted) return; // Preserve resources for back/forward cache.
      unloaded = true;
      reference.dispose();
    });
    return reference;
  }

  root.SolarEarth = { create, install, selectWidth, allocation, CLOUD_RADIUS, MAX_GPU_BYTES };
})(globalThis);

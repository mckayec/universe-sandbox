"""Build bounded reference-Earth textures from hash-pinned local source files.

Usage: python scripts/build-reference-earth.py SOURCE_DIR
Requires Pillow 13.0.0. Fetch the three source URLs in the manifest into
SOURCE_DIR as day.jpg, clouds.jpg, land.geojson before running. No network IO.
"""
import hashlib
import json
from pathlib import Path
import sys
from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/atlas/earth-reference'
SOURCE_PAGE = 'https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/'
NASA_BASE = 'https://assets.science.nasa.gov/content/dam/science/esd/eo/content-feature/bluemarble/images/'
NE_REV = 'ca96624a56bd078437bca8184e78163e5039ad19'


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main(source):
    OUT.mkdir(parents=True, exist_ok=True)
    manifest_path = OUT / 'manifest.json'
    previous = json.loads(manifest_path.read_text()) if manifest_path.exists() else None
    sources = [
        dict(file='day.jpg', url=NASA_BASE + 'land_ocean_ice_2048.jpg',
             page=SOURCE_PAGE, credit='NASA Earth Observatory; Reto Stockli and Robert Simmon',
             terms='https://www.nasa.gov/nasa-brand-center/images-and-media/'),
        dict(file='clouds.jpg', url=NASA_BASE + 'cloud_combined_2048.jpg',
             page=SOURCE_PAGE, credit='NASA Earth Observatory; Reto Stockli and Robert Simmon',
             terms='https://www.nasa.gov/nasa-brand-center/images-and-media/'),
        dict(file='land.geojson', url=f'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/{NE_REV}/geojson/ne_10m_land.geojson',
             page=f'https://github.com/nvkelso/natural-earth-vector/tree/{NE_REV}',
             credit='Natural Earth, supported by NACIS', terms='Public domain', revision=NE_REV),
    ]
    for entry in sources:
        entry['sha256'] = sha(source / entry['file'])
        if previous:
            expected = next(s for s in previous['sources'] if s['file'] == entry['file'])
            if entry['sha256'] != expected['sha256']:
                raise ValueError(f"Source hash mismatch: {entry['file']}")
    day = Image.open(source / 'day.jpg').convert('RGB')
    clouds = Image.open(source / 'clouds.jpg').convert('L')
    assert day.size == clouds.size == (2048, 1024)
    # Geographic coverage only: never infer water from surface RGB. Oversample
    # the polygon boundary; BOX downsampling gives fractional coast coverage.
    w, h = 8192, 4096
    land = Image.new('L', (w, h), 0)
    draw = ImageDraw.Draw(land)
    holes = []
    def pixels(ring):
        return [((lon + 180) / 360 * w, (90 - lat) / 180 * h) for lon, lat in ring]
    data = json.loads((source / 'land.geojson').read_text())
    for feature in data['features']:
        geom = feature['geometry']
        polygons = geom['coordinates'] if geom['type'] == 'MultiPolygon' else [geom['coordinates']]
        for poly in polygons:
            draw.polygon(pixels(poly[0]), fill=255)
            holes.extend(poly[1:])
    for ring in holes:
        draw.polygon(pixels(ring), fill=0)
    water = ImageOps.invert(land)
    assets = []
    for width in (1024, 2048):
        size = (width, width // 2)
        for name, im, encoding, resample in (
            ('day', day, 'sRGB', Image.Resampling.LANCZOS),
            ('clouds', clouds, 'linear-data', Image.Resampling.BOX),
            ('water', water, 'linear-data', Image.Resampling.BOX),
        ):
            # PNG avoids lossy mask ringing and keeps the 2K RGB source values.
            file = f'{name}-{width}.png'
            im.resize(size, resample).save(OUT / file, optimize=True)
            assets.append(dict(file=file, width=width, height=width // 2,
                               sha256=sha(OUT / file), bytes=(OUT / file).stat().st_size,
                               encoding=encoding))
    manifest = dict(schemaVersion=1, retrieved='2026-11-20',
                    projection='Equirectangular; north up; longitude -180 at left, +180 at right; u=0.5+longitude/360',
                    sources=sources, assets=assets,
                    transformations=dict(day='RGB PNG; 1024 tier resized with Lanczos; display color, not calibrated reflectance',
                                         clouds='Grayscale PNG used directly as illustrative opacity, BOX resampling; not physical optical depth',
                                         water='Rasterized Natural Earth land polygons at 8192x4096, holes cleared, inverted then BOX downsampled; geographic water coverage, not a sea-ice mask'),
                    limitations=['2001 seasonal composite, not current imagery', 'No night-light or normal map',
                                 'Water mask does not classify seasonal sea ice; all mapped water uses ocean roughness',
                                 'No cloud shadows or atmospheric scattering model'])
    manifest_path.write_text(json.dumps(manifest, indent=2) + '\n')
    print(f'Wrote {len(assets)} assets and manifest to {OUT}')


if __name__ == '__main__':
    main(Path(sys.argv[1]))

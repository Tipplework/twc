"""Prepares one finished campaign image for the site.

    python scripts/add-image.py <name> <source> [x0,y0,x1,y1] [max-width]

The box is an optional crop in fractions of the image. Writes 640, 1200 and
2000 px versions (never enlarged) to public/work/ and the size to
src/data/media.json. Camera data is stripped. Use the name in caseStudies.ts.
"""
import json, os, sys
from PIL import Image, ImageOps

Image.MAX_IMAGE_PIXELS = None
LIB = "src/data/media.json"


def make(name, source, box=None, limit=2000, quality=80):
    im = ImageOps.exif_transpose(Image.open(source)) if isinstance(source, str) else source
    im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") and "A" in im.convert("RGBA").getbands() and im.convert("RGBA").getextrema()[3][0] < 250 else "RGB")
    if box:
        im = im.crop(tuple(round(v * s) for v, s in zip(box, (im.width, im.height) * 2)))
    width = min(limit, im.width)
    sizes = sorted({w for w in (640, 1200) if w < width} | {width})
    for w in sizes:
        out = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if w != im.width else im
        out.save(f"public/work/{name}-{w}.webp", quality=quality, method=5)
    return {"w": width, "h": round(im.height * width / im.width), "s": sizes}


def record(entries):
    lib = json.load(open(LIB))
    lib.update(entries)
    json.dump(lib, open(LIB, "w"), indent=1)


if __name__ == "__main__":
    a = sys.argv[1:]
    crop = tuple(float(v) for v in a[2].split(",")) if len(a) > 2 and a[2] != "-" else None
    record({a[0]: make(a[0], a[1], crop, int(a[3]) if len(a) > 3 else 2000)})
    print("added", a[0])

"""Turns one piece of client artwork into the site's single-colour logo.

    python scripts/add-logo.py <brand-id> <source.png|jpg|webp|svg-render> [mode] [x0,y0,x1,y1]

mode  alpha  transparent artwork, every visible part counts (default)
      dark   dark artwork on a light background
      light  light artwork on a dark background
      tone   transparent artwork whose inner light areas should stay visible
box   optional crop, in fractions of the image

Writes public/clients/<brand-id>.webp and its size to src/data/logos.json.
"""
import json, sys
from PIL import Image, ImageChops

Image.MAX_IMAGE_PIXELS = None
WIDTH, LIB = 720, "src/data/logos.json"


def ramp(img, low, high):
    return img.point(lambda v: max(0, min(255, round((v - low) * 255 / (high - low)))))


def make(name, source, mode="alpha", box=None, cut=(70, 190)):
    im = (Image.open(source) if isinstance(source, str) else source).convert("RGBA")
    if box:
        im = im.crop(tuple(round(v * s) for v, s in zip(box, (im.width, im.height) * 2)))
    alpha = im.getchannel("A")
    flat = Image.new("RGB", im.size, "black" if mode == "light" else "white")
    flat.paste(im, (0, 0), im)
    luma = flat.convert("L")
    if mode == "light":
        mask = ramp(luma, *cut)
    elif mode == "dark":
        mask = ramp(ImageChops.invert(luma), *cut)
    elif mode == "tone":
        mask = ImageChops.multiply(alpha, luma.point(lambda v: 255 if v < 150 else max(70, round(255 - (v - 150) * 1.8))))
    else:
        mask = alpha
    mask = mask.crop(mask.point(lambda v: 255 if v > 80 else 0).getbbox())
    k = min(WIDTH / mask.width, 560 / mask.height)
    mask = mask.resize((max(1, round(mask.width * k)), max(1, round(mask.height * k))), Image.LANCZOS)
    if k > 1.4 and mode != "tone":  # enlarged artwork: firm the edge up again
        mask = ramp(mask, 64, 192)
    out = Image.new("RGBA", mask.size, (0, 0, 0, 0))
    out.putalpha(mask)
    out.save(f"public/clients/{name}.webp", quality=88, method=6)
    lib = json.load(open(LIB))
    lib[name] = {"w": mask.width, "h": mask.height, "ink": round(sum(mask.histogram()[128:]) / (mask.width * mask.height), 2)}
    json.dump(dict(sorted(lib.items())), open(LIB, "w"), indent=1)
    return k


if __name__ == "__main__":
    args = sys.argv[1:]
    crop = tuple(float(v) for v in args[3].split(",")) if len(args) > 3 else None
    print(f"scaled by {make(args[0], args[1], args[2] if len(args) > 2 else 'alpha', crop):.2f}")

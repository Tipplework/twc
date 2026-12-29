"""Builds the single-colour client logo set in public/clients/ from artwork in the repo.

"light" sources are white marks on dark campaign tiles, lifted by luminance, so
they come out several times sharper than the small PNGs. "alpha" sources are
transparent PNGs. "dark" sources are dark marks on white.

    python scripts/build-logos.py
"""
import io, json, subprocess
from PIL import Image, ImageChops, ImageFilter

Image.MAX_IMAGE_PIXELS = None
UP = "public/lovable-uploads/"
# name: (source, mode, search box as fractions, low/high luminance cut)
LOGOS = {
    "york": ("YORK.webp", "light", (.28, .22, .74, .58), (150, 215)),
    "rasa": ("RASA.webp", "light", (.22, .18, .80, .56), (170, 225)),
    "the-source": ("SOURCE.webp", "light", (.26, .16, .74, .64), (205, 245)),
    "naar": ("NAAR.webp", "light", (.26, .24, .74, .50), (150, 215)),
    "provogue": ("PROVOGUE.webp", "light", (.22, .29, .78, .49), (236, 252)),
    "sprig": ("SPRIG.webp", "light", (.20, .28, .80, .46), (105, 150)),
    "zomato": ("ZOMATO.webp", "light", (.22, .26, .78, .50), (190, 235)),
    "buns-and-slices": ("BS.webp", "light", (.10, .25, .90, .60), (150, 215)),
    "momo-land": ("ML.webp", "light", (.20, .20, .80, .65), (150, 215)),
    "estate-monkeys": ("EM.webp", "light", (.18, .16, .82, .58), (205, 245)),
    "space": ("SPACE.webp", "light", (.18, .30, .82, .52), (170, 225)),
    "paul-and-mike": ("PM.webp", "light", (.28, .14, .72, .58), (196, 230)),
    "forbes": ("FORBES.png", "cutout", None, None),
    "sulafest": ("SULAFEST.png", "tone", None, None),
    "vliv": ("VLIV.png", "alpha", None, None),
    "zealo": ("ZEALO.png", "alpha", None, None),
    "dsg": ("DSG.png", "alpha", None, None),
    "elaan": ("elaan.png", "alpha", None, None),
    "matero": ("matero.png", "alpha", None, None),
    "shakacan": ("shakacan.png", "alpha", None, None),
    "kiddopia": ("kiddopia.png", "alpha", None, None),
    "copper-grillhouse": ("coppergrillhouse.png", "alpha", None, None),
    "british-brewing": ("Britishbrewingcompany.png", "dark", None, (110, 235)),
    "sula": ("SULA.png", "tone", None, None),
    "beyond": ("Beyond.png", "alpha", None, None),
}

def original(name):
    return Image.open(io.BytesIO(subprocess.run(["git", "show", f"HEAD:{UP}{name}"], capture_output=True, check=True).stdout))

def ramp(img, low, high):
    return img.point(lambda v: max(0, min(255, round((v - low) * 255 / (high - low)))))

out = {}
for name, (src, mode, box, cut) in LOGOS.items():
    im = original(src)
    if box: im = im.crop((round(box[0]*im.width), round(box[1]*im.height), round(box[2]*im.width), round(box[3]*im.height)))
    if mode == "light":  # brightest channel, so coloured details survive
        r, g, b = im.convert("RGB").split(); mask = ramp(ImageChops.lighter(ImageChops.lighter(r, g), b) if name == "sprig" else im.convert("RGB").convert("L"), *cut)
    elif mode == "dark":
        base = Image.new("RGB", im.size, "white"); base.paste(im.convert("RGB"), (0, 0), im.convert("RGBA").split()[3])
        mask = ramp(base.convert("L").point(lambda v: 255 - v), 255 - cut[1], 255 - cut[0])
    else:
        rgba = im.convert("RGBA"); mask = rgba.split()[3]
        if mode in ("tone", "cutout"):  # keep the light parts of a colour mark readable
            floor, slope = (110, 1.5) if mode == "tone" else (0, 2.4)
            tone = rgba.convert("RGB").convert("L").point(lambda v: 255 if v < 140 else max(floor, round(255 - (v - 140) * slope)))
            mask = ImageChops.multiply(mask, tone)
    bounds = mask.point(lambda v: 255 if v > 90 else 0).filter(ImageFilter.MedianFilter(5) if mode == "light" else ImageFilter.MedianFilter(1)).getbbox()
    mask = mask.crop(bounds)
    if mask.width < 480:  # smooth enlargement for the small originals
        k = 480 / mask.width; mask = ramp(mask.resize((480, round(mask.height * k)), Image.BICUBIC), 70, 185) if mode == "alpha" else mask.resize((480, round(mask.height * k)), Image.BICUBIC)
    elif mask.width > 640: mask = mask.resize((640, round(mask.height * 640 / mask.width)), Image.LANCZOS)
    final = Image.new("RGBA", mask.size, (0, 0, 0, 0)); final.putalpha(mask)
    final.save(f"public/clients/{name}.webp", quality=90, method=6)
    ink = sum(mask.histogram()[128:]) / (mask.width * mask.height)
    out[name] = {"w": mask.width, "h": mask.height, "ink": round(ink, 2)}
json.dump(out, open("src/data/logos.json", "w"), separators=(",", ":"))
print(len(out), "logos")

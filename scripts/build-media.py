"""Cuts individual deliverables out of the full-size campaign boards.

Reads originals from git rather than the working tree, because several boards
differ from their tiles only by letter case (SULA.webp / Sula.webp) and collide
on Windows and macOS. Output: public/work/<name>-<width>.webp + src/data/media.json

    python scripts/build-media.py            # everything
    python scripts/build-media.py sula       # names starting with "sula"
"""
import concurrent.futures as cf, functools, io, json, os, subprocess, sys
from PIL import Image, ImageFilter

Image.MAX_IMAGE_PIXELS = None
UP = "public/lovable-uploads/"
WIDTHS = (640, 1200, 2000)
BOARD_WIDTHS = (800, 1600)

# name: (source file, view width used to measure, (x0, y0, x1, y1) in that view, or None for the whole image)
CUTS = {
    "sulafest-crowd": ("3756d2b7-2e14-40de-b2de-46d831d20737.png", None, None),
    "sulafest-day": ("9c0583f2-3538-4023-9bd4-bf24755d0d62.png", None, None),
    "sulafest-night": ("b6a09252-c4ed-4f12-a703-c5efa9631b10.png", 1215, (0, 0, 1215, 856)),
    "sulafest-stage": ("Sulafest.webp", 394, (14, 306, 246, 466)),
    "sulafest-canopy": ("Sulafest.webp", 394, (245, 209, 375, 294)),
    "sula-bottles": ("Sula.webp", 394, (158, 150, 394, 460)),
    "sula-sorbet": ("Sula.webp", 394, (30, 514, 157, 704)),
    "sula-cans": ("Sula.webp", 394, (35, 360, 153, 507)),
    "sula-boarding": ("Sula.webp", 394, (177, 814, 380, 899)),
    "sula-glorifier": ("Sula.webp", 394, (21, 813, 167, 916)),
    "sprig-jars": ("Sprig.webp", 394, (60, 118, 394, 312)),
    "sprig-cake": ("Sprig.webp", 394, (100, 709, 193, 777)),
    "sprig-pancakes": ("Sprig.webp", 394, (198, 709, 290, 777)),
    "sprig-grid": ("Sprig.webp", 394, (17, 407, 228, 689)),
    "sprig-banner": ("Sprig.webp", 394, (10, 316, 385, 387)),
    "provogue-street": ("Provogue.webp", 373, (112, 150, 254, 424)),
    "provogue-yellow": ("Provogue.webp", 373, (15, 341, 129, 511)),
    "provogue-desert": ("Provogue.webp", 373, (15, 639, 254, 734)),
    "provogue-pink": ("Provogue.webp", 373, (135, 427, 250, 631)),
    "provogue-launch": ("Provogue.webp", 373, (136, 740, 364, 827)),
    "forbes-laptop": ("Forbes.webp", 394, (40, 215, 212, 398)),
    "forbes-phones": ("Forbes.webp", 394, (14, 416, 296, 594)),
    "forbes-magazine": ("Forbes.webp", 394, (36, 604, 350, 792)),
    "naar-kitchen": ("Naar.webp", 394, (0, 140, 394, 250)),
    "naar-maz": ("Naar.webp", 394, (20, 366, 188, 515)),
    "naar-grid": ("Naar.webp", 394, (198, 512, 373, 742)),
    "zomato-flyer": ("Zomato.webp", 394, (70, 124, 394, 382)),
    "zomato-posters": ("Zomato.webp", 394, (28, 672, 216, 800)),
    "paulmike-popcorn": ("Paulandmike.webp", 394, (98, 188, 394, 402)),
    "paulmike-booth": ("Paulandmike.webp", 394, (138, 645, 280, 752)),
    "paulmike-tree": ("Paulandmike.webp", 394, (17, 749, 114, 893)),
    "paulmike-kunafa": ("Paulandmike.webp", 394, (292, 529, 377, 635)),
    "paulmike-barks": ("Paulandmike.webp", 394, (200, 529, 285, 635)),
    "paulmike-dates": ("Paulandmike.webp", 394, (200, 436, 285, 520)),
    "paulmike-feed": ("Paulandmike.webp", 394, (17, 405, 190, 636)),
    "beyond-aerial": ("Beyondbysula.webp", 324, (0, 130, 324, 215)),
    "beyond-candle": ("Beyondbysula.webp", 324, (9, 306, 101, 442)),
    "dsg-booth": ("Dsg.webp", 324, (12, 195, 160, 322)),
    "dsg-stage": ("Dsg.webp", 324, (62, 322, 308, 414)),
    "dsg-entrance": ("Dsg.webp", 324, (46, 424, 290, 540)),
    "estate-cherries": ("Estatemonkeys.webp", 324, (0, 138, 324, 279)),
    "estate-pouch": ("Estatemonkeys.webp", 324, (209, 387, 306, 485)),
    "estate-bag": ("Estatemonkeys.webp", 324, (209, 577, 306, 697)),
    "estate-boxes": ("Estatemonkeys.webp", 324, (105, 617, 203, 697)),
    "space-craze": ("Spacecoffee.webp", 324, (50, 100, 212, 300)),
    "space-hyperdrive": ("Spacecoffee.webp", 324, (13, 313, 175, 417)),
    "space-capsules": ("Spacecoffee.webp", 324, (9, 430, 180, 517)),
    "space-dip": ("Spacecoffee.webp", 324, (9, 529, 187, 679)),
    "space-boxes": ("Spacecoffee.webp", 324, (191, 602, 313, 703)),
    "sourcewines-basket": ("Thesource.webp", 324, (0, 136, 324, 260)),
    "sourcewines-landmark": ("Thesource.webp", 324, (13, 262, 116, 414)),
    "sourcewines-glorifier": ("Thesource.webp", 324, (207, 526, 318, 638)),
    "sourcewines-totes": ("Thesource.webp", 324, (17, 678, 158, 747)),
    "source-vineyard": ("Thesourceatsula.webp", 324, (0, 138, 324, 218)),
    "source-arch": ("Thesourceatsula.webp", 324, (102, 380, 182, 486)),
    "source-rows": ("Thesourceatsula.webp", 324, (185, 385, 304, 484)),
    "source-stationery": ("Thesourceatsula.webp", 324, (20, 222, 304, 378)),
    "momoland": ("ML.webp", None, None),
    "buns-board": ("Bunsandslices.jpg", None, None),
    "buns-interior": ("Bunsandslices.jpg", 374, (138, 40, 223, 104)),
    "york-cellar": ("YORK.webp", None, None),
    "rasa-bottles": ("RASA.webp", None, None),
    # complete boards, shown at the end of each case study
    "board-sula": ("Sula.webp", None, None),
    "board-sprig": ("Sprig.webp", None, None),
    "board-provogue": ("Provogue.webp", None, None),
    "board-forbes": ("Forbes.webp", None, None),
    "board-naar": ("Naar.webp", None, None),
    "board-zomato": ("Zomato.webp", None, None),
    "board-sulafest": ("Sulafest.webp", None, None),
    "board-paulmike": ("Paulandmike.webp", None, None),
    "board-beyond": ("Beyondbysula.webp", None, None),
    "board-dsg": ("Dsg.webp", None, None),
    "board-estate": ("Estatemonkeys.webp", None, None),
    "board-space": ("Spacecoffee.webp", None, None),
    "board-sourcewines": ("Thesource.webp", None, None),
    "board-sourceresort": ("Thesourceatsula.webp", None, None),
}

RETOUCH = {"sprig-jars": [(1945, 1325, 275, 62, 0, 70), (2715, 990, 88, 48, -90, 0), (1945, 980, 96, 50, 0, 62)]}

@functools.lru_cache(maxsize=None)
def original(name):
    data = subprocess.run(["git", "show", f"HEAD:{UP}{name}"], capture_output=True, check=True).stdout
    return data

def work(group):
    src, names = group
    image = Image.open(io.BytesIO(original(src))).convert("RGB")
    out = {}
    for name in names:
        _, view, box = CUTS[name]
        cut = image if box is None else image.crop(tuple(round(v * image.width / view) + e for v, e in zip(box, (9, 9, -9, -9))))
        for x, y, w, h, dx, dy in RETOUCH.get(name, ()):  # small captions printed over the photo on the board
            soft = Image.new("L", (w, h), 0); soft.paste(255, (6, 6, w - 6, h - 6))
            cut.paste(cut.crop((x + dx, y + dy, x + dx + w, y + dy + h)), (x, y), soft.filter(ImageFilter.GaussianBlur(3)))
        widths = [w for w in (BOARD_WIDTHS if name.startswith("board-") else WIDTHS) if w < cut.width]
        if not name.startswith("board-") and (not widths or cut.width < WIDTHS[-1] and cut.width - widths[-1] > 60):
            widths.append(cut.width)
        for w in widths:
            cut.resize((w, round(cut.height * w / cut.width)), Image.LANCZOS).save(f"public/work/{name}-{w}.webp", quality=80, method=4)
        out[name] = {"w": cut.width, "h": cut.height, "s": widths}
    return out

if __name__ == "__main__":
    prefix = sys.argv[1] if len(sys.argv) > 1 else ""
    os.makedirs("public/work", exist_ok=True); os.makedirs("src/data", exist_ok=True)
    groups = {}
    for name, (src, *_rest) in CUTS.items():
        if name.startswith(prefix): groups.setdefault(src, []).append(name)
    path = "src/data/media.json"
    media = json.load(open(path)) if os.path.exists(path) else {}
    with cf.ProcessPoolExecutor(6) as pool:
        for part in pool.map(work, groups.items()): media.update(part)
    json.dump(dict(sorted(media.items())), open(path, "w"), separators=(",", ":"))
    print(len(media), "images")

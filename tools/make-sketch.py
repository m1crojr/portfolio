"""Turn a portrait photo into the hero's pen-and-ink crosshatch sketch.

Usage:  python3 tools/make-sketch.py cutout.png assets/img/sketch.webp [width]
Needs:  pip install pillow numpy

Give it the person cut out on a transparent background (any background remover will do; the
hero's file was cut out with rembg, model u2net_human_seg), cropped to head and shoulders.
Pencil lines come from a colour-dodge of the photo; up to three layers of hatching build the
shadows, darker tones getting more layers; a light wash of the photo's own colour sits under the
ink, and the edges fade to transparent so the picture melts into the paper. The result is a
transparent WebP, 760 px wide unless a width is given, saved at falling quality until it is under 300 KB. Then set
person.sketch in assets/js/content.js to the output path.
"""

import sys

import numpy as np
from PIL import Image, ImageFilter, ImageOps

INK = np.array([26, 26, 26], dtype=np.float32)
WIDTH = 760
MAX_BYTES = 300 * 1024
# (angle in degrees, line spacing in px, tone below which this layer shows)
HATCHES = [(40, 6, 0.74), (-50, 6, 0.52), (85, 5, 0.32)]


def load(path, width=WIDTH):
    """the photo on white, and its own transparency"""
    img = ImageOps.exif_transpose(Image.open(path)).convert("RGBA")
    img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    white = Image.new("RGBA", img.size, (255, 255, 255, 255))
    white.alpha_composite(img)
    return white.convert("RGB"), img.getchannel("A")


def as_array(img):
    return np.asarray(img, dtype=np.float32) / 255.0


def tone(rgb, mask):
    """tones spread across the person alone, so a dark jacket still shows its folds"""
    solid = mask.point(lambda a: 255 if a > 128 else 0)
    eq = ImageOps.equalize(rgb.convert("L"), mask=solid)
    t = as_array(eq.filter(ImageFilter.GaussianBlur(1.5)))
    return np.where(as_array(mask) > 0.5, t, 1.0)


def pencil(rgb):
    """a colour-dodge line drawing"""
    g = as_array(rgb.convert("L"))
    inv = Image.fromarray(((1 - g) * 255).astype(np.uint8)).filter(
        ImageFilter.GaussianBlur(5)
    )
    dodge = np.clip(g / np.maximum(1 - as_array(inv), 1e-3), 0, 1)
    lines = np.clip((1 - dodge) * 2.2, 0, 1)
    return np.where(lines < 0.18, 0, lines)


def hatching(t):
    h, w = t.shape
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    rng = np.random.default_rng(3)
    noise = (rng.random((h // 10 + 1, w // 10 + 1)) * 255).astype(np.uint8)
    wobble = as_array(Image.fromarray(noise).resize((w, h), Image.BICUBIC))
    ink = np.zeros_like(t)
    for angle, gap, limit in HATCHES:
        a = np.deg2rad(angle)
        d = xx * np.cos(a) + yy * np.sin(a) + wobble * 3
        line = np.clip(1 - np.abs((d % gap) - gap / 2) / 0.7, 0, 1)
        ink = np.maximum(ink, line * np.clip((limit - t) / 0.15, 0, 1) * 0.88)
    return ink


def fade_mask(h, w):
    """opaque round the face, transparent towards every edge"""
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    dx = (xx - w / 2) / (w / 2)
    dy = (yy - h * 0.4) / (h * 0.62)
    return np.clip((1 - np.sqrt(dx**2 * 0.7 + dy**2)) / 0.3, 0, 1)


def sketch(rgb, mask):
    t = tone(rgb, mask)
    ink = np.maximum(hatching(t), pencil(rgb))
    photo = np.asarray(rgb.filter(ImageFilter.GaussianBlur(8)), dtype=np.float32)
    colour = photo * 0.7 + 255 * 0.3
    wash = np.clip((1 - t) * 0.45, 0, 0.4)
    out = colour * (1 - ink[..., None]) + INK * ink[..., None]
    alpha = np.maximum(ink, wash) * as_array(mask) * fade_mask(*t.shape)
    pixels = np.dstack([out, alpha * 255]).clip(0, 255).astype(np.uint8)
    return Image.fromarray(pixels, "RGBA")


def save(img, out):
    for quality in (82, 76, 70, 62, 54):
        img.save(out, "WEBP", quality=quality, method=6)
        with open(out, "rb") as f:
            size = len(f.read())
        if size <= MAX_BYTES:
            return size
    raise SystemExit(f"{out} is still over 300 KB; crop the photo tighter")


def main():
    if len(sys.argv) not in (3, 4):
        raise SystemExit(__doc__)
    width = int(sys.argv[3]) if len(sys.argv) == 4 else WIDTH
    size = save(sketch(*load(sys.argv[1], width)), sys.argv[2])
    print(f"{sys.argv[2]}: {size // 1024} KB")


if __name__ == "__main__":
    main()

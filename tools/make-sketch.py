"""Turn a portrait photo into the hero's pen-and-ink crosshatch sketch.

Usage:  python3 tools/make-sketch.py photo.jpg assets/img/sketch.webp
Needs:  pip install pillow numpy

Ink lines come from the photo's edges; hatching in up to four directions builds the shadows, darker
tones getting more layers. A light wash of the photo's own colour sits under the ink, and the edges
fade to transparent so the picture melts into the paper. The result is a transparent WebP, at most
900 px wide, saved at falling quality until it is under 300 KB. Then set person.sketch in
assets/js/content.js to the output path.
"""

import sys

import numpy as np
from PIL import Image, ImageFilter, ImageOps

INK = np.array([26, 26, 26], dtype=np.float32)
MAX_WIDTH = 900
MAX_BYTES = 300 * 1024
# (angle in degrees, line spacing in px, tone below which this layer shows)
HATCHES = [(45, 7, 0.78), (-45, 7, 0.58), (0, 6, 0.40), (90, 6, 0.24)]


def load(path):
    img = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    if img.width > MAX_WIDTH:
        img = img.resize(
            (MAX_WIDTH, round(img.height * MAX_WIDTH / img.width)), Image.LANCZOS
        )
    return img


def tone(img):
    grey = ImageOps.autocontrast(img.convert("L"), cutoff=1).filter(
        ImageFilter.GaussianBlur(2)
    )
    return np.asarray(grey, dtype=np.float32) / 255.0


def outlines(img):
    """dark where the photo has an edge: a difference-of-blurs pencil line"""
    grey = img.convert("L")
    fine = np.asarray(grey.filter(ImageFilter.GaussianBlur(1)), dtype=np.float32)
    wide = np.asarray(grey.filter(ImageFilter.GaussianBlur(4)), dtype=np.float32)
    edge = np.clip((wide - fine) / 18.0, 0, 1)
    return np.where(edge > 0.35, edge, 0)


def hatching(t):
    h, w = t.shape
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    rng = np.random.default_rng(7)
    wobble = (
        np.asarray(
            Image.fromarray(
                (rng.random((h // 8 + 1, w // 8 + 1)) * 255).astype(np.uint8)
            ).resize((w, h), Image.BICUBIC),
            dtype=np.float32,
        )
        / 255.0
    )
    ink = np.zeros_like(t)
    for angle, gap, limit in HATCHES:
        a = np.deg2rad(angle)
        d = xx * np.cos(a) + yy * np.sin(a) + wobble * 2.5
        line = (np.abs((d % gap) - gap / 2) < 0.75).astype(np.float32)
        strength = np.clip((limit - t) / 0.12, 0, 1)
        ink = np.maximum(ink, line * strength * 0.85)
    return ink


def fade_mask(h, w):
    """opaque in the middle, transparent towards every edge"""
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    dx = (xx - w / 2) / (w / 2)
    dy = (yy - h * 0.45) / (h / 2)
    r = np.sqrt(dx**2 * 0.9 + dy**2)
    return np.clip((1.0 - r) / 0.35, 0, 1)


def sketch(img):
    t = tone(img)
    ink = np.maximum(outlines(img), hatching(t))
    wash = 1 - t
    photo = np.asarray(img.filter(ImageFilter.GaussianBlur(6)), dtype=np.float32)
    colour = photo * 0.35 + 255 * 0.65
    alpha_wash = np.clip(wash * 0.35, 0, 0.35)
    rgb = colour * (1 - ink[..., None]) + INK * ink[..., None]
    alpha = np.maximum(ink, alpha_wash) * fade_mask(*t.shape)
    out = np.dstack([rgb, alpha * 255]).clip(0, 255).astype(np.uint8)
    return Image.fromarray(out, "RGBA")


def save(img, out):
    for quality in (86, 80, 72, 64, 56, 48):
        img.save(out, "WEBP", quality=quality, method=6)
        with open(out, "rb") as f:
            size = len(f.read())
        if size <= MAX_BYTES:
            return size
    raise SystemExit(f"{out} is still over 300 KB; try a smaller photo")


def main():
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    size = save(sketch(load(sys.argv[1])), sys.argv[2])
    print(f"{sys.argv[2]}: {size // 1024} KB")


if __name__ == "__main__":
    main()

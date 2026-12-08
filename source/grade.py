"""Evening grade for the Rawa & Yahya photos: warm, muted, highlights held
down, soft vignette. Regenerates the derived files from the client originals."""
import sys
from PIL import Image, ImageEnhance, ImageDraw, ImageFilter, ImageOps

def grade(im, sat, bright, warm, cool, hi_cap, vignette):
    im = im.convert("RGB")
    im = ImageEnhance.Color(im).enhance(sat)
    im = ImageEnhance.Brightness(im).enhance(bright)
    r, g, b = im.split()
    r = r.point(lambda v: min(255, int(v * warm)))
    b = b.point(lambda v: int(v * cool))
    # Roll off highlights so whites read as warm ivory rather than paper white.
    lut = [int(v if v < 180 else 180 + (v - 180) * (hi_cap - 180) / 75) for v in range(256)]
    im = Image.merge("RGB", (r.point(lut), g.point(lut), b.point(lut)))
    w, h = im.size
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).ellipse((-w * 0.15, -h * 0.1, w * 1.15, h * 1.1), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(min(w, h) * 0.18))
    dark = ImageEnhance.Brightness(im).enhance(1 - vignette)
    return Image.composite(im, dark, mask)

src, dst, kind = sys.argv[1], sys.argv[2], sys.argv[3]
im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
if kind == "garden":
    out = grade(im, sat=0.86, bright=0.95, warm=1.04, cool=0.9, hi_cap=238, vignette=0.28)
elif kind == "graduation":  # camera original, 4672x7008: full width, 815:880 frame
    w, h = im.size
    top = int(h * 0.06)
    im = im.crop((0, top, w, top + int(w * 880 / 815)))
    im = im.resize((1200, int(1200 * im.height / im.width)), Image.LANCZOS)
    out = grade(im, sat=0.8, bright=0.92, warm=1.05, cool=0.88, hi_cap=228, vignette=0.32)
else:  # bouquet (no longer used): midday sun, saturated flowers, a blue sign
    im = im.crop((110, 60, 925, 940))  # drops the parked motorbike and its plate
    out = grade(im, sat=0.6, bright=0.78, warm=1.08, cool=0.82, hi_cap=205, vignette=0.38)
out.save(dst, quality=86, optimize=True, progressive=True)
print(dst, out.size)

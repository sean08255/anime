"""Custom YouTube thumbnail in the Paper Passport style (the Germany design).
Usage: python3 thumb.py <project_dir>      reads <project>/thumb.json, writes youtube/<name>-thumb.jpg (1080x1920) + -thumb-16x9.jpg (1280x720)
thumb.json = {
  "bg":    "29.0",                          # time of the background frame (the big emotional payoff scene)
  "inset": {"t": "18.0", "crop": [140, 820, 1010, 1640]},   # a character close-up shown as a torn photo (crop in 1080x1920 px)
  "line1": "THE WALL FELL",                 # white, top
  "line2": "BY MISTAKE?!",                  # yellow, the hook — 2-4 words
  "tag":   "1989"                           # optional small paper tag with a red arrow to the inset
}
The frames must exist first: `pps.sh clean <name> "29.0,18.0"` (full-res renders with no captions/stickers)."""
import json, math, os, random, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
P = sys.argv[1].rstrip('/'); N = os.path.basename(P); C = json.load(open(f'{P}/thumb.json'))
FONT = f'{P}/fonts/Inter-Black.otf'; OUT = f'{P}/youtube'; os.makedirs(OUT, exist_ok=True)
fr = lambda t: Image.open(f'{P}/review/clean/t{float(t):.2f}.jpg').convert('RGB')
bgimg = fr(C['bg']); inset = fr(C['inset']['t']).crop(tuple(C['inset']['crop']))
def text(dr, xy, s, size, fill, stroke=14, anchor='mm'):
    f = ImageFont.truetype(FONT, size); x, y = xy
    dr.text((x + 8, y + 12), s, font=f, fill=(0, 0, 0, 150), anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0, 150))
    dr.text(xy, s, font=f, fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=(15, 12, 20))
def fit(s, maxw, size):
    while ImageFont.truetype(FONT, size).getlength(s) > maxw: size -= 4
    return size
def torn_photo(img, w, h, angle, border=22):
    im = img.resize((w, h), Image.LANCZOS); card = Image.new('RGBA', (w + 2 * border, h + 2 * border), (251, 243, 226, 255)); card.paste(im, (border, border))
    m = Image.new('L', card.size, 0); md = ImageDraw.Draw(m); random.seed(4); W, H = card.size; pts = []
    for x in range(0, W + 1, 18): pts.append((x, random.randint(0, 7)))
    for y in range(0, H + 1, 18): pts.append((W - random.randint(0, 7), y))
    for x in range(W, -1, -18): pts.append((x, H - random.randint(0, 7)))
    for y in range(H, -1, -18): pts.append((random.randint(0, 7), y))
    md.polygon(pts, fill=255); card.putalpha(m); return card.rotate(angle, expand=True, resample=Image.BICUBIC)
def shadowed(base, layer, pos, off=(14, 20), blur=18):
    sh = Image.new('RGBA', layer.size, (0, 0, 0, 0)); sh.putalpha(layer.split()[3].point(lambda a: int(a * 0.55)))
    base.alpha_composite(sh.filter(ImageFilter.GaussianBlur(blur)), (pos[0] + off[0], pos[1] + off[1])); base.alpha_composite(layer, pos)
def arrow(dr, p0, p1, col=(225, 40, 40), w=26):
    dr.line([p0, p1], fill=col, width=w); a = math.atan2(p1[1] - p0[1], p1[0] - p0[0]); L = 70
    dr.polygon([p1, (p1[0] - L * math.cos(a - 0.5), p1[1] - L * math.sin(a - 0.5)), (p1[0] - L * math.cos(a + 0.5), p1[1] - L * math.sin(a + 0.5))], fill=col)
iw, ih = inset.size
# vertical 1080x1920
V = Image.new('RGBA', (1080, 1920)); V.alpha_composite(ImageEnhance.Brightness(bgimg).enhance(0.95).resize((1080, 1920)).convert('RGBA'))
g = Image.new('L', (1, 1920)); [g.putpixel((0, y), int(200 * max(0, 1 - y / 760))) for y in range(1920)]
V.alpha_composite(Image.merge('RGBA', [Image.new('L', (1080, 1920), 10)] * 3 + [g.resize((1080, 1920))]))
pw = 640; shadowed(V, torn_photo(inset, pw, int(pw * ih / iw), -6), (380, 1080))
dr = ImageDraw.Draw(V)
text(dr, (540, 250), C['line1'], fit(C['line1'], 980, 150), (255, 255, 255))
text(dr, (540, 450), C['line2'], fit(C['line2'], 1000, 190), (255, 214, 64), stroke=16)
if C.get('tag'):
    dr.rounded_rectangle((70, 1150, 330, 1290), 18, fill=(251, 243, 226), outline=(30, 20, 15), width=8); text(dr, (200, 1222), C['tag'], fit(C['tag'], 220, 86), (184, 50, 45), stroke=0)
    arrow(dr, (250, 1330), (470, 1560))
V.convert('RGB').save(f'{OUT}/{N}-thumb.jpg', quality=93)
# horizontal 1280x720
H = Image.new('RGBA', (1280, 720)); H.alpha_composite(ImageEnhance.Brightness(bgimg).enhance(0.9).crop((0, 300, 1080, 907)).resize((1280, 720)).convert('RGBA'))
sh = Image.new('RGBA', (1280, 720)); sd = ImageDraw.Draw(sh); [sd.line([(x, 0), (x, 720)], fill=(10, 10, 20, int(210 * max(0, 1 - x / 760)))) for x in range(1280)]; H.alpha_composite(sh)
shadowed(H, torn_photo(inset, 430, int(430 * ih / iw), 5), (790, 230)); dr = ImageDraw.Draw(H)
text(dr, (40, 170), C['line1'], fit(C['line1'], 720, 118), (255, 255, 255), anchor='lm', stroke=12)
text(dr, (40, 330), C['line2'], fit(C['line2'], 720, 140), (255, 214, 64), anchor='lm', stroke=14)
arrow(dr, (560, 520), (790, 470), w=22)
H.convert('RGB').save(f'{OUT}/{N}-thumb-16x9.jpg', quality=93)
print(f'{OUT}/{N}-thumb.jpg', f'{OUT}/{N}-thumb-16x9.jpg')

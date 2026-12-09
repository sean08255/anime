"""Facebook Reel covers (1080x1920) for the three Batangas videos: a frame from the video,
a kit cutout of the cast (web/pfp.html), banderitas, and big Lilita One text kept in the
centre so square/4:5 crops still read.
Usage: python3 make_reel_covers.py <anime_root> <cutout_dir> <out_dir>"""
import sys, math
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance, ImageOps
root, cut, out = sys.argv[1:4]
W, H = 1080, 1920
F = f'{root}/agoncillo-watawat/fonts/LilitaOne.ttf'
INK = (43, 31, 28); YEL = (255, 210, 63); WHITE = (255, 255, 255)

def background(proj, frame, zoom=1.0, cx=0.5, cy=0.5, blur=2.5):
    im = Image.open(f'{root}/{proj}/work/frames/f{frame:04d}.jpg').convert('RGB')
    if zoom != 1.0:
        w, h = int(W / zoom), int(H / zoom); x = int((W - w) * cx); y = int((H - h) * cy)
        im = im.crop((x, y, x + w, y + h)).resize((W, H), Image.LANCZOS)
    im = ImageEnhance.Color(im).enhance(1.12).filter(ImageFilter.GaussianBlur(blur)).convert('RGBA')
    g = Image.new('L', (1, H)); [g.putpixel((0, y), int(150 * max(0, 1 - y / (H * 0.5)) ** 1.4)) for y in range(H)]
    im.alpha_composite(Image.merge('RGBA', [Image.new('L', (W, H), 0)] * 3 + [g.resize((W, H))]))
    return im

def banderitas(im):
    d = ImageDraw.Draw(im); cols = [(31, 63, 154), (196, 32, 47), (251, 248, 240), (242, 193, 78)]
    y0, sag = 34, 26
    d.line([(x, y0 + sag * math.sin(math.pi * x / W)) for x in range(-20, W + 20, 6)], fill=INK, width=5)
    for j, x in enumerate(range(30, W, 92)):
        y = y0 + sag * math.sin(math.pi * x / W)
        d.polygon([(x - 32, y), (x + 32, y), (x, y + 56)], fill=cols[j % 4], outline=INK, width=3)

def place(im, name, cx, top, scale, flip=False):
    c = Image.open(f'{cut}/{name}.png').convert('RGBA')
    if flip: c = ImageOps.mirror(c)
    bb = c.getbbox(); c = c.crop(bb); c = c.resize((int(c.width * scale), int(c.height * scale)), Image.LANCZOS)
    pad = 30; a = Image.new('L', (c.width + 2 * pad, c.height + 2 * pad), 0); a.paste(c.split()[3], (pad, pad))
    x, y = int(cx - c.width / 2) - pad, int(top) - pad
    shadow = a.filter(ImageFilter.GaussianBlur(16)).point(lambda v: int(v * 0.45))
    im.alpha_composite(Image.merge('RGBA', [Image.new('L', a.size, 0)] * 3 + [shadow]), (x + 10, y + 16))
    rim = a.filter(ImageFilter.MaxFilter(17)).filter(ImageFilter.GaussianBlur(1.2))
    im.alpha_composite(Image.merge('RGBA', [Image.new('L', a.size, 255)] * 3 + [rim]), (x, y))
    im.alpha_composite(c, (x + pad, y + pad))

def text(im, t, y, size, fill=WHITE, stroke=INK, maxw=1000, tilt=0):
    f = ImageFont.truetype(F, size)
    while ImageDraw.Draw(im).textlength(t, font=f) > maxw: size -= 4; f = ImageFont.truetype(F, size)
    sw = max(8, size // 9)
    L = Image.new('RGBA', (W, size * 2), (0, 0, 0, 0)); tw = ImageDraw.Draw(L).textlength(t, font=f)
    x = (W - tw) / 2
    sh = Image.new('RGBA', L.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).text((x + 6, size * 0.3 + 10), t, font=f, fill=(0, 0, 0, 120), stroke_width=sw, stroke_fill=(0, 0, 0, 120))
    L.alpha_composite(sh.filter(ImageFilter.GaussianBlur(7)))
    ImageDraw.Draw(L).text((x, size * 0.3), t, font=f, fill=fill, stroke_width=sw, stroke_fill=stroke)
    if tilt: L = L.rotate(tilt, resample=Image.BICUBIC, center=(W / 2, size))
    im.alpha_composite(L, (0, int(y - size * 0.3)))
    return y + size * 1.02

def pill(im, t, y, size=46, bg=INK, fg=(255, 236, 170)):
    f = ImageFont.truetype(F, size); d = ImageDraw.Draw(im); tb = d.textbbox((0, 0), t, font=f)
    pw, ph = tb[2] - tb[0] + 60, tb[3] - tb[1] + 34; x = (W - pw) // 2
    d.rounded_rectangle([x, y, x + pw, y + ph], radius=ph // 2, fill=bg + (235,), outline=(255, 236, 170), width=4)
    d.text((x + 30 - tb[0], y + 17 - tb[1]), t, font=f, fill=fg)

def save(im, name):
    im.convert('RGB').save(f'{out}/{name}', quality=92); print(name)

# 1 — Agoncillo: the sewn sun, Marcela with her needle
im = background('agoncillo-watawat', 1215, zoom=1.08, cx=0.5, cy=0.62)
place(im, 'tc_marcela_grin', 560, 1080, 0.84)
banderitas(im); pill(im, 'TAAL, BATANGAS', 178)
y = text(im, 'ANG UNANG WATAWAT', 292, 96)
y = text(im, 'TINAHI NG', y + 8, 176, fill=YEL)
text(im, 'BATANGUEÑA!', y - 6, 176, fill=YEL)
save(im, 'reel-cover-1-agoncillo.jpg')

# 2 — Tawilis: the school of fish, Lolo shocked holding one
im = background('taal-tawilis', 1890, zoom=1.0)
place(im, 'tc_lolo_fish2', 560, 1010, 0.74)
banderitas(im); pill(im, 'TAAL, BATANGAS', 178)
y = text(im, 'ISDANG DI PA NAKAKITA NG DAGAT', 292, 96)
y = text(im, 'SARDINAS', y + 8, 186, fill=WHITE)
text(im, 'SA LAWA?!', y - 6, 186, fill=YEL)
save(im, 'reel-cover-2-tawilis.jpg')

# 3 — Lipa: coffee farm, the rich don laughing
im = background('lipa-kape', 2475, zoom=1.5, cx=1.0, cy=0.4)
place(im, 'tc_don_coin4', 540, 930, 0.80)
banderitas(im); pill(im, 'LIPA, BATANGAS', 178)
y = text(im, 'ANG BAYANG', 292, 96)
y = text(im, 'PINAYAMAN', y + 8, 176, fill=WHITE)
text(im, 'NG KAPE!', y - 6, 186, fill=YEL)
save(im, 'reel-cover-3-lipa.jpg')

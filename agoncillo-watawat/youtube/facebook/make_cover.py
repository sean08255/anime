"""Facebook Page cover (1640x924): gold sun rays, banderitas, "ALAM NYO GA?" + Philippines tagline, and the cast drawn by the kit.
Cast cutouts come from web/pfp.html (transparent PNGs). Usage: python3 make_cover.py <cutout_dir> <out.png>"""
import sys, math
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps
sp, out_path = sys.argv[1], sys.argv[2]
W, H = 1640, 924; S = 2; w, h = W * S, H * S
bg = Image.new('RGB', (w, h), (233, 193, 94)); d = ImageDraw.Draw(bg)
cx, cy = int(w * 0.72), int(h * 0.52)
for i in range(32):
    a = math.radians(i * 11.25); ww = math.radians(3.6); r = w * 1.3
    d.polygon([(cx, cy), (cx + r * math.cos(a - ww), cy + r * math.sin(a - ww)), (cx + r * math.cos(a + ww), cy + r * math.sin(a + ww))], fill=(242, 208, 120) if i % 2 == 0 else (238, 201, 108))
glow = Image.new('L', (w, h), 0); ImageDraw.Draw(glow).ellipse([cx - int(h * 0.42), cy - int(h * 0.42), cx + int(h * 0.42), cy + int(h * 0.42)], fill=150); glow = glow.filter(ImageFilter.GaussianBlur(h * 0.06))
bg = Image.composite(Image.new('RGB', (w, h), (255, 244, 200)), bg, glow).convert('RGBA')
cols = [(31, 63, 154), (196, 32, 47), (251, 248, 240), (242, 193, 78)]
lay = Image.new('RGBA', (w, h), (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
for k, (y0, sag, off) in enumerate([(int(h * 0.17), int(h * 0.05), 0), (int(h * 0.15), int(h * 0.07), 70 * S)]):
    ld.line([(x, y0 + sag * math.sin(math.pi * x / w)) for x in range(-50, w + 50, 8)], fill=(43, 31, 28, 255), width=3 * S)
    for j, x in enumerate(range(off, w, 110 * S)):
        y = y0 + sag * math.sin(math.pi * x / w); tw = 38 * S; th = 62 * S
        ld.polygon([(x - tw, y), (x + tw, y), (x, y + th)], fill=cols[(j + k) % 4] + (255,), outline=(43, 31, 28, 255))
bg.alpha_composite(lay)
s = 0.31 * S; base = int(h * 0.99)
def place(name, xc, flip=False, dy=0):
    im = Image.open(f'{sp}/cast_{name}.png').convert('RGBA')
    if flip: im = ImageOps.mirror(im)
    im = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS); bb = im.getbbox()
    x = int(xc * S - (bb[0] + bb[2]) // 2); y = base - bb[3] + dy
    shd = Image.new('RGBA', im.size, (0, 0, 0, 0)); shd.putalpha(im.split()[3].point(lambda v: int(v * 0.22))); shd = shd.filter(ImageFilter.GaussianBlur(10))
    bg.alpha_composite(shd, (x + 8, y + 12)); bg.alpha_composite(im, (x, y))
place('marcela_needle', 1330); place('utoy_flag', 1520, dy=10); place('lolo_point', 1040, flip=True); place('ineng_cheer', 1205, dy=18)
F = sys.argv[3] if len(sys.argv) > 3 else 'fonts/LilitaOne.ttf'
def text(t, x, y, size, fill=(255, 255, 255), stroke=(43, 31, 28), sw=None):
    f = ImageFont.truetype(F, size * S); sw = sw or max(6, size // 9) * S
    sh = Image.new('RGBA', (w, h), (0, 0, 0, 0)); ImageDraw.Draw(sh).text((x * S + 6 * S, y * S + 8 * S), t, font=f, fill=(0, 0, 0, 90), stroke_width=sw, stroke_fill=(0, 0, 0, 90)); sh = sh.filter(ImageFilter.GaussianBlur(6))
    bg.alpha_composite(sh); ImageDraw.Draw(bg).text((x * S, y * S), t, font=f, fill=fill, stroke_width=sw, stroke_fill=stroke)
def fit(t, size, maxw):
    while ImageDraw.Draw(bg).textlength(t, font=ImageFont.truetype(F, size * S)) > maxw * S: size -= 2
    return size
def star(x, y, r, rot=0):
    pts = [(x * S + (r if i % 2 == 0 else r * 0.42) * S * math.cos(math.radians(rot - 90 + i * 36)), y * S + (r if i % 2 == 0 else r * 0.42) * S * math.sin(math.radians(rot - 90 + i * 36))) for i in range(10)]
    ImageDraw.Draw(bg).polygon(pts, fill=(255, 210, 63), outline=(43, 31, 28), width=4 * S)
text('ALAM NYO GA?', 70, 205, fit('ALAM NYO GA?', 168, 860), fill=(31, 63, 154), stroke=(255, 255, 255), sw=12 * S)
text('Mga fun facts ng', 84, 405, 74)
text('PILIPINAS!', 74, 478, fit('PILIPINAS!', 150, 760), fill=(255, 210, 63))
star(668, 452, 22, 12); star(738, 424, 28, -8); star(810, 452, 22, 18)
f = ImageFont.truetype(F, 34 * S); t = 'Kasaysayan • Lugar • Pagkain  —  ginawang animation!'
tb = ImageDraw.Draw(bg).textbbox((0, 0), t, font=f); pw = tb[2] - tb[0] + 56 * S; ph = tb[3] - tb[1] + 30 * S; px, py = 84 * S, 668 * S
ImageDraw.Draw(bg).rounded_rectangle([px, py, px + pw, py + ph], radius=ph // 2, fill=(43, 31, 28, 235))
ImageDraw.Draw(bg).text((px + 28 * S, py + 11 * S - tb[1]), t, font=f, fill=(255, 244, 200))
bg.convert('RGB').resize((W, H), Image.LANCZOS).save(out_path); print(out_path)

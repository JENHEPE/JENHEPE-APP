# Builds the Android launcher icons from resources/icon.png (the JEN HEPE logo).
from PIL import Image, ImageDraw
import os
SRC = 'resources/icon.png'
RES = os.environ.get('RES_DIR', 'android/app/src/main/res')
im = Image.open(SRC).convert('RGBA')
W = im.size[0]
bg = im.getpixel((8, 8))[:3]
hexc = '#%02X%02X%02X' % bg
lo = int(W * 0.11)
core = im.crop((lo, lo, W - lo, W - lo))          # logo with a little less empty margin
DENS = {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}
for d, s in DENS.items():
    out = f'{RES}/mipmap-{d}'
    os.makedirs(out, exist_ok=True)
    core.resize((s, s), Image.LANCZOS).save(f'{out}/ic_launcher.png')
    r = Image.new('RGBA', (s, s), bg + (255,))
    inner = int(s * 0.84)
    r.paste(core.resize((inner, inner), Image.LANCZOS), ((s - inner) // 2, (s - inner) // 2))
    m = Image.new('L', (s, s), 0)
    ImageDraw.Draw(m).ellipse((0, 0, s - 1, s - 1), fill=255)
    r.putalpha(m)
    r.save(f'{out}/ic_launcher_round.png')
    f = s * 108 // 48
    fg = Image.new('RGBA', (f, f), (0, 0, 0, 0))
    inner = int(f * 0.62)
    fg.paste(core.resize((inner, inner), Image.LANCZOS), ((f - inner) // 2, (f - inner) // 2))
    fg.save(f'{out}/ic_launcher_foreground.png')
os.makedirs(f'{RES}/values', exist_ok=True)
with open(f'{RES}/values/ic_launcher_background.xml', 'w') as fh:
    fh.write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">%s</color>\n</resources>\n' % hexc)
print('icons done, background', hexc)

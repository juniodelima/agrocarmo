"""Gera public/og-image.jpg (1200x630) da AgroCarmo: fachada à direita, texto editorial à esquerda."""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = "C:/Windows/Fonts/"
W, H = 1200, 630
INK, CREAM, GOLD, LOW = (11, 17, 13), (244, 238, 223), (212, 174, 85), (150, 150, 140)
bg = Image.new("RGB", (W, H), INK)
d = ImageDraw.Draw(bg)

# foto da fachada, recorte vertical à direita
ph = Image.open(os.path.join(ROOT, "public/images/fachada-agrocarmo-ceilandia-norte.webp")).convert("RGB")
pw, phh = 470, 630
r = max(pw / ph.width, phh / ph.height)
ph = ph.resize((int(ph.width * r) + 1, int(ph.height * r) + 1), Image.LANCZOS)
left = (ph.width - pw) // 2
ph = ph.crop((left, 0, left + pw, phh))
bg.paste(ph, (W - pw, 0))
d.line([(W - pw - 1, 0), (W - pw - 1, H)], fill=GOLD, width=2)

def font(name, size):
    try:
        return ImageFont.truetype(F + name, size)
    except OSError:
        return ImageFont.truetype(F + "arialbd.ttf", size)

mono = font("consola.ttf", 17)
big = font("ariblk.ttf", 54)
sub = font("arial.ttf", 24)
logo = font("ariblk.ttf", 30)

em = Image.open(os.path.join(ROOT, "public/logo-agrocarmo.png")).convert("RGBA"); em.thumbnail((64, 64))
bg.paste(em, (60, 52), em)
d.text((138, 60), "AGRO", font=logo, fill=GOLD)
d.text((138 + d.textlength("AGRO ", font=logo), 60), "CARMO", font=logo, fill=CREAM)
d.text((140, 98), "AGROPECUÁRIA E PET", font=mono, fill=LOW)

d.line([(60, 150), (W - pw - 60, 150)], fill=(60, 58, 40), width=1)
d.text((60, 166), "CEILÂNDIA NORTE · BRASÍLIA-DF", font=mono, fill=GOLD)

y = 222
for txt, col in [("Pet shop e", CREAM), ("agropecuária", CREAM), ("em Ceilândia", GOLD)]:
    d.text((58, y), txt, font=big, fill=col); y += 64
d.text((60, 432), "Cães, gatos, papagaios, peixes e muito mais.", font=sub, fill=(205, 200, 188))
d.text((60, 466), "Banho e tosa · Aquarismo · Pesca · Agro", font=sub, fill=(205, 200, 188))

d.rectangle([60, 530, 330, 582], fill=(37, 211, 102))
d.text((84, 543), "(61) 99965-5654", font=font("arialbd.ttf", 24), fill=(6, 33, 15))
d.text((350, 548), "@agro_carmo", font=mono, fill=LOW)
bg.save(os.path.join(ROOT, "public/og-image.jpg"), quality=85, optimize=True, progressive=True)
print("OK", os.path.getsize(os.path.join(ROOT, "public/og-image.jpg")) // 1024, "KB")

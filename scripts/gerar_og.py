"""Gera public/og-image.jpg (1200x630) da AgroCarmo."""
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = "C:/Windows/Fonts/"
W, H = 1200, 630
bg = Image.new("RGB", (W, H), (11, 17, 13))
# brilho dourado
glow = Image.new("L", (W, H), 0); ImageDraw.Draw(glow).ellipse([700, -300, 1500, 500], fill=90)
glow = glow.filter(ImageFilter.GaussianBlur(120))
bg.paste(Image.new("RGB", (W, H), (217, 180, 90)), (0, 0), glow)
d = ImageDraw.Draw(bg)
# sulcos
for i in range(6):
    y = 470 + i * 26
    d.arc([-300, y - 200, 900, y + 200], 200, 340, fill=(60, 52, 30), width=2)
# foto do samoieda à direita, recortada com cantos arredondados
ph = Image.open(os.path.join(ROOT, "public/images/samoieda-banho-e-tosa-ceilandia.webp")).convert("RGB")
pw, phh = 400, 530
ph = ph.resize((pw, int(ph.height * pw / ph.width)))
ph = ph.crop((0, 0, pw, phh))
m = Image.new("L", (pw, phh), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, pw - 1, phh - 1], 36, fill=255)
d.rounded_rectangle([745, 45, 755 + pw, 55 + phh], 40, outline=(217, 180, 90), width=2)
bg.paste(ph, (760, 50), m)
em = Image.open(os.path.join(ROOT, "public/logo-agrocarmo.png")).convert("RGBA"); em.thumbnail((120, 120))
bg.paste(em, (70, 60), em)
fb = ImageFont.truetype(F + "segoeuib.ttf", 64)
ft = ImageFont.truetype(F + "segoeuib.ttf", 17)
fh = ImageFont.truetype(F + "georgiab.ttf", 50)
fs = ImageFont.truetype(F + "segoeui.ttf", 26)
d.text((205, 70), "AGRO", font=fb, fill=(226, 190, 100))
d.text((205 + d.textlength("AGRO ", font=fb), 70), "CARMO", font=fb, fill=(241, 237, 228))
d.text((208, 148), "A G R O P E C U Á R I A   E   P E T", font=ft, fill=(217, 180, 90))
y = 260
for line in ["Pet shop, banho e tosa", "e agropecuária em", "Ceilândia-DF"]:
    d.text((70, y), line, font=fh, fill=(246, 240, 227) if line != "Ceilândia-DF" else (226, 190, 100)); y += 62
d.text((70, 470), "Táxi dog · Rações · Sol Nascente", font=fs, fill=(200, 196, 186))
d.rounded_rectangle([70, 525, 400, 580], 28, fill=(37, 211, 102))
d.text((100, 535), "(61) 99965-5654", font=ImageFont.truetype(F + "segoeuib.ttf", 28), fill="white")
bg.save(os.path.join(ROOT, "public/og-image.jpg"), quality=85, optimize=True, progressive=True)
print("OK", os.path.getsize(os.path.join(ROOT, "public/og-image.jpg")) // 1024, "KB")

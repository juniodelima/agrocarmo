"""Converte as fotos originais da AgroCarmo para WebP responsivo com nomes de SEO.
Uso: python -I scripts/processar_imagens.py "<pasta das fotos>" "<pasta do emblema png>"
"""
import os, sys, json
from PIL import Image, ImageOps

SRC = sys.argv[1]
LOGO_DIR = sys.argv[2] if len(sys.argv) > 2 else None
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "images")
os.makedirs(OUT, exist_ok=True)

FOTOS = {
    "WhatsApp Image 2026-12-02 at 17.27.13.jpeg": "samoieda-banho-e-tosa-ceilandia",
    "WhatsApp Image 2026-12-02 at 17.10.18.jpeg": "yorkshire-tosa-lacinho-agrocarmo",
    "WhatsApp Image 2026-12-02 at 17.08.08.jpeg": "lhasa-banho-tosa-natal-ceilandia",
    "WhatsApp Image 2026-12-02 at 17.10.31.jpeg": "shih-tzu-bandana-pet-shop-ceilandia",
    "WhatsApp Image 2026-12-02 at 17.11.05.jpeg": "shih-tzu-tosa-bone-agrocarmo",
    "WhatsApp Image 2026-12-03 at 14.44.49 (1).jpeg": "acessorios-pet-shop-ceilandia",
    "WhatsApp Image 2026-12-03 at 14.44.49.jpeg": "racoes-pet-shop-ceilandia",
    "WhatsApp Image 2026-12-03 at 14.44.50.jpeg": "fachada-agrocarmo-ceilandia-norte",
    # quadros extraídos do vídeo do aquarismo (ficam em assets-src/)
    os.path.join(ROOT, "assets-src", "aq-30.jpg"): "aquario-kinguios-agrocarmo",
    os.path.join(ROOT, "assets-src", "aq-39.jpg"): "peixes-ornamentais-ceilandia",
    os.path.join(ROOT, "assets-src", "aq-47.jpg"): "betta-aquario-decorado-agrocarmo",
}
manifest = {}
for src, name in FOTOS.items():
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, src))).convert("RGB")
    w, h = im.size
    manifest[name] = {"w": w, "h": h}
    for width in sorted({min(480, w), min(w, 1440)}):
        r = im if width == w else im.resize((width, round(h * width / w)), Image.LANCZOS)
        suffix = "" if width == min(w, 1440) else f"-{width}"
        path = os.path.join(OUT, f"{name}{suffix}.webp")
        r.save(path, "WEBP", quality=80, method=6)
        print(f"OK {name}{suffix}.webp {r.size} {os.path.getsize(path)//1024} KB")

with open(os.path.join(ROOT, "src", "data", "imagens.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2)

if LOGO_DIR:
    em = Image.open(os.path.join(LOGO_DIR, "emblem.png")).convert("RGBA")
    em.crop(em.getbbox())
    e = em.copy(); e.thumbnail((360, 360), Image.LANCZOS)
    e.save(os.path.join(OUT, "emblema-agrocarmo.webp"), "WEBP", quality=90, method=6)
    e.save(os.path.join(ROOT, "public", "logo-agrocarmo.png"), optimize=True)
    # favicon: emblema sobre plaquinha escura arredondada
    from PIL import ImageDraw
    S, PAD = 512, 56
    mask = Image.new("L", (S, S), 0); ImageDraw.Draw(mask).rounded_rectangle([0, 0, S-1, S-1], radius=116, fill=255)
    bg = Image.new("RGBA", (S, S), (0, 0, 0, 0)); bg.paste(Image.new("RGBA", (S, S), (14, 20, 16, 255)), (0, 0), mask)
    ic = em.copy(); ic.thumbnail((S - 2*PAD, S - 2*PAD), Image.LANCZOS)
    bg.alpha_composite(ic, ((S - ic.width)//2, (S - ic.height)//2))
    pub = os.path.join(ROOT, "public")
    bg.resize((256, 256), Image.LANCZOS).save(os.path.join(pub, "favicon.png"))
    bg.resize((180, 180), Image.LANCZOS).save(os.path.join(pub, "apple-touch-icon.png"))
    bg.resize((192, 192), Image.LANCZOS).save(os.path.join(pub, "icon-192.png"))
    bg.save(os.path.join(pub, "icon-512.png"))
    bg.resize((48, 48), Image.LANCZOS).save(os.path.join(pub, "favicon.ico"), sizes=[(16,16),(32,32),(48,48)])
    print("OK favicon / logo")

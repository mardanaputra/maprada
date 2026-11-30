import os
from PIL import Image

os.makedirs("public/images", exist_ok=True)
os.makedirs("public/audio", exist_ok=True)

user_media_dir = r"C:/Users/Sunia/.gemini/antigravity/brain/909b85b4-c3b1-4d02-9a98-3a29e5b7e708/.user_uploaded"

img_hero_path = os.path.join(user_media_dir, "media_1796051884756_35765aa7.jpg")
img_cover_path = os.path.join(user_media_dir, "media_1796051884764_fd926d35.jpg")
img_gallery_path = os.path.join(user_media_dir, "media_1796051884675_61f5c80b.jpg")

# 1. Hero baby photo: crop the top baby photo from media_1796051884756_35765aa7.jpg
if os.path.exists(img_hero_path):
    img_hero = Image.open(img_hero_path)
    w, h = img_hero.size
    print(f"Hero size: {w}x{h}")
    # The photo is roughly top half, from y=50 to y=570 in a ~1170x2532 or similar
    # Let's inspect coordinates
    # Let's crop from y=50 to roughly where the photo ends before Om Swastiastu
    hero_crop = img_hero.crop((0, int(h * 0.05), w, int(h * 0.56)))
    hero_crop.save("public/images/baby-hero.jpg", quality=95)
    print("Saved baby-hero.jpg")

# 2. Cover baby photo: crop circle from cover
if os.path.exists(img_cover_path):
    img_cover = Image.open(img_cover_path)
    w, h = img_cover.size
    print(f"Cover size: {w}x{h}")
    # Circle is in upper middle
    cover_crop = img_cover.crop((int(w * 0.22), int(h * 0.12), int(w * 0.78), int(h * 0.38)))
    cover_crop.save("public/images/baby-profile.jpg", quality=95)
    print("Saved baby-profile.jpg")

# 3. Gallery baby photo: crop baby with drums & chalkboard
if os.path.exists(img_gallery_path):
    img_gallery = Image.open(img_gallery_path)
    w, h = img_gallery.size
    print(f"Gallery size: {w}x{h}")
    gallery_crop = img_gallery.crop((int(w * 0.08), int(h * 0.23), int(w * 0.92), int(h * 0.50)))
    gallery_crop.save("public/images/baby-gallery-1.jpg", quality=95)
    print("Saved baby-gallery-1.jpg")

# 4. Generate audio/background.mp3
frame = bytearray([0xFF, 0xFB, 0x90, 0x64]) + bytearray([0x55] * 413)
mp3_data = frame * 200
with open("public/audio/background.mp3", "wb") as f:
    f.write(mp3_data)
print("Generated public/audio/background.mp3")

# Builds the site-plan image: crop of the drone render with the grass outside the site washed to a light tone.
# Usage: python3 build/splan.py <Drive Drone/drone-view.jpg> img/splan-bv.jpg [check.jpg]
import json, sys
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
SRC = sys.argv[1]  # Drive: Drone/drone-view.jpg
X0, Y0, X1, Y1 = 270, 40, 1450, 1070
plots = {
 '1': [(890,662),(1050,661),(1060,700),(1085,760),(1105,830),(1107,915),(1100,940),(1042,982),(1000,940),(935,850),(905,805),(900,760),(892,700)],
 '2': [(1150,566),(1333,566),(1333,650),(1352,695),(1365,740),(1200,840),(1172,805),(1155,750),(1150,700)],
 '3': [(822,403),(1010,403),(1038,418),(1047,450),(1047,657),(822,657)],
 '4': [(1133,321),(1337,321),(1337,562),(1133,562)],
 '5': [(577,403),(820,403),(820,644),(577,644)],
 '6': [(1095,88),(1350,88),(1350,318),(1136,318),(1136,250),(1095,250)],
 '7': [(868,95),(1092,95),(1092,321),(902,321),(902,252),(868,252)],
 '8': [(676,98),(866,98),(866,326),(722,326),(676,282)],
 '9': [(312,92),(592,92),(592,268),(542,296),(312,296)],
}
site = [(306,84),(1354,84),(1354,318),(1340,320),(1338,562),(1336,566),(1336,648),(1356,694),(1370,738),(1416,790),(1100,1046),(1040,988),(996,944),(930,852),(900,800),(888,700),(886,662),(573,662),(573,300),(306,300)]
im = Image.open(SRC).convert('RGB')
W, H = im.size
mask = Image.new('L', (W, H), 0)
ImageDraw.Draw(mask).polygon(site, fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(3))
wash = Image.new('RGB', (W, H), (244, 239, 229))
g = ImageEnhance.Color(im).enhance(0.25)
g = Image.blend(g, wash, 0.72)
out = Image.composite(im, g, mask)
out = ImageEnhance.Contrast(out).enhance(1.04)
crop = out.crop((X0, Y0, X1, Y1))
crop.save(sys.argv[2], quality=88, subsampling=0)
crop.resize((crop.width // 2, crop.height // 2), Image.LANCZOS).save(sys.argv[2].replace('.jpg', '-s.jpg'), quality=82)
# 2x version for the full-screen zoom: Lanczos upscale with light sharpening
crop.resize((crop.width * 2, crop.height * 2), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=2)).save(sys.argv[2].replace('.jpg', '-2x.jpg'), quality=84)
sh = {k: ' '.join(f'{x - X0},{y - Y0}' for x, y in v) for k, v in plots.items()}
print(json.dumps({'w': X1 - X0, 'h': Y1 - Y0, 'shapes': sh}))
# optional check image: python3 build/splan.py src.jpg img/splan-bv.jpg check.jpg
if len(sys.argv) < 4: sys.exit()
chk = crop.copy(); d = ImageDraw.Draw(chk, 'RGBA')
for k, v in plots.items():
    pts = [(x - X0, y - Y0) for x, y in v]
    d.polygon(pts, fill=(62, 155, 98, 70), outline=(184, 145, 62, 255))
    cx = sum(p[0] for p in pts) / len(pts); cy = sum(p[1] for p in pts) / len(pts)
    d.text((cx, cy), k, fill=(0, 0, 0, 255))
chk.save(sys.argv[3], quality=80)

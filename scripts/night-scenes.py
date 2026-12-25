"""Darkens Solitower's Bonfire Night and Hogmanay scenes for the firework nights. Needs Pillow.
usage: python3 scripts/night-scenes.py <stack-the-house>/public/scene/pocket-print/events assets/scenes"""
import random, sys
from PIL import Image, ImageFilter
src, out = sys.argv[1], sys.argv[2]
def darken(im, k): return Image.merge('RGB', [c.point(lambda v, m=m: int(v * m)) for c, m in zip(im.split(), k)])
def stars(im, count, floor):
    w, h = im.size; rnd = random.Random(7); d = im.load()
    for _ in range(count):
        x, y = rnd.randrange(3, w - 3), int(rnd.random() ** 1.4 * h * floor); a = rnd.uniform(.3, .95) * (1 - y / h * .9)
        for dx, dy, m in ([(0, 0, 1), (1, 0, .5), (-1, 0, .5), (0, 1, .5), (0, -1, .5)] if rnd.random() < .4 else [(0, 0, 1), (1, 0, .35)]):
            d[x + dx, y + dy] = tuple(int(c + (t - c) * a * m) for c, t in zip(d[x + dx, y + dy], (255, 246, 225)))
def warm_lights(im, top, bottom, lift):
    w, h = im.size; p = im.load(); mask = Image.new('L', (w, h)); m = mask.load()
    for y in range(int(h * top), int(h * bottom)):
        for x in range(w):
            r, _, b = p[x, y]; m[x, y] = max(0, min(255, (r - b - lift) * 5))
    return mask.filter(ImageFilter.GaussianBlur(5))
im = Image.open(src + '/hogmanay.webp').convert('RGB')
night = Image.composite(im, darken(im, (.50, .48, .60)), warm_lights(im, .78, .87, 18)); stars(night, 170, .66)
night.save(out + '/hogmanay.webp', quality=82, method=6)
im = Image.open(src + '/bonfire-night.webp').convert('RGB'); w, h = im.size; p = im.load()
# The far ridge: in each column, the sharpest drop in brightness between sky and hill.
lum = lambda x, y: sum(p[x, y]); edge = []
for x in range(w):
    ys = range(int(h * .755), int(h * .835)); edge.append(max(ys, key=lambda y: sum(lum(x, y - i) - lum(x, y + i) for i in range(1, 6))))
edge = [sorted(edge[max(0, x - 6):x + 7])[len(edge[max(0, x - 6):x + 7]) // 2] for x in range(w)]
night = darken(im, (.27, .26, .37)); glow = Image.new('L', (w, h)); g = glow.load(); cx, cy = int(w * .16), int(h * .80)
for x in range(w):
    for y in range(int(h * .56), min(h, edge[x])):
        d = ((x - cx) / (w * .60)) ** 2 + ((y - cy) / (h * .23)) ** 2
        if d < 1: g[x, y] = int(215 * (1 - d) ** 2)
night = Image.composite(Image.new('RGB', (w, h), (255, 128, 48)), night, glow.filter(ImageFilter.GaussianBlur(1.2))); stars(night, 170, .6)
night.save(out + '/bonfire-night.webp', quality=82, method=6)

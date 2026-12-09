#!/usr/bin/env python3
"""Builds the CalmTeams by CalmCampus brand assets ("5f Moving forward") into demos/assets/calmteams/.

This is CalmWeb's docs/brand/build_calmteams_assets.py (CalmCampus-FV/CalmWeb), with only the paths changed
so it runs here: keep the two copies in step, so the files stay byte for byte the same in both repos.

Not part of CI and not deployed. Run it again after changing a number below; the output is deterministic.

Needs, in a throwaway venv outside the repo:
    python3 -m venv /tmp/ct-venv
    /tmp/ct-venv/bin/pip install fonttools brotli pillow uharfbuzz
and, for the PNG and ICO files, Node with Playwright and its Chromium installed outside this repo
(mkdir /tmp/ct-pw && cd /tmp/ct-pw && npm i playwright && npx playwright install chromium).

    CT_FONTS=/path/to/CalmWeb/public/assets/fonts CT_PLAYWRIGHT=/tmp/ct-pw/package.json \
        /tmp/ct-venv/bin/python docs/brand/build_calmteams_assets.py

CT_FONTS is a folder with caprasimo-latin.woff2 and figtree-latin.woff2 (only read at build time, never
committed here). CT_PLAYWRIGHT is a package.json next to a node_modules that holds playwright.

The text is outlined from the site's own fonts (Caprasimo for "CalmTeams", Figtree at weight 500 for
"by CalmCampus"), shaped with HarfBuzz so the fonts' kerning applies. The SVGs hold only paths and circles:
no fonts, styles, scripts or metadata.
"""
import base64, io, json, math, os, pathlib, subprocess, tempfile

import uharfbuzz as hb
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
FONTS = pathlib.Path(os.environ["CT_FONTS"])
OUT = ROOT / "demos/assets/calmteams"
PLAYWRIGHT = os.environ.get("CT_PLAYWRIGHT", str(ROOT / "package.json"))
TITLE = "CalmTeams by CalmCampus"

# Colours: the CalmCampus tokens (src/styles/tokens.css).
CREAM, CREAM_100, INK = "#f5ead8", "#f9f4ed", "#201e1d"
SAGE, SAGE_300, SAGE_700, TERRACOTTA = "#7a8a5e", "#ccdbb2", "#56633f", "#c67139"
NEUTRAL_300, NEUTRAL_800 = "#dcd3c4", "#474238"

# The mark, in a 100 by 100 box, measured from the brand sheet (docs/brand/calmteams-5f.png).
# Both rings reach x = 94 on the right, so they share the tangent there: 50 + 41 + 3 = 64 + 27 + 3.
# The inner ring's outer radius (30) is about two thirds of the outer ring's (44).
# The dot (diameter 28, about a third of the outer ring) sits over the inner ring: its right edge
# is on the ring's centre line, 77 + 14 = 64 + 27.
GEOMETRY = dict(outer=(50, 41, 6), inner=(64, 27, 6), dot=(77, 14))
MARK_TOP, MARK_BOTTOM = 6, 94  # visible extent (outer ring's outer edge)

# Lockup proportions, in units where the wordmark is set at 100, measured from the sheet.
WORD_SIZE = 100
MARK_TO_CAP = 1.73  # horizontal: mark height / wordmark cap height
BYLINE_X_TO_WORD_X = 0.33  # byline x-height / wordmark x-height
BYLINE_GAP = 0.32  # horizontal: wordmark baseline to byline cap top, in wordmark cap heights
TEXT_GAP = 0.28  # horizontal: mark to text, in mark heights
BLOCK_DROP = 0.05  # horizontal: the text block sits this much (in mark heights) below the mark's centre
STACK_MARK_TO_CAP = 2.13  # stacked: mark height / wordmark cap height
STACK_GAP = 0.50  # stacked: mark to wordmark cap top, in mark heights
STACK_BYLINE_GAP = 0.40  # stacked: wordmark baseline to byline cap top, in wordmark cap heights
WORD_TRACKING = 0.025  # letter spacing of "CalmTeams", in em (as on the sheet)
BYLINE_TRACKING = 0.04  # letter spacing of "by CalmCampus", in em (as on the sheet)
PAD = 4


def fmt(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


class Face:
    def __init__(self, path, wght=None):
        font = TTFont(path)
        if wght is not None:
            font = instancer.instantiateVariableFont(font, {"wght": wght})
        buf = io.BytesIO()
        font.flavor = None
        font.save(buf)
        self.font = TTFont(io.BytesIO(buf.getvalue()))
        self.hb = hb.Font(hb.Face(buf.getvalue()))
        self.upm = self.font["head"].unitsPerEm
        self.cap = self.font["OS/2"].sCapHeight / self.upm
        self.xh = self.font["OS/2"].sxHeight / self.upm
        self.glyphs = self.font.getGlyphSet()
        self.order = self.font.getGlyphOrder()

    def text(self, s, size, x, baseline, tracking=0.0):
        """Outlined text with its left ink edge at x: (path data, ink bounds). Tracking is in em."""
        buf = hb.Buffer()
        buf.add_str(s)
        buf.guess_segment_properties()
        hb.shape(self.hb, buf, {"kern": True, "liga": True})
        k = size / self.upm
        placed, pen_x = [], 0
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            placed.append((self.order[info.codepoint], pen_x + pos.x_offset, pos.y_offset))
            pen_x += pos.x_advance + tracking * self.upm
        bounds = BoundsPen(self.glyphs)
        for name, gx, gy in placed:
            self.glyphs[name].draw(TransformPen(bounds, (1, 0, 0, 1, gx, gy)))
        xmin, ymin, xmax, ymax = bounds.bounds
        dx = x - xmin * k
        svg = SVGPathPen(self.glyphs, ntos=fmt)
        for name, gx, gy in placed:
            self.glyphs[name].draw(TransformPen(svg, (k, 0, 0, -k, dx + gx * k, baseline - gy * k)))
        ink = (x, baseline - ymax * k, dx + xmax * k, baseline - ymin * k)
        return svg.getCommands(), ink


CAPRASIMO = Face(FONTS / "caprasimo-latin.woff2")
FIGTREE = Face(FONTS / "figtree-latin.woff2", wght=500)


def mark(x, y, scale, outer, inner, dot, geometry=GEOMETRY):
    """The mark's 100 by 100 box placed at (x, y) and scaled. Colours: outer ring, inner ring, dot."""
    (ocx, orr, ow), (icx, ir, iw), (dcx, dr) = geometry["outer"], geometry["inner"], geometry["dot"]
    parts = [
        f'<circle cx="{fmt(ocx)}" cy="50" r="{fmt(orr)}" fill="none" stroke="{outer}" stroke-width="{fmt(ow)}"/>',
        f'<circle cx="{fmt(icx)}" cy="50" r="{fmt(ir)}" fill="none" stroke="{inner}" stroke-width="{fmt(iw)}"/>',
        f'<circle cx="{fmt(dcx)}" cy="50" r="{fmt(dr)}" fill="{dot}"/>',
    ]
    if (x, y, scale) == (0, 0, 1):
        return "\n  ".join(parts)
    inner_svg = "\n    ".join(parts)
    return f'<g transform="translate({fmt(x)} {fmt(y)}) scale({fmt(scale)})">\n    {inner_svg}\n  </g>'


def svg_doc(vb, body, w=None, h=None):
    x, y, vw, vh = vb
    w, h = w or vw, h or vh
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{fmt(x)} {fmt(y)} {fmt(vw)} {fmt(vh)}" '
        f'width="{fmt(w)}" height="{fmt(h)}" role="img">\n  <title>{TITLE}</title>\n  {body}\n</svg>\n'
    )


# Sizes derived from the proportions.
CAP = CAPRASIMO.cap * WORD_SIZE
BYLINE_SIZE = BYLINE_X_TO_WORD_X * CAPRASIMO.xh * WORD_SIZE / FIGTREE.xh
BYLINE_CAP = FIGTREE.cap * BYLINE_SIZE


def place_mark(x_left, y_top, height):
    """Translate and scale for the mark so its visible extent starts at (x_left, y_top)."""
    scale = height / (MARK_BOTTOM - MARK_TOP)
    return x_left - MARK_TOP * scale, y_top - MARK_TOP * scale, scale


def outer_bounds(*boxes):
    x0 = min(b[0] for b in boxes) - PAD
    y0 = min(b[1] for b in boxes) - PAD
    x1 = max(b[2] for b in boxes) + PAD
    y1 = max(b[3] for b in boxes) + PAD
    # Whole units, so the logo sits on the pixel grid at common sizes.
    x0, y0, x1, y1 = math.floor(x0), math.floor(y0), math.ceil(x1), math.ceil(y1)
    return (x0, y0, x1 - x0, y1 - y0)


def horizontal(word_fill, byline_fill, ring_colours):
    mark_h = MARK_TO_CAP * CAP
    mx, my, scale = place_mark(0, 0, mark_h)
    block = CAP + BYLINE_GAP * CAP + BYLINE_CAP  # wordmark cap top to byline baseline
    top = (mark_h - block) / 2 + BLOCK_DROP * mark_h
    tx = mark_h + TEXT_GAP * mark_h
    word_d, word_ink = CAPRASIMO.text("CalmTeams", WORD_SIZE, tx, top + CAP, WORD_TRACKING)
    by_d, by_ink = FIGTREE.text("by CalmCampus", BYLINE_SIZE, tx, top + block, BYLINE_TRACKING)
    vb = outer_bounds((0, 0, mark_h, mark_h), word_ink, by_ink)
    body = "\n  ".join(
        [
            mark(mx, my, scale, *ring_colours),
            f'<path fill="{word_fill}" d="{word_d}"/>',
            f'<path fill="{byline_fill}" d="{by_d}"/>',
        ]
    )
    return svg_doc(vb, body)


def stacked():
    mark_h = STACK_MARK_TO_CAP * CAP
    word_w = CAPRASIMO.text("CalmTeams", WORD_SIZE, 0, 0, WORD_TRACKING)[1][2]
    by_w = FIGTREE.text("by CalmCampus", BYLINE_SIZE, 0, 0, BYLINE_TRACKING)[1][2]
    cx = max(word_w, by_w, mark_h) / 2
    mx, my, scale = place_mark(cx - mark_h / 2, 0, mark_h)
    base = mark_h + STACK_GAP * mark_h + CAP
    word_d, word_ink = CAPRASIMO.text("CalmTeams", WORD_SIZE, cx - word_w / 2, base, WORD_TRACKING)
    by_base = base + STACK_BYLINE_GAP * CAP + BYLINE_CAP
    by_d, by_ink = FIGTREE.text("by CalmCampus", BYLINE_SIZE, cx - by_w / 2, by_base, BYLINE_TRACKING)
    vb = outer_bounds((cx - mark_h / 2, 0, cx + mark_h / 2, mark_h), word_ink, by_ink)
    body = "\n  ".join(
        [
            mark(mx, my, scale, SAGE_300, SAGE, TERRACOTTA),
            f'<path fill="{INK}" d="{word_d}"/>',
            f'<path fill="{NEUTRAL_800}" d="{by_d}"/>',
        ]
    )
    return svg_doc(vb, body)


def mark_only(outer, inner, dot):
    side = MARK_BOTTOM - MARK_TOP + 2 * PAD
    return svg_doc((MARK_TOP - PAD, MARK_TOP - PAD, side, side), mark(0, 0, 1, outer, inner, dot))


ICON_RX = 0.227  # corner radius, as a share of the side (iOS style; the sheet measures 0.227)
ICON_SHARE = 0.59  # mark width, as a share of the side (as on the sheet)
ICON_NUDGE = 0  # the sheet centres the mark in the icon


def icon(side=512, rounded=True, share=ICON_SHARE, geometry=GEOMETRY):
    scale = share * side / (MARK_BOTTOM - MARK_TOP)
    x = side / 2 + ICON_NUDGE * side - 50 * scale
    y = side / 2 - 50 * scale
    rx = f' rx="{fmt(ICON_RX * side)}"' if rounded else ""
    body = f'<rect width="{side}" height="{side}"{rx} fill="{INK}"/>\n  ' + mark(
        x, y, scale, SAGE_300, CREAM, TERRACOTTA, geometry
    )
    return svg_doc((0, 0, side, side), body)


# Small icon for 16 to 48 px: heavier rings and a bigger share, so no ring fills in and no gap closes.
# Same outer edges as the big mark (both rings reach 94, the outer ring starts at 6); the dot's right
# edge is still on the inner ring's centre line (74.5 + 15 = 64 + 25.5).
SMALL = dict(outer=(50, 39, 10), inner=(64, 25.5, 9), dot=(74.5, 15))
SMALL_SHARE = 0.74

SVGS = {
    "calmteams-mark.svg": mark_only(SAGE_300, SAGE, TERRACOTTA),
    "calmteams-horizontal.svg": horizontal(INK, NEUTRAL_800, (SAGE_300, SAGE, TERRACOTTA)),
    "calmteams-stacked.svg": stacked(),
    # On near-black the sheet darkens the outer ring and lightens the inner one.
    "calmteams-horizontal-dark.svg": horizontal(CREAM, NEUTRAL_300, (SAGE_700, SAGE, TERRACOTTA)),
    "calmteams-horizontal-sage-mono.svg": horizontal(CREAM, CREAM, (CREAM, CREAM, CREAM)),
    "calmteams-mark-outline-black.svg": mark_only(INK, INK, INK),
    "calmteams-icon.svg": icon(),
    "calmteams-icon-small.svg": icon(share=SMALL_SHARE, geometry=SMALL),
}


def og_svg():
    """1200 by 630 share card: cream, a pale sage circle off the top right, a terracotta circle off the
    bottom, and the horizontal lockup about 720 wide at x = 96, vertically centred. No other text."""
    lock = SVGS["calmteams-horizontal.svg"]
    vb = [float(v) for v in lock.split('viewBox="')[1].split('"')[0].split()]
    width = 720
    height = width * vb[3] / vb[2]
    data = base64.b64encode(lock.encode()).decode()
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">'
        f'<rect width="1200" height="630" fill="{CREAM}"/>'
        f'<circle cx="1200" cy="-40" r="390" fill="{SAGE_300}"/>'
        f'<circle cx="955" cy="605" r="95" fill="{TERRACOTTA}"/>'
        f'<image x="96" y="{fmt((630 - height) / 2)}" width="{width}" height="{fmt(height)}" '
        f'href="data:image/svg+xml;base64,{data}"/></svg>'
    )


RENDER = r"""
import { createRequire } from "node:module";
import fs from "node:fs";
const req = createRequire(process.argv[2]);
let pw; try { pw = req("@playwright/test"); } catch { pw = req("playwright"); }
const { chromium } = pw;
const jobs = JSON.parse(fs.readFileSync(process.argv[3], "utf8"));
const b = await chromium.launch();
for (const j of jobs) {
  const p = await b.newPage({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 });
  const src = "data:image/svg+xml;base64," + Buffer.from(j.svg).toString("base64");
  await p.setContent(`<html><body style="margin:0;background:transparent"><img src="${src}" width="${j.w}" height="${j.h}" style="display:block"></body></html>`);
  await p.waitForFunction(() => document.images[0].complete);
  await p.screenshot({ path: j.out, omitBackground: true, clip: { x: 0, y: 0, width: j.w, height: j.h } });
  await p.close();
}
await b.close();
"""


def render(jobs):
    with tempfile.TemporaryDirectory() as tmp:
        script = pathlib.Path(tmp) / "render.mjs"
        script.write_text(RENDER)
        for j in jobs:
            j["out"] = str(pathlib.Path(tmp) / j["name"])
        (pathlib.Path(tmp) / "jobs.json").write_text(json.dumps(jobs))
        subprocess.run(["node", str(script), PLAYWRIGHT, str(pathlib.Path(tmp) / "jobs.json")], check=True)
        return {j["name"]: Image.open(j["out"]).copy() for j in jobs}


def save_png(img, path, mode="RGBA"):
    img.convert(mode).save(path, optimize=True)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, text in SVGS.items():
        (OUT / name).write_text(text)
    big, small = SVGS["calmteams-icon.svg"], SVGS["calmteams-icon-small.svg"]
    jobs = [dict(name=f"fav{s}.png", svg=small if s <= 48 else big, w=s, h=s) for s in (16, 32, 48, 192, 512)]
    jobs.append(dict(name="apple.png", svg=icon(side=180, rounded=False), w=180, h=180))
    jobs.append(dict(name="og.png", svg=og_svg(), w=1200, h=630))
    img = render(jobs)
    for s in (32, 48, 192, 512):
        save_png(img[f"fav{s}.png"], OUT / f"calmteams-favicon-{s}.png")
    save_png(img["apple.png"], OUT / "calmteams-app-icon-180.png", "RGB")
    og = img["og.png"].convert("RGB")
    og.save(OUT / "calmteams-og.png", optimize=True)
    if (OUT / "calmteams-og.png").stat().st_size > 120_000:
        og.quantize(256).save(OUT / "calmteams-og.png", optimize=True)
    ico = [img[f"fav{s}.png"].convert("RGBA") for s in (16, 32, 48)]
    ico[2].save(OUT / "calmteams-favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)], append_images=ico[:2])
    print("wrote", len(SVGS), "SVGs, 7 rasters to", OUT.relative_to(ROOT))


if __name__ == "__main__":
    main()

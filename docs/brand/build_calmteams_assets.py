#!/usr/bin/env python3
"""Builds the CalmTeams brand files ("5f Moving forward") into demos/assets/calmteams/.

Not part of CI and not deployed. Run it by hand when the mark changes:

    python3 -m venv /tmp/ct-venv
    /tmp/ct-venv/bin/pip install fonttools brotli pillow uharfbuzz
    /tmp/ct-venv/bin/python docs/brand/build_calmteams_assets.py \
        --fonts /path/to/fonts --playwright /path/to/node_modules/playwright

--fonts is a folder with caprasimo-latin.woff2 and figtree-latin.woff2 (CalmWeb's public/assets/fonts/).
The fonts are only read at build time: the SVGs hold outlined paths and never load a font.
--playwright is a Node install of Playwright with Chromium (npm i playwright && npx playwright install chromium),
used to turn the SVGs into PNGs. Leave out --playwright to write the SVGs only.

The output is deterministic: the same fonts, numbers and Chromium give the same files.
Reference: docs/brand/calmteams-5f.png (the brand sheet), compared in docs/brand/preview.html.
"""
import argparse, io, json, pathlib, subprocess, sys, tempfile

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
import uharfbuzz as hb

# CalmCampus brand tokens (CalmWeb src/styles/tokens.css).
SAGE_300 = "#ccdbb2"     # outer ring, pale sage
SAGE = "#7a8a5e"         # inner ring, dark sage; background of the mono variant
TERRACOTTA = "#c67139"   # the dot
INK = "#201e1d"          # wordmark on light, icon background
CREAM = "#f5ead8"        # wordmark on dark, mono colour
NEUTRAL_800 = "#474238"  # byline on light
NEUTRAL_300 = "#dcd3c4"  # byline on dark

TITLE = "CalmTeams by CalmCampus"

# Mark geometry, in a 100 by 100 box. The two ring centre lines touch at (90, 50): 50 + 40 = 68 + 22.
OUTER = dict(cx=50, cy=50, r=40, w=8)
INNER = dict(cx=68, cy=50, r=22, w=6)
DOT = dict(cx=80, cy=50, r=7)   # right edge 87 = inner ring's inner edge (68 + 22 - 3)
assert OUTER["cx"] + OUTER["r"] == INNER["cx"] + INNER["r"]
assert DOT["cx"] + DOT["r"] == INNER["cx"] + INNER["r"] - INNER["w"] / 2
MARK_MIN, MARK_MAX = 6, 94      # visible extent of the colour mark on both axes

# Lockup proportions.
WORD_SIZE = 64                  # Caprasimo size for "CalmTeams", in SVG units
MARK_TO_CAP = 2.2               # visible mark height / wordmark cap height
BYLINE_X_RATIO = 0.35           # byline x-height / wordmark x-height
PAD = 4


def n(v):
    """Number for SVG output: at most 2 decimals, no trailing zeros."""
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


class Face:
    def __init__(self, path, wght=None):
        font = TTFont(path)
        if wght is not None and "fvar" in font:
            font = instancer.instantiateVariableFont(font, {"wght": wght})
        font.flavor = None
        buf = io.BytesIO()
        font.save(buf)
        self.font = TTFont(io.BytesIO(buf.getvalue()))
        self.hb_font = hb.Font(hb.Face(hb.Blob(buf.getvalue())))
        self.upm = self.font["head"].unitsPerEm
        os2 = self.font["OS/2"]
        self.cap = os2.sCapHeight / self.upm
        self.xh = os2.sxHeight / self.upm
        self.glyphs = self.font.getGlyphSet()
        self.order = self.font.getGlyphOrder()

    def run(self, text, size, x, baseline):
        """Outline `text` (kerned by HarfBuzz) at `size`, pen at (x, baseline). Returns (d, bounds)."""
        buf = hb.Buffer()
        buf.add_str(text)
        buf.guess_segment_properties()
        hb.shape(self.hb_font, buf, {"kern": True, "liga": False})
        s = size / self.upm
        pen = SVGPathPen(self.glyphs, ntos=n)
        bpen = BoundsPen(self.glyphs)
        pos = 0
        for info, p in zip(buf.glyph_infos, buf.glyph_positions):
            name = self.order[info.codepoint]
            t = (s, 0, 0, -s, x + (pos + p.x_offset) * s, baseline - p.y_offset * s)
            self.glyphs[name].draw(TransformPen(pen, t))
            self.glyphs[name].draw(TransformPen(bpen, t))
            pos += p.x_advance
        return pen.getCommands(), bpen.bounds, pos * s


def circle(cx, cy, r, fill=None, stroke=None, width=None):
    a = f'<circle cx="{n(cx)}" cy="{n(cy)}" r="{n(r)}"'
    if stroke:
        a += f' fill="none" stroke="{stroke}" stroke-width="{n(width)}"'
    else:
        a += f' fill="{fill}"'
    return a + "/>"


def mark(x, y, scale, outer=SAGE_300, inner=SAGE, dot=TERRACOTTA, dot_ring=None,
         ow=None, iw=None, dr=None, dot_cx=None):
    """The mark with its 100-unit box placed at (x, y) and scaled. dot_ring draws the dot as an outline."""
    ow = OUTER["w"] if ow is None else ow
    iw = INNER["w"] if iw is None else iw
    dr = DOT["r"] if dr is None else dr
    dcx = DOT["cx"] if dot_cx is None else dot_cx
    X = lambda v: x + v * scale
    Y = lambda v: y + v * scale
    out = [circle(X(OUTER["cx"]), Y(OUTER["cy"]), OUTER["r"] * scale, stroke=outer, width=ow * scale),
           circle(X(INNER["cx"]), Y(INNER["cy"]), INNER["r"] * scale, stroke=inner, width=iw * scale)]
    if dot_ring:
        out.append(circle(X(dcx), Y(DOT["cy"]), (dr - dot_ring / 2) * scale, stroke=dot, width=dot_ring * scale))
    else:
        out.append(circle(X(dcx), Y(DOT["cy"]), dr * scale, fill=dot))
    return out


def svg(w, h, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 {n(w)} {n(h)}" '
            f'width="{n(w)}" height="{n(h)}"><title>{TITLE}</title>' + "".join(body) + "</svg>\n")


def lockup(word, by, stacked=False, word_fill=INK, by_fill=NEUTRAL_800, mark_kw=None):
    """Horizontal or stacked lockup, tight viewBox with PAD all round."""
    mark_kw = mark_kw or {}
    cap = word.cap * WORD_SIZE
    by_size = BYLINE_X_RATIO * word.xh * WORD_SIZE / by.xh
    mark_vis = MARK_TO_CAP * cap                       # visible height of the mark
    scale = mark_vis / (MARK_MAX - MARK_MIN)
    gap_lines = 0.42 * cap                             # wordmark baseline to byline cap top
    # Lay out text with its pen at x = 0, wordmark baseline at y = 0, then place it.
    d_word, wb, w_adv = word.run("CalmTeams", WORD_SIZE, 0, 0)
    by_base = gap_lines + by.cap * by_size
    d_by, bb, b_adv = by.run("by CalmCampus", by_size, 0, by_base)
    if not stacked:
        text_top, text_bot = -cap, by_base             # cap top to byline baseline, centred on the mark
        text_h = text_bot - text_top
        mx0 = PAD - MARK_MIN * scale                   # mark box origin so the visible left edge sits at PAD
        mark_cy = PAD + mark_vis / 2
        my0 = mark_cy - 50 * scale
        tx = PAD + mark_vis + 0.30 * mark_vis - wb[0]  # gap of 0.3 mark heights, then the ink of the C
        ty = mark_cy - text_h / 2 - text_top
        by_ink0 = bb[0]                                # byline ink left with the pen at 0
        d_word, wb, _ = word.run("CalmTeams", WORD_SIZE, tx, ty)
        # The byline's ink starts where the wordmark's ink starts.
        d_by, bb, _ = by.run("by CalmCampus", by_size, wb[0] - by_ink0, ty + by_base)
        right = max(wb[2], bb[2]) + PAD
        bottom = max(PAD + mark_vis, bb[3], wb[3]) + PAD
        body = mark(mx0, my0, scale, **mark_kw)
    else:
        mark_vis = 1.5 * mark_vis
        scale = mark_vis / (MARK_MAX - MARK_MIN)
        word_w = wb[2] - wb[0]
        by_w = bb[2] - bb[0]
        width = max(word_w, by_w, mark_vis) + 2 * PAD
        cx = width / 2
        mx0 = cx - 50 * scale
        my0 = PAD - MARK_MIN * scale
        ty = PAD + mark_vis + 0.45 * cap + cap
        d_word, wb, _ = word.run("CalmTeams", WORD_SIZE, cx - (wb[0] + word_w / 2), ty)
        d_by, bb, _ = by.run("by CalmCampus", by_size, cx - (bb[0] + by_w / 2), ty + by_base)
        right = width
        bottom = max(bb[3], wb[3]) + PAD
        body = mark(mx0, my0, scale, **mark_kw)
    body.append(f'<path fill="{word_fill}" d="{d_word}"/>')
    body.append(f'<path fill="{by_fill}" d="{d_by}"/>')
    return right, bottom, body


def build(fonts, out):
    word = Face(fonts / "caprasimo-latin.woff2")
    by = Face(fonts / "figtree-latin.woff2", wght=500)
    files = {}

    files["calmteams-mark.svg"] = svg(100, 100, mark(0, 0, 1))

    w, h, body = lockup(word, by)
    files["calmteams-horizontal.svg"] = svg(w, h, body)
    w, h, body = lockup(word, by, word_fill=CREAM, by_fill=NEUTRAL_300)
    files["calmteams-horizontal-dark.svg"] = svg(w, h, body)
    w, h, body = lockup(word, by, word_fill=CREAM, by_fill=CREAM,
                        mark_kw=dict(outer=CREAM, inner=CREAM, dot=CREAM, dot_ring=2.5))
    files["calmteams-horizontal-sage-mono.svg"] = svg(w, h, body)
    w, h, body = lockup(word, by, stacked=True)
    files["calmteams-stacked.svg"] = svg(w, h, body)

    # One colour outline: thinner strokes, the dot as a ring touching the inner ring's inner edge.
    files["calmteams-mark-outline-black.svg"] = svg(100, 100, mark(
        0, 0, 1, outer=INK, inner=INK, dot=INK, dot_ring=2.5, ow=5, iw=4, dot_cx=90 - 2 - 7))

    def icon(side, rx, mark_kw, full_bleed=False, share=0.62):
        # The visible mark takes `share` of the icon's width, centred.
        scale = share * side / (MARK_MAX - MARK_MIN)
        o = side / 2 - 50 * scale
        bg = (f'<rect width="{n(side)}" height="{n(side)}" fill="{INK}"/>' if full_bleed else
              f'<rect width="{n(side)}" height="{n(side)}" rx="{n(rx)}" fill="{INK}"/>')
        return svg(side, side, [bg] + mark(o, o, scale, inner=CREAM, **mark_kw))

    files["calmteams-icon.svg"] = icon(512, 0.224 * 512, {})
    # Small sizes: heavier strokes and a bigger dot so nothing fills in at 16 and 32 px.
    # At 16 px the 62 percent mark left a one pixel outer ring, so the small icon also draws the mark larger.
    small = dict(ow=12, iw=10, dr=9, dot_cx=90 - 5 - 9)
    files["calmteams-icon-small.svg"] = icon(512, 0.224 * 512, small, share=0.70)

    out.mkdir(parents=True, exist_ok=True)
    for name, text in files.items():
        (out / name).write_text(text, encoding="utf-8")

    # Build-only sources for rasters (not written to the output folder).
    raster_src = {
        "app-icon": icon(512, 0, {}, full_bleed=True),
        "og": og_svg(word, by),
    }
    return files, raster_src


def og_svg(word, by):
    w, h, body = lockup(word, by)
    scale = 720 / w
    ox, oy = 96 - PAD * scale, 315 - h * scale / 2
    inner = "".join(body)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">'
            f'<rect width="1200" height="630" fill="{CREAM}"/>'
            f'<circle cx="1190" cy="-10" r="360" fill="{SAGE_300}"/>'
            f'<circle cx="955" cy="605" r="95" fill="{TERRACOTTA}"/>'
            f'<g transform="translate({n(ox)} {n(oy)}) scale({scale:.5f})">{inner}</g></svg>')


RENDER_JS = r"""
const { chromium } = require(process.argv[2]);
const jobs = JSON.parse(require('fs').readFileSync(process.argv[3], 'utf8'));
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  for (const j of jobs) {
    await page.setViewportSize({ width: j.size[0], height: j.size[1] });
    const src = 'data:image/svg+xml;base64,' + Buffer.from(j.svg).toString('base64');
    await page.setContent(`<html><body style="margin:0;background:transparent"><img src="${src}" width="${j.size[0]}" height="${j.size[1]}" style="display:block"></body></html>`);
    await page.waitForFunction(() => document.images[0].complete);
    await page.screenshot({ path: j.out, omitBackground: j.transparent, clip: { x: 0, y: 0, width: j.size[0], height: j.size[1] } });
  }
  await browser.close();
})();
"""


def rasters(files, src, out, playwright):
    from PIL import Image
    tmp = pathlib.Path(tempfile.mkdtemp())
    jobs = []
    def job(svg_text, size, name, transparent=True):
        jobs.append(dict(svg=svg_text, size=size, out=str(tmp / name), transparent=transparent))
    for s in (16, 32, 48):
        job(files["calmteams-icon-small.svg"], (s, s), f"small-{s}.png")
    for s in (192, 512):
        job(files["calmteams-icon.svg"], (s, s), f"icon-{s}.png")
    job(src["app-icon"], (180, 180), "app-180.png", transparent=False)
    job(src["og"], (1200, 630), "og.png", transparent=False)
    (tmp / "jobs.json").write_text(json.dumps(jobs))
    (tmp / "render.js").write_text(RENDER_JS)
    subprocess.run(["node", str(tmp / "render.js"), playwright, str(tmp / "jobs.json")], check=True)

    def save_png(img, name):
        img.save(out / name, optimize=True)
    save_png(Image.open(tmp / "small-32.png").convert("RGBA"), "calmteams-favicon-32.png")
    save_png(Image.open(tmp / "small-48.png").convert("RGBA"), "calmteams-favicon-48.png")
    save_png(Image.open(tmp / "icon-192.png").convert("RGBA"), "calmteams-favicon-192.png")
    save_png(Image.open(tmp / "icon-512.png").convert("RGBA"), "calmteams-favicon-512.png")
    save_png(Image.open(tmp / "app-180.png").convert("RGB"), "calmteams-app-icon-180.png")
    og = Image.open(tmp / "og.png").convert("RGB").quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    save_png(og, "calmteams-og.png")
    ico = [Image.open(tmp / f"small-{s}.png").convert("RGBA") for s in (48, 32, 16)]
    ico[0].save(out / "calmteams-favicon.ico", format="ICO", sizes=[(48, 48), (32, 32), (16, 16)], append_images=ico[1:])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--fonts", type=pathlib.Path, required=True)
    ap.add_argument("--playwright", help="path to a Node playwright package (for the PNGs and the ICO)")
    ap.add_argument("--out", type=pathlib.Path,
                    default=pathlib.Path(__file__).resolve().parents[2] / "demos" / "assets" / "calmteams")
    a = ap.parse_args()
    files, src = build(a.fonts, a.out)
    if a.playwright:
        rasters(files, src, a.out, a.playwright)
    print("\n".join(sorted(p.name for p in a.out.iterdir())))


if __name__ == "__main__":
    sys.exit(main())

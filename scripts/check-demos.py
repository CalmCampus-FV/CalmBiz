#!/usr/bin/env python3
"""Checks for the company demos, run by CI and by hand:  python3 scripts/check-demos.py

For every demo folder, demos/<id>/ and demos/for/<id>/ (demos/for/ itself is not a demo):
1. There is an index.html.
2. Every relative href/src in its pages points at a file that exists.
3. No page or stylesheet loads anything from another host (plain <a href> links are fine).
4. Every index.html carries the CalmCampus disclaimer (in English, Dutch or French); no page or script has
   the banned wording (English or Dutch).
demos/for/index.html, the page at /for/, gets the same page checks and must carry the disclaimer too.
"""
import pathlib, re, sys

root = pathlib.Path(__file__).resolve().parent.parent
demos_dir = root / "demos"
bad = []
BANNED = [r"early signs?", r"stop burnout", r"detects?\b", r"detect(?:ion|ie|eer|eert|eren)\b",
          r"(?<!not a )(?<!geen )diagnos(?:e|is)\b(?! or treat| en behandelt niet)", "\u2014", r"\bpilot\b",
          r"vroege signalen", r"burn-?out (?:stoppen|voorkomen)"]  # English and Dutch
# The medical disclaimer, in any of the languages a page may lead with.
DISCLAIMERS = ["not medical professionals", "geen medische professionals",
               "pas des professionnels de la santé", "professionnels médicaux"]

for_dir = demos_dir / "for"
demos = sorted(p for p in demos_dir.iterdir() if p.is_dir() and p != for_dir)
if for_dir.is_dir():
    demos += sorted(p for p in for_dir.iterdir() if p.is_dir())


def check_page(page, base_dir, needs_disclaimer):
    text = page.read_text(encoding="utf-8")
    for ref in re.findall(r'(?:href|src)="([^"]+)"', text):
        if re.match(r"(https?:|mailto:|tel:|data:|blob:|#)", ref) or "{" in ref:
            continue
        target = ref.split("#")[0].split("?")[0]
        base = base_dir if target.startswith("/") else page.parent
        if target and not (base / target.lstrip("/")).exists():
            bad.append(f"{page.relative_to(root)}: missing {ref}")
    for tag in re.findall(r"<(?:script|link|img|iframe|source|video|audio|embed|object)\b[^>]*>", text):
        if re.search(r'rel="(?:canonical|alternate)"', tag):
            continue
        for url in re.findall(r'(?:src|href|srcset|data)="(https?://[^"]+)"', tag):
            bad.append(f"{page.relative_to(root)}: external resource {url}")
    visible = re.sub(r"<[^>]+>", " ", text)
    for pat in BANNED:
        if re.search(pat, visible, re.I):
            bad.append(f"{page.relative_to(root)}: banned wording /{pat}/")
    flat = re.sub(r"\s+", " ", visible)
    if needs_disclaimer and not any(d in flat for d in DISCLAIMERS):
        bad.append(f"{page.relative_to(root)}: missing the disclaimer")


for demo in demos:
    index = demo / "index.html"
    if not index.exists():
        bad.append(f"{demo.relative_to(root)}: missing index.html")
    for page in sorted(demo.rglob("*.html")):
        check_page(page, demo, page == index)
    # Translations live in scripts (e.g. i18n.js), so their text is held to the same wording rules.
    for js in sorted(demo.rglob("*.js")):
        for pat in BANNED:
            if re.search(pat, js.read_text(), re.I):
                bad.append(f"{js.relative_to(root)}: banned wording /{pat}/")
    for css in demo.rglob("*.css"):
        for url in re.findall(r"url\(\s*['\"]?(https?:[^)'\"]+)", css.read_text()):
            bad.append(f"{css.relative_to(root)}: external url() {url}")

# The /for/ page itself: not a demo, but a page people can reach.
for page in sorted(for_dir.glob("*.html")) if for_dir.is_dir() else []:
    check_page(page, for_dir, page.name == "index.html")

print("\n".join(bad) or f"ok ({len(demos)} demos)")
sys.exit(1 if bad else 0)

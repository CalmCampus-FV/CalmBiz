#!/usr/bin/env python3
"""Checks for the company demos, run by CI and by hand:  python3 scripts/check-demos.py

For every demo folder, demos/<id>/ and demos/for/<id>/ (demos/for/ and demos/assets/ are not demos):
1. There is an index.html.
2. Every href/src in its pages points at a file that exists. A path starting with / is resolved against
   demos/, the site root (for the shared brand files in demos/assets/calmteams/ and /favicon.ico).
3. No page or stylesheet loads anything from another host (plain <a href> links are fine).
4. Every index.html carries the CalmCampus disclaimer (in English, Dutch or French) and says we are students;
   no page or script has the banned wording (English, Dutch or French).
The landing pages, demos/index.html and demos/for/index.html, get the same page checks and need the disclaimer too.
5. Every page that uses a calmteams- brand file allows images in its meta CSP (img-src 'self').
6. The brand SVGs in demos/assets/calmteams/ hold no script, style, metadata or font, no URL but the SVG
   namespace, and carry <title>CalmTeams by CalmCampus</title>.
"""
import pathlib, re, sys

root = pathlib.Path(__file__).resolve().parent.parent
demos_dir = root / "demos"
bad = []
BANNED = [r"early signs?", r"stop burnout", r"detects?\b", r"detect(?:ion|ie|eer|eert|eren)\b",
          r"(?<!not a )(?<!geen )diagnos(?:e|is)\b(?! or treat| en behandelt niet)", "\u2014", "\u2013", r"\bpilot\b",
          r"vroege signalen", r"burn-?out (?:stoppen|voorkomen)",  # English and Dutch
          r"d[ée]tect", r"d[ée]pist", r"signes? pr[ée]coces?", r"premiers signes", r"rep[ée]rer t[ôo]t",
          r"pr[ée]venir (le )?burn-?out",  # French
          r"Braun\b"]  # the name is Braùn
# The medical disclaimer, in any of the languages a page may lead with.
DISCLAIMERS = ["not medical professionals", "geen medische professionals",
               "pas des professionnels de la santé", "professionnels médicaux"]
STUDENTS = ["students", "studenten", "étudiants", "étudiant·es"]

for_dir = demos_dir / "for"
assets_dir = demos_dir / "assets"
brand_dir = assets_dir / "calmteams"
demos = sorted(p for p in demos_dir.iterdir() if p.is_dir() and p not in (for_dir, assets_dir))
if for_dir.is_dir():
    demos += sorted(p for p in for_dir.iterdir() if p.is_dir())


def check_page(page, needs_disclaimer):
    text = page.read_text(encoding="utf-8")
    for ref in re.findall(r'(?:href|src)="([^"]+)"', text):
        if re.match(r"(https?:|mailto:|tel:|data:|blob:|#)", ref) or "{" in ref:
            continue
        target = ref.split("#")[0].split("?")[0]
        base = demos_dir if target.startswith("/") else page.parent
        if target and not (base / target.lstrip("/")).exists():
            bad.append(f"{page.relative_to(root)}: missing {ref}")
    for tag in re.findall(r"<(?:script|link|img|iframe|source|video|audio|embed|object)\b[^>]*>", text):
        if re.search(r'rel="(?:canonical|alternate)"', tag):
            continue
        for url in re.findall(r'(?:src|href|srcset|data)="(https?://[^"]+)"', tag):
            bad.append(f"{page.relative_to(root)}: external resource {url}")
    if "calmteams-" in text:
        csp = re.search(r'http-equiv="Content-Security-Policy" content="([^"]*)"', text)
        if not csp or "img-src 'self'" not in csp.group(1):
            bad.append(f"{page.relative_to(root)}: uses a calmteams- image but its CSP has no img-src 'self'")
    visible = re.sub(r"<[^>]+>", " ", text)
    for pat in BANNED:
        if re.search(pat, visible, re.I):
            bad.append(f"{page.relative_to(root)}: banned wording /{pat}/")
    flat = re.sub(r"\s+", " ", visible)
    if needs_disclaimer and not any(d in flat for d in DISCLAIMERS):
        bad.append(f"{page.relative_to(root)}: missing the disclaimer")
    if needs_disclaimer and not any(s in flat for s in STUDENTS):
        bad.append(f"{page.relative_to(root)}: the disclaimer does not say we are students")


for demo in demos:
    index = demo / "index.html"
    if not index.exists():
        bad.append(f"{demo.relative_to(root)}: missing index.html")
    for page in sorted(demo.rglob("*.html")):
        check_page(page, page == index)
    # Translations live in scripts (e.g. i18n.js), so their text is held to the same wording rules.
    for js in sorted(demo.rglob("*.js")):
        for pat in BANNED:
            if re.search(pat, js.read_text(encoding="utf-8"), re.I):
                bad.append(f"{js.relative_to(root)}: banned wording /{pat}/")
    for css in demo.rglob("*.css"):
        for url in re.findall(r"url\(\s*['\"]?(https?:[^)'\"]+)", css.read_text(encoding="utf-8")):
            bad.append(f"{css.relative_to(root)}: external url() {url}")

# The landing pages at / and /for/: not demos, but pages people can reach.
for folder in (demos_dir, for_dir):
    for page in sorted(folder.glob("*.html")):
        check_page(page, page.name == "index.html")

# The shared CalmTeams brand files: plain shapes and outlined text only.
for svg in sorted(brand_dir.glob("*.svg")) if brand_dir.is_dir() else []:
    text = svg.read_text(encoding="utf-8")
    name = svg.relative_to(root)
    for pat in (r"<script", r"<style", r"<metadata", r"font-family", r"<image", r"<text"):
        if re.search(pat, text, re.I):
            bad.append(f"{name}: has {pat.lstrip('<')}")
    for url in re.findall(r"https?://[^\s\"')]+", text):
        if url != "http://www.w3.org/2000/svg":
            bad.append(f"{name}: URL {url}")
    if "<title>CalmTeams by CalmCampus</title>" not in text:
        bad.append(f"{name}: missing <title>CalmTeams by CalmCampus</title>")
if not brand_dir.is_dir():
    bad.append("demos/assets/calmteams: missing")

print("\n".join(bad) or f"ok ({len(demos)} demos)")
sys.exit(1 if bad else 0)

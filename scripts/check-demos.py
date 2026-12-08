#!/usr/bin/env python3
"""Checks for the company demos, run by CI and by hand:  python3 scripts/check-demos.py

For every demo folder, demos/<id>/ and demos/for/<id>/ (demos/for/ itself is not a demo):
1. There is an index.html.
2. Every relative href/src in its pages points at a file that exists.
3. No page or stylesheet loads anything from another host (plain <a href> links are fine).
4. Every index.html carries the CalmCampus disclaimer (in English, Dutch or French) and says we are students;
   no page or script has the banned wording (English, Dutch or French).
The landing pages, demos/index.html and demos/for/index.html, get the same page checks and need the disclaimer too.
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
    if needs_disclaimer and not any(s in flat for s in STUDENTS):
        bad.append(f"{page.relative_to(root)}: the disclaimer does not say we are students")


for demo in demos:
    index = demo / "index.html"
    if not index.exists():
        bad.append(f"{demo.relative_to(root)}: missing index.html")
    for page in sorted(demo.rglob("*.html")):
        check_page(page, demo, page == index)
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
        check_page(page, folder, page.name == "index.html")

print("\n".join(bad) or f"ok ({len(demos)} demos)")
sys.exit(1 if bad else 0)

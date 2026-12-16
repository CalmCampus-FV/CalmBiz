# CalmBiz

CalmBiz holds the CalmCampus demos and prototypes for companies (staff wellbeing, aimed at employers). There is one general demo (`/demo/`, no company name) and four company demos: BubblyDoo (`/bubblydoo/`), Liantis (`/for/liantis/`), Securex (`/for/securex/`) and Xerius (`/for/xerius/`). University demos live in [CalmCampus-FV/CalmUni](https://github.com/CalmCampus-FV/CalmUni), the website (including [calmcampus.app/companies/](https://calmcampus.app/companies/)) in [CalmCampus-FV/CalmWeb](https://github.com/CalmCampus-FV/CalmWeb), the iOS app in [CalmCampus-FV/CalmCampus](https://github.com/CalmCampus-FV/CalmCampus), and the research and design archive in [CalmCampus-FV/CalmCampus](https://github.com/CalmCampus-FV/CalmCampus) under `archive/`.

## Layout

- `demos/for/<id>/` - one folder per demo made for a named organisation (`liantis`, `securex`, `xerius`), with an `index.html`, self-contained (relative paths, no files from outside the folder) except for the shared brand folder below. `demos/bubblydoo/` is the one older demo at the root; its link was sent, so it stays there. See `demos/README.md`.
- `demos/demo/` - the general company demo at `https://biz.calmcampus.app/demo/` (EN/NL/FR, `?lang=nl|fr|en`). It carries no company name.
- `demos/index.html`, `demos/site.css` - the root landing page; it links to the general demo only.
- `demos/assets/calmteams/` - the CalmTeams brand files shared by all demos (logo SVGs, icons, share image, `brand.css`), linked with root-absolute paths such as `/assets/calmteams/calmteams-horizontal.svg`. `demos/favicon.ico` is a copy of `calmteams-favicon.ico`.
- `docs/brand/` - the brand sheet (`calmteams-5f.png`), the generator for the brand files (`build_calmteams_assets.py`) and a preview page. Not deployed.
- `vercel.json` - hosting is Vercel: every push to `main` runs `python3 scripts/check-demos.py` as the build (a failing check blocks the deploy) and serves `demos/` at `https://biz.calmcampus.app/` (custom domain set in the Vercel project). It also sets trailing slashes, the `X-Robots-Tag` headers and the security headers.
- `scripts/check-demos.py` - the check CI runs: every demo has an index.html, links resolve, nothing loads from other hosts, the disclaimer is present, the banned wording is absent, pages that show a brand image allow it in their CSP, and the brand SVGs stay plain.

## Rules for demos

- Plain HTML/CSS/JS, no build step unless a demo really needs one. No backend, no accounts, no analytics, no third-party scripts, fonts or embeds.
- Answers stay on the device (local storage); nothing is sent anywhere.
- Never invent content: no fake company names, logos, testimonials, quotes, numbers or results. The only logo allowed is CalmCampus's own CalmTeams mark from `demos/assets/calmteams/`; never a logo or the colours of the named organisation. Labelled example data is allowed only when it is clearly marked Example.
- Demos are published from this repo's Vercel project (`biz.calmcampus.app/for/<id>/`). Once a link is sent, never move or rename it.

## Wording rules (all CalmCampus copy)

- Never claim pilots, results, partnerships or detection. No claim that CalmCampus notices anything early, finds or stops burnout, or gets people to seek help. It can point to support that already exists, if the person wants.
- Demos for a named organisation say they are a demo, not a product of that organisation, not used or offered by it, with no partnership.
- The app is designed to read health data (sleep, steps) and screen time, only on the phone. That is planned and not in the current version: word it conditionally, and never hide it.
- Company demos are branded "CalmTeams by CalmCampus", use florian@calmcampus.app, and every booking button opens https://calendar.app.google/NNy3jPpwusD2g5699 in a new tab.
- Every user-facing surface carries the full disclaimer: we are students, not medical professionals; CalmCampus does not diagnose or treat; we strongly suggest a doctor, occupational health, HR or another support service.
- The check-in takes less than a minute. Data stays on the phone.
- No em or en dashes. Names: Florian Braùn (with the ù) and Hélène David.

## Commands

```bash
python3 scripts/check-demos.py
python3 -m http.server 8080 --directory demos   # view the demos locally
```

CI (`.github/workflows/ci.yml`) runs the check on every push and PR. `.github/workflows/claude.yml` is the Claude Code action (write access, triggered by `@claude`); it needs the `CLAUDE_CODE_OAUTH_TOKEN` repository secret.

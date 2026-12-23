# CalmBiz

[![CI](https://github.com/CalmCampus-FV/CalmBiz/actions/workflows/ci.yml/badge.svg)](https://github.com/CalmCampus-FV/CalmBiz/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=CalmCampus-FV_CalmBiz&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=CalmCampus-FV_CalmBiz)
[![Security Rating](https://sonarcloud.io/api/project_badges/measure?project=CalmCampus-FV_CalmBiz&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=CalmCampus-FV_CalmBiz)
[![Reliability Rating](https://sonarcloud.io/api/project_badges/measure?project=CalmCampus-FV_CalmBiz&metric=reliability_rating)](https://sonarcloud.io/summary/new_code?id=CalmCampus-FV_CalmBiz)
[![Maintainability Rating](https://sonarcloud.io/api/project_badges/measure?project=CalmCampus-FV_CalmBiz&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=CalmCampus-FV_CalmBiz)

Company demos and prototypes for **CalmCampus**, a weekly wellbeing check-in that takes less than a minute and keeps every answer on the phone. This repository is for staff wellbeing demos aimed at employers.

> We are students, not medical professionals. CalmCampus does not diagnose or treat. If you need help, we strongly suggest a doctor, your occupational health service or another support service. If you are in crisis, contact your local emergency number or a crisis line.

## What's here

| Path | What it is |
|---|---|
| [`demos/`](demos/) | One folder per company demo (`bubblydoo/`, and `for/liantis/`, `for/securex/`, `for/xerius/`), the general demo (`demo/`, live at [biz.calmcampus.app/demo/](https://biz.calmcampus.app/demo/), no company name), plus the root landing page published on Vercel |
| [`demos/assets/calmteams/`](demos/assets/calmteams/) | The CalmTeams logo, icons and share image, shared by all demos |
| [`docs/brand/`](docs/brand/) | The brand sheet, the generator for the brand files and a preview page (not deployed) |
| [`scripts/check-demos.py`](scripts/check-demos.py) | The check CI runs on every demo |

Rules for demos and wording are in [AGENTS.md](AGENTS.md).

## Where it runs

`demos/` is published on Vercel on every push to `main`: live at [biz.calmcampus.app](https://biz.calmcampus.app/). The project is configured in [`vercel.json`](vercel.json): the build runs `python3 scripts/check-demos.py` (a failing check blocks the deploy) and the output directory is `demos/`.

## Related repositories

- [CalmCampus](https://github.com/CalmCampus-FV/CalmCampus): the iOS app
- [CalmWeb](https://github.com/CalmCampus-FV/CalmWeb): the website at calmcampus.app
- [CalmUni](https://github.com/CalmCampus-FV/CalmUni): university demos
- [CalmCampus/archive](https://github.com/CalmCampus-FV/CalmCampus/tree/main/archive): research and design archive

## Team

Florian Braùn and Hélène David.

## License

[MIT](LICENSE) © 2026 Florian Braùn, Hélène David.

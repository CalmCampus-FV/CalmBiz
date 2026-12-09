# Company demos

- `demo/` is the general demo, at `biz.calmcampus.app/demo/`. It carries no company name and is linked from the root page.
- `for/<id>/` holds each demo made for one named organisation. These are unlisted: nothing links to them.
- `bubblydoo/` is the one older company demo at the root. It stays there because its link was sent.

The files at the root of `demos/` are the landing page; `for/index.html` is the page at `/for/`.

Each demo folder has an `index.html` and everything it needs (nothing loaded from other hosts). The one exception to "no files from outside the folder" is `assets/calmteams/`: the CalmTeams logo, icons and share image, shared by all demos and linked as `/assets/calmteams/...`. They are built by `docs/brand/build_calmteams_assets.py`. Never move or rename a folder once its link was sent.

Never invent content: do not add placeholder companies, logos, quotes or numbers. The CalmTeams mark is the only logo; never a logo of the named organisation. A folder is created only for a real demo that Florian or Hélène asked for, and example data is always labelled as an example.

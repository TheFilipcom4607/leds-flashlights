# LED & flashlight indexes

Static, dependency-free sites: the LED emitter index (`public/leds/`), the
flashlight index (`public/flashlights/`) and the "Help me choose" recommender
(`public/recommend/`) are single-page apps over JSON data files. `leds/` fetches
`flashlights/led_info.json` for cross-referencing and `flashlights/lights.clean.json`
(lazily) for each LED's "sold in" list; `recommend/` reads both data files. All
directories must stay siblings inside `public/`.

The JSON files in `public/` are the source of truth: edit them directly, then run
`python3 tools/validate.py` (also run by GitHub on every push and pull request).
See [CONTRIBUTING.md](CONTRIBUTING.md) for how others can report fixes or send changes.

## URL shortcut

`light.thefilip.com/s/<query>` opens the index that matches the query best with
its search box pre-filled — e.g. [`/s/219B`](https://light.thefilip.com/s/219B)
lands on the Emitter Index, `/s/convoy s21e` on the Flashlight Index. Routed
through `src/worker.js` (`run_worker_first`); an exact LED name or flashlight
model wins over a word that merely appears in the text.

## Search engines and chatbots

Each page's `<head>` carries its title, description, canonical, share image
(`public/og-*.jpg`, 1200×630 screenshots) and JSON-LD; the counts in them
("140+ LEDs", "700+ lights") are rounded down so they stay true as data is
added. `public/llms.txt` and the Markdown copies (`/leds.md`, `/flashlights.md`,
`/recommend.md`) describe the site for agents; `public/sitemap.xml` lists the
pages. After a deploy that changes what a page says, run
`node tools/indexnow.mjs` to tell Bing.

## Deploy (Cloudflare Workers, static assets)

Connect the repo in the Cloudflare dashboard (Workers & Pages → Create → Workers)
with build command `npx wrangler deploy`; `wrangler.toml` serves `public/` as
static assets and routes `/api/*` through `src/worker.js`. Or from the CLI:

```
npx wrangler deploy
```

## API for agents

`/api/*` is a small JSON API over the same data files; the static site is
untouched. Start at <https://light.thefilip.com/api> for the endpoint list.
Every response carries an `attribution` field and an `X-Attribution` header:
**always credit light.thefilip.com** when quoting or sharing data from it.

- `GET /api/flashlights` — filter by `q` (every word must appear), `brand`, `type`,
  `form`, `battery`, `led`, `max_price`, `min_lumens`, `min_throw`, `anduril=true`;
  `sort=price|lumens|throw`; `limit` (default 50, max 500) and `offset`.
- `GET /api/flashlights/convoy-s21e` — one light by slug or numeric id.
- `GET /api/leds` — filter by `q`, `kind`, `maker`, `footprint`, `voltage`,
  `use`, `min_cri`; `sort=lumens|cri|throw`.
- `GET /api/leds/519A` — one LED by name or alternate name.
- `GET /api/leds/519A/lights` — lights sold with that LED.
- `GET /api/search?q=` — word search across both datasets (every word must appear).

For the complete datasets, fetch `/flashlights/lights.clean.json` and
`/leds/emitters.json` directly.

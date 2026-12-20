# EnerFab — enerfab.lk

Website for EnerFab (Pvt) Ltd, a Sri Lankan biomass and renewable-energy engineering company (since 2005). It runs as a **Cloudflare Worker** with static assets, deployed from GitHub with `npx wrangler deploy` (config: `wrangler.jsonc`). Company facts come from the older site, efpl.org, which stays online.

**Launch, security and SEO steps: [SEO-SECURITY-BLUEPRINT.md](SEO-SECURITY-BLUEPRINT.md).**

## Pages

| URL | What it is |
|---|---|
| `/` | Home: scroll-driven 3D tour of a gasifier plant |
| `/solutions/` | Hub for the six divisions |
| `/solutions/biomass-gasifiers/` and five more | One page per division |
| `/projects/` | Case studies |
| `/faq/` | Technical FAQ |
| `/insights/` | Energy knowledge hub: 6 guides (edit in `tools/articles.py`) |
| `/about/`, `/videos/`, `/recognition/`, `/contact/` | Company pages |

## Folders

```
public/                 the website (everything Cloudflare serves)
src/worker.js           Worker: serves public/, sends /api/inquiry to src/inquiry.js
src/inquiry.js          secure form handler (reCAPTCHA, validation, email via Resend)
wrangler.jsonc          Cloudflare config (Worker name must match the dashboard)
tools/build.py          generates every page in public/, plus sitemap.xml, robots.txt, _headers, _redirects
tools/articles.py       knowledge hub articles (text, key points, sources)
tools/serve.py          local preview that applies the same security headers as Cloudflare
public/css/style.css    all styles
public/js/main.js       menu, motion (GSAP, ScrollTrigger, SplitText, Lenis), form, videos
public/js/plant3d.js    the 3D gasifier plant (three.js)
public/js/vendor/       self-hosted libraries (no third-party script CDNs)
public/assets/img/      photos (.jpg plus .webp copies)
```

## Edit and preview

Change text in `tools/build.py`, then:

```bash
python tools/build.py
```

```bash
python tools/serve.py
```

Open http://localhost:8080. Don't hand-edit the generated `index.html` files: the next build overwrites them. New photos go in `public/assets/img/` as `.jpg`; the build makes WebP copies automatically (needs `pip install pillow`).

To test with Cloudflare's real runtime instead, run `npx wrangler dev`. The form only sends emails on Cloudflare. Set it up as described in section 3 of the blueprint.

## Projects, letters and the plant chart

`tools/projects.py` holds every project page, the client letters (`LETTERS`), the
Sustainable Energy Authority letter (`AUTHORITY`) and the rows of the CO₂ chart
(`LEDGER`). Edit it, then run `python tools/build.py`.

The letter images in `public/assets/img/letter-*.jpg` have signatures and private
contact details blurred. Keep the originals in `new projects/`: that folder is in
`.gitignore` and must never be published.

## Design

- Daylight colours; violet is used only for gas and flame, orange only for actions.
- `public/js/plant3d.js` draws the 3D plant. `plant-still*.webp` is a still of the
  same scene that shows until the 3D starts.
- Phones (760px and under) get their own layout: a bottom tab bar, a slide-up menu
  and rows you swipe sideways.

## Speed, fallbacks and AI agents

- The first screen is a still picture (`plant-still-tall.webp` on phones, `plant-still.webp` on wide screens). The 3D model replaces it when the page is idle. Data saver, no WebGL, a lost graphics context or a failed download keep the still.
- Phones do not download GSAP or Lenis: their motion is CSS scroll-driven animation (end of `style.css`). Browsers without it show everything in place.
- The font is hosted here (`assets/fonts/archivo.woff2`, weights 400 to 640, widths 84 to 112).
- `tools/build.py` also writes a Markdown copy of every page (`index.md`), `llms.txt`, `llms-full.txt`, `robots.txt` and `.well-known/security.txt`. Rebuild at least once a year so security.txt does not expire.
- `tools/lastmod.json` remembers when the words of each page last changed, for the sitemap. Commit it.

### Turning on the inquiry form

The form uses Google reCAPTCHA v3 (invisible). The page asks `GET /api/inquiry` whether sending is set up; until it is, or if anything fails, the visitor's email app opens with the message filled in.

To switch it on, add two secrets to the `efpl-website` Worker in Cloudflare (Settings > Variables and Secrets): `RECAPTCHA_SECRET_KEY` from Google and `RESEND_API_KEY` from Resend, and verify enerfab.lk as a sending domain in Resend. No rebuild is needed. Never commit either value: this repository is public.

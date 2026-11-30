# Plexativa site

Landing page for Plexativa, a software studio. Static HTML and CSS, no build step.

## Structure

- `index.html` — page content, bilingual copy (EN/AR via `data-en` / `data-ar`) and the i18n/menu/form script
- `styles.css` — all styles (black and silver, matches the logo)
- `assets/` — optimised images (WebP), favicons, app icons and the social preview image
- `fonts/` — self-hosted Inter and Noto Sans Arabic (variable WOFF2)
- `robots.txt`, `sitemap.xml`, `site.webmanifest` — SEO / install metadata
- `vercel.json` — cache and security headers for Vercel

The logo is no longer embedded as base64. Images live in `assets/` and are served with `srcset` at the right size.

## Preview locally

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy

The site is deployed on Vercel at <https://plexativa.vercel.app/>. Pushing to the connected branch redeploys it.

If the domain ever changes, update it in:

- `index.html` (`canonical`, `og:url`, `og:image`, Twitter image, JSON-LD `url`/`logo`/`image`)
- `robots.txt` (sitemap URL)
- `sitemap.xml` (`loc`)

## Notes

- **Language** — the toggle switches every `data-en` / `data-ar` element, updates `<html lang/dir>`, title, meta description, Open Graph/Twitter tags and the shareable URL (`?lang=ar`). The preference is stored in `localStorage`.
- **Entry effect** — the hero logo lights up like glass: a masked halo, an inner glow and a one-off light sweep (`logo-mask.png`, `logo-glow.webp`). The chime is synthesised with the Web Audio API, so there is no audio file to download. Browsers block audio until the visitor interacts, so the chime plays on the first tap / key press / scroll and the sweep replays with it. The speaker button in the nav mutes it (`plx-sound` in `localStorage`), and both effects respect `prefers-reduced-motion`.
- **Contact form** — no backend: it opens WhatsApp or the visitor's email app with a prefilled message, so nothing is stored on the site.
- **Selected work** — the section is intentionally a "coming soon" placeholder until real case studies are ready. Replace `.work-soon` in `index.html` with project cards when available.
- **Images** — if you replace a photo, export it at the same aspect ratio and regenerate the `srcset` sizes used in `index.html` (hero: 760/1140/1536 widths, team: 400/560 widths).
- **Fonts** — Inter and Noto Sans Arabic are licensed under the SIL Open Font License.

## Links

- Instagram: <https://www.instagram.com/plexativa/>
- Facebook: <https://www.facebook.com/share/18qFS2CMKS/>
- TikTok: <https://www.tiktok.com/@plexativa8>
- LinkedIn: <https://www.linkedin.com/in/plexativa-tech-969282453/>
- Contact: plexativa@gmail.com

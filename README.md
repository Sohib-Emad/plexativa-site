# Plexativa site

Landing page for **Plexativa**, a software studio building websites, mobile apps, and custom systems. Static site — no build, no framework, no dependencies.

- **Live:** https://plexativa.vercel.app/
- **Deploy:** Vercel (push to connected branch redeploys)

## Structure

- `index.html` — page markup, bilingual copy (`data-en` / `data-ar`), SEO/OG/Twitter/JSON-LD metadata
- `css/` — styles split by concern: `tokens.css`, `base.css`, `components.css`, `sections.css`, `rtl.css`, `responsive.css`, `motion.css`
- `js/app.js` — i18n toggle, mobile menu, team render, contact form (WhatsApp/email handoff), hero entry effect
- `assets/` — WebP images, favicons, app icons, social preview (`og-image.jpg`)
- `fonts/` — self-hosted Inter + Noto Sans Arabic (variable WOFF2, SIL OFL)
- `robots.txt`, `sitemap.xml`, `site.webmanifest` — SEO / install metadata
- `vercel.json` — cache and security headers

## Sections

- **Hero** — logo + primary CTA
- **Services** — what Plexativa builds
- **Team** — data-driven org tree rendered from `TEAM_TREE` in `js/app.js` (Founder & CEO, Head of Web, AI Engineer)
- **Selected work** — "coming soon" placeholder until real case studies exist (`.work-soon` in `index.html`)
- **Contact** — form that opens WhatsApp or the visitor's email app with a prefilled message (nothing stored)

## Preview locally

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Bilingual (EN / AR)

- Language toggle switches every `data-en` / `data-ar` element.
- Updates `<html lang/dir>`, title, meta description, Open Graph/Twitter tags, and share URL (`?lang=ar`).
- Preference stored in `localStorage`.
- When adding/changing copy, update both EN and AR values.

## Team data

Team cards are rendered by `js/app.js` from `TEAM_TREE`:

```js
{ roleEn, roleAr, members: [{ nameEn, nameAr, image, imageSrcSet }] }
```

Add a member/tier there; keep image aspect ratio consistent with existing photos. Prefer sized WebP variants (`*-400.webp 400w, *-560.webp 560w`).

## Notes

- **Entry effect** — hero logo lights up (masked halo, inner glow, soft flash, light sweeps) using `assets/logo-mask.png` and `assets/logo-glow.webp`. No audio. Click hero logo to replay. Disabled for `prefers-reduced-motion`.
- **Contact config** — `WHATSAPP_USER = "plexativa"`, `EMAIL = "plexativa@gmail.com"` in `js/app.js`.
- **Domain change checklist:** update `index.html` (`canonical`, `og:url`, `og:image`, Twitter image, JSON-LD `url`/`logo`/`image`), `robots.txt` (sitemap URL), `sitemap.xml` (`loc`).

## Links

- Email: <plexativa@gmail.com>
- WhatsApp: <https://wa.me/plexativa>
- Instagram: <https://www.instagram.com/plexativa/>
- Facebook: <https://www.facebook.com/share/18qFS2CMKS/>
- TikTok: <https://www.tiktok.com/@plexativa8>
- LinkedIn: <https://www.linkedin.com/in/plexativa-tech-969282453/>

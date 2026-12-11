# AGENT.md

## Project
- Plexativa landing site (software studio). Static site, no build, no framework, no dependencies.
- Live: https://plexativa.vercel.app/ (Vercel, deploy on push to connected branch).
- Entry: `index.html`. Styles: `css/` (`tokens.css`, `base.css`, `components.css`, `sections.css`, `rtl.css`, `responsive.css`, `motion.css`). Logic: `js/app.js`. Assets: `assets/`. Fonts: `fonts/` (self-hosted WOFF2).

## Run
```sh
python3 -m http.server 8000
# http://localhost:8000
```

## Page sections (index.html)
- `#hero` (logo + CTA), `#services`, `#team` (rendered by JS into `#team-container`), `#work` ("coming soon" placeholder), `#contact` (form), footer + floating WhatsApp button.

## Conventions
- Bilingual EN/AR: visible copy uses `data-en` / `data-ar` on elements; `js/app.js` switches `html lang/dir`, title/meta/OG/Twitter, share URL (`?lang=ar`), and stores choice in `localStorage`. Keep both languages when adding/changing copy.
- Team is data-driven: edit `TEAM_TREE` in `js/app.js` (tiers with `roleEn/roleAr`, `members[]` with `nameEn/nameAr`, `image`, `imageSrcSet`). `renderTeam()` builds markup. Current roles: Founder & CEO, Head of Web, AI Engineer.
- Images: WebP in `assets/`. Prefer sized variants (`name-400.webp 400w, name-560.webp 560w`) and set `srcset`; keep aspect ratio consistent with existing team photos. Favicons/app icons/OG image also in `assets/`.
- Contact: no backend. Form opens WhatsApp or mailto with prefilled message (`WHATSAPP_USER = "plexativa"`, `EMAIL = "plexativa@gmail.com"` in `js/app.js`).
- Hero entry effect uses `assets/logo-mask.png` + `assets/logo-glow.webp`; respects `prefers-reduced-motion`; click hero logo replays.
- Keep changes minimal; match existing vanilla JS/CSS style. No dependencies, no build step.
- Domain change checklist: `index.html` (canonical, `og:url`, `og:image`, Twitter image, JSON-LD `url/logo/image`), `robots.txt` (sitemap URL), `sitemap.xml` (`loc`).

## Key contacts/links
- Email: plexativa@gmail.com
- WhatsApp: https://wa.me/plexativa
- Instagram: https://www.instagram.com/plexativa/
- Facebook: https://www.facebook.com/share/18qFS2CMKS/
- TikTok: https://www.tiktok.com/@plexativa8
- LinkedIn: https://www.linkedin.com/in/plexativa-tech-969282453/

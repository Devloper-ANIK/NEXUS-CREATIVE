# NEXUS CREATIVE

A complete static, multipage creative studio website. Original supplied logo; Deep Emerald, Champagne Gold and Ivory. HTML, CSS, JavaScript modules, compiled Tailwind, GSAP with ScrollTrigger/Flip/SplitText, Lenis, Lucide and EmailJS. No Java, XAMPP, database, React or continuously running backend is needed.

## Run on Windows

1. Install Node.js LTS if you want to rebuild the source.
2. Extract this package.
3. Double-click `PREVIEW-WINDOWS.cmd`. It previews the included production build and opens `http://localhost:4173`.
4. If Node.js is unavailable but Python is installed, the script uses Python's local server instead.
5. Keep the preview window open. Press Ctrl+C to stop it.

Do not open HTML through file://. The interactive service explorer loads local JSON and HTML.

## Edit and build

Run `npm ci`, then `npm run build`, then `npm run check`. Run `npm run preview` to preview the new build.

The `frontend` folder contains real individual HTML pages and modular source assets. `scripts/templates.mjs` is the shared page generator. Edit it for layout and page copy, then rebuild; generated HTML will be replaced. Service definitions and portfolio content live in `frontend/assets/data`. `dist` contains the standalone production website.

## Current content and configuration

- Eight fully described services and 21 individual HTML pages.
- No portfolio images have been supplied for this release. Galleries are intentionally empty; no invented projects are shown. Genuine project entries generate dedicated project pages on the next build.
- EmailJS configuration is intentionally empty. Email submission stays unavailable until valid public configuration and CAPTCHA are supplied. The enquiry form can prepare a WhatsApp brief in the meantime. Opening WhatsApp does not send a message.
- Customer confirmation uses an EmailJS linked Auto-Reply template configured in your account. Acceptance is not a guarantee of delivery.
- No unverified social profiles, testimonials, staff, project counts or claims are published.

## Hosting

Upload the CONTENTS of `dist` to Hostinger `public_html`, including `.htaccess`. Configure HTTPS in the hosting panel. Set your actual domain in `frontend/assets/data/site.json`, rebuild, and upload again so canonical URLs and sitemap point to your domain. See `docs/hosting-guide.md`.

## Documentation

See `docs/architecture.md`, `docs/emailjs-setup.md`, `docs/portfolio-management.md`, `docs/customization-guide.md`, `docs/future-backend-integration.md` and `docs/red-team-testing-report.md`.

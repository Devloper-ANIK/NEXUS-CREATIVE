# Hostinger static deployment

1. Set `url` in `frontend/assets/data/site.json` to your actual HTTPS origin, with no trailing slash. Rebuild if you change the domain or configuration.
2. Use `npm ci`, `npm run build`, `npm run check` when rebuilding. The delivered `dist` already includes compiled assets, pages and local fonts for immediate preview.
3. In the domain's hosting file manager, upload the CONTENTS of `dist` to `public_html`. `index.html` should be directly inside `public_html`, alongside `assets` and `services`.
4. Include `.htaccess`. Turn on hidden-file display if necessary. It provides Apache security headers, cache rules and the custom 404.
5. Configure your domain and HTTPS through the hosting panel. Enable HTTPS redirect there. No Java, MySQL, XAMPP or Docker is required.
6. Check direct service URLs, the 404 page, navigation, phone/email links and the enquiry flow on your actual domain.
7. After EmailJS and CAPTCHA configuration, allow the new origin in both providers and test an authorized real enquiry.
8. Submit `/sitemap.xml` to your search console if you use one.

The `_headers` file supplies similar headers to hosts that support that format. Apache uses `.htaccess`. Confirm headers in your hosting environment; a file alone does not prove that a host applied the policy.

`PREVIEW-WINDOWS.cmd` previews on port 4173. For manual preview use `npm run preview`, then open `http://localhost:4173`. Do not use file://.

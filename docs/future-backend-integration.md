# Future backend integration

Replace the functions in `frontend/assets/js/api/content.js` with calls to your REST content API. Preserve service IDs and project field names to keep the explorer, filters and project viewer stable. A Spring Boot backend with MariaDB/MySQL can serve these endpoints without replacing the public design.

A backend can later validate enquiry payloads, generate durable references, store records, rate-limit submissions server-side and perform email/WhatsApp automation using secrets kept on the server. Treat this as a future integration, not a capability of the current static site.

Authentication, Spring Security, roles, customer/staff/super-admin portals, invoices, receipts, chat and CRM require separate implementation. They are deliberately outside this release. Never add a bearer token or a database password to frontend configuration.

Use explicit opt-in, least-privilege API permissions, safe file handling and server-side validation when introducing those systems. Keep public content endpoints separate from authenticated customer data.

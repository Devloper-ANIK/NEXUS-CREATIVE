# Verification report

## Scope and honest status

This is a static release with 21 base pages and no supplied portfolio images. Genuine projects and the EmailJS public configuration will be provided later. No fabricated projects, reviews, results, staff or clients are included.

## Automated checks

Build and checks are run before delivery. The structural checker verifies unique titles/descriptions, one h1 per page, duplicate IDs, referenced local assets and links, image alternative text and module syntax. The portfolio build validates required records, unique URL-safe IDs, HTTPS external project links and local media availability.

## Pending integration verification

- Real EmailJS request acceptance and company inbox receipt: not tested; configuration absent.
- Customer Auto-Reply receipt and provider logs: not tested; configuration absent.
- Live CAPTCHA and provider origin restrictions: not tested; configuration absent.
- Genuine gallery image navigation, swipe, zoom and full screen: code implemented; awaiting real project assets for representative verification.
- Hostinger headers, custom domain and HTTPS: require the user's hosting account.
- Firefox, Edge, Safari, physical Android/iOS devices: not independently tested.
- Lighthouse and field Core Web Vitals: not measured; requested scores are targets only.

## Security and privacy boundaries

No private keys or SMTP passwords are included. User text is inserted through textContent and DOM construction, not interpreted as HTML. Gallery media is local and project external links require HTTPS. Services stored in sessionStorage contain catalogue IDs and sub-service indices only. The form does not persist customer details. The success page only appears after an accepted primary request and cannot reconstruct sensitive content on reload.

Client-side throttles, validation and honeypots are bypassable. CAPTCHA, origin restrictions and provider quotas must be configured server-side by the email provider. A reference is provisional, not a database record. Prepared WhatsApp links require the visitor to send the message.

## Observed browser checks

The site was exercised in the available Chromium browser. Main navigation, dynamic graphic/interior/digital service changes, multiple service and sub-service selections, expandable selection panel, prefilled enquiry selections, required-field validation, progression through all three form steps, populated review and the unavailable-email state worked. Direct navigation to confirmation showed no false success. No outbound customer message or email was sent.

The mobile menu opened, expanded service links, navigated and closed. Embedded viewport checks at 320, 375 and 768 pixels (with browser scrollbars reducing available content widths to 305, 360 and 753 pixels) found no horizontal page overflow on the checked home and service pages. These are browser layout checks, not physical-device tests.

One source issue discovered during history review was corrected: returning to an already visible service now cancels any pending request for another category. Follow-up Chromium checks passed: Back restored Interior & Exterior Design and Forward restored Digital Marketing, with matching headings and URL hashes.

The original logo was retained byte-for-byte. Final static output is approximately 777 KiB before compression with the supplied JPEG, local font subsets and compiled code. This is an artifact size measurement, not a Lighthouse score. The enquiry form stays disabled until JavaScript has initialized its submit handlers, avoiding accidental native GET submission if initialization fails.

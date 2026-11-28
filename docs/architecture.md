# Architecture

The production artifact is a standalone static directory. The build produces semantic HTML for all major pages. Visitors can read content and follow normal links without JavaScript. Progressive enhancements add galleries, service tabs, selection and enquiry interactions.

`frontend/assets/data/services.json` defines the eight disciplines, descriptions, deliverables, sub-services and FAQs. Each service has one portfolio JSON file. Both service galleries and the main portfolio load those same files through `assets/js/api/content.js`.

`scripts/templates.mjs` owns shared layouts, navigation, footer and page generation. `scripts/build.mjs` generates 21 base HTML pages, adds individual project pages for populated projects, bundles JavaScript with esbuild and compiles Tailwind CSS. The build validates portfolio IDs, required fields and local media paths.

The explorer fetches a service's already rendered HTML and replaces the relevant section without a full reload. Direct service landing pages remain independently indexable. Hashes and browser history work in the main explorer. AbortController prevents fast category changes from applying stale responses.

Service selection is normalized against the service catalogue and stored in sessionStorage as IDs and subcategory indices only. Names, emails, phone numbers and briefs are never stored there. Form fields and accepted enquiry data remain only in the current page's memory. The confirmation URL cannot reconstruct personal details after a refresh.

The modal uses native dialog focus containment, Escape handling, close focus restoration, touch swipes, keyboard image navigation, zoom and fullscreen when supported. It is ready for genuine project content but no projects have been invented to fill it.

## Animation

GSAP handles entrances, scroll reveals, typography, pointer depth and selection/filter transitions. Lenis runs only for fine pointers and is paused for dialogs. Reduced-motion preference skips expensive and animated effects. Text is visible before animation initialization; content and navigation are not gated by a preloader.

## Limitations

Browser validation, honeypots and local throttling can be bypassed. Provider-side origin restrictions, CAPTCHA, quotas and monitoring are needed. There is no authentication, order database, payment or durable enquiry record. An enquiry reference is provisional and random, not a verified order ID.

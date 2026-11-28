# Enable EmailJS

Edit `frontend/assets/js/config/emailjs-config.js`:

```js
EMAILJS_PUBLIC_KEY: 'your-public-key',
EMAILJS_SERVICE_ID: 'your-service-id',
EMAILJS_COMPANY_TEMPLATE_ID: 'your-primary-template-id',
RECAPTCHA_SITE_KEY: 'your-public-v2-site-key',
REQUIRE_CAPTCHA: true
```

These identifiers are public. Never put a private EmailJS key, SMTP password, API bearer token or reCAPTCHA secret in the source.

1. Connect your sending email service in EmailJS.
2. Create a company template with fixed To address `creativenexus79@gmail.com`. Do not accept a dynamic To address for this template. Set Reply-To to `{{email}}`.
3. Use `email-templates/company-notification.html` for its body and `New Project Enquiry | NEXUS CREATIVE | {{reference}}` for the subject.
4. Create a customer template with To address `{{email}}`. Use `email-templates/customer-confirmation.html` and the subject `Your Project Enquiry Has Been Received | NEXUS CREATIVE`.
5. Link the customer template in the company template's Auto-Reply / Linked Template setting. Do not create a chain or self-link.
6. Register a Google reCAPTCHA V2 checkbox site for your actual domain and local test host. Put only its public site key in the frontend config. Enable reCAPTCHA V2 in the primary EmailJS template and put its secret in the EmailJS dashboard only.
7. Restrict allowed origins in EmailJS to your actual production and necessary test origins. Review provider quotas and limits. A linked confirmation consumes additional quota.
8. Run `npm run build`, `npm run check`, deploy the new `dist` and perform an authorized real submission. Check EmailJS logs, company inbox and customer inbox separately, including spam folders.

The template parameters are `reference`, `submitted_at`, `full_name`, `company`, `email`, `mobile`, `country_code`, `mobile_full`, `whatsapp`, `city`, `state`, `country`, `services`, `subservices`, `project_title`, `requirements`, `budget`, `deadline`, `reference_url`, `portfolio_project`, `additional`, and the provider's `g-recaptcha-response`.

The UI declares acceptance only after the primary EmailJS request succeeds. Email acceptance is not a delivery guarantee. Linked-template delivery must be verified in your account. The static website cannot guarantee durable uniqueness, prevent a modified client from sending requests, or hide public identifiers.

Official documentation: https://www.emailjs.com/docs/user-guide/auto-reply/ ; https://www.emailjs.com/docs/user-guide/adding-captcha-verification/ ; https://www.emailjs.com/docs/sdk/options/

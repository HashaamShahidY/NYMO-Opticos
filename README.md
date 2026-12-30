# Opticos by NYMO website

Marketing site for `opticos.co.uk`, built in **Next.js** (App Router, TypeScript)
on the shared NYMO design system (see [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)).

```
app/              routes: home, product pages ([slug]), pricing, book-a-demo, legal, 404, sitemap, robots
components/core/  shared NYMO components (header, footer, sections, icons, behaviour runner)
components/site/  this site's interactive product screens
lib/core/         shared behaviour (plain JS, re-initialised on each page view)
lib/site/         content and page data, site-specific behaviour, metadata helper
styles/           theme tokens, core library, premium layer, site styles
public/           logo, photos (credits in images/CREDITS.md), company logos
```

## Develop

Node 20.9 or newer.

```
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (every page is prerendered as static HTML)
npm run start      # serve the production build
npm run check:words # after a build: tests the wording rules below on every page
```

## Phone and email checks on the demo form

- **Format** (always on): UK numbers only, premium and 084/087/070 numbers refused, email format,
  a domain that can receive email, and "Did you mean gmail.com?". Rules: `lib/core/contact.ts`.
- **Codes** (a second step after the four fields): text, WhatsApp or phone call, and email. On
  Vercel they are off until these are set in Settings > Environment Variables, then redeploy:

| Variable | Value |
|---|---|
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN` | from the Twilio console |
| `TWILIO_VERIFY_SERVICE_SID` | the Verify service (starts `VA`) |
| `NYMO_VERIFY_CHANNELS` | any of `sms,whatsapp,call,email` (default `sms,call`) |
| `NYMO_ENQUIRY_URL` | the Make webhook that fills the Nymo Sales Database sheet. Secret: see below |

`whatsapp` needs an approved WhatsApp business sender on the Verify service; `email` needs a
SendGrid account linked to it. In Twilio, allow the United Kingdom only and keep Fraud Guard on.
In WordPress the theme emails codes itself; Twilio goes in Settings > NYMO verification.

**Sales sheet.** Each finished enquiry is a form-encoded POST with `name`, `email`, `phone`,
`businessName`, `notes` and `leadSource` (always `Nymo Opticos`), the names NYMO's other sites use.
Anyone with the webhook address can write to the sheet and this repository is public, so never
commit it: set it in Vercel, and in `.env.webhook.local` (`NYMO_ENQUIRY_URL=...`, ignored by git) for
the WordPress build. In WordPress it can be changed in Settings > General.

The server checks everything again (`app/api/`, or `wordpress/theme/verify.php`), and an enquiry
without valid codes is refused. `npm run build:wp` overwrites `.next`: run `npm run build` again
before `npm run start`.

## WordPress theme

The same site can be installed on a WordPress site as a theme (an exact copy; page text is
changed here, not in WordPress):

```
npm run build:wp -- --origin=https://opticos.co.uk
```

This writes `dist/nymo-opticos-theme.zip`. In wp-admin: Appearance > Themes > Add New Theme > Upload
Theme, then Activate; Settings > Permalinks: Post name. Book a Demo enquiries are emailed
(Settings > General sets the address) and kept under Enquiries. The theme's PHP is in
`wordpress/theme/`; see its `readme.txt`. WordPress must sit at the root of the domain, and the
theme folder must stay named `nymo-opticos`.

## Deploying on Vercel

Import the repository in Vercel: it detects Next.js, so keep the default settings. Every push
to `main` deploys.

Copies served on `*.vercel.app` send `X-Robots-Tag: noindex` (set in `next.config.ts`) so the
staging site is not indexed; the real domain is unaffected. `/thank-you/` is always noindex and is
left out of the sitemap.

## Feature status: one list

`lib/site/features.ts` says for each feature whether it is available, set up for the clinic, in development, planned or
not supported. The menu, cards and lists read it: "in development" shows a "Coming soon" tag, "planned" and "not supported"
are left out. **The values are provisional until NYMO confirms them.** Change a value there and the site follows.

## Demo clinic websites

`/demo/consultant/`, `/demo/clinic/` and `/demo/hospital/` are made-up clinics (content: `lib/site/demos.ts`, look:
`styles/site/demo.css`, behaviour: `lib/site/demo.js`). They are noindex and out of the sitemap. Booking, payment, portal and
chat are scripted: nothing is sent, booked or charged, and there is no card form. "Make it yours" tells the form which demo was seen.

## Wording rules (from the brief)

`npm run check:words` fails if a page breaks one of these:

- No absolute promises: never "guaranteed" or "safer", and no visual results promised.
- National Ophthalmology Database audit export is always "subject to confirmation".
- No medicine, implant or device brands.
- The software never diagnoses. The AI drafts, a clinician approves.
- No optician or eyewear retail words: that is NYMO Optical.

## Photos

Saved at `public/images/<name>-<width>.webp` and `.avif`: `hero-cataract-theatre` (3:2) at 800, 1200, 1600 and 2000px wide, the
others (16:9) at 480, 800 and 1200px. Names, photographers and links: `public/images/CREDITS.md`. A photo with any file missing is
not shown, and the page still works.

## Still to confirm with NYMO (from the brief)

Product
- The status of every feature in `lib/site/features.ts`, above all: imaging devices, audit export, theatre workflows, shared care.
- Which assurance marks cover Opticos (`MARKS` in `lib/site/content.ts`). None is shown until then.
- The "Works with" list. It is the one used on other NYMO sites.
- Real screenshots to replace the design mock-ups.

Clinical and legal
- A consultant ophthalmologist to review the clinical wording and the example records.
- The demo clinics' treatment wording against ASA rules, because clinics may copy it.
- Privacy policy, terms and cookie policy: written from what the site does, for NYMO and its legal adviser to approve.

Commercial and technical
- `opticos.co.uk`: available and approved, and "Opticos" checked as a trade mark.
- Prices (every card says "Request a quote"), contract length, set-up fee and support hours.
- Logo and brand guidelines, contact email (`SITE.email`), login address (`SITE.login`), a live link for NYMO Optical (`FAMILY`).
- `NYMO_ENQUIRY_URL` in Vercel: until it is set there, the form tells visitors their details were not
  sent and to call instead (a local copy still shows the thank-you page).

## Search settings (WordPress)

The WordPress pages are ready-made HTML, so `wordpress/theme/seo.php` writes Yoast SEO's settings into
them. Titles and descriptions start from `pageMeta()` in the pages and `lib/site/content.ts`;
keyphrases are in `wordpress/keyphrases.json`. After uploading a theme with new wording, press
"Update the search wording" in wp-admin. Anything changed in Yoast by hand is kept.

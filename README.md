# WCA INTERNATIONAL LOGISTICS LLC — Corporate Website

Static site (HTML/CSS/JS, no framework) + one Vercel serverless function for the contact form.
Domain: **wcainternationallogistics.com** · Contact: wcaintlogitecllc@gmail.com

## Structure
```
index.html            Home (hero, solutions, automation lab, value calculator, technology, industries,
                      process, about, concept demos, service models, responsible technology, FAQ, contact)
privacy-policy.html · terms-of-use.html · cookie-policy.html · 404.html
style.css · script.js
api/contact.js        POST /api/contact → validation + anti-spam + email via Resend
assets/               fonts (self-hosted), favicon, brand mark, og-image
vercel.json           clean URLs, security headers (CSP with JSON-LD hashes), cache
sitemap.xml · robots.txt
```
Fonts: Sora, Inter, IBM Plex Mono (SIL OFL, self-hosted). No external requests, no analytics.

## Deploy (GitHub + Vercel)
1. Create a GitHub repository (e.g. `wca-international-logistics-llc`) and upload **the contents of this folder** to the root.
2. Vercel → Add New → Project → import the repository. Framework preset: **Other**. Build command: empty. Output directory: empty (root).
3. Vercel → Settings → Environment Variables (Production):
   - `RESEND_API_KEY` — from resend.com (required; without it the form answers 503 and shows the email fallback)
   - `CONTACT_TO` — `wcaintlogitecllc@gmail.com`
   - `CONTACT_FROM` — sender on a domain verified in Resend, e.g. `WCA Website <inquiries@wcainternationallogistics.com>`
   - `ALLOWED_ORIGINS` — `https://wcainternationallogistics.com,https://www.wcainternationallogistics.com`
4. Redeploy after adding variables.

## Domain / DNS
Vercel → Settings → Domains → add `wcainternationallogistics.com` and `www.wcainternationallogistics.com`.
Set the **apex as primary** and let `www` redirect to it (Vercel does this in the Domains screen).
At the registrar: `A @ 76.76.21.21` and `CNAME www cname.vercel-dns.com` (or the values Vercel shows).

> Do NOT add host-based www/apex redirects to vercel.json. The canonical, sitemap and OG URLs use the apex;
> if you choose www as primary in Vercel instead, change `SITE` in the generator and rebuild.

## Resend (form email)
1. resend.com → Domains → add `wcainternationallogistics.com` → add the DNS records shown (SPF/DKIM) → Verify.
2. API Keys → create a key with "Sending access" → paste into `RESEND_API_KEY`.
3. Test the form on the live site; the email arrives with Reply-To = visitor's address.

## Content rules followed
- Phone number not published (pending confirmation of public use).
- No member names, EIN, filing data, signatures or ID documents published.
- No clients, testimonials, statistics, certifications (SOC 2 / ISO / GDPR) or partnerships claimed.
- Third-party platforms listed as "subject to capability confirmation, no partnership implied".
- "Digital logistics" explicitly limited to information flows — no freight, customs or warehousing.
- Demos, assistant and calculator labelled illustrative / scripted / estimate.
- The address shown is a business mailing address; the site states services are delivered remotely.

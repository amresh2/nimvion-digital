# NIMVION DIGITAL — Website starter

A responsive Next.js App Router website for NIMVION DIGITAL with a premium midnight-black and champagne-gold design, service pages, portfolio concepts, blog, legal pages and a server-side contact API.

## Included pages

- `/` Home
- `/about`
- `/services` and five service detail pages
- `/portfolio`
- `/case-studies`
- `/pricing`
- `/blog` and three starter articles
- `/contact`
- `/privacy`
- `/terms`
- `/api/contact` contact form backend

## Requirements

- Node.js 20.9 or newer
- npm
- A Supabase project for enquiry storage
- A Resend account/API key for email notifications (optional but recommended)

## 1. Install and run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

On Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp`.

## 2. Configure Supabase enquiry storage

1. Create a project at https://supabase.com.
2. Open the project's SQL Editor.
3. Run the SQL in `database/schema.sql`.
4. Open Project Settings → API and copy the Project URL and `service_role` key.
5. Add them to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

The service-role key is secret. Never add it to a `NEXT_PUBLIC_` variable, frontend code, GitHub or screenshots. The contact API writes enquiries server-side. Row Level Security is enabled and public table access is revoked.

## 3. Configure email notifications (optional)

1. Create an account at https://resend.com.
2. Verify a sending domain before production use. Resend's onboarding sender is suitable only for limited testing.
3. Create an API key and set:

```env
RESEND_API_KEY=re_your_api_key
CONTACT_TO_EMAIL=your-inbox@example.com
CONTACT_FROM_EMAIL=NIMVION Website <website@your-verified-domain.com>
```

If Resend is not configured, enquiries are still saved in Supabase; email notifications are skipped.

## 4. Configure site URL and brand contact details

Set `NEXT_PUBLIC_SITE_URL` to the eventual website URL, e.g. `https://nimvion.com`. Update `amreshamreshyadav028@gmail.com` in `lib/site.ts`, `components/Footer.tsx`, contact/legal pages and the API error message after you create your real business email. Update social links in `components/Footer.tsx`.

## 5. Build for production

```bash
npm run build
npm start
```

Deploy to Vercel by importing the Git repository and adding the same environment variables in Project Settings → Environment Variables. Redeploy after changing environment variables.

## Before launch checklist

- [ ] Confirm domain availability and purchase your chosen domain.
- [ ] Replace placeholder email addresses with your real business email.
- [ ] Add real social profile URLs.
- [ ] Replace illustrative portfolio concepts with your own work or keep the concept labels visible.
- [ ] Add real project screenshots and compressed images with descriptive alt text.
- [ ] Review privacy policy, terms, cookie/analytics consent and local legal obligations with a qualified professional.
- [ ] Configure Supabase and Resend, then test the contact form end-to-end.
- [ ] Add Google Search Console and analytics only after configuring appropriate consent and privacy disclosures.
- [ ] Test mobile layouts, keyboard navigation, form validation and page speed.

## Notes

- This project intentionally does not invent client testimonials, awards, company addresses, office locations or performance statistics.
- Pricing is quote-based; paid media spend is separate from management fees.
- The privacy and terms pages are starter templates, not legal advice.
- The contact API validates input, includes a honeypot field and stores enquiries in Supabase. Add production rate limiting (for example, an edge/WAF rule or a managed rate-limit service) before promoting the public form widely.

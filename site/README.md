# Pressure Washington — public site

Next.js 16 (App Router), TypeScript, Tailwind 4. Built for Vercel.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## What's here

- **Pages:** home, seven service pages (one shared template), soft washing, commercial, how pricing works, get your price (quote form), guarantee, service areas, about, contact, terms, privacy, SMS terms, photo credits, 404.
- **Not built yet:** the city pages (`/pressure-washing-[city]-tx`). The city list is in `src/lib/cities.ts` with `published: false`.
- **Content lives in data files:** `src/lib/services.ts` (service copy, tiers, FAQs), `src/lib/form-options.ts` (quote-form options and consent wording), `src/lib/site.ts` (phone, email, hours).

## Before launch

| Item | Where |
| --- | --- |
| Phone number, email and hours are placeholders | `src/lib/site.ts` |
| Photos are openly licensed placeholders, not job photos | `public/images/`, `src/lib/credits.ts` |
| Logo is a text wordmark until the lockups arrive | `src/components/Wordmark.tsx` |
| Quote and contact forms email the owners through Resend once `RESEND_API_KEY`, `LEAD_EMAIL_TO` and `LEAD_EMAIL_FROM` are set. Until then they show the customer an error | `.env.example`, `src/lib/notify.ts` |
| Photo uploads are previewed but not stored | `src/components/quote/QuoteForm.tsx` |
| Terms, privacy and SMS terms are drafts and carry a visible draft notice | `src/components/legal/LegalDoc.tsx` |
| Analytics events are pushed to `dataLayer` only | `src/lib/track.ts` |

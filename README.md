# CONTEXT website

Next.js 16 + Tailwind CSS 4. CONTEXT is a matching platform: it connects creators with companies. It does not list jobs or handle payments.

Frontend only for now: forms, signup, login and profile work in the browser but nothing is saved yet.

## Run it

Easiest: double-click **Start CONTEXT website.bat** in the PROJECT ZEEK folder. It opens http://localhost:3000 and keeps running while its window is open.

Or from PowerShell:

```powershell
cd "C:\Users\murim\OneDrive\Desktop\PROJECT ZEEK\web"
npm run dev
```

Then open http://localhost:3000

## Where things live

- `src/app/` – pages: home, creators, companies, about, contact, signup, login, profile
- `src/components/` – header, footer, logo, cards, forms
- `src/lib/data.ts` – what we match, how-it-works steps, niches, FAQs
- `src/app/globals.css` – brand colours and fonts
- `public/images/` – photos and the logo (`logo-mark.png` is a transparent version generated from `LOGO/Lobo.jpg`)

## Placeholders to replace before launch

- Photos in `public/images/` (several appear to be from Instagram/Pinterest; use owned or licensed images)
- Phone, WhatsApp, email, office address and social links (`footer.tsx`, `contact/page.tsx`, `social-links.tsx`)
- Founder name and quote (`src/app/page.tsx`)

## Next step: backend

Accounts (email + password), saved creator profiles, saved company enquiries, and an admin page for reviewing profiles and making matches.

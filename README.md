# Memoir — Wedding Photo Sharing Platform

A Next.js landing page for Memoir, a wedding guest photo sharing SaaS.

---

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project structure

```
memoir/
├── app/
│   ├── layout.js        # Root HTML layout + metadata
│   ├── page.js          # Home page — wires all sections together
│   └── globals.css      # Design tokens, fonts, animations
├── components/
│   ├── Navbar.js        # Sticky top nav
│   ├── Hero.js          # Hero section with collage + stats
│   ├── HowItWorks.js    # 3-step explainer
│   ├── Features.js      # 6-feature grid
│   ├── Pricing.js       # 3-tier pricing cards
│   ├── Testimonials.js  # 3 customer quotes
│   ├── Footer.js        # Footer with links
│   └── Modals.js        # Signup, Checkout, and Video modals
└── public/              # Static assets (add your images here)
```

---

## Deploying to Vercel (recommended)

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and click **Add New Project**
3. Import your GitHub repo
4. Click **Deploy** — done, live in ~60 seconds

Your site will be live at `https://your-project.vercel.app`.
To add a custom domain (e.g. `memoir.photo`), go to your Vercel project → Settings → Domains.

---

## Next steps — connecting the backend

### Supabase (auth + database)
```bash
npm install @supabase/supabase-js
```
Create a `.env.local` file:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```
Then in `components/Modals.js`, replace the `// TODO` comment with:
```js
import { createClient } from '@supabase/supabase-js'
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
await supabase.auth.signUp({ email })
```

### Stripe (payments)
```bash
npm install stripe @stripe/stripe-js
```
Add to `.env.local`:
```
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
```
Create `app/api/checkout/route.js` as your Stripe Checkout API route.

---

## Customising the content

| What to change | Where |
|---|---|
| Hero headline & subtext | `components/Hero.js` |
| Pricing plans & prices | `components/Pricing.js` |
| Features list | `components/Features.js` |
| Testimonials | `components/Testimonials.js` |
| Brand name / logo | `components/Navbar.js` + `components/Footer.js` |
| Colours & fonts | `app/globals.css` (CSS variables at the top) |
| Page title & SEO | `app/layout.js` |

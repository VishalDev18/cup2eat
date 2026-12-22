# Cup2Eat — Edible, Zero-Waste Cups Website

A modern, fast, fully static business website for **Cup2Eat**, built with React 18, Vite, Tailwind CSS, Framer Motion, Lenis smooth scrolling, React Router, and `react-helmet-async`.

No backend is required — deploy directly to Vercel in minutes.

---

## Tech Stack

- **Framework:** React 18 + Vite (JavaScript)
- **Styling:** Tailwind CSS v3 with custom organic design tokens
- **Animations:** Framer Motion (transform & opacity only, respects `prefers-reduced-motion`)
- **Smooth Scroll:** Lenis
- **Routing:** React Router v6 (lazy-loaded pages + SPA fallback)
- **SEO:** `react-helmet-async`, Open Graph, Twitter Cards, JSON-LD (`Organization` & `Product`), `sitemap.xml`, `robots.txt`
- **Icons:** `lucide-react`
- **Forms:** Formspree (via `VITE_FORM_ENDPOINT`) with instant WhatsApp fallback

---

## Local Development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` if you want to test form submissions or cookie-free analytics locally:

```bash
cp .env.example .env.local
```

Build for production:

```bash
npm run build
npm run preview
```

---

## How to Edit Content

Every piece of visible copy, pricing, image path, phone number, and link lives inside `/src/content/` — **you never need to touch any React component** to update your site.

| File | What It Controls |
| --- | --- |
| `src/content/site.js` | Brand name, tagline, phone, WhatsApp number, email, address, map embed, socials, navbar, footer, SEO defaults |
| `src/content/products.js` | Full product catalog (cards, filters, detail modal, Product JSON-LD schema) |
| `src/content/home.js` | Hero, How It Works, Benefits, Who It's For, Impact Counters, Testimonials, FAQs, CTA banner |
| `src/content/pages.js` | About page, Bulk Orders / Contact page, form labels & validation, 404 page |

### 1. Change a product price
Open `src/content/products.js`, find the product, and update its `price` field:

```js
{
  id: 'classic-vanilla-oat',
  name: 'Classic Vanilla Oat Cup',
  // ...
  price: 0.55, // Updated from 0.49
}
```

### 2. Add a new product
Open `src/content/products.js` and append a new object inside the `products` array:

```js
{
  id: 'matcha-oat-cup',
  name: 'Matcha Oat Cup',
  size: '150 ml',
  sizeGroup: 'Medium (120–150 ml)',
  flavor: 'Matcha',
  price: 0.62,
  currency: '$',
  currencyCode: 'USD',
  image: '/images/product-matcha.webp',
  imageAlt: 'Cup2Eat 150 ml edible matcha oat cup',
  badge: 'New',
  featured: false,
  description: 'Earthy ceremonial matcha baked into a crisp oat wafer cup.',
  holdTime: 'Up to 45 min hot / cold',
  shelfLife: '9 months sealed',
  moq: '200 cups',
  ingredients: 'Oat flour, wheat flour, matcha powder, cane sugar, plant oil.',
  highlights: [
    'Pairs wonderfully with oat lattes and iced matcha',
    '100% plant-based and plastic-free',
  ],
}
```

Filters (`sizeGroup` and `flavor`) and SEO schema update automatically.

### 3. Replace an image
1. Drop your optimized image (WebP recommended, ~800×800 for products, ~1200×900 for hero/story) into `public/images/`.
2. Update the `image` field in `src/content/products.js`, `src/content/home.js`, or `src/content/pages.js`:

```js
image: '/images/my-new-cup.webp',
imageAlt: 'Describe the photo clearly for accessibility and SEO',
```

### 4. Update the WhatsApp number
Open `src/content/site.js` and change `contact.whatsappNumber` (digits only, include country code, no `+` or spaces):

```js
contact: {
  whatsappNumber: '15551234567',
  whatsappDefaultMessage: 'Hi Cup2Eat! I would like to order edible cups.',
  // ...
}
```

Every WhatsApp button across the navbar, hero, product cards, product modals, contact form fallback, and floating button updates automatically.

---

## Deploying to Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial Cup2Eat website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. **Import in Vercel**
   - Go to [vercel.com/new](https://vercel.com/new) and select your GitHub repository.
   - Framework Preset: **Vite** (auto-detected).
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. **Add Environment Variables** (in Vercel → Project Settings → Environment Variables):
   - `VITE_FORM_ENDPOINT` = your Formspree form URL (e.g. `https://formspree.io/f/xxxxxxx`)
   - *(Optional)* `VITE_ANALYTICS_SRC` & `VITE_ANALYTICS_DOMAIN` for cookie-free analytics (Plausible / Umami).
4. **Deploy** — `vercel.json` is already included with SPA rewrites so `/products`, `/about`, and `/contact` work seamlessly on refresh, plus immutable cache headers for static assets.
5. **Add a Custom Domain**
   - Open Vercel → Project Settings → Domains → enter your domain (e.g. `cup2eat.com`).
   - Update your DNS records as prompted by Vercel.
   - Finally, update `brand.siteUrl` in `src/content/site.js`, `public/sitemap.xml`, and `public/robots.txt` to match your live domain.

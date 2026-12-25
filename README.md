# Dirty Dog Grooming — Rowland Heights, CA

A modern, playful, mobile-first business website built for **Dirty Dog Grooming** (`17360 Colima Rd, Rowland Heights, CA 91748`, inside Puente Hills Town Center) using **only verified public details** from Yelp and Google Maps.

## Verified Sources Used
- **Yelp:** https://www.yelp.com/biz/dirty-dog-grooming-rowland-heights (`4.7★ · 196 reviews`, Owner Q&A, services, amenities, hours, recent reviews)
- **Google Maps:** https://maps.app.goo.gl/u6AodmUf23xTyKZAA (`4.8★ · 57 reviews`, accessibility, payment options, hours, reviews)

## Features
- **Live Pacific-Time Status Bar:** Dynamically reflects Rowland Heights open/closed status (with an explicit amber note on Saturdays because Yelp lists 9 AM–5 PM while Google Maps lists Closed).
- **Verified Services Menu:** Filterable cards for Full Grooming & Haircut, Bath & Brush, Puppy Grooming, Walk-In Nail Trim & Grind, De-Shedding & Matting Removal, and Hygiene Care.
- **Honest Pricing + Interactive SMS Quote Builder:** Highlights owner Eva’s verified Yelp Q&A quote (`$70–$75` for dogs under 20 lbs haircut), separates past customer-reported totals as historical notes (not guaranteed rates), and lets pet parents build a ready-to-send text message straight to `(626) 820-9032`.
- **Verbatim Customer Reviews:** Filterable real excerpts from Yelp & Google Maps with direct links to read all reviews (positive and critical).
- **Interactive Gallery Placeholder Slots:** Six Polaroid-style frames ready for real Dirty Dog Grooming photos. Click any frame to preview uploading real images locally in the browser (never uploaded to any server), plus a direct link to real photos on Yelp.
- **3-Step Calm Visit Flow & FAQ:** Includes rabies record requirement, intake form note, typical ~2-hour turnaround, payment methods, accessibility, and honest notes on Saturday/holiday hours, cats, and self-serve wash.
- **Mobile-First Conversion Bar:** Sticky thumb-friendly `Call` | `Text Book` | `Directions` pill bar on phones.
- **Custom Editorial Illustrations:** Playful gouache artwork (`public/assets/hero-bath.jpg` and `public/assets/calm-care.jpg`) clearly labeled as brand illustrations so no stock/fake photos masquerade as real clients.

## Local Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check & output production bundle to dist/
npm run preview  # Preview production build locally
```

## Deploying to GitHub Pages (Free)

This repo is pre-configured with `base: './'`, relative `./assets/` paths, and `.github/workflows/deploy.yml`.

1. Create a **public** repository on GitHub (for example, `dirty-dog-grooming`) and push this folder to the `main` branch.
2. In your GitHub repo, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Wait ~1 minute for the **Deploy to GitHub Pages** workflow to finish — your live URL will appear right on that Settings page (`https://<username>.github.io/<repo-name>/`).

You can also deploy `dist/` directly to Cloudflare Pages, Netlify, or Vercel with zero changes.

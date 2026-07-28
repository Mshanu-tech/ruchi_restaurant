# Ruchi Restaurant — Website

A premium, animated restaurant website for **Ruchi Restaurant** (Mavoor, Kerala), built with React + Vite + Tailwind CSS.

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4
- Framer Motion (reveal/scroll/hover animations)
- GSAP (installed, ready for advanced scroll timelines)
- React Router v7 (multi-page routing, lazy-loaded routes)
- React Hook Form (Reservation + Catering forms, with validation)
- Swiper (Hero slider, Testimonials slider)
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev        # local dev server, usually http://localhost:5173
npm run build      # production build -> /dist
npm run preview    # preview the production build locally
```

Requires Node.js 18+.

## Folder Structure

```
ruchi-restaurant/
├─ index.html                 # SEO meta tags, schema.org markup, fonts
├─ public/
│  ├─ images/food/            # dish images (placeholder — see below)
│  ├─ images/gallery/         # gallery images (placeholder)
│  ├─ images/people/          # testimonial avatars (placeholder)
│  ├─ favicon-32.png
│  ├─ robots.txt
│  └─ sitemap.xml
├─ src/
│  ├─ components/             # reusable UI: Navbar, Hero, DishCard, Footer, etc.
│  ├─ pages/                  # Home, MenuPage, GalleryPage, ContactPage, CateringPage
│  ├─ data/                   # menuData.js, siteData.js — all site content lives here
│  ├─ App.jsx                 # routes + global layout (nav, footer, floating buttons)
│  ├─ main.jsx                # app entry point
│  └─ index.css               # design tokens (colors/fonts), custom animations
├─ package.json
└─ vite.config.js
```

## Important: Replace Placeholder Photography

This build ships with **generated placeholder images** (branded gradient cards, not real
food photography) at the exact file paths the site expects — no code changes are needed
to swap them out. To go live with real photos:

1. Shoot or source real photography for each dish/scene.
2. Save each file with the **same name** as the placeholder it replaces, e.g.
   `public/images/food/beef-biriyani.jpg`, `public/images/gallery/interior-1.jpg`.
3. Rebuild (`npm run build`) — that's it.

All image paths are declared in `src/data/menuData.js` and `src/data/siteData.js` if you'd
rather rename files and update the paths instead.

Also replace:
- `public/og-image.jpg` (referenced in `index.html` Open Graph tags — add this file)
- `public/menu-ruchi-restaurant.pdf` (linked from the "Download Menu PDF" button on `/menu`)

## What's Included

- Sticky navbar + animated mobile menu + mobile bottom nav (app-like on phones)
- Loading screen, scroll progress bar, floating WhatsApp/scroll-to-top buttons
- Hero with image slider, steam animation, floating spice icons, animated stat counters
- About section with mission/vision/chef intro and an animated timeline
- Signature dish cards (veg/non-veg badge, spice level, calories, favorite button)
- Full interactive Menu page: category filters, live search, sort, grid/list view
- Special Offers section with a live countdown timer
- Why Choose Us grid, Testimonials slider, FAQ accordion
- Gallery page: masonry layout + lightbox with prev/next
- Reservation form (Contact page) and Catering quote form — both validated with
  React Hook Form and have animated success states
- Embedded Google Map, WhatsApp/call/directions quick actions
- SEO: meta tags, Open Graph, Twitter Card, Restaurant schema.org JSON-LD, sitemap, robots.txt
- Code-split routes (`React.lazy`), lazy-loaded images, reduced-motion support

## Not Yet Included (flagged rather than stubbed)

The original brief listed some extras that go beyond a first delivery and were left out
rather than shipped as half-working placeholders:

- Dark/light theme toggle
- English/Malayalam language switch
- Blog section, loyalty membership, gift vouchers
- Instagram feed embed (needs a Meta Graph API token you'll need to supply)
- Real Google review integration (needs a Google Places API key)

Happy to build any of these out next — each is a scoped addition on top of this codebase.

## Editing Content

Everything text-based — dish names, prices, descriptions, testimonials, opening hours,
FAQs — lives in `src/data/menuData.js` and `src/data/siteData.js`. You generally won't
need to touch component code to update copy or add a new dish.

## Restaurant Details Used

- **Name:** Ruchi Restaurant (രുചി റസ്റ്റോറൻ്റ്)
- **Address:** Kozhikode - Mavoor - Areacode Road, Mavoor, Kerala 673661
- **Phone:** 097472 66296
- **Hours:** Everyday, 6:00 AM – 10:00 PM

# Live Up The Gym — React App

A Vite + React rebuild of the Live Up The Gym website, with two auto-scroll banners:

1. **Hero image carousel** (`src/components/HeroCarousel.jsx`) — crossfades between gym
   photos automatically every 4 seconds, pauses on hover, and has clickable dots.
2. **Text ticker** (`src/components/AutoScrollBanner.jsx`) — the scrolling
   "★ CERTIFIED TRAINERS ★ AC WORKOUT FLOOR ..." strip.
3. **Photo ticker** (inside `src/App.jsx`) — a continuously auto-scrolling strip of
   gym photos, placed after the Services section.

## 1. Add your photos

Drop your real images into `public/stock_img/` using **these exact filenames**
(these are already wired up in the code):

- `banner img.png`
- `workout flour.png`
- `weightloss.webp`
- `Cardio image.png`
- `personal trainer.png`
- `group classses.png`

If you'd rather use different filenames, update the `src` paths in:
- `src/components/Hero.jsx`
- `src/components/About.jsx`
- `src/components/Services.jsx`
- `src/App.jsx` (the `photoTickerImages` array)

Trainer headshots and testimonial photos are still placeholder circles
(`<div className="photo-slot circle">`) — swap those for `<img>` tags the same
way once you have real photos, inside:
- `src/components/Trainers.jsx`
- `src/components/Testimonials.jsx`

## 2. Update contact details

Phone number and WhatsApp links are set to `+91 99527 71103` in:
- `src/components/Contact.jsx`
- `src/components/Footer.jsx` (`StickyCTA`, `WhatsAppFloat`)

## 3. Install and run

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## 4. Build for production

```bash
npm run build
```

Output goes to `dist/` — upload that folder's contents to your hosting provider.

## Notes

- Pricing (`src/components/Pricing.jsx`), trainer names, and testimonials are
  still placeholder content — search each file for the text and replace it.
- A `/blog` route is referenced in the nav but not yet built. Ask to have the
  blog listing and post pages converted to React as well if you'd like them added.

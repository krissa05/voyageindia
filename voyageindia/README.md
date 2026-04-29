# VoyageIndia Website

Luxury travel website — Dark Navy & Gold theme.
Deploy free on Netlify by dragging the entire `voyageindia/` folder.

## File Structure

```
voyageindia/
├── index.html              ← Homepage
├── netlify.toml            ← Netlify config
├── css/
│   ├── global.css          ← Fonts, variables, navbar, footer, cursor
│   ├── home.css            ← Hero, stats, about, services, destinations sections
│   ├── inner.css           ← Shared inner-page hero + CTA banner
│   ├── services.css        ← Services page layout
│   ├── destinations.css    ← Masonry grid + filter tabs
│   ├── about.css           ← About page
│   └── contact.css         ← Contact form
├── js/
│   ├── components.js       ← Injects Navbar + Footer into every page
│   ├── global.js           ← Cursor, scroll reveal, counter animation
│   ├── home.js             ← Hero parallax
│   ├── destinations.js     ← Region filter tabs
│   └── contact.js          ← Form validation
└── pages/
    ├── about.html
    ├── services.html
    ├── destinations.html
    └── contact.html
```

## Features Included

- ✅ Custom gold spotlight cursor
- ✅ Scroll-triggered reveal animations
- ✅ Animated stat counters
- ✅ Sticky navbar with scroll-blur effect
- ✅ Mobile hamburger menu
- ✅ All 8 services (detailed page)
- ✅ Destination masonry grid with region filter
- ✅ Full contact form with validation
- ✅ Newsletter subscribe in footer
- ✅ Netlify-ready (drag & drop deploy)

## To Replace Images

All images use Unsplash URLs. Replace any `src="https://images.unsplash.com/..."` 
with your own image paths or Cloudinary URLs.

## To Enable Contact Form on Netlify

Add `data-netlify="true"` to the `<form>` tag in `contact.html` and remove 
the fake setTimeout in `contact.js` — Netlify will handle submission automatically.

## Hosting on Netlify (Free)

1. Go to netlify.com → sign up free
2. Drag the entire `voyageindia/` folder onto the deploy dropzone
3. Done — your site is live in ~30 seconds

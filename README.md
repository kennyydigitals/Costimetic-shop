# Lumière — Clean Luxury Cosmetics

A modern, responsive landing page for a fictional cosmetics brand. Built with plain HTML, CSS and vanilla JavaScript — no build step required.

## Features

- Sticky, blur-backed header with mobile hamburger nav
- Animated hero with morphing CSS "blob" and product card
- Scrolling brand marquee
- Shop-by-collection grid (Skincare, Makeup, Fragrance, Body)
- Filterable bestsellers grid rendered from JS product data
- Add-to-bag with live cart counter + toast notifications
- Wishlist (heart) toggles
- "Our ritual" three-step feature section
- Count-up statistics
- Customer reviews
- Newsletter signup with client-side email validation
- Scroll-reveal animations, `prefers-reduced-motion` friendly
- Fully responsive (4-col → 2-col → 1-col)

## Run locally

Just open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## Structure

```
index.html        # markup
css/styles.css    # design tokens + all styling
js/main.js        # products, cart, filters, nav, animations
assets/favicon.svg
```

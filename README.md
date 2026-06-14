# Rajasthan Tour Cabs

A clean, responsive static website for **Rajasthan Tour Cabs** — a Jaipur-based taxi and tour company serving travellers across Rajasthan. Built as a faithful recreation of the reference site [rajasthantourcab.com](https://www.rajasthantourcab.com/) using plain **HTML + CSS + JavaScript** (no build step), so it can be hosted for free on GitHub Pages, Netlify or any static host.

## Features

- Responsive design (Bootstrap 5 grid + custom theme in `assets/css/cabs.css`)
- Auto-rotating hero slider, scroll reveal animations, sticky navbar with dropdown menus
- Shared header/footer/nav injected from a single source (`assets/js/site.js`) — edit business details in one place
- **Booking form** that composes a WhatsApp message and opens chat (no backend required)
- City-based **fare table** with live filtering
- 27 data-driven inner pages (Services, Tour Packages, Taxi Service) rendered from a content map
- Standalone About, Contact (with map), Gallery and Blog pages
- Click-to-call, click-to-WhatsApp and floating WhatsApp button throughout

## Project structure

```
rajasthanCabN/
├── index.html                 # Home
├── about-us.html              # About
├── contact-us.html            # Contact + map
├── gallery.html               # Photo gallery
├── blog.html                  # Blog
├── <service|package|taxi>.html  # 27 generated inner pages
└── assets/
    ├── css/cabs.css           # Theme & components
    ├── js/site.js             # Header/footer/nav + data + behaviours
    └── img/                    # Logo, banners, fleet & destination images
```

## Run locally

It's a static site — just open `index.html` in a browser. For correct relative paths and fetches, serve it over HTTP, e.g.:

```bash
# Python 3
python -m http.server 8080
# then visit http://localhost:8080
```

## Editing content

- **Business details** (phone, email, address, WhatsApp text): top of `assets/js/site.js` (`SITE` object).
- **Navigation, fleet, pricing**: the `SERVICES`, `PACKAGES`, `TAXI`, `FLEET`, `PRICING` arrays in `site.js`.
- **Inner page copy**: the `PAGES` map in `site.js`.
- **Images**: drop replacements into `assets/img/` keeping the same filenames.

## Notes

- The booking form is front-end only and hands off to WhatsApp; wire it to a backend/email service if you need server-side storage.
- Images were sourced from the reference site for layout fidelity — replace with your own licensed assets before production use.

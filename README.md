# Mr. Klean Pool Service — Avondale & Goodyear, AZ

Modern, mobile-first web application for **Mr. Klean Pool Service** (owner-operated by Blaine, serving Avondale, Goodyear, and the Phoenix West Valley).

- **Live Preview (GitHub Pages):** https://aceequity.github.io/mr-klean-pool-service/
- **Phone:** [(480) 795-9953](tel:+14807959953)
- **Email:** mrkleanpoolservice@gmail.com
- **Address:** 11003 W. Sunflower Place, Avondale, AZ 85392

## Features
- 34 locally bundled real job photos and brand assets in `public/images/` (zero external Weebly links)
- Verified Google Business Profile (**4.9 ★ · 150 reviews**) and Yelp (**3.0 ★ · 8 reviews**) scorecards with platform filters and verbatim Google customer quotes
- Streamlined 4-field Quick Quote card with inline validation and a Cloudflare Worker `POST /api/quote` endpoint
- Interactive Custom Pool Care Estimator, Before/After comparison sliders, Lightbox job photo gallery, and expandable 7-step DIY vs. Pro Acid Wash FAQ accordion
- Local SEO `LocalBusiness` / `HomeAndConstructionBusiness` JSON-LD with `AggregateRating` and 301 redirects for legacy `.html` routes

## Local Development & Deployment

```bash
npm install
npm run dev          # Local Vite dev server
npm run build        # Build production assets to dist/
npm run cf:dev       # Preview locally on Cloudflare Workers runtime
npm run cf:deploy    # Build and deploy to Cloudflare Workers
```

GitHub Pages is served from the `docs/` production bundle (`npm run build && rm -rf docs && cp -r dist docs && touch docs/.nojekyll`).

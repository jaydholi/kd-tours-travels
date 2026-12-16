# KD Tours & Travels — Meghpar, Kutch

Premium, responsive travel website built with React, TypeScript, Vite, Framer Motion and React Three Fiber.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Cloudflare Pages (Git integration)

Create a Pages project connected to this GitHub repository:

- Production branch: `main`
- Root directory: `kd-tour-travel-react`
- Build command: `npm run build`
- Build output directory: `dist`
- Set environment variable `NODE_VERSION=22`

After successful deployment, add `kdtourstravels.com` and `www.kdtourstravels.com` in Pages → Custom Domains, then follow the DNS instructions Cloudflare provides.

## Brand

- Orange: `#F47721`
- Black: `#000000`
- White: `#FFFFFF`
- Silver: `#D9D9D9`

Brand artwork: `public/kd-brand-logo.svg` (vector logo; the .webp is kept as a fallback) and `public/kd-brand-lockup.jpg`.

## Enquiries

- WhatsApp: +91 76218 13464
- Alternate phone: +91 99245 09219

The enquiry form opens a WhatsApp message; this website does not collect payments or persist enquiries.

## Before public launch

- Replace illustrative vehicle and destination photos with KD-owned or licensed photography.
- Confirm service details, vehicle availability, rates and Rann Utsav arrangements.
- Complete domain registration before configuring custom DNS.

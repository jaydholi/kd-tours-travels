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

## Cloudflare Pages

Create a Pages project connected to this GitHub repository:

- **Production branch:** `main`
- **Root directory:** `kd-tour-travel-react`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node.js version:** 22 (set `NODE_VERSION=22` in Pages environment variables)

After the first successful deployment, add `kdtourstravels.com` and `www.kdtourstravels.com` in the Pages project's Custom Domains panel. Follow the DNS records Cloudflare supplies.

## Brand system

- Orange: `#FF7A00`
- Black: `#000000`
- White: `#FFFFFF`
- Silver: `#D9D9D9`

Brand artwork is in `public/kd-brand-logo.webp` and `public/kd-brand-lockup.jpg`.

## Enquiries

- WhatsApp: +91 76218 13464
- Alternate phone: +91 99245 09219

The enquiry form opens a WhatsApp message; this site does not collect payments or store enquiry submissions.

## Before public launch

- Replace illustrative vehicle/destination photos with owned or licensed KD photographs.
- Verify service details, vehicle availability, rates and Rann Utsav arrangements.
- Confirm domain registration is complete before configuring custom DNS.

# KD Tours & Travels — React + TypeScript

Premium responsive website for KD Tours & Travels, Meghpar – Kutch.

## Run locally
1. Install Node.js 20+.
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. For production run `npm run build`; output is in `dist/`.

## Stack
- React + TypeScript + Vite
- Framer Motion for interface transitions
- React Three Fiber + Three.js + Drei for the animated 3D car scene
- Lucide React icons

## Brand
- Orange: `#FF7A00`
- Black: `#000000`
- White: `#FFFFFF`
- Silver: `#D9D9D9`

## Booking
WhatsApp enquiry opens to +91 76218 13464. Telephone links include +91 76218 13464 and +91 99245 09219.
The form sends an enquiry via WhatsApp; it does not store submissions or process payments.

## Before launch
- Replace illustrative fleet/destination images with KD's own licensed photographs.
- Confirm vehicle availability, service details, pricing, and any Rann Utsav booking arrangements before publishing claims.
- Replace the temporary cropped brand-board logo (`public/kd-brand-logo.webp`) with the final approved transparent logo artwork if a standalone source file becomes available.
- Configure hosting and domain.

## cPanel / shared hosting deployment
1. On your computer, run `npm install` then `npm run build`.
2. Open your hosting control panel's File Manager.
3. Open the website document root (often `public_html/`).
4. Upload the **contents** of the generated `dist/` folder into that document root, not the project source folder.
5. Make sure `index.html` is directly inside the document root.
6. Enable the hosting provider's free SSL certificate, then force HTTPS.
7. Point the domain's DNS records/nameservers to the hosting provider as instructed by that provider.

If your host is not cPanel, use its equivalent static-site/public-web-root deployment instructions. Vite's production output is the `dist/` directory.

# Yamala Beauty Salon — Website

Standalone demo website for **Yamala Beauty Salon** (Parel, Mumbai), built with React, TypeScript, Vite, and Tailwind CSS.

## 1. How to Edit Salon Content

All editable content lives in a single file:

- `src/data/salonData.ts`

Inside `src/data/salonData.ts`, you can update:
- `salonInfo`: Salon name, address, phone numbers, WhatsApp number, email, opening hours, and social media links.
- `services`: Treatment names, categories, descriptions, durations, prices (`"Add price here"` placeholders), and image paths.
- `packagesAndOffers`: Bridal, skin & laser, and party packages.
- `teamMembers`: Stylist names, roles, and bios.
- `googleReviews`, `faqs`, `instagramPosts`, `timeSlots`, and `initialSampleBookings`.

## 2. How to Replace Sample Images

All images are stored locally in `public/images/`.

- **Real Google Maps photos** (`isSampleImage: false`):
  - `yamala-salon-interior-01.jpg`
  - `yamala-storefront-01.jpg`
  - `yamala-logo-panel-01.jpg`
  - `yamala-bridal-makeup-01.jpg`
  - `yamala-skin-menu-01.jpg`
  - `yamala-laser-machine-01.jpg`
  - `yamala-laser-machine-02.jpg`
  - `yamala-skin-result-01.jpg`
  - `yamala-skin-result-02.jpg`

- **Sample Pexels images to replace with your own photos** (`isSampleImage: true`):
  - `yamala-sample-facial-01.jpg`
  - `yamala-sample-partymakeup-01.jpg`
  - `yamala-sample-haircut-01.jpg`
  - `yamala-sample-haircolor-01.jpg`
  - `yamala-sample-eyebrows-01.jpg`
  - `yamala-sample-nails-01.jpg`

To replace any sample image:
1. Drop your new compressed `.jpg` or `.webp` into `public/images/`.
2. Update the `image` path and set `isSampleImage: false` in `src/data/salonData.ts`.

## 3. Local Development & Build

```bash
npm install
npm run dev
npm run build
```

## 4. Static Hosting (Vercel / Netlify)

- **Vercel**: `vercel.json` is included for SPA client-side routing.
- **Netlify**: `public/_redirects` is included for SPA client-side routing.

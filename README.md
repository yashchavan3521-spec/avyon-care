# AVYON CARE — Clinic Website Prototype

A minimal, editorial, responsive multi-page healthcare website prototype built for **AVYON CARE** (a digital service by AVYON).

This template contains **zero invented clinic details, prices, phone numbers, stock images, or fabricated legal documents**. Every field is an editable placeholder ready to be populated with clinic-approved information.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **React Router DOM** (`HashRouter` for seamless static hosting)
- **Lucide React** icons (used sparingly)
- **Typography**: DM Serif Display, DM Sans, and Noto Sans Devanagari (English, Marathi, Hindi)

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Where to Edit Content

- **Clinic details, hours, contact, WhatsApp, map & grievance desk**: `src/data/clinicConfig.ts`
- **Doctors directory**: `src/data/doctors.ts` (automatically adapts layout for 1 doctor or multiple doctors)
- **Services & facilities**: `src/data/services.ts`
- **Transparent pricing / rate card**: `src/data/pricing.ts`
- **Regulatory Reference document slots**: `src/data/documents.ts` + `public/documents/`
- **Translations (English / मराठी / हिन्दी)**: `src/i18n/translations.ts`

## Design Tokens

Configured in `src/index.css`:

- Warm cream: `#F6F1E8`
- Ink black: `#191916`
- Burnt orange: `#B85C35` (darkened to `#944422` for WCAG AA small text on cream)
- Muted beige: `#E8DFD1`
- Soft white: `#FFFCF6`

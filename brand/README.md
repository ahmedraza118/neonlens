# Lumenza brand files

The mark is a camera shaped like an L: the tall grip is the upright of the L, the lens sits in the foot, the gold bar is the flash.

- **Colours:**
  - Teal `#0f766e`
  - Gold `#e0a93b`, or `#f2c66d` on teal and dark backgrounds
  - Ink `#1d1d1f`
  - Cream `#fbfaf7`
- **Font:** Plus Jakarta Sans ExtraBold (800), letter-spacing −3.5%.

## Which file to use where

| Where | File |
|---|---|
| Instagram, Facebook, TikTok, YouTube, WhatsApp Business, LinkedIn profile photo | `png/profile-teal-1080.png` (main) · `png/profile-cream-1080.png` or `png/profile-dark-1080.png` as alternatives |
| Google Business Profile → Logo | `png/profile-teal-1080.png` |
| Google Business Profile → Cover | a real photo of your work (not the logo) |
| Bing Places, Apple Business Connect, directories | `png/profile-teal-1080.png` |
| Facebook cover | `png/facebook-cover-1640x624.png` |
| YouTube banner | `png/youtube-banner-2560x1440.png` (text sits inside YouTube's safe area) |
| Email signature, documents, invoices, watermark | `png/lumenza-logo-horizontal.png` (on light) · `png/lumenza-logo-horizontal-white.png` (on dark) |
| Printing, signage, designers | `lumenza-icon.svg` plus the horizontal PNG. The SVGs scale to any size. |

## On the website

The website already uses these:

| Where | File or component |
|---|---|
| Header and footer | `src/components/LogoMark.tsx` |
| Favicon | `src/app/icon.svg` |
| iPhone home screen | `src/app/apple-icon.png` |
| App icons | `public/brand/` |
| Logo for Google's structured data | `public/brand/lumenza-logo-512.png` |

If the mark ever changes, update `lumenza-icon.svg`, `src/components/LogoMark.tsx` and `src/app/og/route.tsx` together.

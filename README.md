# K1RA — AI Video Ads & UGC Portfolio

Lightweight, video-first portfolio built with **Astro**, **Tailwind CSS v4**, and **Cloudflare Pages + D1**.

## Quick Start (PowerShell)

```powershell
cd C:\Users\DELL\.gemini\antigravity\scratch\k1ra-portfolio
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

## Where to Plug In Your Real Details

1. **Brand details, contact & prices:** Edit `src/config/site.ts`
   - `contact.email`
   - `contact.whatsappNumber` (digits only with country code, e.g. `2348012345678`)
   - `contact.xHandle` & `contact.xUrl`
   - `pricing.aiVideoAdsFrom` & `pricing.ugcVideoFrom`
   - `heroReel` URLs once your showreel montage is ready
2. **Add or edit videos:** Duplicate a file in `src/content/projects/`
   - Set `permissionToShow: false` to hide any project from production builds automatically.
   - Keep `isConcept: true` and `label: "Concept"` for self-initiated work.
   - Only add `result:` when a number was genuinely measured.
3. **Compress videos for fast loading (optional FFmpeg helper):**

```powershell
.\scripts\prepare-media.ps1 -InputFile "C:\path\to\video.mp4" -Slug "concept-ad-01"
```

4. **Production Build Check:**

```powershell
npm run build
npm run preview
```

## Cloudflare Deployment & D1 Database (Later)

1. Push this folder to a GitHub repository.
2. Connect the repo to **Cloudflare Pages** (build command: `npm run build`, output directory: `dist`).
3. Create a **Cloudflare D1** database named `k1ra-enquiries`, bind it to Pages as `DB`, and apply the schema:

```powershell
npx wrangler d1 execute k1ra-enquiries --remote --file=./db/schema.sql
```

4. *(Optional)* Add `TURNSTILE_SECRET_KEY` (spam protection) and `NOTIFICATION_WEBHOOK_URL` (e.g., Google Apps Script for free email alerts & auto-acknowledgements without a custom domain) in Pages → Settings → Environment Variables.

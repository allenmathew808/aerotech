# Deploy to Vercel (Next.js 14)

## Prereqs
- Node 18.18+ / npm 9+
- Repo on GitHub/GitLab/Bitbucket

## 1) Build locally
```bash
npm install
npm run build
npm run start
```

## 2) Connect to Vercel (GUI)
Go to https://vercel.com → New Project → Import your repo

**Framework:** Next.js (auto-detected)

**Root Directory:** repo root (or change if app is in a subfolder)

**Add Environment Variables** (Project → Settings → Environment Variables)

Click Deploy

## 3) CLI (optional)
```bash
npm i -g vercel
vercel
vercel --prod
```

## 4) Domains (optional)
Add your domain in Project → Settings → Domains

If keeping registrar DNS: A @ → 76.76.21.21, CNAME www → cname.vercel-dns.com

## 5) Notes
- Static assets go under `/public` (e.g., `/public/images/hero-main.jpg`)
- `vercel.json` adds long-term cache for images/fonts
- For external images later, configure `images.remotePatterns` in `next.config.mjs`
- Verify public asset paths used in code (no changes to components' structure; just confirm correct paths)

### Public Asset Paths:
- `/public/images/hero-main.jpg`
- `/public/images/machinery/haas-vf4.jpg`
- `/public/images/machinery/haas-st30.jpg`
- `/public/images/machinery/haas-hl2.jpg`
- `/public/images/machinery/matsuura.jpg`
- `/public/icons/icon-milling.jpg`
- `/public/icons/icon-lathe.jpg`
- `/public/icons/icon-screw.jpg`
- `/public/icons/icon-heat-treatment.jpg`
- `/public/icons/icon-painting.jpg`
- `/public/icons/icon-bending.jpg`
- `/public/icons/icon-laser.jpg`
- `/public/icons/industries/*` (when added)

## Final check (run in terminal pane):
```bash
npm ci
npm run lint --silent || true
npm run build
```

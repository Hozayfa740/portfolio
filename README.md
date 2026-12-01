# Md. Hozayfa — Portfolio

Next.js 14 (App Router) · TypeScript · Tailwind · Framer Motion · next-themes · Zod.

## Setup
```bash
npm install
cp .env.example .env.local   # fill in RESEND_API_KEY
npm run dev
```
Add your CV at `public/Hozayfa_CV.pdf` (not included). No profile photo is used yet.

## Editing content
- `data/profile.ts`: bio, education, patent, skills, achievements.
- `data/projects.ts`: add an object to the array. The card, filters, `/projects/[slug]` page and sitemap update automatically.

## Env vars
`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `GITHUB_USERNAME`, `NEXT_PUBLIC_SITE_URL`. Without the Resend vars the form returns a "not configured" message.

## Deploy to Vercel
1. `git init && git add . && git commit -m "init"` then push to a new GitHub repo.
2. vercel.com → Add New → Project → import the repo.
3. Add the four env vars (set `NEXT_PUBLIC_SITE_URL` to your production URL).
4. Deploy. Optionally add a custom domain under Settings → Domains.

## Notes
- Web Crypto does not support SHA3, so the Hash Playground shows SHA-256/384/512.
- The contact rate limiter is in-memory (per serverless instance); use Upstash/Vercel KV for strict limits.
- Not yet built: MDX `/notes`, `next/og` image, canvas background, AES demo, Vercel Analytics toggle.

# Teninlanimi — Portfolio

Personal data science portfolio built with Next.js and deployed on Vercel.

## Edit the content

All text (bio, projects, notebooks, skills, contact links) lives in [`app/data.ts`](app/data.ts).
Fill in `email`, `linkedin` and `resume` there to show those buttons. To add a résumé, drop
`resume.pdf` into `public/` and set `resume: "/resume.pdf"`.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), sign in with GitHub and import `Teninlanimi_Portfolio`.
3. Keep the defaults (Framework: Next.js) and click **Deploy**.

Every push to `main` then redeploys automatically; other branches get preview URLs.

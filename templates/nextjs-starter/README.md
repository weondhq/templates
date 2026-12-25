# Product website (Next.js)

A two-page marketing site for a software product: a home page with a day-schedule board and a pricing page.
Next.js App Router, TypeScript, static export.

```bash
npm install
npm run dev
```

- Home page: `app/page.tsx`. Schedule board: `app/components/DayBoard.tsx`.
- Pricing: `app/pricing/page.tsx`. Colours and type: `app/globals.css`.
- Roundsheet, its prices and contact address are placeholders. Replace them before publishing.

Deploy on Weond with `npm run build` and `out` as the output directory.

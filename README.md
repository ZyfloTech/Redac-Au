# Redac & Associates

Website for Redac & Associates, a tax, accounting and advisory firm in Derrimut, Victoria.

Built with [Astro](https://astro.build) and [GSAP](https://gsap.com). The output is static HTML and runs on any host.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to dist/
```

## Edit the content

| What | Where |
| --- | --- |
| Phone, email, address, team, statistics | `src/data/site.ts` |
| Service pages | `src/data/services.ts` |
| Insights guides | `src/data/insights.ts` |
| Photos | `src/assets/img` |
| Background videos | `public/video` |
| Colours, type and layout | `src/styles/global.css` |
| Animation | `src/scripts/motion.ts` |

## Settings

Copy `.env.example` to `.env`.

- `PUBLIC_FORM_ENDPOINT`: where the contact form posts. If it is empty, the form opens the visitor's email app with the message filled in.
- `PUBLIC_GA_ID`: Google Analytics measurement ID. If it is empty, no analytics load.

## Old addresses

Links to the previous site's `.htm` pages redirect to their new pages through `vercel.json` (Vercel) and `public/_redirects` (Netlify, Cloudflare Pages).

## Media credits

Photos and videos come from Unsplash and Pexels under their free licences. Geist, Inter and Instrument Serif are used under the SIL Open Font License.

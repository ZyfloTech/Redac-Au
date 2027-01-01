# Redac & Associates

Website for Redac & Associates, a tax, accounting and advisory firm in Derrimut, Victoria.

Built with [Astro](https://astro.build) and [GSAP](https://gsap.com). The pages are static HTML. The chat assistant adds one small server function for Vercel.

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
| Search titles, descriptions and questions on service pages | `src/data/service-seo.ts` |
| Questions on the contact page | `src/data/faqs.ts` |
| Photos | `src/assets/img` |
| Background videos | `public/video` |
| Colours, type and layout | `src/styles/global.css` |
| Animation | `src/scripts/motion.ts` |

## Settings

Copy `.env.example` to `.env`.

- `PUBLIC_FORM_ENDPOINT`: where the contact form posts. If it is empty, the form opens the visitor's email app with the message filled in.
- `PUBLIC_GA_ID`: Google Analytics measurement ID. If it is empty, no analytics load.
- `ANTHROPIC_API_KEY`: Claude API key for the chat assistant. Keep it on the server and out of the repository.

## Chat assistant

The Ask Redac button opens a chat that answers from the website's own content.

- With an API key, `api/chat.js` sends the question to Claude along with `/llms-full.txt`, a plain-text copy of the site. Edit the rules at the top of that file to change how it behaves.
- Without a key, or on a host that does not run `api/`, it looks up the closest ready answer in `/assistant.json`.

Both files are rebuilt from `src/data` on every build, so the assistant always matches the pages.

To switch on AI answers, deploy to Vercel, add `ANTHROPIC_API_KEY` under Settings, Environment Variables, and redeploy. Set a monthly spend limit in the Claude Console as well. The function allows each visitor 20 messages in 10 minutes, but that count is kept in memory, so the spend limit is the real cap.

For local testing, sign in with `ant auth login` or set `ANTHROPIC_API_KEY`, then run `npm run dev`. ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart

## Old addresses

Links to the previous site's `.htm` pages redirect to their new pages through `vercel.json` (Vercel) and `public/_redirects` (Netlify, Cloudflare Pages).

## Media credits

Photos and videos come from Unsplash and Pexels under their free licences. The home page hero is [Melbourne Docklands](https://www.pexels.com/video/a-time-lapse-video-from-day-to-night-time-5744495/) by Pat Whelen on Pexels, and `meeting` is [Pexels video 6774633](https://www.pexels.com/video/6774633/). `team`, `independent` and `tower` are Pexels clips that came with the Bridgeway template, as its [licence page](https://bridgeway-12746b.webflow.io/licenses) states. `facade`, `advisers`, `desk`, `office` and `bridge` were generated with Higgsfield, and the people in `advisers` are not real staff. The world map uses Natural Earth data (public domain). Instrument Sans is used under the SIL Open Font License.

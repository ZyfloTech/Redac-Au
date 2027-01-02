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
| Phone, email, address, team, statistics, contact page questions | `src/data/site.ts` |
| Service pages, with their search titles and questions | `src/data/services.ts` |
| Insights guides | `src/data/insights.ts` |
| Photos | `src/assets/img` |
| Background videos | `public/video` |
| Colours, type and layout | `src/styles/global.css` |
| Animation | `src/scripts/motion.ts` |

Long texts are plain lines: `# Title`, `![what the photo shows](photo)`, `## List title` and `- list item`. Any other line is a paragraph.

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

Links to the previous site's `.htm` pages redirect to their new pages through `vercel.json` (Vercel) and `public/_redirects` (Netlify, Cloudflare Pages). `public/_headers` lets browsers keep the site's images, styles and scripts, so later visits open faster.

## Media credits

Every photo and video was taken straight from its source page on Pexels (free for commercial use, no credit needed, see the [Pexels licence](https://www.pexels.com/license/)) or made for this site. Nothing comes from a website template. To open a source, add its number to `https://www.pexels.com/photo/` or `https://www.pexels.com/video/`.

| Videos (`public/video`) | Pexels number |
| --- | --- |
| `hero` (Melbourne Docklands, by Pat Whelen) | 5744495 |
| `skyline` (Melbourne from a city park, two building signs removed) | 20260837 |
| `meeting` | 6774633 |
| `desk` | 5717284 |
| `signing` | 6952022 |

| Photos (`src/assets/img`) | Pexels number |
| --- | --- |
| `tax-individual` / `tax-corporate` / `smsf` | 8297040 / 3184338 / 8441811 |
| `partnership-trust` / `financial-planning` / `bas` | 3760069 / 8927463 / 7681091 |
| `business-plan` / `tax-compliance` / `forensic` | 7876708 / 7821702 / 6801648 |
| `assurance` / `advisory` / `corporate-finance` | 3183197 / 3184360 / 7567443 |
| `corporate-admin` / `company-registration` / `asic` | 5668858 / 3760067 / 7654448 |
| `handshake` / `paperwork` / `warehouse` | 3184465 / 7654585 / 13804488 |
| `skyscraper` / `tall-tower` | 443383 / 936722 |
| `melbourne` / `melbourne-bridge` / `melbourne-aerial` | 18163161 / 8436835 / 2097616 |

- `facade`, `advisers`, `desk`, `office` and `bridge` were generated with Higgsfield. The people in `advisers` are not real staff.
- `ribbed` and `texture` were drawn with code for this site.
- `ipa`, `mipa` and `quickbooks` are trade marks of their owners. Keep them only while the firm holds the membership or certification.
- The people in stock photos and videos are models. Do not present them as Redac staff or clients.
- The world map uses Natural Earth data (public domain). Instrument Sans is used under the SIL Open Font License.

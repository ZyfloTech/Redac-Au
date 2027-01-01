import { site } from '../data/site';
import { services } from '../data/services';
import { serviceSeo } from '../data/service-seo';
import { insights } from '../data/insights';

/* A plain summary of the site for AI assistants, built from the same content as the pages */
export const GET = () =>
  new Response(
    `# ${site.name}

> Accounting, tax and advisory firm in Derrimut, Melbourne, Australia. Works with individuals, sole traders, partnerships, trusts, SMSFs and companies in Australia, and with clients anywhere in the world.

- Address: ${site.address.join(', ')}
- Phone: ${site.phone}
- Email: ${site.email}
- Appointments are available on weekends and after hours.

## Services

${services.map((s) => `- [${s.name}](${site.url}/services/${s.slug}): ${serviceSeo[s.slug].description}`).join('\n')}

## Guides

${insights.map((i) => `- [${i.title}](${site.url}/insights/${i.slug}): ${i.description}`).join('\n')}

## Company

- [About](${site.url}/about)
- [Who we help](${site.url}/who-we-help)
- [Contact](${site.url}/contact)
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );

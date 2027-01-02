import { insights } from '../data/insights';
import { services } from '../data/services';
import { site } from '../data/site';

const links = (folder: string, list: { slug: string; name?: string; title: string; description: string }[]) =>
  list.map((x) => `- [${x.name ?? x.title}](${site.url}/${folder}/${x.slug}): ${x.description}`).join('\n');

/* A plain summary of the site for AI assistants, built from the same content as the pages */
export const GET = () =>
  new Response(`# ${site.name}

> Accounting, tax and advisory firm in Derrimut, Melbourne, Australia. Works with individuals, sole traders, partnerships, trusts, SMSFs and companies in Australia, and with clients anywhere in the world.

- Address: ${site.address.join(', ')}
- Phone: ${site.phone}
- Email: ${site.email}
- Appointments are available on weekends and after hours.

## Services

${links('services', services)}

## Guides

${links('insights', insights)}

## Company

- [About](${site.url}/about)
- [Who we help](${site.url}/who-we-help)
- [Contact](${site.url}/contact)
`);

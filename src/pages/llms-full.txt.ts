import { insights } from '../data/insights';
import { services } from '../data/services';
import { faqs, site, stats, team } from '../data/site';
import type { sections } from '../data/text';

const qa = (list: string[][]) => list.map(([q, a]) => `Q: ${q}\nA: ${a}`).join('\n\n');
const parts = (list: ReturnType<typeof sections>) => list.map((s) => [`### ${s.title}`, ...s.text, ...s.list.map((l) => `- ${l}`), ...s.after].join('\n')).join('\n\n');

/* The whole site as plain text. The chat assistant answers from this, and AI search tools can read it. */
export const GET = () =>
  new Response(`# ${site.name}

Accounting, tax and advisory firm based in Melbourne, Australia, with clients in Australia and around the world.
Address: ${site.address.join(', ')}
Phone: ${site.phone}, or +61 3 8372 4008 from outside Australia
Email: ${site.email}
Contact form: /contact
Appointments are available on weekends and after hours, by arrangement.
In numbers: ${stats.map(([value, label]) => `${value}${value === '6' ? '' : '+'} ${label.toLowerCase()}`).join(', ')}.

# Team
${team.map((t) => `${t.name}, ${t.role}. ${t.bio}`).join('\n')}

# Common questions

${qa(faqs)}

# Services

${services.map((s) => `## ${s.name}
Page: /services/${s.slug}

${s.lead}
${s.intro.join('\n')}

${parts(s.blocks)}

Who it suits: ${s.benefits}

${qa(s.faqs)}`).join('\n\n')}

# Guides

${insights.map((i) => `## Guide: ${i.title}
Page: /insights/${i.slug}

${parts(i.sections)}`).join('\n\n')}
`);

import { site, stats, team } from '../data/site';
import { services } from '../data/services';
import { serviceSeo } from '../data/service-seo';
import { insights } from '../data/insights';
import { faqs } from '../data/faqs';

/* The whole site as plain text. The chat assistant answers from this, and AI search tools can read it. */
const qa = (list: { q: string; a: string }[]) => list.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n\n');

const servicePages = services.map(
  (s) => `## ${s.name}
Page: /services/${s.slug}

${s.lead}
${s.intro.join('\n')}

${s.blocks.map((b) => `### ${b.title}\n${b.text.join('\n')}${b.list ? `\n${b.list.map((l) => `- ${l}`).join('\n')}` : ''}`).join('\n\n')}

Who it suits: ${s.benefits}

${qa(serviceSeo[s.slug].faqs)}`,
);

const guides = insights.map(
  (i) => `## Guide: ${i.title}
Page: /insights/${i.slug}

${i.sections.map((x) => [`### ${x.heading}`, ...(x.text ?? []), ...(x.list ?? []).map((l) => `- ${l}`), x.after].filter(Boolean).join('\n')).join('\n\n')}`,
);

export const GET = () =>
  new Response(
    `# ${site.name}

Accounting, tax and advisory firm based in Melbourne, Australia, with clients in Australia and around the world.
Address: ${site.address.join(', ')}
Phone: ${site.phone}, or +61 3 8372 4008 from outside Australia
Email: ${site.email}
Contact form: /contact
Appointments are available on weekends and after hours, by arrangement.
In numbers: ${stats.map((s) => `${s.value}${s.value === '6' ? '' : '+'} ${s.label.toLowerCase()}`).join(', ')}.

# Team
${team.map((t) => `${t.name}, ${t.role}. ${t.bio}`).join('\n')}

# Common questions

${qa(faqs)}

# Services

${servicePages.join('\n\n')}

# Guides

${guides.join('\n\n')}
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );

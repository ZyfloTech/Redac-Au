import { services } from '../data/services';
import { serviceSeo } from '../data/service-seo';
import { insights } from '../data/insights';
import { faqs } from '../data/faqs';

/* Other words visitors use for the same thing */
const words: Record<string, string> = {
  'Do you take clients from outside Australia?': 'live overseas abroad foreign country international worldwide expat non-resident',
  'Do you audit not-for-profit organisations?': 'charity charities club association nonprofit',
  'Can I book outside business hours?': 'weekend saturday sunday evening after hours open opening',
  'Do you help set up companies and trusts?': 'start set up company business register',
};

/* Ready answers for the assistant when the AI service is not connected */
export const GET = () =>
  new Response(
    JSON.stringify([
      ...faqs.map((f) => ({ ...f, href: '/contact', k: words[f.q] })),
      ...services.flatMap((s) => [
        { q: s.name, a: s.short, href: `/services/${s.slug}` },
        ...serviceSeo[s.slug].faqs.map((f) => ({ ...f, href: `/services/${s.slug}` })),
      ]),
      ...insights.map((i) => ({ q: i.title, a: i.description, href: `/insights/${i.slug}` })),
      { q: 'How can I contact you?', k: 'phone number call email address office location book appointment meeting talk', a: 'Call (03) 8372 4008, or +61 3 8372 4008 from outside Australia. You can also email info@redacassociates.com.au, or visit 10 Castro Way, Derrimut, Victoria 3030.', href: '/contact' },
      { q: 'How much do you charge?', k: 'price prices pricing fee fees cost costs quote rates', a: 'Fees depend on the work involved, so the team will confirm them with you first. Tell us what you need and we will get back to you.', href: '/contact' },
    ]),
    { headers: { 'Content-Type': 'application/json' } },
  );

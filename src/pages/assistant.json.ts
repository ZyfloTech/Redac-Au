import { insights } from '../data/insights';
import { services } from '../data/services';
import { faqs } from '../data/site';

/* Other words visitors use for the same thing */
const words: Record<string, string> = {
  'Do you take clients from outside Australia?': 'live overseas abroad foreign country international worldwide expat non-resident',
  'Do you audit not-for-profit organisations?': 'charity charities club association nonprofit',
  'Can I book outside business hours?': 'weekend saturday sunday evening after hours open opening',
  'Do you help set up companies and trusts?': 'start set up company business register',
};
const answer = (q: string, a: string, href: string, k?: string) => ({ q, a, href, k });

/* Ready answers for the assistant when the AI service is not connected */
export const GET = () =>
  Response.json([
    ...faqs.map(([q, a]) => answer(q, a, '/contact', words[q])),
    ...services.flatMap((s) => [[s.name, s.short], ...s.faqs].map(([q, a]) => answer(q, a, `/services/${s.slug}`))),
    ...insights.map((i) => answer(i.title, i.description, `/insights/${i.slug}`)),
    answer('How can I contact you?', 'Call (03) 8372 4008, or +61 3 8372 4008 from outside Australia. You can also email info@redacassociates.com.au, or visit 10 Castro Way, Derrimut, Victoria 3030.', '/contact', 'phone number call email address office location book appointment meeting talk'),
    answer('How much do you charge?', 'Fees depend on the work involved, so the team will confirm them with you first. Tell us what you need and we will get back to you.', '/contact', 'price prices pricing fee fees cost costs quote rates'),
  ]);

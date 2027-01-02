import { pairs } from './text';

export const site = {
  name: 'Redac & Associates',
  url: 'https://www.redacassociates.com.au',
  email: 'info@redacassociates.com.au',
  phone: '(03) 8372 4008',
  phoneHref: 'tel:+61383724008',
  address: ['10 Castro Way', 'Derrimut, Victoria 3030', 'Australia'],
  map: 'https://www.google.com/maps/search/?api=1&query=10+Castro+Way+Derrimut+VIC+3030',
  scheme: 'Liability limited by a scheme approved under Professional Standards Legislation.',
};

/* How search engines recognise the firm across all pages */
export const business = { '@id': `${site.url}/#business` };

export const nav = [['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Who We Help', '/who-we-help'], ['Insights', '/insights'], ['Contact', '/contact']];

export const stats = [['20', 'Years of experience'], ['640', 'Happy clients'], ['250', 'Industries served'], ['6', 'Experienced staff']];

export const team = [
  {
    initials: 'K',
    name: 'Kaleel',
    role: 'Taxation & Corporate Finance',
    bio: 'Kaleel has over 20 years of experience in taxation, tax planning, financial reporting, business valuation, forensic accounts and company auditing. That experience also extends to consolidation and liquidation, corporate affairs and corporate finance.',
  },
  {
    initials: 'FA',
    name: 'Financial Accountant',
    role: 'Accounting & Tax Advice',
    bio: 'Our financial accountant and tax adviser has worked in international corporations for over 20 years, specialising in corporate governance policies and procedures, financial analysis, planning and reporting.',
  },
  {
    initials: 'A',
    name: 'Mr. Aloe',
    role: 'Solicitor & Legal Practitioner',
    bio: 'Mr. Aloe has provided legal services in Victoria for over 25 years, including tax law, commercial law, family law and the law of contract. He works with a high degree of accuracy and has a proven track record of successfully completing commercial cases.',
  },
];

/* Shown on the contact page and used by the chat assistant */
export const faqs = pairs(`
Can I book outside business hours?
Yes. We arrange appointments around your availability, including weekends and after hours.

Do you work with individuals and sole traders?
Yes. We prepare personal and sole trader tax returns, help with your ABN and GST, and explain your PAYG instalments and deductions.

Can you prepare our BAS?
Yes. We work out the GST payable, complete the BAS form, prepare the supporting documents and calculations, and advise on the timing of payments and refunds.

Can you look after an SMSF?
Yes. We prepare the fund’s annual accounts and member statements, arrange an approved auditor, and help prepare the annual lodgement.

Do you help set up companies and trusts?
Yes. We guide you through company registration with ASIC, and help draft formal partnership agreements and trust deeds.

Do you audit not-for-profit organisations?
Yes. We provide audits and reviews of financial statements for not-for-profit organisations, as well as public and private companies.

Do you take clients from outside Australia?
Yes. Our office is in Melbourne, and we work with clients anywhere in the world by phone and email. Our advice covers Australian tax and company law.

We are based overseas. Can you help us start in Australia?
Yes. We help international businesses register in Australia, from large listed companies to smaller firms opening a regional office.
`);

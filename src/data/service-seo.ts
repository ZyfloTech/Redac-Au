export interface Faq {
  q: string;
  a: string;
}

/* Search title, description and questions for each service page, keyed by slug */
export const serviceSeo: Record<string, { title: string; description: string; faqs: Faq[] }> = {
  'financial-reports-tax-returns': {
    title: 'Tax Returns & Financial Reports in Melbourne',
    description:
      'Tax returns and financial reports for individuals, sole traders, trusts, SMSFs and companies in Melbourne. Weekend and after-hours appointments.',
    faqs: [
      {
        q: 'What should I bring to my tax appointment?',
        a: 'Bring your income statements, bank interest and dividend summaries, receipts for work-related expenses, and records for any investment property, shares or foreign income. If you run a business, bring your sales, expense and BAS records too. If you are not sure about something, bring it and we will tell you whether it matters.',
      },
      {
        q: 'Do sole traders need a separate tax return?',
        a: 'No. As a sole trader you report business income in your own individual return, using your own Tax File Number. You pay tax on your combined personal and business income, often through PAYG instalments during the year.',
      },
      {
        q: 'Can you prepare accounts for a trust or partnership?',
        a: 'Yes. We prepare profit and loss statements and distribution statements based on your agreement or deed, and advise on GST, PAYG and income tax for the partners or trustees. We can also help draft the partnership agreement or trust deed.',
      },
      {
        q: 'Does my SMSF have to be audited?',
        a: 'Yes, every year, even if there were no contributions or payments. You must appoint an approved SMSF auditor at least 45 days before the annual return is due. We can arrange the auditor and answer their questions for you.',
      },
    ],
  },
  'gst-bas': {
    title: 'GST Advice & BAS Preparation in Melbourne',
    description:
      'Help with GST registration, calculating what you owe and preparing your BAS on time. Clear GST advice for Melbourne businesses of every size.',
    faqs: [
      {
        q: 'When do I need to register for GST?',
        a: 'You must register within 21 days of your GST turnover reaching $75,000, or $150,000 for a not-for-profit organisation. The test covers the past 12 months and the next 12. You can also register voluntarily if your turnover is lower.',
      },
      {
        q: 'When is my quarterly BAS due?',
        a: 'The standard dates are 28 October, 28 February, 28 April and 28 July. Businesses that lodge online may be eligible for an extra two weeks. A monthly BAS is due on the 21st of the following month.',
      },
      {
        q: 'What records do I need for a BAS?',
        a: 'You need your sales records, tax invoices for the purchases you are claiming, wages and withholding records if you have staff, and your bank statements. We check them, prepare the calculations, and keep the supporting documents in order.',
      },
      {
        q: 'Can you help if my BAS is overdue?',
        a: 'Contact us as soon as you can. We can bring your records up to date, prepare the outstanding statements, and explain what you owe and when.',
      },
    ],
  },
  'tax-compliance-forensic-accounting': {
    title: 'Tax Compliance & Forensic Accounting Melbourne',
    description:
      'Keep your business on the right side of changing tax laws, and find out what went wrong when the records do not add up. Talk to our Melbourne team.',
    faqs: [
      {
        q: 'What is forensic accounting?',
        a: 'Forensic accounting is a detailed examination of financial records to find discrepancies, and to identify possible fraud or financial mismanagement. It goes further than a routine review, because the aim is to explain exactly what happened and support it with evidence.',
      },
      {
        q: 'When would my business need a forensic accountant?',
        a: 'Common reasons include unexplained differences between your records and your bank balance, a dispute between partners, suspected fraud, or doubts about the figures before you buy a business.',
      },
      {
        q: 'What does tax compliance cover?',
        a: 'It covers accurate and timely returns for every tax that applies to you, meeting local, state and federal filing requirements, and keeping the records to support what you report. That includes ledgers, bank statements and transaction documents.',
      },
      {
        q: 'How do you keep us up to date with tax changes?',
        a: 'We follow changes to federal and state tax law, and tell you when one affects you. We then advise on the steps to take, so you can act before a deadline rather than after it.',
      },
    ],
  },
  'project-finance': {
    title: 'Project Finance & Business Plans in Melbourne',
    description:
      'Funding for construction, infrastructure and acquisitions, with the business plan, cash flow forecast and budget that lenders expect to see.',
    faqs: [
      {
        q: 'How is project finance secured?',
        a: 'It is typically secured by the project itself, meaning its assets and its cash flow. The project is also the main source of repayment, so lenders pay close attention to the forecast income.',
      },
      {
        q: 'What should a business plan include?',
        a: 'Include a description of the business and its services, a market analysis, financial projections, your funding request, and the strategies you will use to reach your goals. Lenders and investors will usually read the financial projections first.',
      },
      {
        q: 'What is the difference between a forecast and a budget?',
        a: 'A cash flow forecast estimates the money that will come in and go out, and when. A budget is your plan for what to earn and spend. You need both: one sets the target, and the other tells you whether you are on track.',
      },
      {
        q: 'Can you help a new business without a trading history?',
        a: 'Yes. We can build forecasts from market research, industry benchmarks and your known costs, and set out the assumptions clearly so that lenders and investors can follow them.',
      },
    ],
  },
  'assurance-corporate-finance': {
    title: 'Assurance & Corporate Finance Advice Melbourne',
    description:
      'Independent audits and reviews, business advice, capital raising, valuations and debt restructuring for companies and not-for-profits.',
    faqs: [
      {
        q: 'What is the difference between an audit, a review and a compilation?',
        a: 'An audit gives the highest level of assurance, because the auditor tests the figures and gathers evidence. A review gives limited assurance, based mainly on enquiry and analysis. A compilation presents your figures as financial statements without giving assurance on them.',
      },
      {
        q: 'Do you work with not-for-profit organisations?',
        a: 'Yes. We carry out audits and reviews of financial statements for not-for-profit organisations, as well as for public and private companies. We tailor the work to your size and to what your members, funders or regulator require.',
      },
      {
        q: 'Can you value my business?',
        a: 'Yes. Valuations are part of our corporate finance service. They are often needed for a sale, a merger, a new investor, a partnership dispute, or estate and succession planning.',
      },
      {
        q: 'How can you help us raise capital?',
        a: 'We advise on equity and debt offerings and private placements, prepare the financial information that investors expect, and help you compare the cost and the control that come with each option.',
      },
    ],
  },
  'corporate-administration': {
    title: 'Corporate Administration & Liquidation Help',
    description:
      'Company records, ASIC filings, minutes and resolutions kept in order, with practical support if your company needs to be wound up in Australia.',
    faqs: [
      {
        q: 'What is an ASIC annual review?',
        a: 'Each year ASIC issues a statement showing the details it holds about your company, together with an invoice for the review fee. You need to check the officeholders, addresses and share details, correct anything that has changed, and pay on time. We can do this for you.',
      },
      {
        q: 'What company records do we have to keep?',
        a: 'Keep minutes of meetings and resolutions, registers of members and officeholders, and financial records that explain the company’s transactions and position. We review what you have and bring it up to date.',
      },
      {
        q: 'Who can act as a liquidator?',
        a: 'For an insolvent company, only a registered liquidator can be appointed, and they must be independent. We can help you prepare the company’s records and final tax returns, and explain what to expect at each stage.',
      },
      {
        q: 'What is the difference between deregistration and liquidation?',
        a: 'Deregistration removes a company that has stopped trading and has no outstanding debts. Liquidation is a formal process in which a liquidator sells the assets and pays creditors before the company is closed. Which one applies depends on what the company owes and owns.',
      },
    ],
  },
  'company-registration': {
    title: 'Company Registration & ASIC Services Melbourne',
    description:
      'Register your company with ASIC without the confusion. We handle the paperwork, explain director IDs, and help overseas businesses set up here.',
    faqs: [
      {
        q: 'What do I need to register a company?',
        a: 'You need a director ID for each director, the personal details of every officeholder, a registered office, a principal place of business, and your share structure. You can choose a company name, or use the Australian Company Number (ACN) as the name.',
      },
      {
        q: 'What is a director ID?',
        a: 'It is a unique number that a director keeps for life. You must apply for it yourself, through the Australian Business Registry Services, before you are appointed as a director.',
      },
      {
        q: 'Should I be a sole trader or a company?',
        a: 'A sole trader structure is simple and low in cost, but you are personally responsible for the business’s debts. A company is a separate legal entity that gives more protection, with more cost and reporting. We compare the tax, cost and risk for your situation before you decide.',
      },
      {
        q: 'Can an overseas business register in Australia?',
        a: 'Yes. An overseas business can register as a foreign company or set up an Australian company. We help with the registration, ASIC filings and a bank account, for large listed groups as well as smaller firms opening a regional office.',
      },
    ],
  },
};

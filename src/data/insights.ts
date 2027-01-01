export interface Insight {
  slug: string;
  category: 'Tax' | 'Finance' | 'Companies';
  title: string;
  lead: string;
  image: string;
  alt: string;
  service: string;
  sections: { heading: string; text?: string[]; list?: string[] }[];
}

export const categories = ['Tax', 'Finance', 'Companies'] as const;

/* Guides built from the explanations on Redac's original service pages. */
export const insights: Insight[] = [
  {
    slug: 'how-gst-and-your-bas-work',
    category: 'Tax',
    title: 'How GST and your BAS work together',
    lead: 'GST is charged to your customers, but it is your business that collects, reports and pays it. Here is how the pieces fit.',
    image: 'reporting',
    alt: 'Printed financial report with a line chart',
    service: 'gst-bas',
    sections: [
      {
        heading: 'What GST is',
        text: [
          'GST (Goods and Services Tax) is a broad-based, value-added tax on most goods and services consumed in Australia. The end user pays it, and the supplier collects it.',
          'That makes GST an everyday responsibility for most businesses. You need to know whether to register, how to calculate it and when to pay.',
        ],
      },
      {
        heading: 'What the BAS does',
        text: [
          'The Business Activity Statement (BAS) is the document you lodge with the Australian Taxation Office (ATO) to report your GST. It needs to be accurate and on time, because it affects the amount of tax you pay.',
        ],
      },
      {
        heading: 'Where businesses need help',
        list: [
          'Deciding when to register for GST',
          'Calculating the GST payable',
          'Timing payments and refunds',
          'Keeping supporting documents and calculations',
          'Handling GST in a merger, a restructure or an overseas venture',
        ],
      },
    ],
  },
  {
    slug: 'what-project-finance-is',
    category: 'Finance',
    title: 'What project finance is, and when it fits',
    lead: 'In project finance, the project itself repays the money borrowed to build it. That changes how the funding is arranged.',
    image: 'project-finance',
    alt: 'Building under construction',
    service: 'project-finance',
    sections: [
      {
        heading: 'The project is the security',
        text: [
          'Project finance provides funding for the construction, development and operation of a particular project. The project is the primary source of repayment for the debt and equity used to finance it.',
          'Loans and investments are typically secured by the project’s own assets and cash flow, so the project acts as collateral as well as the repayment source.',
        ],
      },
      {
        heading: 'When it is used',
        list: [
          'Large infrastructure, such as a new bridge',
          'Energy projects, such as a new plant',
          'Acquiring existing assets, such as a company or real estate',
        ],
      },
      {
        heading: 'What you need to prepare',
        text: [
          'Lenders and investors will want a business plan with a market analysis, financial projections and a funding request.',
          'They will also look closely at the cash flow forecast, because that cash flow is what repays them.',
        ],
      },
    ],
  },
  {
    slug: 'registering-a-company-with-asic',
    category: 'Companies',
    title: 'Registering a company with ASIC',
    lead: 'Registration turns an idea into a separate legal entity. This is what the process involves and why it matters.',
    image: 'asic',
    alt: 'Man reading a bound report',
    service: 'company-registration',
    sections: [
      {
        heading: 'What registration gives you',
        text: [
          'A registered company is legally recognised and operates as a separate entity from the people who own it.',
          'That separation helps protect the personal assets of directors and shareholders from legal claims made against the company.',
        ],
      },
      {
        heading: 'What you have to do',
        list: [
          'Complete the necessary paperwork',
          'Pay the required fees',
          'Make sure the company complies with the relevant laws',
          'Register with the Australian Securities and Investments Commission (ASIC)',
        ],
      },
      {
        heading: 'After registration',
        text: [
          'Your obligations continue. Companies file returns, keep minutes and records, and follow governance principles every year.',
          'Good advice at the start saves time, and helps you avoid costly mistakes later.',
        ],
      },
    ],
  },
  {
    slug: 'cash-flow-forecasts-and-budgets',
    category: 'Finance',
    title: 'Why you need both a forecast and a budget',
    lead: 'One estimates what will happen to your cash. The other decides what you will do with it.',
    image: 'whiteboard',
    alt: 'Two colleagues discussing a chart on a whiteboard',
    service: 'project-finance',
    sections: [
      {
        heading: 'The difference',
        text: [
          'A cash flow forecast estimates how much money will come in and go out of the business over a period.',
          'A budget is a plan for how money will be spent in that time.',
        ],
      },
      {
        heading: 'What they let you do',
        list: [
          'Anticipate when you will need cash',
          'Make informed decisions about investments and expenses',
          'Find cash flow problems before they become serious',
          'Show lenders and investors how the business works',
        ],
      },
      {
        heading: 'Where they belong',
        text: [
          'Both are essential parts of a business plan. They show how the business will generate and use cash to achieve its goals.',
        ],
      },
    ],
  },
  {
    slug: 'running-a-self-managed-super-fund',
    category: 'Tax',
    title: 'What running an SMSF involves',
    lead: 'A Self-Managed Super Fund gives you control over how your super is invested. It also comes with yearly accounting work.',
    image: 'smsf',
    alt: 'Adviser sitting with two clients',
    service: 'financial-reports-tax-returns',
    sections: [
      {
        heading: 'Every year, the fund needs',
        list: [
          'A trial balance, financial statements and member statements',
          'A review by an approved auditor, and an annual audit report',
          'An annual SMSF lodgement',
          'Minutes of the fund’s decisions',
        ],
      },
      {
        heading: 'Records to maintain',
        text: [
          'The fund should keep a capital gains tax register and investment reports. This takes more work if the fund holds complex investments or trades shares often.',
        ],
      },
      {
        heading: 'How an accountant helps',
        text: [
          'We can prepare the statements, arrange the auditor and deal with their questions, and help prepare the annual lodgement. You stay focused on your investment decisions.',
        ],
      },
    ],
  },
  {
    slug: 'how-a-company-liquidation-works',
    category: 'Companies',
    title: 'How a company liquidation works',
    lead: 'Liquidation ends a company and distributes what it owns. Knowing the order of events makes a difficult time clearer.',
    image: 'boardroom',
    alt: 'People meeting in a glass-walled boardroom',
    service: 'corporate-administration',
    sections: [
      {
        heading: 'Two ways it begins',
        text: [
          'In a voluntary liquidation, the shareholders decide to dissolve the company. In an involuntary one, a court orders it because of insolvency or another legal reason.',
        ],
      },
      {
        heading: 'The usual steps',
        list: [
          'A liquidator is appointed',
          'Creditors and shareholders are notified',
          'Assets and liabilities are investigated',
          'Assets are sold',
          'Creditors, then shareholders, are paid',
          'Final tax returns and documents are filed',
          'The company is dissolved',
        ],
      },
      {
        heading: 'Before you start',
        text: [
          'The process can be complex and time-consuming, and may need court approval. Seek qualified legal advice before you begin.',
        ],
      },
    ],
  },
];

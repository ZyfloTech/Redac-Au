export interface Block {
  title: string;
  image: string;
  alt: string;
  text: string[];
  listLabel?: string;
  list?: string[];
}

export interface Service {
  slug: string;
  group: GroupId;
  name: string;
  short: string;
  thumb: string;
  thumbAlt: string;
  hero: string;
  topText: string;
  lead: string;
  introTitle: string;
  intro: string[];
  blocks: Block[];
  processTitle: string;
  process: { title: string; text: string }[];
  benefits: string;
}

export type GroupId = 'tax' | 'finance' | 'company';

export const groups: { id: GroupId; label: string; tone: string; plain: string; text: string }[] = [
  {
    id: 'tax',
    label: 'Tax & Accounting',
    tone: 'Tax &',
    plain: 'Accounting',
    text: 'Financial reports, tax returns, GST and compliance for individuals, sole traders, partnerships, trusts and companies.',
  },
  {
    id: 'finance',
    label: 'Finance & Advisory',
    tone: 'Finance &',
    plain: 'Advisory',
    text: 'Project finance, business plans, assurance and corporate finance for organisations making a significant decision.',
  },
  {
    id: 'company',
    label: 'Company Services',
    tone: 'Company',
    plain: 'Services',
    text: 'Registration, ASIC filings, corporate administration and liquidation, from the first form to the last.',
  },
];

export const services: Service[] = [
  {
    slug: 'financial-reports-tax-returns',
    group: 'tax',
    name: 'Financial Reports & Tax Returns',
    short:
      'Financial reports and tax returns are essential for all companies, trusts, sole traders and partnerships. We prepare both, and keep you compliant.',
    thumb: 'tax-individual',
    thumbAlt: 'Woman working through figures at her desk',
    hero: 'facade',
    topText: 'Financial reports and tax returns for companies, trusts, sole traders and partnerships.',
    lead: 'Accurate, up-to-date reports and returns, prepared by people who know which deductions apply to you.',
    introTitle: 'A one-stop shop for your tax',
    intro: [
      'Whether you already run a trade or are just thinking about starting a business as a sole trader, we can look after the whole picture.',
      'We give friendly, open advice on personal taxation, sole trader returns and financial planning, and we keep you up to date as the rules change.',
    ],
    blocks: [
      {
        title: 'Individuals & Sole Traders',
        image: 'tax-individual',
        alt: 'Woman using a calculator and laptop beside a window',
        text: [
          'We manage and advise on personal income tax returns for clients from many professional backgrounds, with the knowledge to maximise your deductions and refund. Appointments run at weekends or after hours if that suits you better.',
          'For sole traders, we help with your Australian Business Number (ABN) and GST. You report business income under your own Tax File Number and pay tax on combined personal and business income through Pay As You Go (PAYG) instalments. You are also personally responsible for the business’s taxes, debts and liabilities, so it pays to get the structure right.',
        ],
        listLabel: 'We also prepare summaries for',
        list: [
          'Centrelink, insurance claims and disability pension',
          'Eligible termination payments',
          'Interest and share dividend statements',
          'Managed investment, unit, property and cash trusts',
          'Investment property income and expenses',
          'Foreign income, overseas assets and joint ventures',
        ],
      },
      {
        title: 'Corporate Clients',
        image: 'tax-corporate',
        alt: 'Colleagues reviewing charts together at a table',
        text: [
          'Bookkeeping, financial statements, and tax and GST planning that keep company management running smoothly.',
        ],
        listLabel: 'Included services',
        list: [
          'Income tax, GST and PAYG advice',
          'Tax planning',
          'Fringe benefits tax advice',
          'Property investment and capital gains tax',
          'Superannuation tax advice',
          'Project financing and business valuation',
          'Liquidation, debt consolidation and mediation',
        ],
      },
      {
        title: 'SMSF Accounting',
        image: 'smsf',
        alt: 'Adviser explaining a document to two older clients',
        text: [
          'A Self-Managed Super Fund is your own superannuation fund, and it gives you control over how your super is invested. Our experienced team assists with all of its accounting and tax compliance.',
        ],
        listLabel: 'Included services',
        list: [
          'Annual trial balance, financial and member statements',
          'Arranging an approved auditor and the annual audit report',
          'Preparing the annual SMSF lodgement',
          'Capital gains tax register and investment reports',
          'Annual minutes for the fund',
        ],
      },
      {
        title: 'Partnerships & Trusts',
        image: 'partnership-trust',
        alt: 'Two people shaking hands across a desk',
        text: [
          'The right trust, compiled properly, protects business and family assets, helps manage income and lets you plan for the future. We advise on minimising tax and guarding the wealth you have built.',
        ],
        listLabel: 'Included services',
        list: [
          'Formal partnership agreements and trust deeds',
          'Profit and loss, and distribution statements',
          'GST and PAYG for the partnership or trust',
          'Income tax for partners and trustees',
        ],
      },
      {
        title: 'Financial Planning',
        image: 'financial-planning',
        alt: 'Woman writing notes at a desk with a laptop',
        text: [
          'We work with you to set goals, then build a strategic and comprehensive plan to reach them.',
          'You will understand your finance and insurance better, and gain access to industry professionals experienced in each area.',
        ],
        listLabel: 'Areas covered',
        list: ['Wealth management', 'Superannuation', 'Investment strategy', 'Insurance'],
      },
    ],
    processTitle: 'From paperwork to lodgement',
    process: [
      { title: 'Appointment', text: 'We meet at a time that suits you, including weekends and after hours.' },
      { title: 'Records', text: 'We collect your income, expense and investment records and tell you what is missing.' },
      { title: 'Preparation', text: 'We prepare your reports and return, and check every deduction you are entitled to claim.' },
      { title: 'Planning', text: 'We explain your result and plan ahead, so next year holds no surprises.' },
    ],
    benefits:
      'For individuals, sole traders, partnerships, trusts, SMSF trustees and companies that want their reports and returns done accurately and on time.',
  },
  {
    slug: 'gst-bas',
    group: 'tax',
    name: 'GST Advice & BAS',
    short:
      'GST is a broad-based, value-added tax on most goods and services consumed in Australia. We help you register, calculate and report it correctly.',
    thumb: 'desk',
    thumbAlt: 'Blue folder, calculator and paper on a white desk',
    hero: 'skyscraper',
    topText: 'Clear advice on GST registration, calculation and payment, and the preparation of your BAS.',
    lead: 'Know what you owe, when it is due, and what you can claim back.',
    introTitle: 'GST obligations, understood and met',
    intro: [
      'GST is one of the most significant tax issues a business faces when it enters a new market, changes structure, or buys another business.',
      'Our GST team gives practical, commercial advice to organisations of every shape and size, including while a transaction is still being structured.',
    ],
    blocks: [
      {
        title: 'GST Advice',
        image: 'desk',
        alt: 'Blue folder, calculator and paper on a white desk',
        text: [
          'GST is charged to the end user of a good or service and collected by the supplier, which means your business has obligations it must understand and comply with.',
          'Whether you are a start-up or an established business, we give clear and concise advice on where you stand.',
        ],
        listLabel: 'Included services',
        list: [
          'GST registration and obligations',
          'Calculating the GST you owe',
          'Timing of payments and refunds',
          'Interpretation, classification and valuation',
          'GST compliance method and software',
        ],
      },
      {
        title: 'BAS Preparation',
        image: 'bas',
        alt: 'Two people checking charts and a printed report',
        text: [
          'The Business Activity Statement (BAS) is how a business reports its GST to the Australian Taxation Office (ATO). It has to be accurate and on time, because it affects the amount of tax you pay.',
        ],
        listLabel: 'Included services',
        list: [
          'Working out the GST payable',
          'Completing the BAS form',
          'Supporting documents and calculations',
          'Checking returns are accurate and up to date',
        ],
      },
    ],
    processTitle: 'How we handle your GST',
    process: [
      { title: 'Review', text: 'We look at what you sell, how you are structured and whether you need to register.' },
      { title: 'Calculate', text: 'We work out the GST payable and the credits you can claim.' },
      { title: 'Prepare', text: 'We complete your BAS along with its supporting documents and calculations.' },
      { title: 'Stay current', text: 'We advise on payment and refund timing, and on changes that affect you.' },
    ],
    benefits:
      'For start-ups registering for the first time, and established businesses that want every BAS accurate, on time and properly documented.',
  },
  {
    slug: 'tax-compliance-forensic-accounting',
    group: 'tax',
    name: 'Tax Compliance & Forensic Accounting',
    short:
      'Tax law compliance begins with the proper filing of every return. Forensic accounting finds and explains what does not add up.',
    thumb: 'tax-compliance',
    thumbAlt: 'Accountant using a calculator at his desk',
    hero: 'tall-tower',
    topText: 'Meet changing tax laws with confidence, and get to the bottom of discrepancies in your records.',
    lead: 'Accurate filings, complete records, and a clear explanation when the numbers do not agree.',
    introTitle: 'Keep up with tax law as it changes',
    intro: [
      'Tax teams must balance growing complexity with constant changes to Australian and global tax law.',
      'Whether you are moving to digital tools, simplifying a structure to reduce cost, or preparing for a major deal, we have the skills and resources to help.',
    ],
    blocks: [
      {
        title: 'Tax Law Compliance',
        image: 'tax-compliance',
        alt: 'Man in a suit working through figures with a calculator',
        text: [
          'Compliance starts with accurate and timely returns for every tax that applies to you, and with meeting local, state and federal filing requirements.',
          'It also depends on your records. Every transaction needs to be documented and correctly reported.',
        ],
        listLabel: 'Records we help you keep in order',
        list: ['Income, payroll and property tax returns', 'General ledgers', 'Bank statements', 'Transaction documents'],
      },
      {
        title: 'Forensic Accounting',
        image: 'forensic',
        alt: 'Magnifying glass resting on a printed financial chart',
        text: [
          'Forensic accounting analyses financial records and documents to identify discrepancies, and to uncover potential fraud or financial mismanagement.',
          'It helps protect your business from legal issues and penalties, and gives you the peace of mind that your records are accurate and up to date.',
        ],
        listLabel: 'Included services',
        list: [
          'Analysis of records and documents',
          'Identifying discrepancies',
          'Investigating potential fraud',
          'Checking records against tax law',
        ],
      },
    ],
    processTitle: 'How we examine your position',
    process: [
      { title: 'Gather', text: 'We bring together your ledgers, statements, returns and supporting documents.' },
      { title: 'Analyse', text: 'We test your records against each other and against the relevant law.' },
      { title: 'Report', text: 'We explain what we found in plain language, including any discrepancies.' },
      { title: 'Correct', text: 'We help you fix the issues and keep your records compliant from then on.' },
    ],
    benefits:
      'For businesses that want certainty about their tax position, and for owners who suspect something in their financial records is not right.',
  },
  {
    slug: 'project-finance',
    group: 'finance',
    name: 'Project Finance & Business Plans',
    short:
      'Specialised funding for the construction, development and operation of a project, with the business plan and forecasts to support it.',
    thumb: 'bridge',
    thumbAlt: 'Road bridge under construction at dusk',
    hero: 'melbourne-aerial',
    topText: 'Project finance, business plans, cash flow forecasts and budgets.',
    lead: 'Funding structured around the project itself, backed by a plan that lenders and investors can follow.',
    introTitle: 'Plans that stand up to questions',
    intro: [
      'We support clients through both the structuring and the negotiation of a project financing, and help resolve the problems that come up along the way.',
      'We advise across the full range of participants, including lenders, sponsors, borrowers and equity investors, and in public-private partnerships.',
    ],
    blocks: [
      {
        title: 'Project Finance',
        image: 'bridge',
        alt: 'Concrete bridge under construction over an Australian river at dusk',
        text: [
          'Project finance funds the construction, development and operation of a particular project. It is typically used for capital-intensive work such as infrastructure and energy.',
          'The project is the main source of repayment for the debt and equity behind it, and its assets and cash flow act as the security. That is what makes this form of financing unique.',
        ],
        listLabel: 'What it can fund',
        list: [
          'Infrastructure, such as a new bridge',
          'Energy projects and plants',
          'Acquiring an existing company',
          'Buying real estate',
        ],
      },
      {
        title: 'Business Plan',
        image: 'business-plan',
        alt: 'Presenter explaining a chart to a small team',
        text: [
          'A business plan describes how a business, usually a new one, will achieve its goals from a marketing, financial and operational viewpoint.',
          'Use it to attract investors and secure funding, then to monitor progress and adjust as the business grows.',
        ],
        listLabel: 'What it includes',
        list: [
          'Description of the business and its services',
          'Market analysis',
          'Financial projections',
          'Funding request',
          'Strategies to reach your goals',
        ],
      },
      {
        title: 'Cash Flow Forecasts & Budgets',
        image: 'paperwork',
        alt: 'Person working through figures with a laptop and calculator',
        text: [
          'A forecast estimates the money coming in and going out over a period. A budget plans how that money will be spent.',
          'Together they show how the business will generate and use cash, so you can fix a shortfall before it becomes serious.',
        ],
        listLabel: 'They help you',
        list: [
          'Anticipate cash flow needs',
          'Decide on investments and expenses',
          'Spot cash flow problems early',
          'Plan financial commitments',
        ],
      },
    ],
    processTitle: 'From idea to funded project',
    process: [
      { title: 'Define', text: 'We clarify the project, its costs and what it needs to achieve.' },
      { title: 'Forecast', text: 'We model the cash flow and budget over the life of the project.' },
      { title: 'Structure', text: 'We advise on debt, equity and security, and prepare the business plan.' },
      { title: 'Negotiate', text: 'We support you through discussions with lenders and investors.' },
    ],
    benefits:
      'For sponsors, developers, founders and established businesses that need funding, and need the numbers to support the request.',
  },
  {
    slug: 'assurance-corporate-finance',
    group: 'finance',
    name: 'Assurance, Advisory & Corporate Finance',
    short:
      'Independent assurance, strategic business advice, and corporate finance solutions that help you maximise your business potential.',
    thumb: 'advisory',
    thumbAlt: 'Team working together around a table with laptops',
    hero: 'facade',
    topText: 'Independent review, strategic advice and corporate finance for public, private and not-for-profit organisations.',
    lead: 'An objective view of your finances, and experienced advice on what to do next.',
    introTitle: 'We understand first, then advise',
    intro: [
      'Our advisers have years of practice. We start by understanding your needs, and shape the solution to fit.',
      'We work to a quality management standard prepared for Redac, which applies to both technical quality and financial management.',
    ],
    blocks: [
      {
        title: 'Assurance',
        image: 'assurance',
        alt: 'Overhead view of a team meeting around a large table',
        text: [
          'We provide an independent and objective review of your financial information, to strengthen the credibility of your financial statements.',
          'Our work adheres to generally accepted auditing standards, and is tailored to public, private and not-for-profit organisations.',
        ],
        listLabel: 'Included services',
        list: [
          'Auditing of financial statements',
          'Reviews and compilations',
          'Internal control reviews',
          'Forensic accounting',
          'Agreed-upon procedures',
          'Compliance testing',
        ],
      },
      {
        title: 'Advisory',
        image: 'advisory',
        alt: 'Colleagues discussing work around a shared table',
        text: [
          'Strategic advice and direction that help you make informed decisions, grow, and reach your goals.',
        ],
        listLabel: 'Included services',
        list: [
          'Mergers and acquisitions',
          'Business restructuring',
          'Capital raising',
          'Cost reduction strategies',
          'Business model evaluation',
          'Strategic planning',
          'Risk management',
          'Financial forecasting',
        ],
      },
      {
        title: 'Corporate Finance',
        image: 'corporate-finance',
        alt: 'Hands holding a phone over printed market charts',
        text: [
          'We specialise in capital raising, debt restructuring, and merger and acquisition transactions, with the expertise to help you secure the best outcome.',
        ],
        listLabel: 'Included services',
        list: [
          'Equity and debt offerings',
          'Debt restructuring',
          'Private placements',
          'Mergers and acquisitions',
          'Leveraged buyouts',
          'Strategic financial planning',
          'Valuations',
        ],
      },
    ],
    processTitle: 'How an engagement works',
    process: [
      { title: 'Understand', text: 'We learn about your organisation, your goals and the decision in front of you.' },
      { title: 'Review', text: 'We examine your financial information independently and objectively.' },
      { title: 'Recommend', text: 'We set out the options and our advice clearly.' },
      { title: 'Support', text: 'We stay with you through the transaction or the change that follows.' },
    ],
    benefits:
      'For companies and not-for-profit organisations that need credible financial statements, and for owners raising capital, restructuring or considering a sale.',
  },
  {
    slug: 'corporate-administration',
    group: 'company',
    name: 'Corporate Administration & Liquidation',
    short:
      'Keep company records, filings and governance in order, and manage an orderly close when a company reaches its end.',
    thumb: 'corporate-admin',
    thumbAlt: 'Two people discussing a document at a desk',
    hero: 'skyscraper',
    topText: 'Corporate records, governance and ASIC filings, through to an orderly liquidation.',
    lead: 'The maintenance and filing of company records is the backbone of good governance. We take care of it.',
    introTitle: 'Good governance, well kept',
    intro: [
      'Effective administration takes experience and an understanding of the regulations that companies work under.',
      'We have guided the boards and management of newly ASX-listed entities as they adjusted to a tighter reporting and regulatory environment.',
    ],
    blocks: [
      {
        title: 'Corporate Administration',
        image: 'corporate-admin',
        alt: 'Adviser and client going through paperwork',
        text: [
          'Administering a company means filing its annual returns and reports, maintaining its records, and following sound governance principles.',
          'We help you meet those responsibilities, respect shareholder rights, and keep financial statements accurate and up to date.',
        ],
        listLabel: 'Included services',
        list: [
          'Local company incorporation and deregistration',
          'Foreign company registration and support',
          'Business registration',
          'Setting up a bank account',
          'Support from an ASIC registered agent',
          'ASIC returns and regular filings',
          'Minutes and directors’ resolutions',
        ],
      },
      {
        title: 'Liquidation',
        image: 'office',
        alt: 'Empty boardroom overlooking the Melbourne skyline at dusk',
        text: [
          'Liquidation dissolves a company and distributes its assets. Shareholders can choose it voluntarily, or a court can order it because of insolvency or another legal reason.',
          'A liquidator is appointed to sell the assets and distribute the proceeds to creditors and shareholders. The process can be complex and may need court approval, so seek qualified legal advice before you begin.',
        ],
        listLabel: 'The steps involved',
        list: [
          'Appointment of a liquidator',
          'Notice to creditors and shareholders',
          'Investigation of assets and liabilities',
          'Sale of assets',
          'Payment of creditors and shareholders',
          'Final tax returns and documents',
          'Dissolution of the company',
        ],
      },
    ],
    processTitle: 'How we support your company',
    process: [
      { title: 'Check', text: 'We review your records, registers and filing history.' },
      { title: 'Organise', text: 'We bring minutes, resolutions and statements up to date.' },
      { title: 'File', text: 'We prepare your ASIC returns and annual reports, and keep to the deadlines.' },
      { title: 'Liaise', text: 'We act as the contact between the company, its shareholders and its creditors.' },
    ],
    benefits:
      'For directors, boards and foreign-owned companies that need dependable administration, and for owners closing a company properly.',
  },
  {
    slug: 'company-registration',
    group: 'company',
    name: 'Company Registration & ASIC Services',
    short:
      'We guide you through creating a company and registering it with the Australian Securities and Investments Commission.',
    thumb: 'company-registration',
    thumbAlt: 'Document and pen passed across a desk for signing',
    hero: 'melbourne-aerial',
    topText: 'Register your company with ASIC, without the confusion and with the paperwork done properly.',
    lead: 'We guide you through the requirements and bring clarity to what can be a drawn-out process.',
    introTitle: 'Start your company the right way',
    intro: [
      'Our team has years of experience helping businesses set up in Australia, from large listed companies to smaller firms opening a regional sales or administrative office.',
      'We manage everything professionally, so you save time and energy for the business itself.',
    ],
    blocks: [
      {
        title: 'Company Registration',
        image: 'company-registration',
        alt: 'Papers being handed across a table',
        text: [
          'Registration creates a new business entity. It involves completing the paperwork, paying the required fees and making sure the company complies with the law.',
          'It gives your business legal recognition as a separate entity, and helps protect the personal assets of directors and shareholders from claims made against the company.',
        ],
        listLabel: 'What is involved',
        list: ['Completing the paperwork', 'Paying the required fees', 'Checking legal compliance', 'Registering with ASIC'],
      },
      {
        title: 'ASIC Services',
        image: 'asic',
        alt: 'Woman working through a stack of company files',
        text: [
          'We streamline your dealings with the Australian Securities and Investments Commission, and help you avoid costly mistakes.',
          'You can be sure that your business is properly registered and compliant, now and as your obligations change.',
        ],
        listLabel: 'Included services',
        list: [
          'Guidance on registration requirements',
          'Help with forms and fees',
          'Compliance with laws and regulations',
          'Ongoing compliance advice',
        ],
      },
    ],
    processTitle: 'Registering with us',
    process: [
      { title: 'Discuss', text: 'We talk through your plans and whether a company is the right structure.' },
      { title: 'Prepare', text: 'We complete the paperwork and confirm the fees with you.' },
      { title: 'Register', text: 'We lodge the registration with ASIC.' },
      { title: 'Maintain', text: 'We help you stay on top of your legal obligations each year.' },
    ],
    benefits:
      'For founders starting their first company, sole traders ready to incorporate, and international businesses establishing a presence in Australia.',
  },
];

export const servicesIn = (group: GroupId) => services.filter((s) => s.group === group);

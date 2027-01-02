import { pairs, sections } from './text';

export const groups = [
  { id: 'tax', tone: 'Tax &', plain: 'Accounting', text: 'Financial reports, tax returns, GST and compliance for individuals, sole traders, partnerships, trusts and companies.' },
  { id: 'finance', tone: 'Finance &', plain: 'Advisory', text: 'Project finance, business plans, assurance and corporate finance for organisations making a significant decision.' },
  { id: 'company', tone: 'Company', plain: 'Services', text: 'Registration, ASIC filings, corporate administration and liquidation, from the first form to the last.' },
];

/* "title" and "description" are what Google shows. "faqs" also feed the chat assistant. */
export const services = [
  {
    slug: 'financial-reports-tax-returns',
    group: 'tax',
    name: 'Financial Reports & Tax Returns',
    title: 'Tax Returns & Financial Reports in Melbourne',
    description: 'Tax returns and financial reports for individuals, sole traders, trusts, SMSFs and companies in Melbourne. Weekend and after-hours appointments.',
    short: 'Financial reports and tax returns are essential for all companies, trusts, sole traders and partnerships. We prepare both, and keep you compliant.',
    thumb: 'tax-individual',
    hero: 'facade',
    topText: 'Financial reports and tax returns for companies, trusts, sole traders and partnerships.',
    lead: 'Accurate, up-to-date reports and returns, prepared by people who know which deductions apply to you.',
    introTitle: 'A one-stop shop for your tax',
    intro: [
      'Whether you already run a trade or are just thinking about starting a business as a sole trader, we can look after the whole picture.',
      'We give friendly, open advice on personal taxation, sole trader returns and financial planning, and we keep you up to date as the rules change.',
    ],
    benefits: 'For individuals, sole traders, partnerships, trusts, SMSF trustees and companies that want their reports and returns done accurately and on time.',
    blocks: sections(`
# Individuals & Sole Traders
![Woman using a calculator and laptop beside a window](tax-individual)
We manage and advise on personal income tax returns for clients from many professional backgrounds, with the knowledge to maximise your deductions and refund. Appointments run at weekends or after hours if that suits you better.
For sole traders, we help with your Australian Business Number (ABN) and GST. You report business income under your own Tax File Number and pay tax on combined personal and business income through Pay As You Go (PAYG) instalments. You are also personally responsible for the business’s taxes, debts and liabilities, so it pays to get the structure right.
## We also prepare summaries for
- Centrelink, insurance claims and disability pension
- Eligible termination payments
- Interest and share dividend statements
- Managed investment, unit, property and cash trusts
- Investment property income and expenses
- Foreign income, overseas assets and joint ventures

# Corporate Clients
![Colleagues reviewing charts together at a table](tax-corporate)
Bookkeeping, financial statements, and tax and GST planning that keep company management running smoothly.
## Included services
- Income tax, GST and PAYG advice
- Tax planning
- Fringe benefits tax advice
- Property investment and capital gains tax
- Superannuation tax advice
- Project financing and business valuation
- Liquidation, debt consolidation and mediation

# SMSF Accounting
![Adviser explaining a document to two older clients](smsf)
A Self-Managed Super Fund is your own superannuation fund, and it gives you control over how your super is invested. Our experienced team assists with all of its accounting and tax compliance.
## Included services
- Annual trial balance, financial and member statements
- Arranging an approved auditor and the annual audit report
- Preparing the annual SMSF lodgement
- Capital gains tax register and investment reports
- Annual minutes for the fund

# Partnerships & Trusts
![Two people shaking hands across a desk](partnership-trust)
The right trust, compiled properly, protects business and family assets, helps manage income and lets you plan for the future. We advise on minimising tax and guarding the wealth you have built.
## Included services
- Formal partnership agreements and trust deeds
- Profit and loss, and distribution statements
- GST and PAYG for the partnership or trust
- Income tax for partners and trustees

# Financial Planning
![Woman writing notes at a desk with a laptop](financial-planning)
We work with you to set goals, then build a strategic and comprehensive plan to reach them.
You will understand your finance and insurance better, and gain access to industry professionals experienced in each area.
## Areas covered
- Wealth management
- Superannuation
- Investment strategy
- Insurance
`),
    processTitle: 'From paperwork to lodgement',
    process: pairs(`
Appointment
We meet at a time that suits you, including weekends and after hours.

Records
We collect your income, expense and investment records and tell you what is missing.

Preparation
We prepare your reports and return, and check every deduction you are entitled to claim.

Planning
We explain your result and plan ahead, so next year holds no surprises.
`),
    faqs: pairs(`
What should I bring to my tax appointment?
Bring your income statements, bank interest and dividend summaries, receipts for work-related expenses, and records for any investment property, shares or foreign income. If you run a business, bring your sales, expense and BAS records too. If you are not sure about something, bring it and we will tell you whether it matters.

Do sole traders need a separate tax return?
No. As a sole trader you report business income in your own individual return, using your own Tax File Number. You pay tax on your combined personal and business income, often through PAYG instalments during the year.

Can you prepare accounts for a trust or partnership?
Yes. We prepare profit and loss statements and distribution statements based on your agreement or deed, and advise on GST, PAYG and income tax for the partners or trustees. We can also help draft the partnership agreement or trust deed.

Does my SMSF have to be audited?
Yes, every year, even if there were no contributions or payments. You must appoint an approved SMSF auditor at least 45 days before the annual return is due. We can arrange the auditor and answer their questions for you.
`),
  },
  {
    slug: 'gst-bas',
    group: 'tax',
    name: 'GST Advice & BAS',
    title: 'GST Advice & BAS Preparation in Melbourne',
    description: 'Help with GST registration, calculating what you owe and preparing your BAS on time. Clear GST advice for Melbourne businesses of every size.',
    short: 'GST is a broad-based, value-added tax on most goods and services consumed in Australia. We help you register, calculate and report it correctly.',
    thumb: 'desk',
    hero: 'skyscraper',
    topText: 'Clear advice on GST registration, calculation and payment, and the preparation of your BAS.',
    lead: 'Know what you owe, when it is due, and what you can claim back.',
    introTitle: 'GST obligations, understood and met',
    intro: [
      'GST is one of the most significant tax issues a business faces when it enters a new market, changes structure, or buys another business.',
      'Our GST team gives practical, commercial advice to organisations of every shape and size, including while a transaction is still being structured.',
    ],
    benefits: 'For start-ups registering for the first time, and established businesses that want every BAS accurate, on time and properly documented.',
    blocks: sections(`
# GST Advice
![Blue folder, calculator and paper on a white desk](desk)
GST is charged to the end user of a good or service and collected by the supplier, which means your business has obligations it must understand and comply with.
Whether you are a start-up or an established business, we give clear and concise advice on where you stand.
## Included services
- GST registration and obligations
- Calculating the GST you owe
- Timing of payments and refunds
- Interpretation, classification and valuation
- GST compliance method and software

# BAS Preparation
![Two people checking charts and a printed report](bas)
The Business Activity Statement (BAS) is how a business reports its GST to the Australian Taxation Office (ATO). It has to be accurate and on time, because it affects the amount of tax you pay.
## Included services
- Working out the GST payable
- Completing the BAS form
- Supporting documents and calculations
- Checking returns are accurate and up to date
`),
    processTitle: 'How we handle your GST',
    process: pairs(`
Review
We look at what you sell, how you are structured and whether you need to register.

Calculate
We work out the GST payable and the credits you can claim.

Prepare
We complete your BAS along with its supporting documents and calculations.

Stay current
We advise on payment and refund timing, and on changes that affect you.
`),
    faqs: pairs(`
When do I need to register for GST?
You must register within 21 days of your GST turnover reaching $75,000, or $150,000 for a not-for-profit organisation. The test covers the past 12 months and the next 12. You can also register voluntarily if your turnover is lower.

When is my quarterly BAS due?
The standard dates are 28 October, 28 February, 28 April and 28 July. Businesses that lodge online may be eligible for an extra two weeks. A monthly BAS is due on the 21st of the following month.

What records do I need for a BAS?
You need your sales records, tax invoices for the purchases you are claiming, wages and withholding records if you have staff, and your bank statements. We check them, prepare the calculations, and keep the supporting documents in order.

Can you help if my BAS is overdue?
Contact us as soon as you can. We can bring your records up to date, prepare the outstanding statements, and explain what you owe and when.
`),
  },
  {
    slug: 'tax-compliance-forensic-accounting',
    group: 'tax',
    name: 'Tax Compliance & Forensic Accounting',
    title: 'Tax Compliance & Forensic Accounting Melbourne',
    description: 'Keep your business on the right side of changing tax laws, and find out what went wrong when the records do not add up. Talk to our Melbourne team.',
    short: 'Tax law compliance begins with the proper filing of every return. Forensic accounting finds and explains what does not add up.',
    thumb: 'tax-compliance',
    hero: 'tall-tower',
    topText: 'Meet changing tax laws with confidence, and get to the bottom of discrepancies in your records.',
    lead: 'Accurate filings, complete records, and a clear explanation when the numbers do not agree.',
    introTitle: 'Keep up with tax law as it changes',
    intro: [
      'Tax teams must balance growing complexity with constant changes to Australian and global tax law.',
      'Whether you are moving to digital tools, simplifying a structure to reduce cost, or preparing for a major deal, we have the skills and resources to help.',
    ],
    benefits: 'For businesses that want certainty about their tax position, and for owners who suspect something in their financial records is not right.',
    blocks: sections(`
# Tax Law Compliance
![Man in a suit working through figures with a calculator](tax-compliance)
Compliance starts with accurate and timely returns for every tax that applies to you, and with meeting local, state and federal filing requirements.
It also depends on your records. Every transaction needs to be documented and correctly reported.
## Records we help you keep in order
- Income, payroll and property tax returns
- General ledgers
- Bank statements
- Transaction documents

# Forensic Accounting
![Magnifying glass resting on a printed financial chart](forensic)
Forensic accounting analyses financial records and documents to identify discrepancies, and to uncover potential fraud or financial mismanagement.
It helps protect your business from legal issues and penalties, and gives you the peace of mind that your records are accurate and up to date.
## Included services
- Analysis of records and documents
- Identifying discrepancies
- Investigating potential fraud
- Checking records against tax law
`),
    processTitle: 'How we examine your position',
    process: pairs(`
Gather
We bring together your ledgers, statements, returns and supporting documents.

Analyse
We test your records against each other and against the relevant law.

Report
We explain what we found in plain language, including any discrepancies.

Correct
We help you fix the issues and keep your records compliant from then on.
`),
    faqs: pairs(`
What is forensic accounting?
Forensic accounting is a detailed examination of financial records to find discrepancies, and to identify possible fraud or financial mismanagement. It goes further than a routine review, because the aim is to explain exactly what happened and support it with evidence.

When would my business need a forensic accountant?
Common reasons include unexplained differences between your records and your bank balance, a dispute between partners, suspected fraud, or doubts about the figures before you buy a business.

What does tax compliance cover?
It covers accurate and timely returns for every tax that applies to you, meeting local, state and federal filing requirements, and keeping the records to support what you report. That includes ledgers, bank statements and transaction documents.

How do you keep us up to date with tax changes?
We follow changes to federal and state tax law, and tell you when one affects you. We then advise on the steps to take, so you can act before a deadline rather than after it.
`),
  },
  {
    slug: 'project-finance',
    group: 'finance',
    name: 'Project Finance & Business Plans',
    title: 'Project Finance & Business Plans in Melbourne',
    description: 'Funding for construction, infrastructure and acquisitions, with the business plan, cash flow forecast and budget that lenders expect to see.',
    short: 'Specialised funding for the construction, development and operation of a project, with the business plan and forecasts to support it.',
    thumb: 'bridge',
    hero: 'melbourne-aerial',
    topText: 'Project finance, business plans, cash flow forecasts and budgets.',
    lead: 'Funding structured around the project itself, backed by a plan that lenders and investors can follow.',
    introTitle: 'Plans that stand up to questions',
    intro: [
      'We support clients through both the structuring and the negotiation of a project financing, and help resolve the problems that come up along the way.',
      'We advise across the full range of participants, including lenders, sponsors, borrowers and equity investors, and in public-private partnerships.',
    ],
    benefits: 'For sponsors, developers, founders and established businesses that need funding, and need the numbers to support the request.',
    blocks: sections(`
# Project Finance
![Concrete bridge under construction over an Australian river at dusk](bridge)
Project finance funds the construction, development and operation of a particular project. It is typically used for capital-intensive work such as infrastructure and energy.
The project is the main source of repayment for the debt and equity behind it, and its assets and cash flow act as the security. That is what makes this form of financing unique.
## What it can fund
- Infrastructure, such as a new bridge
- Energy projects and plants
- Acquiring an existing company
- Buying real estate

# Business Plan
![Presenter explaining a chart to a small team](business-plan)
A business plan describes how a business, usually a new one, will achieve its goals from a marketing, financial and operational viewpoint.
Use it to attract investors and secure funding, then to monitor progress and adjust as the business grows.
## What it includes
- Description of the business and its services
- Market analysis
- Financial projections
- Funding request
- Strategies to reach your goals

# Cash Flow Forecasts & Budgets
![Person working through figures with a laptop and calculator](paperwork)
A forecast estimates the money coming in and going out over a period. A budget plans how that money will be spent.
Together they show how the business will generate and use cash, so you can fix a shortfall before it becomes serious.
## They help you
- Anticipate cash flow needs
- Decide on investments and expenses
- Spot cash flow problems early
- Plan financial commitments
`),
    processTitle: 'From idea to funded project',
    process: pairs(`
Define
We clarify the project, its costs and what it needs to achieve.

Forecast
We model the cash flow and budget over the life of the project.

Structure
We advise on debt, equity and security, and prepare the business plan.

Negotiate
We support you through discussions with lenders and investors.
`),
    faqs: pairs(`
How is project finance secured?
It is typically secured by the project itself, meaning its assets and its cash flow. The project is also the main source of repayment, so lenders pay close attention to the forecast income.

What should a business plan include?
Include a description of the business and its services, a market analysis, financial projections, your funding request, and the strategies you will use to reach your goals. Lenders and investors will usually read the financial projections first.

What is the difference between a forecast and a budget?
A cash flow forecast estimates the money that will come in and go out, and when. A budget is your plan for what to earn and spend. You need both: one sets the target, and the other tells you whether you are on track.

Can you help a new business without a trading history?
Yes. We can build forecasts from market research, industry benchmarks and your known costs, and set out the assumptions clearly so that lenders and investors can follow them.
`),
  },
  {
    slug: 'assurance-corporate-finance',
    group: 'finance',
    name: 'Assurance, Advisory & Corporate Finance',
    title: 'Assurance & Corporate Finance Advice Melbourne',
    description: 'Independent audits and reviews, business advice, capital raising, valuations and debt restructuring for companies and not-for-profits.',
    short: 'Independent assurance, strategic business advice, and corporate finance solutions that help you maximise your business potential.',
    thumb: 'advisory',
    hero: 'facade',
    topText: 'Independent review, strategic advice and corporate finance for public, private and not-for-profit organisations.',
    lead: 'An objective view of your finances, and experienced advice on what to do next.',
    introTitle: 'We understand first, then advise',
    intro: [
      'Our advisers have years of practice. We start by understanding your needs, and shape the solution to fit.',
      'We work to a quality management standard prepared for Redac, which applies to both technical quality and financial management.',
    ],
    benefits: 'For companies and not-for-profit organisations that need credible financial statements, and for owners raising capital, restructuring or considering a sale.',
    blocks: sections(`
# Assurance
![Overhead view of a team meeting around a large table](assurance)
We provide an independent and objective review of your financial information, to strengthen the credibility of your financial statements.
Our work adheres to generally accepted auditing standards, and is tailored to public, private and not-for-profit organisations.
## Included services
- Auditing of financial statements
- Reviews and compilations
- Internal control reviews
- Forensic accounting
- Agreed-upon procedures
- Compliance testing

# Advisory
![Colleagues discussing work around a shared table](advisory)
Strategic advice and direction that help you make informed decisions, grow, and reach your goals.
## Included services
- Mergers and acquisitions
- Business restructuring
- Capital raising
- Cost reduction strategies
- Business model evaluation
- Strategic planning
- Risk management
- Financial forecasting

# Corporate Finance
![Hands holding a phone over printed market charts](corporate-finance)
We specialise in capital raising, debt restructuring, and merger and acquisition transactions, with the expertise to help you secure the best outcome.
## Included services
- Equity and debt offerings
- Debt restructuring
- Private placements
- Mergers and acquisitions
- Leveraged buyouts
- Strategic financial planning
- Valuations
`),
    processTitle: 'How an engagement works',
    process: pairs(`
Understand
We learn about your organisation, your goals and the decision in front of you.

Review
We examine your financial information independently and objectively.

Recommend
We set out the options and our advice clearly.

Support
We stay with you through the transaction or the change that follows.
`),
    faqs: pairs(`
What is the difference between an audit, a review and a compilation?
An audit gives the highest level of assurance, because the auditor tests the figures and gathers evidence. A review gives limited assurance, based mainly on enquiry and analysis. A compilation presents your figures as financial statements without giving assurance on them.

Do you work with not-for-profit organisations?
Yes. We carry out audits and reviews of financial statements for not-for-profit organisations, as well as for public and private companies. We tailor the work to your size and to what your members, funders or regulator require.

Can you value my business?
Yes. Valuations are part of our corporate finance service. They are often needed for a sale, a merger, a new investor, a partnership dispute, or estate and succession planning.

How can you help us raise capital?
We advise on equity and debt offerings and private placements, prepare the financial information that investors expect, and help you compare the cost and the control that come with each option.
`),
  },
  {
    slug: 'corporate-administration',
    group: 'company',
    name: 'Corporate Administration & Liquidation',
    title: 'Corporate Administration & Liquidation Help',
    description: 'Company records, ASIC filings, minutes and resolutions kept in order, with practical support if your company needs to be wound up in Australia.',
    short: 'Keep company records, filings and governance in order, and manage an orderly close when a company reaches its end.',
    thumb: 'corporate-admin',
    hero: 'skyscraper',
    topText: 'Corporate records, governance and ASIC filings, through to an orderly liquidation.',
    lead: 'The maintenance and filing of company records is the backbone of good governance. We take care of it.',
    introTitle: 'Good governance, well kept',
    intro: [
      'Effective administration takes experience and an understanding of the regulations that companies work under.',
      'We have guided the boards and management of newly ASX-listed entities as they adjusted to a tighter reporting and regulatory environment.',
    ],
    benefits: 'For directors, boards and foreign-owned companies that need dependable administration, and for owners closing a company properly.',
    blocks: sections(`
# Corporate Administration
![Adviser and client going through paperwork](corporate-admin)
Administering a company means filing its annual returns and reports, maintaining its records, and following sound governance principles.
We help you meet those responsibilities, respect shareholder rights, and keep financial statements accurate and up to date.
## Included services
- Local company incorporation and deregistration
- Foreign company registration and support
- Business registration
- Setting up a bank account
- Support from an ASIC registered agent
- ASIC returns and regular filings
- Minutes and directors’ resolutions

# Liquidation
![Empty boardroom overlooking the Melbourne skyline at dusk](office)
Liquidation dissolves a company and distributes its assets. Shareholders can choose it voluntarily, or a court can order it because of insolvency or another legal reason.
A liquidator is appointed to sell the assets and distribute the proceeds to creditors and shareholders. The process can be complex and may need court approval, so seek qualified legal advice before you begin.
## The steps involved
- Appointment of a liquidator
- Notice to creditors and shareholders
- Investigation of assets and liabilities
- Sale of assets
- Payment of creditors and shareholders
- Final tax returns and documents
- Dissolution of the company
`),
    processTitle: 'How we support your company',
    process: pairs(`
Check
We review your records, registers and filing history.

Organise
We bring minutes, resolutions and statements up to date.

File
We prepare your ASIC returns and annual reports, and keep to the deadlines.

Liaise
We act as the contact between the company, its shareholders and its creditors.
`),
    faqs: pairs(`
What is an ASIC annual review?
Each year ASIC issues a statement showing the details it holds about your company, together with an invoice for the review fee. You need to check the officeholders, addresses and share details, correct anything that has changed, and pay on time. We can do this for you.

What company records do we have to keep?
Keep minutes of meetings and resolutions, registers of members and officeholders, and financial records that explain the company’s transactions and position. We review what you have and bring it up to date.

Who can act as a liquidator?
For an insolvent company, only a registered liquidator can be appointed, and they must be independent. We can help you prepare the company’s records and final tax returns, and explain what to expect at each stage.

What is the difference between deregistration and liquidation?
Deregistration removes a company that has stopped trading and has no outstanding debts. Liquidation is a formal process in which a liquidator sells the assets and pays creditors before the company is closed. Which one applies depends on what the company owes and owns.
`),
  },
  {
    slug: 'company-registration',
    group: 'company',
    name: 'Company Registration & ASIC Services',
    title: 'Company Registration & ASIC Services Melbourne',
    description: 'Register your company with ASIC without the confusion. We handle the paperwork, explain director IDs, and help overseas businesses set up here.',
    short: 'We guide you through creating a company and registering it with the Australian Securities and Investments Commission.',
    thumb: 'company-registration',
    hero: 'melbourne-aerial',
    topText: 'Register your company with ASIC, without the confusion and with the paperwork done properly.',
    lead: 'We guide you through the requirements and bring clarity to what can be a drawn-out process.',
    introTitle: 'Start your company the right way',
    intro: [
      'Our team has years of experience helping businesses set up in Australia, from large listed companies to smaller firms opening a regional sales or administrative office.',
      'We manage everything professionally, so you save time and energy for the business itself.',
    ],
    benefits: 'For founders starting their first company, sole traders ready to incorporate, and international businesses establishing a presence in Australia.',
    blocks: sections(`
# Company Registration
![Papers being handed across a table](company-registration)
Registration creates a new business entity. It involves completing the paperwork, paying the required fees and making sure the company complies with the law.
It gives your business legal recognition as a separate entity, and helps protect the personal assets of directors and shareholders from claims made against the company.
## What is involved
- Completing the paperwork
- Paying the required fees
- Checking legal compliance
- Registering with ASIC

# ASIC Services
![Woman working through a stack of company files](asic)
We streamline your dealings with the Australian Securities and Investments Commission, and help you avoid costly mistakes.
You can be sure that your business is properly registered and compliant, now and as your obligations change.
## Included services
- Guidance on registration requirements
- Help with forms and fees
- Compliance with laws and regulations
- Ongoing compliance advice
`),
    processTitle: 'Registering with us',
    process: pairs(`
Discuss
We talk through your plans and whether a company is the right structure.

Prepare
We complete the paperwork and confirm the fees with you.

Register
We lodge the registration with ASIC.

Maintain
We help you stay on top of your legal obligations each year.
`),
    faqs: pairs(`
What do I need to register a company?
You need a director ID for each director, the personal details of every officeholder, a registered office, a principal place of business, and your share structure. You can choose a company name, or use the Australian Company Number (ACN) as the name.

What is a director ID?
It is a unique number that a director keeps for life. You must apply for it yourself, through the Australian Business Registry Services, before you are appointed as a director.

Should I be a sole trader or a company?
A sole trader structure is simple and low in cost, but you are personally responsible for the business’s debts. A company is a separate legal entity that gives more protection, with more cost and reporting. We compare the tax, cost and risk for your situation before you decide.

Can an overseas business register in Australia?
Yes. An overseas business can register as a foreign company or set up an Australian company. We help with the registration, ASIC filings and a bank account, for large listed groups as well as smaller firms opening a regional office.
`),
  },
];

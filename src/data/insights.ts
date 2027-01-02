import { sections } from './text';

export const categories = ['Tax', 'Finance', 'Companies'];

/* Shown on each guide and in its structured data. Change it when the guides are revised. */
export const updated = '2027-01-01';

export const insights = [
  {
    slug: 'how-gst-and-your-bas-work',
    category: 'Tax',
    service: 'gst-bas',
    title: 'How GST and your BAS work together',
    description: 'When to register for GST, how the tax is calculated, and the due dates for lodging your BAS in Australia, explained in plain language.',
    lead: 'GST is charged to your customers, but your business collects it, reports it and pays it. Here is how the pieces fit together.',
    image: 'desk',
    alt: 'Blue folder, calculator and blank papers on a white desk',
    sections: sections(`
# What is GST?
GST (Goods and Services Tax) is a broad-based tax of 10% on most goods and services sold or consumed in Australia. The end customer pays it as part of the price. The supplier collects it and passes it on to the Australian Taxation Office (ATO).
Your business can usually claim back the GST included in the price of things it buys to run the business. These claims are called GST credits. What you pay the ATO is the GST you collected, less the credits you can claim.

# When do you have to register for GST?
You must register when your GST turnover reaches $75,000 or more. For not-for-profit organisations, the threshold is $150,000. You have 21 days to register once you go over it.
The ATO looks at turnover in two ways, and reaching the threshold on either one counts:
- Current turnover: this month plus the previous 11 months
- Projected turnover: this month plus the next 11 months
You can also register voluntarily below the threshold. That lets you claim GST credits, but it also means you must report regularly.

# What does the BAS do?
The Business Activity Statement (BAS) is the form you use to report GST to the ATO. Depending on your business, it also covers Pay As You Go (PAYG) instalments and the tax you withhold from wages.
It has to be accurate and on time, because it determines how much you pay or get back.

# When is your BAS due?
Most small businesses report every quarter. The standard due dates are:
- July to September: 28 October
- October to December: 28 February
- January to March: 28 April
- April to June: 28 July
If you report monthly, your BAS is due on the 21st of the following month. Businesses that lodge online may be eligible for an extra two weeks on a quarterly BAS.

# How do you avoid common mistakes?
- Keep a valid tax invoice for every credit you claim
- Set aside the GST you collect, because it is not your income
- Separate private and business use before you claim
- Check for GST-free and input-taxed sales, which are treated differently
- Get advice early on GST in a merger, a restructure or an overseas venture

# How can an accountant help?
We can tell you whether you need to register, work out the GST payable, complete the BAS and prepare its supporting documents. We also advise on the timing of payments and refunds, so your cash flow is not caught short.
`),
    sources: [
      { label: 'ATO: Registering for GST', href: 'https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/registering-for-gst' },
      { label: 'ATO: Due dates for lodging and paying your BAS', href: 'https://www.ato.gov.au/businesses-and-organisations/preparing-lodging-and-paying/business-activity-statements-bas/due-dates-for-lodging-and-paying-your-bas' },
    ],
  },
  {
    slug: 'what-project-finance-is',
    category: 'Finance',
    service: 'project-finance',
    title: 'What project finance is, and when it fits',
    description: 'How project finance works, when to use it instead of a business loan, and what lenders expect to see in your plan and cash flow forecast.',
    lead: 'In project finance, the project itself repays the money borrowed to build it. That changes how the funding is arranged.',
    image: 'bridge',
    alt: 'Road bridge under construction over a river at dusk',
    sections: sections(`
# What is project finance?
Project finance provides funding for the construction, development and operation of one particular project. The project is the main source of repayment for the debt and equity used to finance it.
Loans and investments are typically secured by the project’s own assets and cash flow. The project acts as both the collateral and the source of repayment.

# How is it different from a business loan?
With an ordinary business loan, the lender looks at the strength of your whole business: its history, its assets and its profits. With project finance, the lender looks mainly at the project and the income it is expected to produce.
That can suit a project that is large compared with the business behind it. It also means the forecasts face much closer scrutiny.

# When is project finance used?
- Large infrastructure, such as a new bridge
- Energy projects, such as a new plant
- Acquiring existing assets, such as a company or real estate
- Public-private partnerships

# Who is involved?
Several parties usually share the risk and the return:
- Sponsors, who develop the project and contribute equity
- Lenders, who provide the debt
- Equity investors, who take a share of the result
- Advisers, who structure and help negotiate the deal

# What do you need to prepare?
Lenders and investors will want a business plan with a market analysis, financial projections and a clear funding request.
They will look closely at the cash flow forecast, because that cash flow is what repays them. Test it against delays, higher costs and lower income, and be ready to explain what happens in each case.

# Where do projects run into trouble?
Problems often come up in two phases: when the financing is being structured, and when its terms are being negotiated. Getting advice before you approach lenders gives you time to fix weak points in the numbers, and helps you understand the terms you are offered.
`),
    sources: [
      { label: 'business.gov.au: Apply for a business loan', href: 'https://business.gov.au/finance/funding/apply-for-a-business-loan' },
    ],
  },
  {
    slug: 'registering-a-company-with-asic',
    category: 'Companies',
    service: 'company-registration',
    title: 'Registering a company with ASIC',
    description: 'What you need to register a company in Australia, from director IDs and a registered office to your ACN, and the duties that follow.',
    lead: 'Registration turns an idea into a separate legal entity. This is what the process involves, and what comes after it.',
    image: 'asic',
    alt: 'Woman working through a stack of company files',
    sections: sections(`
# What does registration give you?
A registered company is legally recognised as a separate entity from the people who own it. It can enter contracts, own property and owe money in its own name.
That separation helps protect the personal assets of directors and shareholders from legal claims made against the company. It does not remove a director’s legal duties.

# What do you need before you register?
- A director ID for every director, obtained before they are appointed
- The name, home address, and date and place of birth of each officeholder
- A registered office address and a principal place of business
- The state or territory of registration
- A share structure and the details of each shareholder
- A company name, if you want one, that is available to use
If you do not choose a name, your Australian Company Number (ACN) becomes the company’s name.

# What happens when you register?
Once the application is accepted and the fee is paid, the company appears on the companies register. The Australian Securities and Investments Commission (ASIC) issues the ACN and a certificate of registration.
ASIC also sends a corporate key to the registered office. You need it to manage the company’s details online, so keep it safe.

# What are the common mistakes?
- Giving an incorrect registered office or business address
- Not checking whether the proposed name is available
- Leaving the director ID until the last minute
- Choosing a company when another structure would suit you better

# What must you do each year?
ASIC sends an annual statement showing the details it holds, together with an invoice for the review fee. Check the names, addresses and share details, and correct anything that has changed.
You must also display the company name wherever it does business and is open to the public, keep proper records, and lodge tax returns.
From 1 July 2027, companies will also need to give their directors’ IDs to ASIC through its reporting processes.

# Is a company right for you?
A company suits many growing businesses, but it costs more to run than operating as a sole trader and carries more obligations. Before you register, compare the tax, the cost and the level of protection. We can talk through the options with you.
`),
    sources: [
      { label: 'ASIC: Register a company', href: 'https://www.asic.gov.au/for-business-and-companies/companies/register-a-company' },
      { label: 'ASIC: Director identification numbers', href: 'https://www.asic.gov.au/for-business-and-companies/companies/company-officeholder-rules-and-changes/director-identification-numbers-director-ids' },
    ],
  },
  {
    slug: 'cash-flow-forecasts-and-budgets',
    category: 'Finance',
    service: 'project-finance',
    title: 'Cash flow forecast or budget: why you need both',
    description: 'The difference between a cash flow forecast and a budget, how to build each one, and how they help you find a shortfall before it hurts.',
    lead: 'One estimates what will happen to your cash. The other decides what you will do with it.',
    image: 'paperwork',
    alt: 'Person working through figures with a laptop and calculator',
    sections: sections(`
# What is the difference?
A cash flow forecast estimates how much money will come into and go out of the business over a period, and when.
A budget is a plan for what you want to earn and spend in that time. The budget sets the target, and the forecast tells you whether you are likely to meet it.

# Why does timing matter?
A profitable business can still run out of cash. If customers pay after 60 days and your suppliers want payment in 14, the gap has to be covered from somewhere. A forecast shows you that gap in advance.

# How do you build a cash flow forecast?
- Start with your opening bank balance
- Estimate the money coming in, including sales, customer payments and grants
- List the money going out, such as wages, rent, stock, GST and loan repayments
- Put each amount in the month it will actually be paid
- Work out the closing balance and carry it into the next month
If you are just starting out, use market research or industry benchmarks for typical income and costs.

# What should your budget cover?
Set out the income you expect, your fixed costs, the costs that rise with sales, and one-off purchases. Then compare it with your real results each month. The differences tell you where to look.

# What can you do with the results?
- Plan large purchases for months when you can afford them
- Set money aside for your BAS and income tax
- Follow up overdue invoices before the gap becomes serious
- Show lenders and investors how the business uses cash

# How often should you update them?
Review the forecast at least once a month, and whenever something important changes, such as a new contract or a lost customer. Both documents also belong in your business plan, because they show how the business will generate and use cash to reach its goals.
`),
    sources: [
      { label: 'business.gov.au: Set up a cash flow statement', href: 'https://business.gov.au/finance/cash-flow/set-up-a-cash-flow-statement' },
      { label: 'business.gov.au: Create a budget', href: 'https://business.gov.au/finance/financial-tools-and-templates/create-a-budget' },
    ],
  },
  {
    slug: 'running-a-self-managed-super-fund',
    category: 'Tax',
    service: 'financial-reports-tax-returns',
    title: 'What running an SMSF involves',
    description: 'The yearly duties of an SMSF trustee in Australia: accounts, the independent audit, the annual return, and how long to keep each record.',
    lead: 'A Self-Managed Super Fund gives you control over how your super is invested. It also makes you responsible for its compliance.',
    image: 'smsf',
    alt: 'Adviser sitting with two clients',
    sections: sections(`
# What is an SMSF?
A Self-Managed Super Fund (SMSF) is a private superannuation fund that you run yourself. Its members are usually also its trustees, or directors of a company that acts as trustee. That means you make the decisions, and you are responsible for meeting the super and tax laws.

# What must happen every year?
- Prepare the trial balance, financial statements and member statements
- Value the fund’s assets and keep evidence to support the values
- Have the fund audited by an approved SMSF auditor
- Lodge the SMSF annual return and pay any tax and levy due
- Record the trustees’ decisions in minutes

# How does the audit work?
You must appoint an approved SMSF auditor at least 45 days before your annual return is due. The auditor must be registered with ASIC and will have an SMSF auditor number, which goes on the return.
An audit is needed every year, even if there were no contributions or payments. It has to be finished before you lodge.

# What if the annual return is late?
The fund must lodge a return even if it has no tax to pay. If the return is more than two weeks overdue, the fund may not be able to receive contributions or rollovers until it is lodged.

# How long do you keep records?
Some records have to be kept for longer than others:
- At least 5 years: accounting records, annual statements, and annual returns with their supporting evidence
- At least 10 years: minutes of trustee meetings and decisions, the investment strategy and its reviews, and changes of members and trustees
Minute every investment decision, including why the investment was chosen and whether all trustees agreed.

# How can an accountant help?
We can prepare the fund’s statements, maintain the capital gains tax register and investment reports, arrange the auditor and answer their questions, and help prepare the annual lodgement. This matters most when a fund holds complex investments or trades shares often. Your investment decisions remain yours.
`),
    sources: [
      { label: 'ATO: Your SMSF auditor', href: 'https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/self-managed-super-funds-smsf/smsf-administration-and-reporting/your-smsf-auditor' },
      { label: 'ATO: SMSF record-keeping requirements', href: 'https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/self-managed-super-funds-smsf/smsf-administration-and-reporting/smsf-record-keeping-requirements' },
    ],
  },
  {
    slug: 'how-a-company-liquidation-works',
    category: 'Companies',
    service: 'corporate-administration',
    title: 'How a company liquidation works',
    description: 'The types of company liquidation in Australia, the steps a liquidator follows, and the alternatives to consider while you still have time.',
    lead: 'Liquidation ends a company and distributes what it owns. Knowing the order of events makes a difficult time clearer.',
    image: 'office',
    alt: 'Empty meeting room with a city view at dusk',
    sections: sections(`
# What is liquidation?
Liquidation, also called winding up, is the process of closing a company, selling its assets, and distributing the proceeds to creditors and then shareholders. At the end, the company is deregistered and no longer exists.

# What are the types of liquidation?
- Members’ voluntary winding up: for a solvent company that can pay its debts in full
- Creditors’ voluntary liquidation: for an insolvent company whose shareholders resolve to wind it up
- Court liquidation: where a court orders the winding up
Some smaller insolvent companies can use a simplified liquidation. Among other conditions, the company’s liabilities must not exceed $1 million.

# What are the usual steps?
- A liquidator is appointed
- Creditors and shareholders are notified
- Assets and liabilities are investigated
- Assets are sold
- Creditors are paid, then shareholders if anything is left
- Final tax returns and documents are filed
- The company is dissolved

# Who can be the liquidator?
For an insolvent company, only a registered liquidator can be appointed. The liquidator is independent, takes control of the company, and investigates its affairs.

# Are there alternatives?
Sometimes. Voluntary administration gives a company time to find a way to save itself or its business. At the end of it, creditors may return the company to its directors, agree to a deed of company arrangement, or put it into liquidation.
The earlier you ask for help, the more options you are likely to have.

# What should you do first?
Bring your financial records up to date, list what the company owes and owns, and seek qualified legal and insolvency advice. The process can be complex and time-consuming. We can help you get the records and final tax returns in order, and explain where the company stands.
`),
    sources: [
      { label: 'ASIC: Liquidation, a guide for creditors', href: 'https://www.asic.gov.au/regulatory-resources/insolvency/insolvency-for-creditors/liquidation-a-guide-for-creditors' },
      { label: 'ASIC: Simplified liquidation', href: 'https://www.asic.gov.au/regulatory-resources/insolvency/insolvency-for-directors/faqs-simplified-liquidation' },
    ],
  },
];

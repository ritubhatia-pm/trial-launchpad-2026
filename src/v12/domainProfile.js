/**
 * Prototype personalization from a website URL. Heuristic only —
 * not real crawl data. Default demo: Swift Finance (fintech / construction lending).
 */

import websiteSnapshot from '../assets/swift-finance-website.jpg';
import swiftLogo from '../assets/swift-finance-logo.svg';
import joesCover from '../assets/joes-coffee-cover.png';
import joesLogo from '../assets/joes-coffee-logo.png';
import forgeLogo from '../assets/forge-athletics-logo.svg';
import forgeSnapshot from '../assets/forge-athletics-website.jpg';

const SWIFT_HOST = /swiftfinance/i;
const FORGE_HOST = /forgeathletics/i;

/** Heuristic: crawl would tag these hosts as retail. Fintech defaults stay out. */
export function isRetailIndustry(host = '', brand = '') {
  const hay = `${host} ${brand}`.toLowerCase();
  if (!hay.trim()) return false;
  if (SWIFT_HOST.test(hay)) return false;
  if (/finance|fintech|lending|loan|bank|insur|saas|software|b2b/i.test(hay)
    && !/shop|store|retail|coffee|cafe|fashion|wear|apparel|athletics|commerce/i.test(hay)) {
    return false;
  }
  return /retail|shop|store|wear|fashion|coffee|cafe|athletics|apparel|commerce|e-?commerce|boutique|merch|marketplace/i.test(
    hay,
  );
}

export const RETAIL_DEMO_URL = 'forgeathletics.com';

function titleCase(words) {
  return words
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function parseWebsiteHost(raw = '') {
  const trimmed = String(raw).trim();
  if (!trimmed) return 'example.com';
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    return new URL(withProtocol).hostname.replace(/^www\./i, '');
  } catch {
    return trimmed
      .replace(/^https?:\/\//i, '')
      .replace(/^www\./i, '')
      .split('/')[0] || 'example.com';
  }
}

export function brandNameFromHost(host) {
  const root = host.split('.')[0] || 'your business';
  if (SWIFT_HOST.test(root) || SWIFT_HOST.test(host)) return 'Swift Finance';
  const spaced = root.replace(/[-_]+/g, ' ');
  if (/coffee/i.test(spaced) && !/\s/.test(spaced)) {
    const before = spaced.replace(/coffee/i, '');
    if (before.toLowerCase().endsWith('s')) {
      return `${titleCase(before.slice(0, -1))}'s Coffee`;
    }
    return `${titleCase(before)} Coffee`;
  }
  return titleCase(spaced);
}

export function userNameFromBrand(brand) {
  const possessive = brand.match(/^(.+?)(?:'s|’s)\b/);
  if (possessive) return possessive[1];
  const first = brand.split(/\s+/)[0];
  if (first && first.length > 1 && first.toLowerCase() !== 'the') return first;
  return 'there';
}

/** ~30s crawl → setup → populate narrative for the generating screen. */
const SETUP_PHASES = [
  {
    short: 'Crawl',
    activity: 'Opening your website',
    detail: 'Web crawler is reading your public pages',
    done: 'Site opened',
    phase: 'crawl',
    ms: 9000,
  },
  {
    short: 'Enrich',
    activity: 'Gathering company details',
    detail: 'Matching industry, location, and team size',
    done: 'Company details found',
    phase: 'enrich',
    ms: 7000,
  },
  {
    short: 'Build',
    activity: 'Setting up knowledge, tickets, and your AI agent',
    detail: 'Drafting help articles, a first ticket view, and agent answers',
    done: 'Workspace pieces ready',
    phase: 'build',
    ms: 9000,
  },
  {
    short: 'Profile',
    activity: 'Writing what we know about your business',
    detail: 'Preparing an editable profile for your Trial',
    done: 'Profile ready',
    phase: 'profile',
    ms: 5000,
  },
];

/**
 * Retail path — same gathering screen, industry setup copy (channels / views / skills).
 * Nested skills reveal during the Skills beat.
 */
export const RETAIL_SETUP_PHASES = [
  {
    short: 'Crawl',
    activity: 'Opening your website',
    detail: 'Web crawler is reading your public pages',
    done: 'Site opened',
    phase: 'crawl',
    ms: 6000,
  },
  {
    short: 'Channels',
    activity: 'Setting up support channels for your customers',
    detail: 'Matching industry, location, and team size',
    done: 'Support channels ready',
    phase: 'enrich',
    ms: 7000,
  },
  {
    short: 'Views',
    activity: 'Creating views and ticket fields related to your business',
    detail: 'Shaping ticket views and fields for retail',
    done: 'Views and fields ready',
    phase: 'build',
    ms: 7000,
  },
  {
    short: 'Skills',
    activity: 'Creating starter retail skills to automate 35% of your contacts',
    detail: 'Shopping assistant · “Where is my order” · Returns, refunds, and exchanges',
    done: 'Retail skills ready',
    phase: 'skills',
    ms: 8000,
    nestSkills: true,
  },
];

export const RETAIL_SKILLS = [
  'Shopping assistant',
  '\u201cWhere is my order\u201d',
  'Returns, refunds, and exchanges',
];

const SWIFT_BRAND_THEME = {
  /* Figma 3701:7717 Brand wash — #4d42cc */
  accent: '#4d42cc',
  accentSoft: '#EEF2FF',
  accentMute: 'rgba(77, 66, 204, 0.12)',
  glow: 'rgba(79, 70, 229, 0.14)',
  glowAccent: 'rgba(99, 102, 241, 0.12)',
  latte: '#F5F3FF',
  caramel: '#6366F1',
  chrome: '#E8E6F8',
  chromeBorder: 'rgba(99, 102, 241, 0.22)',
  useAssets: true,
  logo: swiftLogo,
  cover: websiteSnapshot,
  logoScale: 1,
  coverZoom: 'center top',
};

const COFFEE_BRAND_THEME = {
  accent: '#4a2f24',
  accentSoft: '#f3ebe4',
  accentMute: 'rgba(74, 47, 36, 0.12)',
  glow: 'rgba(74, 47, 36, 0.14)',
  glowAccent: 'rgba(139, 90, 60, 0.12)',
  latte: '#f7f1eb',
  caramel: '#9a6b4a',
  chrome: '#ebe4dc',
  chromeBorder: 'rgba(154, 107, 74, 0.22)',
  useAssets: true,
  logo: joesLogo,
  cover: joesCover,
  logoScale: 1.58,
  coverZoom: '50% 18%',
};

/**
 * What the Launchpad modals show for each demo brand: drafted articles, the
 * sample ticket with its copilot reply, and the forwarding address.
 */
const SWIFT_LAUNCHPAD = {
  supportEmail: 'support@swiftfinance.zendesk.com',
  agentSub: 'The more knowledge, the more it can answer.',
  articles: [
    {
      id: 'a1',
      title: 'How do I submit a draw request?',
      body: `Submitting a draw request

Draw requests move a loan from construction progress to funding. You can submit one from the loan page in Swift Finance.

Steps
• Open the loan and select "New draw request".
• Add the amount for each budget line and attach invoices or lien waivers.
• Submit. Your lender is notified and an inspection is requested automatically.

Good to know
• You can save a draft and finish it later.
• You'll get an email at each step: inspection, review, and approval.`,
      published: false,
    },
    {
      id: 'a2',
      title: 'How are site inspections scheduled?',
      body: `Site inspections

Every draw request needs a site inspection before your lender can approve it.

How it works
• Swift Finance requests an inspection as soon as you submit a draw.
• The inspector contacts the site contact on the loan to pick a time.
• Most inspections happen within 2–3 business days.

After the visit
• The inspection report is uploaded to the draw.
• You can see the status any time under Inspections.`,
      published: false,
    },
    {
      id: 'a3',
      title: 'How long does draw approval take?',
      body: `Draw approval times

Once the inspection report is in, your lender reviews the draw.

Typical timing
• Lender review: within 1 business day of the inspection report
• Funds released: usually the same day the draw is approved

If a draw is taking longer
• Check the draw for requested documents.
• Contact support with the loan and draw number and we'll follow up with your lender.`,
      published: false,
    },
    {
      id: 'a4',
      title: 'How do I add a borrower to a loan?',
      body: `Adding a borrower

Lenders and loan admins can add borrowers and developers to a loan.

Steps
• Open the loan and go to People.
• Select "Add borrower" and enter their name and email.
• Choose what they can do: view only, submit draws, or manage documents.

The borrower gets an invite email and can sign in right away.`,
      published: false,
    },
    {
      id: 'a5',
      title: 'What documents do I need for a draw?',
      body: `Draw documents

Lenders usually ask for the same few documents with every draw.

Common documents
• Contractor invoices for the work completed
• Conditional lien waivers from your contractors
• Updated budget, if any line items changed

Your lender may ask for more. Any requested documents show on the draw.`,
      published: false,
    },
    {
      id: 'a6',
      title: 'How do I contact Swift Finance support?',
      body: `Contacting support

There are a few ways to reach the Swift Finance team.

Options
• Chat with us from any page in Swift Finance
• Email support@swiftfinance.io

Response times
• Chat: typically within a few minutes during business hours
• Email: within one business day`,
      published: true,
    },
  ],
  ticket: {
    subject: 'Draw #6 still pending inspection',
    customer: 'Dana Ruiz · Riverside Residences',
    customerName: 'Dana Ruiz',
    channel: 'Via email',
    timestamp: 'Nov 04 02:41',
    tags: ['swiftfinance_io', 'zendesk_accelerated_setup'],
    extraTagCount: 3,
    message:
      'Hi, we submitted Draw #6 for Riverside Residences on Monday and it still shows as pending inspection. Our framing contractor needs to be paid Friday. Can you tell me where it\u2019s at?',
    draft:
      'Hi Dana, thanks for reaching out. I checked Draw #6 for Riverside Residences. The site inspection is booked for Wednesday morning, and once the inspector uploads the report, your lender can approve the $1,200,000 draw. Most approvals are released within one business day of the report, so Friday is on track. I\u2019ll update you as soon as the inspection is in.\n\nThanks,\nSwift Finance Support',
  },
};

const FORGE_LAUNCHPAD = {
  supportEmail: 'support@forgeathletics.zendesk.com',
  agentSub: 'The more knowledge, the more it can answer.',
  articles: [
    {
      id: 'a1',
      title: 'Where is my order?',
      body: `Tracking your order

Once your order ships, you'll get an email with a tracking link.

Steps
• Open your shipping confirmation email and select "Track order".
• Or go to Track Order on forgeathletics.com and enter your order number.
• Tracking can take up to 24 hours to update after your order ships.

Need help?
• If tracking hasn't moved in 3 days, contact us and we'll look into it.`,
      published: false,
    },
    {
      id: 'a2',
      title: 'What are your shipping options?',
      body: `Shipping and delivery

Forge Athletics ships across the US. Shipping is free on orders over $100.

Options
• Standard: 3–5 business days
• Express: 2 business days
• Overnight: next business day when ordered before 12:00 pm ET

You'll get a tracking link as soon as your order ships.`,
      published: false,
    },
    {
      id: 'a3',
      title: 'How do I start a return or exchange?',
      body: `Returns and exchanges

Didn't get the fit right? You can return or exchange unworn gear within 30 days of delivery.

How to start
• Go to Returns on forgeathletics.com and enter your order number.
• Choose a refund or an exchange for a different size or color.
• Print the prepaid label and drop off your package.

Refunds go back to your original payment method within 5–7 business days.`,
      published: false,
    },
    {
      id: 'a4',
      title: 'How do I find my size?',
      body: `Finding your size

Our Size Guide has measurements for every product, from the Forge Motion Tee to the Tempo Run Jacket.

Tips
• Measure your chest, waist, and hips, then match them to the chart.
• Between sizes? Size up for training layers, size down for compression.
• Every product page shows how it fits: slim, regular, or relaxed.

Not sure? Exchanges for a new size are free.`,
      published: false,
    },
    {
      id: 'a5',
      title: 'How do I care for my Forge gear?',
      body: `Caring for your gear

Our sweat-wicking, four-way stretch fabrics last longer with a little care.

Washing
• Machine wash cold with like colors.
• Skip fabric softener. It blocks the sweat-wicking finish.
• Hang dry or tumble dry low.

Following these steps keeps the fit and stretch session after session.`,
      published: false,
    },
    {
      id: 'a6',
      title: 'How do I contact Forge Athletics support?',
      body: `Contacting support

There are a few ways to reach the Forge Athletics team.

Options
• Chat with us on forgeathletics.com
• Email support@forgeathletics.com

Response times
• Chat: typically within a few minutes
• Email: within one business day`,
      published: true,
    },
  ],
  ticket: {
    subject: 'Exchange Apex Training Short before race',
    customer: 'Jordan Lee',
    customerName: 'Jordan Lee',
    channel: 'Via email',
    timestamp: 'Nov 04 02:41',
    tags: ['forgeathletics_com', 'zendesk_accelerated_setup'],
    extraTagCount: 3,
    message:
      'Hi, I ordered the Apex Training Short in medium (order #4821) and it\u2019s a little tight. Can I swap it for a large before my race on Saturday?',
    draft:
      'Hi Jordan, thanks for reaching out. Order #4821 is within our 30-day exchange window, so I\u2019ve started an exchange for the Apex Training Short in large. You\u2019ll get a prepaid return label by email, and I\u2019ve upgraded the new pair to express shipping so it arrives before Saturday. Good luck at the race!\n\nThanks,\nForge Athletics Support',
  },
};

function buildSwiftFinanceProfile(host) {
  const brand = 'Swift Finance';
  const userName = 'Christopher';

  const description =
    'Swift Finance provides construction loan management software for real estate developers and lenders. Its platform brings draw requests, inspections, and approvals into one place to speed up funding.';

  return {
    host,
    brand,
    userName,
    description,
    industry: 'Fintech / Construction Lending',
    subIndustry: 'B2B SaaS',
    location: 'United States',
    employees: '51–200',
    tags: [
      'swiftfinance.io',
      'Fintech / Construction Lending',
      'Finance',
      'Financial institutions',
      'B2B SaaS',
    ],
    supportEmail: 'support@swiftfinance.io',
    overviewTitle: `Welcome to ${brand}`,
    overviewBody:
      'Swift Finance helps lenders and developers move draw requests, inspections, and compliance steps forward without spreadsheet chaos.',
    articles: [
      { title: 'How draw requests work', sub: 'Just drafted' },
      { title: 'Lender dashboard overview', sub: 'Just drafted' },
      { title: 'Inspection scheduling FAQ', sub: 'Just drafted' },
      {
        title:
          'Onboarding developers, borrowers, and third-party inspectors for a first draw',
        sub: 'Just drafted',
      },
      { title: 'Compliance checklist for draws', sub: 'Just drafted' },
    ],
    pages: [
      'https://swiftfinance.io',
      'https://swiftfinance.io/draw-requests',
      'https://swiftfinance.io/lenders',
    ],
    setupBeats: SETUP_PHASES,
    ticketSubject: 'Draw #6 still pending inspection',
    ticketReply: 'Thanks for reaching out. I can help with draw requests, inspections, and approvals.',
    ticketFrom: 'Sample · just now',
    agentName: `${brand} AI agent`,
    dockTitle: 'Ask your AI agent questions',
    agentSub: 'Grounded in your knowledge',
    agentGreeting: `Hi there. Questions about draw requests, inspections, or your loans at ${brand}? I can help.`,
    launchpad: SWIFT_LAUNCHPAD,
    intents: [
      'Answer lending workflow questions',
      'Guide users to the right policy',
      'Escalate to a human',
    ],
    sources: [host, 'Help center'],
    suggestedQuestions: [
      'How do I submit a draw request?',
      'What\u2019s the status of my inspection?',
      'How do I add a borrower?',
    ],
    coverHint: 'From your website',
    logoInitial: 'S',
    isRetail: false,
    brandTheme: SWIFT_BRAND_THEME,
  };
}

const FORGE_BRAND_THEME = {
  accent: '#C2410C',
  accentSoft: '#FFF1E8',
  accentMute: 'rgba(194, 65, 12, 0.12)',
  glow: 'rgba(194, 65, 12, 0.14)',
  glowAccent: 'rgba(234, 88, 12, 0.12)',
  latte: '#FFF7F0',
  caramel: '#EA580C',
  chrome: '#F3E6DC',
  chromeBorder: 'rgba(234, 88, 12, 0.22)',
  useAssets: true,
  logo: forgeLogo,
  cover: forgeSnapshot,
  logoScale: 1,
  coverZoom: 'center top',
};

function buildForgeAthleticsProfile(host) {
  const brand = 'Forge Athletics';

  return {
    host,
    brand,
    userName: 'Christopher',
    description:
      'Forge Athletics sells performance apparel and gear for training, running, recovery, and everyday wear. It offers free shipping on orders over $100, so most support questions are about orders, sizing, and returns.',
    industry: 'Retail',
    subIndustry: 'Athletic apparel',
    location: 'United States',
    employees: '51–200',
    tags: [host, 'Retail', 'Athletic apparel', 'Orders', 'Returns'],
    isRetail: true,
    retailSkills: RETAIL_SKILLS,
    supportEmail: `support@${host}`,
    overviewTitle: `Welcome to ${brand}`,
    overviewBody: `${brand} makes performance gear for the ones who show up.`,
    articles: [
      { title: 'Shipping & delivery', sub: 'Just drafted' },
      { title: 'Returns & exchanges', sub: 'Just drafted' },
      { title: 'Size guide', sub: 'Just drafted' },
    ],
    setupBeats: SETUP_PHASES,
    ticketSubject: 'Exchange for a larger size',
    ticketReply: 'Thanks for reaching out. I can help with orders, sizing, and returns.',
    launchpad: FORGE_LAUNCHPAD,
    ticketFrom: 'Sample · just now',
    agentName: `${brand} AI agent`,
    dockTitle: 'Ask your AI agent questions',
    agentSub: 'Grounded in your knowledge',
    agentGreeting: `Hi there. Questions about orders, sizing, or returns at ${brand}? I can help.`,
    intents: ['Answer product questions', 'Help with orders', 'Escalate to a human'],
    sources: [host, 'Help center'],
    suggestedQuestions: [
      'Where is my order?',
      'How do I start a return?',
      'What size should I order?',
    ],
    coverHint: 'From your website',
    logoInitial: 'F',
    brandTheme: FORGE_BRAND_THEME,
  };
}

export function buildDomainProfile(websiteUrl = 'swiftfinance.io') {
  const host = parseWebsiteHost(websiteUrl);
  const isSwiftFinance = SWIFT_HOST.test(host);
  if (isSwiftFinance) {
    return buildSwiftFinanceProfile(host);
  }
  if (FORGE_HOST.test(host)) {
    return buildForgeAthleticsProfile(host);
  }

  const brand = brandNameFromHost(host);
  const userName = userNameFromBrand(brand);
  const isCoffee = /coffee|cafe|roast|espresso/i.test(host + brand);
  const isRetail = isRetailIndustry(host, brand);

  const description = isCoffee
    ? 'Neighborhood coffee shops and cafes serving drinks, memberships, and everyday customer questions across local storefronts.'
    : isRetail
      ? `${brand} is a retail business serving customers online and in-store — products, orders, and everyday support questions.`
      : `Customer support and answers for people who visit ${host}.`;

  const industry = isRetail ? 'Retail' : isCoffee ? 'Food & Beverage' : 'Business services';
  const subIndustry = isCoffee
    ? 'Coffee shops'
    : isRetail
      ? 'Consumer retail'
      : 'Customer support';
  const location = isCoffee || isRetail ? 'United States' : '—';
  const employees = isCoffee ? '11–50' : isRetail ? '51–200' : '—';
  const tags = [
    host,
    industry,
    ...(isCoffee
      ? ['Cafe owners', 'Local customers', subIndustry]
      : isRetail
        ? ['Shopping', 'Orders', subIndustry]
        : [subIndustry]),
  ].filter((t) => t && t !== '—');

  return {
    host,
    brand,
    userName,
    description,
    industry,
    subIndustry,
    location,
    employees,
    tags,
    isRetail,
    retailSkills: isRetail
      ? [
          'Shopping assistant',
          '“Where is my order”',
          'Returns, refunds, and exchanges',
        ]
      : [],
    supportEmail: isCoffee ? 'support@joescoffee.zendesk.com' : `support@${host}`,
    overviewTitle: `Welcome to ${brand}`,
    overviewBody: isCoffee
      ? `${brand} helps neighborhood shops serve great drinks with less wait.`
      : `${brand} helps customers get answers fast.`,
    articles: isCoffee
      ? [
          { title: 'Membership & rewards', sub: 'Just drafted' },
          { title: 'Store hours & locations', sub: 'Just drafted' },
          { title: 'Gift cards & catering', sub: 'Just drafted' },
        ]
      : [
          { title: `About ${brand}`, sub: 'Just drafted' },
          { title: 'Getting started with support', sub: 'Just drafted' },
          { title: 'Contact & hours', sub: 'Just drafted' },
        ],
    pages: [
      `https://${host}`,
      `https://${host}/product`,
      `https://${host}/help`,
    ],
    setupBeats: SETUP_PHASES.map((beat) =>
      beat.short === 'Crawl'
        ? { ...beat, activity: `Opening ${host}`, detail: `Web crawler is reading ${host}` }
        : beat,
    ),
    ticketSubject: 'Question from a customer',
    ticketReply: 'Thanks for reaching out. I can help with the questions customers ask most.',
    ticketFrom: 'Sample · just now',
    agentName: `${brand} AI agent`,
    dockTitle: 'Ask your AI agent questions',
    agentSub: 'Grounded in your knowledge',
    agentGreeting: `Hi there. Got a question about ${brand}? I'm here to help.`,
    intents: isRetail
      ? ['Answer product questions', 'Help with orders', 'Escalate to a human']
      : ['Answer common questions', 'Point people to the right help', 'Escalate to a human'],
    sources: [host, 'Help center'],
    suggestedQuestions: ['What can you help with?', 'How do I reach you?'],
    coverHint: 'From your website',
    logoInitial: brand.trim().charAt(0).toUpperCase() || 'Z',
    brandTheme: isCoffee ? COFFEE_BRAND_THEME : null,
  };
}

/**
 * Enrichment when the trialist pastes a business description instead of a URL.
 * No host, logo asset, or brand color — only what we can infer from the text.
 */
export function buildDescriptionProfile(rawDescription = '') {
  const description = String(rawDescription).trim();
  const brandMatch = description.match(
    /^([A-Z][A-Za-z0-9&'’.-]*(?:\s+[A-Z][A-Za-z0-9&'’.-]*){0,3})\s+(?:is|are|helps|provides|sells|offers)\b/,
  );
  const brand = brandMatch?.[1]?.trim() || 'BrightBloom';
  const pottery = /clayfolk|pottery|planter/i.test(description);
  const industry = pottery
    ? 'Interior'
    : /plant|garden|florist|succulent/i.test(description)
      ? 'Retail · Plants & garden'
      : /coffee|cafe/i.test(description)
        ? 'Food & Beverage'
        : 'Business services';
  const location = description.match(
    /\bin\s+([A-Z][A-Za-z.\s]+?)(?:,|\.|$)/,
  )?.[1]?.trim();
  const tags = pottery
    ? ['Interior', 'Planters & home goods', 'Handmade pottery']
    : [
        industry,
        location || null,
        /online|store|shop/i.test(description) ? 'Online & in-store' : null,
        /return|refund|exchange/i.test(description) ? 'Returns' : null,
        /delivery/i.test(description) ? 'Local delivery' : null,
      ].filter(Boolean);

  return {
    brand,
    host: '',
    industry,
    subIndustry: location || '',
    description:
      description ||
      'BrightBloom is a small plant shop based in Portland, Oregon. We sell indoor plants, pots, and care kits online and in our store.',
    tags,
    supportEmail: '',
    overviewTitle: `Welcome to ${brand}`,
    overviewBody: `We’ll personalize your trial from what you told us about ${brand}.`,
    articles: [
      { title: 'Store hours & location', sub: 'Just drafted' },
      { title: 'Returns & exchanges', sub: 'Just drafted' },
      { title: 'Delivery options', sub: 'Just drafted' },
    ],
    setupBeats: SETUP_PHASES,
    ticketSubject: 'Question about my order',
    ticketReply: 'Thanks for reaching out. I can help with products, orders, and returns.',
    ticketFrom: 'Sample · just now',
    agentName: `${brand} AI agent`,
    dockTitle: 'Ask your AI agent questions',
    agentSub: 'Grounded in your description',
    agentGreeting: `Hi there. Questions about ${brand}? I can help.`,
    intents: ['Answer common questions', 'Help with orders', 'Escalate to a human'],
    sources: ['Business description'],
    suggestedQuestions: ['What are your hours?', 'Do you deliver?', 'How do returns work?'],
    coverHint: 'From your description',
    logoInitial: brand.trim().charAt(0).toUpperCase() || 'B',
    brandTheme: null,
    fromDescription: true,
    isRetail: /plant|shop|store|retail/i.test(description),
  };
}

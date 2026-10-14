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
  accent: '#4F46E5',
  accentSoft: '#EEF2FF',
  accentMute: 'rgba(79, 70, 229, 0.12)',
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

function buildSwiftFinanceProfile(host) {
  const brand = 'Swift Finance';
  const userName = 'Alex';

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
      'Real estate developers',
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
      { title: 'Onboarding developers & borrowers', sub: 'Just drafted' },
    ],
    setupBeats: SETUP_PHASES,
    ticketSubject: 'Status update on draw request #1042?',
    ticketReply:
      'Your draw request is in review. Inspection photos are attached and the lender team will post funding within 2 business days once approved.',
    ticketFrom: 'From Jordan · just now',
    agentName: `${brand} Assistant`,
    dockTitle: 'Ask your AI agent questions',
    agentSub: 'Grounded in your knowledge',
    agentGreeting:
      'Hi there. Questions about draw requests, lender access, or onboarding? I can help.',
    intents: [
      'Answer lending workflow questions',
      'Guide users to the right policy',
      'Escalate to a human',
    ],
    sources: [host, 'Help center'],
    suggestedQuestions: [
      'How do draw requests work?',
      'Who can access the lender dashboard?',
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
    userName: 'Alex',
    description:
      'Forge Athletics is an online and in-store retailer of performance apparel, footwear, and training gear for everyday athletes. It offers free shipping on larger orders and 30-day returns, so most support questions are about orders, sizing, and returns.',
    industry: 'Retail',
    subIndustry: 'Athletic apparel',
    location: 'United States',
    employees: '51–200',
    tags: [host, 'Retail', 'Athletic apparel', 'Orders', 'Returns'],
    isRetail: true,
    retailSkills: RETAIL_SKILLS,
    supportEmail: `support@${host}`,
    overviewTitle: `Welcome to ${brand}`,
    overviewBody: `${brand} helps everyday athletes find the right gear and get it fast.`,
    articles: [
      { title: 'Shipping & delivery', sub: 'Just drafted' },
      { title: 'Returns & exchanges', sub: 'Just drafted' },
      { title: 'Size guide', sub: 'Just drafted' },
    ],
    setupBeats: SETUP_PHASES,
    ticketSubject: 'Where is my order #4821?',
    ticketReply:
      "Thanks for reaching out! Your Ember Trainer 2 shipped yesterday. Here's your tracking link and the expected delivery date.",
    ticketFrom: 'From Maya · just now',
    agentName: `${brand} Assistant`,
    dockTitle: 'Ask your AI agent questions',
    agentSub: 'Grounded in your knowledge',
    agentGreeting: `Hi there. Questions about orders, sizing, or returns at ${brand}? I can help.`,
    intents: ['Answer product questions', 'Help with orders', 'Escalate to a human'],
    sources: [host, 'Help center'],
    suggestedQuestions: ['What size should I order?', 'Can I exchange for a different color?'],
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
    setupBeats: SETUP_PHASES.map((beat) =>
      beat.short === 'Crawl'
        ? { ...beat, activity: `Opening ${host}`, detail: `Web crawler is reading ${host}` }
        : beat,
    ),
    ticketSubject: isRetail ? 'Where is my order #4821?' : `Question about ${brand}`,
    ticketReply: isRetail
      ? `Thanks for reaching out! Your order is on the way. Here's a tracking link and what to expect at pickup.`
      : `Thanks for reaching out! Here's what I found, and next steps if you still need help.`,
    ticketFrom: 'From Maya · just now',
    agentName: `${brand} Assistant`,
    dockTitle: 'Ask your AI agent questions',
    agentSub: 'Grounded in your knowledge',
    agentGreeting: `Hi there. Got a question about ${brand}? I'm here to help.`,
    intents: isRetail
      ? ['Answer product questions', 'Help with orders', 'Escalate to a human']
      : ['Answer common questions', 'Point people to the right help', 'Escalate to a human'],
    sources: [host, 'Help center'],
    suggestedQuestions: isCoffee
      ? ['What are your store hours?', 'Do you offer catering?']
      : isRetail
        ? ['Where is my order?', 'How do returns work?']
        : [`What does ${brand} help with?`, 'How do I contact support?'],
    coverHint: 'From your website',
    logoInitial: brand.trim().charAt(0).toUpperCase() || 'Z',
    brandTheme: isCoffee ? COFFEE_BRAND_THEME : null,
  };
}

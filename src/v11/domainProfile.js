/**
 * Prototype personalization from a website URL. Heuristic only —
 * not real crawl data. Values are illustrative for Joe's Coffee demo.
 */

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

export function buildDomainProfile(websiteUrl = 'joescoffee.com') {
  const host = parseWebsiteHost(websiteUrl);
  const brand = brandNameFromHost(host);
  const userName = userNameFromBrand(brand);
  const isCoffee = /coffee|cafe|roast|espresso/i.test(host + brand);
  const isRetail = isCoffee || /shop|store|retail|wear|fashion/i.test(host);

  const description = isCoffee
    ? 'Neighborhood coffee shops and cafes — drinks, memberships, and everyday customer questions.'
    : `Customer support and answers for people who visit ${host}.`;

  const audience = isCoffee
    ? 'Cafe owners, baristas, and customers asking about hours, orders, and returns.'
    : 'Customers looking for quick answers and support.';

  const overviewTitle = `Welcome to ${brand}`;
  const overviewBody = isCoffee
    ? `${brand} helps neighborhood shops serve great drinks with less wait. Orders, memberships, and everyday questions so your team can stay on the floor.`
    : `${brand} helps customers get answers fast. Essentials from ${host} so your trial starts with content that matches what you do.`;

  const articles = isCoffee
    ? [
        { title: 'Return & exchange policy', sub: 'Just drafted' },
        { title: 'Shipping times & regions', sub: 'Just drafted' },
        { title: 'Store hours & locations', sub: 'Just drafted' },
      ]
    : [
        { title: `About ${brand}`, sub: 'Just drafted' },
        { title: 'Getting started with support', sub: 'Just drafted' },
        { title: 'Contact & hours', sub: 'Just drafted' },
      ];

  // Status labels while we build the workspace + AI agent from the site.
  const setupBeats = [
    {
      short: 'Site',
      activity: isCoffee ? 'Pulling logo, colors, and site imagery' : `Reading ${host}`,
      done: isCoffee ? 'Brand assets ready' : 'Site understood',
    },
    {
      short: 'Profile',
      activity: `Drafting a workspace profile for ${brand}`,
      done: 'Profile drafted',
    },
    {
      short: 'Knowledge',
      activity: isRetail
        ? 'Adding hours, returns, and how-tos to your workspace'
        : 'Adding help topics to your workspace',
      done: 'Knowledge ready',
    },
    {
      short: 'AI agent',
      activity: `Configuring your AI agent for ${brand}`,
      done: 'AI agent almost ready',
    },
  ];

  return {
    host,
    brand,
    userName,
    description,
    audience,
    overviewTitle,
    overviewBody,
    articles,
    ticketSubject: isRetail ? 'Where is my order #4821?' : `Question about ${brand}`,
    ticketReply: isRetail
      ? `Thanks for reaching out! Your order is on the way. Here's a tracking link and what to expect at pickup.`
      : `Thanks for reaching out! Here's what I found, and next steps if you still need help.`,
    ticketFrom: 'From Maya · just now',
    agentName: `${brand} Assistant`,
    dockTitle: isCoffee ? "Joe's coffee support" : `${brand} support`,
    agentSub: 'Friendly · grounded in your knowledge',
    agentGreeting: `Hi there. Got a question about ${brand}? I'm here to help.`,
    intents: isRetail
      ? ['Answer product questions', 'Help with orders', 'Escalate to a human']
      : ['Answer common questions', 'Point people to the right help', 'Escalate to a human'],
    sources: [host, 'Help center'],
    suggestedQuestions: isCoffee
      ? ['Do you accept used returns?', 'How do I start an exchange?']
      : [`What does ${brand} help with?`, 'How do I contact support?'],
    setupBeats,
    coverHint: isCoffee ? 'From your website' : 'From your website',
    logoInitial: brand.trim().charAt(0).toUpperCase() || 'Z',
    // Subtle brand personalization after site confirm (prototype assets for Joe's Coffee).
    brandTheme: isCoffee
      ? {
          accent: '#4a2f24',
          accentSoft: '#f3ebe4',
          accentMute: 'rgba(74, 47, 36, 0.12)',
          glow: 'rgba(74, 47, 36, 0.14)',
          glowAccent: 'rgba(139, 90, 60, 0.12)',
          // Softer mid tones for chrome accents (not flat dark brown).
          latte: '#f7f1eb',
          caramel: '#9a6b4a',
          chrome: '#ebe4dc',
          chromeBorder: 'rgba(154, 107, 74, 0.22)',
          useAssets: true,
        }
      : null,
  };
}

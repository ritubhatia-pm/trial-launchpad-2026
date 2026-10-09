/**
 * Turns the website URL from the welcome step into brand-shaped content
 * for the setup theater. Prototype heuristic only — not real crawl data.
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
  // Common compact brand forms: joescoffee → Joe's Coffee
  if (/coffee/i.test(spaced) && !/\s/.test(spaced)) {
    const before = spaced.replace(/coffee/i, '');
    if (before.toLowerCase().endsWith('s')) {
      return `${titleCase(before.slice(0, -1))}'s Coffee`;
    }
    return `${titleCase(before)} Coffee`;
  }
  return titleCase(spaced);
}

/** Pull a first name from brand forms like "Joe's Coffee" or "Acme". */
export function userNameFromBrand(brand) {
  const possessive = brand.match(/^(.+?)(?:'s|’s)\b/);
  if (possessive) return possessive[1];
  const first = brand.split(/\s+/)[0];
  if (first && first.length > 1 && first.toLowerCase() !== 'the') return first;
  return 'there';
}

export function buildDomainProfile(websiteUrl) {
  const host = parseWebsiteHost(websiteUrl);
  const brand = brandNameFromHost(host);
  const userName = userNameFromBrand(brand);
  const isCoffee = /coffee|cafe|roast|espresso/i.test(host + brand);
  const isRetail = isCoffee || /shop|store|retail|wear|fashion/i.test(host);

  const overviewTitle = `Welcome to ${brand}`;
  const overviewBody = isCoffee
    ? `${brand} helps neighborhood shops serve great drinks with less wait. We handle orders, memberships, and everyday questions so your team can stay on the floor.`
    : `${brand} is ready to help customers get answers fast. We pulled the essentials from ${host} so your trial starts with content that matches what you do.`;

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

  const ticketSubject = isRetail
    ? 'Where is my order #4821?'
    : `Question about ${brand}`;
  const ticketReply = isRetail
    ? `Thanks for reaching out! Your order is on the way. Here's a tracking link and what to expect at pickup.`
    : `Thanks for reaching out! Here's what I found, and next steps if you still need help.`;

  const intents = isRetail
    ? ['Answer product questions', 'Help with orders', 'Escalate to a human']
    : ['Answer common questions', 'Point people to the right help', 'Escalate to a human'];

  const suggestedQuestions = isRetail
    ? ['Do you accept used returns?', 'How do I start an exchange?']
    : [`What does ${brand} help with?`, 'How do I contact support?'];

  const setupBeats = [
    {
      short: 'Overview',
      visual: 'overview',
      chat: `Drafting a welcome overview for ${brand} from ${host} — so customers land on something that sounds like you.`,
      done: 'Overview article drafted',
      why: 'Gives new visitors a clear starting point',
    },
    {
      short: 'Knowledge',
      visual: 'articles',
      chat: isRetail
        ? `Adding draft articles for returns, hours, and how-tos — the questions ${brand} hears most.`
        : `Adding draft help articles from ${host} so answers are ready before the first ticket.`,
      done: 'Knowledge drafts ready',
      why: 'AI and agents can answer from your content',
    },
    {
      short: 'Ticket',
      visual: 'ticket',
      chat: isRetail
        ? `Setting up a sample order ticket so you can see how replies look for ${brand}.`
        : `Setting up a sample support ticket so you can see how replies look for ${brand}.`,
      done: 'First ticket experience ready',
      why: 'Shows how a real conversation starts',
    },
    {
      short: 'AI agent',
      visual: 'agent',
      chat: `Configuring an AI agent grounded in knowledge from ${brand} — ready to try with a real question.`,
      done: 'AI agent configured',
      why: 'Handles easy questions so your team can focus',
    },
  ];

  return {
    host,
    brand,
    userName,
    overviewTitle,
    overviewBody,
    articles,
    ticketSubject,
    ticketReply,
    ticketFrom: 'From Maya · just now',
    agentName: `${brand} Assistant`,
    agentSub: 'Friendly · grounded in your knowledge',
    agentGreeting: `Hi there. Got a question about ${brand}? I'm here to help.`,
    intents,
    sources: [host, 'Help center'],
    suggestedQuestions,
    setupBeats,
    valueHeader: 'Ready so far',
    valueSub: `For ${brand}`,
  };
}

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

export function buildDomainProfile(websiteUrl) {
  const host = parseWebsiteHost(websiteUrl);
  const brand = brandNameFromHost(host);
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

  return {
    host,
    brand,
    overviewTitle,
    overviewBody,
    articles,
    ticketSubject,
    ticketReply,
    ticketFrom: 'From Maya · just now',
    agentName: `${brand} Assistant`,
    agentSub: 'Friendly · grounded in your knowledge',
    intents,
    sources: [host, 'Help center'],
    valueHeader: 'Ready so far',
    valueSub: `For ${brand}`,
  };
}

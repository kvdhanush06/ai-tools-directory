import { GUIDES } from '../data/guides.ts';
import { TOOLS, toolsByRank, formatDate } from '../lib/tools.ts';
import { COMPARISONS } from '../data/comparisons.ts';
import { ALTERNATIVES } from '../data/alternatives.ts';
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '../consts.ts';

/**
 * RSS feed of everything with a real review date.
 *
 * The value of a feed here is that each item carries a date a crawler can
 * trust, so a subscriber can tell an editorial update from a cosmetic change.
 * The combined feed is ordered by most recent review across guides, tool
 * verifications, comparisons, and alternatives guides.
 */

const escape = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const items = [
  ...GUIDES.map((g) => ({
    title: g.h1,
    link: `${SITE_URL}/guides/${g.slug}`,
    date: g.updatedAt,
    description: g.metaDescription,
    category: 'Guide'
  })),
  ...COMPARISONS.map((c) => ({
    title: c.tools.map((s) => s).join(' vs '),
    link: `${SITE_URL}/compare/${c.slug}`,
    date: c.updatedAt,
    description: c.intro.slice(0, 300),
    category: 'Comparison'
  })),
  ...ALTERNATIVES.map((a) => ({
    title: a.title,
    link: `${SITE_URL}/alternatives/${a.slug}`,
    date: a.updatedAt,
    description: a.intro.slice(0, 300),
    category: 'Alternatives'
  })),
  ...toolsByRank()
    .slice(0, 20)
    .map((t) => ({
      title: `${t.name} — AI tool review`,
      link: `${SITE_URL}/tool/${t.slug}`,
      date: t.verifiedAt,
      description: t.description.slice(0, 300),
      category: 'Tool'
    }))
].sort((a, b) => b.date.localeCompare(a.date));

export async function GET() {
  const latest = items[0]?.date ?? new Date().toISOString().slice(0, 10);

  const body = items
    .map(
      (item) => `    <item>
      <title>${escape(item.title)}</title>
      <link>${item.link}</link>
      <guid isPermaLink="true">${item.link}</guid>
      <pubDate>${new Date(item.date).toUTCString()}</pubDate>
      <category>${escape(item.category)}</category>
      <description>${escape(item.description)}</description>
    </item>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(SITE_NAME)}</title>
    <link>${SITE_URL}/</link>
    <description>${escape(SITE_DESCRIPTION)}</description>
    <language>en</language>
    <lastBuildDate>${new Date(latest).toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${body}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
}

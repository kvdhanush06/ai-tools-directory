import { GUIDES } from '../data/guides.ts';
import { COMPARISONS } from '../data/comparisons.ts';
import { ALTERNATIVES } from '../data/alternatives.ts';
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '../consts.ts';

/** Publishes dated editorial updates; legacy product dates are excluded. */

const escapeXml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const feedItems = [
  ...GUIDES.map((guide) => ({
    title: guide.h1,
    link: `${SITE_URL}/guides/${guide.slug}`,
    date: guide.updatedAt,
    description: guide.metaDescription,
    category: 'Guide'
  })),
  ...COMPARISONS.map((comparison) => ({
    title: comparison.tools.join(' vs '),
    link: `${SITE_URL}/compare/${comparison.slug}`,
    date: comparison.updatedAt,
    description: comparison.intro.slice(0, 300),
    category: 'Comparison'
  })),
  ...ALTERNATIVES.map((alternative) => ({
    title: alternative.title,
    link: `${SITE_URL}/alternatives/${alternative.slug}`,
    date: alternative.updatedAt,
    description: alternative.intro.slice(0, 300),
    category: 'Alternatives'
  })),
].sort((first, second) => second.date.localeCompare(first.date));

export async function GET() {
  const latestItemDate = feedItems[0]?.date ?? new Date().toISOString().slice(0, 10);

  const itemXml = feedItems
    .map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${item.link}</link>
      <guid isPermaLink="true">${item.link}</guid>
      <pubDate>${new Date(item.date).toUTCString()}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <description>${escapeXml(item.description)}</description>
    </item>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${SITE_URL}/</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>en</language>
    <lastBuildDate>${new Date(latestItemDate).toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${itemXml}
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

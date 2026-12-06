/**
 * Shared XML response and sitemap builders.
 */

export const SITEMAP_CONTENT_TYPE = 'application/xml; charset=utf-8';

export interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq?: string;
  priority?: string;
}

export function sitemapResponse(xml: string): Response {
  return new Response(xml, {
    headers: {
      'Content-Type': SITEMAP_CONTENT_TYPE,
      'Cache-Control': 'public, max-age=3600'
    }
  });
}

export function urlset(entries: SitemapEntry[]): string {
  const body = entries
    .map((entry) => {
      const elements = [`    <loc>${entry.loc}</loc>`];
      if (entry.lastmod) elements.push(`    <lastmod>${entry.lastmod}</lastmod>`);
      if (entry.changefreq) elements.push(`    <changefreq>${entry.changefreq}</changefreq>`);
      if (entry.priority) elements.push(`    <priority>${entry.priority}</priority>`);
      return `  <url>\n${elements.join('\n')}\n  </url>`;
    })
    .join('\n');

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    body +
    `\n</urlset>\n`
  );
}

export function sitemapIndex(
  entries: Array<{ loc: string }>,
  lastmod?: string
): string {
  const body = entries
    .map((entry) => {
      const elements = [`    <loc>${entry.loc}</loc>`];
      if (lastmod) elements.push(`    <lastmod>${lastmod}</lastmod>`);
      return `  <sitemap>\n${elements.join('\n')}\n  </sitemap>`;
    })
    .join('\n');

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    body +
    `\n</sitemapindex>\n`
  );
}

/**
 * Sitemap files are named `sitemap.xml` rather than `sitemap-pages.xml`, so
 * the top-level file at /sitemap.xml stays a valid sitemap for anything that
 * has it cached, and the index sits alongside it at /sitemap-index.xml.
 */
export const SITEMAP_FILES = {
  pages: 'sitemap.xml',
  categories: 'sitemap-categories.xml',
  tools: 'sitemap-tools.xml',
  useCases: 'sitemap-use-cases.xml',
  compare: 'sitemap-compare.xml',
  alternatives: 'sitemap-alternatives.xml',
  guides: 'sitemap-guides.xml'
};

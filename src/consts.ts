export const SITE_URL = 'https://aitoolsdirectory.allkvd.dev';

export const SITE_NAME = 'AI Tools Directory';

export const SITE_LOCALE = 'en_US';

export const SITE_LANG = 'en';

export const SITE_DESCRIPTION =
  'Discover AI tools by category, use case, pricing, and platform. Compare leading AI products, read alternatives guides, and find the right tool for your workflow.';

export const DEFAULT_OG_IMAGE = '/og.png';

/** Keep these dimensions in sync with public/og.png. */
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export const SITE_LLMS_TXT = `${SITE_URL}/llms.txt`;

export const SITE_SITEMAP_INDEX = `${SITE_URL}/sitemap-index.xml`;

export const AUTHOR = {
  name: 'Venkata Dhanush Kakarlamudi',
  url: 'https://allkvd.dev/',
  personId: 'https://allkvd.dev/#person',
  portfolio: 'https://portfolio.allkvd.dev/',
  github: 'https://github.com/kvdhanush06',
  resume:
    'https://drive.google.com/file/d/1NCT6ZCa_HfxCdScqI-1Q2yA6y2c7O-qA/view'
} as const;

export const ORGANIZATION = {
  name: SITE_NAME,
  legalName: 'AI Tools Directory',
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  email: 'hello@allkvd.dev'
} as const;

/** The publishing entity, distinct from the site's own brand identity. */
export const SOCIAL = {
  github: 'https://github.com/kvdhanush06',
  repository: 'https://github.com/kvdhanush06/ai-tools-directory'
} as const;
export const PUBLISHER = {
  '@type': 'Organization' as const,
  '@id': `${SITE_URL}/#organization`,
  name: 'AI Tools Directory',
  legalName: 'AI Tools Directory',
  url: SITE_URL,
  description:
    'A searchable, structured directory of AI tools. Every listing records pricing, free-plan and API availability, target users, limitations, and the date those details were last verified.',
  email: ORGANIZATION.email,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/favicon.svg`,
    width: 64,
    height: 64
  },
  foundingDate: '2025-12-01',
  founder: { '@id': 'https://allkvd.dev/#person' },
  employee: { '@id': 'https://allkvd.dev/#person' },
  knowsAbout: [
    'Artificial intelligence software',
    'AI tool comparison',
    'Software directories',
    'Developer tools'
  ],
  sameAs: [SOCIAL.repository]
} as const;

export function absUrl(pathname: string): string {
  if (/^https?:\/\//i.test(pathname)) return pathname;
  return `${SITE_URL}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
}

export function pathToAbsolute(pathname: string): string {
  return absUrl(pathname);
}

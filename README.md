# AI Tools Directory

## Short Description

AI Tools Directory is a searchable static site for discovering AI applications, exploring categories and use cases, and finding practical guides.

## Main Features

- Search AI tools and browse category, audience, and use-case pages.
- Review tool details, pricing, and alternatives.
- Explore comparison pages and practical workflow guides.
- Browse evidence-aware content with claim status and freshness information.
- Use a responsive static site with canonical URLs, structured data, a sitemap, robots.txt, and llms.txt.
- Submit tool and content suggestions through Netlify Forms.

## Project Layout

~~~
src/
├── components/              Astro components
├── content/                 Directory content
├── data/                    Structured tool and site data
├── layouts/                 Shared page layouts
├── lib/                     Site utilities
├── pages/                   Routes and page templates
└── scripts/                 Build and content scripts
public/                      Static assets and crawler metadata
astro.config.mjs              Astro configuration
netlify.toml                  Netlify build and hosting configuration
package.json                  Scripts and dependencies
~~~

## Local Development

Requirements: Node.js 24 or later and npm.

From the repository root:

~~~sh
npm ci
npm run dev
~~~

Run the Astro checks with:

~~~sh
npm run check
~~~

## Production Builds

Build the static site and preview it locally:

~~~sh
npm run build
npm run preview
~~~

The build output is dist/. Netlify uses npm run build and publishes dist/.

## License

MIT. See the LICENSE file.

## Live Links

- Hosted app: [aitoolsdirectory.allkvd.dev](https://aitoolsdirectory.allkvd.dev/)

## Creator

- GitHub: [kvdhanush06](https://github.com/kvdhanush06)
- Personal portfolio: [portfolio.allkvd.dev](https://portfolio.allkvd.dev/)
- AllKVD landing page: [allkvd.dev](https://allkvd.dev/)

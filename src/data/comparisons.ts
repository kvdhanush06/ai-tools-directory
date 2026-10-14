import type { Comparison } from './types';

/**
 * Curated comparisons.
 *
 * A comparison page earns its rankings only if it contains something a
 * visitor could not assemble in two clicks, so these are hand-written
 * rather than generated from the tool records: the intro says what the
 * comparison is for, and the verdict is an editorial judgement.
 *
 * Every comparison is required to carry the full standard row set defined in
 * REQUIRED_ROW_ORDER. That set is the set the product brief names —
 * pricing, models, context, integrations, API, platforms, use cases,
 * limitations — and it is enforced rather than left to per-page discipline.
 * An earlier version of this file had 5 comparisons whose tables ranged from
 * 6 to 11 rows, with `models` and `integrations` absent everywhere, which
 * made a visitor comparing two products unable to answer the two questions
 * they most often arrive with.
 *
 * Where a value changes frequently, the cell says so and points at the vendor
 * rather than printing a number that will be wrong within weeks.
 */

/**
 * Canonical row labels, in the order they should appear. A comparison may add
 * its own rows beyond these, but may not omit one.
 */
export const REQUIRED_ROW_ORDER = [
  'Best for',
  'Models',
  'Context',
  'Pricing',
  'Free plan',
  'API',
  'Platforms',
  'Integrations',
  'Use cases',
  'Limitations'
] as const;

export type RequiredRowLabel = (typeof REQUIRED_ROW_ORDER)[number];

export const COMPARISONS: Comparison[] = [
  {
    slug: 'chatgpt-vs-claude',
    title: 'ChatGPT vs Claude',
    tools: ['chatgpt', 'claude'],
    updatedAt: '2026-09-26',
    intro:
      'These are the two assistants most people actually choose between, and they are closer than the marketing suggests. Both handle writing, analysis, and coding. The real differences are long-document handling, whether answers cite sources, and image generation.',
    verdict:
      'Choose Claude if your work is reading and writing long documents: contracts, specs, transcripts, research papers. Choose ChatGPT if you need the broader toolkit, image generation, or a web-grounded answer with citations. If you only need one, ChatGPT has the wider ecosystem; if you mostly work with documents, Claude holds an advantage on the document itself.',
    rows: [
      {
        label: 'Best for',
        values: {
          chatgpt: 'General-purpose work, image generation, broad integrations',
          claude: 'Long documents, careful writing, precise instruction following'
        }
      },
      {
        label: 'Models',
        values: {
          chatgpt: 'GPT family, with a smaller model routed to cheaper requests',
          claude: 'Claude family, with prompt caching for repeated context'
        }
      },
      {
        label: 'Context',
        values: {
          chatgpt: 'Long file support; context is consumed quickly on large documents',
          claude: 'Very large; whole document sets hold together, which is its clearest advantage'
        }
      },
      {
        label: 'Pricing',
        values: {
          chatgpt: 'Plus around 20 USD/month, Pro around 200, higher business tiers',
          claude: 'Pro around 20 USD/month, Max and Team tiers above it'
        }
      },
      {
        label: 'Free plan',
        values: {
          chatgpt: 'Yes, usable without payment',
          claude: 'Yes, full model access with lower message caps'
        }
      },
      {
        label: 'API',
        values: {
          chatgpt: 'Yes, REST, billed separately from any ChatGPT subscription',
          claude: 'Yes, Messages API with prompt caching and a batch endpoint'
        }
      },
      {
        label: 'Platforms',
        values: {
          chatgpt: 'Web, iOS, Android, API',
          claude: 'Web, iOS, Android, API'
        }
      },
      {
        label: 'Integrations',
        values: {
          chatgpt: 'Slack, Microsoft 365, Google Drive, GitHub, Zapier',
          claude: 'Slack, Google Drive, GitHub, Salesforce, Zapier'
        }
      },
      {
        label: 'Use cases',
        values: {
          chatgpt: 'Writing, coding, research, data analysis, image generation, voice',
          claude: 'Writing, coding, research, data analysis, document review'
        }
      },
      {
        label: 'Limitations',
        values: {
          chatgpt:
            'Opaque message limits; the subscription does not include API usage; default style is generic',
          claude:
            'No built-in web search; no image generation; no voice in the consumer product'
        }
      },
      {
        label: 'Web-grounded answers',
        values: {
          chatgpt: 'Yes, when browsing is enabled',
          claude: 'No built-in web search in the consumer product'
        }
      },
      {
        label: 'Voice',
        values: {
          chatgpt: 'Advanced voice mode',
          claude: 'No voice in the consumer product'
        }
      }
    ],
    faq: [
      {
        q: 'Is Claude better than ChatGPT for coding?',
        a: 'It depends on the task. Claude is frequently stronger on multi-file reasoning and on tasks requiring a long context, such as refactoring across a repository. ChatGPT is stronger when you want one subscription to cover chat, images, voice, and browsing, and its editor and agent integrations are the more mature product. For pure code completion inside an editor, neither is the right tool: use a dedicated coding assistant.'
      },
      {
        q: 'Can I use both on the same subscription?',
        a: 'No. They are separate products from separate companies with separate subscriptions. Many people keep both because the free tiers are individually usable, and pay for only the one they use daily.'
      },
      {
        q: 'Which is better for citations and research?',
        a: 'ChatGPT, when browsing is enabled, returns answers with links. Claude does not search the web in its consumer product, so it will not cite current sources. If verifiable sourcing is the requirement, a dedicated answer engine such as Perplexity is the more direct tool.'
      },
      {
        q: 'Is one of them better for privacy?',
        a: 'Both offer enterprise and business tiers with contractual guarantees about training on your data. On consumer tiers, assume prompts may be used for product improvement unless the settings say otherwise. Check the current terms for the tier you are on rather than relying on a summary.'
      }
    ]
  },
  {
    slug: 'chatgpt-vs-claude-vs-gemini',
    title: 'ChatGPT vs Claude vs Gemini',
    tools: ['chatgpt', 'claude', 'gemini'],
    updatedAt: '2026-09-26',
    intro:
      'A three-way comparison of the assistants a general user is most likely to try. The question is not which is smartest, because that changes monthly, but which one covers the ground your work sits on.',
    verdict:
      'Pick on the shape of the work rather than the model leaderboard. Documents and precise writing point to Claude. A single subscription covering images, voice, and browsing points to ChatGPT. Living entirely inside Google accounts points to Gemini, which is also the strongest on very large multimodal context. The honest answer for most people is that two of these cover their needs and the third is a specialist they will not open often.',
    rows: [
      {
        label: 'Best for',
        values: {
          chatgpt: 'Everything at once, with images and voice',
          claude: 'Long documents and precise writing',
          gemini: 'Work inside Gmail, Drive, Docs, and Maps; very large context'
        }
      },
      {
        label: 'Models',
        values: {
          chatgpt: 'GPT family',
          claude: 'Claude family, with prompt caching',
          gemini: 'Gemini family, with several size tiers'
        }
      },
      {
        label: 'Context',
        values: {
          chatgpt: 'Long files, consumed quickly',
          claude: 'Very large, strongest on whole document sets',
          gemini: 'Very large, and accepts image, audio, and video input'
        }
      },
      {
        label: 'Pricing',
        values: {
          chatgpt: 'Around 20 USD/month for Plus, higher tiers above',
          claude: 'Around 20 USD/month for Pro, higher tiers above',
          gemini:
            'Bundled into Google AI plans alongside Google One storage, so the marginal cost depends on the storage tier'
        }
      },
      {
        label: 'Free plan',
        values: {
          chatgpt: 'Genuinely usable',
          claude: 'Genuinely usable, with lower message caps',
          gemini: 'Usable, with limits that reset'
        }
      },
      {
        label: 'API',
        values: {
          chatgpt: 'Yes, billed separately from any ChatGPT plan',
          claude: 'Yes, Messages API',
          gemini: 'Yes, and Vertex AI for enterprise deployment'
        }
      },
      {
        label: 'Platforms',
        values: {
          chatgpt: 'Web, iOS, Android, API',
          claude: 'Web, iOS, Android, API',
          gemini: 'Web, iOS, Android, API'
        }
      },
      {
        label: 'Integrations',
        values: {
          chatgpt: 'Slack, Microsoft 365, Google Drive, GitHub, Zapier',
          claude: 'Slack, Google Drive, GitHub, Salesforce, Zapier',
          gemini:
            'Gmail, Google Drive, Google Docs, Google Maps, Google Calendar, YouTube — natively, which is the reason to choose it'
        }
      },
      {
        label: 'Use cases',
        values: {
          chatgpt: 'Writing, coding, research, analysis, images, voice, meetings',
          claude: 'Writing, coding, research, analysis, long document review',
          gemini: 'Writing, research, coding, analysis, Google Workspace, multimodal input'
        }
      },
      {
        label: 'Limitations',
        values: {
          chatgpt: 'Opaque limits; subscription excludes API; generic default style',
          claude: 'No web search, no image generation, no voice',
          gemini:
            'Most value requires living in a Google account; writing considered less refined than the alternatives; bundled pricing is hard to reason about'
        }
      },
      {
        label: 'Cites sources',
        values: {
          chatgpt: 'Yes, when browsing is on',
          claude: 'No built-in web search',
          gemini: 'Yes, with grounding against Google sources'
        }
      },
      {
        label: 'The reason to leave',
        values: {
          chatgpt: 'You need verifiable sources without enabling browsing',
          claude: 'You need image generation or integrated voice',
          gemini: 'You do not want your work inside a Google account'
        }
      }
    ],
    faq: [
      {
        q: 'Is one of these objectively the best?',
        a: 'No, and any ranking that claims otherwise will be out of date within weeks. They are close on core reasoning, and each leads on something specific: Claude on long documents, ChatGPT on the breadth of its toolkit, Gemini on very large multimodal context and Google integration. Choose on the shape of your work.'
      },
      {
        q: 'Which one should I pay for?',
        a: 'Pay for the one you will use every day, and only after the free tier has stopped being enough. The useful test is whether you have hit a limit more than once in a week. Gemini is the one most likely to be already paid for, since its tiers bundle with Google One storage.'
      },
      {
        q: 'Do any of them work offline?',
        a: 'Not meaningfully. These are cloud services, and a local model would be a different category of tool with a different trade-off entirely.'
      }
    ]
  },
  {
    slug: 'perplexity-vs-chatgpt',
    title: 'Perplexity vs ChatGPT',
    tools: ['perplexity', 'chatgpt'],
    updatedAt: '2026-09-26',
    intro:
      'These get confused because both answer questions in a chat window. They are built differently: one is a general assistant you prompt, the other is an answer engine that searches and shows you what it found.',
    verdict:
      'Use Perplexity when the answer needs to be checkable, because the citations let you open the source and disagree with it. Use ChatGPT when the task is producing something rather than looking something up: drafting, rewriting, analysing, generating. Using the wrong one of the two is the most common wasted step in this category.',
    rows: [
      {
        label: 'Best for',
        values: {
          perplexity: 'Research you need to be able to verify',
          chatgpt: 'Writing, analysis, code, images, anything generative'
        }
      },
      {
        label: 'Models',
        values: {
          perplexity: 'A family of hosted models, routed by mode',
          chatgpt: 'GPT family, with a smaller model for cheaper requests'
        }
      },
      {
        label: 'Context',
        values: {
          perplexity:
            'Not the priority; built for retrieval and synthesis rather than long recall',
          chatgpt: 'Long file support, consumed quickly'
        }
      },
      {
        label: 'Pricing',
        values: {
          perplexity: 'Free, Pro around 20 USD/month, enterprise tiers above',
          chatgpt: 'Free, Plus around 20 USD/month, higher tiers above'
        }
      },
      {
        label: 'Free plan',
        values: {
          perplexity: 'Yes, with a low daily search limit',
          chatgpt: 'Yes, usable without payment'
        }
      },
      {
        label: 'API',
        values: {
          perplexity: 'Yes, a search API billed per request',
          chatgpt: 'Yes, REST, billed separately from any ChatGPT plan'
        }
      },
      {
        label: 'Platforms',
        values: {
          perplexity: 'Web, iOS, API',
          chatgpt: 'Web, iOS, Android, API'
        }
      },
      {
        label: 'Integrations',
        values: {
          perplexity: 'Slack, Microsoft 365, Google Drive, Notion',
          chatgpt: 'Slack, Microsoft 365, Google Drive, GitHub, Zapier'
        }
      },
      {
        label: 'Use cases',
        values: {
          perplexity: 'Research, literature review, fact-checking a claim, cited lookup',
          chatgpt: 'Writing, drafting, rewriting, coding, images, voice, data analysis'
        }
      },
      {
        label: 'Limitations',
        values: {
          perplexity:
            'Not a drafting tool; a low daily search limit; it will still occasionally misread a source',
          chatgpt:
            'Citations only when browsing is enabled; opaque limits; subscription excludes API'
        }
      },
      {
        label: 'Core design',
        values: {
          perplexity: 'Answer engine: searches, then answers with sources',
          chatgpt: 'Assistant: you prompt, it responds, browsing is optional'
        }
      },
      {
        label: 'Deep research mode',
        values: {
          perplexity: 'Yes, its strongest feature',
          chatgpt: 'Available, less central to the product'
        }
      }
    ],
    faq: [
      {
        q: 'Is Perplexity just a search engine with a chat box?',
        a: 'Effectively, yes, and that is a strength rather than a weakness. The difference from a search engine is that it synthesises an answer rather than returning links, and it shows the sources so you can check the synthesis.'
      },
      {
        q: 'Can I use ChatGPT for research instead?',
        a: 'You can, and with browsing enabled it will cite sources. The difference is that citation is one mode rather than the whole design, so you spend more effort turning it on and interpreting what it searched for.'
      },
      {
        q: 'Which is more accurate?',
        a: 'Neither is reliably more accurate, and both will occasionally misread a source. Perplexity is easier to catch being wrong, because the citation sits right next to the claim.'
      }
    ]
  },
  {
    slug: 'github-copilot-vs-codeium',
    title: 'GitHub Copilot vs Windsurf (formerly Codeium)',
    tools: ['github-copilot', 'codeium'],
    updatedAt: '2026-09-26',
    intro:
      'The two coding assistants to compare today are GitHub Copilot and Windsurf. The second was long known as Codeium, was renamed, and was acquired. The rebrand matters when you are following documentation or comparing pricing, so it is called out here rather than left as a stale name.',
    verdict:
      'Choose Copilot if your work already lives in GitHub, because its issue, pull request, and Actions integration is the reason it is the default. Choose Windsurf if you want an editor built around an agent that plans and applies multi-file changes, or if you want completion at no cost. For plain autocomplete in a third-party editor, Copilot is the safer default.',
    rows: [
      {
        label: 'Best for',
        values: {
          'github-copilot': 'Teams whose process already lives in GitHub',
          codeium: 'Free-first completion, or an agent-first editor'
        }
      },
      {
        label: 'Models',
        values: {
          'github-copilot': 'Multiple providers, selectable per request',
          codeium: 'Multiple providers, with newer models on higher tiers'
        }
      },
      {
        label: 'Context',
        values: {
          'github-copilot':
            'The open file plus repository context; strong for single-file work',
          codeium:
            'Repository-wide indexing, which is the point of an agent-first editor'
        }
      },
      {
        label: 'Pricing',
        values: {
          'github-copilot':
            'Free, Pro around 10 USD/month, Pro+ around 39, business tiers above',
          codeium:
            'Free completion, with agent requests metered on paid plans'
        }
      },
      {
        label: 'Free plan',
        values: {
          'github-copilot': 'Yes, with monthly completion and chat quotas',
          codeium: 'Yes, and the completion allowance is the most generous available'
        }
      },
      {
        label: 'API',
        values: {
          'github-copilot': 'Copilot API for enterprise, plus a VS Code extension API',
          codeium:
            'The original assistant exposed an API; the current editor product is not documented as a public API'
        }
      },
      {
        label: 'Platforms',
        values: {
          'github-copilot': 'Any editor with a plugin, plus web',
          codeium: 'Its own editor on macOS, Windows, and Linux, plus plugins'
        }
      },
      {
        label: 'Integrations',
        values: {
          'github-copilot': 'GitHub issues, pull requests, Actions, VS Code, JetBrains',
          codeium: 'VS Code, JetBrains, Neovim, standard GitHub sync'
        }
      },
      {
        label: 'Use cases',
        values: {
          'github-copilot': 'Completion, chat, review, agent mode, issue delegation',
          codeium: 'Completion, chat, agent across the codebase, background agents'
        }
      },
      {
        label: 'Limitations',
        values: {
          'github-copilot':
            'Completion drops outside mainstream languages; quotas bind; repository context is limited',
          codeium:
            'The rebrand and acquisition left the product in flux; agent credits are metered; smaller integration surface'
        }
      },
      {
        label: 'Formerly known as',
        values: {
          'github-copilot': 'Not applicable',
          codeium: 'Codeium, renamed to Windsurf after acquisition by Cognition'
        }
      },
      {
        label: 'Product shape',
        values: {
          'github-copilot': 'Assistant layered onto your existing editor and GitHub workflow',
          codeium: 'An AI-native editor with the agent as the centre of it'
        }
      }
    ],
    faq: [
      {
        q: 'Is Windsurf the same product as Codeium?',
        a: 'Yes. Codeium was renamed to Windsurf, and the company was acquired by Cognition. The original codeium.com entry point now redirects, so older tutorials and links refer to the current name.'
      },
      {
        q: 'Which is better for a team already on GitHub?',
        a: 'Copilot. Its value is not the completion but the issue and pull request workflow, and no amount of editor automation substitutes for that when your process is already in GitHub.'
      },
      {
        q: 'Can I use either without switching editors?',
        a: 'Copilot, yes: it has plugins for the major editors. Windsurf is editor-first, though it does ship plugins for VS Code and JetBrains.'
      }
    ]
  },
  {
    slug: 'midjourney-vs-canva',
    title: 'Midjourney vs Canva',
    tools: ['midjourney', 'canva'],
    updatedAt: '2026-09-26',
    intro:
      'These are frequently compared and are almost entirely different products. Midjourney generates images from prompts. Canva is a design platform that added generation to it. Comparing them as substitutes for one another is a category error, so this page is here to explain which one you actually need.',
    verdict:
      'Use Midjourney when the image itself is the deliverable and quality matters more than layout. Use Canva when the image is a component of a larger design asset — a social post, a slide, a banner — and you need the finished layout as well. Teams usually end up needing both, and the honest comparison is that they are not competitors.',
    rows: [
      {
        label: 'Best for',
        values: {
          midjourney: 'Hero imagery, concept art, anything where the image is the point',
          canva: 'Marketing assets produced at volume by non-designers'
        }
      },
      {
        label: 'Models',
        values: {
          midjourney: 'A closed image model tuned for aesthetics',
          canva:
            'A design platform using third-party and first-party image models inside it'
        }
      },
      {
        label: 'Context',
        values: {
          midjourney: 'Style and character references for consistency across a set',
          canva: 'Brand kit for consistency at the layout level'
        }
      },
      {
        label: 'Pricing',
        values: {
          midjourney:
            'Subscription only, roughly 10 to 120 USD/month across four tiers, with no permanent free plan',
          canva: 'Free tier, with Pro and Business above'
        }
      },
      {
        label: 'Free plan',
        values: {
          midjourney: 'None permanent; trials have been offered and are not guaranteed',
          canva: 'Yes, with limited AI generation'
        }
      },
      {
        label: 'API',
        values: {
          midjourney: 'Not open to the public; automation on higher tiers only',
          canva: 'Connect and Design APIs for programmatic generation'
        }
      },
      {
        label: 'Platforms',
        values: {
          midjourney: 'Web, running inside Discord',
          canva: 'Web, iOS, Android, macOS, Windows'
        }
      },
      {
        label: 'Integrations',
        values: {
          midjourney: 'Discord only, which is the main ergonomic cost',
          canva: 'Google Drive, Dropbox, Slack, HubSpot, Canva Apps'
        }
      },
      {
        label: 'Use cases',
        values: {
          midjourney: 'Image generation, style-consistent series, character consistency',
          canva:
            'Social posts, presentations, video editing, brand asset production, bulk resizing'
        }
      },
      {
        label: 'Limitations',
        values: {
          midjourney:
            'Runs inside Discord; no permanent free plan; no public API; imprecise prompt control against local open models',
          canva:
            'Template-driven output is recognisable as such; limited control for design systems; AI quotas on lower tiers'
        }
      },
      {
        label: 'Output is editable afterwards',
        values: {
          midjourney: 'No. It is a finished raster image',
          canva: 'Yes. Every element stays editable'
        }
      }
    ],
    faq: [
      {
        q: 'Can Canva replace Midjourney?',
        a: 'For layout work, yes. For image quality, no. Canva generates perfectly serviceable imagery inside an editable design, which is what most marketing teams actually need, and it will not produce the standalone image quality Midjourney is known for.'
      },
      {
        q: 'Is Midjourney hard to use because it is in Discord?',
        a: 'It is a genuine ergonomic cost. It rewards learning the vocabulary, and there is a large community documenting which prompt patterns work, but for someone who just needs a layout it is the wrong tool.'
      },
      {
        q: 'Which one should a small business buy?',
        a: 'Canva, almost always. The bottleneck in small-business design is layout and volume rather than image quality, and Canva resolves that with a free tier that is genuinely usable.'
      }
    ]
  }
];

export const comparisonBySlug = new Map(COMPARISONS.map((c) => [c.slug, c]));

export function getComparison(slug: string): Comparison | undefined {
  return comparisonBySlug.get(slug);
}

export function comparisonsForTool(toolSlug: string): Comparison[] {
  return COMPARISONS.filter((c) => c.tools.includes(toolSlug));
}

export function compareNames(comparison: Comparison): string {
  return comparison.tools.map((slug) => slug.replace(/-/g, ' ')).join(' vs ');
}

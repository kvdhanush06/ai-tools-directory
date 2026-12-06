import type { Tool } from './types.ts';

type DocumentedInteroperability = {
  protocol: 'mcp' | 'a2a' | 'rest' | 'openapi' | 'plugin';
  role: 'client' | 'server' | 'host' | 'gateway' | 'registry' | 'agent';
  documentationUrl: string;
  sourceTitle: string;
  publisher: string;
  locator: string;
  evidenceId: string;
  version?: string;
  transport?: string[];
};

function documentedInteroperability(entries: DocumentedInteroperability[]): Pick<Tool, 'interoperability' | 'fieldClaims'> {
  const interoperability = entries.map(({ protocol, role, documentationUrl, evidenceId, version, transport }) => ({
    protocol, role, official: true, documentationUrl, evidenceIds: [evidenceId],
    ...(version ? { version } : {}), ...(transport ? { transport } : {})
  }));
  const fieldClaims = entries.map((entry, index) => {
    const record = interoperability[index];
    return {
      fieldPath: `interoperability.${index}`,
      status: 'vendor-stated' as const,
      nextReviewAt: '2027-03-06',
      evidence: [{
        id: entry.evidenceId,
        sourceUrl: entry.documentationUrl,
        sourceTitle: entry.sourceTitle,
        sourceType: 'official-documentation' as const,
        publisher: entry.publisher,
        locator: entry.locator,
        observedValue: JSON.stringify(record),
        firstObservedAt: '2026-12-06',
        lastCheckedAt: '2026-12-06',
        status: 'vendor-stated' as const,
        method: 'Official vendor documentation review',
        confidence: 'high' as const
      }]
    };
  });
  return { interoperability, fieldClaims };
}

/**
 * Editorial note on data accuracy
 * -------------------------------
 * The legacy `verifiedAt` date and `needsVerification` flag are record-level
 * metadata. Use `fieldClaims` to record sources, check dates, and next review
 * dates for individual facts. See the project README and TASK checklist.
 *
 * Where a figure is not confidently known, the price is recorded as
 * 'See pricing page' rather than guessed.
 */

const tools: Tool[] = [
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    logo: undefined,
    website: 'https://chatgpt.com',
    pricingUrl: 'https://openai.com/chatgpt/pricing',
    description:
      'ChatGPT is OpenAI’s general-purpose assistant and the most widely used consumer AI product. It handles writing, analysis, coding, file handling, image generation, and web-grounded answers through one interface, and it exposes those same capabilities through an API that most competing products imitate. The free tier is genuinely usable rather than a demo.',
    tagline: 'The general-purpose AI assistant for writing, coding, and analysis.',
    category: 'research',
    subcategory: 'ai-assistants',
    useCases: ['writing', 'coding', 'research', 'data-analysis', 'image-generation'],
    pricing: 'freemium',
    pricingNote:
      'Free tier available. Paid tiers add higher message limits, file uploads, memory, and priority access during peak hours. API usage is billed separately from the ChatGPT subscription.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Conversational access', 'Limited file uploads', 'Image generation'],
        limits: 'Message caps that vary by model and demand'
      },
      {
        name: 'Plus',
        price: '$20',
        period: 'month',
        highlights: ['Higher message limits', 'Advanced voice mode', 'File and project handling']
      },
      {
        name: 'Pro',
        price: '$200',
        period: 'month',
        highlights: ['Highest limits', 'Priority access at peak times', 'Extended reasoning']
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Admin controls', 'No training on business data', 'Seat management']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['SSO and SCIM', 'Compliance options', 'Custom retention policies']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — usable without payment, with lower message limits.',
    trial: false,
    trialNote: 'No time-limited trial; the free plan serves that purpose.',
    platforms: ['web', 'ios', 'android', 'api'],
    api: true,
    apiNote: 'Official REST API with streaming, tool calling, and vision support.',
    integrations: ['Slack', 'Microsoft 365', 'Google Drive', 'GitHub', 'Zapier'],
    targetUsers: ['students', 'developers', 'marketers', 'researchers', 'startups', 'small-business'],
    features: [
      'Conversational assistant with persistent threads',
      'Web-grounded answers with citations',
      'Image generation and image understanding',
      'File analysis across PDFs, spreadsheets, and documents',
      'Code execution in a sandbox',
      'Voice mode',
      'Custom GPTs and shared projects',
      'Developer API with function calling'
    ],
    alternatives: ['claude', 'perplexity'],
    competitors: ['Google Gemini', 'Microsoft Copilot'],
    pros: [
      'Broadest capability coverage in a single product',
      'Free tier is genuinely usable rather than a time-boxed demo',
      'Largest ecosystem of integrations and third-party tooling',
      'API maturity and model range make it the default backend for new products'
    ],
    limitations: [
      'Message limits on lower tiers are opaque and change with demand',
      'Paid subscription does not include API usage, which is a common budgeting surprise',
      'Style and tone are deliberately generic, so long-form voice work usually needs heavy editing',
      'Some features are gated behind the top tiers only'
    ],
    company: 'OpenAI',
    country: 'United States',
    launched: '2022-11-30',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 1,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'claude',
    name: 'Claude',
    website: 'https://claude.ai',
    pricingUrl: 'https://claude.com/pricing',
    description:
      'Claude is Anthropic’s assistant, built around long-context document work and careful instruction following. It holds very large documents in one conversation without losing track of earlier material, which makes it the default choice for reviewing contracts, specs, and long transcripts. It is also the strongest option available for writing that needs to sound like a specific person rather than a language model.',
    tagline: 'An assistant built for long documents, careful reasoning, and writing that holds a voice.',
    category: 'research',
    subcategory: 'ai-assistants',
    useCases: ['writing', 'coding', 'research', 'data-analysis', 'knowledge-management'],
    pricing: 'freemium',
    pricingNote:
      'Free tier available. Paid tiers raise limits and add Projects, which lets you upload a large document set and reuse it across conversations.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Full model access', 'Limited conversation length']
      },
      {
        name: 'Pro',
        price: '$20',
        period: 'month',
        highlights: ['Higher usage limits', 'Projects with file uploads']
      },
      {
        name: 'Max',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Substantially higher limits', 'Larger context for heavy documents']
      },
      {
        name: 'Team',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Shared workspace', 'Central billing', 'Admin controls']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['SSO', 'Compliance review', 'Custom terms']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — full model access with lower message limits.',
    trial: false,
    trialNote: 'No time-limited trial; the free plan serves that purpose.',
    platforms: ['web', 'ios', 'android', 'api'],
    api: true,
    apiNote: 'Official Messages API with prompt caching and a batch endpoint.',
    integrations: ['Slack', 'Google Drive', 'GitHub', 'Salesforce', 'Zapier'],
    targetUsers: ['developers', 'researchers', 'students', 'startups', 'content-creators'],
    features: [
      'Very large context window for whole-document review',
      'Artifacts for standalone documents, code, and diagrams',
      'Projects for reusable document collections',
      'Strong instruction following and structured output',
      'Vision input for images and PDFs',
      'Developer API with prompt caching'
    ],
    alternatives: ['chatgpt', 'perplexity'],
    competitors: ['Google Gemini', 'Microsoft Copilot'],
    pros: [
      'Best-in-class long-document handling',
      'Reliably follows complex, multi-constraint instructions',
      'Output is more natural and less generic than most competitors',
      'Generous free tier relative to capability'
    ],
    limitations: [
      'No built-in web search with citations in the consumer product',
      'No image generation',
      'Fewer third-party integrations than ChatGPT',
      'Usage limits on lower tiers can still interrupt long sessions'
    ],
    company: 'Anthropic',
    country: 'United States',
    launched: '2023-03-14',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 2,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'perplexity',
    name: 'Perplexity',
    website: 'https://www.perplexity.ai',
    pricingUrl: 'https://www.perplexity.ai/pro',
    description:
      'Perplexity is an answer engine rather than a chat assistant. Every factual claim is rendered with a numbered citation that opens the source, which makes it the practical choice when you need to be able to check the answer rather than trust it. It also exposes the search and retrieval steps, so you can see what it looked at.',
    tagline: 'An answer engine that shows its sources for every claim it makes.',
    category: 'research',
    subcategory: 'answer-engines',
    useCases: ['research', 'writing', 'data-analysis'],
    pricing: 'freemium',
    pricingNote:
      'Free tier available with a daily search allowance. Pro raises limits and adds deeper research modes and file analysis.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Cited web answers', 'Limited daily searches']
      },
      {
        name: 'Pro',
        price: '$20',
        period: 'month',
        highlights: ['Higher search limits', 'Research modes', 'File uploads']
      },
      {
        name: 'Enterprise Pro',
        price: 'Custom',
        period: 'custom',
        highlights: ['Team controls', 'Compliance options']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — with a limited number of searches per day.',
    trial: false,
    trialNote: 'No time-limited trial; the free plan serves that purpose.',
    platforms: ['web', 'ios', 'api'],
    api: true,
    apiNote: 'Official search and chat API, billed per request.',
    integrations: ['Slack', 'Microsoft 365', 'Google Drive', 'Notion'],
    targetUsers: ['researchers', 'marketers', 'students', 'startups'],
    features: [
      'Numbered citations on every factual claim',
      'Multiple search modes including deep research',
      'File and PDF analysis',
      'Spaces for organising recurring research threads',
      'Search and chat API'
    ],
    alternatives: ['chatgpt', 'claude'],
    competitors: ['Google NotebookLM', 'Brave Search'],
    pros: [
      'Citations make answers verifiable, which is the whole point',
      'Shows its sources and search steps transparently',
      'Fast and purpose-built for lookups rather than general chat',
      'Generous free allowance for casual research'
    ],
    limitations: [
      'Not a general-purpose assistant for drafting or long-form work',
      'It will still occasionally misread a source',
      'Fewer capabilities outside search, such as no image generation',
      'Free search limits are low enough to interrupt regular use'
    ],
    company: 'Perplexity AI',
    country: 'United States',
    launched: '2022-08',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 3,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'gemini',
    name: 'Gemini',
    website: 'https://gemini.google.com',
    pricingUrl: 'https://one.google.com/about/google-ai-plans/',
    description:
      'Gemini is Google’s assistant, and its distinguishing feature is reach into Google’s own services: it works directly against Gmail, Drive, Docs, and Maps, and it handles a very large context window across text, images, audio, and video. For research inside a Google account it is the most connected product available; for pure writing quality most reviewers still prefer a dedicated assistant.',
    tagline: 'Google’s assistant, wired into Gmail, Drive, Docs, and Maps.',
    category: 'research',
    subcategory: 'ai-assistants',
    useCases: ['writing', 'research', 'coding', 'data-analysis', 'image-generation', 'meetings'],
    pricing: 'freemium',
    pricingNote:
      'Free tier available. Paid access is bundled into Google AI plans alongside Google One storage, so the marginal cost of the assistant is lower than a standalone subscription if you already buy storage.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Full model access with limits', 'Google service connections', 'File and image input']
      },
      {
        name: 'Google AI Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Higher usage limits', 'Larger context allowances', 'Bundled with Google One storage'],
        limits: 'Bundled with Google One, so price depends on the storage tier'
      },
      {
        name: 'Google AI Ultra',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Highest limits', 'Largest context', 'Early access to new models'],
        limits: 'Bundled with Google One, so price depends on the storage tier'
      },
      {
        name: 'Vertex AI',
        price: 'Custom',
        period: 'custom',
        highlights: ['Enterprise deployment', 'Data residency options', 'Fine-tuning']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — usable without payment, with usage limits that reset.',
    trial: false,
    trialNote: 'No time-limited trial; the free tier serves that purpose.',
    platforms: ['web', 'ios', 'android', 'api'],
    api: true,
    apiNote:
      'Official Gemini API, also available through Google Cloud Vertex AI for enterprise deployment.',
    integrations: ['Gmail', 'Google Drive', 'Google Docs', 'Google Maps', 'Google Calendar', 'YouTube'],
    targetUsers: ['students', 'developers', 'marketers', 'researchers', 'startups', 'agencies'],
    features: [
      'Very large context window across text, image, audio, and video',
      'Direct connections to Gmail, Drive, Docs, and Maps',
      'Multimodal input and output',
      'Image generation',
      'Deep Research mode for long multi-step research',
      'Notebook-style output for analysis',
      'Gemini API and Vertex AI for developers'
    ],
    alternatives: ['chatgpt', 'claude', 'perplexity', 'notion-ai'],
    pros: [
      'Deepest integration with Google Workspace of any assistant',
      'Very large context window, including video input',
      'Paid tiers bundle with Google One storage, lowering the marginal cost',
      'Free tier is genuinely usable with real limits',
      'Vertex AI provides a genuine enterprise deployment path'
    ],
    limitations: [
      'Most value requires living in a Google account, which is not always acceptable',
      'Writing output is generally considered less refined than the dedicated alternatives',
      'Bundled pricing is hard to reason about because it depends on the storage tier',
      'Privacy-sensitive users should note how much account context is available to the assistant'
    ],
    company: 'Google',
    country: 'United States',
    launched: '2023-02-08',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 4,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'github-copilot',
    name: 'GitHub Copilot',
    website: 'https://github.com/features/copilot',
    pricingUrl: 'https://github.com/features/copilot/plans',
    description:
      'GitHub Copilot is the most widely deployed coding assistant. It works in the editor for completion and chat, in pull requests for review, and on the command line and in GitHub issues for delegation. Because it is trained against GitHub’s public code, the completion quality in mainstream languages is strong without much setup.',
    tagline: 'AI pair programming across your editor, terminal, pull requests, and issues.',
    category: 'developer',
    subcategory: 'code-assistants',
    useCases: ['coding', 'app-development', 'data-analysis'],
    pricing: 'freemium',
    pricingNote:
      'Free tier available with monthly completion and chat allowances. Paid tiers raise limits and add agentic features and organisation policy controls.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Code completion', 'Chat', 'Limited monthly requests'],
        limits: 'Monthly completion and chat quotas'
      },
      {
        name: 'Pro',
        price: '$10',
        period: 'month',
        highlights: ['Higher request limits', 'Premium model access', 'Agent mode']
      },
      {
        name: 'Pro+',
        price: '$39',
        period: 'month',
        highlights: ['Substantially higher limits', 'All premium models']
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Organisation policy management', 'Centralised billing', 'Audit logs']
      },
      {
        name: 'Enterprise',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Knowledge bases', 'Custom policies', 'SAML SSO']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — with monthly completion and chat quotas.',
    trial: false,
    trialNote: 'No time-limited trial; the free plan serves that purpose.',
    platforms: ['web', 'api'],
    api: true,
    apiNote: 'Copilot API available to Enterprise customers, plus a VS Code extension API.',
    integrations: ['VS Code', 'JetBrains', 'Neovim', 'GitHub', 'GitHub CLI', 'Visual Studio'],
    ...documentedInteroperability([{ protocol: 'mcp', role: 'client',
      documentationUrl: 'https://docs.github.com/en/copilot/concepts/customizations/mcp',
      sourceTitle: 'Model Context Protocol (MCP)', publisher: 'GitHub',
      locator: 'GitHub documents connecting Copilot surfaces to external MCP servers.',
      evidenceId: 'github-copilot-mcp-docs-20261206' }]),
    targetUsers: ['developers', 'startups', 'agencies'],
    features: [
      'Inline code completion in the editor',
      'Editor chat with repository context',
      'Agent mode for multi-file changes',
      'Pull request review summaries and suggestions',
      'Issue and pull request delegation',
      'Command-line agent',
      'Organisation policy and audit controls'
    ],
    alternatives: ['codeium', 'claude'],
    competitors: ['Cursor', 'Tabnine'],
    pros: [
      'First-class integration with GitHub issues, PRs, and Actions',
      'Works in every major editor, not just one',
      'Free tier is enough to evaluate properly',
      'Agent mode handles multi-file changes without manual stitching'
    ],
    limitations: [
      'Completion quality drops noticeably outside mainstream languages',
      'Repository context is limited compared with dedicated agentic tools',
      'Usage quotas can be reached mid-task on lower tiers',
      'Requires a paid tier for anything beyond completion in some teams'
    ],
    company: 'GitHub (Microsoft)',
    country: 'United States',
    launched: '2021-06-29',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 6,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'notebooklm',
    name: 'NotebookLM',
    website: 'https://notebooklm.google.com',
    pricingUrl: 'https://one.google.com/about/google-ai-plans/',
    description:
      'NotebookLM is Google’s source-grounded research tool, and its defining constraint is that it answers from a defined set of documents you upload rather than from the open web. That single design decision is what makes it different from a general assistant: it cites the specific page of your own source, so a claim can be traced to a paragraph rather than to a search result.',
    tagline: 'Research answers grounded strictly in the documents you upload, with citations to the page.',
    category: 'research',
    subcategory: 'answer-engines',
    useCases: ['research', 'writing', 'knowledge-management', 'meetings'],
    pricing: 'freemium',
    pricingNote:
      'Free with limits on notebook count and source volume. Higher allowances come bundled into Google AI plans alongside Google One storage, so the marginal cost depends on the storage tier you would buy anyway.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Several notebooks', 'Document, PDF, and link sources', 'Audio overviews on higher tiers']
      },
      {
        name: 'Google AI Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['More notebooks and sources', 'Higher usage limits', 'Bundled with Google One storage'],
        limits: 'Bundled with Google One, so price depends on the storage tier'
      },
      {
        name: 'Google AI Ultra',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Highest limits', 'Largest source allowances', 'Early access to new features'],
        limits: 'Bundled with Google One, so price depends on the storage tier'
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — usable at no cost with limits on notebook and source volume.',
    trial: false,
    trialNote: 'No time-limited trial; the free tier serves that purpose.',
    platforms: ['web', 'ios', 'android'],
    api: false,
    apiNote: 'No general public API. It is a Google-hosted workspace product rather than a developer service.',
    integrations: ['Google Drive', 'Google Docs', 'Google Slides', 'YouTube', 'Web links', 'Pasted text'],
    targetUsers: ['students', 'researchers', 'educators', 'content-creators', 'startups', 'agencies'],
    features: [
      'Answers grounded strictly in uploaded sources',
      'Inline citations pointing to the specific source passage',
      'Audio overview that generates a spoken summary of a notebook',
      'Source-grounded chat with no open-web search',
      'Support for PDFs, documents, slides, links, and pasted text',
      'Notebook sharing with per-notebook permissions',
      'Outline and study-guide generation from a corpus'
    ],
    alternatives: ['perplexity', 'claude', 'chatgpt', 'gemini'],
    pros: [
      'Answers can only come from your own sources, which removes hallucination as a category',
      'Citations point to the exact passage rather than a search result',
      'Audio overviews turn a document set into something you can listen to on a walk',
      'Free tier is genuinely usable for a single project'
    ],
    limitations: [
      'Cannot search the open web, so it is the wrong tool for finding sources',
      'Only as good as what you upload; a thin corpus produces confident thin answers',
      'Notebook and source limits on the free tier bind quickly on a large collection',
      'Bundled pricing is hard to reason about because it depends on the storage tier'
    ],
    company: 'Google',
    country: 'United States',
    launched: '2023-11-09',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 36,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'codeium',
    name: 'Windsurf',
    previousNames: ['Codeium'],
    website: 'https://windsurf.com',
    pricingUrl: 'https://windsurf.com/pricing',
    description:
      'This listing previously covered Codeium, which now trades as Windsurf after being acquired by Cognition. The product is an AI-native editor with an agent that plans and applies changes across a codebase, alongside the completion and chat features the original free coding assistant was known for. The free completion tier remains one of the more generous in the category.',
    tagline: 'An AI-native editor with an agent that plans and applies multi-file changes.',
    category: 'developer',
    subcategory: 'code-assistants',
    useCases: ['coding', 'app-development'],
    pricing: 'freemium',
    pricingNote:
      'Originally positioned as a free coding assistant. The current product is an AI-native editor with agentic features, and its commercial terms are listed here for review because the pricing model changed after the acquisition.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Code completion', 'Limited agent credits']
      },
      {
        name: 'Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Higher agent credits', 'Full agent access']
      },
      {
        name: 'Teams',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Admin controls', 'Central billing']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — completion remains free; agent usage is metered.',
    trial: false,
    trialNote: 'No time-limited trial reported.',
    platforms: ['web', 'macos', 'windows', 'linux'],
    api: false,
    apiNote: 'The original free assistant exposed an API; the current editor product is not documented as a public API.',
    integrations: ['VS Code', 'JetBrains', 'Neovim', 'GitHub'],
    targetUsers: ['developers', 'startups'],
    features: [
      'Agent that plans and applies multi-file edits',
      'Inline code completion',
      'Editor chat with codebase context',
      'Free completion tier',
      'JetBrains and VS Code plugin support'
    ],
    alternatives: ['github-copilot', 'claude'],
    competitors: ['Cursor', 'Tabnine'],
    pros: [
      'Free completion tier is far more generous than most competitors',
      'Agent applies coherent multi-file changes rather than single suggestions',
      'Editor is built around the agent rather than bolting one on'
    ],
    limitations: [
      'The rebrand and acquisition left the product and its documentation in flux',
      'Agent credit limits make heavy use expensive on paid tiers',
      'Smaller integration surface than GitHub Copilot',
      'The previous codeium.com entry point now redirects here, so older links need updating'
    ],
    company: 'Cognition',
    country: 'United States',
    launched: '2022-08',
    openSource: false,
    screenshots: undefined,
    status: 'renamed',
    statusNote:
      'Originally listed as Codeium. The assistant was renamed to Windsurf and the company was acquired by Cognition; the URL is retained for continuity.',
    editorRank: 32,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'midjourney',
    name: 'Midjourney',
    website: 'https://www.midjourney.com',
    pricingUrl: 'https://docs.midjourney.com/hc/en-us/articles/27870484032411',
    description:
      'Midjourney is the reference tool for aesthetic image generation, and the reason most visual AI work looks the way it does. It is Discord-based rather than a web app, which is a real ergonomic cost that most people accept in exchange for output quality. Style references and character consistency are its differentiators for series work.',
    tagline: 'The reference tool for aesthetic image generation, run through Discord.',
    category: 'design',
    subcategory: 'image-generators',
    useCases: ['image-generation', 'design'],
    pricing: 'paid',
    pricingNote: 'No permanent free tier. Paid plans are monthly and are cancelled rather than converted to a free plan if unused.',
    pricingTiers: [
      {
        name: 'Basic',
        price: '$10',
        period: 'month',
        highlights: ['Around 200 images', 'Standard generation speed', 'General commercial terms'],
        limits: 'Concurrent job limit of 3'
      },
      {
        name: 'Standard',
        price: '$30',
        period: 'month',
        highlights: ['Around 900 images', 'Fast mode', 'Stealth mode']
      },
      {
        name: 'Pro',
        price: '$60',
        period: 'month',
        highlights: ['Around 1500 images', 'Fast mode', 'Stealth mode']
      },
      {
        name: 'Mega',
        price: '$120',
        period: 'month',
        highlights: ['Around 3000 images', 'Priority access']
      }
    ],
    freePlan: false,
    freePlanNote: 'No permanent free plan. Trials have been offered during peak periods and are not guaranteed.',
    trial: false,
    trialNote: 'Occasional free trial during promotional periods only.',
    platforms: ['web'],
    api: false,
    apiNote: 'Automation is available on higher tiers only; the public API is not generally open.',
    integrations: ['Discord'],
    targetUsers: ['designers', 'content-creators', 'agencies', 'startups'],
    features: [
      'High aesthetic quality text-to-image generation',
      'Style reference for consistent look across a set',
      'Character reference for recurring subjects',
      'Inpainting and outpainting',
      'Upscaling and variation tools',
      'Private stealth mode on higher tiers'
    ],
    alternatives: [],
    competitors: ['OpenAI DALL·E', 'Stable Diffusion', 'Ideogram', 'Leonardo.Ai'],
    pros: [
      'Consistently the strongest default aesthetic output',
      'Style and character references make series work coherent',
      'Fast iteration on higher tiers',
      'Large community means prompt patterns are well documented'
    ],
    limitations: [
      'Runs inside Discord, which is genuinely awkward for professional workflows',
      'No permanent free tier',
      'No public API for programmatic use at most tiers',
      'Precise prompt control is weaker than open models running locally'
    ],
    company: 'Midjourney',
    country: 'United States',
    launched: '2022-07-16',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 5,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'notion-ai',
    name: 'Notion AI',
    website: 'https://www.notion.so/product/ai',
    pricingUrl: 'https://www.notion.com/pricing',
    description:
      'Notion AI works across the workspace you already maintain, which is the whole point: it queries your existing pages and databases rather than a separate document pile. That makes it genuinely useful for internal questions, meeting-note summarisation, and first drafts that land in the right place. It is a feature of Notion rather than a separate product.',
    tagline: 'AI writing and workspace search inside the Notion pages your team already keeps.',
    category: 'productivity',
    subcategory: 'knowledge-workspaces',
    useCases: ['knowledge-management', 'writing', 'meetings', 'research'],
    pricing: 'freemium',
    pricingNote:
      'Notion itself is free for individuals. AI capabilities are bundled into paid plans and are also available as an add-on, and the exact entitlement depends on the Notion plan tier.',
    pricingTiers: [
      {
        name: 'Notion Free',
        price: '$0',
        period: 'month',
        highlights: ['Workspace and databases', 'Limited AI trial credit']
      },
      {
        name: 'Notion Plus',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Longer page history', 'File uploads', 'AI with limits']
      },
      {
        name: 'Notion Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['AI included with higher limits', 'SAML SSO', 'Audit log']
      },
      {
        name: 'Notion Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['Advanced security', 'SCIM', 'Priority support']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — Notion itself is free; AI capability is limited without a paid plan.',
    trial: false,
    trialNote: 'AI trial credit is offered to new workspaces rather than as a timed trial.',
    platforms: ['web', 'ios', 'android', 'api'],
    api: true,
    apiNote: 'Notion API available; AI features are exposed through the API on eligible plans.',
    integrations: ['Slack', 'Google Drive', 'GitHub', 'Jira', 'Linear', 'Zapier'],
    targetUsers: ['students', 'startups', 'product-managers', 'small-business', 'agencies'],
    features: [
      'Answers questions across the whole workspace',
      'Drafting and rewriting inside any page',
      'Meeting-notes summarisation',
      'Database autofill for structured fields',
      'Translation and tone adjustment',
      'AI agents configurable per workspace'
    ],
    alternatives: ['miro'],
    competitors: ['Zoom AI', 'Mem'],
    pros: [
      'Operates on documents the team already maintains, so there is nothing new to adopt',
      'Database autofill turns unstructured notes into structured records',
      'Included inside a workspace many teams already pay for',
      'Per-workspace agents can be scoped to a team’s own knowledge'
    ],
    limitations: [
      'AI is an add-on to a broader product, so you adopt Notion to get it',
      'Retrieval quality degrades when a workspace is poorly structured',
      'Answer quality depends entirely on how well the knowledge base is maintained',
      'Offline and mobile experience lags the desktop app'
    ],
    company: 'Notion Labs',
    country: 'United States',
    launched: '2023-08-30',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 8,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'canva',
    name: 'Canva',
    website: 'https://www.canva.com',
    pricingUrl: 'https://www.canva.com/pricing/',
    description:
      'Canva is a design platform for people who are not designers, and its AI features are built around that assumption: Magic Design turns a prompt into an editable layout, Magic Write drafts copy inside the element, and Magic Studio handles resizing across formats. The value is speed on social and marketing assets, not fine control.',
    tagline: 'Template-driven design with AI that turns a prompt into an editable layout.',
    category: 'design',
    subcategory: 'design-platforms',
    useCases: ['design', 'content-marketing', 'social-media', 'presentations', 'image-generation'],
    pricing: 'freemium',
    pricingNote:
      'Free tier with a large template library. Paid tiers add premium assets, brand controls, background removal, and higher AI generation limits.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Full template library', 'Limited AI generation']
      },
      {
        name: 'Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Premium assets', 'Brand kit', 'Magic Studio tools']
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Brand controls and approvals', 'Team templates', 'SSO']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['Licence management', 'Audit logs', 'Admin controls']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — substantial functionality without payment.',
    trial: false,
    trialNote: 'No time-limited trial; the free plan is durable.',
    platforms: ['web', 'ios', 'android', 'macos', 'windows', 'api'],
    api: true,
    apiNote: 'Connect and Design APIs available for programmatic asset generation.',
    integrations: ['Google Drive', 'Dropbox', 'Slack', 'HubSpot', 'Canva Apps'],
    targetUsers: ['designers', 'marketers', 'content-creators', 'small-business', 'educators', 'agencies'],
    features: [
      'Magic Design generates layouts from a prompt',
      'Magic Write drafts copy inside a design',
      'Magic Studio resizes assets across formats',
      'Brand kits and approval workflows',
      'Background removal and image editing',
      'Video and presentation editing alongside graphics',
      'Large template and stock asset library'
    ],
    alternatives: ['figma', 'framer'],
    competitors: ['Adobe Express'],
    pros: [
      'Lowest barrier to a finished, on-brand asset of any tool listed here',
      'Magic Design output is fully editable rather than a flat image',
      'Genuinely strong free tier',
      'Brand kit and approval flow supports team use'
    ],
    limitations: [
      'Template-driven output is recognisable as template-driven',
      'Limited control for structured design systems or complex layouts',
      'AI generation quotas on free and lower tiers',
      'Large files and print production remain Canva’s weak point'
    ],
    company: 'Canva',
    country: 'Australia',
    launched: '2013-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 7,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'figma',
    name: 'Figma',
    website: 'https://www.figma.com',
    pricingUrl: 'https://www.figma.com/pricing/',
    description:
      'Figma is the collaborative design canvas that product teams actually work inside, and its AI features are aimed at the gaps in that workflow rather than at asset generation. Figma Make produces working prototypes from a prompt, and the AI features operate on the layers and components you already have.',
    tagline: 'The collaborative design canvas, with AI aimed at prototyping rather than assets.',
    category: 'design',
    subcategory: 'design-platforms',
    useCases: ['design', 'app-development'],
    pricing: 'freemium',
    pricingNote:
      'Free for personal and small-team use. Paid plans add unlimited projects, advanced prototyping, and organisation-wide admin controls. AI features are metered.',
    pricingTiers: [
      {
        name: 'Starter',
        price: '$0',
        period: 'month',
        highlights: ['Unlimited Figma files', 'Limited collaboration', 'Metered AI']
      },
      {
        name: 'Professional',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Unlimited projects', 'Advanced prototyping', 'Shared libraries']
      },
      {
        name: 'Organization',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Admin controls', 'SAML SSO', 'SCIM', 'Audit logs']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['Advanced security', 'Custom retention', 'Enterprise support']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — unlimited Figma files and limited collaboration at no cost.',
    trial: false,
    trialNote: 'No time-limited trial; the Starter plan is durable.',
    platforms: ['web', 'ios', 'android', 'macos', 'windows', 'api'],
    api: true,
    apiNote: 'REST and Plugin APIs are mature and a large part of the product’s value.',
    integrations: ['Slack', 'Jira', 'Linear', 'GitHub', 'Notion', 'Microsoft Teams'],
    targetUsers: ['designers', 'product-managers', 'developers', 'agencies', 'startups'],
    features: [
      'Real-time multiplayer canvas',
      'Figma Make generates working prototypes from a prompt',
      'Design systems with libraries and variables',
      'Auto layout and component variants',
      'Dev Mode handoff with generated code',
      'Plugin API and extensive plugin ecosystem',
      'Branch and merge for design version control'
    ],
    alternatives: ['canva', 'framer'],
    competitors: ['Sketch', 'Adobe XD'],
    pros: [
      'The collaboration model is the reason it displaced the incumbents',
      'Dev Mode makes design-to-code handoff materially better',
      'Plugin API turns it into a platform rather than a tool',
      'Strong free tier for individuals and small teams'
    ],
    limitations: [
      'Offline support is weaker than dedicated desktop tools',
      'Large files can become slow, particularly with many components',
      'AI capability is metered and secondary to the core canvas product',
      'Advanced admin features sit behind expensive organisation tiers'
    ],
    company: 'Figma',
    country: 'United States',
    launched: '2016-09-14',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 12,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'grammarly',
    name: 'Grammarly',
    website: 'https://www.grammarly.com',
    pricingUrl: 'https://www.grammarly.com/plans',
    description:
      'Grammarly is a writing assistant that works where you already write, across the browser, desktop apps, and mobile keyboards. It has moved well past grammar into tone, clarity, and structure suggestions, and its generative rewriting is useful for routine correspondence. It is less useful for original long-form drafting, where a general assistant is a better tool.',
    tagline: 'Grammar, clarity, and tone correction wherever you already type.',
    category: 'productivity',
    subcategory: 'writing-assistants',
    useCases: ['writing', 'email'],
    pricing: 'freemium',
    pricingNote:
      'Free browser and desktop plan available. Paid plans add generative rewriting, tone matching, and cross-application suggestions.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Grammar and spell check', 'Basic suggestions']
      },
      {
        name: 'Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Generative rewriting', 'Tone and clarity suggestions', 'Full style guide']
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Team style guides', 'Admin analytics', 'SSO']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['SAML SSO', 'Audit logs', 'Custom policies']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — the free plan is a complete grammar checker.',
    trial: false,
    trialNote: 'No time-limited trial; the free plan is durable.',
    platforms: ['web', 'ios', 'android', 'macos', 'windows', 'linux', 'api'],
    api: true,
    apiNote: 'Grammarly for Developers API available on business tiers.',
    integrations: ['Chrome', 'Safari', 'Edge', 'Microsoft Word', 'Google Docs', 'Slack'],
    targetUsers: ['students', 'marketers', 'content-creators', 'customer-support', 'small-business'],
    features: [
      'Grammar, spelling, and punctuation checking',
      'Tone and clarity rewriting',
      'Style guide enforcement for teams',
      'Works across browser, desktop, and mobile keyboards',
      'Generative rewrite for routine messages',
      'Developer API for embedding checking'
    ],
    alternatives: ['jasper', 'chatgpt'],
    competitors: ['QuillBot', 'ProWritingAid'],
    pros: [
      'Runs everywhere you type, so there is no new habit to build',
      'Free plan solves the core problem properly',
      'Team style guides are genuinely useful for support and brand teams',
      'Suggestions are specific and explain the reason'
    ],
    limitations: [
      'Not a drafting tool; it improves text you have already written',
      'Can over-correct into a generic, flattened register',
      'Suggestions can feel intrusive on long documents',
      'Generative features are paywalled'
    ],
    company: 'Grammarly',
    country: 'United States',
    launched: '2009-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 9,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'runway',
    name: 'Runway',
    website: 'https://runwayml.com',
    pricingUrl: 'https://runwayml.com/pricing',
    description:
      'Runway is a production-oriented AI video suite rather than a single model. It combines generation, video-to-video transformation, motion brush, inpainting, and a real timeline editor, and it has the strongest tooling of the category for work that must be finished. Generation quality is competitive but not the sole selling point.',
    tagline: 'A production video suite combining generation, transformation, and a real timeline editor.',
    category: 'video',
    subcategory: 'video-generators',
    useCases: ['video-generation', 'video-editing', 'image-generation'],
    pricing: 'freemium',
    pricingNote:
      'Free tier with limited credits. Paid plans bill monthly credits, with an unlimited tier sold as a separate plan rather than as a higher credit balance.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Limited credits', 'Standard queue priority']
      },
      {
        name: 'Standard',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Monthly credits', 'Faster queue', 'Commercial use']
      },
      {
        name: 'Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Higher credits', 'Priority rendering', 'Advanced models']
      },
      {
        name: 'Unlimited',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Unlimited generations', 'No credit accounting']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — a small monthly credit allowance.',
    trial: false,
    trialNote: 'No time-limited trial; the free credit tier serves that purpose.',
    platforms: ['web', 'ios', 'api'],
    api: true,
    apiNote: 'Official API available on paid tiers, billed per credit.',
    integrations: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Frame.io'],
    targetUsers: ['content-creators', 'designers', 'agencies', 'marketers'],
    features: [
      'Text-to-video and image-to-video generation',
      'Video-to-video style transformation',
      'Motion brush and camera controls',
      'Inpainting and object removal',
      'Green screen and compositing',
      'Timeline editor for finishing a project',
      'API for programmatic generation'
    ],
    alternatives: ['descript'],
    competitors: ['Pika', 'Luma Dream Machine', 'OpenAI Sora'],
    pros: [
      'The only option here that pairs generation with a real editing timeline',
      'Motion brush and inpainting give genuine control rather than reroll-and-hope',
      'Strong artist-focused controls and references',
      'Desktop and API integration for existing pipelines'
    ],
    limitations: [
      'Credit model is expensive for heavy experimentation',
      'Generated clips are short',
      'Queue times vary and the unlimited tier is priced accordingly',
      'Capability varies significantly between the free and paid model sets'
    ],
    company: 'Runway',
    country: 'United States',
    launched: '2018-11-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 10,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'elevenlabs',
    name: 'ElevenLabs',
    website: 'https://elevenlabs.io',
    pricingUrl: 'https://elevenlabs.io/pricing',
    description:
      'ElevenLabs is the reference tool for synthetic speech. Its quality on expressive narration, emotional range, and cross-language consistency is the best available outside bespoke voice models, and voice cloning works from a short sample. Dubbing and sound generation are the newer additions. The licensing terms around voice cloning are worth reading carefully.',
    tagline: 'Expressive speech synthesis, voice cloning, and dubbing.',
    category: 'video',
    subcategory: 'voice-tools',
    useCases: ['audio-voice', 'video-editing', 'transcription', 'content-marketing'],
    pricing: 'freemium',
    pricingNote:
      'Free tier with a monthly character allowance. Paid plans bill by characters or minutes, with a commercial licence tier above the entry level.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Limited characters per month', 'Standard voices', 'Attribution required on some tiers']
      },
      {
        name: 'Starter',
        price: 'See pricing page',
        period: 'month',
        highlights: ['More characters', 'Commercial licence', 'More voices']
      },
      {
        name: 'Creator',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Higher character allowance', 'Voice cloning', 'Dubber access']
      },
      {
        name: 'Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Professional licence terms', 'Priority generation', 'Higher limits']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['Custom licences', 'SSO', 'Dedicated support']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — a monthly character allowance, with usage restrictions on the lowest tier.',
    trial: false,
    trialNote: 'No time-limited trial; the free tier serves that purpose.',
    platforms: ['web', 'ios', 'android', 'api'],
    api: true,
    apiNote: 'Official API for speech synthesis, dubbing, and sound generation.',
    integrations: ['Dubbing Studio', 'Premiere Pro', 'Audacity', 'Zapier', 'WordPress'],
    targetUsers: ['content-creators', 'agencies', 'educators', 'developers'],
    features: [
      'High-quality neural speech synthesis',
      'Voice cloning from a short sample',
      'Multilingual dubbing that preserves the speaker’s voice',
      'Emotion and style control',
      'Sound effect generation',
      'Speech-to-speech and isolated audio',
      'API for all of the above'
    ],
    alternatives: ['descript'],
    competitors: ['OpenAI TTS', 'PlayHT', 'Murf'],
    pros: [
      'The most natural-sounding synthesis available without a bespoke model',
      'Voice cloning works from a short sample',
      'Dubbing keeps the original speaker’s voice across languages',
      'Generous free tier for evaluation'
    ],
    limitations: [
      'Character-based billing is easy to overspend on without monitoring',
      'Voice cloning carries consent and likeness obligations the tool does not resolve for you',
      'Free-tier output carries usage restrictions',
      'Long-form narration still needs manual timing correction'
    ],
    company: 'ElevenLabs',
    country: 'United Kingdom',
    launched: '2022-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 11,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'hugging-face',
    name: 'Hugging Face',
    website: 'https://huggingface.co',
    pricingUrl: 'https://huggingface.co/pricing',
    description:
      'Hugging Face is the distribution layer for open models. Hundreds of thousands of model and dataset repositories, a Transformers library that most of the ecosystem depends on, and hosted inference endpoints for serving those models in production. If you need a specific open model or control over where inference runs, this is the platform rather than a product.',
    tagline: 'Model hub, dataset repository, and inference hosting for the open model ecosystem.',
    category: 'developer',
    subcategory: 'model-hubs',
    useCases: ['app-development', 'coding', 'model-hosting', 'data-analysis'],
    pricing: 'freemium',
    pricingNote:
      'Free for public model and dataset repositories. Paid organisation and enterprise plans add private repositories, larger storage, and dedicated inference endpoints.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Public model and dataset repos', 'Community inference', 'Transformers library']
      },
      {
        name: 'PRO',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Private repositories', 'Zero-retention inference', 'Priority compute']
      },
      {
        name: 'Team',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Shared organisation resources', 'Team access control']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['Self-hosted inference', 'SAML SSO', 'Custom SLAs']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — public repositories and community inference endpoints are free.',
    trial: false,
    trialNote: 'No time-limited trial; the free tier is durable.',
    platforms: ['web', 'api'],
    api: true,
    apiNote: 'Inference Providers API, Hub API, and the Transformers library.',
    integrations: ['GitHub', 'AWS', 'Google Cloud', 'Azure', 'Azure AI', 'PyTorch', 'TensorFlow'],
    targetUsers: ['developers', 'researchers', 'startups', 'agencies'],
    features: [
      'Model and dataset repository with versioning',
      'Transformers library for loading and running models',
      'Hosted serverless inference endpoints',
      'Model card standard for documenting behaviour and limitations',
      'Datasets library and dataset viewer',
      'Spaces for hosting demos',
      'Fine-tuning on paid compute'
    ],
    alternatives: [],
    competitors: ['Replicate', 'Together AI', 'Ollama', 'Pinecone'],
    pros: [
      'The de facto distribution point for open models',
      'Model cards force licence and limitation disclosure, which matters commercially',
      'Free tier is enough to build a real prototype',
      'Vast choice of models, including text-to-video and speech'
    ],
    limitations: [
      'No curation: model quality varies enormously and you must evaluate it yourself',
      'Hosted compute is metered, not unlimited, even on paid tiers',
      'Inference quality and latency depend on which endpoint you select',
      'Private repositories and production SLAs require a paid plan'
    ],
    company: 'Hugging Face',
    country: 'United States',
    launched: '2016-11-01',
    openSource: true,
    screenshots: undefined,
    status: 'active',
    editorRank: 16,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'langchain',
    name: 'LangChain',
    website: 'https://www.langchain.com',
    pricingUrl: 'https://www.langchain.com/pricing',
    description:
      'LangChain is the most widely used framework for building LLM applications. It standardises prompt templates, output parsing, tool calling, retrieval, and memory so you are not hand-rolling each one, and LangSmith adds tracing and evaluation. The abstraction cost is real: the framework adds indirection, and LangGraph exists because simple chains do not cover agent workflows.',
    tagline: 'The standard framework for composing prompts, tools, and retrieval into LLM applications.',
    category: 'developer',
    subcategory: 'ai-frameworks',
    useCases: ['app-development', 'coding', 'data-analysis'],
    pricing: 'freemium',
    pricingNote:
      'The open-source libraries are free and permissively licensed. LangSmith observability and LangServe hosting are commercial products with usage-based pricing.',
    pricingTiers: [
      {
        name: 'Open-source libraries',
        price: '$0',
        period: 'month',
        highlights: ['LangChain', 'LangGraph', 'LangSmith SDK']
      },
      {
        name: 'LangSmith Developer',
        price: '$0',
        period: 'month',
        highlights: ['Tracing for up to 5000 traces per month', 'Evaluation datasets']
      },
      {
        name: 'LangSmith Plus',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Higher trace retention', 'Team annotation', 'Self-hosted options']
      },
      {
        name: 'LangSmith Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['Self-hosted deployment', 'SAML SSO', 'Custom retention']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — libraries are free and permissively licensed; LangSmith has a free trace allowance.',
    trial: false,
    trialNote: 'No time-limited trial.',
    platforms: ['web', 'api'],
    api: false,
    apiNote: 'It is a library rather than a service; LangSmith provides a hosted API.',
    integrations: ['Python', 'JavaScript', 'TypeScript', 'LangSmith', 'LangServe'],
    ...documentedInteroperability([
      { protocol: 'mcp', role: 'client', documentationUrl: 'https://langchain-ai.github.io/langgraphjs/how-tos/tool-calling/',
        sourceTitle: 'Tools from MCP servers', publisher: 'LangChain', locator: 'LangChain agents call tools defined on MCP servers through the MCP adapters.',
        evidenceId: 'langchain-mcp-client-docs-20261206' },
      { protocol: 'mcp', role: 'server', documentationUrl: 'https://langchain-ai.github.io/langgraph/concepts/langgraph_server/',
        sourceTitle: 'LangSmith Agent Server', publisher: 'LangChain', locator: 'Agent Server exposes agents over MCP.',
        evidenceId: 'langchain-agent-server-mcp-docs-20261206' },
      { protocol: 'a2a', role: 'agent', documentationUrl: 'https://langchain-ai.github.io/langgraph/concepts/langgraph_server/',
        sourceTitle: 'LangSmith Agent Server', publisher: 'LangChain', locator: 'Agent Server exposes agents over A2A.',
        evidenceId: 'langchain-agent-server-a2a-docs-20261206' }
    ]),
    targetUsers: ['developers', 'startups', 'researchers'],
    features: [
      'Prompt templates and output parsers',
      'Tool and function calling abstractions',
      'Retrieval pipelines for RAG applications',
      'LangGraph for stateful and multi-step agent workflows',
      'LangSmith tracing, evaluation, and monitoring',
      'Large integration surface across model providers'
    ],
    alternatives: ['vercel-ai-sdk'],
    competitors: ['LlamaIndex', 'Haystack', 'OpenAI Agents SDK'],
    pros: [
      'The widest integration surface and the most documentation available',
      'LangSmith tracing is genuinely useful for debugging non-deterministic systems',
      'Permissive licence on the core libraries',
      'LangGraph handles the agent cases that simple chains cannot'
    ],
    limitations: [
      'Adds real abstraction overhead over calling a model API directly',
      'The API surface is large and has changed across major versions',
      'You still have to solve evaluation, cost control, and prompt management yourself',
      'Documentation can lag behind the fast-moving core'
    ],
    company: 'LangChain',
    country: 'United States',
    launched: '2022-10-01',
    openSource: true,
    screenshots: undefined,
    status: 'active',
    editorRank: 17,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'vercel-ai-sdk',
    name: 'Vercel AI SDK',
    website: 'https://ai-sdk.dev',
    pricingUrl: 'https://ai-sdk.dev',
    description:
      'The Vercel AI SDK is a lighter-weight alternative to LangChain, focused on the part you always end up writing yourself: streaming model responses into a UI. It has a small surface, first-class React and Svelte support, and a bring-your-own-model stance with little coupling to a single provider.',
    tagline: 'A lightweight, provider-agnostic toolkit for streaming model output into your UI.',
    category: 'developer',
    subcategory: 'ai-frameworks',
    useCases: ['app-development', 'coding'],
    pricing: 'free',
    pricingNote:
      'The SDK is free and open source. You pay your own model provider directly; Vercel offers optional AI Gateway infrastructure on its own plans.',
    pricingTiers: [
      {
        name: 'AI SDK',
        price: '$0',
        period: 'month',
        highlights: ['Streaming primitives', 'React, Svelte, and vanilla bindings', 'Provider agnostic']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — the SDK itself is free and open source.',
    trial: false,
    trialNote: 'No trial; the library is free.',
    platforms: ['web', 'api'],
    api: false,
    apiNote: 'It is a client and server library, not a hosted service.',
    integrations: ['React', 'Svelte', 'Next.js', 'Astro', 'TanStack Query'],
    ...documentedInteroperability([{ protocol: 'mcp', role: 'client',
      documentationUrl: 'https://ai-sdk.dev/docs/ai-sdk-core/mcp-tools', sourceTitle: 'Model Context Protocol (MCP)',
      publisher: 'Vercel', locator: 'AI SDK supports connecting to MCP servers to access their tools, resources, and prompts.',
      evidenceId: 'vercel-ai-sdk-mcp-docs-20261206' }]),
    targetUsers: ['developers', 'startups'],
    features: [
      'Streaming text generation primitives',
      'Structured output and tool calling helpers',
      'React, Svelte, and framework-agnostic bindings',
      'Provider-agnostic model interface',
      'Small, readable core with minimal abstraction',
      'Works with any backend that speaks the SDK’s wire format'
    ],
    alternatives: ['langchain'],
    competitors: ['LlamaIndex', 'Assistant UI'],
    pros: [
      'Far less abstraction than LangChain for UI work',
      'Streaming is the first-class case rather than an afterthought',
      'Framework support includes Astro and Next.js',
      'Easy to read source when the abstraction is not enough'
    ],
    limitations: [
      'Narrower scope: no agent orchestration or evaluation tooling',
      'Fewer integrations than LangChain',
      'Advanced retrieval and agent patterns are left to you',
      'Smaller community and documentation surface'
    ],
    company: 'Vercel',
    country: 'United States',
    launched: '2023-03-01',
    openSource: true,
    screenshots: undefined,
    status: 'active',
    editorRank: 31,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'zapier',
    name: 'Zapier',
    website: 'https://zapier.com',
    pricingUrl: 'https://zapier.com/pricing',
    description:
      'Zapier is the default no-code automation layer for connecting thousands of applications. Its AI steps let you classify, extract, summarise, and route data inside a workflow, which turns it into an occasional AI orchestrator rather than an AI product. The trade-off is per-task billing and a trigger model that is simpler than real code.',
    tagline: 'Thousands of app connectors with AI steps inside the workflow.',
    category: 'productivity',
    subcategory: 'workflow-automation',
    useCases: ['automation', 'email', 'customer-support', 'social-media', 'data-analysis'],
    pricing: 'freemium',
    pricingNote:
      'Free plan with a monthly task allowance. Paid plans bill per task, and the AI actions on those plans consume tasks at a higher multiplier.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Limited tasks per month', 'Core connectors', 'Multi-step Zaps'],
        limits: 'Monthly task allowance'
      },
      {
        name: 'Professional',
        price: 'See pricing page',
        period: 'month',
        highlights: ['More tasks', 'Premium apps and actions', 'AI steps']
      },
      {
        name: 'Team',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Shared Zaps', 'Team permissions', 'Priority support']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['Custom task limits', 'SSO', 'Dedicated support']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — with a monthly task allowance.',
    trial: false,
    trialNote: '14-day free trial on paid plans is commonly offered.',
    platforms: ['web', 'ios', 'android', 'api'],
    api: true,
    apiNote: 'Platform API available for building custom integrations.',
    integrations: ['Slack', 'Google Sheets', 'Gmail', 'Salesforce', 'HubSpot', 'Notion', 'Shopify'],
    ...documentedInteroperability([
      { protocol: 'mcp', role: 'server', transport: ['Streamable HTTP'],
        documentationUrl: 'https://help.zapier.com/hc/en-us/articles/48308034391821-What-is-Zapier-MCP',
        sourceTitle: 'What is Zapier MCP?', publisher: 'Zapier',
        locator: 'Zapier MCP is implemented as a server. The article states that clients must support Streamable HTTP and that SSE is not supported.',
        evidenceId: 'zapier-mcp-server-docs-20261206' },
      { protocol: 'mcp', role: 'client',
        documentationUrl: 'https://help.zapier.com/hc/en-us/articles/38777069364109-Connect-remote-MCP-servers-to-Zapier-using-MCP-Client',
        sourceTitle: 'Connect remote MCP servers to Zapier using MCP Client', publisher: 'Zapier',
        locator: 'The MCP Client integration connects remote MCP servers from within Zapier; the article labels it a beta feature.',
        evidenceId: 'zapier-mcp-client-docs-20261206' }
    ]),
    targetUsers: ['small-business', 'marketers', 'startups', 'agencies', 'customer-support'],
    features: [
      'Connectors for thousands of applications',
      'AI actions for classification, extraction, and summarisation',
      'Multi-step Zaps with branching',
      'Tables for intermediate data storage',
      'Scheduled Zaps and instant triggers',
      'Platform API for custom integrations'
    ],
    alternatives: [],
    competitors: ['Make', 'n8n', 'Microsoft Power Automate', 'Pipedream'],
    pros: [
      'The connector library is the widest available, so the integrations you need probably exist',
      'No code required and a short learning curve',
      'AI steps are useful without restructuring your stack',
      'Free tier is adequate for evaluation'
    ],
    limitations: [
      'Per-task billing becomes expensive quickly for high-volume workflows',
      'AI actions consume tasks at a multiplier, so cost is non-obvious',
      'The trigger model is limited compared with real code',
      'Deep branching logic gets unwieldy without code'
    ],
    company: 'Zapier',
    country: 'United States',
    launched: '2011-10-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 15,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'otter-ai',
    name: 'Otter',
    previousNames: ['Otter.ai'],
    website: 'https://otter.ai',
    pricingUrl: 'https://otter.ai/pricing',
    description:
      'Otter records and transcribes meetings, then summarises them. Speaker attribution and cross-meeting search are its strongest features, and it integrates with the calendar platforms most teams already use. Accuracy degrades noticeably with heavy background noise and multiple in-room speakers.',
    tagline: 'Meeting transcription with speaker attribution and search across every call.',
    category: 'productivity',
    subcategory: 'meeting-assistants',
    useCases: ['meetings', 'transcription', 'knowledge-management', 'customer-support'],
    pricing: 'freemium',
    pricingNote:
      'Free tier with a monthly transcription allowance. Paid plans raise the minute limit and add collaboration, admin, and meeting-assistant features.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Limited transcription minutes', 'Live meeting notes', 'Basic summaries'],
        limits: 'Monthly transcription minute allowance'
      },
      {
        name: 'Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['More minutes', 'Custom vocabulary', 'Meeting assistant']
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Team collaboration', 'Admin console', 'Shared notebooks']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['SAML SSO', 'Security review', 'Custom retention']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — with a limited monthly transcription allowance.',
    trial: false,
    trialNote: 'No time-limited trial; the free tier serves that purpose.',
    platforms: ['web', 'ios', 'android', 'macos', 'windows', 'api'],
    api: true,
    apiNote: 'Otter API available on business tiers for transcript ingestion.',
    integrations: ['Google Meet', 'Zoom', 'Microsoft Teams', 'Google Calendar', 'Outlook', 'Slack'],
    targetUsers: ['customer-support', 'product-managers', 'startups', 'agencies', 'sales'],
    features: [
      'Live meeting transcription',
      'Speaker attribution and per-speaker search',
      'Automatic summaries and action items',
      'Cross-meeting search across your history',
      'Calendar and conferencing integrations',
      'Custom vocabulary for domain terms'
    ],
    alternatives: ['loom'],
    competitors: ['Zoom AI', 'Fireflies', 'Granola', 'Notta'],
    pros: [
      'Search across past meetings is the feature that pays for itself',
      'Speaker attribution makes transcripts usable without manual cleanup',
      'Free tier is enough to evaluate on real meetings',
      'Joins the meeting itself rather than only importing a recording'
    ],
    limitations: [
      'Accuracy drops with accents, crosstalk, and poor audio',
      'Minute limits are the binding constraint on paid plans',
      'Summaries are generic unless you tune the notebook',
      'Requires consent to record, which some teams handle awkwardly'
    ],
    company: 'Otter.ai',
    country: 'United States',
    launched: '2017-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 24,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'capcut',
    name: 'CapCut',
    website: 'https://www.capcut.com',
    pricingUrl: 'https://www.capcut.com/pricing',
    description:
      'CapCut is a free video editor built for short-form social video, with auto-captions, background removal, and batch features that make it the practical choice for volume production. Desktop and mobile apps are both strong, and it is genuinely free for the core editor rather than freemium in name only.',
    tagline: 'A genuinely free editor with auto-captions and background removal built for short-form video.',
    category: 'video',
    subcategory: 'video-editors',
    useCases: ['video-editing', 'social-media', 'content-marketing', 'image-generation'],
    pricing: 'freemium',
    pricingNote:
      'Core editor is free. Paid tiers remove watermarks on some assets, add premium effects and templates, and unlock higher export quality.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Full editor', 'Auto-captions', 'Background removal', 'Most export options']
      },
      {
        name: 'Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Premium effects and templates', 'Higher export quality', 'Cloud storage']
      },
      {
        name: 'Teams',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Shared assets', 'Brand presets', 'Team permissions']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — the core editor is free, not a trial.',
    trial: false,
    trialNote: 'No trial; the free editor is the product for most use.',
    platforms: ['web', 'ios', 'android', 'macos', 'windows', 'api'],
    api: false,
    apiNote: 'Editor API is limited; most AI features are in-app.',
    integrations: ['TikTok', 'YouTube', 'Instagram', 'CapCut for Desktop sync'],
    targetUsers: ['content-creators', 'marketers', 'small-business'],
    features: [
      'Full timeline editor on desktop and mobile',
      'Automatic captions with styling',
      'Background removal and chroma key',
      'Auto-reframe for vertical and square formats',
      'Batch editing and templates',
      'Text-to-speech and stock media library'
    ],
    alternatives: ['descript', 'veed'],
    competitors: ['Adobe Premiere Pro', 'DaVinci Resolve'],
    pros: [
      'Free core editor with no artificial restrictions on the main workflow',
      'Auto-reframe and captions remove the most tedious social editing work',
      'Desktop and mobile parity, so work moves between them',
      'Very fast for short-form volume production'
    ],
    limitations: [
      'Some assets and effects are watermarked without payment',
      'Less capable than professional editors for multi-track work',
      'Data handling and jurisdiction have drawn scrutiny; check current terms',
      'Template library pushes toward a recognisable house style',
      'Verified by scripts/verify-links.mjs on 26 September 2026: capcut.com returned HTTP 451, "Unavailable For Legal Reasons", from this network. The app remains widely distributed, but availability is jurisdiction-dependent and worth confirming before relying on it.'
    ],
    company: 'Bytedance',
    country: 'China',
    launched: '2019-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 13,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'descript',
    name: 'Descript',
    website: 'https://www.descript.com',
    pricingUrl: 'https://www.descript.com/pricing',
    description:
      'Descript inverts video editing: you edit the transcript, and the timeline updates. Removing a sentence from the text removes it from the video, which makes filler-word removal and reordering take seconds instead of hours. Overdub lets you correct a spoken word by typing it.',
    tagline: 'Edit video by editing its transcript, including filler-word removal and Overdub.',
    category: 'video',
    subcategory: 'video-editors',
    useCases: ['video-editing', 'transcription', 'content-marketing', 'audio-voice'],
    pricing: 'freemium',
    pricingNote:
      'Free plan with limits on media minutes and export resolution. Paid plans raise both and add Overdub, which is the feature most people are buying it for.',
    pricingTiers: [
      {
        name: 'Hobby',
        price: '$0',
        period: 'month',
        highlights: ['Transcript-based editing', 'Limited media minutes', 'Watermarked export'],
        limits: 'Monthly media minute allowance'
      },
      {
        name: 'Creator',
        price: 'See pricing page',
        period: 'month',
        highlights: ['More minutes', 'Overdub voice correction', '1080p export']
      },
      {
        name: 'Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Highest minutes', '4K export', 'Studio sound'],
        limits: 'Monthly media minute allowance'
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Team workspaces', 'Brand presets', 'Admin controls']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — with a monthly media limit and watermarked exports.',
    trial: false,
    trialNote: 'No time-limited trial; the Hobby plan is durable.',
    platforms: ['web', 'macos', 'windows'],
    api: false,
    apiNote: 'No public API; the product is a desktop and web application.',
    integrations: ['YouTube', 'Zoom', 'Blackmagic Resolve', 'Premiere Pro'],
    targetUsers: ['content-creators', 'marketers', 'educators', 'agencies', 'developers'],
    features: [
      'Transcript-based editing that drives the timeline',
      'Automatic filler-word and silence removal',
      'Overdub for spoken word replacement',
      'Studio Sound for voice enhancement',
      'Screen recording',
      'Multicam and clip detection',
      'Text-based multitrack audio editing'
    ],
    alternatives: ['capcut', 'veed'],
    competitors: ['Adobe Premiere Pro', 'Riverside'],
    pros: [
      'Transcript editing genuinely changes the speed of interview and podcast editing',
      'Filler-word removal is a one-click operation rather than a manual hunt',
      'Overdub fixes a mispronounced word without re-recording',
      'Strong text-based multitrack audio editing for spoken content'
    ],
    limitations: [
      'Monthly media limits make long projects awkward',
      'Watermarking on the free tier is restrictive for publishing',
      'Lower ceiling than professional NLEs for complex visual work',
      'Processing is cloud-based, so large projects are upload-bound'
    ],
    company: 'Descript',
    country: 'United States',
    launched: '2018-12-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 14,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'cursor',
    name: 'Cursor',
    website: 'https://cursor.com',
    pricingUrl: 'https://cursor.com/pricing',
    description:
      'Cursor is a code editor built around an AI agent rather than a plugin inside an existing editor. The agent reads the whole repository, plans a change across multiple files, and applies it, which is the workflow that matters when a task is not confined to one file. It is the most adopted alternative to working in a stock editor with a completion plugin.',
    tagline: 'An editor where the agent plans and applies changes across your codebase.',
    category: 'developer',
    subcategory: 'code-assistants',
    useCases: ['coding', 'app-development'],
    pricing: 'freemium',
    pricingNote:
      'Free tier with a limited number of agent requests. Paid plans bill by request, so heavy agentic use costs considerably more than a flat completion subscription.',
    pricingTiers: [
      {
        name: 'Hobby',
        price: '$0',
        period: 'month',
        highlights: ['Tab completion', 'Limited agent requests'],
        limits: 'Monthly request allowance'
      },
      {
        name: 'Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Higher request limits', 'Premium model access', 'Background agents'],
        limits: 'Request-based usage'
      },
      {
        name: 'Ultra',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Substantially higher limits', 'All premium models', 'Priority capacity']
      },
      {
        name: 'Teams and Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['Admin controls', 'SSO', 'Privacy mode', 'Audit logs']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — completion is free, with a limited agent request allowance.',
    trial: false,
    trialNote: 'No time-limited trial; the Hobby tier serves that purpose.',
    platforms: ['web', 'macos', 'windows', 'linux'],
    api: false,
    apiNote: 'The product is an editor. Third-party models can be brought in on higher tiers, but there is no public API of its own.',
    integrations: ['GitHub', 'GitLab', 'VS Code extension ecosystem', 'Linear', 'Slack'],
    ...documentedInteroperability([{ protocol: 'mcp', role: 'client',
      documentationUrl: 'https://cursor.com/guides/coding-agent-mcp', sourceTitle: 'MCP for coding agents: how agents plug into your stack',
      publisher: 'Cursor', locator: 'Cursor documents adding local or remote MCP servers to Cursor through the marketplace or mcp.json configuration.',
      evidenceId: 'cursor-mcp-client-docs-20261206' }]),
    targetUsers: ['developers', 'startups', 'agencies'],
    features: [
      'Agent that plans and applies multi-file changes',
      'Repository-wide indexing for context',
      'Tab completion in the editor',
      'Background agents for long-running tasks',
      'Bring your own model on higher tiers',
      'Privacy mode that excludes the index from training'
    ],
    alternatives: ['github-copilot', 'codeium', 'claude', 'vercel-ai-sdk'],
    pros: [
      'The strongest editor-native agent experience available',
      'Repository-wide context rather than the open file',
      'Background agents handle work you would otherwise supervise',
      'Privacy mode exists for proprietary code'
    ],
    limitations: [
      'Request-based pricing makes heavy agent use expensive and unpredictable',
      'Learning a new editor is a real cost against a familiar one',
      'Smaller plugin ecosystem than VS Code, so editor extensions are not interchangeable',
      'The free tier is quickly exhausted by agentic use'
    ],
    company: 'Anysphere',
    country: 'United States',
    launched: '2023-03',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 34,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'llama',
    name: 'Llama',
    previousNames: ['LLaMA'],
    website: 'https://www.llama.com',
    pricingUrl: 'https://ai.meta.com/llama/',
    description:
      'Llama is Meta’s family of open-weight language models, and it is the most capable widely-downloaded model family outside a vendor platform. Downloading the weights and running them yourself is the usual route to inference that no third party observes, which is the reason it appears on this list despite not being a product with a pricing page.',
    tagline: 'Meta’s open-weight model family, the usual answer to "run it myself".',
    category: 'developer',
    subcategory: 'model-hubs',
    useCases: ['app-development', 'model-hosting', 'coding', 'data-analysis'],
    pricing: 'free',
    pricingNote:
      'The weights are downloadable at no cost. Inference is not free: you pay for the compute, whether that is your own hardware or a host. Model quality and licence terms are version-specific.',
    pricingTiers: [
      {
        name: 'Model weights',
        price: '$0',
        period: 'one-time',
        highlights: ['Downloadable weights', 'No per-token cost', 'Runs on your own infrastructure']
      },
      {
        name: 'Inference compute',
        price: 'Varies',
        period: 'custom',
        highlights: ['GPU or hosted API cost', 'Priced by hardware or provider, not by Meta'],
        limits: 'Depends entirely on the model size and the hardware chosen'
      }
    ],
    freePlan: true,
    freePlanNote:
      'Yes — the weights are free to download. The compute to run them is not.',
    trial: false,
    trialNote: 'Not applicable; there is no subscription to trial.',
    platforms: ['api'],
    api: false,
    apiNote:
      'No Meta-hosted inference API for the general public. Inference comes from a host such as Hugging Face, Together, or your own hardware.',
    integrations: ['Hugging Face', 'Ollama', 'Together AI', 'vLLM', 'PyTorch', 'llama.cpp'],
    targetUsers: ['developers', 'researchers', 'startups', 'agencies'],
    features: [
      'Weights downloadable and runnable on your own hardware',
      'Multiple sizes, from small models for local use to large ones for serving',
      'Fine-tunable',
      'Widely supported by serving stacks',
      'No data leaves your infrastructure when self-hosted'
    ],
    alternatives: ['hugging-face', 'codeium', 'langchain', 'vercel-ai-sdk'],
    pros: [
      'Inference can run entirely on infrastructure you control',
      'No per-token cost once the hardware is paid for',
      'Fine-tunable, and supported by every major serving stack',
      'Strong enough to be a production choice rather than a toy'
    ],
    limitations: [
      'The weights are published under the Llama community licence, not a standard open-source licence, so the permitted uses are restricted and differ from what "open source" usually implies',
      'You pay for the hardware or the host, and the cost depends on the model size',
      'Operating a serving stack is real work rather than a configuration step',
      'Frontier hosted models remain stronger on reasoning, so self-hosting is a trade-off rather than an upgrade'
    ],
    company: 'Meta Platforms',
    country: 'United States',
    launched: '2023-02-27',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 33,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'semrush',
    name: 'Semrush',
    website: 'https://www.semrush.com',
    pricingUrl: 'https://www.semrush.com/pricing',
    description:
      'Semrush is a full SEO platform: keyword research, rank tracking, backlink analysis, site audits, and a content optimisation tool that grades drafts against target terms. It is expensive relative to specialized tools in any one area, and the value is in having the whole workflow in one place rather than in any single data set.',
    tagline: 'A complete SEO platform: keyword research, rank tracking, backlinks, and site audits.',
    category: 'marketing',
    subcategory: 'seo-platforms',
    useCases: ['seo', 'content-marketing', 'data-analysis', 'social-media'],
    pricing: 'paid',
    pricingNote:
      'No free plan. Entry tiers are affordable; the useful tier is materially more expensive, and project limits are the thing to check before buying.',
    pricingTiers: [
      {
        name: 'No free plan',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Paid subscription required', 'Limited free trials on some regions']
      },
      {
        name: 'Entry tier',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Core keyword research', 'Basic rank tracking', 'Limited projects'],
        limits: 'Restricted project and keyword counts'
      },
      {
        name: 'Pro tier',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Larger keyword limits', 'Content optimisation tool', 'More projects']
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['White-label reporting', 'API access', 'Longer historical data']
      }
    ],
    freePlan: false,
    freePlanNote: 'No — a paid subscription is required.',
    trial: false,
    trialNote: 'Free trials are offered on some plans and regions.',
    platforms: ['web', 'api'],
    api: true,
    apiNote: 'Official API on higher tiers, and a browser extension for page-level analysis.',
    integrations: ['Google Search Console', 'Google Analytics', 'WordPress', 'Google Ads', 'Screaming Frog'],
    targetUsers: ['marketers', 'agencies', 'small-business', 'content-creators', 'startups'],
    features: [
      'Keyword research with volume and difficulty data',
      'Rank tracking across countries and devices',
      'Backlink analysis and gap identification',
      'Site audit with technical issue detection',
      'Content optimisation grading against target keywords',
      'Competitor traffic estimation',
      'API and WordPress plugin integration'
    ],
    alternatives: ['ahrefs', 'surferseo'],
    competitors: ['Moz', 'Google Search Console'],
    pros: [
      'Covers the whole SEO workflow without stitching tools together',
      'Content optimisation grading is useful for writers',
      'Keyword clustering saves a lot of manual grouping',
      'GSC integration turns the platform into a decision surface'
    ],
    limitations: [
      'Costs more than any single-purpose tool in this category',
      'Project and keyword limits bind quickly on lower tiers',
      'Volume and difficulty data are modelled estimates, not measurements',
      'The interface is dense and has a learning curve'
    ],
    company: 'Semrush',
    country: 'United States',
    launched: '2008-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 19,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'ahrefs',
    name: 'Ahrefs',
    website: 'https://ahrefs.com',
    pricingUrl: 'https://ahrefs.com/pricing',
    description:
      'Ahrefs is backlink analysis first and a broader SEO suite second. Its link index is the reason to choose it: when you need to know who links to a competitor, its data is the reference point. Rank tracking, research, and site audit are included rather than bolted on.',
    tagline: 'Backlink analysis as the core, with rank tracking, research, and site audit included.',
    category: 'marketing',
    subcategory: 'seo-platforms',
    useCases: ['seo', 'content-marketing', 'data-analysis'],
    pricing: 'freemium',
    pricingNote:
      'Freemium: Webmaster Tools is free for Search Console users, but the paid tiers hold the research and rank-tracking data. No free plan is offered to users without a Search Console account.',
    pricingTiers: [
      {
        name: 'Webmaster Tools',
        price: '$0',
        period: 'month',
        highlights: ['Site explorer and audit', 'Requires Google Search Console']
      },
      {
        name: 'Starter',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Limited backlinks index', 'Keyword research'],
        limits: 'Reduced index and report limits'
      },
      {
        name: 'Standard',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Full keyword research', 'Site explorer', 'Rank tracking']
      },
      {
        name: 'Advanced',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Larger limits', 'API access', 'Content and subdomain tools']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['Custom limits', 'SAML SSO', 'Dedicated support']
      }
    ],
    freePlan: true,
    freePlanNote:
      'Partially — Webmaster Tools is free with a Google Search Console account, but the paid tiers hold the research and rank-tracking data.',
    trial: false,
    trialNote: 'No standard free trial; the free Webmaster Tools tier is the trial.',
    platforms: ['web', 'api'],
    api: true,
    apiNote: 'API available on higher tiers, and as a paid add-on separately.',
    integrations: ['Google Search Console', 'Google Analytics', 'WordPress', 'Screaming Frog', 'Zapier'],
    targetUsers: ['marketers', 'agencies', 'content-creators', 'small-business'],
    features: [
      'Backlink index and explorer',
      'Keyword research and difficulty metrics',
      'Rank tracking with detailed history',
      'Site audit and content explorer',
      'Free Webmaster Tools with Search Console',
      'Competitor gap analysis',
      'API and third-party integrations'
    ],
    alternatives: ['semrush'],
    competitors: ['Moz', 'Majestic', 'Google Search Console'],
    pros: [
      'The strongest backlink index of any tool in this category',
      'Site explorer is the fastest way to research a competitor’s structure',
      'Free tier exists for Search Console users',
      'Tighter interface than Semrush'
    ],
    limitations: [
      'The cheap tier is intentionally hobbled, so the real price is higher',
      'Volume and difficulty figures are estimates',
      'Less content-optimisation tooling than Semrush',
      'No free trial of the paid tiers'
    ],
    company: 'Ahrefs',
    country: 'Singapore',
    launched: '2010-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 20,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'jasper',
    name: 'Jasper',
    website: 'https://www.jasper.ai',
    pricingUrl: 'https://www.jasper.ai/pricing',
    description:
      'Jasper is built for marketing teams rather than writers. It holds your brand voice, positioning, and style guide as first-class inputs so output matches the brand without being flattened into generic copy. Templates are structured around marketing jobs, from campaign concepts to product descriptions.',
    tagline: 'Brand-aware marketing copy generation with style guide and positioning as inputs.',
    category: 'marketing',
    subcategory: 'copywriting',
    useCases: ['content-marketing', 'social-media', 'seo', 'email'],
    pricing: 'paid',
    pricingNote:
      'Paid subscription with a limited free trial. Pricing is seat-based, so cost scales linearly with team size.',
    pricingTiers: [
      {
        name: 'Free trial',
        price: '$0',
        period: 'month',
        highlights: ['Time-limited trial', 'Limited generations'],
        limits: 'Trial output watermarked or restricted'
      },
      {
        name: 'Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Brand voice', 'Campaign templates', 'Multi-user support']
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Brand and style management', 'Custom templates', 'API access']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['SSO', 'Custom workflows', 'Dedicated support']
      }
    ],
    freePlan: false,
    freePlanNote: 'No permanent free plan — a time-limited trial only.',
    trial: true,
    trialNote: 'Yes — a limited free trial is offered on signup.',
    platforms: ['web', 'api'],
    api: true,
    apiNote: 'Official API for generating on-brand copy programmatically.',
    integrations: ['WordPress', 'HubSpot', 'Salesforce', 'Zapier', 'Chrome'],
    targetUsers: ['marketers', 'agencies', 'content-creators', 'small-business'],
    features: [
      'Brand voice and style guide enforcement',
      'Marketing-specific templates and workflows',
      'Campaign and content calendars',
      'Multi-model routing behind one interface',
      'API and CMS integrations',
      'Team workspaces with shared brand assets'
    ],
    alternatives: ['copy-ai', 'chatgpt', 'grammarly'],
    competitors: ['Writesonic'],
    pros: [
      'Brand voice is a first-class input, not an instruction you hope lands',
      'Templates are structured around real marketing deliverables',
      'Useful for producing consistent variations across a campaign',
      'API allows generating inside an existing workflow'
    ],
    limitations: [
      'Expensive for the volume of output most small teams need',
      'No permanent free plan',
      'Output still needs editorial review; it is not publish-ready',
      'Smaller model flexibility than a general assistant'
    ],
    company: 'Jasper',
    country: 'United States',
    launched: '2020-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 18,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'copy-ai',
    name: 'Copy.ai',
    website: 'https://www.copy.ai',
    pricingUrl: 'https://www.copy.ai/pricing',
    description:
      'Copy.ai is positioned for go-to-market teams rather than copywriters, with workflow automation that runs multi-step sequences — research, then outreach, then follow-up — across a workspace. It is strongest when your GTM process is repeatable enough to describe as steps, and weaker when it is not.',
    tagline: 'Go-to-market workflow automation that chains research, copy, and outreach steps.',
    category: 'marketing',
    subcategory: 'copywriting',
    useCases: ['content-marketing', 'sales', 'email', 'social-media', 'automation'],
    pricing: 'freemium',
    pricingNote:
      'Free tier with limited workflow runs. Paid plans are seat-based and bill additional usage for advanced workflows.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Limited workflow runs', 'Core copy generation']
      },
      {
        name: 'Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['More workflow runs', 'Advanced workflows', 'Integrations']
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Brand controls', 'Team permissions', 'API access']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — with a limited number of workflow runs.',
    trial: false,
    trialNote: 'No time-limited trial; the free tier serves that purpose.',
    platforms: ['web', 'api'],
    api: true,
    apiNote: 'API available for automating workflow steps.',
    integrations: ['HubSpot', 'Salesforce', 'Zapier', 'Slack', 'Gmail'],
    targetUsers: ['marketers', 'small-business', 'agencies', 'startups'],
    features: [
      'Multi-step GTM workflows',
      'Copy generation for outreach and sales',
      'Automated prospect research',
      'Brand and product context management',
      'API and CRM integrations',
      'Team workspaces'
    ],
    alternatives: ['jasper', 'zapier', 'chatgpt'],
    competitors: ['Apollo.io'],
    pros: [
      'Workflow chaining is genuinely useful for repeatable GTM processes',
      'Good CRM integrations for sales teams',
      'Free tier is enough to evaluate the workflow model',
      'Scales better than one-off copy generation for sales use'
    ],
    limitations: [
      'Requires a process specific enough to express as steps',
      'Positioning and pricing have shifted over time; verify current terms',
      'Output quality for pure copywriting is behind dedicated copy tools',
      'Workflow run limits make heavy use expensive'
    ],
    company: 'Copy.ai',
    country: 'United States',
    launched: '2020-10-01',
    openSource: false,
    screenshots: undefined,
    status: 'pivoted',
    statusNote:
      'Originally a general copywriting tool; now positioned for go-to-market workflow automation. The marketing category reflects the current focus.',
    editorRank: 28,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'tome',
    name: 'Tome',
    website: 'https://tome.app',
    pricingUrl: 'https://tome.app/pricing',
    description:
      'Tome was built as an AI-native presentation generator and generated a great deal of early design interest. It subsequently changed direction, so this listing is flagged for review: the presentation positioning may no longer describe the product, and the design category may be the wrong home for it.',
    tagline: 'An AI presentation product that has since repositioned; listed here pending verification.',
    category: 'design',
    subcategory: 'presentations',
    useCases: ['presentations', 'writing'],
    pricing: 'freemium',
    pricingNote:
      'Tier structure and current positioning require verification. The pricing details below reflect the product as originally launched in this category.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Basic generation', 'Limited presentations'],
        limits: 'Requires verification'
      },
      {
        name: 'Paid tier',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Higher generation limits'],
        limits: 'Requires verification'
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes at launch; requires verification against current product.',
    trial: false,
    trialNote: 'Requires verification.',
    platforms: ['web'],
    api: false,
    apiNote: 'No public API documented.',
    integrations: ['Figma', 'Slack'],
    targetUsers: ['designers', 'marketers', 'startups', 'agencies'],
    features: [
      'Prompt-to-presentation generation',
      'Narrative structuring and layout',
      'Figma import for existing design assets',
      'Shareable web-native presentations'
    ],
    alternatives: ['canva'],
    competitors: ['Gamma', 'Beautiful.ai'],
    pros: [
      'Generated output was unusually polished for a presentation tool',
      'Web-native sharing avoided file export entirely',
      'Figma import bridged the design and presentation gap'
    ],
    limitations: [
      'The product has repositioned and this listing may no longer be accurate',
      'Generated decks are a scaffold and need substantial restyling',
      'Limited formatting control compared with design tools',
      'Category placement is uncertain and flagged for review'
    ],
    company: 'Tome Labs',
    country: 'United States',
    launched: '2022-02-01',
    openSource: false,
    screenshots: undefined,
    status: 'discontinued',
    statusNote:
      'tome.app returned HTTP 404 for both the product and pricing URLs when checked by scripts/verify-links.mjs on 26 September 2026. Combined with the repositioning that followed its launch as an AI presentation generator, the product appears to no longer operate at this domain. The record is retained rather than deleted so the URL does not become an unexplained dead end, and is flagged for editorial confirmation before any removal request is actioned.',
    editorRank: 35,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'framer',
    name: 'Framer',
    website: 'https://www.framer.com',
    pricingUrl: 'https://www.framer.com/pricing/',
    description:
      'Framer is a website builder where the site is the artefact rather than a document, which is why its AI features are layout and copy generation with a live preview rather than a chat window. It is the fastest route from nothing to a credible marketing site without a developer.',
    tagline: 'A website builder with AI layout and copy generation against a live preview.',
    category: 'design',
    subcategory: 'website-builders',
    useCases: ['design', 'social-media', 'content-marketing', 'image-generation'],
    pricing: 'freemium',
    pricingNote:
      'Free site with Framer branding. Paid plans remove the badge, connect a custom domain, and add CMS and localisation features.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['One site', 'Framer branding', 'Core builder']
      },
      {
        name: 'Starter',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Remove branding', 'Custom domain', 'More sites']
      },
      {
        name: 'Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['CMS', 'More sites', 'Higher limits']
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Team collaboration', 'Client management', 'Localisation']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — one site free, with Framer branding.',
    trial: false,
    trialNote: 'No time-limited trial; the free plan is durable.',
    platforms: ['web', 'ios', 'android', 'api'],
    api: true,
    apiNote: 'CMS API for custom content models on higher tiers.',
    integrations: ['Figma', 'CMS collections', 'Unsplash', 'Lottie', 'Zapier'],
    targetUsers: ['designers', 'marketers', 'startups', 'agencies', 'small-business'],
    features: [
      'Visual site builder with breakpoints',
      'AI layout and copy generation',
      'CMS with custom content collections',
      'Component-based design system support',
      'Figma import',
      'Custom domains and hosting included',
      'Localisation and A/B testing on higher tiers'
    ],
    alternatives: ['canva'],
    competitors: ['Webflow', 'Squarespace', 'Wix'],
    pros: [
      'Fastest path from blank page to a credible live site',
      'Output is a real site with hosting and a custom domain, not a prototype',
      'Design control is closer to a design tool than a typical page builder',
      'Free tier produces a genuinely deployable site'
    ],
    limitations: [
      'Constrained to the builder’s component model; deep customisation fights the system',
      'Localisation and advanced CMS features sit behind expensive tiers',
      'Fewer integrations than a general CMS',
      'Not suitable for highly custom application-like experiences'
    ],
    company: 'Framer',
    country: 'Netherlands',
    launched: '2014-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 21,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'surferseo',
    name: 'Surfer SEO',
    website: 'https://surferseo.com',
    pricingUrl: 'https://surferseo.com/pricing/',
    description:
      'Surfer analyses what currently ranks for a query and scores your draft against it — term coverage, heading structure, length, and topical breadth. It is a writing brief generator as much as an optimiser, which makes it useful for writers who need a specification rather than a suggestion.',
    tagline: 'Content optimisation that scores your draft against what currently ranks.',
    category: 'marketing',
    subcategory: 'content-optimization',
    useCases: ['seo', 'content-marketing', 'writing', 'data-analysis'],
    pricing: 'freemium',
    pricingNote:
      'Freemium: a limited free Chrome extension gives a content score. The full platform is a paid subscription, commonly with a money-back guarantee rather than a free trial.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Limited content score in the browser extension', 'Limited keyword research']
      },
      {
        name: 'Essential',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Content editor with score', 'Keyword research', 'Daily refresh']
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['More reports', 'Team workflows', 'Higher limits']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — limited, mainly a content score in the Chrome extension.',
    trial: false,
    trialNote: 'Money-back guarantee is commonly offered rather than a free trial.',
    platforms: ['web', 'api'],
    api: true,
    apiNote: 'API available for programmatic content analysis.',
    integrations: ['Chrome', 'WordPress', 'Google Docs', 'Jasper', 'Copy.ai'],
    targetUsers: ['marketers', 'content-creators', 'agencies', 'small-business'],
    features: [
      'Content editor scoring against ranking pages',
      'Term coverage and topical breadth analysis',
      'Outline generation from target keywords',
      'Chrome extension for in-page scoring',
      'Article research with SERP data',
      'Brief builder for writers'
    ],
    alternatives: ['semrush'],
    competitors: ['Clearscope', 'MarketMuse', 'Google Search Console'],
    pros: [
      'Turns SEO into a concrete, checkable writing specification',
      'The score gives writers a shared definition of done',
      'Cheaper than a full SEO platform for content-focused teams',
      'Useful browser extension'
    ],
    limitations: [
      'Optimising to a score is not the same as writing something useful',
      'The score is correlated with ranking, not causal; treating it as a target distorts writing',
      'Narrower than a full SEO platform for technical work',
      'Daily query costs accumulate on higher tiers'
    ],
    company: 'Surfer',
    country: 'United States',
    launched: '2017-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 27,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'buffer',
    name: 'Buffer',
    website: 'https://buffer.com',
    pricingUrl: 'https://buffer.com/pricing',
    description:
      'Buffer is a social scheduling tool with AI repurposing added: give it one asset and it produces per-platform variants sized and formatted for each channel. The scheduling and analytics are the core product and have been for years; the AI is an addition rather than the reason to use it.',
    tagline: 'Social scheduling and analytics with AI repurposing across platforms.',
    category: 'marketing',
    subcategory: 'social-scheduling',
    useCases: ['social-media', 'content-marketing', 'automation', 'design'],
    pricing: 'freemium',
    pricingNote:
      'Free plan for a small number of channels. Paid plans add more channels, team seats, and publishing volume limits.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Limited channels', 'Basic scheduling', 'Basic analytics'],
        limits: 'Around 3 channels and 10 scheduled posts per month'
      },
      {
        name: 'Essentials',
        price: 'See pricing page',
        period: 'month',
        highlights: ['More channels', 'More scheduled posts', 'Engagement analytics']
      },
      {
        name: 'Team',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Team seats', 'Approval workflows', 'Higher limits']
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Multiple workspaces', 'Brand presets', 'Priority support']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — around 3 channels and 10 scheduled posts per month.',
    trial: false,
    trialNote: '14-day free trial is commonly offered on paid plans.',
    platforms: ['web', 'ios', 'android', 'api'],
    api: true,
    apiNote: 'API available on higher tiers for programmatic publishing.',
    integrations: ['X', 'Instagram', 'LinkedIn', 'Facebook', 'TikTok', 'YouTube', 'Canva'],
    targetUsers: ['marketers', 'content-creators', 'small-business', 'agencies'],
    features: [
      'Scheduling across major social platforms',
      'AI repurposing from one source asset',
      'Engagement analytics per channel',
      'Team approval workflows',
      'Publishing queue with per-platform formatting',
      'Media library and Canva integration'
    ],
    alternatives: ['zapier'],
    competitors: ['Hootsuite', 'Later', 'Metricool'],
    pros: [
      'Free tier is usable for a genuine small account',
      'Publishing queue with per-platform formatting saves real time',
      'Repurposing is a genuine time saver for teams posting to many channels',
      'Simpler and cheaper than enterprise social suites'
    ],
    limitations: [
      'Channel and post limits on the free tier are tight',
      'AI repurposing is basic compared with generating content properly',
      'No listening or social inbox at higher tiers than you would expect',
      'Fewer networks supported than enterprise alternatives'
    ],
    company: 'Buffer',
    country: 'United States',
    launched: '2010-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 25,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'veed',
    name: 'VEED',
    website: 'https://www.veed.io',
    pricingUrl: 'https://www.veed.io/pricing',
    description:
      'VEED is a browser-based video editor aimed at people who do not want a desktop application. Auto-subtitles, auto-translate, eye-contact correction, and background removal are the features it is known for, and it handles translation across languages well for a browser tool.',
    tagline: 'Browser-based video editing with auto-subtitles, auto-translate, and background removal.',
    category: 'video',
    subcategory: 'transcription-tools',
    useCases: ['video-editing', 'transcription', 'social-media', 'content-marketing'],
    pricing: 'freemium',
    pricingNote:
      'Free plan with a watermark and resolution cap. Paid plans remove the watermark, raise resolution, and add AI features.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['1080p with watermark', 'Basic editing', 'Limited minutes'],
        limits: 'Watermark and storage cap'
      },
      {
        name: 'Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['No watermark', '4K export', 'AI tools and translation']
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Brand presets', 'Team review', 'Higher storage']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['SSO', 'Custom retention', 'Admin controls']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — with a watermark and export limits.',
    trial: false,
    trialNote: 'No time-limited trial; the free plan is durable.',
    platforms: ['web', 'api'],
    api: true,
    apiNote: 'API available for rendering and subtitle generation on higher tiers.',
    integrations: ['Zapier', 'Google Drive', 'Canva', 'Loom'],
    targetUsers: ['marketers', 'content-creators', 'educators', 'small-business'],
    features: [
      'Browser-based timeline editor with no install',
      'Automatic subtitles with translation',
      'Eye-contact correction and framing',
      'Background removal',
      'Screen and webcam recording',
      'AI-generated clips and avatars on higher tiers',
      'Collaboration and review on business tiers'
    ],
    alternatives: ['capcut', 'descript', 'canva'],
    competitors: ['FlexClip'],
    pros: [
      'No installation, which matters for occasional editors and for review links',
      'Subtitle translation into many languages is a real differentiator',
      'Watermark is the main free-tier limitation and it is clearly signposted',
      'Eye-contact correction fixes a common video-call problem'
    ],
    limitations: [
      'Watermark on free exports blocks publication',
      'Browser editing is slower than desktop for long projects',
      'Rendering and processing are cloud-dependent',
      'Fewer editing tools than a dedicated NLE'
    ],
    company: 'VEED.io',
    country: 'United Kingdom',
    launched: '2017-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 26,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'miro',
    name: 'Miro',
    website: 'https://miro.com',
    pricingUrl: 'https://miro.com/pricing/',
    description:
      'Miro is a collaborative whiteboard, and its AI is aimed at the facilitation problems rather than drawing: clustering sticky notes from a workshop, summarising a board, and turning a diagram into a summary. If your team already runs workshops in Miro, the AI is a genuine accelerant rather than a separate tool.',
    tagline: 'A collaborative whiteboard with AI that clusters and summarises workshop output.',
    category: 'productivity',
    subcategory: 'whiteboards',
    useCases: ['knowledge-management', 'design', 'automation', 'data-analysis'],
    pricing: 'freemium',
    pricingNote:
      'Free plan for individuals with a small number of boards. Paid plans add boards, collaborators, and enterprise security.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['3 boards', 'Limited collaborators', 'Core templates'],
        limits: 'Around 3 boards'
      },
      {
        name: 'Pro',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Unlimited boards', 'More collaborators', 'AI features']
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Admin controls', 'Jira and Azure DevOps integration', 'SSO']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['Advanced security', 'Custom retention', 'Enterprise support']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — 3 boards with limited collaborators.',
    trial: false,
    trialNote: '14-day trial is commonly offered on paid business plans.',
    platforms: ['web', 'ios', 'android', 'api'],
    api: true,
    apiNote: 'Developer platform and REST API available on higher tiers.',
    integrations: ['Slack', 'Jira', 'Confluence', 'Azure DevOps', 'Google Drive', 'Teams'],
    targetUsers: ['product-managers', 'designers', 'developers', 'educators', 'agencies', 'startups'],
    features: [
      'Infinite canvas with real-time collaboration',
      'Sticky note clustering and board summarisation',
      'Workshop facilitation templates',
      'Jira, Confluence, and Azure DevOps integration',
      'Miro SDK for custom apps',
      'Interactive presentation mode'
    ],
    alternatives: ['notion-ai', 'figma'],
    competitors: ['FigJam', 'Mural'],
    pros: [
      'Facilitation is genuinely well served, which is the whole job of a whiteboard',
      'AI clustering of workshop notes saves real post-meeting time',
      'Deep integration with engineering and project tools',
      'Free tier is adequate to run a workshop'
    ],
    limitations: [
      'Board limit on the free plan forces consolidation quickly',
      'Performance degrades on very large boards',
      'AI features are limited or metered on lower tiers',
      'Not a replacement for a document repository'
    ],
    company: 'Miro',
    country: 'United States',
    launched: '2011-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 23,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'loom',
    name: 'Loom',
    website: 'https://www.loom.com',
    pricingUrl: 'https://www.loom.com/pricing',
    description:
      'Loom replaces status meetings with recorded video, and its AI features concentrate on the viewing experience: automatic transcripts, chapter markers, and a summary that lets a recipient decide whether to watch. That is the right set of features for the product, because most recipients will skim rather than play.',
    tagline: 'Async video with transcripts, chapters, and summaries that let recipients decide whether to watch.',
    category: 'productivity',
    subcategory: 'async-video',
    useCases: ['meetings', 'customer-support', 'social-media', 'content-marketing'],
    pricing: 'freemium',
    pricingNote:
      'Free plan with a limited number of recordings. Paid plans raise the limit and add AI notes, engagement analytics, and branding.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['Limited recordings', 'Unlimited viewers', 'Basic transcript'],
        limits: 'Around 25 recordings per month'
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['More recordings', 'AI notes and summaries', 'Engagement analytics']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['SSO', 'Data residency options', 'Admin controls']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — around 25 recordings per month with unlimited viewers.',
    trial: false,
    trialNote: 'Free trials are commonly offered on paid plans.',
    platforms: ['web', 'ios', 'android', 'macos', 'windows', 'api'],
    api: true,
    apiNote: 'Developer platform and API available on higher tiers.',
    integrations: ['Slack', 'Notion', 'Salesforce', 'HubSpot', 'Zapier', 'Chrome'],
    targetUsers: ['developers', 'product-managers', 'customer-support', 'startups', 'agencies'],
    features: [
      'Screen, camera, and browser recording',
      'Automatic transcripts',
      'AI notes and summaries',
      'Engagement analytics showing where viewers dropped off',
      'Speaker detection and chapters',
      'Embeds and SDK for in-product recording'
    ],
    alternatives: ['miro'],
    competitors: ['Zoom AI', 'Tape'],
    pros: [
      'The transcript and summary are what make it adoptable, since nobody watches long videos',
      'Works inside Slack and Notion, where decisions actually happen',
      'Unlimited viewers even on the free plan',
      'Engagement analytics reveal which parts mattered'
    ],
    limitations: [
      'Recording limits bind on the free plan',
      'Async video works poorly for genuinely sensitive or fast-moving topics',
      'AI features are paywalled',
      'Needs a reasonably fast connection to record'
    ],
    company: 'Atlassian',
    country: 'United States',
    launched: '2015-10-01',
    openSource: false,
    screenshots: undefined,
    status: 'acquired',
    statusNote: 'Acquired by Atlassian; the product continues to operate under its own brand.',
    editorRank: 22,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'sentry',
    name: 'Sentry',
    website: 'https://sentry.io',
    pricingUrl: 'https://sentry.io/pricing/',
    description:
      'Sentry is error monitoring and performance tracing, and its AI features reduce the alert volume that makes teams turn monitoring off: grouping related errors, tracing a regression to a probable commit, and summarising what changed. That is a more valuable application of AI than generating alerts.',
    tagline: 'Error monitoring and performance tracing with AI that groups and explains noise.',
    category: 'developer',
    subcategory: 'observability',
    useCases: ['devops', 'coding', 'app-development', 'data-analysis'],
    pricing: 'freemium',
    pricingNote:
      'Developer plan is free for a small team. Paid plans are usage-based on event volume, which is the number to watch.',
    pricingTiers: [
      {
        name: 'Developer',
        price: '$0',
        period: 'month',
        highlights: ['5,000 errors per month', '1 user', 'Core error monitoring'],
        limits: 'Error and event volume caps'
      },
      {
        name: 'Team',
        price: 'See pricing page',
        period: 'month',
        highlights: ['Higher event volume', 'Performance monitoring', 'AI issue grouping'],
        limits: 'Error and event volume caps'
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['More members', 'Tracing and profiling', 'Advanced integrations']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['Self-hosted options', 'SAML SSO', 'Advanced data controls']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — the Developer plan covers a small team and 5,000 errors per month.',
    trial: false,
    trialNote: 'No time-limited trial; the Developer plan is durable.',
    platforms: ['web', 'ios', 'android', 'macos', 'windows', 'linux', 'api'],
    api: true,
    apiNote: 'Full SDKs and event ingestion API across every major platform.',
    integrations: ['GitHub', 'GitLab', 'Jira', 'Slack', 'Datadog', 'OpenTelemetry'],
    targetUsers: ['developers', 'startups', 'agencies'],
    features: [
      'Error and exception tracking',
      'Performance tracing and profiling',
      'AI grouping of related issues to cut alert volume',
      'Release health and regression tracking',
      'Source context and commit association',
      'Broad language and platform SDK coverage',
      'Self-hosted deployment available on enterprise plans'
    ],
    alternatives: [],
    competitors: ['Datadog', 'New Relic', 'Bugsnag', 'Rollbar'],
    pros: [
      'Issue grouping measurably reduces alert fatigue',
      'Commit association makes a regression traceable to a change',
      'Free tier is sufficient to run in production for a small project',
      'SDK coverage across languages is among the widest available'
    ],
    limitations: [
      'Usage-based pricing makes cost unpredictable as event volume grows',
      'Tracing and profiling are expensive relative to error monitoring',
      'Smaller feature breadth than a full observability platform',
      'The free plan’s event cap can be hit quickly on a busy service'
    ],
    company: 'Functional Software',
    country: 'United States',
    launched: '2010-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 30,
    verifiedAt: '2026-09-26',
    needsVerification: true
  },
  {
    slug: 'postman',
    name: 'Postman',
    website: 'https://www.postman.com',
    pricingUrl: 'https://www.postman.com/pricing/',
    description:
      'Postman is the default client for testing and documenting APIs, and its AI features generate collections and example requests from a description, then write documentation from a collection. The core product remains the reason to use it; the AI removes the tedious part of building a request set.',
    tagline: 'The default API client, with AI generating collections and documentation.',
    category: 'developer',
    subcategory: 'api-tools',
    useCases: ['app-development', 'coding', 'devops', 'data-analysis'],
    pricing: 'freemium',
    pricingNote:
      'Free for individuals and small teams. Paid plans are seat-based and add SSO, audit, and governance features.',
    pricingTiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'month',
        highlights: ['API requests', 'Collections', 'Mock servers', 'Limited collaboration'],
        limits: 'Monthly API requests and collaborator seats'
      },
      {
        name: 'Team',
        price: 'See pricing page',
        period: 'month',
        highlights: ['More seats and requests', 'Collection runner', 'SSO on higher plans']
      },
      {
        name: 'Business',
        price: 'See pricing page',
        period: 'month',
        highlights: ['SSO and SCIM', 'Audit logs', 'Usage analytics']
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'custom',
        highlights: ['Self-hosted', 'Private networking', 'Custom retention']
      }
    ],
    freePlan: true,
    freePlanNote: 'Yes — full API client functionality for individuals and small teams.',
    trial: false,
    trialNote: '30-day trials are commonly offered on paid team plans.',
    platforms: ['web', 'ios', 'android', 'macos', 'windows', 'linux', 'api'],
    api: true,
    apiNote: 'Extensive API for collections, environments, and mock servers.',
    integrations: ['GitHub', 'GitLab', 'Jira', 'Newman CLI', 'OpenAPI', 'Microsoft Teams'],
    targetUsers: ['developers', 'startups', 'agencies'],
    features: [
      'REST, GraphQL, and WebSocket client',
      'Collection generation from a description',
      'Automated documentation from a collection',
      'Mock servers and mock examples',
      'Automated test scripts',
      'Environment and secret management',
      'OpenAPI import and export'
    ],
    alternatives: [],
    competitors: ['Insomnia', 'Hoppscotch', 'Bruno', 'cURL'],
    pros: [
      'The de facto API client, so examples and tutorials already exist',
      'AI removes the tedium of building a request collection by hand',
      'Free tier supports real work, not just evaluation',
      'Documentation generation keeps API docs from rotting'
    ],
    limitations: [
      'Seat pricing and request limits escalate quickly for larger teams',
      'Collection sync and workspace features are increasingly gated',
      'A heavy client with a large feature surface and a steep learning curve',
      'Mock servers on higher tiers are a meaningful cost'
    ],
    company: 'Postman',
    country: 'United States',
    launched: '2012-01-01',
    openSource: false,
    screenshots: undefined,
    status: 'active',
    editorRank: 29,
    verifiedAt: '2026-09-26',
    needsVerification: true
  }
];

export const TOOLS: Tool[] = tools;

export const toolBySlug = new Map(tools.map((t) => [t.slug, t]));

export function getTool(slug: string): Tool | undefined {
  return toolBySlug.get(slug);
}

export function allTools(): Tool[] {
  return tools;
}

export function toolsByCategory(category: string): Tool[] {
  return tools.filter((t) => t.category === category);
}

export function toolsByRank(): Tool[] {
  return [...tools].sort((a, b) => a.editorRank - b.editorRank);
}

export function toolsBySubcategory(subcategory: string): Tool[] {
  return tools.filter((t) => t.subcategory === subcategory);
}

import type {
  Audience,
  Platform,
  PricingModel,
  Subcategory,
  ToolStatus,
  UseCase
} from './types.ts';

export const PRICING_MODELS: Record<
  PricingModel,
  { label: string; desc: string; order: number }
> = {
  free: {
    label: 'Free',
    desc: 'Usable at no cost, with no paid tier required for core features.',
    order: 1
  },
  'free-tier': { label: 'Free tier', desc: 'A no-cost tier with documented limits.', order: 2 },
  'free-trial': { label: 'Free trial', desc: 'Temporary trial access; ongoing free use is not implied.', order: 3 },
  'freemium': {
    label: 'Freemium',
    desc: 'A usable free plan with paid tiers that unlock higher limits or features.',
    order: 4
  },
  paid: {
    label: 'Paid',
    desc: 'A paid subscription is required to use the product.',
    order: 5
  },
  'usage-based': {
    label: 'Usage-based',
    desc: 'Billed per token, request, minute, or credit rather than by seat.',
    order: 6
  },
  'open-source': {
    label: 'Open source',
    desc: 'The core product is published under an open-source licence.',
    order: 7
  },
  'credit-based': { label: 'Credit-based', desc: 'Usage is purchased or consumed as credits.', order: 8 },
  'seat-based': { label: 'Seat-based', desc: 'Pricing is based on user seats.', order: 9 },
  'one-time': { label: 'One-time purchase', desc: 'A one-time license or purchase is described.', order: 10 },
  enterprise: { label: 'Enterprise', desc: 'Enterprise pricing is available; terms may require a quote.', order: 11 },
  'contact-sales': { label: 'Contact sales', desc: 'Pricing requires contacting the vendor.', order: 12 },
  unknown: { label: 'Pricing unknown', desc: 'Pricing has not been verified.', order: 13 },
  'not-disclosed': { label: 'Pricing not disclosed', desc: 'The vendor does not publicly disclose pricing.', order: 14 }
};

export const PLATFORMS: Record<Platform, { label: string; order: number }> = {
  web: { label: 'Web', order: 1 },
  api: { label: 'API', order: 2 },
  ios: { label: 'iOS', order: 3 },
  android: { label: 'Android', order: 4 },
  macos: { label: 'macOS', order: 5 },
  windows: { label: 'Windows', order: 6 },
  linux: { label: 'Linux', order: 7 }
};

export const TOOL_STATUSES: Record<
  ToolStatus,
  { label: string; desc: string; tone: 'neutral' | 'warn' }
> = {
  active: {
    label: 'Active',
    desc: 'The product is operating normally and accepting customers.',
    tone: 'neutral'
  },
  beta: {
    label: 'Beta',
    desc: 'Publicly available but still changing quickly.',
    tone: 'neutral'
  },
  renamed: {
    label: 'Renamed',
    desc: 'The product is live under a different name from the one in this listing.',
    tone: 'warn'
  },
  acquired: {
    label: 'Acquired',
    desc: 'The product was acquired and now operates under new ownership.',
    tone: 'warn'
  },
  pivoted: {
    label: 'Repositioned',
    desc: 'The product changed its primary category since this listing was written.',
    tone: 'warn'
  },
  discontinued: {
    label: 'Discontinued',
    desc: 'The product is no longer available to new customers.',
    tone: 'warn'
  }
};

export const USE_CASES: UseCase[] = [
  {
    slug: 'writing',
    name: 'AI writing tools',
    shortName: 'Writing',
    desc: 'Drafting, editing, rewriting, and long-form content.',
    longDesc:
      'Writing assistants cover everything from a single rephrase to a full research-backed article. The meaningful differences are length handling, voice consistency across a document, and how much editing the output needs before it is publishable.',
    guideSlugs: ['ai-tools-for-email-writing', 'ai-tools-for-content-creators']
  },
  {
    slug: 'coding',
    name: 'AI coding tools',
    shortName: 'Coding',
    desc: 'Code generation, completion, and review inside an editor or terminal.',
    longDesc:
      'Coding assistants are the most heavily adopted category in AI tooling. What separates them is editor integration quality, whether they can read across your whole repository rather than the open file, and how well they handle multi-file changes.',
    guideSlugs: ['best-ai-tools-for-developers']
  },
  {
    slug: 'research',
    name: 'AI research tools',
    shortName: 'Research',
    desc: 'Web-grounded answers, source citation, and literature review.',
    longDesc:
      'Research tools trade a general model for grounding. If the output must be defensible, the deciding factor is whether every claim carries a source you can open and check, not how fluent the summary sounds.',
    guideSlugs: ['ai-tools-for-research']
  },
  {
    slug: 'meetings',
    name: 'AI meeting tools',
    shortName: 'Meetings',
    desc: 'Recording, transcription, summaries, and action-item extraction.',
    longDesc:
      'Meeting tools record the conversation, produce a transcript, and summarise it. The differences that matter are speaker attribution accuracy, whether summaries follow a structure you control, and how well search works across past calls.',
    guideSlugs: ['ai-tools-for-meeting-notes']
  },
  {
    slug: 'knowledge-management',
    name: 'AI knowledge management',
    shortName: 'Knowledge',
    desc: 'Notes, wikis, and connected workspaces with AI retrieval.',
    longDesc:
      'Knowledge tools answer questions across documents you already own. Their value is retrieval quality across a real workspace, not chat quality — if the model cannot find the right page, the feature does not help.',
    guideSlugs: ['ai-tools-for-notion-workflows']
  },
  {
    slug: 'automation',
    name: 'AI workflow automation',
    shortName: 'Automation',
    desc: 'Connecting apps and triggering AI steps without code.',
    longDesc:
      'Automation platforms sit between your existing tools and an AI model. The limits to check are how many actions are included per month, whether AI steps count against that quota, and how failures are surfaced.',
    guideSlugs: ['ai-tools-for-small-business']
  },
  {
    slug: 'image-generation',
    name: 'AI image generation',
    shortName: 'Image',
    desc: 'Text-to-image, inpainting, and style-consistent asset creation.',
    longDesc:
      'Image generators are usually judged on control and consistency rather than single-shot quality. Look for reference-image support, character consistency across a series, and commercial usage rights in the terms.',
    guideSlugs: []
  },
  {
    slug: 'video-editing',
    name: 'AI video editing',
    shortName: 'Video editing',
    desc: 'Editing, cutting, captions, and filler-word removal.',
    longDesc:
      'Video editors using AI remove the mechanical parts of editing: transcript-based cutting, automatic captions, filler-word stripping, and reframing for social formats.',
    guideSlugs: ['ai-tools-for-video-editing']
  },
  {
    slug: 'video-generation',
    name: 'AI video generation',
    shortName: 'Video generation',
    desc: 'Text-to-video, avatars, and synthetic footage.',
    longDesc:
      'Generation tools produce video from text, an image, or an avatar script. Clip length limits and whether output is usable commercially are the two questions to answer first.',
    guideSlugs: []
  },
  {
    slug: 'audio-voice',
    name: 'AI voice and audio',
    shortName: 'Voice',
    desc: 'Text-to-speech, dubbing, and voice cloning.',
    longDesc:
      'Voice tools clone and synthesise speech. Evaluate pronunciation control, latency for long passages, and whether the licence you need is included at your tier.',
    guideSlugs: []
  },
  {
    slug: 'transcription',
    name: 'AI transcription',
    shortName: 'Transcription',
    desc: 'Speech-to-text for interviews, calls, and dictation.',
    longDesc:
      'Transcription tools convert audio to text. Accuracy on accents, multi-speaker separation, and the handling of domain vocabulary are what separate them.',
    guideSlugs: ['ai-tools-for-interview-prep']
  },
  {
    slug: 'presentations',
    name: 'AI presentation tools',
    shortName: 'Presentations',
    desc: 'Slide decks, layouts, and narrative structuring.',
    longDesc:
      'Presentation tools generate a starting deck rather than a finished one. Expect to restyle heavily; the output is a scaffold, and the real question is whether the generated narrative is a useful one.',
    guideSlugs: ['ai-tools-for-presentations']
  },
  {
    slug: 'design',
    name: 'AI design tools',
    shortName: 'Design',
    desc: 'UI design, wireframes, and brand asset work.',
    longDesc:
      'Design tools cover two distinct groups: collaborative canvas applications that added AI features, and AI-native generators. They are not interchangeable — the first improves an existing design workflow, the second starts a new one.',
    guideSlugs: ['ai-tools-for-designers']
  },
  {
    slug: 'seo',
    name: 'AI SEO tools',
    shortName: 'SEO',
    desc: 'Keyword research, site audits, and content optimisation.',
    longDesc:
      'SEO platforms have used AI for years, mostly for analysis rather than generation. The useful features are clustering keywords, surfacing content gaps, and explaining ranking changes.',
    guideSlugs: ['ai-tools-for-seo']
  },
  {
    slug: 'content-marketing',
    name: 'AI content marketing',
    shortName: 'Content marketing',
    desc: 'Copywriting, briefs, and brand-consistent production.',
    longDesc:
      'Content marketing tools generate on-brand copy at volume. The differentiator is brand voice consistency, because a generator that ignores your style guide is cheaper than a writer but produces unusable drafts.',
    guideSlugs: ['ai-tools-for-content-creators']
  },
  {
    slug: 'social-media',
    name: 'AI social media tools',
    shortName: 'Social media',
    desc: 'Scheduling, repurposing, and cross-platform publishing.',
    longDesc:
      'Social tools combine a publishing calendar with AI repurposing — turning one long-form asset into per-platform posts.',
    guideSlugs: ['best-ai-tools-for-marketing', 'ai-tools-for-content-creators']
  },
  {
    slug: 'email',
    name: 'AI email tools',
    shortName: 'Email',
    desc: 'Drafting, tone control, and inbox triage.',
    longDesc:
      'Email tools cover two jobs: writing the message, and triaging what arrives. They are usually bought together but valued differently by support and sales teams.',
    guideSlugs: ['ai-tools-for-email-writing']
  },
  {
    slug: 'sales',
    name: 'AI sales tools',
    shortName: 'Sales',
    desc: 'Prospect research, outreach, and call intelligence.',
    longDesc:
      'Sales tools split between researching and contacting prospects and analysing your own calls. The first group is widely adopted; the second is where the measurable ROI usually is, because call review is a manual task that scales badly.',
    guideSlugs: []
  },
  {
    slug: 'data-analysis',
    name: 'AI data analysis',
    shortName: 'Data',
    desc: 'Spreadsheets, querying datasets, and explaining results.',
    longDesc:
      'Data tools let you query a dataset in natural language. The risk worth understanding is confident arithmetic: language models approximate computation, so verify any figure you intend to publish.',
    guideSlugs: []
  },
  {
    slug: 'customer-support',
    name: 'AI customer support',
    shortName: 'Customer support',
    desc: 'Ticket deflection, drafting replies, and knowledge bases.',
    longDesc:
      'Support tools deflect a share of tickets before they reach a human, and draft the rest. Deflection rate is a vendor-reported number; the number that matters is your own resolution rate after rollout.',
    guideSlugs: ['ai-tools-for-customer-support']
  },
  {
    slug: 'devops',
    name: 'AI DevOps and observability',
    shortName: 'DevOps',
    desc: 'Error monitoring, performance tracing, and incident triage.',
    longDesc:
      'Observability platforms add AI to noise reduction: grouping related errors, explaining a regression, and pointing at the commit that likely caused it.',
    guideSlugs: []
  },
  {
    slug: 'app-development',
    name: 'AI app development frameworks',
    shortName: 'App development',
    desc: 'Building LLM-powered applications with SDKs and runtimes.',
    longDesc:
      'These are developer frameworks rather than end-user products. You choose one when you need control over prompts, tool calling, streaming, and cost — and you accept responsibility for all four.',
    guideSlugs: ['best-ai-tools-for-developers']
  },
  {
    slug: 'model-hosting',
    name: 'AI model hosting',
    shortName: 'Model hosting',
    desc: 'Model hubs, datasets, fine-tuning, and inference endpoints.',
    longDesc:
      'Model hubs are the infrastructure layer: a repository of models, hosted inference, and the compute to fine-tune. They matter when you need a specific open model or must control where inference runs.',
    guideSlugs: []
  },
  {
    slug: 'career',
    name: 'AI career and resume tools',
    shortName: 'Career',
    desc: 'Resume drafting, interview practice, and job search.',
    longDesc:
      'Career use splits into resume optimisation, which is easy to overuse and counterproductive when taken too far, and interview rehearsal, which only works as a practice loop. No tool in this category is listed yet, so there is no page — see the two career guides instead.',
    /**
     * No tool currently carries this use case, so no use-case page will be
     * generated. The guide registry is kept current so the guides that do
     * cover this ground can be cross-linked once a tool is added.
     */
    guideSlugs: ['ai-tools-for-resume', 'ai-tools-for-interview-prep']
  }
];

export const USE_CASE_SLUGS = USE_CASES.map((u) => u.slug);

export const AUDIENCES: Audience[] = [
  {
    slug: 'students',
    name: 'Students',
    pageTitle: 'AI tools for students',
    metaTitle: 'Best AI Tools for Students (2026) — Learning Support, Not Coursework',
    metaDescription:
      'AI tools for students, split by what your institution allows: tools that support learning versus tools that do coursework for you.',
    desc: 'Study, coursework, research, and academic work.',
    longDesc:
      'Student AI use splits into two categories that have nothing to do with each other, and conflating them is the main problem here. Some tools support learning — they make you better at something. Others do coursework, which produces a submission that is not yours. Your institution has a policy about the second and usually no policy at all about the first. Every recommendation below is chosen against the first question: does this help you learn, or does it substitute for the learning?',
    startHere: [
      'Check your institution\'s policy before anything else. It determines what is permitted, and it varies more than students assume.',
      'Pick one general assistant and one tool that cites its sources. The second is the one that matters when your work has to be defensible.',
      'Learn to ask for a question rather than an answer. It is the single habit that separates a study tool from a crutch.'
    ],
    notFor: [
      'Anything you will be examined on under conditions you do not control. The retrieval cue that makes a tool useful is the cue an exam removes.',
      'Producing text you submit as your own. That is a disciplinary matter in most institutions rather than an academic one.',
      'Learning a subject that is the learning itself — you cannot use a language model to develop the judgement a degree is meant to build.'
    ]
  },
  {
    slug: 'developers',
    name: 'Developers',
    pageTitle: 'AI tools for developers',
    metaTitle: 'Best AI Tools for Developers (2026) — By Stack Layer, Not Leaderboard',
    metaDescription:
      'Coding assistants, AI frameworks, and observability, organised by which layer of the stack you are actually missing.',
    desc: 'Coding, debugging, infrastructure, and app building.',
    longDesc:
      'Developer tooling has the highest adoption of any AI category, because the feedback loop is short: write, run, observe. That makes it also the category where bad output is caught fastest. The useful question is not which assistant is cleverest, because that changes monthly, but which of four stack layers you are missing: the editor, the reasoning, the build layer, or production monitoring. The tools below are grouped by layer rather than by rank, because the answer at one layer rarely fixes a problem at another.',
    startHere: [
      'If your process lives in GitHub issues and pull requests, start there. Integration with your workflow is worth more than model quality.',
      'Adopt exactly one completion assistant. Two is not more capability, it is that you can no longer tell which is helping.',
      'If your tasks routinely span five files, an agent that plans the change is the single largest quality difference available.'
    ],
    notFor: [
      'Single-file work does not need an agentic editor. It is overhead, and a completion plugin is sufficient.',
      'Code that cannot leave your infrastructure, on a hosted assistant without a contractual guarantee. For that, a local model is the only answer.',
      'Adopting a framework before you have a problem it solves. LangChain is heavier than a direct API call, and the weight only pays once you need tracing.'
    ]
  },
  {
    slug: 'designers',
    name: 'Designers',
    pageTitle: 'AI tools for designers',
    metaTitle: 'Best AI Tools for Designers (2026) — Where the Line Sits',
    metaDescription:
      'Generative asset work is accepted and automated layout is not. Where the line sits and which tools respect it.',
    desc: 'UI design, wireframes, and production workflows.',
    longDesc:
      'Designers adopt AI unevenly, and the pattern is consistent: generative asset work is widely accepted, automated layout and final UI work is not. The reason is not taste. A tool that proposes a composition is a collaborator; a tool that ships the composition is a replacement, and it is judged as one. So the highest-value AI design tools are the ones operating around the design — prototyping, variants, handoff — rather than on it.',
    startHere: [
      'Learn the tool nearest your actual work. Canva if you produce marketing assets, Figma if you work in product, Midjourney if you need imagery.',
      'Check what your client contract says about generative assets and which tools you may use, before you deliver rather than after.',
      'Reinvest saved time in problem framing and user research, not in more variations. Teams that reinvest in volume get more design, not better.'
    ],
    notFor: [
      'Automated final UI work. The decisions being removed are the job, not the drudgery around it.',
      'Structural layout, where you need a design system rather than a generated composition.',
      'Print production, where the current tools are still weaker than a dedicated workflow.'
    ]
  },
  {
    slug: 'marketers',
    name: 'Marketers',
    pageTitle: 'AI tools for marketers',
    metaTitle: 'Best AI Tools for Marketing (2026) — AI Drafts, Humans Publish',
    metaDescription:
      'SEO, copy, and social tools for marketing teams, with the pattern that works: AI for the draft, human review for the publish.',
    desc: 'SEO, content, email, and campaign work.',
    longDesc:
      'Marketing is where AI output volume most easily outruns quality. Generators are genuinely good at the first draft and at variations, and genuinely risky as a final step. Unedited output is easy to detect and expensive to publish, because a reader can tell when a post was not written by someone with an opinion. The pattern that works is not a tool recommendation; it is knowing which half of the job to hand over.',
    startHere: [
      'Write a brand voice document before buying a dedicated copy tool. Without one, a general assistant does the same job for less.',
      'Use the analysis tools to find what you forgot — a subtopic, a question your draft leaves unanswered — and ignore the content score when it tells you to repeat a keyword.',
      'Make a named human accountable for anything published. Teams that skip review do so because the review step is invisible work.'
    ],
    notFor: [
      'Cold outreach at volume. Generated copy plus volume is the pattern that destroys a sending reputation.',
      'Publishing unedited output. Volume is not a competitive advantage and it is detectable.',
      'Second SEO platforms. Two imperfect estimates resolved twice is worse than one.'
    ]
  },
  {
    slug: 'researchers',
    name: 'Researchers',
    pageTitle: 'AI tools for researchers',
    metaTitle: 'Best AI Tools for Research (2026) — Citation Accuracy First',
    metaDescription:
      'Research AI tools, and why citation accuracy is the one feature to test before anything else.',
    desc: 'Literature review, synthesis, and citation handling.',
    longDesc:
      'Research use demands verifiable sources more than any other category, and citation accuracy is both the feature to test first and the one most often overstated. The risk is not that a model is obviously wrong; it is that it is confidently, fluently, plausibly wrong, in a way that reads exactly like a correct answer. A tool that cites a source which does not support the claim is worse than one that declines to answer, because it looks authoritative while being unverifiable.',
    startHere: [
      'Take a claim you can already check and ask three tools for a sourced answer, then open the citations. You are testing whether the source supports the claim.',
      'Use an answer engine to find candidate sources, not to be your final source.',
      'Keep a record of which claim came from which source. Citation quality in your own writing is what makes a review usable later.'
    ],
    notFor: [
      'A systematic review on its own. That needs reproducible inclusion criteria and a defensible search strategy, which is a protocol rather than a model.',
      'Publishing a review assembled without reading the sources. That is both weak and increasingly detectable.',
      'Any tool with no way to check its sources, for work where being wrong has a cost.'
    ]
  },
  {
    slug: 'startups',
    name: 'Startups',
    pageTitle: 'AI tools for startups',
    metaTitle: 'Best AI Tools for Startups (2026) — Grouped by What They Replace',
    metaDescription:
      'AI tools for startups, grouped by what each one replaces: a hire, a contractor, or a weekend of manual work.',
    desc: 'Shipping faster on a small budget.',
    longDesc:
      'Startups optimise for time-to-value and cost per seat, so the useful framing is not which tool is best but what does this replace. A tool that replaces a hire changes your plan. A tool that replaces a contractor changes your budget. A tool that replaces a weekend of manual work changes your week. The tools below are grouped that way, because "best tools for startups" is not a category — it is a budget question with a deadline attached.',
    startHere: [
      'Buy one general assistant per person who writes or researches. Cheapest, broadest, easiest to cancel.',
      'Add workflow automation only once you can name the trigger and the process. Automating an unclear process makes confusion look systematic.',
      'Work out per-seat economics before an annual commitment. Two of nine people benefiting is better served by a cheaper tier for those two.'
    ],
    notFor: [
      'Automation before the process has been run manually enough times to know what wrong looks like.',
      'Self-hosting to save money. At small scale the compute plus operational responsibility exceeds the API bill.',
      'Buying tools per function. The cost of deciding which tool owns which process exceeds the time it saves.'
    ]
  },
  {
    slug: 'content-creators',
    name: 'Content creators',
    pageTitle: 'AI tools for content creators',
    metaTitle: 'Best AI Tools for Content Creators (2026) — Video and Audio First',
    metaDescription:
      'Scripting, editing, and repurposing for creators. Why video and audio tooling matters more here than in most categories.',
    desc: 'Scripting, editing, repurposing, and production.',
    longDesc:
      'Creator workflows are content-shaped rather than document-shaped, which is why video and audio tooling matters more here than in almost any other category. A general writing assistant is the least differentiated thing you could add to a creator stack. The real time saving is in the mechanical editing — cutting, captioning, reframing — and the place it is won or lost is whether you talk to camera, because transcript-based editing is the single largest available gain if you do.',
    startHere: [
      'If you talk to camera, adopt transcript-based editing before anything else. Removing a sentence from the text removes it from the video.',
      'Reuse one long piece across channels rather than producing separately. Per-platform repurposing is the difference between one channel and four.',
      'Use AI to edit your own script drafts rather than to write them. It improves the work without replacing the voice people follow you for.'
    ],
    notFor: [
      'Letting a model write your scripts end to end. The audience follows a specific person, and generic structure is how you stop being one.',
      'Undisclosed generated imagery or voice. Check the platform rules; the line is assistance versus substitution.',
      'Adding a general assistant first. It is the lowest-value tool in a creator stack.'
    ]
  },
  {
    slug: 'small-business',
    name: 'Small businesses',
    pageTitle: 'AI tools for small business',
    metaTitle: 'Best AI Tools for Small Business (2026) — Operational Work',
    metaDescription:
      'AI for small business, focused on repetitive operational work rather than core business logic.',
    desc: 'Operations, communication, and customer handling.',
    longDesc:
      'Small businesses adopt AI for repetitive operational work — scheduling, follow-up, call handling, invoicing — rather than for anything close to the core business. That is the correct prioritisation, because operational work is where the hours are and the risk of getting it wrong is lowest. The number of hours a two-person business spends on handoffs between systems it already pays for is the number worth attacking first.',
    startHere: [
      'Start with the first draft of anything written, including replies to customers who have asked the same question three times.',
      'Automate the handoffs between systems you already pay for. They are invisible work, they are pure glue, and an error there is a delay rather than a wrong decision.',
      'Decide what you will not put into these tools. Customer records going into a consumer tier is the mistake worth avoiding.'
    ],
    notFor: [
      'Anything where a mistake reaches a customer with legal or financial consequence. Contract terms, tax, and anything a regulator would ask about.',
      'Core business logic. The hours are in operations and that is where the safe automation is.',
      'Per-seat pricing for the whole company when two people genuinely benefit.'
    ]
  },
  {
    slug: 'product-managers',
    name: 'Product managers',
    pageTitle: 'AI tools for product managers',
    metaTitle: 'Best AI Tools for Product Managers (2026) — Synthesis, Not More Summaries',
    metaDescription:
      'Turning interview notes and tickets into something structured enough to act on, rather than producing more summaries.',
    desc: 'Specs, user research synthesis, and roadmap work.',
    longDesc:
      'Product work benefits most from synthesis: turning a pile of interview notes, tickets, and survey responses into something structured enough to act on. The common failure is producing yet another summary, which adds reading and removes none. The test of good synthesis is whether the output is uncomfortable, because a genuine finding from five interviews challenges what the team believed. If your research tooling makes you more confident rather than less, it is summarising rather than synthesising.',
    startHere: [
      'State the decision you are trying to make before you collect anything. Research with no decision attached produces a document nobody acts on.',
      'Look for the finding that contradicts your current view and weight it accordingly. Research that only confirms what you believed was not research.',
      'Note the sample size out loud. "Five of twelve users" and "twelve of twelve users" are different sentences.'
    ],
    notFor: [
      'Prioritisation decisions and the argument for them. That is judgement about your context, and delegating it produces a ranking you cannot defend to the team that has to build it.',
      'Generated user quotes. Fabricated quotes in a research document are a credibility problem once someone checks.',
      'Spec generation from a poor structure, which produces something longer and no clearer.'
    ]
  },
  {
    slug: 'customer-support',
    name: 'Customer support teams',
    pageTitle: 'AI tools for customer support',
    metaTitle: 'Best AI Tools for Customer Support (2026) — Measure Your Own Rate',
    metaDescription:
      'Support automation and reply drafting, and why your own resolution rate matters more than a vendor’s deflection number.',
    desc: 'Deflection, reply drafting, and help-centre search.',
    longDesc:
      'Support tooling is sold on deflection rates, and a deflection rate is a vendor-reported number produced before your customers have met your product. The number that matters is your own resolution rate after thirty days, and it frequently moves the other way: a deflected customer who remains unhelped contacts you again by a different channel, usually angrier. Every tool in this category is a retrieval system over documentation you already own, which makes a maintained knowledge base the entire dependency.',
    startHere: [
      'Measure your own resolution rate before rollout, and again at thirty days. If it has not moved, the automation is absorbing contacts rather than solving problems.',
      'Get the documentation right before automating anything. Stale docs mean confident wrong answers delivered at scale.',
      'Automate triage, routing, status lookups, and history summarising first. All are low-risk and all are real work today.'
    ],
    notFor: [
      'An unconstrained bot answering from unsourced material. Constrain it to your own documentation and have an escalation path.',
      'Measuring success by deflection rate alone. It can improve while re-contacts rise, which is the failure case.',
      'Buying before the knowledge base exists. The automation will faithfully deliver whatever is in it, including the mistakes.'
    ]
  },
  {
    slug: 'educators',
    name: 'Educators',
    pageTitle: 'AI tools for educators',
    metaTitle: 'Best AI Tools for Educators (2026) — Preparation and Differentiation',
    metaDescription:
      'AI tools for lesson preparation, assessment, and differentiation, and the accuracy bar that comes with being examined.',
    desc: 'Lesson preparation, assessment, and differentiation.',
    longDesc:
      'Educator tooling has an unusual constraint: the output is often examined by someone other than the person who produced it, which raises the bar on accuracy well above what a general writing tool has to meet. A student using an assistant for revision can absorb an error. A teacher using one to produce material that reaches thirty students cannot, because the error is multiplied and attributed to the institution. Preparation and differentiation are where the returns are; assessment is where the risk is concentrated.',
    startHere: [
      'Use it for preparation volume — differentiated versions of the same material, alternative explanations, practice questions — where a teacher checks the output.',
      'Keep a written policy on what students may use, stated to them directly. Unstated policy becomes an integrity conversation you did not choose.',
      'Use tools that cite sources for anything you will be held to. A confident wrong citation in a handout reaches every student.'
    ],
    notFor: [
      'Grading without human review. The output is examined, and you own the judgement.',
      'Producing personalised material for named students. The privacy obligations are real and the tooling is not designed for them.',
      'Any tool where you cannot see which claims it made, on material you will be held to.'
    ]
  },
  {
    slug: 'agencies',
    name: 'Agencies',
    pageTitle: 'AI tools for agencies',
    metaTitle: 'Best AI Tools for Agencies (2026) — Client Isolation and Consistency',
    metaDescription:
      'Managing multiple client workspaces and deliverables, with the isolation questions that decide whether AI is usable at all.',
    desc: 'Managing multiple client workspaces and deliverables.',
    longDesc:
      'Agencies care about three things the rest of this directory does not: per-client isolation, consistent output across accounts, and the ability to hand work to a client without exposing another client\'s data. The third is the one that decides whether AI tooling is usable, and it is rarely discussed in tool reviews. A general assistant is a shared prompt surface; whether one client\'s material can appear in another client\'s context is a contractual question before it is a technical one.',
    startHere: [
      'Establish per-client isolation before adoption, not after. A privacy mode that excludes the index from training is the minimum, and separate accounts are better.',
      'Write the brand voice once per client, not per campaign. Consistency across accounts is what makes a tool worth the licence.',
      'Check the client contract for AI terms before using anything on their work, and disclose where it is required.'
    ],
    notFor: [
      'Shared accounts across client work, where the isolation question cannot be answered.',
      'Volume work billed by the hour. If a tool makes the work faster, the commercial model was wrong, not the tool.',
      'Anything where the client has not agreed to the terms and the data leaves their environment.'
    ]
  },
  {
    slug: 'sales',
    name: 'Sales teams',
    pageTitle: 'AI tools for sales teams',
    metaTitle: 'Best AI Tools for Sales Teams (2026) — Before the Call and After It',
    metaDescription:
      'Prospecting, outreach, and call intelligence, and why call review is usually the higher-return half.',
    desc: 'Prospecting, outreach, and call intelligence.',
    longDesc:
      'Sales teams adopt AI in two places: before the call, for research and outreach, and after it, for call review and CRM hygiene. The second is usually where the measurable return is, because it removes a manual task rather than adding a new one, and because it improves with practice in a way that outreach tooling does not. The most common mistake is automating the half that was already fast and leaving the half that was slow.',
    startHere: [
      'Start with call transcription and review. It is manual work that scales badly, and the transcript is genuinely the point.',
      'Use research tooling for the part of preparation nobody does — the third page of results — rather than for generating outreach at volume.',
      'Feed review findings back into the call, not just into a report. Review that does not change behaviour is overhead.'
    ],
    notFor: [
      'Cold outreach at volume. It damages the sending reputation and the copy is not the part that fixes it.',
      'Automated CRM entry without review. A wrong field is worse than an empty one, because it is trusted.',
      'Prospecting tools as a replacement for knowing the account. They accelerate preparation; they do not supply judgement.'
    ]
  }
];

export const AUDIENCE_SLUGS = AUDIENCES.map((a) => a.slug);

export const SUBCATEGORIES: Subcategory[] = [
  {
    slug: 'ai-assistants',
    category: 'research',
    name: 'AI assistants',
    desc: 'General-purpose conversational assistants.'
  },
  {
    slug: 'answer-engines',
    category: 'research',
    name: 'Answer engines',
    desc: 'Search-shaped assistants that cite sources.'
  },
  {
    slug: 'code-assistants',
    category: 'developer',
    name: 'Code assistants',
    desc: 'Completion, chat, and agentic coding inside an IDE.'
  },
  {
    slug: 'ai-frameworks',
    category: 'developer',
    name: 'AI frameworks and SDKs',
    desc: 'Libraries for building LLM-powered applications.'
  },
  {
    slug: 'model-hubs',
    category: 'developer',
    name: 'Model hubs',
    desc: 'Model repositories, datasets, and inference endpoints.'
  },
  {
    slug: 'observability',
    category: 'developer',
    name: 'Observability',
    desc: 'Error monitoring and performance tracing.'
  },
  {
    slug: 'api-tools',
    category: 'developer',
    name: 'API tools',
    desc: 'API design, testing, and documentation.'
  },
  {
    slug: 'writing-assistants',
    category: 'productivity',
    name: 'Writing assistants',
    desc: 'Grammar, clarity, and tone correction.'
  },
  {
    slug: 'meeting-assistants',
    category: 'productivity',
    name: 'Meeting assistants',
    desc: 'Recording, transcription, and summaries.'
  },
  {
    slug: 'knowledge-workspaces',
    category: 'productivity',
    name: 'Knowledge workspaces',
    desc: 'Notes and wikis with connected AI.'
  },
  {
    slug: 'whiteboards',
    category: 'productivity',
    name: 'Whiteboards',
    desc: 'Collaborative visual planning.'
  },
  {
    slug: 'async-video',
    category: 'productivity',
    name: 'Async video',
    desc: 'Screen recording for asynchronous updates.'
  },
  {
    slug: 'workflow-automation',
    category: 'productivity',
    name: 'Workflow automation',
    desc: 'No-code connectors and triggers.'
  },
  {
    slug: 'design-platforms',
    category: 'design',
    name: 'Design platforms',
    desc: 'Collaborative canvas applications.'
  },
  {
    slug: 'image-generators',
    category: 'design',
    name: 'Image generators',
    desc: 'Text-to-image and image editing.'
  },
  {
    slug: 'website-builders',
    category: 'design',
    name: 'Website builders',
    desc: 'Hosted site building with publishing.'
  },
  {
    slug: 'presentations',
    category: 'design',
    name: 'AI presentations',
    desc: 'Slide deck generation and narrative structuring.'
  },
  {
    slug: 'seo-platforms',
    category: 'marketing',
    name: 'SEO platforms',
    desc: 'Keyword research, backlinks, and site audits.'
  },
  {
    slug: 'content-optimization',
    category: 'marketing',
    name: 'Content optimisation',
    desc: 'On-page scoring and content briefs.'
  },
  {
    slug: 'copywriting',
    category: 'marketing',
    name: 'AI copywriting',
    desc: 'Marketing copy and brand voice.'
  },
  {
    slug: 'social-scheduling',
    category: 'marketing',
    name: 'Social scheduling',
    desc: 'Publishing calendars and analytics.'
  },
  {
    slug: 'video-editors',
    category: 'video',
    name: 'AI video editors',
    desc: 'Transcript-based and timeline-based editing.'
  },
  {
    slug: 'video-generators',
    category: 'video',
    name: 'Video generators',
    desc: 'Text-to-video and synthetic footage.'
  },
  {
    slug: 'voice-tools',
    category: 'video',
    name: 'Voice and dubbing',
    desc: 'Speech synthesis and localisation.'
  },
  {
    slug: 'transcription-tools',
    category: 'video',
    name: 'Transcription',
    desc: 'Speech-to-text and captions.'
  }
];

export const SUBCATEGORY_SLUGS = SUBCATEGORIES.map((s) => s.slug);

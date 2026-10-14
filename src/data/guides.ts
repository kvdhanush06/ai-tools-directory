import type { Guide } from './types';

/**
 * Guide content.
 *
 * These twenty guides previously existed as twenty byte-identical Astro
 * files that differed only in their title, description and canonical URL.
 * Every one of them contained the same three sentences about choosing tools,
 * the same "pick 1 general assistant + 1 domain tool + 1 automation tool"
 * paragraph, and no links to any tool page at all.
 *
 * Content lives in data rather than in page files so that:
 *   - the guides index, the sitemap, the use-case cross-references and the
 *     category cross-references all read the same records
 *   - every guide is guaranteed to link out to the tools it actually mentions,
 *     because "Tools mentioned" is generated from the picks array
 *   - a tool removed from the directory cannot leave a guide linking to a
 *     page that no longer exists; check-data.mjs fails the build instead
 *
 * Editorial standard applied throughout: where a specific number cannot be
 * verified, the guide links to the vendor's own page rather than asserting a
 * figure. Where the honest answer is "it depends", the guide says what it
 * depends on instead of picking a winner.
 */
export const GUIDES: Guide[] = [
  {
    slug: 'best-ai-tools-for-developers',
    intent: 'best',
    title: 'Best AI tools for developers',
    h1: 'Best AI tools for developers',
    metaTitle: 'Best AI Tools for Developers (2026) — By Layer, Not By Leaderboard',
    metaDescription:
      'Coding assistants, AI frameworks, and observability tools, organised by which layer of the stack you are actually missing.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Most developer AI buying guides are a ranked list of code assistants, which misses the point: the assistants are the layer everyone already has. The useful question is which layer you are missing. Four exist, and the tools in one layer rarely fix a problem in another.',
    picksHeading: 'The four layers, and what each one is for',
    picks: [
      {
        toolSlug: 'github-copilot',
        reason:
          'The in-editor layer. Works in your editor, in pull requests, and on issues, which is a workflow no chat assistant participates in. The default answer for most teams because its value is the GitHub integration rather than the completion.'
      },
      {
        toolSlug: 'cursor',
        reason:
          'The agent-first editor. If your tasks routinely span multiple files, an agent that plans and applies the whole change beats a completion plugin. The cost is learning an editor and request-based pricing.'
      },
      {
        toolSlug: 'claude',
        reason:
          'The reasoning layer. Not a completion tool — the one to reach for when you need to understand an unfamiliar repository or plan a change before writing it.'
      },
      {
        toolSlug: 'vercel-ai-sdk',
        reason:
          'The build layer, for people building AI features rather than using them. Streaming model output into a UI without the weight of a full framework.'
      },
      {
        toolSlug: 'langchain',
        reason:
          'The orchestration layer, for agent workflows and evaluation. Heavier than the alternatives and the right weight once you need tracing to debug a non-deterministic system.'
      },
      {
        toolSlug: 'sentry',
        reason:
          'The production layer. AI-generated code still throws exceptions, and observability is what catches them. Issue grouping measurably reduces alert fatigue.'
      }
    ],
    sections: [
      {
        heading: 'How to choose, in the right order',
        list: [
          'If your work already lives in GitHub issues and pull requests, stay with an assistant that integrates there. No amount of editor automation substitutes for your process already being in the tool.',
          'If your tasks are single-file, a completion plugin is sufficient and an agentic editor is overhead.',
          'If your tasks routinely span five files, an agent that plans the change is the single biggest quality difference available.',
          'If you are building rather than consuming, the SDK and framework layers matter more than any assistant.'
        ]
      },
      {
        heading: 'The mistake worth avoiding',
        paragraphs: [
          'Adopting two completion assistants at once. The cost is not capability, it is that you can no longer tell which one is helping, and the second one gets quietly abandoned. Pick one, use it for a week of real work, and judge it on that rather than on a demo.'
        ]
      },
      {
        heading: 'A workable starting stack',
        paragraphs: [
          'One editor assistant. One general assistant for reasoning about a design before you build it. If you build AI features, one framework. That is three tools, not twelve, and it covers the majority of developer work without a procurement exercise.'
        ]
      }
    ],
    faq: [
      {
        q: 'Do I need a paid coding assistant?',
        a: 'Not to start. The free tiers on GitHub Copilot and Windsurf are both enough to evaluate whether an assistant fits your editor and language. The honest test is whether it survives a week of real work, not whether a demo impressed you. Buy when you hit a limit more than once a week.'
      },
      {
        q: 'Is a general chat assistant good enough for coding?',
        a: 'For three things, yes: reasoning about a design before implementing it, explaining code you have inherited, and writing tests. For producing the code itself, an in-editor assistant is faster because it already has the context.'
      },
      {
        q: 'What about sending proprietary code to a hosted assistant?',
        a: 'It is a real consideration. Enterprise tiers offer contractual guarantees about training on your data, and some assistants offer a privacy mode. For code that cannot leave your infrastructure, a local model is the only answer, and it is a genuine trade-off against capability rather than a free upgrade.'
      }
    ]
  },
  {
    slug: 'best-ai-tools-for-students',
    intent: 'best',
    title: 'Best AI tools for students',
    h1: 'Best AI tools for students',
    metaTitle: 'Best AI Tools for Students (2026) — Learning Support, Not Coursework',
    metaDescription:
      'AI tools for students, split by what your institution allows: tools that support learning versus tools that do coursework for you.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Student AI use splits into two categories that have nothing to do with each other, and conflating them is the main problem here. Some tools support learning. Others do coursework. Your institution has a policy about the second and no policy at all about the first.',
    picksHeading: 'Learning support and coursework, kept separate',
    picks: [
      {
        toolSlug: 'perplexity',
        reason:
          'The best study tool on this list, because it cites every claim. When you can open the source, you can tell whether the answer is right, which is the entire point of learning something.'
      },
      {
        toolSlug: 'claude',
        reason:
          'The strongest option for working through long material — lecture notes, readings, a full textbook chapter — without it losing track of what it read thirty pages ago.'
      },
      {
        toolSlug: 'notion-ai',
        reason:
          'Useful if you already keep your notes in Notion, because it answers questions across your own material rather than a separate chat history.'
      },
      {
        toolSlug: 'chatgpt',
        reason:
          'The most capable general assistant and the one your institution has the strongest opinion about. Check the policy before using it on assessed work.'
      }
    ],
    sections: [
      {
        heading: 'The distinction that matters',
        paragraphs: [
          'A tool that supports learning makes you better at something. A tool that does coursework produces a submission that is not yours. The second is not a more advanced version of the first; it is a different activity, and in most institutions it is a disciplinary matter rather than an academic one.',
          'The practical test: after using the tool, can you do the task unaided? If not, you have not learned the thing, regardless of what is in the submitted file.'
        ]
      },
      {
        heading: 'What is usually allowed',
        list: [
          'Explaining a concept you do not understand',
          'Generating practice questions from your own notes',
          'Critiquing a draft you wrote',
          'Checking your own work against a rubric you wrote first'
        ]
      },
      {
        heading: 'What is usually not',
        list: [
          'Generating text you submit as your own',
          'Answering an assessed question',
          'Producing code for an assignment that assesses your coding',
          'Anything your institution names explicitly'
        ]
      },
      {
        heading: 'Getting more out of a study tool',
        list: [
          'Ask for the explanation at three levels — simple, detailed, and expert — and stop at the level where it stops being useful. The gap between those levels is where your misunderstanding is.',
          'Ask it to quiz you on the part you just read, before you read the next part. Retrieval practice is the thing that works, and a tool makes it cheap.',
          'Ask what a common misconception in this topic is, then check whether you hold it. Most people do.',
          'Ask it to generate practice questions from your own notes rather than from a textbook, so the questions test what you wrote rather than what the author chose to emphasise.'
        ]
      },
      {
        heading: 'When not to use one at all',
        paragraphs: [
          'When you are learning something you will be examined on under conditions you do not control. The retrieval cue that makes a tool useful is the same cue an exam removes, so the practice transfers badly.',
          'Also when the subject is the thing itself. You cannot use a language model to learn to reason, and you cannot use one to develop the judgement a degree in a subject is meant to build. The tool is a accelerant, and accelerators do not teach you to ride.'
        ]
      }
    ],
    faq: [
      {
        q: 'Will using AI get me expelled?',
        a: 'Usually not, and the risk is not what students assume. Detection tools are unreliable, and institutions that care generally address the behaviour through the module tutor rather than through detection. The real risk is that you submit work you do not understand and fail the follow-up examination, which is a far more common outcome than any disciplinary process.'
      },
      {
        q: 'Which AI tool is best for research?',
        a: 'The one that cites its sources, so you can check them. That points to an answer engine rather than a general assistant. A general assistant will produce a confident, well-written paragraph that is quietly wrong, and that is the more dangerous failure mode for a student.'
      },
      {
        q: 'Can I use AI to learn a language?',
        a: 'Yes, and it is one of the better uses, provided you are checking its output rather than accepting it. Ask for corrections, ask why a construction is idiomatic, and be suspicious of fluency you do not yet possess.'
      }
    ]
  },
  {
    slug: 'best-ai-tools-for-marketing',
    intent: 'best',
    title: 'Best AI tools for marketing',
    h1: 'Best AI tools for marketing',
    metaTitle: 'Best AI Tools for Marketing (2026) — AI Drafts, Humans Publish',
    metaDescription:
      'SEO, copy, and social tools for marketing teams, with the pattern that works: AI for the draft, human review for the publish.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Marketing is where AI output volume most easily outruns quality. Generators are genuinely good at the first draft and at variations, and genuinely risky as a final step. The pattern that works is not a tool recommendation; it is knowing which half of the job to hand over.',
    picksHeading: 'Where each tool fits in the workflow',
    picks: [
      {
        toolSlug: 'chatgpt',
        reason:
          'The general workhorse for marketing: briefs, variations, and thinking through positioning. Strong enough that a dedicated copy tool is optional for most teams.'
      },
      {
        toolSlug: 'jasper',
        reason:
          'Worth it when brand voice is the bottleneck. It holds your style guide and positioning as first-class inputs, so output matches the brand without being flattened into generic copy.'
      },
      {
        toolSlug: 'semrush',
        reason:
          'For analysis rather than generation. Keyword research, site audits, and content grading have used AI for years, and that analysis is where the time saving actually is.'
      },
      {
        toolSlug: 'ahrefs',
        reason:
          'The backlink question. When you need to know who links to a competitor, this is the reference dataset, and no amount of copywriting tooling answers that.'
      },
      {
        toolSlug: 'buffer',
        reason:
          'Publishing and repurposing. One asset becomes per-platform variants sized and formatted for each channel, which is the part of social work that consumes time.'
      }
    ],
    sections: [
      {
        heading: 'The pattern that works',
        paragraphs: [
          'AI for the draft, human review for the publish. This is not a compromise, it is the correct division of labour. Generation is cheap and volume is not a competitive advantage; a reader can tell when a post was not written by someone with an opinion.',
          'The teams getting real value are the ones using AI to produce more first drafts and variants per idea, and spending the time saved on the review step. The teams struggling are the ones generating more finished-looking content and skipping review, because unedited output is easy to detect and expensive to publish.'
        ]
      },
      {
        heading: 'On optimising to an SEO score',
        paragraphs: [
          'Content optimisation tools score a draft against what currently ranks. That score is correlated with ranking, not causal, and treating it as a target is a reliable way to produce writing that satisfies a number and satisfies no reader.',
          'Use the score to find what you forgot — a topic you have not covered, a question your draft does not answer — and ignore it when it tells you to add another instance of a keyword you already have.'
        ]
      },
      {
        heading: 'A realistic team setup',
        list: [
          'One general assistant for briefs and variations',
          'One SEO platform, chosen by whether you need keyword research or backlinks',
          'One social scheduler with repurposing, once you are posting to three or more channels',
          'A brand voice document, which is what makes a dedicated copy tool worth buying'
        ]
      }
    ],
    faq: [
      {
        q: 'Will Google penalise AI-written content?',
        a: 'Not for being AI-written. The official position is that they care about content being people-first and useful, regardless of how it was produced. The practical risk is different: a low-quality page written at scale is bad for the brand whether or not a model drafted it, and thin scaled content tends to get filtered out for lack of value rather than method.'
      },
      {
        q: 'Is a dedicated copywriting tool worth it over a general assistant?',
        a: 'Only when brand voice is your bottleneck. If you can write a style guide and paste it into a general assistant, the dedicated tool is saving you effort you may not need. If output keeps coming back sounding generic despite a style guide, the dedicated tool is the fix, because it holds brand context as a structured input rather than hoping it lands.'
      },
      {
        q: 'How do I stop my team publishing unedited AI text?',
        a: 'Process, not tooling. Require a named human to be accountable for anything published, and make the review step visible. Teams that skip review do so because it is invisible work; the ones that do not, review.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-video-editing',
    intent: 'use-case',
    title: 'AI tools for video editing',
    h1: 'AI tools for video editing',
    metaTitle: 'AI Tools for Video Editing (2026) — Transcript, Captions, Reframe',
    metaDescription:
      'Transcript-based editing, automatic captions, filler-word removal and auto-reframe, and which parts of video editing AI genuinely removes.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Video is where AI has delivered the most visible gains, because transcription turns editing into a text problem. Editing a transcript is genuinely faster than editing a timeline, and that is not a gimmick — it is a different medium for the same job.',
    picksHeading: 'What each tool actually automates',
    picks: [
      {
        toolSlug: 'descript',
        reason:
          'The transcript-first editor. Remove a sentence from the text and it is removed from the video. Filler-word removal takes seconds instead of the manual hunt it normally costs.'
      },
      {
        toolSlug: 'capcut',
        reason:
          'The free option that is genuinely free. Auto-captions, background removal, and auto-reframe for vertical formats, with no watermark on the core workflow.'
      },
      {
        toolSlug: 'runway',
        reason:
          'For generation and transformation rather than editing. Video-to-video, motion brush, and inpainting, with a real timeline for finishing the result.'
      },
      {
        toolSlug: 'veed',
        reason:
          'Browser-based, with subtitle translation into many languages being the standout. Useful for review links when you do not want someone installing anything.'
      }
    ],
    sections: [
      {
        heading: 'The parts AI genuinely removes',
        list: [
          'Filler-word removal, if you record spoken content. This is the single largest time saving available and it is reliable.',
          'Automatic captions, including styling and repositioning. Reliable enough that manually typing captions is now a choice rather than a necessity.',
          'Auto-reframe between horizontal and vertical. Saves a manual keyframe pass for every social variant.',
          'Transcript-based cutting for interviews and podcasts. Removing a rambling answer is a text operation, not a timeline one.'
        ]
      },
      {
        heading: 'The parts it does not',
        list: [
          'Judging which take is best. A model can cut the fat; it cannot tell you the third answer was the honest one.',
          'Colour and final polish. Still manual, and still where professional editors spend their time.',
          'Story structure. AI edits what you give it, and cannot tell you the piece does not work.'
        ]
      },
      {
        heading: 'On cloud processing',
        paragraphs: [
          "Every tool here processes in the cloud, so your footage is uploaded. If you work on unreleased or client-confidential material, that is a genuine consideration rather than a technicality — check each vendor's retention policy, and do not assume deleting a project deletes the media."
        ]
      }
    ],
    faq: [
      {
        q: 'Is CapCut really free?',
        a: 'The core editor is, including auto-captions and background removal, which is unusual in this category. Some assets and effects are watermarked without payment, and CapCut is published by ByteDance, so if data jurisdiction matters to you, read the current terms rather than assuming.'
      },
      {
        q: 'Is transcript-based editing better than a timeline?',
        a: 'For spoken content, yes, substantially. For anything visual, no — you still need a timeline. Most editors end up using both, cutting the dialogue in the transcript and assembling the pieces on a timeline.'
      },
      {
        q: 'How accurate are automatic captions?',
        a: 'Good on clean audio with one speaker, and poor with crosstalk, accents, and background noise. Always review before publishing, particularly for names and technical terms, which is where the errors concentrate.'
      }
    ]
  },
  {
    slug: 'free-ai-tools-worth-using',
    intent: 'free',
    title: 'Free AI tools worth using',
    h1: 'Free AI tools worth using',
    metaTitle: 'Free AI Tools Worth Using (2026) — Durable Tiers, Not Just Trials',
    metaDescription:
      'Which AI free tiers are durable enough to build a habit on, and which are trials wearing a free label.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'A free plan and a free trial are different things, and the distinction is the whole subject of this page. A trial ends; a plan you can build a habit on does not. Everything below has a durable free tier, and the limit that matters is noted rather than glossed over.',
    picksHeading: 'Free tiers worth building a habit on',
    picks: [
      {
        toolSlug: 'gemini',
        reason:
          'A free tier with real limits that reset, native access to your Google documents, and a very large context window. The strongest free substitute for document work.'
      },
      {
        toolSlug: 'claude',
        reason:
          'Full model access on the free tier with lower message caps. If you are being interrupted mid-task, that is a volume problem rather than a capability one.'
      },
      {
        toolSlug: 'perplexity',
        reason:
          'Free with a daily search allowance, and the right free tool specifically for questions you need sourced rather than answered from a general model.'
      },
      {
        toolSlug: 'hugging-face',
        reason:
          'Free hosting for public models and datasets with community inference endpoints. Useful if you are building rather than chatting.'
      },
      {
        toolSlug: 'langchain',
        reason:
          'Free and open source, and its LangSmith tier has a free trace allowance, so you can debug a non-deterministic pipeline before paying for observability.'
      },
      {
        toolSlug: 'github-copilot',
        reason:
          'A free coding tier with monthly completion quotas. Enough to find out whether an assistant fits your editor and language.'
      }
    ],
    sections: [
      {
        heading: 'How to tell a durable free tier from a trial',
        list: [
          'A trial has an end date. A free plan has a limit that resets on a cycle. A one-time credit allowance is a trial with better branding.',
          'A durable plan resets monthly or daily. You can rely on it next week, which is what makes it habit-forming.',
          'A trial typically says "free for 30 days" on the pricing page. A plan says "Free" with a usage cap and no end date.'
        ]
      },
      {
        heading: 'What free actually costs you',
        paragraphs: [
          'Volume, not capability. The free tiers of the major assistants generally expose the same or nearly the same models as the paid tiers, with lower caps. You are trading throughput for cost, and for most people the cap is generous until it is suddenly not.',
          'The other thing free costs is privacy. Consumer tiers generally permit some use of your prompts for product improvement, and the free tier is no different. If you are handling anything sensitive, that is a reason to pay or to move to a product that does not train on your data.'
        ]
      },
      {
        heading: 'When to stop being free',
        paragraphs: [
          'The signal is not the price and it is not a moral position. It is hitting a limit more than twice in a week. At that point the free tier is costing you more time than the paid one would cost you money, and the honest calculation favours paying.'
        ]
      }
    ],
    faq: [
      {
        q: 'Will these free tiers still exist next year?',
        a: 'Probably, and it is worth assuming they get more restricted rather than less — the economics of free inference are not improving for vendors. If your workflow depends on a free tier, keep the option of paying for it in mind rather than building a dependency you cannot afford.'
      },
      {
        q: 'Are free tiers the same models as paid?',
        a: 'For the major assistants, usually the same or nearly the same models with lower caps. For some products the free tier routes to a smaller model, so test the output quality on work you care about before assuming equivalence.'
      },
      {
        q: 'Is there a free AI tool that is actually as good as a paid one?',
        a: 'For a great deal of work, yes. The free tiers of the major assistants are usable without payment and have improved steadily. The gap opens when you need volume, an API, or contractual guarantees about your data — those are the three things worth paying for.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-research',
    intent: 'use-case',
    title: 'AI tools for research',
    h1: 'AI tools for research',
    metaTitle: 'AI Tools for Research (2026) — Citation Accuracy First',
    metaDescription:
      'Research AI tools, and why citation accuracy is the one feature to test before anything else.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Research use demands verifiable sources more than any other category, and citation accuracy is both the single feature to test first and the one most often overstated. Everything below is organised around that, rather than around which model is cleverest.',
    picksHeading: 'Tools ordered by how verifiable their output is',
    picks: [
      {
        toolSlug: 'perplexity',
        reason:
          'Every factual claim carries a numbered citation that opens the source. That single property is why it is first on a research list, and it also makes it easy to catch the model being wrong.'
      },
      {
        toolSlug: 'claude',
        reason:
          'The right tool for synthesis rather than lookup. Give it a document set and it will work through it; it will not search the web for you, which is a feature when your sources are already chosen.'
      },
      {
        toolSlug: 'chatgpt',
        reason:
          'Capable with browsing enabled and cite sources, but citation is one mode rather than the whole design. Better suited to analysis than to a literature review.'
      },
      {
        toolSlug: 'notion-ai',
        reason:
          'Answers questions across your own workspace. Useful when your sources are internal documents rather than published literature.'
      },
      {
        toolSlug: 'hugging-face',
        reason:
          'The route to a specific scholarly model or dataset, when you need the primary artefact rather than a summary of it.'
      }
    ],
    sections: [
      {
        heading: 'Test citation accuracy first, before anything else',
        paragraphs: [
          'Take a claim you already know to be checkable and ask three tools for a sourced answer on it. Then open the citations. You are not testing whether the answer is right, you are testing whether the citation supports the claim, because those are different things and the second is what fails silently.',
          'A tool that cites a source which does not say what it is cited for is worse than one that declines to answer, because it looks authoritative while being unverifiable. That is the failure mode this category is prone to.'
        ]
      },
      {
        heading: 'A workable research workflow',
        list: [
          'Use an answer engine to find candidate sources, not to be your final source.',
          'Read the primary source yourself. A summary of a paper is not the paper, and the abstract is not the methodology.',
          'Use a general assistant to synthesise a set of sources you have already read, where you can check its claims against what you read.',
          'Keep a record of which claims came from which source. Citation quality in your own writing is what makes a literature review usable later.'
        ]
      },
      {
        heading: 'On trusting a confident answer',
        paragraphs: [
          'The risk in research is not that a model is obviously wrong. It is that it is confidently, fluently, plausibly wrong, in a way that reads exactly like a correct answer. Calibrated scepticism is a skill, and the practical habit is opening the citation even when the answer looks right — particularly when it looks right.'
        ]
      }
    ],
    faq: [
      {
        q: 'Can I use AI for a literature review?',
        a: 'For orientation, yes. For a review you are submitting, treat the output as a map rather than a source: use it to find what has been written, then read the primary literature. Publishing a review assembled without reading the sources is both academically weak and increasingly detectable.'
      },
      {
        q: 'Which tool is best for a systematic review?',
        a: 'None of them, on their own. A systematic review needs reproducible inclusion criteria and a defensible search strategy, which is a database and a protocol rather than a language model. A tool can help you execute the search; it cannot define the method for you.'
      },
      {
        q: 'How do I check whether a citation is real?',
        a: 'Open it. This sounds obvious and is the step people skip most often, particularly for citations that look plausible. A fabricated citation in a generated bibliography is common, and the model will often produce a real-looking author list attached to a paper that does not exist.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-seo',
    intent: 'use-case',
    title: 'AI tools for SEO',
    h1: 'AI tools for SEO',
    metaTitle: 'AI Tools for SEO (2026) — Analysis Over Generation',
    metaDescription:
      'Keyword research, content optimisation, and why optimising to a score distorts writing.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'SEO has used AI for longer than any other category on this site, and almost all of it is analysis rather than generation. The tools that pay for themselves find things you could not otherwise see; the tools that generate content optimise for a score, which is a proxy that was always imperfect and is now gamed.',
    picksHeading: 'Analysis tools first, generation last',
    picks: [
      {
        toolSlug: 'ahrefs',
        reason:
          'The backlink question. Its link index is the reference point when you need to know who links to a competitor, and the free tier exists for Search Console users.'
      },
      {
        toolSlug: 'semrush',
        reason:
          'The whole workflow in one place. Keyword clustering and content grading save real time, and the cost is justified only if you use enough of it.'
      },
      {
        toolSlug: 'surferseo',
        reason:
          'Turns SEO into a concrete writing specification. Useful for writers who need a definition of done rather than a suggestion.'
      },
      {
        toolSlug: 'buffer',
        reason:
          'Not an SEO tool, but the scheduling and repurposing layer for the distribution half, which is where most of the remaining effort goes.'
      }
    ],
    sections: [
      {
        heading: 'On optimising to a score',
        paragraphs: [
          'A content optimisation tool scores your draft against what currently ranks. That score is correlated with ranking, not causal. Treating it as the target is a reliable way to produce writing that satisfies a number and satisfies no reader.',
          'Use the tool to find what you forgot: a subtopic you have not covered, a question your draft leaves unanswered, a competing page you did not read. Ignore it when it tells you to add another instance of a keyword you already have, because that is where the score stops correlating with anything.'
        ]
      },
      {
        heading: 'The analysis worth paying for',
        list: [
          'Keyword clustering, which turns a thousand-keyword export into a structure you can write against',
          'Content gap analysis against a competitor you are trying to displace rather than imitate',
          'Backlink gap analysis, which is the only part where the tool is genuinely irreplaceable',
          'Search Console integration, which turns a platform into a decision surface rather than a dashboard'
        ]
      },
      {
        heading: 'What not to buy',
        paragraphs: [
          'A second SEO platform. Having two does not make the data better; it makes you choose between two imperfect estimates twice as often. Pick one, and pay for the tier that matches the number of projects you actually run.'
        ]
      }
    ],
    faq: [
      {
        q: 'Does AI content hurt rankings?',
        a: 'Being AI-written is not itself a penalty. Scaled thin content is a problem because it has no value for a reader, regardless of who or what drafted it. The useful question is whether the page would exist if you had not used AI, and if the answer is no, that is the problem.'
      },
      {
        q: 'Is a free SEO tool enough?',
        a: 'For a small site, yes. Both Ahrefs and Semrush have free tiers tied to a Search Console account, and those are sufficient to understand where your traffic comes from. Paid tiers earn their cost when you are actively trying to displace a competitor.'
      },
      {
        q: 'How accurate are keyword volume estimates?',
        a: 'They are modelled estimates, not measurements, and they are most reliable for high-volume head terms and least reliable in the long tail. Treat the numbers as an ordering rather than a forecast, which is how they are useful.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-presentations',
    intent: 'use-case',
    title: 'AI tools for presentations',
    h1: 'AI tools for presentations',
    metaTitle: 'AI Tools for Presentations (2026) — Scaffolds, Not Finished Decks',
    metaDescription:
      'AI presentation generators, and how to judge the narrative rather than the layout.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Generated decks are a scaffold. The layout is the easy part and the narrative is the hard part, so the useful question when evaluating a presentation generator is whether it produced an argument you would have made anyway.',
    picksHeading: 'Generators and the tools that finish the job',
    picks: [
      {
        toolSlug: 'canva',
        reason:
          'The realistic option for most people. AI generation inside a design platform, so the output is a finished, editable asset rather than a deck you still have to style.'
      },
      {
        toolSlug: 'figma',
        reason:
          'For teams where the deck is a design artefact rather than a document. Figma Make produces working prototypes rather than slides, which is often what a product review actually needs.'
      },
      {
        toolSlug: 'tome',
        reason:
          'Listed with a caveat. Tome repositioned after launching as an AI presentation generator, and this listing is flagged pending verification, so check the current product before relying on it.'
      },
      {
        toolSlug: 'framer',
        reason:
          'Relevant when the output is a live site rather than slides, which is increasingly the case for anything customer-facing.'
      }
    ],
    sections: [
      {
        heading: 'Judge the narrative, not the layout',
        list: [
          'Does the generated structure contain a claim, or only a topic? A deck that says "Q3 Results" has told you nothing; one that says "Q3 results fell because onboarding stalled at step two" has.',
          'Would you have made this argument anyway? If not, the generator is substituting for thinking you needed to do.',
          'Is the order defensible? Generators reliably produce a plausible sequence and occasionally an indefensible one.',
          'Is there a point of view? Decks without one read as a list of observations, which is why audiences disengage.'
        ]
      },
      {
        heading: 'What generators are genuinely good at',
        list: [
          'Getting you out of a blank document, which is the real blocker',
          'Producing twenty variants of a structure to choose between',
          'Handling the formatting once the content is decided',
          'Resizing a finished deck into a document or a carousel'
        ]
      },
      {
        heading: 'Fixing the parts generators get wrong',
        paragraphs: [
          'The two recurring problems are density and hedging. Generators fill slides to a uniform word count regardless of how much the slide has to say, and they hedge every claim so nothing is falsifiable. Both are worth correcting by hand before anyone sees the deck.',
          'Density is the one to fix first. A generated slide carrying a paragraph is a slide the audience reads instead of listens to, which means the presenter is talking over text nobody is listening to. Cut until each slide has one idea, and put the detail in what you say.'
        ]
      },
      {
        heading: 'On reusing a deck you already have',
        list: [
          'Use a generator to restructure, not to reword. Feeding it your existing deck and asking for a different sequence preserves your argument and fixes the ordering, which is usually the actual problem.',
          'Keep your own title slide and your own closing slide. They carry the context a generator has no access to.',
          'Reuse your brand template rather than a generated one, so the deck looks like it came from your company.'
        ]
      }
    ],
    faq: [
      {
        q: 'Are AI-generated presentations bad?',
        a: 'The output is a starting point, and the problem is that starting points get presented as finished work. A generated deck that has been rewritten by a person who owns the argument is fine. A generated deck that has been lightly edited is worse than no deck, because it looks credible while saying nothing.'
      },
      {
        q: 'Should I use one for an investor or client meeting?',
        a: 'Use one to draft the structure, then rewrite the content yourself. In those settings the audience is judging your thinking, and a generic argument is a worse signal than an imperfect one.'
      },
      {
        q: 'Do presentation generators work offline?',
        a: 'The generation itself is a cloud service, so no. Some products now cache layouts locally, but the model call is not something you can run on a laptop.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-meeting-notes',
    intent: 'use-case',
    title: 'AI tools for meeting notes',
    h1: 'AI tools for meeting notes',
    metaTitle: 'AI Tools for Meeting Notes (2026) — Speaker Attribution and Search',
    metaDescription:
      'Meeting transcription and summaries, and why speaker attribution and cross-meeting search are the features that pay for themselves.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Most meeting tools are sold on summaries, and summaries are the least valuable output. The features that actually change how a team works are speaker attribution, because it makes transcripts usable without cleanup, and cross-meeting search, because it makes the history worth keeping.',
    picksHeading: 'Ranked by the features that matter after week one',
    picks: [
      {
        toolSlug: 'otter-ai',
        reason:
          'Now branded Otter. Speaker attribution and search across your whole meeting history, which is the feature that pays for itself. Joins the meeting rather than only importing a recording.'
      },
      {
        toolSlug: 'loom',
        reason:
          'Async video rather than live notes. Useful when the meeting was always going to be a recorded update, and the transcript is what makes it watchable.'
      },
      {
        toolSlug: 'notion-ai',
        reason:
          'If your notes already end up in Notion, the value is answering questions across them rather than producing yet another transcript to file away.'
      },
      {
        toolSlug: 'chatgpt',
        reason:
          'For turning a transcript you already have into a summary or a set of action items. Not a recorder, but genuinely useful once you have the text.'
      }
    ],
    sections: [
      {
        heading: 'The features that matter after week one',
        list: [
          'Speaker attribution. Without it a transcript is a wall of unattributed text that nobody will read twice.',
          'Cross-meeting search. The first transcript is worth little; a searchable year of them is worth a great deal.',
          'Custom vocabulary for names and internal terms, which is where the default transcription fails most visibly.',
          'Action-item extraction, provided you will actually use it. Otherwise it is noise.'
        ]
      },
      {
        heading: 'The consent problem',
        paragraphs: [
          'Recording requires the agreement of everyone present, and in some jurisdictions that agreement has to be explicit. Tools that join a meeting and record it without making that visible are a liability rather than a feature.',
          'The practical approach is to announce it at the start of every call, and to have a written policy for which meetings are recorded at all. Teams that skip this end up with a policy conversation they did not choose to have.'
        ]
      },
      {
        heading: 'Where the accuracy actually fails',
        paragraphs: [
          'Crosstalk, accents, and background noise. A transcript of a quiet single speaker in a good microphone is close to perfect; the same meeting with four people in a room with a fan is not. Set expectations accordingly, particularly for legal or compliance uses.'
        ]
      }
    ],
    faq: [
      {
        q: 'Are meeting summaries worth it?',
        a: 'Only if they follow a structure you control and only if someone reads them. The default summary format is generic enough to be useless. Configure it to extract the decisions and the owners, and the same tool becomes worth paying for.'
      },
      {
        q: 'Do I need consent to record a meeting?',
        a: 'In many jurisdictions, yes, and the requirements vary. Treat explicit announcement at the start of the call as the minimum, keep a written policy, and check the law that applies where you are rather than assuming the vendor has covered it.'
      },
      {
        q: 'Is Otter the same as Otter.ai?',
        a: 'It is the same product, rebranded from Otter.ai to Otter. The old domain still works, but the current name is Otter.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-designers',
    intent: 'use-case',
    title: 'AI tools for designers',
    h1: 'AI tools for designers',
    metaTitle: 'Best AI Tools for Designers (2026) — Where the Line Sits',
    metaDescription:
      'Generative asset work is accepted and automated layout is not. Where the line sits and which tools respect it.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Designers adopt AI unevenly, and the pattern is consistent: generative asset work is widely accepted, automated layout and final UI work is not. The reason is not taste, it is that the decisions being removed are the job.',
    picksHeading: 'Accepted in the field, and the tools doing it',
    picks: [
      {
        toolSlug: 'figma',
        reason:
          'The collaborative canvas that product teams actually work in. Its AI is aimed at prototyping rather than asset generation, which is the right target: it removes work around the design rather than the design.'
      },
      {
        toolSlug: 'canva',
        reason:
          'Magic Design turns a prompt into an editable layout, and the output stays editable. For social and marketing assets produced at volume by people who are not designers, it removes the bottleneck.'
      },
      {
        toolSlug: 'midjourney',
        reason:
          'The reference tool for image quality, and the reason most AI imagery looks the way it does. The Discord interface is a real cost that most people accept in exchange for the output.'
      },
      {
        toolSlug: 'framer',
        reason:
          'Website building where the site is the artefact. Its AI is layout and copy generation against a live preview rather than a chat window, which is the correct interaction model for a site.'
      },
      {
        toolSlug: 'runway',
        reason:
          'Motion and video for designers who need assets rather than stills. Generation, transformation, and a timeline for finishing.'
      }
    ],
    sections: [
      {
        heading: 'Where the line sits, and why',
        paragraphs: [
          'Generative asset work is accepted because it produces material that a designer then uses. Layout and final UI work is resisted because it removes the decisions that constitute the job. A tool that proposes a composition is a collaborator; a tool that ships the composition is a replacement, and it is judged as one.',
          'The practical consequence is that the highest-value AI design tools are the ones that operate around the design — prototyping, variants, handoff — rather than on it.'
        ]
      },
      {
        heading: 'What to do with the time this saves',
        paragraphs: [
          'Nothing interesting, if the saved time is spent producing more variations. The value appears when it is spent on the parts that were previously crowded out: user research, the problem framing, and the argument for why one direction is right. Teams that reinvest there get better design; teams that reinvest in volume get more design.'
        ]
      },
      {
        heading: 'On client work',
        paragraphs: [
          'Check what your client contract says about generative assets and about which tools you may use. Some clients require disclosure, some restrict model providers by data handling, and a few prohibit generated imagery outright. Finding that out after delivery is expensive.'
        ]
      }
    ],
    faq: [
      {
        q: 'Will AI replace designers?',
        a: 'It has replaced part of the production work — resizing, first-pass variations, background removal — which is real. The parts that remain are the ones requiring a decision: what the product should be, which trade-off to accept, why this direction over that one. That is a smaller, higher-value job than the one it was.'
      },
      {
        q: 'Is generated imagery usable commercially?',
        a: 'Usually, and it depends on the plan you bought rather than the tool. Free tiers frequently restrict commercial use, and the terms change. Read the licence for the tier you are on rather than assuming the tool is fine because the images are good.'
      },
      {
        q: 'Should I learn one of these tools?',
        a: 'Learn the one nearest your actual work — Canva if you produce marketing assets, Figma if you work in product, Midjourney if you need imagery. Learning all of them is a worse use of time than getting better at the problem you are being paid to solve.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-content-creators',
    intent: 'use-case',
    title: 'AI tools for content creators',
    h1: 'AI tools for content creators',
    metaTitle: 'Best AI Tools for Content Creators (2026) — Video and Audio First',
    metaDescription:
      'Scripting, editing, and repurposing for creators. Why video and audio tooling matters more here than in most categories.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Creator workflows are content-shaped rather than document-shaped, which is why video and audio tooling matters more here than in almost any other category. A general writing assistant is the least differentiated thing you could add to a creator stack.',
    picksHeading: 'Where the time actually goes',
    picks: [
      {
        toolSlug: 'descript',
        reason:
          'If you talk to camera, transcript-based editing is the single largest time saving available. Removing a sentence from the text removes it from the video, and filler-word removal takes seconds.'
      },
      {
        toolSlug: 'capcut',
        reason:
          'Auto-reframe, captions, and background removal, free. For short-form volume across several platforms it removes the most tedious work for no cost.'
      },
      {
        toolSlug: 'elevenlabs',
        reason:
          'Narration, dubbing, and fixing a mispronounced word without re-recording. Its weakness is character-based billing, which is easy to overspend on without monitoring.'
      },
      {
        toolSlug: 'runway',
        reason:
          'For B-roll and cutaways rather than your face. Generation, video-to-video transformation, and inpainting when something needs removing.'
      },
      {
        toolSlug: 'buffer',
        reason:
          'Repurposing one asset into per-platform variants, which is the difference between posting to one channel and posting to four.'
      },
      {
        toolSlug: 'chatgpt',
        reason:
          'Scripting and ideation. The least differentiated tool here and still worth having, but do not expect it to be where you find the time saving.'
      }
    ],
    sections: [
      {
        heading: 'Where creator time actually goes',
        list: [
          'Editing, specifically the mechanical parts: cutting, captioning, reframing. This is what tooling genuinely removes.',
          'Repurposing one long piece into several short ones. Subtitling and auto-reframe cover most of it.',
          'Scripting and ideation, where AI is adequate rather than transformative.',
          'Everything that is actually you, which is the part no tool touches and the reason the audience follows you.'
        ]
      },
      {
        heading: 'On using AI for scripts',
        paragraphs: [
          'It works, and most audiences will not notice. The problem is cumulative: a creator whose scripts are all generically structured eventually sounds like everyone else, and the reason people follow a creator is that they sound like a specific person.',
          'The productive use is as an editor of your own drafts. Draft it yourself, then use AI to find the flabby middle and the weak transitions. That improves the work without replacing the voice that makes it worth following.'
        ]
      },
      {
        heading: 'A realistic stack',
        paragraphs: [
          'One editor with transcript-based cutting. One repurposing tool if you post to more than two channels. One voice tool if you narrate regularly. That is a small stack, and adding a general assistant is the last thing that pays.'
        ]
      }
    ],
    faq: [
      {
        q: 'Should creators disclose AI use?',
        a: 'For generated imagery or voice, disclosure is often both a legal requirement and an audience expectation, and check the platform rules. For using AI to edit your own footage or tighten your own script, disclosure is generally not expected. The line is between assistance and substitution.'
      },
      {
        q: 'Is auto-captioning accurate enough to publish?',
        a: 'For accessibility, far better than no captions. For accuracy, review it — errors concentrate on names and technical terms, which is exactly where captions matter most to a deaf viewer.'
      },
      {
        q: 'What is the best free tool for a new creator?',
        a: 'CapCut, without qualification. The core editor is genuinely free including captions and background removal, and auto-reframe removes the most tedious part of going from one format to several.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-customer-support',
    intent: 'use-case',
    title: 'AI tools for customer support',
    h1: 'AI tools for customer support',
    metaTitle: 'Best AI Tools for Customer Support (2026) — Measure Your Own Rate',
    metaDescription:
      'Support automation and reply drafting, and why your own resolution rate matters more than a vendor’s deflection number.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Support tooling is sold on deflection rates, and a deflection rate is a vendor-reported number produced before your customers have met your product. The number that matters is your own resolution rate after rollout, and it frequently moves the other way.',
    picksHeading: 'The two jobs, which are sold bundled and valued differently',
    picks: [
      {
        toolSlug: 'zapier',
        reason:
          'The integration layer underneath most support automation. Connects your helpdesk to the rest of the stack, and its AI steps can classify and route before a human sees a ticket.'
      },
      {
        toolSlug: 'notion-ai',
        reason:
          'If your help content lives in a knowledge base, answering accurately from that content is the whole problem. Retrieval quality across your own documentation is what determines whether deflection actually works.'
      },
      {
        toolSlug: 'chatgpt',
        reason:
          'Reply drafting. Genuinely useful for the mechanical part of writing a clear answer, provided someone reads it before it goes out.'
      },
      {
        toolSlug: 'otter-ai',
        reason:
          'Support is one of the highest-value uses of call and meeting transcription, because call review is manual work that scales badly and this is the one place the transcript is genuinely the point.'
      }
    ],
    sections: [
      {
        heading: 'Deflection is not resolution',
        paragraphs: [
          'Deflection means the customer did not contact you. Resolution means the problem was fixed. Those are different, and a deflected customer who remains unhelped will contact you again by a different channel, usually angrier.',
          'Measure resolution rate on your own queue after thirty days. If it has not moved, the automation is absorbing contacts rather than solving problems, and no vendor dashboard will tell you that.'
        ]
      },
      {
        heading: 'The condition for any of it working',
        paragraphs: [
          'A maintained, accurate knowledge base. Every tool in this category is a retrieval system over documentation; if the documentation is stale, the automation confidently delivers stale answers at scale.',
          'This is unglamorous work and it is the entire dependency. Teams that skip it see deflection rise and satisfaction fall, and conclude the tool is at fault.'
        ]
      },
      {
        heading: 'What to automate first',
        list: [
          'Triage and routing, which is cheap and low-risk',
          'Status lookups, which are deterministic and where a wrong answer is obvious',
          'Drafting replies for human review, keeping the human in the loop',
          'Summarising long ticket history, which is real work today'
        ]
      }
    ],
    faq: [
      {
        q: 'Will AI replace support agents?',
        a: 'It removes the mechanical work — routing, lookups, first drafts, summarising history — which is a large share of queue volume and a small share of what makes a good agent good. Teams get smaller, the remaining work is harder, and the job becomes more about the cases that actually need judgement.'
      },
      {
        q: 'What deflection rate is good?',
        a: 'Any specific number is marketing. Measure yours before rollout, measure it at thirty and ninety days, and treat a rise in re-contacts as the counterweight. A number that improves while re-contacts also improve is real; one that improves while re-contacts rise is not.'
      },
      {
        q: 'What about hallucinated answers to customers?',
        a: 'It is the main risk, and it is a function of your documentation quality rather than the model. Constrain the system to answer only from your own sources, and have a defined escalation path for anything it cannot source.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-product-managers',
    intent: 'use-case',
    title: 'AI tools for product managers',
    h1: 'AI tools for product managers',
    metaTitle: 'Best AI Tools for Product Managers (2026) — Synthesis, Not More Summaries',
    metaDescription:
      'Turning interview notes and tickets into something structured enough to act on, rather than producing more summaries.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Product work benefits most from synthesis: turning a pile of interview notes, tickets, and survey responses into something structured enough to act on. The common failure is producing yet another summary, which adds reading and removes none.',
    picksHeading: 'Tools by what they replace',
    picks: [
      {
        toolSlug: 'chatgpt',
        reason:
          'The synthesis tool. Give it interview transcripts or a ticket export and it will cluster themes across them, which is the work that takes a human an afternoon.',
          },
      {
        toolSlug: 'notion-ai',
        reason:
          'Answers questions across your existing specs and research, which is useful once the knowledge base is real rather than aspirational.'
      },
      {
        toolSlug: 'miro',
        reason:
          'Workshop clustering and board summarisation. Its AI operates on facilitation problems, which is the right target for the session rather than for the follow-up.'
      },
      {
        toolSlug: 'perplexity',
        reason:
          'For the external half of the job: competitive research and market context, with citations you can put in front of a stakeholder.'
      },
      {
        toolSlug: 'grammarly',
        reason:
          'Not interesting, and worth it anyway. Specs and user-facing copy read better after a pass from something that is not you.'
      }
    ],
    sections: [
      {
        heading: 'The synthesis job, described properly',
        list: [
          'Cluster interview notes by theme rather than by question asked',
          'Count how often a theme appears across a sample, and notice the one that appears twice in the same customer segment',
          'Separate what customers asked for from the problem underneath, which is almost never the same thing',
          'Produce something a team can disagree with, rather than something that reads as settled'
        ]
      },
      {
        heading: 'The failure mode',
        paragraphs: [
          'A summary of a summary. If a tool produces a document nobody argues with, it has removed the useful part. The output of good synthesis should be uncomfortable, because a genuine finding from five interviews challenges what the team believed.',
          'If your research tooling makes you more confident rather than less, it is summarising rather than synthesising.'
        ]
      },
      {
        heading: 'What not to automate',
        paragraphs: [
          'Prioritisation decisions and the argument for them. That is judgement about your specific context, and delegating it produces a plausible ranking with no rationale you can defend to the team that has to build it.'
        ]
      },
      {
        heading: 'Turning research into a decision',
        list: [
          'State the decision you are trying to make before you collect anything. Research with no decision attached produces a document nobody acts on.',
          'Look for the finding that contradicts your current view, and weight it accordingly. Research that only confirms what you believed was not research.',
          'Record what you would need to see to change your mind. If nothing would, you are looking for confirmation, and the tool will happily provide it.',
          'Note the sample size out loud. "Five of twelve users" and "twelve of twelve users" are different sentences and read identically once summarised.'
        ]
      },
      {
        heading: 'Spec quality is mostly a writing problem',
        paragraphs: [
          'Most spec problems are ambiguity rather than omission: two engineers reading the same spec build different things, and both were reasonable. A tool that rewrites a vague sentence into a precise one is more useful than one that adds structure.',
          'The failure mode is a spec that got longer without getting clearer, which is what happens when you ask a model to expand a document rather than to identify the ambiguous parts. Ask which sentences admit two readings, and fix those.'
        ]
      }
    ],
    faq: [
      {
        q: 'Can AI prioritise our backlog?',
        a: 'It can generate a ranking from whatever inputs you give it, and the ranking will be no better than the inputs. Value scoring, effort estimation, and strategic fit are judgements about your situation. Use AI to assemble the evidence, and make the call yourself.'
      },
      {
        q: 'How do I stop AI inventing user quotes?',
        a: 'Never let it write the quote. Have it point to the note where something was said, and transcribe from the recording. Fabricated user quotes in a research document are a serious credibility problem once someone checks.'
      },
      {
        q: 'Is a spec-writing tool worth it?',
        a: 'Marginally, and only once your specs are consistent enough for a generator to imitate them. Generating a first draft of a well-structured template saves an hour; generating a first draft of a spec with a poor structure produces something that needs more work than starting again.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-startups',
    intent: 'use-case',
    title: 'AI tools for startups',
    h1: 'AI tools for startups',
    metaTitle: 'Best AI Tools for Startups (2026) — Grouped by What They Replace',
    metaDescription:
      'AI tools for startups, grouped by what each one replaces: a hire, a contractor, or a weekend of manual work.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Startups optimise for time-to-value and cost per seat, so the useful framing is not "which tool is best" but "what does this replace". A tool that replaces a hire changes your plan. A tool that replaces a contractor changes your budget. A tool that replaces a weekend of manual work changes your week.',
    picksHeading: 'Grouped by what each one replaces',
    picks: [
      {
        toolSlug: 'chatgpt',
        reason:
          'Replaces a contractor for drafting, analysis, and research. Not a hire, and should not be staffed as one.'
      },
      {
        toolSlug: 'cursor',
        reason:
          'Replaces a weekend of manual work for a small engineering team. The clearest time-to-value story in the directory if your tasks span multiple files.'
      },
      {
        toolSlug: 'zapier',
        reason:
          'Replaces a contractor for the connector work nobody wants to own. Per-task billing means it is cheap until it is not, so watch the task count.'
      },
      {
        toolSlug: 'claude',
        reason:
          'Replaces a contractor for document work at the pre-product stage: specs, research, and anything requiring long-context reading.'
      },
      {
        toolSlug: 'grammarly',
        reason:
          'Replaces a proofreading pass. Unglamorous, and it applies to every piece of copy the company produces.'
      },
      {
        toolSlug: 'notion-ai',
        reason:
          'Replaces manual searching through the company wiki, which is real time in a small team where everyone asks everyone.'
      }
    ],
    sections: [
      {
        heading: 'The order to buy in',
        list: [
          'First: one general assistant, per person who writes or researches. Cheapest, broadest coverage, easiest to cancel.',
          'Second: one workflow automation tool, once you have a specific manual process worth automating and can name the trigger.',
          'Third: one specialist tool for the bottleneck, chosen from your own support or data rather than from a category list.',
          'Last: anything seat-based for the whole company. Seat economics only work when utilisation is high, and early-stage utilisation rarely is.'
        ]
      },
      {
        heading: 'On seat-based pricing at small scale',
        paragraphs: [
          'A tool priced per seat is only cheap if everyone uses it. A startup where two of nine people genuinely benefit is better served by a cheaper tier for those two, which most vendors do not offer. This is worth working out before an annual commitment rather than after.'
        ]
      },
      {
        heading: 'What not to do early',
        paragraphs: [
          'Do not build automation on top of a process you have not run manually enough times to know what it looks like when it is wrong. Automating an unclear process produces a faster version of the confusion, and the confusion now looks like a system.'
        ]
      }
    ],
    faq: [
      {
        q: 'How many AI tools should a ten-person startup have?',
        a: 'Fewer than you think. One general assistant, one automation tool, and one specialist for the actual bottleneck. Beyond that the cost of deciding which tool owns which process exceeds the time it saves.'
      },
      {
        q: 'Is it worth automating before we know the process?',
        a: 'No. Run the process manually until it is boring and predictable, then automate it. Automating an unclear process makes the confusion look systematic, which is worse than the original problem.'
      },
      {
        q: 'Should we self-host a model to save money?',
        a: 'Rarely at small scale. The compute cost plus the operational responsibility usually exceeds the API bill, and the capability gap against a frontier model is real. Self-hosting becomes rational when inference volume is high and the data cannot leave your infrastructure.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-small-business',
    intent: 'use-case',
    title: 'AI tools for small business',
    h1: 'AI tools for small business',
    metaTitle: 'Best AI Tools for Small Business (2026) — Operational Work',
    metaDescription:
      'AI for small business, focused on repetitive operational work rather than core business logic.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Small businesses adopt AI for repetitive operational work — scheduling, follow-up, call handling, invoicing — rather than for anything close to the core business. That is the correct prioritisation, because operational work is where the hours are and the risk of getting it wrong is lowest.',
    picksHeading: 'Operational work first',
    picks: [
      {
        toolSlug: 'zapier',
        reason:
          'Connects the systems a small business already pays for and automates the handoffs between them. The most common first purchase, and the task limits need watching.'
      },
      {
        toolSlug: 'chatgpt',
        reason:
          'The general answer for anything involving writing: customer replies, proposals, product descriptions, internal notes. Its breadth is the point for a small team.'
      },
      {
        toolSlug: 'otter-ai',
        reason:
          'If you are on the phone with customers regularly, call transcription and summarising removes a real chunk of admin and gives you the record you were writing by hand.'
      },
      {
        toolSlug: 'canva',
        reason:
          'Marketing assets produced in-house, which for a small business is usually the only design capability available.'
      },
      {
        toolSlug: 'notion-ai',
        reason:
          'One knowledge base for a small team where everyone asks everyone. Worth more at five people than at fifty.'
      }
    ],
    sections: [
      {
        heading: 'Where small businesses actually save time',
        list: [
          'First draft of anything written, including replies to customers who have asked the same question three times',
          'Transcribing and summarising calls, which is otherwise done by hand or not at all',
          'Handoffs between systems, which is where a small business loses the most time without noticing',
          'Producing marketing assets, because the alternative is paying a designer for a set of social posts'
        ]
      },
      {
        heading: 'Data handling deserves five minutes of thought',
        paragraphs: [
          'Customer data goes into these tools. Consumer tiers generally permit some use of your prompts for product improvement, which means customer information may end up somewhere you would not choose.',
          'For a business handling customer records, use a tier with contractual guarantees, or restrict the tools to material that is not sensitive. This is a small cost to avoid a problem you cannot undo.'
        ]
      },
      {
        heading: 'What to leave alone',
        paragraphs: [
          'Anything where a mistake reaches a customer directly with legal or financial consequence. Contract terms, tax, and anything a regulator would ask about are not places to be experimental. Automate the surrounding admin, not the judgement.'
        ]
      }
    ],
    faq: [
      {
        q: 'Is AI worth it for a two-person business?',
        a: 'For the writing and the research, yes, immediately. For workflow automation, less so at that size: the setup cost exceeds the saving until there are more handoffs than you can hold in your head. Start with the general assistant.'
      },
      {
        q: 'Will using AI with customer data cause a problem?',
        a: 'It can, and the risk depends on the tier. Consumer terms generally permit some use of prompts for improvement, so avoid pasting customer records into them. For a business that cannot risk that, use a tier with contractual guarantees or keep sensitive work out of these tools entirely.'
      },
      {
        q: 'What should I automate first?',
        a: 'The handoffs between systems you already pay for. They are invisible work, they are pure glue, and an error there is a delay rather than a decision made wrongly. It is also the easiest automation to verify, because you can see both sides of it.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-email-writing',
    intent: 'use-case',
    title: 'AI tools for email writing',
    h1: 'AI tools for email writing',
    metaTitle: 'AI Tools for Email Writing (2026) — Drafting Versus Inbox Triage',
    metaDescription:
      'AI email tools cover two different jobs that get bundled into one product: writing the message and triaging what arrives.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'AI email tools bundle two jobs that are valued completely differently by different teams. Drafting the message helps whoever is writing. Triaging the inbox helps whoever is receiving. Buying for one and being disappointed by the other is the most common way these tools disappoint.',
    picksHeading: 'Drafting',
    picks: [
      {
        toolSlug: 'chatgpt',
        reason:
          'The strongest drafting option available. Good at matching tone to context, which is the part that makes email writing tedious rather than hard.'
      },
      {
        toolSlug: 'grammarly',
        reason:
          'Works where you already type, which is the point. Improves the message you have already written rather than producing a first draft you have to steer.'
      },
      {
        toolSlug: 'claude',
        reason:
          'The better choice for long emails — a detailed proposal, a thread with substantial history, anything where the context matters more than the phrasing.'
      }
    ],
    sections: [
      {
        heading: 'Why tone is the actual job',
        paragraphs: [
          'Writing an email is not hard; deciding how formal to be with someone you half know, having a good idea of what you want to say, is the tedious part. A tool that reads the thread and matches register has already done the work.',
          'This is why a general assistant beats a dedicated email tool for drafting. The dedicated tools are excellent at the mechanical corrections, and the drafting itself is a judgement about the recipient that a general model handles well.'
        ]
      },
      {
        heading: 'The second job, which is different',
        paragraphs: [
          'Inbox triage — summarising threads, extracting the action, deciding what needs a reply — is a separate product category and a separate purchase. Support and sales teams get real value from it; writers do not, and it is the part most often disappointing people who bought for drafting.',
          'If your work is writing email, buy drafting. If your work is processing email, buy triage. They are bundled but not equivalent.'
        ]
      },
      {
        heading: 'On tone collapse',
        list: [
          'Generated email defaults to a pleasant corporate register, which reads as insincere to anyone receiving a lot of it.',
          'Shorter is better. Ask for three sentences rather than three paragraphs.',
          'Edit for specificity every time. A draft with no concrete detail in it is a draft that will be ignored.',
          'Read it as the recipient before sending, which is the only reliable check.'
        ]
      }
    ],
    faq: [
      {
        q: 'Will people know it was written by AI?',
        a: 'Often, and the giveaway is not vocabulary but register — uniformly polished, slightly too agreeable, and the same length regardless of how much you actually have to say. Specificity and brevity are what disguise it.'
      },
      {
        q: 'Is a dedicated email tool better than a general assistant?',
        a: 'For drafting, no. A general assistant has more context to work with. A dedicated tool wins on the mechanical pass and on triage, which is a different job.'
      },
      {
        q: 'Should I use AI for cold outreach?',
        a: 'Technically yes, and it will damage the domain. Volume outreach with generated copy is the pattern that gets a sending reputation destroyed, and the copy is not the part that fixes it.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-notion-workflows',
    intent: 'use-case',
    title: 'AI tools for Notion workflows',
    h1: 'AI tools for Notion workflows',
    metaTitle: 'AI Tools for Notion Workflows (2026) — Retrieval Is the Whole Game',
    metaDescription:
      'Notion AI and knowledge-base AI, and why retrieval quality across your workspace decides whether any of it works.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Every knowledge-base AI feature is a retrieval system over documents you already own, which means the quality of your workspace determines the quality of the answer. This is the least glamorous dependency in the category and the one that decides whether the tool feels magical or useless.',
    picksHeading: 'Knowledge-base AI, and what each depends on',
    picks: [
      {
        toolSlug: 'notion-ai',
        reason:
          'Works across the workspace you already maintain, so there is nothing new to adopt. Its value is answering questions about pages your team already wrote.'
      },
      {
        toolSlug: 'miro',
        reason:
          'The adjacent tool. Workshop clustering and board summarisation, useful when the knowledge starts in a session rather than in a page.'
      },
      {
        toolSlug: 'chatgpt',
        reason:
          'For a file you export and paste in, which is worse than the integrated option but works when the document lives somewhere else entirely.'
      },
      {
        toolSlug: 'perplexity',
        reason:
          'When the answer needs the public web rather than your internal pages. Cites its sources, which matters for anything you will have to justify.'
      }
    ],
    sections: [
      {
        heading: 'Why retrieval decides everything',
        paragraphs: [
          'If a model cannot find the right page, the feature does not exist, no matter how capable the model is. That makes workspace structure a prerequisite rather than a nice-to-have: clear page titles, a hierarchy that reflects how people actually look things up, and stale pages either updated or archived.',
          'The failure is quiet and looks like a model problem. When a team concludes the AI is not good enough, the cause is usually that a third of their wiki is two years out of date and there is no signal saying so.'
        ]
      },
      {
        heading: 'A structure that works with retrieval',
        list: [
          'Name pages the way a colleague would ask for them, not the way the team is organised',
          'Archive rather than delete, so stale content stops appearing in answers',
          'Keep one canonical location per document, because duplicated pages produce contradictory answers',
          'Add dates to anything time-sensitive, and treat undated content as suspect'
        ]
      },
      {
        heading: 'Where it genuinely helps',
        paragraphs: [
          'Answering "what did we decide about X", which is the single most common question in a mid-sized team and the one nobody can answer quickly. Onboarding, where a new person needs orientation across material that already exists. And meeting-note follow-up, where the notes are already written and someone needs the decisions extracted.'
        ]
      }
    ],
    faq: [
      {
        q: 'Is Notion AI worth the extra cost?',
        a: 'Only if your team already lives in Notion and the workspace is maintained. If you have to adopt a platform to get the feature, the migration cost exceeds the benefit for most teams. If you are already there and the wiki is healthy, it is genuinely useful.'
      },
      {
        q: 'How do I stop it giving outdated answers?',
        a: 'You cannot fully, because the model will use whatever it finds. Archive stale pages, put dates on time-sensitive content, and add a review cadence. The alternative is a tool that confidently repeats last year’s decision, which is worse than no answer.'
      },
      {
        q: 'Can it write my documentation for me?',
        a: 'It can draft pages, and that is one of the better uses. What it cannot do is decide what deserves documenting, which is the part that makes documentation worth having.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-resume',
    intent: 'use-case',
    title: 'AI tools for resume writing',
    h1: 'AI tools for resume writing',
    metaTitle: 'AI Tools for Resume Writing (2026) — Structure, Not Polish',
    metaDescription:
      'AI resume tools are useful for structure and wording, and actively harmful as a final pass.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Resume tools fall into two categories and they are opposites. Using one to structure your experience is sensible. Using one to polish your bullets is a reliable way to make every applicant sound identical, which is precisely the outcome that gets you filtered out.',
    picksHeading: 'What to use them for',
    picks: [
      {
        toolSlug: 'chatgpt',
        reason:
          'The right tool for the parts that are actually hard: turning a role description into specific achievements, and cutting a two-page history to one page without losing the substance.'
      },
      {
        toolSlug: 'grammarly',
        reason:
          'Consistency and correctness on the final version. A resume with a spelling error is rejected before anyone reads the content.'
      },
      {
        toolSlug: 'claude',
        reason:
          'Better for the longer rewrite, where you are moving a whole career narrative rather than tightening a paragraph.'
      }
    ],
    sections: [
      {
        heading: 'The part worth using it for',
        list: [
          'Converting responsibilities into achievements with numbers, which is the hardest thing on a resume and the thing people most avoid',
          'Cutting length without losing the strongest material, which requires judgement about what matters to this specific role',
          'Rewriting bullets for a specific job description rather than sending one version everywhere',
          'Checking for internal consistency, since a career that appears to move backwards is a real problem'
        ]
      },
      {
        heading: 'The part that backfires',
        paragraphs: [
          'Letting a model write the bullets from scratch produces the same confident, abstract register on every resume. Recruiters read hundreds of these and the pattern is now legible. Your resume is competing on specificity, and generated prose is the opposite of specific.',
          'The uncomfortable version: if every bullet on your resume could be written for any job in your field without editing, it is not describing you.'
        ]
      },
      {
        heading: 'How to use it without being filtered out',
        list: [
          'Write the bullets yourself, then use AI to interrogate them. Ask what evidence supports each claim.',
          'Ask it to find the weakest bullet and say why, rather than asking it to write a replacement.',
          'Verify every number. Generated figures are invented more often than generated claims.',
          'Read the final version as a stranger. Generated prose reads oddly once you are not looking at it.'
        ]
      }
    ],
    faq: [
      {
        q: 'Will recruiters know AI wrote my resume?',
        a: 'They cannot reliably tell, but they can recognise the register. Uniformly polished, entirely abstract, and the same structure as everyone else’s is now a known pattern, and it reads as low effort rather than as AI.'
      },
      {
        q: 'Is it dishonest to use AI on a resume?',
        a: 'Using it to structure and to check your own writing is no more dishonest than using spellcheck. Having it write the content you then submit as your own is a different thing, and it is also the version that does not work.'
      },
      {
        q: 'Should every application be different?',
        a: 'The framing can be the same document, reordered and re-emphasised. A genuinely different resume for every posting is not achievable and produces something inconsistent. Change what leads and what gets cut, not everything.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-interview-prep',
    intent: 'tutorial',
    title: 'AI tools for interview preparation',
    h1: 'AI tools for interview preparation',
    metaTitle: 'AI Tools for Interview Prep (2026) — Practice Loops, Not Memorised Answers',
    metaDescription:
      'AI interview tools, and why memorising model-generated answers works against you in the room.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'Interview practice is the clearest case where the method matters more than the tool. Asking for practice questions and then actually answering them out loud works. Asking for model-generated answers and memorising them fails, and the reason is mechanical rather than moral.',
    picksHeading: 'How to use them in a practice loop',
    picks: [
      {
        toolSlug: 'chatgpt',
        reason:
          'The most useful capability is asking for questions you are not expecting. Tell it the role and the company and ask it to interview you, then answer honestly rather than performing.'
      },
      {
        toolSlug: 'claude',
        reason:
          'Better for the technical side, where you want a reasoned answer you can interrogate afterwards rather than a confident one you cannot.'
      },
      {
        toolSlug: 'perplexity',
        reason:
          'For company research that produces citable sources, so you can ask about the company with something in hand rather than from memory.'
      },
      {
        toolSlug: 'grammarly',
        reason:
          'On written application answers, which is a different interview format and worth practising separately.'
      }
    ],
    sections: [
      {
        heading: 'Why memorised answers fail',
        paragraphs: [
          'Reciting a prepared answer produces a rhythm that is recognisably rehearsed, and it removes the two things an interviewer is actually testing: how you think when you do not know, and whether you can recover when something goes wrong.',
          'Practising the same question until the answer is smooth also produces a false sense of readiness. A model can supply a well-structured answer to almost any question, which makes the preparation feel easier than the interview is.'
        ]
      },
      {
        heading: 'A practice loop that works',
        list: [
          'Give the model the role, the company, and the job description. Ask it to be the interviewer.',
          'Answer out loud, in full, without stopping to compose. Speaking is harder than typing and that is the point.',
          'Ask for criticism of the answer, not a better answer. Improving your own draft is the skill being tested.',
          'Log every question you could not answer, and work through the log rather than the topic list. The log is where the gaps are.',
          'Do the final run without the model present, because nobody is holding it in the room.'
        ]
      },
      {
        heading: 'The questions worth practising',
        list: [
          'The one you got wrong on a real interview, which you have more information about than you had last time',
          'Anything where you were vague. Vagueness is a habit and it responds to practice.',
          'The technical question in the part of the stack you have been avoiding',
          'A question whose honest answer is "I do not know", rehearsed so you can say it well rather than bluffing'
        ]
      }
    ],
    faq: [
      {
        q: 'Can AI realistically interview me?',
        a: 'It is a good simulation of the easy questions and a poor simulation of the hard ones. A human interviewer follows up on what you said, and the value of the session comes from being made to think. It is a reasonable rehearsal and not a substitute for a real conversation.'
      },
      {
        q: 'Is it cheating to use AI to prepare?',
        a: 'Preparation with AI is preparation, and everyone in a competitive market is doing it. What does not work is memorising generated answers, because the interview tests the thing generated answers bypass.'
      },
      {
        q: 'How long should I prepare?',
        a: 'Spread over a fortnight rather than the night before, and spend more time on the log of questions you failed than on any topic. The failure log is a better predictor than a syllabus.'
      }
    ]
  },
  {
    slug: 'ai-tools-for-learning',
    intent: 'tutorial',
    title: 'AI tools for learning',
    h1: 'AI tools for learning',
    metaTitle: 'AI Tools for Learning (2026) — Tools That Teach, Not Answer',
    metaDescription:
      'AI learning tools, and the distinction between a tool that teaches you something and one that gives you the answer.',
    publishedAt: '2025-12-01',
    updatedAt: '2026-09-26',
    intro:
      'The useful question about an AI learning tool is whether it makes you better at something or merely gets you the answer. Those are different tools, they are not interchangeable, and the second is a real risk when you are trying to acquire a skill rather than a fact.',
    picksHeading: 'Tools that support learning, and how to use them',
    picks: [
      {
        toolSlug: 'perplexity',
        reason:
          'Cites every claim, so you can check the explanation rather than accept it. Being able to disagree with it is what makes it a learning tool.'
      },
      {
        toolSlug: 'claude',
        reason:
          'The best option for working through long material, because it holds a chapter or a paper in mind while you ask follow-up questions about it.'
      },
      {
        toolSlug: 'chatgpt',
        reason:
          'The most capable tutor available if you use it to be tested rather than to be told. Ask it to quiz you and to withhold the answer until you commit.'
      },
      {
        toolSlug: 'notion-ai',
        reason:
          'Useful for the consolidation stage, when the material is your own notes and you want to find the connections between them.'
      }
    ],
    sections: [
      {
        heading: 'Teaching versus answering',
        paragraphs: [
          'A teaching tool asks you questions, makes you attempt the problem, and withholds the answer until you have committed to one. An answering tool gives you a correct response immediately and you read it.',
          'The second feels more productive and produces less learning, which is the central trap of the category. If you are acquiring a skill, a tool that lets you look up the answer will be used as a crutch, and you will not notice until the test.'
        ]
      },
      {
        heading: 'Prompts that turn a tool into a tutor',
        list: [
          'Ask it to quiz me on this, one question at a time, and only give feedback after I answer.',
          'Ask it to explain it three ways and tell me which explanation matches how I think.',
          'Ask it to find the misconception in my answer rather than to mark it right or wrong.',
          'Ask it what I should be able to do next, once I have understood this part.',
          'Ask it to generate practice questions from my own notes rather than from a textbook.'
        ]
      },
      {
        heading: 'Knowing when you have learned it',
        paragraphs: [
          'The test is transfer: can you apply it to a problem nobody showed you? If your practice has been recognising patterns in worked examples, you have learned the examples rather than the idea, and the difference only shows up on unfamiliar problems.',
          'A useful protocol is to learn with AI, then close it and work the problem alone. If you can, you learned something. If you cannot, you learned how to ask.'
        ]
      }
    ],
    faq: [
      {
        q: 'Is using AI to learn better or worse than a textbook?',
        a: 'Worse for acquiring facts, better for acquiring intuition. A textbook gives you the same explanation every time and cannot respond to the specific thing you did not follow. An AI tool can, if you use it in a way that forces the interaction rather than skipping to the answer.'
      },
      {
        q: 'How do I stop using it as a crutch?',
        a: 'Commit to an answer before you ask, every time. If you cannot attempt a problem without looking, the crutch is already in use, and the fix is procedural rather than motivational.'
      },
      {
        q: 'Does using AI hurt my memory?',
        a: 'It can, in the way any answer source does, and the effect depends entirely on whether you attempted retrieval first. Attempting-then-checking strengthens memory; checking-first replaces it.'
      }
    ]
  },
{
    slug: 'ai-writing-workflow',
    intent: 'how-to',
    title: 'How to build an AI writing workflow',
    h1: 'How to build an AI writing workflow',
    metaTitle: 'How to Build an AI Writing Workflow (2026) — Draft, Edit, Verify',
    metaDescription:
      'A four-stage AI writing workflow that keeps the human on the parts that require judgement, and the model on the parts that do not.',
    publishedAt: '2026-09-26',
    updatedAt: '2026-09-26',
    intro:
      'Most AI writing advice skips the part that matters, which is where the human sits. Generating text is the cheapest step in writing and the one most worth automating; the expensive steps are deciding what you are arguing and checking whether the output is true. A workflow that puts the model on the first and a person on the last is worth building. One that runs the other way produces a high volume of confident, generic prose.',
    picksHeading: 'What each stage needs',
    picks: [
      {
        toolSlug: 'chatgpt',
        reason:
          'The general reasoning tool for stages one and three. Deciding what to argue, and rewriting a draft you have already written, are the two things it is genuinely good at.'
      },
      {
        toolSlug: 'claude',
        reason:
          'The drafting stage, when the input is long. Feeding it a brief plus three examples of your own writing produces a far better first draft than a one-line prompt, because voice comes from examples rather than adjectives.'
      },
      {
        toolSlug: 'grammarly',
        reason:
          'The mechanical pass, and the cheapest quality win available. It runs where you already type, so it costs no habit change, and it catches the errors that make a draft look careless.'
      },
      {
        toolSlug: 'perplexity',
        reason:
          'The verification stage, for anything containing a fact or a citation. A tool that cites every claim lets you check the ones that matter rather than trusting the prose.'
      },
      {
        toolSlug: 'notion-ai',
        reason:
          'For teams producing continuously. It answers across your existing drafts and brand material, which is useful once you have more history than fits in a prompt.'
      }
    ],
    sections: [
      {
        heading: 'Stage 1: decide, before you generate',
        paragraphs: [
          'The most common mistake is generating first. A draft produced before you know what you are arguing will be a summary of everything that exists on the topic, which is exactly what a reader will recognise and skip.',
          'Spend the first ten minutes writing the argument in one sentence, in your own words, with no tool involved. If you cannot, you do not have an argument yet and no model will supply one.'
        ]
      },
      {
        heading: 'Stage 2: draft with evidence, not adjectives',
        paragraphs: [
          'The difference between a usable first draft and a generic one is almost always the input. Three examples of your own writing teach voice in a way that "write in a friendly, authoritative tone" cannot, because tone words describe rather than demonstrate.',
          'So the brief should contain: the one-sentence argument, three examples of your writing, the length you need, and the specific things the piece must not do. That last one is underrated — telling a model what to avoid is often more effective than telling it what to include.'
        ]
      },
      {
        heading: 'Stage 3: edit yours, not the model\'s',
        paragraphs: [
          'Rewriting a draft you wrote is a much better use of a model than asking for a new one. The model already has the argument in front of it, so its edits are informed; a fresh generation has to reconstruct the argument from your prompt and will lose the nuance.',
          'Ask it to find the weak paragraphs rather than to rewrite the piece. A draft with three weak paragraphs is a ten-minute job; a draft that gets regenerated wholesale is a rewrite, and you lose whatever was good in the first version.'
        ]
      },
      {
        heading: 'Stage 4: verify anything that is a fact',
        paragraphs: [
          'If the piece contains a number, a name, a date, or a claim about someone else, it needs checking, and a language model is the worst possible tool for the checking because it will confirm a fabricated figure as readily as a real one.',
          'Use a tool that cites its sources and open the citations. This stage is boring, it is the stage that protects your credibility, and it is the one that gets skipped under deadline, which is exactly why it should be a defined step rather than a habit.'
        ]
      },
      {
        heading: 'What this workflow does not fix',
        list: [
          'A weak argument. Better drafting cannot rescue a position you do not hold.',
          'Original insight. A model will synthesise what exists, which is valuable and is not the same as being right about something new.',
          'Voice drift over time. Drafted-by-model prose converges; only you can push back against it, which is why stage 3 is a person.'
        ]
      }
    ],
    faq: [
      {
        q: 'Should I write the first draft myself?',
        a: 'It depends on the length and the stakes. For anything you will be publicly associated with, yes — write the argument, and let the model produce the structure and the connective tissue. For routine internal documents, drafting first is faster than briefing well.'
      },
      {
        q: 'How do I stop the output sounding like every other AI page?',
        a: 'Feed examples rather than adjectives. Three samples of your own writing convey voice that "professional but friendly" cannot, and asking for less — shorter sentences, one idea per paragraph, no rhetorical questions — does more than asking for more.'
      },
      {
        q: 'Is there a risk of being over-reliant on this?',
        a: 'Yes, and it is concentrated in stages 2 and 3, where the work feels easiest. The mitigation is stage 1: if you write the argument before you touch a tool, you retain the part of writing that is actually yours.'
      }
    ]
  },
  {
    slug: 'ai-coding-workflow',
    intent: 'how-to',
    title: 'How to use AI in a coding workflow',
    h1: 'How to use AI in a coding workflow',
    metaTitle: 'How to Use AI in a Coding Workflow (2026) — Plan, Implement, Test',
    metaDescription:
      'Where an AI assistant genuinely helps in development, where it actively costs you time, and how to structure the loop so you catch errors early.',
    publishedAt: '2026-09-26',
    updatedAt: '2026-09-26',
    intro:
      'AI coding tools have the shortest feedback loop of any AI category, which is why adoption is high and disappointment is also high. The difference is almost entirely about where you put the tool in the loop. Used for producing code, they produce code you did not understand. Used for planning, explaining, and reviewing, they remove real work.',
    picksHeading: 'What each stage needs',
    picks: [
      {
        toolSlug: 'github-copilot',
        reason:
          'The implementation stage, in your editor. It is the default because it works in the tools you already have rather than asking you to move to an editor built around the model.'
      },
      {
        toolSlug: 'cursor',
        reason:
          'When a task spans multiple files. An agent that plans and applies a coherent change across five files is the single largest quality difference available, and the reason to accept the cost of a new editor.'
      },
      {
        toolSlug: 'claude',
        reason:
          'The planning and understanding stage, where the input is a repository rather than a file. Reading an unfamiliar codebase is the task most worth handing over.'
      },
      {
        toolSlug: 'sentry',
        reason:
          'The stage after it ships. AI-written code still throws exceptions, and issue grouping is what stops error monitoring becoming alert fatigue nobody reads.'
      },
      {
        toolSlug: 'postman',
        reason:
          'For the API boundary specifically, where the contract has to be precise and a generated request you did not understand is a liability rather than a shortcut.'
      }
    ],
    sections: [
      {
        heading: 'Stage 1: plan before you build',
        paragraphs: [
          'Ask for the plan, not the code. "Here is the module, here is what it does, here are three approaches" takes a minute and often saves an hour, because the expensive part of a change is deciding its shape and the cheapest moment to change your mind is before you have written anything.',
          'The failure mode is asking for an implementation when you did not know what you wanted, then debugging a solution to a problem you had not correctly identified.'
        ]
      },
      {
        heading: 'Stage 2: implement in small, reviewable pieces',
        paragraphs: [
          'Ask for one function, not a feature. Every additional screen of generated code is another thing you have to read, and reading code you did not write is most of the cost of working this way.',
          'If you cannot explain a line before you commit it, do not commit it. That rule is the whole discipline, and it is cheaper to apply while writing than to apply in review.'
        ]
      },
      {
        heading: 'Stage 3: make the tool write the test first',
        paragraphs: [
          'This is the highest-leverage use in the entire category. A test written from the specification, before the implementation, forces the edge cases to be enumerated — and it is a task with a right answer, which is what a language model is good at.',
          'It also gives you the check that catches hallucinated behaviour: if the generated implementation does not satisfy the test you wrote first, you found the error in seconds rather than in production.'
        ]
      },
      {
        heading: 'Stage 4: read the diff, not the prompt',
        paragraphs: [
          'Review generated code as if a stranger submitted it, because that is exactly what it is. The most common failure is not a syntax error; it is code that runs, looks right, and handles an edge case incorrectly in a way that neither of you noticed.',
          'This is also the honest answer to the productivity question. The typing is faster. The reading and verifying is roughly as long as writing it yourself would have been, which is why the time saving shows up in boilerplate and disappears in logic.'
        ]
      },
      {
        heading: 'Where this workflow does not help',
        list: [
          'Performance-critical inner loops, where a correct-but-slow suggestion is worse than none.',
          'Code you are legally or contractually unable to send to a third party, unless the tier you use guarantees otherwise.',
          'Learning a language or a codebase you are supposed to know deeply. The tool will do it for you, and you will not have learned it.'
        ]
      }
    ],
    faq: [
      {
        q: 'Does AI-generated code get me fired?',
        a: 'The risk is not authorship, it is competence. Codebases now contain large quantities of code nobody fully understands, and the incidents come from that. The teams that are fine are the ones that made review a real gate rather than a formality, and that insist on understanding what they commit.'
      },
      {
        q: 'Should I use one assistant or several?',
        a: 'One. Two completion assistants means you can no longer tell which is helping, both are slower, and the second gets quietly abandoned. Adopting a second tool is the sign the first one was not solving the right problem.'
      },
      {
        q: 'Is it worth it for a small team?',
        a: 'More than for a large one, because the time saving goes to the constraint you actually have. For a small team, boilerplate removal and test generation are worth it; architecture decisions are still not, because the cost of being wrong is borne by everyone.'
      }
    ]
  },
  {
    slug: 'ai-research-workflow',
    intent: 'how-to',
    title: 'How to run an AI-assisted research workflow',
    h1: 'How to run an AI-assisted research workflow',
    metaTitle: 'How to Run an AI-Assisted Research Workflow (2026) — Sources First',
    metaDescription:
      'A research workflow where AI finds and summarises but a person reads the primary source, and the boundary between them is explicit.',
    publishedAt: '2026-09-26',
    updatedAt: '2026-09-26',
    intro:
      'Research is the category where AI can do the most and cause the most damage, because the failure is invisible. A fabricated citation reads exactly like a real one. A confident summary of a paper you did not read reads exactly like a correct summary of a paper you did. The workflow below puts the model on retrieval and synthesis, and a person on every claim that will be attributed.',
    picksHeading: 'What each stage needs',
    picks: [
      {
        toolSlug: 'perplexity',
        reason:
          'The retrieval stage, because it cites every claim and the citation is what makes verification possible. This is the property that makes it the right first tool rather than a general assistant.'
      },
      {
        toolSlug: 'claude',
        reason:
          'The synthesis stage, working from sources you have already read. Its long-context handling is what lets you feed a document set rather than a search result.'
      },
      {
        toolSlug: 'notebooklm',
        reason:
          'The specialist for a defined corpus. It answers only from documents you upload and cites the exact passage, which removes hallucination as a category — at the cost of being unable to find sources at all.'
      },
      {
        toolSlug: 'hugging-face',
        reason:
          'When you need the primary artefact rather than a summary — a dataset, a model card, the actual repository behind a paper.'
      },
      {
        toolSlug: 'chatgpt',
        reason:
          'For the analytical questions that follow reading, where you have the source in front of you and want it interrogated rather than summarised.'
      }
    ],
    sections: [
      {
        heading: 'Stage 1: search, and treat output as a lead',
        paragraphs: [
          'The first output is a list of candidates, not a finding. Every citation in it should be opened before it is relied on, and a substantial fraction will not support the claim they are attached to — which is the specific failure mode of answer engines and the reason to check rather than accept.',
          'The habit that matters: open the citation even when the answer looks right. Confirming is cheap, and it is the only way the checking becomes automatic rather than occasional.'
        ]
      },
      {
        heading: 'Stage 2: read the primary source',
        paragraphs: [
          'Not a summary of it, and not the abstract. The abstract states what the authors claim; the methodology states whether they tested it; the limitations section is where the caveats a summary strips out live.',
          'This stage is the one people skip, and skipping it is what makes AI-assisted research untrustworthy rather than merely fast. If the time is not available to read the sources, the honest answer is that the work cannot be done with confidence, by you or by a model.'
        ]
      },
      {
        heading: 'Stage 3: synthesise what you read',
        paragraphs: [
          'Here the model is genuinely strong, because it now has a document set rather than a search query. Ask it to identify where the sources disagree rather than to summarise them — disagreement is the finding, and a summary flattens it.',
          'Ask it to name what it cannot determine from the material, which is a more useful question than asking for a conclusion and far more likely to produce an honest answer.'
        ]
      },
      {
        heading: 'Stage 4: keep the trail',
        paragraphs: [
          'Record which claim came from which source, including the ones you are not going to use. The value of that record is not this project; it is the next one, when you need to find the three sources behind a claim and the trail no longer exists.',
          'For anything you will submit or publish, this stage is not optional. An unattributed claim is a research failure regardless of how it was arrived at.'
        ]
      }
    ],
    faq: [
      {
        q: 'Is it acceptable to use AI in academic research?',
        a: 'It depends entirely on your institution and the specific work, and the honest answer is that using it to produce analysis you did not perform is usually not acceptable, while using it to retrieve and organise sources you then read usually is. Check the policy, and do not assume either way.'
      },
      {
        q: 'How do I check a citation quickly?',
        a: 'Open it, and look for the claim being supported rather than the topic matching. Topic match is what a model produces when it has fabricated a source; a real source on the same topic will contain the specific claim, in context, in a way you can find in under a minute.'
      },
      {
        q: 'Can I use a general assistant instead of an answer engine?',
        a: 'For the synthesis stage, yes. For retrieval, an answer engine is better because citation is the point. If you use a general assistant with browsing, check its sources with the same suspicion — citation is a mode rather than the design there, so it is easier to leave switched off by accident.'
      }
    ]
  },
  {
    slug: 'ai-meeting-notes-workflow',
    intent: 'how-to',
    title: 'How to set up an AI meeting notes workflow',
    h1: 'How to set up an AI meeting notes workflow',
    metaTitle: 'How to Set Up an AI Meeting Notes Workflow (2026) — Consent Included',
    metaDescription:
      'Recording, summarising, and acting on meetings with AI, including the consent requirement people skip and the accuracy caveats that matter.',
    publishedAt: '2026-09-26',
    updatedAt: '2026-09-26',
    intro:
      'Meeting notes are where AI has the clearest return and the clearest legal exposure. The return is real: transcription removes an hour of admin per meeting. The exposure is that recording requires consent in many jurisdictions, and a tool that joins a call silently is a liability rather than a feature. Both are addressed below, because the second is the one people skip.',
    picksHeading: 'What each part of the workflow needs',
    picks: [
      {
        toolSlug: 'otter-ai',
        reason:
          'The capture and transcript stage. Speaker attribution is what makes a transcript usable without cleanup, and search across past meetings is what makes the archive worth keeping.'
      },
      {
        toolSlug: 'loom',
        reason:
          'For meetings that were always going to be an async update rather than a conversation. The transcript and summary are what make a long recording watchable.'
      },
      {
        toolSlug: 'notion-ai',
        reason:
          'The filing stage, if your notes already end up in Notion. Answers across the archive are more valuable than another transcript in a folder nobody opens.'
      },
      {
        toolSlug: 'chatgpt',
        reason:
          'Turning a transcript you already have into action items or a summary. Not a recorder, and useful once the text exists.'
      },
      {
        toolSlug: 'zapier',
        reason:
          'The routing stage, pushing action items into the tracker rather than leaving them in a document nobody reopens.'
      }
    ],
    sections: [
      {
        heading: 'Consent first, because it is not optional',
        paragraphs: [
          'Recording requires the agreement of everyone present, and in some jurisdictions that agreement has to be explicit. A tool that joins a meeting and records without making itself visible is a problem in a way that the same tool with an announcement at the start of the call is not.',
          'The workable practice is to announce it in the first ten seconds of every call, to have a written policy for which meetings are recorded at all, and to accept that you will occasionally have a call that is not recorded. That last part is fine; discovering the policy afterwards is not.'
        ]
      },
      {
        heading: 'Configure the summary, do not accept the default',
        paragraphs: [
          'Default meeting summaries are generic enough to be useless — a list of topics discussed, which is the thing everyone already had. The value comes from extracting decisions and owners specifically.',
          'Most tools let you set a template. Set it to: decisions made, actions with an owner, and anything explicitly deferred. That is a summary someone will act on rather than one that gets skipped.'
        ]
      },
      {
        heading: 'Use the archive, which is where the value compounds',
        paragraphs: [
          'The first transcript is worth little. Searchable history is worth a great deal, and it is the feature that determines whether the subscription is justified — not the summary quality.',
          'The practical habit is to search before a recurring meeting rather than after it. Knowing what was decided three weeks ago, and what was deferred, prevents more rework than any summary ever did.'
        ]
      },
      {
        heading: 'Know where the transcript is wrong',
        paragraphs: [
          'Accuracy is high for one speaker in a quiet room and poor for four people with crosstalk and a fan. Errors concentrate on names and technical terms, which is the part that matters most in a summary.',
          'For anything consequential, spot-check the transcript against the recording for the specific claims you are going to act on. Reading a whole transcript to verify a summary is more work than taking the notes yourself.'
        ]
      }
    ],
    faq: [
      {
        q: 'Do I need consent to record a meeting?',
        a: 'In many jurisdictions yes, and the requirements vary. Treat explicit announcement at the start of the call as the minimum, keep a written policy, and check the law that applies where you are rather than assuming the vendor has covered it for you.'
      },
      {
        q: 'Is a bot in the meeting a good idea?',
        a: 'It removes the note-taker from the call, which is the real benefit, because the person taking notes is not listening. Pair it with the announcement habit, and decide in advance which meetings are recorded rather than recording everything and regretting it.'
      },
      {
        q: 'What about client meetings?',
        a: 'Get agreement before the meeting rather than at the start of it, and consider whether a client would object to a transcript being retained. Some will, and it is much easier to arrange an alternative than to delete a recording after the fact.'
      }
    ]
  },
  {
    slug: 'ai-vs-choosing-guide',
    intent: 'vs',
    title: 'When to choose a specialist over a general assistant',
    h1: 'When to choose a specialist over a general assistant',
    metaTitle: 'Specialist vs General AI Assistant — How to Tell Which You Need',
    metaDescription:
      'Why a general assistant is the wrong answer for some jobs, how to identify which category you are in, and when the general tool really is enough.',
    publishedAt: '2026-09-26',
    updatedAt: '2026-09-26',
    intro:
      'The general assistant is the default recommendation, and the honest reason to move off it is rarely that a specialist is better in general. It is that a specific strength matches a specific thing you do, repeatedly, and a general tool makes you do the specialised part badly rather than not doing it. This guide is about identifying which of those two situations you are in.',
    picksHeading: 'The cases where a specialist is genuinely the right answer',
    picks: [
      {
        toolSlug: 'descript',
        reason:
          'When the work is spoken content. Transcript-based editing is not a feature a general assistant has, and the difference is an hour per hour of footage.'
      },
      {
        toolSlug: 'semrush',
        reason:
          'When the question is who links to a competitor. That is a data question, not a reasoning question, and no amount of model capability answers it.'
      },
      {
        toolSlug: 'midjourney',
        reason:
          'When the image is the deliverable. A general assistant can describe an image; it cannot produce one at this quality.'
      },
      {
        toolSlug: 'github-copilot',
        reason:
          'When the work happens in an editor, in pull requests, and on issues. A general assistant cannot participate in that workflow at all.'
      },
      {
        toolSlug: 'elevenlabs',
        reason:
          'When the deliverable is audio. Synthesis quality is a specialist problem with a specialist ceiling.'
      }
    ],
    sections: [
      {
        heading: 'The test for which you are in',
        list: [
          'If the general tool is doing the whole job, you are in the general case. This is more common than enthusiasts assume.',
          'If you are working around a limitation of the general tool — pasting screenshots, describing what you want verbally, reformatting its output by hand — you are in the specialist case.',
          'If the work is repetitive and narrow enough that you could describe it to a colleague in a sentence, a specialist almost certainly exists and will do it better.',
          'If the work is varied, involves judgement, and has no fixed format, a general assistant is usually the right tool and a specialist will make it worse by constraining you.'
        ]
      },
      {
        heading: 'The four signs you have outgrown a general tool',
        paragraphs: [
          'You are manually reformatting output. That is a specialist tool you have not found yet.',
          'The tool knows about your task in general but not its specifics, and you are spending prompt tokens explaining your situation every time. A specialist holds those specifics.',
          'You are copying between two tools to complete one task. The seam between them is where a purpose-built product belongs.',
          'Quality is adequate but the volume is not manageable. Specialists usually win on throughput, because they are not doing the general work you do not need.'
        ]
      },
      {
        heading: 'When the general tool really is enough',
        paragraphs: [
          'More often than the specialist-tool industry would like. One general assistant with a good model handles drafting, analysis, research with browsing, coding questions, summarising, and translation competently.',
          'The failure is not stopping there. It is buying five specialist subscriptions for five occasional tasks, each of which the general tool handled adequately, and then maintaining all six.'
        ]
      }
    ],
    faq: [
      {
        q: 'How many AI tools should I actually pay for?',
        a: 'One general assistant plus at most one specialist for a specific recurring bottleneck. Beyond that you are maintaining tools rather than using them, and the marginal tool is usually solving a problem you could describe more precisely.'
      },
      {
        q: 'Is a general assistant going to be replaced by specialists?',
        a: 'No, and the two are doing different jobs. General assistants are the interface for varied work; specialists are the tool for one repeated task done well. The overlap is narrow, and it is in the middle where a general assistant is adequate and a specialist is overkill.'
      },
      {
        q: 'How do I find the right specialist?',
        a: 'Identify the specific step in your work where you are currently working around a limitation — that step is the search term. Category roundups will not find it; describing your actual workflow will.'
      }
    ]
  }
];

export const guideBySlug = new Map(GUIDES.map((g) => [g.slug, g]));

export function getGuide(slug: string): Guide | undefined {
  return guideBySlug.get(slug);
}

export const GUIDE_SLUGS = GUIDES.map((g) => g.slug);

/** One-line summaries, used by the guides index and use-case cross-links. */
export const GUIDE_SUMMARIES: Record<string, string> = Object.fromEntries(
  GUIDES.map((g) => [g.slug, g.intro.split('. ')[0] + '.'])
);

export function guidesByIntent() {
  const order: Guide['intent'][] = [
    'best',
    'use-case',
    'how-to',
    'vs',
    'free',
    'tutorial'
  ];
  const groups = new Map<Guide['intent'], Guide[]>();
  for (const intent of order) {
    groups.set(
      intent,
      GUIDES.filter((g) => g.intent === intent)
    );
  }
  return groups;
}

export const INTENT_LABELS: Record<Guide['intent'], string> = {
  best: 'Best tools for a job',
  'use-case': 'Tools by task',
  'how-to': 'Workflows and how-to',
  free: 'Free and getting started',
  tutorial: 'Practising and learning',
  vs: 'Choosing between approaches'
};

import type { Alternative } from './types';

/**
 * Curated alternative sets.
 *
 * "Best ChatGPT alternatives" is a strong-intent query, but it only ranks
 * if the page contains a real recommendation rather than a list. Each set
 * here is scoped to a specific focus, says why each pick is a substitute
 * for the named tool rather than merely similar, and includes a "when not
 * to switch" section, which is the part most alternative pages omit and
 * the part a reader actually finds useful.
 */
export const ALTERNATIVES: Alternative[] = [
  {
    slug: 'chatgpt-alternatives',
    title: 'Best ChatGPT alternatives',
    focusTool: 'chatgpt',
    updatedAt: '2026-09-26',
    intro:
      'ChatGPT is the default recommendation, and the honest reason to leave is rarely that a competitor is better in general. It is that a specific strength of another product matches a specific thing you do. These are the substitutes worth knowing about, in the order most people find them useful.',
    picks: [
      {
        toolSlug: 'claude',
        reason:
          'The strongest substitute for document work. If your ChatGPT use is reading and rewriting long material, Claude holds whole documents together better than anything else, and its output needs less editing to sound like a person.'
      },
      {
        toolSlug: 'gemini',
        reason:
          'The strongest substitute for anyone living in Google accounts. It reaches directly into Gmail, Drive, Docs, and Maps, and accepts a very large amount of text, image, audio, and video in one go.'
      },
      {
        toolSlug: 'perplexity',
        reason:
          'Not a general substitute, but the right tool when the answer has to be checkable. Every factual claim carries a citation you can open, which is the property ChatGPT only offers when you turn browsing on.'
      },
      {
        toolSlug: 'llama',
        reason:
          'The substitute when you need the model to run somewhere you control. Meta’s open weights let you self-host, which answers data-residency and cost questions that no hosted product can.'
      },
      {
        toolSlug: 'hugging-face',
        reason:
          'The substitute when you need a specific open model rather than a general one. It is the distribution layer: pick the model, then host it yourself.'
      }
    ],
    whenNotToSwitch: [
      'If you use ChatGPT for image generation, none of these are equivalent alternatives. That capability is the reason many people stay.',
      'If you have built a workflow around one subscription covering chat, images, and voice, splitting that across two products usually costs more time than it saves.',
      'If you are happy with it, there is no reason to move. Churn for its own sake is a common and expensive mistake.'
    ],
    faq: [
      {
        q: 'Is anything actually better than ChatGPT?',
        a: 'For general work, no, and the answer changes monthly. Each of these leads on a specific dimension: Claude on long documents, Gemini on Google integration and very large multimodal context, Perplexity on cited research, and the open-weight options on control. Choosing among them is choosing which dimension matters to you.'
      },
      {
        q: 'Are free alternatives actually free?',
        a: 'The free tiers on this list are durable rather than time-boxed, which is unusual. The catch is limits: free tiers across this category cap message volume or search count, and the cap is what you will hit first.'
      },
      {
        q: 'Can I use an open model without any technical skill?',
        a: 'Not without some. Running an open model means choosing hardware or a host, and accepting responsibility for updates. If you want a chat interface without infrastructure decisions, that is a different category of tool.'
      }
    ]
  },
  {
    slug: 'chatgpt-alternatives-for-developers',
    title: 'ChatGPT alternatives for developers',
    focusTool: 'chatgpt',
    updatedAt: '2026-09-26',
    intro:
      'For developer work, a general chat assistant is the wrong shape. The useful question is not which assistant is cleverest but which tool sits in the layer you are missing: inside the editor, underneath your application, or in production monitoring.',
    picks: [
      {
        toolSlug: 'github-copilot',
        reason:
          'The substitution for using ChatGPT in an editor. It works in your editor, in pull requests, and on issues, which is a workflow ChatGPT cannot participate in at all.'
      },
      {
        toolSlug: 'codeium',
        reason:
          'Now Windsurf. An agent-first editor that plans and applies multi-file changes, with the most generous free completion allowance available.'
      },
      {
        toolSlug: 'claude',
        reason:
          'The substitute when the task is reasoning across a whole codebase rather than completing the file in front of you. Repository-scale context is where it is strongest.'
      },
      {
        toolSlug: 'vercel-ai-sdk',
        reason:
          'The substitute when you are building an AI feature rather than using AI. It handles streaming model output into a UI without the weight of a full framework.'
      },
      {
        toolSlug: 'langchain',
        reason:
          'The substitute when you need agent orchestration and evaluation at the layer above the model call. Heavier than the alternatives, and the right weight once you need tracing.'
      },
      {
        toolSlug: 'sentry',
        reason:
          'The substitute for a different problem entirely: figuring out why production is broken. AI-generated errors are still errors, and observability is what catches them.'
      }
    ],
    whenNotToSwitch: [
      'If you only write code in a terminal and a text editor, a dedicated coding assistant will beat a chat assistant even if the underlying model is the same.',
      'Do not adopt two coding assistants at once. The cost is context switching rather than capability, and the second one gets abandoned.',
      'If your work is reading unfamiliar code rather than writing it, repository-scale context matters more than completion speed.'
    ],
    faq: [
      {
        q: 'Do I need a paid coding assistant?',
        a: 'Not to start. The free tiers on GitHub Copilot and Windsurf are both sufficient to evaluate whether an assistant fits your editor and language, and the honest test is whether it survives a week of real work, not a demo.'
      },
      {
        q: 'Is a general assistant ever the right tool for coding?',
        a: 'Yes, for three things: reasoning about a design before implementing it, explaining code you have inherited, and writing the tests. For producing the code itself, an in-editor assistant is faster.'
      },
      {
        q: 'What about local models for code?',
        a: 'Viable, and improving, but a small local model will not match a hosted frontier model on multi-file reasoning. The advantage is that nothing leaves your machine, which for some codebases is the entire point.'
      }
    ]
  },
  {
    slug: 'free-chatgpt-alternatives',
    title: 'Free ChatGPT alternatives',
    focusTool: 'chatgpt',
    updatedAt: '2026-09-26',
    intro:
      'The question behind this search is usually "can I avoid paying", and the useful answer is that most of what people use ChatGPT for has a genuinely free substitute. What you give up is volume, not capability.',
    picks: [
      {
        toolSlug: 'gemini',
        reason:
          'A free tier with real limits that reset, native access to your Google documents, and a very large context window. The closest free substitute for document work.'
      },
      {
        toolSlug: 'claude',
        reason:
          'The free tier gives full model access with lower message caps. If you are hitting the cap mid-task, that is a volume problem rather than a capability one.'
      },
      {
        toolSlug: 'perplexity',
        reason:
          'Free with a daily search allowance. The right free tool specifically for questions you need sourced rather than answered from a general model.'
      },
      {
        toolSlug: 'hugging-face',
        reason:
          'Free public model and dataset hosting with community inference endpoints. Useful for building something, less useful for chat.'
      },
      {
        toolSlug: 'langchain',
        reason:
          'Free and open source. Not a consumer product, but the libraries cost nothing if you are building rather than chatting.'
      }
    ],
    whenNotToSwitch: [
      'If you hit a free limit more than twice in a week, you are past the point where free works. That is the signal to pay, not a moral position.',
      'Free tiers usually exclude API access. If you are building rather than chatting, free consumer plans do not help you.',
      'Do not assume free means private. Consumer tiers generally permit some use of your prompts for product improvement; read the terms for the tier you are on.'
    ],
    faq: [
      {
        q: 'Are free alternatives really free, or just less capable?',
        a: 'Less limited in volume, not in capability. The free tiers of the major assistants generally expose the same or nearly the same models as the paid tiers, with lower message caps. You are trading throughput for cost.'
      },
      {
        q: 'Will a free tier still exist in a year?',
        a: 'Probably, and it is worth assuming it will get more restricted rather than less. If your workflow depends on a free tier, keep the option of paying for it in mind.'
      },
      {
        q: 'What is the best free tool for writing?',
        a: 'Claude and Gemini both have durable free tiers and both write better than they did two years ago. Use whichever you prefer and upgrade only if you hit the cap.'
      }
    ]
  },
  {
    slug: 'claude-alternatives',
    title: 'Best Claude alternatives',
    focusTool: 'claude',
    updatedAt: '2026-09-26',
    intro:
      'Claude is chosen for document handling and for writing that holds a voice. The alternatives are therefore split by which of those two reasons you have, because the right substitute is completely different depending on the answer.',
    picks: [
      {
        toolSlug: 'chatgpt',
        reason:
          'The substitute if the single subscription matters. Broader toolkit, image generation, voice, and a mature API, at the cost of the document handling that made Claude worth choosing.'
      },
      {
        toolSlug: 'gemini',
        reason:
          'The substitute if you want very large context. Gemini accepts more, and more modalities, in a single request than Claude does.'
      },
      {
        toolSlug: 'perplexity',
        reason:
          'The substitute if your Claude use is actually research. It will cite the sources, which Claude will not.'
      },
      {
        toolSlug: 'notion-ai',
        reason:
          'The substitute for working inside a knowledge base rather than a chat window. It answers questions across your workspace, which is a different interaction model entirely.'
      },
      {
        toolSlug: 'grammarly',
        reason:
          'The substitute for the writing half specifically, if the documents are routine correspondence. It works where you already type, which Claude does not.'
      }
    ],
    whenNotToSwitch: [
      'If you are processing large document sets, do not switch for the sake of it. Long-document coherence is Claude’s clearest advantage and the hardest to match.',
      'If you need image generation or voice, Claude has neither and no substitute changes that fact.',
      'If you switched to Claude for its writing style, a general assistant will flatten it again. That is a preference, not a defect.'
    ],
    faq: [
      {
        q: 'Why would someone leave Claude?',
        a: 'Most often for one of three reasons: you need image generation, you need built-in web search, or you hit usage limits regularly. None of those are about output quality.'
      },
      {
        q: 'Which Claude alternative is closest?',
        a: 'ChatGPT, on general capability, and Gemini, on context length. Neither matches Claude on long-document coherence specifically, which is the thing that distinguishes it.'
      },
      {
        q: 'Is Claude worth paying for?',
        a: 'If you use it for document work daily, yes. If you are using it occasionally, the free tier is close to sufficient and the paid tier buys volume rather than quality.'
      }
    ]
  },
  {
    slug: 'perplexity-alternatives',
    title: 'Best Perplexity alternatives',
    focusTool: 'perplexity',
    updatedAt: '2026-09-26',
    intro:
      'Perplexity is an answer engine, not a chat assistant, so its substitutes are tools that cite sources rather than tools that write well. If what you want is drafting help, you want a different page entirely.',
    picks: [
      {
        toolSlug: 'chatgpt',
        reason:
          'The substitute for cited answers without changing your workflow. With browsing enabled it returns links alongside claims, and you already know how it behaves.'
      },
      {
        toolSlug: 'gemini',
        reason:
          'The substitute if your research lives in Google. It grounds against your own documents and Drive content, which is a different kind of provenance.'
      },
      {
        toolSlug: 'claude',
        reason:
          'The substitute for synthesis rather than lookup. It will work through a document set you provide instead of searching the web for you.'
      }
    ],
    whenNotToSwitch: [
      'If you need to check a claim, do not switch to a model with no search. A confident answer with no citation is the failure mode this category exists to avoid.',
      'If you are drafting rather than researching, a general assistant will serve you better and Perplexity will frustrate you.'
    ],
    faq: [
      {
        q: 'Is Perplexity more accurate than a general assistant?',
        a: 'Not consistently, but it is easier to catch being wrong, because the citation sits next to the claim. That verifiability is the real difference rather than raw accuracy.'
      },
      {
        q: 'Why did a Perplexity citation lead me somewhere wrong?',
        a: 'Because it cites where it found something, not that the source supports the claim. Open the citation. This is the single most important habit when using any answer engine.'
      },
      {
        q: 'Can I use Perplexity instead of a general assistant?',
        a: 'Only if your use is lookups. It is not built for rewriting, drafting, or analysis, and using it that way wastes the thing that makes it good.'
      }
    ]
  },
  {
    slug: 'github-copilot-alternatives',
    title: 'Best GitHub Copilot alternatives',
    focusTool: 'github-copilot',
    updatedAt: '2026-09-26',
    intro:
      'The practical alternatives to a coding assistant are few, and the choice usually comes down to whether your process lives in GitHub. If it does, the integration is the product and the alternatives are not equivalent.',
    picks: [
      {
        toolSlug: 'codeium',
        reason:
          'Now Windsurf. An agent-first editor with a more generous free completion allowance, if the GitHub workflow integration is not what you are paying for.'
      },
      {
        toolSlug: 'claude',
        reason:
          'The substitute for reasoning about code rather than completing it. Better when the task is understanding an unfamiliar repository or planning a change across files.'
      },
      {
        toolSlug: 'cursor',
        reason:
          'The substitute if you want to work in a purpose-built editor rather than a plugin in your existing one.'
      },
      {
        toolSlug: 'vercel-ai-sdk',
        reason:
          'The substitute if you are building an AI coding feature rather than using one. Relevant if you are the maintainer of a tool rather than a user of it.'
      }
    ],
    whenNotToSwitch: [
      'If you live in GitHub issues and pull requests, do not switch. That integration is the reason Copilot is the default and no editor tooling substitutes for it.',
      'Do not run two completion assistants simultaneously. You will not notice which one is helping, and both will be slower.'
    ],
    faq: [
      {
        q: 'Is the free tier of Copilot enough?',
        a: 'Enough to evaluate properly, with monthly completion and chat quotas. If you exceed those regularly, the paid tier is buying volume, not features you are missing.'
      },
      {
        q: 'Should I use an agentic editor or a plugin?',
        a: 'A plugin keeps the tool you already know. An agentic editor is a different commitment with a different learning curve. The agentic tools tend to win on multi-file changes; plugins win on everything else.'
      },
      {
        q: 'Do these work offline or on private code?',
        a: 'Hosting assistants send context to a provider, which is a real consideration for proprietary code. Enterprise tiers offer contractual guarantees. For code that cannot leave your infrastructure, a local model is the only answer.'
      }
    ]
  },
  {
    slug: 'canva-alternatives',
    title: 'Best Canva alternatives',
    focusTool: 'canva',
    updatedAt: '2026-09-26',
    intro:
      'The alternative depends entirely on what Canva is doing for you. If it is producing finished marketing layouts, the alternatives are other template-driven editors. If it is generating images, that is a different comparison entirely.',
    picks: [
      {
        toolSlug: 'figma',
        reason:
          'The substitute for professional design work. Real vector editing, components, and a plugin API, at the cost of a much steeper learning curve for non-designers.'
      },
      {
        toolSlug: 'framer',
        reason:
          'The substitute for websites specifically. Generates a live site with hosting rather than a static layout you would export.'
      },
      {
        toolSlug: 'midjourney',
        reason:
          'The substitute if you need image quality rather than layout. The image is the deliverable instead of one component of a design.'
      }
    ],
    whenNotToSwitch: [
      'If the people producing your assets are not designers, do not switch to a professional tool. Template-driven editing is the feature, not a limitation.',
      'If you need image generation quality, no layout tool substitutes for a dedicated image model.'
    ],
    faq: [
      {
        q: 'Is Figma a real Canva alternative?',
        a: 'For designers, yes. For a marketing team producing social posts, no. Figma is a professional canvas and Canva is a production tool, and treating them as substitutes is a category mistake.'
      },
      {
        q: 'What is the best free Canva alternative?',
        a: 'Depends on the task. For layouts, most template-driven editors have comparable free tiers. For images, Midjourney has no permanent free plan, so the free option there is a hosted image generator rather than Midjourney.'
      },
      {
        q: 'Can I migrate my brand kit?',
        a: 'Usually, by manual transfer: logos, fonts, and colours. There is no meaningful automatic migration, because the template libraries are not portable. Adobe Express is worth evaluating if your team already lives in the Adobe ecosystem, though it is not listed here.'
      }
    ]
  }
];

export const alternativeBySlug = new Map(ALTERNATIVES.map((a) => [a.slug, a]));

export function getAlternative(slug: string): Alternative | undefined {
  return alternativeBySlug.get(slug);
}

export function alternativesForTool(toolSlug: string): Alternative[] {
  return ALTERNATIVES.filter((a) => a.focusTool === toolSlug);
}

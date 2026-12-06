import type { Category } from './types.ts';
import { SUBCATEGORIES } from './taxonomy.ts';

export const categories: Category[] = [
  {
    slug: 'research',
    name: 'Research',
    desc: 'Search, summarization, citations, and knowledge management.',
    longDesc:
      'Research tools fall into two groups that answer different questions. Assistants and answer engines help you think through a question, and the important distinction is whether they show their work: an answer engine that cites sources can be checked, a pure assistant cannot. Model comparison and factual recall belong in the first group, literature review and citation handling in the second. Everything listed here works without a dedicated research seat, which is why this is the most common place teams start.',
    schemaCategory: 'SearchApplication',
    order: 1
  },
  {
    slug: 'developer',
    name: 'Developer',
    desc: 'Code assistants, debugging, docs, and DevOps helpers.',
    longDesc:
      'The developer category is the most layered. Code assistants sit in your editor and change how you write; frameworks and SDKs sit underneath and determine how you build AI into a product; model hubs provide the models those frameworks call; and observability tools catch the failures that surface in production. Choosing well in this category is mostly about knowing which layer you are missing, because the answer at one layer rarely fixes a problem at another.',
    schemaCategory: 'DeveloperApplication',
    order: 2
  },
  {
    slug: 'productivity',
    name: 'Productivity',
    desc: 'Automation, writing, summarization, and daily workflows.',
    longDesc:
      'Productivity tools sit on top of work you already do rather than replacing it. Writing assistants, meeting recorders, knowledge workspaces, and automation platforms all win or lose on integration with the systems you already run in. The category is crowded and the free tiers are generous, so the practical question is rarely which tool is best but which one your team will actually adopt without a mandate.',
    schemaCategory: 'BusinessApplication',
    order: 3
  },
  {
    slug: 'design',
    name: 'Design',
    desc: 'UI/UX, assets, image generation, and editing utilities.',
    longDesc:
      'Design contains two unrelated products that are often confused. Collaborative canvas applications gained AI features that speed up existing workflows, while image generators create assets from prompts. Generators do not replace design tools; they produce material that design tools consume. Website builders form a third group, and the useful AI feature there is writing and layout assistance rather than visual generation.',
    schemaCategory: 'DesignApplication',
    order: 4
  },
  {
    slug: 'marketing',
    name: 'Marketing',
    desc: 'SEO, ads, copywriting, and social scheduling tools.',
    longDesc:
      'Marketing has the longest history with AI of any category here, and most of it is analysis rather than generation. SEO platforms have used machine learning for ranking predictions and content clustering for years. The newer generation of writing tools is genuinely useful for first drafts and variations, and genuinely risky as a final step — unedited output is easy to detect and expensive to publish. The pattern that works is AI for the draft, human review for the publish.',
    schemaCategory: 'BusinessApplication',
    order: 5
  },
  {
    slug: 'video',
    name: 'Video',
    desc: 'Editing, captions, avatars, and generation workflows.',
    longDesc:
      'Video is where the most visible AI quality gains have landed, because transcription makes editing a text problem. Editing by transcript, automatic captions, filler-word removal, and reframing are mature and reliable. Generation and voice work are further from mature: clip lengths are short, and commercial rights depend on the plan you bought. Judge the editors on workflow and the generators on rights.',
    schemaCategory: 'MultimediaApplication',
    order: 6
  }
];

export const categoryBySlug = new Map(categories.map((category) => [category.slug, category]));

export function getCategory(slug: string): Category | undefined {
  return categoryBySlug.get(slug);
}

export function subcategoriesFor(category: string) {
  return SUBCATEGORIES.filter((subcategory) => subcategory.category === category);
}

export function allCategoriesSorted() {
  return [...categories].sort((first, second) => first.order - second.order);
}

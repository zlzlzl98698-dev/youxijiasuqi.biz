import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  section: z.enum([
    'accelerators',
    'pricing',
    'platforms',
    'regions',
    'diagnostics',
    'network-tech',
    'guides',
    'troubleshooting',
  ]),
  subcategory: z.string(),
  primaryKeyword: z.string(),
  secondaryKeywords: z.array(z.string()).default([]),
  contentSystem: z.enum(['tutorial', 'review', 'commercial']),
  dataStatus: z
    .enum([
      'Measured Data',
      'Vendor Data',
      'Historical Data',
      'Not Tested',
      'Pending Verification',
      'Conflict',
    ])
    .default('Vendor Data'),
  directAnswer: z.string(),
  publishedAt: z.string().default('2026-11-29'),
  updatedAt: z.string().default('2026-11-29'),
  relatedLinks: z
    .array(
      z.object({
        title: z.string(),
        href: z.string(),
      })
    )
    .default([]),
  faq: z
    .array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    )
    .default([]),
  howToSteps: z
    .array(
      z.object({
        name: z.string(),
        text: z.string(),
      })
    )
    .default([]),
  searchIntent: z.string().optional(),
  relatedBrands: z.array(z.string()).default([]),
  upgradeStage: z.enum(['existing', 'upgraded', 'new']).default('existing'),
});

const pillarSchema = z.object({
  section: z.enum([
    'accelerators',
    'pricing',
    'platforms',
    'regions',
    'diagnostics',
    'network-tech',
    'clients',
    'guides',
    'troubleshooting',
    'network-services',
  ]),
  seoTitle: z.string(),
  seoDescription: z.string(),
  h1: z.string(),
  pageLogicType: z.string(),
  primaryKeyword: z.string(),
  secondaryKeywords: z.array(z.string()),
  keywordBoundary: z.string(),
  directAnswer: z.string(),
  quickJumpPaths: z.array(
    z.object({
      label: z.string(),
      href: z.string(),
      hint: z.string(),
    })
  ),
  entityChain: z.array(z.string()),
  nextStepLinks: z.array(
    z.object({
      title: z.string(),
      href: z.string(),
      reason: z.string(),
    })
  ),
  dataAuditNote: z.string(),
  updatedAt: z.string().default('2026-11-29'),
  faq: z.array(
    z.object({
      q: z.string(),
      a: z.string(),
    })
  ),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: articleSchema,
});

const pillars = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pillars' }),
  schema: pillarSchema,
});

export const collections = {
  articles,
  pillars,
};

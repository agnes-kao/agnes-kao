import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    work: defineCollection({
      type: 'page',
      source: 'work/**/*.md',
      schema: z.object({
        title: z.string(),
        slug: z.string(),
        year: z.string(),
        category: z.enum(['web-design', 'frontend', 'personal-projects']),
        homeFeatured: z.boolean().default(false),
        workFeatured: z.boolean().default(false),
        order: z.number().default(99),
        hasDetail: z.boolean().default(false),
        status: z.string().default(''),
        role: z.array(z.string()).default([]),
        company: z.string().default(''),
        tags: z.array(z.string()).default([]),
        summary: z.string().default(''),
        cover: z.string().optional().default(''),
        heroImage: z.string().optional().default(''),
        heroVideo: z.string().optional().default(''),
        heroPoster: z.string().optional().default(''),
        demoUrl: z.string().default(''),
        repoUrl: z.string().default(''),
        relatedWriting: z.array(z.string()).default([])
      })
    }),
    writing: defineCollection({
      type: 'page',
      source: 'writing/**/*.md',
      schema: z.object({
        title: z.string(),
        slug: z.string(),
        date: z.string(),
        category: z.enum(['AI 協作', '技術筆記', '工具探索', '個人隨筆']),
        readingTime: z.string().default(''),
        summary: z.string().default(''),
        cover: z.string().default(''),
        tags: z.array(z.string()).default([]),
        externalUrl: z.string().default(''),
        relatedWork: z.array(z.string()).default([])
      })
    })
  }
})

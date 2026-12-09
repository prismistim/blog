import { z } from 'astro/zod'

export const blogSchema = z.object({
    title: z.string(),
    description: z.string(),
    content: z.string(),
    isCW: z.boolean(),
    isHidden: z.boolean(),
    isPinned: z.boolean(),
    oldUpdatedAt: z.string().optional(),
    tags: z.array(
      z.object({
        name: z.string(),
      }),
    ),
    createdAt: z.string(),
    updatedAt: z.string(),
    publishedAt: z.string(),
    revisedAt: z.string()
})

export type Blog = z.infer<typeof blogSchema>
